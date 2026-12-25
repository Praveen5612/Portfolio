import api from './api.js';

const uploadConfig = {
  headers: { 'Content-Type': 'multipart/form-data' }
};

export const uploadApi = {
  uploadResume: (data) => api.post('/resume/upload', data, uploadConfig),
  uploadProfileImage: (data) => api.post('/upload/profile', data, uploadConfig)
};
