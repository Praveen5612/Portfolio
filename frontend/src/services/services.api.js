import api from './api.js';

export const servicesApi = {
  getAll: () => api.get('/services')
};
