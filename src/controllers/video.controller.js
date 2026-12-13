import { getPopularVideos } from '../services/youtube.service.js';

export const listVideos = async (req, res) => {
  const videos = await getPopularVideos({ pageToken: req.query.pageToken });
  res.json(videos);
};
