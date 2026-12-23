import { Router } from 'express';
import {
  getPublicBlogs,
  getBlogDetails,
  getAdminBlogs,
  createBlog,
  updateBlog,
  deleteBlog,
  toggleBlogStatus,
} from './blogs.controller.js';
import { authenticate } from '../../middleware/auth.middleware.js';
import { validateRequest } from '../../middleware/validate.middleware.js';
import { imageUpload } from '../../middleware/upload.middleware.js';
import { UPLOAD_FOLDERS } from '../../core/constants.js';
import { blogSchema, publishBlogSchema } from './blogs.validate.js';

const router = Router();
const uploadThumbnail = imageUpload(UPLOAD_FOLDERS.BLOGS).single('thumbnail');

// Admin (registered before /:slug so "admin" is never read as a slug)
router.get('/admin/all', authenticate, getAdminBlogs);

// Public
router.get('/', getPublicBlogs);
router.get('/:slug', getBlogDetails);

// Admin writes
router.post('/', authenticate, uploadThumbnail, validateRequest(blogSchema), createBlog);
router.put('/:id', authenticate, uploadThumbnail, validateRequest(blogSchema), updateBlog);
router.patch('/:id/status', authenticate, validateRequest(publishBlogSchema), toggleBlogStatus);
router.delete('/:id', authenticate, deleteBlog);

export default router;
