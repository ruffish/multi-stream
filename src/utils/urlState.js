// URL state management for sharable links
// Compact format: TTV-username, YT-videoId, KIK-channel
const PLATFORM_CODES = {
  twitch: 'TTV',
  youtube: 'YT',
  kick: 'KIK',
};

const CODE_TO_PLATFORM = {
  TTV: 'twitch',
  YT: 'youtube',
  KIK: 'kick',
};

const encodeStreams = (streams) => {
  return streams
    .map((s) => {
      const code = PLATFORM_CODES[s.platform];
      if (!code) return null;
      
      // Extract the identifier from the URL or use custom name
      let identifier = s.url;
      
      if (s.platform === 'twitch') {
        // Extract channel name from URL or use as-is
        const match = s.url.match(/twitch\.tv\/(\w+)/i);
        identifier = match ? match[1] : s.url;
      } else if (s.platform === 'youtube') {
        // Extract video ID from URL or use as-is
        const patterns = [
          /youtube\.com\/watch\?v=([^&]+)/i,
          /youtu\.be\/([^?&]+)/i,
          /youtube-nocookie\.com\/embed\/([^?&]+)/i,
        ];
        for (const pattern of patterns) {
          const match = s.url.match(pattern);
          if (match) {
            identifier = match[1];
            break;
          }
        }
      } else if (s.platform === 'kick') {
        // Extract channel name from URL or use as-is
        const match = s.url.match(/kick\.com\/(\w+)/i);
        identifier = match ? match[1] : s.url;
      }
      
      return `${code}-${identifier}`;
    })
    .filter(Boolean)
    .join('_');
};

const decodeStreams = (encoded) => {
  if (!encoded) return [];
  
  return encoded.split('_').map((item, idx) => {
    const [code, identifier] = item.split('-');
    const platform = CODE_TO_PLATFORM[code];
    
    if (!platform || !identifier) return null;
    
    // Reconstruct the URL based on platform
    let url = identifier;
    if (platform === 'twitch' && !identifier.includes('twitch.tv')) {
      url = identifier; // Will be processed by platform adapter
    } else if (platform === 'youtube' && identifier.length === 11) {
      url = identifier; // Will be processed by platform adapter
    } else if (platform === 'kick' && !identifier.includes('kick.com')) {
      url = identifier; // Will be processed by platform adapter
    }
    
    return {
      id: Date.now() + idx,
      platform,
      url,
    };
  }).filter(Boolean);
};

const buildShareUrl = (streams, mode = 'grid', baseUrl = window.location.origin) => {
  const encoded = encodeStreams(streams);
  const params = new URLSearchParams();
  if (encoded) params.set('streams', encoded);
  if (mode !== 'grid') params.set('mode', mode);
  
  return `${baseUrl}?${params.toString()}`;
};

const parseUrlParams = () => {
  const params = new URLSearchParams(window.location.search);
  const streams = decodeStreams(params.get('streams'));
  const mode = params.get('mode') || 'grid';
  
  return { streams, mode };
};

export const urlState = {
  encodeStreams,
  decodeStreams,
  buildShareUrl,
  parseUrlParams,
};
