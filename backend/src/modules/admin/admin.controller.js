import { successResponse } from '../../core/response.js';
import adminService from './admin.service.js';
import { getPaginationData } from '../../utils/pagination.js';

export const getProfile = async (req, res) => {
  const admin = await adminService.getProfile(req.user.id);
  return successResponse(res, 200, 'Profile fetched', admin);
};

export const updateProfile = async (req, res) => {
  const updatedAdmin = await adminService.updateProfile(req.user.id, req.body);
  return successResponse(res, 200, 'Profile updated', updatedAdmin);
};

export const updatePassword = async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const token = await adminService.updatePassword(req.user.id, currentPassword, newPassword);
  return successResponse(res, 200, 'Password updated successfully', { token });
};

export const getLogs = async (req, res) => {
  const { page, limit, offset } = getPaginationData(req);
  const { logs, meta } = await adminService.getLoginLogs(page, limit, offset);
  return successResponse(res, 200, 'Login logs fetched', logs, meta);
};
