import express from 'express';
import { createCareLog, getPatientCareLogs } from '../controllers/careLog.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

router.post('/', protect, createCareLog);
router.get('/patient/:patientId', protect, getPatientCareLogs);

export default router;
