import cors from "cors";
import express from "express";
import "./config/env.js";

import aiSummaryRoutes from "./routes/aiSummary.routes.js";
import commentsRoutes from "./routes/comments.routes.js";
import searchRoutes from "./routes/search.routes.js";
import shortsRoutes from "./routes/shorts.routes.js";
import videoRoutes from "./routes/video.routes.js";

import errorMiddleware from "./middleware/error.middleware.js";
import notFoundMiddleware from "./middleware/notFound.middleware.js";

const app = express();

const frontendOrigins = (process.env.FRONTEND_URL || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      const isLocalOrigin = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(
        origin || "",
      );

      callback(
        null,
        !origin || isLocalOrigin || frontendOrigins.includes(origin),
      );
    },
  }),
);

app.use(express.json());

// Health check
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "YouTube backend is running",
  });
});

// API routes
app.use("/api/videos", videoRoutes);
app.use("/api/search", searchRoutes);
app.use("/api/suggest", searchRoutes);
app.use("/api/comments", commentsRoutes);
app.use("/api/shorts", shortsRoutes);
app.use("/api/ai-summary", aiSummaryRoutes);

// Error handling
app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;
