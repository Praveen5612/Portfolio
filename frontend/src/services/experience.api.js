import api from './api.js';
import { buildPaginationQuery } from '../utils/pagination.js';

export const experienceApi = {
  getAll: (params) => {
    const baseUrl = params?.admin ? '/experience/admin/all' : '/experience';
    const url = `${baseUrl}${buildPaginationQuery(params)}`;
    return api.get(url);
  },
  create: (data) => api.post(`/experience`, data),
  update: (id, data) => api.put(`/experience/${id}`, data),
  delete: (id) => api.delete(`/experience/${id}`)
};
