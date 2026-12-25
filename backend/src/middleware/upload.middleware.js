import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import multer from 'multer';
import { env } from '../config/env.js';
import { ApiError } from '../core/ApiError.js';
import { cloudinaryEnabled, cloudinaryStorage } from '../config/cloudinary.js';

// Allowed MIME type → extension saved on disk. The extension never comes from the client's filename,
// so a file can't be stored as .html/.svg/.js and served back as a page from this domain.
const EXTENSIONS = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/gif': '.gif',
  'image/webp': '.webp',
  'application/pdf': '.pdf',
};
const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
const DOCUMENT_TYPES = ['application/pdf'];

const storageFor = (folder) =>
  multer.diskStorage({
    destination: (req, file, cb) => {
      const dir = path.join(env.upload.dir, folder);
      try {
        fs.mkdirSync(dir, { recursive: true });
      } catch (err) {
        // Serverless hosts (Vercel) have a read-only file system: files can't be stored there.
        if (['EROFS', 'EACCES', 'EPERM'].includes(err.code)) {
          return cb(new ApiError(503, 'File uploads are not available on this server (read-only file system). Set the CLOUDINARY_* variables to store uploads in Cloudinary.'));
        }
        return cb(err);
      }
      cb(null, dir);
    },
    filename: (req, file, cb) => {
      cb(null, `${crypto.randomUUID()}${EXTENSIONS[file.mimetype]}`);
    },
  });

const createUploader = (folder, allowedTypes) =>
  multer({
    // Cloudinary when configured (always on Vercel), otherwise the local upload folder.
    storage: cloudinaryEnabled ? cloudinaryStorage(folder) : storageFor(folder),
    limits: { fileSize: env.upload.maxSize },
    fileFilter: (req, file, cb) => {
      if (allowedTypes.includes(file.mimetype)) return cb(null, true);
      cb(ApiError.badRequest(`Unsupported file type: ${file.mimetype}`));
    },
  });

/** Multer instance that accepts images into uploads/<folder>. */
export const imageUpload = (folder) => createUploader(folder, IMAGE_TYPES);

/** Multer instance that accepts PDFs into uploads/<folder>. */
export const documentUpload = (folder) => createUploader(folder, DOCUMENT_TYPES);

/**
 * URL of an uploaded file, as stored in the database: the full Cloudinary URL, or
 * /uploads/<folder>/<name> for a file saved on the local disk.
 */
export const publicUploadPath = (folder, file) => file.url ?? `/uploads/${folder}/${file.filename}`;
