import { ApiError } from '../core/ApiError.js';

/** A positive integer id from a route parameter, or a 400 (instead of a database error). */
export const parseId = (raw) => {
  const id = Number(raw);
  if (!Number.isSafeInteger(id) || id < 1) throw ApiError.badRequest('Invalid id');
  return id;
};
