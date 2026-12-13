import { Router } from 'express';
import { listComments } from '../controllers/comments.controller.js';

const router = Router();

router.get('/', listComments);

export default router;
