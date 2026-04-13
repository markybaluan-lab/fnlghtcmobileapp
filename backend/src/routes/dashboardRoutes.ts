import express from 'express';
import { getDashboardMetrics } from '../controllers/dashboardController';

const router = express.Router();

// GET /api/v1/dashboard/metrics
router.get('/metrics', getDashboardMetrics);

export default router;
