import { create } from 'zustand';

export const useStreamStore = create((set, get) => ({
  streams: [],
  mode: 'grid', // 'grid' or 'free'
  isMuted: false,
  isFullscreen: false,
  toolbarVisible: true,
  toolbarAutoHide: false,
  authState: {
    twitch: null,
    youtube: null,
    kick: null,
  },
  windowPositions: {}, // For free mode positions
  
  // Stream management
  addStream: (stream) =>
    set((state) => ({
      streams: [...state.streams, { ...stream, id: Date.now() }],
    })),
  
  removeStream: (id) =>
    set((state) => ({
      streams: state.streams.filter((s) => s.id !== id),
    })),
  
  renameStream: (id, name) =>
    set((state) => ({
      streams: state.streams.map((s) => 
        s.id === id ? { ...s, customName: name } : s
      ),
    })),
  
  reorderStreams: (newStreams) => set({ streams: newStreams }),
  
  // Mode management
  setMode: (mode) => set({ mode }),
  
  // Mute control
  toggleMuteAll: () => set((state) => ({ isMuted: !state.isMuted })),
  setMuted: (isMuted) => set({ isMuted }),
  
  // Fullscreen control
  toggleFullscreen: () => set((state) => ({ isFullscreen: !state.isFullscreen })),
  
  // Toolbar visibility
  setToolbarVisible: (visible) => set({ toolbarVisible: visible }),
  toggleToolbarAutoHide: () => set((state) => ({ toolbarAutoHide: !state.toolbarAutoHide })),
  
  // Auth state
  setAuthState: (platform, authData) =>
    set((state) => ({
      authState: {
        ...state.authState,
        [platform]: authData,
      },
    })),
  
  getAuthState: (platform) => get().authState[platform],
  
  // Window positions (free mode)
  setWindowPosition: (id, position) =>
    set((state) => ({
      windowPositions: {
        ...state.windowPositions,
        [id]: position,
      },
    })),
  
  // URL state serialization
  toJSON: () => {
    const state = get();
    return {
      streams: state.streams.map(({ url, platform }) => ({ url, platform })),
      mode: state.mode,
    };
  },
  
  fromJSON: (data) => {
    set({
      streams: data.streams?.map((s, i) => ({ ...s, id: Date.now() + i })) || [],
      mode: data.mode || 'grid',
    });
  },
}));
