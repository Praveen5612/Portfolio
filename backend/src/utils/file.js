import fs from 'node:fs/promises';
import path from 'node:path';
import { env } from '../config/env.js';
import logger from '../core/logger.js';

/**
 * Deletes a previously uploaded file given its public path (e.g. "/uploads/projects/abc.png").
 * Refuses paths outside the upload directory. Never throws.
 */
export const deleteUploadedFile = async (publicPath) => {
  if (!publicPath || !publicPath.startsWith('/uploads/')) return;

  const fullPath = path.resolve(env.upload.dir, publicPath.slice('/uploads/'.length));
  if (!fullPath.startsWith(env.upload.dir + path.sep)) return;

  try {
    await fs.unlink(fullPath);
    logger.info(`Deleted file: ${fullPath}`);
  } catch (error) {
    if (error.code !== 'ENOENT') logger.error(`Failed to delete file ${fullPath}: ${error.message}`);
  }
};
