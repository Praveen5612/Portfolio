import api from './api.js';

export const authApi = {
  // The login page shows its own error message.
  login: (data) => api.post('/auth/login', data, { silent: true }),
  getLoginLogs: () => api.get('/auth/login-logs'),
  updateProfile: (data) => api.put('/auth/profile', data),
  updatePassword: (data) => api.put('/auth/password', data),
  logout: () => {
    localStorage.removeItem('token');
    window.location.href = '/admin';
  }
};
