import fs from 'node:fs';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';

import { env } from './config/env.js';
import { cloudinaryEnabled, pingCloudinary } from './config/cloudinary.js';
import pool from './config/db.js';
import { dbHint } from './database/hints.js';
import routes from './routes/index.js';
import { successResponse, errorResponse } from './core/response.js';
import { globalLimiter } from './middleware/rateLimit.middleware.js';
import { requestLogger } from './middleware/requestLogger.middleware.js';
import { globalErrorHandler, notFoundHandler } from './middleware/error.middleware.js';

const app = express();

// Behind Vercel's proxy: needed for correct req.ip (rate limiting, visitor geo-lookup).
app.set('trust proxy', 1);

// ── Security & parsing ──────────────────────────────────────
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(cors({ origin: env.frontendUrl, credentials: true }));
app.use(globalLimiter);
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(requestLogger);

// ── Uploaded files ──────────────────────────────────────────
// Serverless file systems are read-only, so only create the folder where we can.
try {
  fs.mkdirSync(env.upload.dir, { recursive: true });
} catch {
  /* read-only file system (e.g. Vercel) */
}
app.use('/uploads', express.static(env.upload.dir));

// ── Health checks ───────────────────────────────────────────
app.get('/api', (req, res) => successResponse(res, 200, 'API Running'));

app.get('/api/test-db', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT 1 AS ok, NOW() AS ts');
    return successResponse(res, 200, 'Database connected', rows[0]);
  } catch (err) {
    // Error code and a plain hint only: never the raw message, host or credentials.
    return errorResponse(res, 500, 'Database connection failed', { code: err.code ?? null, hint: dbHint(err) ?? null });
  }
});

// File storage: whether uploads go to Cloudinary and whether its credentials work.
app.get('/api/test-storage', async (req, res) => {
  if (!cloudinaryEnabled) {
    return successResponse(res, 200, 'Local disk storage (Cloudinary not configured)', { cloudinary: false });
  }
  try {
    await pingCloudinary();
    return successResponse(res, 200, 'Cloudinary connected', { cloudinary: true });
  } catch (err) {
    // Status only: never the raw message, which can echo the API key.
    const status = err.http_code ?? err.error?.http_code ?? null;
    const hint = status === 401 ? 'Wrong CLOUDINARY_API_KEY / CLOUDINARY_API_SECRET' : status === 404 ? 'Wrong CLOUDINARY_CLOUD_NAME' : null;
    return errorResponse(res, 500, 'Cloudinary connection failed', { status, hint });
  }
});

// ── API ─────────────────────────────────────────────────────
// Mounted at /api, and also at the root so a frontend configured with
// VITE_API_URL=http://localhost:5000 (no /api suffix) keeps working.
app.use('/api', routes);
app.use(routes);

// ── Errors ──────────────────────────────────────────────────
app.use(notFoundHandler);
app.use(globalErrorHandler);

export default app;
