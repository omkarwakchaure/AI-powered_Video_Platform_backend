import { getSearchSuggestions, searchVideos as searchYouTubeVideos } from '../services/youtube.service.js';

export const searchVideos = async (req, res) => {
  const { q: query, pageToken } = req.query;

  if (!query) {
    return res.status(400).json({ error: "Missing query parameter 'q'" });
  }

  const results = await searchYouTubeVideos({ query, pageToken });
  res.json(results);
};

export const getSuggestions = async (req, res) => {
  const { q: query } = req.query;

  if (!query) {
    return res.status(400).json({ error: "Missing query parameter 'q'" });
  }

  const suggestions = await getSearchSuggestions(query);
  res.json(suggestions);
};
