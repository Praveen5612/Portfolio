import { successResponse } from '../../core/response.js';
import servicesService from './services.service.js';

export const getAllServices = async (req, res) => {
  const data = await servicesService.getAllServices();
  return successResponse(res, 200, 'Services retrieved', data);
};

export const getAdminServices = async (req, res) => {
  const data = await servicesService.getAdminServices();
  return successResponse(res, 200, 'Admin services retrieved', data);
};

export const createService = async (req, res) => {
  const id = await servicesService.createService(req.body);
  return successResponse(res, 201, 'Service created', { id });
};

export const updateService = async (req, res) => {
  await servicesService.updateService(req.params.id, req.body);
  return successResponse(res, 200, 'Service updated');
};

export const deleteService = async (req, res) => {
  await servicesService.deleteService(req.params.id);
  return successResponse(res, 200, 'Service deleted');
};
