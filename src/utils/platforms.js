// Platform configuration and adapter pattern
export const PLATFORMS = {
  twitch: {
    name: 'Twitch',
    url: 'https://www.twitch.tv',
    embedUrl: (channel) => `https://player.twitch.tv/?channel=${channel}&parent=${window.location.hostname}`,
    extractChannel: (url) => {
      const match = url.match(/twitch\.tv\/(\w+)/i);
      return match ? match[1] : null;
    },
    requiresAuth: true,
    icon: '📺',
  },
  youtube: {
    name: 'YouTube',
    url: 'https://www.youtube.com',
    embedUrl: (videoId) => `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=0&enablejsapi=1`,
    extractVideoId: (url) => {
      const patterns = [
        /youtube\.com\/watch\?v=([^&]+)/i,
        /youtu\.be\/([^?&]+)/i,
        /youtube-nocookie\.com\/embed\/([^?&]+)/i,
      ];
      for (const pattern of patterns) {
        const match = url.match(pattern);
        if (match) return match[1];
      }
      return null;
    },
    requiresAuth: false,
    icon: '▶️',
  },
  kick: {
    name: 'Kick',
    url: 'https://kick.com',
    embedUrl: (channel) => `https://player.kick.com/?channel=${channel}`,
    extractChannel: (url) => {
      const match = url.match(/kick\.com\/(\w+)/i);
      return match ? match[1] : null;
    },
    requiresAuth: false,
    icon: '🎮',
  },
};

export const detectPlatform = (url) => {
  if (!url) return null;
  
  // Check if it's just a username (no dots, slashes, or protocol)
  if (!url.includes('.') && !url.includes('/') && !url.includes(':')) {
    return 'twitch-username';
  }
  
  // Check if it's a YouTube video ID (11 characters, alphanumeric with _ and -)
  if (/^[a-zA-Z0-9_-]{11}$/.test(url)) {
    return 'youtube';
  }
  
  for (const [key, platform] of Object.entries(PLATFORMS)) {
    if (url.includes(platform.url)) {
      return key;
    }
  }
  return null;
};

export const getPlatformAdapter = (platform) => {
  return PLATFORMS[platform] || null;
};
