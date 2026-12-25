import servicesModel from './services.model.js';
import { ApiError } from '../../core/ApiError.js';
import { parseId } from '../../utils/id.js';

class ServicesService {
  async getAllServices() {
    return await servicesModel.getAllServices();
  }

  async getAdminServices() {
    return await servicesModel.getAdminServices();
  }

  async createService(data) {
    return await servicesModel.createService(data);
  }

  async updateService(id, data) {
    if (!(await servicesModel.updateService(parseId(id), data))) throw new ApiError(404, 'Service not found');
    return true;
  }

  async deleteService(id) {
    if (!(await servicesModel.deleteService(parseId(id)))) throw new ApiError(404, 'Service not found');
    return true;
  }
}

export default new ServicesService();
