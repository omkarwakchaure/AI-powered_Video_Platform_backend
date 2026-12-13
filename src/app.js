import { existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import cors from 'cors';
import express from 'express';
import './config/env.js';
import aiSummaryRoutes from './routes/aiSummary.routes.js';
import commentsRoutes from './routes/comments.routes.js';
import searchRoutes from './routes/search.routes.js';
import shortsRoutes from './routes/shorts.routes.js';
import videoRoutes from './routes/video.routes.js';
import errorMiddleware from './middleware/error.middleware.js';
import notFoundMiddleware from './middleware/notFound.middleware.js';

const app = express();
const frontendBuildPath = resolve(dirname(fileURLToPath(import.meta.url)), '../../frontend/dist');
const frontendOrigins = (process.env.FRONTEND_URL || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      const isLocalOrigin = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin || '');
      callback(null, !origin || isLocalOrigin || frontendOrigins.includes(origin));
    },
  })
);

app.use(express.json());

app.use('/api/videos', videoRoutes);
app.use('/api/search', searchRoutes);
app.use('/api/suggest', searchRoutes);
app.use('/api/comments', commentsRoutes);
app.use('/api/shorts', shortsRoutes);
app.use('/api/ai-summary', aiSummaryRoutes);

if (existsSync(frontendBuildPath)) {
  app.use(express.static(frontendBuildPath));
  app.get(/.*/, (req, res, next) => {
    if (req.path.startsWith('/api/')) {
      return next();
    }

    res.sendFile(resolve(frontendBuildPath, 'index.html'));
  });
}

app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;
