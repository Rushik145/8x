const SPOTIFY_API_BASE = 'https://api.spotify.com/v1';

export const fetchWebApi = async (endpoint: string, method: string, accessToken: string, body?: any) => {
  const res = await fetch(`${SPOTIFY_API_BASE}/${endpoint}`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    method,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    if (res.status === 401) {
      throw new Error('Token expired or invalid');
    }
    throw new Error(`Spotify API error: ${res.statusText}`);
  }

  // Some endpoints return 204 No Content
  if (res.status === 204) return null;
  
  return await res.json();
};

export const getTopTracks = async (accessToken: string, timeRange = 'short_term', limit = 20) => {
  return fetchWebApi(`me/top/tracks?time_range=${timeRange}&limit=${limit}`, 'GET', accessToken);
};

export const getTopArtists = async (accessToken: string, timeRange = 'short_term', limit = 20) => {
  return fetchWebApi(`me/top/artists?time_range=${timeRange}&limit=${limit}`, 'GET', accessToken);
};

export const getRecentlyPlayed = async (accessToken: string, limit = 20) => {
  return fetchWebApi(`me/player/recently-played?limit=${limit}`, 'GET', accessToken);
};

export const getAudioFeatures = async (accessToken: string, trackIds: string[]) => {
  const ids = trackIds.join(',');
  return fetchWebApi(`audio-features?ids=${ids}`, 'GET', accessToken);
};

export const getUserProfile = async (accessToken: string) => {
  return fetchWebApi('me', 'GET', accessToken);
};
