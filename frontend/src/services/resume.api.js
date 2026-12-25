import api from './api.js';
import { buildPaginationQuery } from '../utils/pagination.js';

export const resumeApi = {
  getAll: (params) => api.get(`/resume/admin/all${buildPaginationQuery(params)}`),
  getActive: () => api.get('/resume/active'),
  download: (id, params) => api.get(`/resume/download/${id}`, { params }),
  getEducation: () => api.get('/resume/education'),
  getCertifications: () => api.get('/resume/certifications'),
  getAchievements: () => api.get('/resume/achievements'),
  // Admin: section is 'education' | 'certifications' | 'achievements'
  createItem: (section, data) => api.post(`/resume/${section}`, data),
  updateItem: (section, id, data) => api.put(`/resume/${section}/${id}`, data),
  deleteItem: (section, id) => api.delete(`/resume/${section}/${id}`),
  delete: (id) => api.delete(`/resume/${id}`)
};
