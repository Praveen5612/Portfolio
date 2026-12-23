import pool from '../../config/db.js';

class ServicesModel {
  async getAllServices() {
    const [rows] = await pool.execute('SELECT * FROM services WHERE is_active = 1 ORDER BY sort_order ASC');
    return rows;
  }

  async getAdminServices() {
    const [rows] = await pool.execute('SELECT * FROM services ORDER BY sort_order ASC');
    return rows;
  }

  async getServiceById(id) {
    const [rows] = await pool.execute('SELECT * FROM services WHERE id = ?', [id]);
    return rows[0] || null;
  }

  async createService(data) {
    const [res] = await pool.execute(
      'INSERT INTO services (title, description, icon, tags, sort_order, is_active) VALUES (?,?,?,?,?,?)',
      [data.title, data.description, data.icon || 'code', JSON.stringify(data.tags || []), data.sort_order || 0, data.is_active ? 1 : 0]
    );
    return res.insertId;
  }

  async updateService(id, data) {
    await pool.execute(
      'UPDATE services SET title=?, description=?, icon=?, tags=?, sort_order=?, is_active=?, updated_at=NOW() WHERE id=?',
      [data.title, data.description, data.icon || 'code', JSON.stringify(data.tags || []), data.sort_order || 0, data.is_active ? 1 : 0, id]
    );
  }

  async deleteService(id) {
    await pool.execute('DELETE FROM services WHERE id=?', [id]);
  }
}

export default new ServicesModel();
