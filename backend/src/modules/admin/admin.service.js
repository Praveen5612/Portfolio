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

    // Older tokens are now rejected (see auth middleware); hand this session a fresh one. Its iat is
    // never earlier than the database's password_changed_at, so a database clock running slightly
    // ahead of this server's can't make the brand-new token look older than the change.
    const admin = await adminModel.getAdminById(adminId);
    const changedAt = Math.ceil(new Date(admin.password_changed_at).getTime() / 1000);
    const iat = Math.max(Math.floor(Date.now() / 1000), changedAt);
    return generateToken({ id: admin.id, email: admin.email, role: admin.role, iat });
  }

  async getLoginLogs(page, limit, offset) {
    const { logs, total } = await adminModel.getLogs(limit, offset);
    const meta = buildPaginationMeta(total, page, limit);
    return { logs, meta };
  }
}

export default new AdminService();
