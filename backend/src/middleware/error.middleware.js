import multer from 'multer';
import { errorResponse } from '../core/response.js';
import logger from '../core/logger.js';
import { env } from '../config/env.js';

export const notFoundHandler = (req, res) => errorResponse(res, 404, 'API endpoint not found.');

// Express recognises error handlers by their four parameters, so `next` must stay.
// eslint-disable-next-line no-unused-vars
export const globalErrorHandler = (err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    return errorResponse(res, 400, 'Upload Error', err.message);
  }
  // PostgreSQL SQLSTATE codes
  if (err.code === '23505') {
    return errorResponse(res, 409, 'Duplicate entry found');
  }
  if (err.code === '22P02' || err.code === '22007' || err.code === '22008') {
    return errorResponse(res, 400, 'Invalid value in request');
  }
  if (err.code === '23503') {
    return errorResponse(res, 409, 'This record is still referenced by other data');
  }
  if (err.code === '23514' || err.code === '23502' || err.code === '22001') {
    return errorResponse(res, 400, 'Value not allowed for this field');
  }
  if (err.isJoi) {
    return errorResponse(res, 400, 'Validation Error', err.details[0].message);
  }
  // Malformed JSON body from express.json()
  if (err.type === 'entity.parse.failed') {
    return errorResponse(res, 400, 'Invalid JSON body');
  }

  const statusCode = err.statusCode || err.status || 500;

  if (statusCode >= 500) {
    logger.error(err);
    // Never leak internal error messages (SQL, stack traces) in production.
    const message = env.isProduction ? 'Internal Server Error' : err.message;
    return errorResponse(res, statusCode, message, env.isProduction ? undefined : err.stack);
  }

  return errorResponse(res, statusCode, err.message, err.details);
};
