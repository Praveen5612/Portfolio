import experienceModel from './experience.model.js';
import { parseArrayFields } from '../../utils/json.js';

class ExperienceService {
  _formatRows(rows) {
    return rows.map((row) => parseArrayFields(row, ['achievements', 'tech_stack']));
  }

  async getPublicExperience() {
    const rows = await experienceModel.getPublicExperience();
    return this._formatRows(rows);
  }

  async getAllAdminExperience() {
    const rows = await experienceModel.getAllAdminExperience();
    return this._formatRows(rows);
  }

  async createExperience(data) {
    return await experienceModel.createExperience(data);
  }

  async updateExperience(id, data) {
    await experienceModel.updateExperience(id, data);
    return true;
  }

  async deleteExperience(id) {
    await experienceModel.deleteExperience(id);
    return true;
  }
}

export default new ExperienceService();
