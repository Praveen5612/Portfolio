import { successResponse } from '../../core/response.js';
import analyticsService from './analytics.service.js';
import logger from '../../core/logger.js';
import { getClientIp, getUserAgent } from '../../utils/request.js';

export const trackVisitor = async (req, res) => {
  try {
    const result = await analyticsService.trackVisitor(getClientIp(req), getUserAgent(req), req.body);
    return successResponse(res, 200, 'Tracked', result);
  } catch (err) {
    logger.warn(`[Analytics] Track visitor failed: ${err.message}`);
    return successResponse(res, 200, 'Tracked (fallback)');
  }
};

export const trackPageView = async (req, res) => {
  const { visitor_id, session_id, page_path, page_title, time_on_page } = req.body;
  try {
    await analyticsService.trackPageView(visitor_id, session_id, page_path, page_title, time_on_page);
  } catch (err) {
    logger.warn(`[Analytics] Page view tracking failed: ${err.message}`);
  }
  return successResponse(res, 200, 'Page view tracked');
};

export const trackEvent = async (req, res) => {
  const { visitor_id, session_id, event_type, event_data, page_path } = req.body;
  try {
    await analyticsService.trackEvent(visitor_id, session_id, event_type, event_data, page_path);
  } catch (err) {
    logger.warn(`[Analytics] Event tracking failed: ${err.message}`);
  }
  return successResponse(res, 200, 'Event tracked');
};

export const trackProjectClick = async (req, res) => {
  const { visitor_id, project_id, click_type } = req.body;
  try {
    await analyticsService.trackProjectClick(visitor_id, project_id, click_type);
  } catch (err) {
    logger.warn(`[Analytics] Project click tracking failed: ${err.message}`);
  }
  return successResponse(res, 200, 'Project click tracked');
};

export const endSession = async (req, res) => {
  const { session_id, time_spent } = req.body;
  try {
    await analyticsService.endSession(session_id, time_spent);
  } catch (err) {
    logger.warn(`[Analytics] End session failed: ${err.message}`);
  }
  return successResponse(res, 200, 'Session ended');
};
