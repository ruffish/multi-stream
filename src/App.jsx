import React, { useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import { useStreamStore } from './store/streamStore';
import { urlState } from './utils/urlState';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import GlobalControls from './components/GlobalControls';
import StreamContainer from './components/StreamContainer';
import './styles/App.css';

function App() {
  const isFullscreen = useStreamStore((state) => state.isFullscreen);
  const streams = useStreamStore((state) => state.streams);
  const setMode = useStreamStore((state) => state.setMode);
  const reorderStreams = useStreamStore((state) => state.reorderStreams);
  const toolbarAutoHide = useStreamStore((state) => state.toolbarAutoHide);
  const toolbarVisible = useStreamStore((state) => state.toolbarVisible);
  
  // Enable keyboard shortcuts
  useKeyboardShortcuts();
  
  // Load URL params on mount
  useEffect(() => {
    const { streams: urlStreams, mode } = urlState.parseUrlParams();
    if (urlStreams.length > 0) {
      reorderStreams(urlStreams);
    }
    if (mode !== 'grid') {
      setMode(mode);
    }
  }, []);
  
  // Update URL when streams change
  useEffect(() => {
    const newUrl = urlState.buildShareUrl(streams);
    window.history.replaceState({}, '', newUrl);
  }, [streams]);
  
  return (
    <div className={`app ${isFullscreen ? 'fullscreen' : ''}`}>
      <GlobalControls />
      <StreamContainer toolbarHidden={toolbarAutoHide && !toolbarVisible} />
      <Toaster position="top-right" />
    </div>
  );
}

export default App;
