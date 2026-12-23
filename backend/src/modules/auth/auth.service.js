import { ApiError } from '../../core/ApiError.js';
import authModel from './auth.model.js';
import { comparePassword } from '../../utils/hash.js';
import { generateToken } from '../../utils/jwt.js';

// Compared against when the email is unknown, so response time does not reveal which accounts exist.
const DUMMY_HASH = '$2b$10$Ds.wBox3XMT7fJk81sBVU.woDH7TnvxOOIz/QMk1wkJwd7lm/E1he';

class AuthService {
  async login(email, password, ipAddress, userAgent) {
    const admin = await authModel.findAdminByEmail(email);
    const passwordOk = await comparePassword(password, admin?.password ?? DUMMY_HASH);
    const valid = Boolean(admin && admin.is_active && passwordOk);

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
