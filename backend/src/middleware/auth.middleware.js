import { verifyToken } from '../utils/jwt.js';
import { errorResponse } from '../core/response.js';
import adminModel from '../modules/admin/admin.model.js';

/**
 * Requires a valid `Authorization: Bearer <jwt>` header for an active admin.
 * Sets req.user to the admin's current profile (never the password).
 */
export const authenticate = async (req, res, next) => {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    return errorResponse(res, 401, 'Unauthorized', 'No token provided');
  }

  let payload;
  try {
    payload = verifyToken(header.slice('Bearer '.length));
  } catch (error) {
    const reason = error.name === 'TokenExpiredError' ? 'Token expired' : 'Invalid token';
    return errorResponse(res, 401, 'Unauthorized', reason);
  }

  const admin = await adminModel.getAdminById(payload.id);
  if (!admin || !admin.is_active) {
    return errorResponse(res, 401, 'Unauthorized', 'Account not found or inactive');
  }

  // Tokens issued before the last password change are no longer valid.
  if (admin.password_changed_at && payload.iat < Math.floor(new Date(admin.password_changed_at).getTime() / 1000)) {
    return errorResponse(res, 401, 'Unauthorized', 'Session expired, please log in again');
  }

  const { password_changed_at: _changedAt, ...profile } = admin;
  req.user = profile;
  next();
};
