import { getVideoComments } from '../services/youtube.service.js';

export const listComments = async (req, res) => {
  const { videoId, pageToken } = req.query;

  if (!videoId) {
    return res.status(400).json({ error: 'Missing videoId' });
  }

  const comments = await getVideoComments({ videoId, pageToken });
  res.json(comments);
};
