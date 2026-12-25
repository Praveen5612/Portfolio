import api from './api.js';
import { buildPaginationQuery } from '../utils/pagination.js';

export const skillsApi = {
  getAll: (params) => {
    const baseUrl = params?.admin ? '/skills/admin/all' : '/skills';
    return api.get(`${baseUrl}${buildPaginationQuery(params)}`);
  },
  create: (data) => api.post(`/skills`, data),
  update: (id, data) => api.put(`/skills/${id}`, data),
  delete: (id) => api.delete(`/skills/${id}`)
};
