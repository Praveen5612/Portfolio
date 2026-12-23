import { generateToken } from '../../utils/jwt.js';
import { ApiError } from '../../core/ApiError.js';
import adminModel from './admin.model.js';
import { comparePassword, hashPassword } from '../../utils/hash.js';
import { buildPaginationMeta } from '../../utils/pagination.js';

class AdminService {
  async getProfile(adminId) {
    const admin = await adminModel.getAdminById(adminId);
    if (!admin) {
      throw new ApiError(404, 'Admin not found');
    }
    return admin;
  }

  async updateProfile(adminId, data) {
    await adminModel.updateProfile(adminId, data.name, data.email);
    return await this.getProfile(adminId);
  }

  async updatePassword(adminId, currentPassword, newPassword) {
    const hash = await adminModel.getAdminPassword(adminId);
    const isMatch = await comparePassword(currentPassword, hash);
    if (!isMatch) {
      throw new ApiError(400, 'Current password is incorrect');
    }

    const newHash = await hashPassword(newPassword);
    await adminModel.updatePassword(adminId, newHash);

    // Older tokens are now rejected (see auth middleware); hand this session a fresh one.
    const admin = await adminModel.getAdminById(adminId);
    return generateToken({ id: admin.id, email: admin.email, role: admin.role });
  }

  async getLoginLogs(page, limit, offset) {
    const { logs, total } = await adminModel.getLogs(limit, offset);
    const meta = buildPaginationMeta(total, page, limit);
    return { logs, meta };
  }
}

export default new AdminService();
