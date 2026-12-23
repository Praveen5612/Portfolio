import { ApiError } from '../../core/ApiError.js';
import authModel from './auth.model.js';
import { comparePassword } from '../../utils/hash.js';
import { generateToken } from '../../utils/jwt.js';

class AuthService {
  async login(email, password, ipAddress, userAgent) {
    const admin = await authModel.findAdminByEmail(email);
    const valid = admin && admin.is_active && (await comparePassword(password, admin.password));

    if (!valid) {
      await authModel.logLoginAttempt({ adminId: admin?.id, ipAddress, userAgent, status: 'failed' });
      throw ApiError.unauthorized('Invalid credentials');
    }

    const token = generateToken({ id: admin.id, email: admin.email, role: admin.role });

    await authModel.updateLastLogin(admin.id);
    await authModel.logLoginAttempt({ adminId: admin.id, ipAddress, userAgent, status: 'success' });

    const { password: _password, ...adminData } = admin;
    return { token, admin: adminData };
  }
}

export default new AuthService();
