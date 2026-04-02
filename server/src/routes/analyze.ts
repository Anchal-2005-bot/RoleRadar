import { Router } from 'express';
import { analyzeResumeEndpoint } from '../controllers/analysisController.js';

const router = Router();

router.post('/', analyzeResumeEndpoint);

export default router;
