import { Router } from 'express';
import {
  getPublicProjects,
  getProject,
  getAdminProjects,
  createProject,
  updateProject,
  publishProject,
  deleteProject,
} from './projects.controller.js';
import { authenticate } from '../../middleware/auth.middleware.js';
import { validateRequest } from '../../middleware/validate.middleware.js';
import { imageUpload } from '../../middleware/upload.middleware.js';
import { UPLOAD_FOLDERS } from '../../core/constants.js';
import { projectSchema, publishSchema } from './projects.validate.js';

const router = Router();
const uploadImages = imageUpload(UPLOAD_FOLDERS.PROJECTS).array('images', 10);

// Admin (registered before /:id so "admin" is never read as an id)
router.get('/admin/all', authenticate, getAdminProjects);

// Public
router.get('/', getPublicProjects);
router.get('/:id', getProject);

// Admin writes
router.post('/', authenticate, uploadImages, validateRequest(projectSchema), createProject);
router.put('/:id', authenticate, uploadImages, validateRequest(projectSchema), updateProject);
router.put('/:id/publish', authenticate, validateRequest(publishSchema), publishProject);
router.patch('/:id/status', authenticate, validateRequest(publishSchema), publishProject);
router.delete('/:id', authenticate, deleteProject);

export default router;
