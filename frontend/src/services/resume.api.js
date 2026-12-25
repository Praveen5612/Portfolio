import api from './api.js';
import { buildPaginationQuery } from '../utils/pagination.js';

export const resumeApi = {
  getAll: (params) => api.get(`/resume/admin/all${buildPaginationQuery(params)}`),
  getActive: () => api.get('/resume/active'),
  download: (id, params) => api.get(`/resume/download/${id}`, { params }),
  getEducation: () => api.get('/resume/education'),
  getCertifications: () => api.get('/resume/certifications'),
  getAchievements: () => api.get('/resume/achievements'),
  delete: (id) => api.delete(`/resume/${id}`)
};
