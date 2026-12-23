import pool from '../../config/db.js';

class AdminModel {
  async getAdminById(id) {
    const [rows] = await pool.execute('SELECT id, name, email, role, avatar, is_active, last_login, password_changed_at, created_at, updated_at FROM admins WHERE id = ?', [id]);
    return rows[0];
  }

  async getAdminPassword(id) {
    const [rows] = await pool.execute('SELECT password FROM admins WHERE id = ?', [id]);
    return rows[0]?.password;
  }

  async updateProfile(id, name, email) {
    await pool.execute('UPDATE admins SET name=?, email=?, updated_at=NOW() WHERE id=?', [name, email, id]);
  }

  async updateAvatar(id, avatarPath) {
    await pool.execute('UPDATE admins SET avatar=?, updated_at=NOW() WHERE id=?', [avatarPath, id]);
  }

  async updatePassword(id, hashedPassword) {
    await pool.execute('UPDATE admins SET password=?, password_changed_at=NOW() WHERE id=?', [hashedPassword, id]);
  }

  async getLogs(limit = 50, offset = 0) {
    const [rows] = await pool.query(
      `SELECT ll.*, a.name as admin_name 
       FROM login_logs ll 
       LEFT JOIN admins a ON ll.admin_id=a.id 
       ORDER BY ll.created_at DESC 
       LIMIT ? OFFSET ?`,
      [limit, offset],
    );
    
    // Get total
    const [countRows] = await pool.execute('SELECT COUNT(*) as total FROM login_logs');
    return { logs: rows, total: countRows[0].total };
  }
}

export default new AdminModel();
