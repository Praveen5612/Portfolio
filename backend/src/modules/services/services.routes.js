import { Router } from 'express';
import {
  getAllServices,
  getAdminServices,
  createService,
  updateService,
  deleteService
} from './services.controller.js';
import { authenticate } from '../../middleware/auth.middleware.js';
import { validateRequest } from '../../middleware/validate.middleware.js';
import { serviceSchema } from './services.validate.js';

const router = Router();

// Public routes
router.get('/', getAllServices);

// Admin routes
router.use(authenticate);
router.get('/admin', getAdminServices);
router.post('/', validateRequest(serviceSchema), createService);
router.put('/:id', validateRequest(serviceSchema), updateService);
router.delete('/:id', deleteService);

export default router;
