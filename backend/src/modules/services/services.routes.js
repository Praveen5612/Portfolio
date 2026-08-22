import { Router } from 'express';
import {
  getAllServices,
  getAdminServices,
  createService,
  updateService,
  deleteService
} from './services.controller.js';
import { authenticate } from '../../middleware/auth.middleware.js';

const router = Router();

// Public routes
router.get('/', getAllServices);

// Admin routes
router.use(authenticate);
router.get('/admin', getAdminServices);
router.post('/', createService);
router.put('/:id', updateService);
router.delete('/:id', deleteService);

export default router;
