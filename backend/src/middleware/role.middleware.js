import { errorResponse } from '../core/response.js';

/** Use after `authenticate`, e.g. requireRole(ROLES.SUPERADMIN). */
export const requireRole = (...allowedRoles) => (req, res, next) => {
  if (!req.user?.role) {
    return errorResponse(res, 403, 'Forbidden', 'User role not found');
  }
  if (!allowedRoles.includes(req.user.role)) {
    return errorResponse(res, 403, 'Forbidden', 'Requires higher privileges');
  }
  next();
};
