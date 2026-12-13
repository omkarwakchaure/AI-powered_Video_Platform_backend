import AppError from '../utils/AppError.js';
import { getRequiredEnv } from '../config/env.js';

const youtubeApiUrl = (resource, params) => {
  const url = new URL(`https://youtube.googleapis.com/youtube/v3/${resource}`);

  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, value);
    }
  }

  url.searchParams.set('key', getRequiredEnv('GOOGLE_API_KEY'));
  return url;
};

const fetchYouTubeJson = async (url) => {
  const response = await fetch(url);
  const data = await response.json();

  if (!response.ok) {
    throw new AppError(data.error?.message || 'YouTube API request failed', response.status);
  }

  return data;
};

export const getPopularVideos = ({ pageToken = '' } = {}) =>
  fetchYouTubeJson(
    youtubeApiUrl('videos', {
      part: 'snippet,contentDetails,statistics',
      chart: 'mostPopular',
      maxResults: '12',
      regionCode: 'IN',
      pageToken,
    })
  );

export const searchVideos = ({ query, pageToken = '' }) =>
  fetchYouTubeJson(
    youtubeApiUrl('search', {
      part: 'snippet',
      type: 'video',
      maxResults: '25',
      q: query,
      pageToken,
    })
  );

export const getSearchSuggestions = async (query) => {
  const url = new URL('https://suggestqueries.google.com/complete/search');
  url.searchParams.set('client', 'firefox');
  url.searchParams.set('ds', 'yt');
  url.searchParams.set('q', query);

  const response = await fetch(url);
  const data = await response.json();

  if (!response.ok) {
    throw new AppError('Search suggestions request failed', response.status);
  }

  return data[1];
};

export const getVideoComments = ({ videoId, pageToken = '' }) =>
  fetchYouTubeJson(
    youtubeApiUrl('commentThreads', {
      part: 'snippet,replies',
      videoId,
      maxResults: '20',
      pageToken,
    })
  );

export const getVideoDetails = async (videoId) => {
  const data = await fetchYouTubeJson(
    youtubeApiUrl('videos', {
      part: 'snippet,contentDetails',
      id: videoId,
    })
  );
  const video = data.items?.[0];

  if (!video) {
    throw new AppError('Video not found', 404);
  }

  return video;
};

export const getShorts = async ({ pageToken = '' } = {}) => {
  const searchData = await searchVideos({ query: 'trending shorts', pageToken });
  const ids = (searchData.items || []).map((item) => item.id.videoId).filter(Boolean);

  if (!ids.length) {
    return { items: [], nextPageToken: searchData.nextPageToken || null };
  }

  const videosData = await fetchYouTubeJson(
    youtubeApiUrl('videos', {
      part: 'contentDetails,snippet',
      id: ids.join(','),
    })
  );

  const items = (videosData.items || []).filter((video) => {
    const duration = video.contentDetails.duration;
    const match = duration.match(/PT(?:(\d+)M)?(?:(\d+)S)?/);
    const minutes = Number(match?.[1] || 0);
    const seconds = Number(match?.[2] || 0);

    return minutes === 0 && seconds <= 60;
  });

  return { items, nextPageToken: searchData.nextPageToken || null };
};
