import { ApiError } from '../../core/ApiError.js';
import { successResponse } from '../../core/response.js';
import resumeService from './resume.service.js';
import { getClientIp } from '../../utils/request.js';

export const getActiveResume = async (req, res) => {
  const data = await resumeService.getActiveResume();
  // Return null gracefully — frontend shows "Resume will be available soon"
  return successResponse(res, 200, 'Active resume retrieved', data ?? null);
};


export const downloadResume = async (req, res) => {
  const { visitor_id, session_id } = req.query;
  const data = await resumeService.downloadResume(req.params.id, visitor_id, session_id, getClientIp(req));
  return successResponse(res, 200, 'Resume downloaded', data);
};

export const openResumeFile = async (req, res) => {
  const id = Number.parseInt(req.params.id, 10);
  if (!Number.isInteger(id) || id < 1) throw new ApiError(400, 'Invalid resume id');
  const location = await resumeService.getFileLocation(id, req.query.download === '1');
  res.set('Cache-Control', 'no-store');
  return res.redirect(302, location);
};

export const getAllResumes = async (req, res) => {
  const data = await resumeService.getAllResumes();
  return successResponse(res, 200, 'All resumes retrieved', data);
};

export const uploadResume = async (req, res) => {
  const { version } = req.body;
  const id = await resumeService.uploadResume(req.file, version);
  return successResponse(res, 201, 'Resume uploaded', { id });
};

export const deleteResume = async (req, res) => {
  await resumeService.deleteResume(req.params.id);
  return successResponse(res, 200, 'Resume deleted');
};

export const getEducation = async (req, res) => {
  const data = await resumeService.getEducation();
  return successResponse(res, 200, 'Education retrieved', data);
};

export const getCertifications = async (req, res) => {
  const data = await resumeService.getCertifications();
  return successResponse(res, 200, 'Certifications retrieved', data);
};

export const getAchievements = async (req, res) => {
  const data = await resumeService.getAchievements();
  return successResponse(res, 200, 'Achievements retrieved', data);
};
