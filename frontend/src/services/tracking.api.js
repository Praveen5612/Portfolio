import api from './api.js';

// Tracking must never interrupt visitors with error toasts or redirects.
const silent = { silent: true };

export const trackingApi = {
  trackVisitorStart: (data) => api.post('/analytics/track', data, silent),
  trackPageView: (data) => api.post('/analytics/pageview', data, silent),
  trackEvent: (data) => api.post('/analytics/event', data, silent),
  trackProjectClick: (data) => api.post('/analytics/project-click', data, silent),
};
