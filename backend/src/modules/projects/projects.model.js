import pool from '../../config/db.js';
import { parseArrayFields } from '../../utils/json.js';

const JSON_FIELDS = ['tech_stack', 'images', 'features'];
const parse = (row) => parseArrayFields(row, JSON_FIELDS);

class ProjectsModel {
  async getPublicProjects(limit, offset) {
    const [rows] = await pool.query(
      `SELECT * FROM projects
       WHERE is_published = 1
       ORDER BY featured DESC, sort_order ASC, created_at DESC
       LIMIT ? OFFSET ?`,
      [limit, offset],
    );
    const [countRows] = await pool.query('SELECT COUNT(*) AS total FROM projects WHERE is_published = 1');
    return { projects: rows.map(parse), total: countRows[0].total };
  }

  async getAllAdminProjects(limit, offset) {
    const [rows] = await pool.query(
      'SELECT * FROM projects ORDER BY sort_order ASC, created_at DESC LIMIT ? OFFSET ?',
      [limit, offset],
    );
    const [countRows] = await pool.query('SELECT COUNT(*) AS total FROM projects');
    return { projects: rows.map(parse), total: countRows[0].total };
  }

  async getProjectByIdOrSlug(identifier) {
    const [rows] = await pool.execute('SELECT * FROM projects WHERE id::text = ? OR slug = ? LIMIT 1', [identifier, identifier]);
    return rows.length ? parse(rows[0]) : null;
  }

  async createProject(data) {
    const [result] = await pool.execute(
      `INSERT INTO projects (title, slug, description, long_description, thumbnail, images, github_url, url, tech_stack, featured, sort_order, meta_title, meta_description, is_published)
       VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
      [
        data.title, data.slug, data.description, data.long_description, data.thumbnail,
        JSON.stringify(data.images), data.github_url, data.url, JSON.stringify(data.tech_stack),
        data.featured, data.sort_order, data.meta_title, data.meta_description, data.is_published,
      ],
    );
    return result.insertId;
  }

  async updateProject(id, data) {
    await pool.execute(
      `UPDATE projects SET title=?, slug=?, description=?, long_description=?, thumbnail=?, images=?, github_url=?, url=?, tech_stack=?,
       featured=?, sort_order=?, is_published=?, meta_title=?, meta_description=?, updated_at=NOW() WHERE id=?`,
      [
        data.title, data.slug, data.description, data.long_description, data.thumbnail,
        JSON.stringify(data.images), data.github_url, data.url, JSON.stringify(data.tech_stack),
        data.featured, data.sort_order, data.is_published, data.meta_title, data.meta_description, id,
      ],
    );
  }

  async updatePublishStatus(id, isPublished) {
    await pool.execute('UPDATE projects SET is_published=?, updated_at=NOW() WHERE id=?', [isPublished, id]);
  }

  async deleteProject(id) {
    await pool.execute('DELETE FROM projects WHERE id=?', [id]);
  }
}

export default new ProjectsModel();
