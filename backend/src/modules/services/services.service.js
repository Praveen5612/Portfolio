import servicesModel from './services.model.js';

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
    await servicesModel.updateService(id, data);
    return true;
  }

  async deleteService(id) {
    await servicesModel.deleteService(id);
    return true;
  }
}

export default new ServicesService();
