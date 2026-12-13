const errorMiddleware = (error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  console.error(error);
  const status = Number.isInteger(error.status) ? error.status : 500;

  if (req.path.startsWith('/api/ai-summary') && status === 429) {
    return res.status(429).json({
      message: 'AI service is rate-limited right now. Please try again in a minute.',
    });
  }

  res.status(status).json({
    error: status === 500 ? 'Internal server error' : error.message,
    ...(req.path.startsWith('/api/ai-summary') ? { message: error.message } : {}),
  });
};

export default errorMiddleware;
