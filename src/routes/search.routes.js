import { Router } from 'express';
import { getSuggestions, searchVideos } from '../controllers/search.controller.js';

const router = Router();

router.get('/', searchVideos);
router.get('/suggest', getSuggestions);

export default router;
