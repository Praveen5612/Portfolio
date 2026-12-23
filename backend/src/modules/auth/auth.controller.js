import { successResponse } from '../../core/response.js';
import authService from './auth.service.js';
import { getClientIp, getUserAgent } from '../../utils/request.js';

export const login = async (req, res) => {
  const { email, password } = req.body;
  const data = await authService.login(email, password, getClientIp(req), getUserAgent(req));
  return successResponse(res, 200, 'Login successful', data);
};

/** Current admin profile, loaded fresh from the database by `authenticate`. */
export const getMe = async (req, res) => successResponse(res, 200, 'User data retrieved', req.user);
