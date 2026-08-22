import api from './api.js';

export const servicesApi = {
  getAll: () => api.get('/services'),
  getAdminAll: () => api.get('/services/admin'),
  create: (data) => api.post('/services', data),
  update: (id, data) => api.put(`/services/${id}`, data),
  delete: (id) => api.delete(`/services/${id}`)
};
