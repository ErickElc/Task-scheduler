import { Router } from 'express';
import authRoutes from './auth';
import taskRoutes from './tasks';

const router = Router();

// API v1 routes
router.use('/auth', authRoutes);
router.use('/tasks', taskRoutes);

export default router;
