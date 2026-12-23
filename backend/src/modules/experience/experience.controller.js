import { successResponse } from '../../core/response.js';
import experienceService from './experience.service.js';

export const getPublicExperience = async (req, res) => {
  const data = await experienceService.getPublicExperience();
  return successResponse(res, 200, 'Experience retrieved', data);
};

export const getAdminExperience = async (req, res) => {
  const data = await experienceService.getAllAdminExperience();
  return successResponse(res, 200, 'Admin experience retrieved', data);
};

export const createExperience = async (req, res) => {
  const id = await experienceService.createExperience(req.body);
  return successResponse(res, 201, 'Experience created', { id });
};

export const updateExperience = async (req, res) => {
  await experienceService.updateExperience(req.params.id, req.body);
  return successResponse(res, 200, 'Experience updated');
};

export const deleteExperience = async (req, res) => {
  await experienceService.deleteExperience(req.params.id);
  return successResponse(res, 200, 'Experience deleted');
};
