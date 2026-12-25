import fs from 'node:fs/promises';
import path from 'node:path';
import { env } from '../config/env.js';
import logger from '../core/logger.js';
import { deleteCloudinaryFile } from '../config/cloudinary.js';

/**
 * Deletes a previously uploaded file given its stored path: a Cloudinary URL of this site, or a
 * local "/uploads/projects/abc.png". Refuses anything else (other sites, paths outside the upload
 * directory). Never throws.
 */
export const deleteUploadedFile = async (publicPath) => {
  if (typeof publicPath === 'string' && publicPath.startsWith('https://res.cloudinary.com/')) {
    return deleteCloudinaryFile(publicPath);
  }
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
