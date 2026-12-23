import logger from '../core/logger.js';

/** Logs one line per request once the response is sent (replaces morgan). */
export const requestLogger = (req, res, next) => {
  const start = process.hrtime.bigint();
  res.on('finish', () => {
    const ms = Number(process.hrtime.bigint() - start) / 1e6;
    logger.info(`${req.method} ${req.originalUrl} ${res.statusCode} ${res.get('content-length') ?? '-'} - ${ms.toFixed(1)} ms`);
  });
  next();
};
