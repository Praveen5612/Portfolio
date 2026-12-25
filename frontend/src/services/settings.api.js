import api from './api.js';
import { buildPaginationQuery } from '../utils/pagination.js';

export const settingsApi = {
  getPublic: () => api.get('/settings/public'),
  getSocialLinks: () => api.get('/settings/social-links'),
  getAll: (params) => api.get(`/settings${buildPaginationQuery(params)}`),
  updateAll: (data) => api.put('/settings', data),
  updateSocialLinks: (data) => api.put('/settings/social-links', data)
};
