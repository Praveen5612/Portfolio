import logger from '../../core/logger.js';
import { ApiError } from '../../core/ApiError.js';
import resumeModel from './resume.model.js';
import analyticsService from '../analytics/analytics.service.js';
import { deleteUploadedFile } from '../../utils/file.js';
import { signedDownloadUrl } from '../../config/cloudinary.js';

// Clients always open the resume through /api/resume/file/:id, which redirects to the stored file
// (a fresh signed link for Cloudinary PDFs, whose public URLs are blocked by default).
const withFileLink = (resume) => resume && { ...resume, file_path: `/api/resume/file/${resume.id}` };

class ResumeService {
  async getActiveResume() {
    return withFileLink(await resumeModel.getActiveResume());
  }

  async getAllResumes() {
    return (await resumeModel.getAllResumes()).map(withFileLink);
  }

  /** Where /api/resume/file/:id should redirect: a signed Cloudinary link or the local /uploads path. */
  async getFileLocation(id, download) {
    const resume = await resumeModel.getResumeById(id);
    if (!resume) throw new ApiError(404, 'Resume not found');
    return signedDownloadUrl(resume.file_path, { attachment: download }) ?? resume.file_path;
  }

  async downloadResume(id, visitorId, sessionId, ipAddress) {
    const resume = await resumeModel.getResumeById(id);
    if (!resume) {
      throw new ApiError(404, 'Resume not found');
    }

    await resumeModel.incrementDownloadCount(id);

    // Tracking is best-effort: a missing session or analytics hiccup must never block the download.
    if (visitorId) {
      try {
        await resumeModel.logDownload(visitorId, id, ipAddress);
        if (sessionId) {
          await analyticsService.trackEvent(visitorId, sessionId, 'resume_download', { resume_id: id }, '/resume');
        }
      } catch (err) {
        logger.warn(`Resume download tracking failed: ${err.message}`);
      }
    }

    return withFileLink(resume);
  }

  async uploadResume(file, version) {
    if (!file) {
      throw new ApiError(400, 'No file uploaded');
    }
    
    await resumeModel.deactivateAllOtherResumes();
    const id = await resumeModel.createResume(file, version);
    return id;
  }

  async deleteResume(id) {
    const resume = await resumeModel.getResumeById(id);
    if (!resume) throw ApiError.notFound('Resume not found');
    await resumeModel.deleteResume(id);
    await deleteUploadedFile(resume.file_path);
    return true;
  }

  async getEducation() {
    return await resumeModel.getEducation();
  }

  async getCertifications() {
    return await resumeModel.getCertifications();
  }

  async getAchievements() {
    return await resumeModel.getAchievements();
  }
}

export default new ResumeService();
