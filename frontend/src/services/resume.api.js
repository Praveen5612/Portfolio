import api from './api.js';
import { buildPaginationQuery } from '../utils/pagination.js';

export const resumeApi = {
  getAll: (params) => api.get(`/resume/admin/all${buildPaginationQuery(params)}`),
  getById: (id) => api.get(`/resume/${id}`),
  getActive: () => api.get('/resume/active'),
  download: (id, params) => api.get(`/resume/download/${id}`, { params }),
  getEducation: () => api.get('/resume/education'),
  getCertifications: () => api.get('/resume/certifications'),
  getAchievements: () => api.get('/resume/achievements'),
  create: (data) => api.post(`/resume`, data),
  update: (id, data) => api.put(`/resume/${id}`, data),
  updateStatus: (id, isActive) => api.patch(`/resume/${id}/status`, { is_active: isActive }),
  delete: (id) => api.delete(`/resume/${id}`)
};
