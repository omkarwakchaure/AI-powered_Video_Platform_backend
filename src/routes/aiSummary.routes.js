import { Router } from 'express';
import { createSummary } from '../controllers/aiSummary.controller.js';

const router = Router();

router.get('/:videoId', createSummary);

export default router;
