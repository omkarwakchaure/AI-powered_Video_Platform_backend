import { getShorts } from '../services/youtube.service.js';

export const listShorts = async (req, res) => {
  const shorts = await getShorts({ pageToken: req.query.pageToken });
  res.json(shorts);
};
