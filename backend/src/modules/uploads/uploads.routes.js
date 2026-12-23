import { Router } from 'express';
import { uploadProfileAvatar, uploadGenericFile } from './uploads.controller.js';
import { authenticate } from '../../middleware/auth.middleware.js';
import { imageUpload } from '../../middleware/upload.middleware.js';
import { UPLOAD_FOLDERS } from '../../core/constants.js';

const router = Router();

router.use(authenticate);

router.post('/profile', imageUpload(UPLOAD_FOLDERS.PROFILE).single('avatar'), uploadProfileAvatar);
router.post('/misc', imageUpload(UPLOAD_FOLDERS.MISC).single('file'), uploadGenericFile);

export default router;
