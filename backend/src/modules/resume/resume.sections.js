import joi from 'joi';
import { Router } from 'express';
import pool from '../../config/db.js';
import { ApiError } from '../../core/ApiError.js';
import { successResponse } from '../../core/response.js';
import { validateRequest } from '../../middleware/validate.middleware.js';
import { parseId } from '../../utils/id.js';

const text = (max = 255) => joi.string().trim().max(max).allow('', null).default(null);
const sortOrder = joi.number().integer().min(0).default(0);

/**
 * The About page's resume sections. Each one is a plain table edited from Admin → About page.
 * `columns` is the allowlist of writable columns, in the order they are written.
 */
const SECTIONS = {
  education: {
    label: 'Education',
    schema: joi.object({
      institution: joi.string().trim().max(255).required(),
      degree: joi.string().trim().max(255).required(),
      field_of_study: text(),
      start_year: text(20),
      end_year: text(20),
      gpa: text(50),
      sort_order: sortOrder,
    }),
  },
  certifications: {
    label: 'Certification',
    schema: joi.object({
      title: joi.string().trim().max(255).required(),
      issuer: joi.string().trim().max(255).required(),
      issue_date: text(50),
      credential_url: joi.string().trim().uri({ scheme: ['http', 'https'] }).max(255).allow('', null).default(null),
      sort_order: sortOrder,
    }),
  },
  achievements: {
    label: 'Achievement',
    schema: joi.object({
      title: joi.string().trim().max(255).required(),
      organization: text(),
      description: joi.string().trim().max(2000).allow('', null).default(null),
      year: text(20),
      sort_order: sortOrder,
    }),
  },
};

for (const section of Object.values(SECTIONS)) section.columns = Object.keys(section.schema.describe().keys);

/** Empty strings are stored as NULL so the About page can skip blank fields. */
const rowValues = (columns, body) => columns.map((c) => (body[c] === '' || body[c] === undefined ? null : body[c]));

const handlers = (table, { label, columns }) => ({
  create: async (req, res) => {
    const values = rowValues(columns, req.body);
    const [result] = await pool.execute(
      `INSERT INTO ${table} (${columns.join(', ')}) VALUES (${columns.map(() => '?').join(', ')})`,
      values,
    );
    return successResponse(res, 201, `${label} added`, { id: result.insertId });
  },
  update: async (req, res) => {
    const id = parseId(req.params.id);
    const values = rowValues(columns, req.body);
    const [result] = await pool.execute(
      `UPDATE ${table} SET ${columns.map((c) => `${c}=?`).join(', ')}, updated_at=NOW() WHERE id=?`,
      [...values, id],
    );
    if (!result.affectedRows) throw new ApiError(404, `${label} not found`);
    return successResponse(res, 200, `${label} updated`);
  },
  remove: async (req, res) => {
    const id = parseId(req.params.id);
    const [result] = await pool.execute(`DELETE FROM ${table} WHERE id=?`, [id]);
    if (!result.affectedRows) throw new ApiError(404, `${label} not found`);
    return successResponse(res, 200, `${label} deleted`);
  },
});

/** Admin CRUD for every section, mounted after `authenticate`: POST /education, PUT/DELETE /education/:id, … */
export const sectionsAdminRouter = () => {
  const router = Router();
  for (const [table, section] of Object.entries(SECTIONS)) {
    const h = handlers(table, section);
    router.post(`/${table}`, validateRequest(section.schema), h.create);
    router.put(`/${table}/:id`, validateRequest(section.schema), h.update);
    router.delete(`/${table}/:id`, h.remove);
  }
  return router;
};
