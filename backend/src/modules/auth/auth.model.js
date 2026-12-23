import pool from '../../config/db.js';

class AuthModel {
  async findAdminByEmail(email) {
    const [rows] = await pool.execute('SELECT * FROM admins WHERE LOWER(email) = LOWER(?)', [email]);
    return rows[0];
  }

  /** Best-effort audit log; a failure here must never block a login. */
  async logLoginAttempt({ adminId = null, ipAddress, userAgent, status }) {
    try {
      await pool.execute(
        'INSERT INTO login_logs (admin_id, ip_address, user_agent, status) VALUES (?,?,?,?)',
        [adminId, ipAddress, userAgent, status],
      );
    } catch {
      /* ignore */
    }
  }

  async updateLastLogin(adminId) {
    await pool.execute('UPDATE admins SET last_login = NOW() WHERE id = ?', [adminId]);
  }
}

export default new AuthModel();
