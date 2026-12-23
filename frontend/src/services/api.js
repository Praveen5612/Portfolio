import axios from 'axios';
import toast from 'react-hot-toast';

// Same-origin "/api" on Vercel and in local dev (Vite proxy); override with VITE_API_URL.
export const API_BASE_URL = (import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '');

const TOKEN_KEY = 'token';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

// Attach the admin JWT when present.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

const ERROR_TOASTS = {
  403: () => 'You do not have permission to perform this action.',
  404: () => 'The requested resource could not be found.',
};

api.interceptors.response.use(
  // Unwrap the backend envelope { success, message, data, meta }.
  (response) => {
    const body = response.data;
    if (body && typeof body.success === 'boolean') {
      if (!body.success) throw new Error(body.message || 'API request failed');
      return { data: body.data, meta: body.meta, message: body.message };
    }
    return body; // blobs and other non-envelope responses
  },
  (error) => {
    // Pass `{ silent: true }` in the request config to skip toasts/redirects (e.g. analytics).
    if (error.config?.silent) return Promise.reject(error);
    // Public pages already show saved content, so a failed background read stays quiet for visitors.
    const publicRead = error.config?.method === 'get' && !window.location.pathname.startsWith('/admin');
    if (publicRead) return Promise.reject(error);

    const status = error.response?.status;
    const message = error.response?.data?.error || error.response?.data?.message || error.message || 'Server error occurred';

    if (status === 401) {
      // Only an expired/invalid admin session should bounce to the login page.
      if (localStorage.getItem(TOKEN_KEY)) {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem('admin_data');
        toast.error('Session expired. Please log in again.');
        window.location.href = '/admin';
      } else {
        toast.error(message);
      }
    } else if (status === 400) {
      toast.error(`Validation Error: ${message}`);
    } else if (ERROR_TOASTS[status]) {
      toast.error(ERROR_TOASTS[status]());
    } else if (status >= 500) {
      toast.error('A critical server error occurred. Please try again later.');
    } else {
      toast.error(`Error: ${message}`);
    }

    return Promise.reject(error);
  },
);

export default api;
