import { Router } from 'express';
import { listVideos } from '../controllers/video.controller.js';

const router = Router();

router.get('/', listVideos);

export default router;
