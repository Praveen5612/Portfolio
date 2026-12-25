import { Router } from 'express';
import {
  getActiveResume,
  downloadResume,
  openResumeFile,
  getAllResumes,
  uploadResume,
  deleteResume,
  getEducation,
  getCertifications,
  getAchievements
} from './resume.controller.js';
import { authenticate } from '../../middleware/auth.middleware.js';
import { validateRequest } from '../../middleware/validate.middleware.js';
import { resumeUploadSchema, resumeDownloadSchema } from './resume.validate.js';
import { documentUpload } from '../../middleware/upload.middleware.js';
import { UPLOAD_FOLDERS } from '../../core/constants.js';
import { sectionsAdminRouter } from './resume.sections.js';

const router = Router();

// Public endpoints
router.get('/active', getActiveResume);
router.get('/file/:id', openResumeFile);
router.get('/download/:id', validateRequest(resumeDownloadSchema, 'query'), downloadResume);
router.get('/education', getEducation);
router.get('/certifications', getCertifications);
router.get('/achievements', getAchievements);

// Admin endpoints
router.use(authenticate);
router.get('/admin/all', getAllResumes);

router.post('/upload', documentUpload(UPLOAD_FOLDERS.RESUMES).single('resume'), validateRequest(resumeUploadSchema), uploadResume);
router.delete('/:id', deleteResume);

// Education, certifications, achievements (Admin → About page)
router.use(sectionsAdminRouter());

export default router;
