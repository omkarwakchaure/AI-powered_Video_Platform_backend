import { generateSummary } from '../services/aiSummary.service.js';

export const createSummary = async (req, res) => {
  const { videoId } = req.params;

  if (!videoId) {
    return res.status(400).json({ message: 'Missing videoId' });
  }

  const summary = await generateSummary(videoId);
  res.json(summary);
};
