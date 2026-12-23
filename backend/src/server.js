// Local / long-running entry point. On Vercel, api/index.js imports app.js directly.
import app from './app.js';
import { env } from './config/env.js';
import pool from './config/db.js';
import { verifyTransporter } from './config/mail.js';
import logger from './core/logger.js';

process.on('uncaughtException', (err) => {
  logger.error('Uncaught exception', err);
  process.exit(1);
});

process.on('unhandledRejection', (err) => {
  logger.error('Unhandled rejection', err);
  process.exit(1);
});

try {
  await pool.query('SELECT 1');
  logger.info('Database connected');
} catch (error) {
  logger.error(`Database connection error: ${error.message}`);
  process.exit(1);
}

verifyTransporter(); // non-blocking

const server = app.listen(env.port, () => {
  logger.info(`Server running in ${env.nodeEnv} mode on port ${env.port}`);
});

const shutdown = (signal) => {
  logger.info(`${signal} received, shutting down`);
  server.close(async () => {
    await pool.end();
    process.exit(0);
  });
};
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
