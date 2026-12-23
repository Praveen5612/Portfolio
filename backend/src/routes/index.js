import { Router } from 'express';

import authRoutes from '../modules/auth/auth.routes.js';
import adminRoutes from '../modules/admin/admin.routes.js';
import projectsRoutes from '../modules/projects/projects.routes.js';
import skillsRoutes from '../modules/skills/skills.routes.js';
import experienceRoutes from '../modules/experience/experience.routes.js';
import servicesRoutes from '../modules/services/services.routes.js';
import blogsRoutes from '../modules/blogs/blogs.routes.js';
import resumeRoutes from '../modules/resume/resume.routes.js';
import settingsRoutes from '../modules/settings/settings.routes.js';
import contactRoutes from '../modules/contact/contact.routes.js';
import leadsRoutes from '../modules/leads/leads.routes.js';
import analyticsRoutes from '../modules/analytics/analytics.routes.js';
import visitorsRoutes from '../modules/visitors/visitors.routes.js';
import dashboardRoutes from '../modules/dashboard/dashboard.routes.js';
import uploadsRoutes from '../modules/uploads/uploads.routes.js';

const router = Router();

// Auth & admin account
router.use('/auth', authRoutes);
router.use('/admin', adminRoutes);

// Portfolio content (public read, admin write)
router.use('/projects', projectsRoutes);
router.use('/skills', skillsRoutes);
router.use('/experience', experienceRoutes);
router.use('/services', servicesRoutes);
router.use('/blogs', blogsRoutes);
router.use('/resume', resumeRoutes);
router.use('/settings', settingsRoutes);

// Inbound (public submit, admin manage)
router.use('/contact', contactRoutes);
router.use('/leads', leadsRoutes);

// Analytics
router.use('/analytics', analyticsRoutes);
router.use('/visitors', visitorsRoutes);
router.use('/dashboard', dashboardRoutes);

// Files
router.use('/upload', uploadsRoutes);

export default router;
