import crypto from 'node:crypto';
import { v2 as cloudinary } from 'cloudinary';
import { env } from './env.js';
import logger from '../core/logger.js';
import { ApiError } from '../core/ApiError.js';

/** True when uploads go to Cloudinary instead of the local upload folder. */
export const cloudinaryEnabled = Boolean(env.cloudinary);

if (cloudinaryEnabled) {
  cloudinary.config({
    cloud_name: env.cloudinary.cloudName,
    api_key: env.cloudinary.apiKey,
    api_secret: env.cloudinary.apiSecret,
    secure: true,
  });
}

// PDFs are stored as "raw" files: free Cloudinary accounts block delivering PDFs uploaded as images.
const resourceTypeFor = (mimetype) => (mimetype === 'application/pdf' ? 'raw' : 'image');

/**
 * Multer storage engine that streams each file straight to Cloudinary (nothing touches the disk).
 * Files land in <CLOUDINARY_FOLDER>/<folder>/<random id>; the client's filename is never used.
 */
export const cloudinaryStorage = (folder) => ({
  _handleFile(req, file, cb) {
    const resourceType = resourceTypeFor(file.mimetype);
    const assetFolder = `${env.cloudinary.folder}/${folder}`;
    const id = crypto.randomUUID();

    const upload = cloudinary.uploader.upload_stream(
      {
        resource_type: resourceType,
        // Raw files keep their extension in the public id, so the URL ends in .pdf.
        public_id: `${assetFolder}/${id}${resourceType === 'raw' ? '.pdf' : ''}`,
        asset_folder: assetFolder,
        overwrite: false,
        unique_filename: false,
      },
      (err, result) => {
        if (err) {
          // 400 = Cloudinary rejected the file itself (e.g. "Invalid image file": the bytes aren't an image).
          if (err.http_code === 400) return cb(ApiError.badRequest(`File rejected: ${err.message}`));
          logger.error(`[Cloudinary] Upload failed: ${err.message}`);
          return cb(new ApiError(502, 'File upload failed, please try again'));
        }
        cb(null, {
          url: result.secure_url,
          filename: result.public_id,
          size: result.bytes,
          publicId: result.public_id,
          resourceType,
        });
      },
    );
    file.stream.on('error', (err) => upload.destroy?.(err));
    file.stream.pipe(upload);
  },

  // Multer calls this for files already stored when the request fails later (e.g. a second file is rejected).
  _removeFile(req, file, cb) {
    destroyAsset(file.publicId, file.resourceType).finally(() => cb(null));
  },
});

const destroyAsset = async (publicId, resourceType) => {
  try {
    await cloudinary.uploader.destroy(publicId, { resource_type: resourceType, invalidate: true });
    logger.info(`[Cloudinary] Deleted ${resourceType}: ${publicId}`);
  } catch (err) {
    logger.error(`[Cloudinary] Failed to delete ${publicId}: ${err.message}`);
  }
};

/**
 * Parses a Cloudinary delivery URL of this account into { publicId, resourceType },
 * or null when the URL isn't one of this site's files (so nothing else can ever be deleted).
 */
export const parseCloudinaryUrl = (url) => {
  if (!cloudinaryEnabled || typeof url !== 'string') return null;
  const match = url.match(/^https:\/\/res\.cloudinary\.com\/([^/]+)\/(image|raw)\/upload\/(?:v\d+\/)?(.+)$/);
  if (!match) return null;
  const [, cloud, resourceType, rest] = match;
  if (cloud !== env.cloudinary.cloudName || !rest.startsWith(`${env.cloudinary.folder}/`)) return null;
  // Image public ids have no extension (it's the delivery format); raw ids include it.
  const publicId = resourceType === 'image' ? rest.replace(/\.[a-z0-9]+$/i, '') : rest;
  return { publicId: decodeURIComponent(publicId), resourceType };
};

/** Deletes a file previously uploaded to Cloudinary, given its stored URL. Never throws. */
export const deleteCloudinaryFile = async (url) => {
  const asset = parseCloudinaryUrl(url);
  if (asset) await destroyAsset(asset.publicId, asset.resourceType);
};

/**
 * Short-lived link that serves a raw file (resume PDF) through Cloudinary's download API.
 * Needed because new Cloudinary accounts block public delivery of PDFs ("deny or ACL failure"),
 * whatever the URL. Returns null when the URL isn't one of this site's raw files.
 */
export const signedDownloadUrl = (url, { attachment = false, expiresIn = 600 } = {}) => {
  const asset = parseCloudinaryUrl(url);
  if (!asset || asset.resourceType !== 'raw') return null;
  return cloudinary.utils.private_download_url(asset.publicId, '', {
    resource_type: 'raw',
    type: 'upload',
    attachment,
    expires_at: Math.floor(Date.now() / 1000) + expiresIn,
  });
};

/** Checks the credentials against the Cloudinary API (used by /api/test-storage and db:check). */
export const pingCloudinary = async () => {
  if (!cloudinaryEnabled) return { enabled: false };
  await cloudinary.api.ping();
  return { enabled: true, cloudName: env.cloudinary.cloudName, folder: env.cloudinary.folder };
};
