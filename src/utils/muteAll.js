// Utilities to send mute/unmute commands to embedded players.
// Cross-origin embeds limit direct control, so we use platform-supported postMessage
// hooks where available and fall back to best-effort iframe properties.

const isYouTube = (src = '') => src.includes('youtube-nocookie.com') || src.includes('youtube.com');
const isTwitch = (src = '') => src.includes('player.twitch.tv');
const isKick = (src = '') => src.includes('player.kick.com');

const sendMessage = (iframe, payload) => {
  try {
    iframe.contentWindow?.postMessage(payload, '*');
  } catch (_err) {
    // Ignore failures; some players may block programmatic control.
  }
};

const muteYouTube = (iframe, muted) => {
  // YouTube IFrame Player API uses stringified JSON commands.
  const message = JSON.stringify({
    event: 'command',
    func: muted ? 'mute' : 'unMute',
    args: [],
  });
  sendMessage(iframe, message);
};

const muteTwitch = (iframe, muted) => {
  // Twitch embed responds to command events when JS API is enabled.
  const message = JSON.stringify({
    event: 'command',
    func: muted ? 'mute' : 'unmute',
  });
  sendMessage(iframe, message);
};

const muteKick = (iframe, muted) => {
  // Kick embed postMessage API is undocumented; send a hint message and fallback.
  const message = JSON.stringify({
    source: 'kick-embed',
    type: 'player:mute',
    muted,
  });
  sendMessage(iframe, message);
};

export const applyGlobalMute = (muted) => {
  const iframes = Array.from(document.querySelectorAll('iframe.player-iframe'));
  if (!iframes.length) return;

  iframes.forEach((iframe) => {
    const src = iframe.src || '';

    if (isYouTube(src)) {
      muteYouTube(iframe, muted);
    } else if (isTwitch(src)) {
      muteTwitch(iframe, muted);
    } else if (isKick(src)) {
      muteKick(iframe, muted);
    }

    // Best-effort fallback: set muted/volume if browser allows.
    try {
      iframe.muted = muted;
      iframe.volume = muted ? 0 : 1;
    } catch (_err) {
      // Ignore; many browsers disallow this on iframes.
    }
  });

  // Retry once shortly after toggle to catch iframes that finished loading late.
  setTimeout(() => {
    iframes.forEach((iframe) => {
      const src = iframe.src || '';
      if (isYouTube(src)) {
        muteYouTube(iframe, muted);
      } else if (isTwitch(src)) {
        muteTwitch(iframe, muted);
      } else if (isKick(src)) {
        muteKick(iframe, muted);
      }
    });
  }, 400);
};
