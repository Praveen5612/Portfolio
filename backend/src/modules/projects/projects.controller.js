import { successResponse } from '../../core/response.js';
import projectsService from './projects.service.js';
import { getPaginationData } from '../../utils/pagination.js';

export const getPublicProjects = async (req, res) => {
  const { page, limit, offset } = getPaginationData(req);
  const { data, meta } = await projectsService.getPublicProjects(page, limit, offset);
  return successResponse(res, 200, 'Projects retrieved', data, meta);
};

export const getAdminProjects = async (req, res) => {
  const { page, limit, offset } = getPaginationData(req);
  const { data, meta } = await projectsService.getAllAdminProjects(page, limit, offset);
  return successResponse(res, 200, 'Admin projects retrieved', data, meta);
};

export const getProject = async (req, res) => {
  const project = await projectsService.getPublicProject(req.params.id);
  return successResponse(res, 200, 'Project retrieved', project);
};

export const createProject = async (req, res) => {
  const id = await projectsService.createProject(req.body, req.files);
  return successResponse(res, 201, 'Project created', { id });
};

export const updateProject = async (req, res) => {
  await projectsService.updateProject(req.params.id, req.body, req.files);
  return successResponse(res, 200, 'Project updated');
};

export const publishProject = async (req, res) => {
  const statusOrPublished = req.body.status !== undefined ? req.body.status : req.body.is_published;
  await projectsService.togglePublish(req.params.id, statusOrPublished);
  
  const isPublished = typeof statusOrPublished === 'string' ? statusOrPublished === 'published' : statusOrPublished;
  return successResponse(res, 200, `Project ${isPublished ? 'published' : 'unpublished'}`);
};

export const deleteProject = async (req, res) => {
  await projectsService.deleteProject(req.params.id);
  return successResponse(res, 200, 'Project deleted');
};
