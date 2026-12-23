import { rateLimit, MINUTE, HOUR } from 'express-rate-limit';
import { errorResponse } from '../core/response.js';

const limiter = (windowMs, limit, message) =>
  rateLimit({
    windowMs,
    limit,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    handler: (req, res) => errorResponse(res, 429, message),
  });

/** Applied to every request. */
export const globalLimiter = limiter(15 * MINUTE, 500, 'Too many requests overall, please try again.');

/** Public form submissions (contact, leads). */
export const apiLimiter = limiter(15 * MINUTE, 100, 'Too many requests, please try again later.');

/** Login attempts. */
export const authLimiter = limiter(HOUR, 5, 'Too many login attempts, please try again after an hour.');
