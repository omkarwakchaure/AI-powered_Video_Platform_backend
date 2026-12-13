import { Router } from 'express';
import { listShorts } from '../controllers/shorts.controller.js';

const router = Router();

router.get('/', listShorts);

export default router;
