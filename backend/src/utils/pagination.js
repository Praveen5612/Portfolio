import { PAGINATION } from '../core/constants.js';

const toPositiveInt = (value, fallback) => {
  const n = Number.parseInt(value, 10);
  return Number.isInteger(n) && n > 0 ? n : fallback;
};

/** Reads ?page=&limit= (limit capped at PAGINATION.MAX_LIMIT). */
export const getPaginationData = (req) => {
  const page = toPositiveInt(req.query.page, PAGINATION.DEFAULT_PAGE);
  const limit = Math.min(toPositiveInt(req.query.limit, PAGINATION.DEFAULT_LIMIT), PAGINATION.MAX_LIMIT);
  return { page, limit, offset: (page - 1) * limit };
};

export const buildPaginationMeta = (total, page, limit) => ({
  total,
  page,
  limit,
  totalPages: Math.ceil(total / limit),
});
