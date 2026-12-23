import { ApiError } from '../../core/ApiError.js';
import { successResponse } from '../../core/response.js';
import { UPLOAD_FOLDERS } from '../../core/constants.js';
import { publicUploadPath } from '../../middleware/upload.middleware.js';
import { deleteUploadedFile } from '../../utils/file.js';
import adminModel from '../admin/admin.model.js';

export const uploadProfileAvatar = async (req, res) => {
  if (!req.file) throw ApiError.badRequest('No file uploaded');

  const path = publicUploadPath(UPLOAD_FOLDERS.PROFILE, req.file);
  const previous = req.user.avatar;

  await adminModel.updateAvatar(req.user.id, path);
  if (previous && previous !== path) await deleteUploadedFile(previous);

  return successResponse(res, 200, 'Avatar updated', { path });
};

export const uploadGenericFile = async (req, res) => {
  if (!req.file) throw ApiError.badRequest('No file uploaded');
  return successResponse(res, 201, 'File uploaded', { path: publicUploadPath(UPLOAD_FOLDERS.MISC, req.file) });
};
