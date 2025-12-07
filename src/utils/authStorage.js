// Persistent authentication storage
const STORAGE_KEYS = {
  TWITCH_AUTH: 'multi_stream_twitch_auth',
  TWITCH_MATURITY: 'multi_stream_twitch_maturity',
  AUTH_STATE: 'multi_stream_auth_state',
};

export const authStorage = {
  // Twitch specific
  setTwitchAuth: (authData) => {
    localStorage.setItem(STORAGE_KEYS.TWITCH_AUTH, JSON.stringify(authData));
  },
  
  getTwitchAuth: () => {
    const stored = localStorage.getItem(STORAGE_KEYS.TWITCH_AUTH);
    return stored ? JSON.parse(stored) : null;
  },
  
  clearTwitchAuth: () => {
    localStorage.removeItem(STORAGE_KEYS.TWITCH_AUTH);
  },
  
  // Twitch maturity confirmation
  setTwitchMaturityConfirmed: () => {
    localStorage.setItem(STORAGE_KEYS.TWITCH_MATURITY, JSON.stringify({
      confirmed: true,
      timestamp: Date.now(),
    }));
  },
  
  isTwitchMaturityConfirmed: () => {
    const stored = localStorage.getItem(STORAGE_KEYS.TWITCH_MATURITY);
    return stored ? JSON.parse(stored).confirmed : false;
  },
  
  // General auth state for all platforms
  setAuthState: (platform, authData) => {
    const state = JSON.parse(localStorage.getItem(STORAGE_KEYS.AUTH_STATE) || '{}');
    state[platform] = authData;
    localStorage.setItem(STORAGE_KEYS.AUTH_STATE, JSON.stringify(state));
  },
  
  getAuthState: (platform) => {
    const state = JSON.parse(localStorage.getItem(STORAGE_KEYS.AUTH_STATE) || '{}');
    return state[platform] || null;
  },
  
  getAllAuthState: () => {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.AUTH_STATE) || '{}');
  },
  
  clearAllAuth: () => {
    localStorage.removeItem(STORAGE_KEYS.TWITCH_AUTH);
    localStorage.removeItem(STORAGE_KEYS.TWITCH_MATURITY);
    localStorage.removeItem(STORAGE_KEYS.AUTH_STATE);
  },
};
