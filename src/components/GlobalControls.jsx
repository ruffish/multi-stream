import React, { useState } from 'react';
import { useStreamStore } from '../store/streamStore';
import { detectPlatform } from '../utils/platforms';
import { toast } from 'react-hot-toast';
import ShareButton from './ShareButton';
import HelpModal from './HelpModal';
import '../styles/GlobalControls.css';

const GlobalControls = () => {
  const [streamInput, setStreamInput] = useState('');
  const [isAddingStream, setIsAddingStream] = useState(false);
  const [showSuggestion, setShowSuggestion] = useState(false);
  const [selectedSuggestion, setSelectedSuggestion] = useState(0);
  const [isNearTop, setIsNearTop] = useState(false);
  
  const addStream = useStreamStore((state) => state.addStream);
  const removeStream = useStreamStore((state) => state.removeStream);
  const reorderStreams = useStreamStore((state) => state.reorderStreams);
  const toggleMuteAll = useStreamStore((state) => state.toggleMuteAll);
  const toggleFullscreen = useStreamStore((state) => state.toggleFullscreen);
  const setMode = useStreamStore((state) => state.setMode);
  const isMuted = useStreamStore((state) => state.isMuted);
  const isFullscreen = useStreamStore((state) => state.isFullscreen);
  const mode = useStreamStore((state) => state.mode);
  const streams = useStreamStore((state) => state.streams);
  const toolbarAutoHide = useStreamStore((state) => state.toolbarAutoHide);
  const toggleToolbarAutoHide = useStreamStore((state) => state.toggleToolbarAutoHide);
  const toolbarVisible = useStreamStore((state) => state.toolbarVisible);
  const setToolbarVisible = useStreamStore((state) => state.setToolbarVisible);
  
  const suggestions = showSuggestion ? [
    { label: `Twitch: ${streamInput}`, url: `https://www.twitch.tv/${streamInput}`, platform: 'twitch' },
    { label: `YouTube: ${streamInput}`, url: `https://www.youtube.com/watch?v=${streamInput}`, platform: 'youtube' },
    { label: `Kick: ${streamInput}`, url: `https://kick.com/${streamInput}`, platform: 'kick' },
  ] : [];
  
  const handleAddStream = (customUrl = null, customPlatform = null) => {
    const inputValue = customUrl || streamInput;
    
    if (!inputValue.trim()) {
      toast.error('Please enter a stream URL');
      return;
    }
    
    let platform = customPlatform || detectPlatform(inputValue);
    let url = inputValue;
    
    if (platform === 'twitch-username') {
      setShowSuggestion(true);
      return;
    }
    
    // Handle compact formats from URL params
    if (platform === 'twitch' && !inputValue.includes('twitch.tv')) {
      // It's just a username
      url = inputValue;
    } else if (platform === 'youtube' && /^[a-zA-Z0-9_-]{11}$/.test(inputValue)) {
      // It's just a video ID
      url = inputValue;
    } else if (platform === 'kick' && !inputValue.includes('kick.com')) {
      // It's just a channel name
      url = inputValue;
    }
    
    if (!platform) {
      toast.error('Unsupported platform. Try Twitch, YouTube, or Kick URLs.');
      return;
    }
    
    addStream({
      url,
      platform,
    });
    
    setStreamInput('');
    setShowSuggestion(false);
    toast.success('Stream added!');
  };
  
  const handleClearAll = () => {
    if (window.confirm('Remove all streams?')) {
      streams.forEach(s => removeStream(s.id));
      toast.success('All streams cleared');
    }
  };
  
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      if (showSuggestion && suggestions.length > 0) {
        const selected = suggestions[selectedSuggestion];
        handleAddStream(selected.url, selected.platform);
      } else {
        handleAddStream();
      }
    } else if (e.key === 'ArrowDown' && showSuggestion) {
      e.preventDefault();
      setSelectedSuggestion((prev) => (prev + 1) % suggestions.length);
    } else if (e.key === 'ArrowUp' && showSuggestion) {
      e.preventDefault();
      setSelectedSuggestion((prev) => (prev - 1 + suggestions.length) % suggestions.length);
    } else if (e.key === 'Escape') {
      setShowSuggestion(false);
    }
  };
  
  const handleInputChange = (e) => {
    const value = e.target.value;
    setStreamInput(value);
    
    // Hide suggestions if input is cleared
    if (!value.trim()) {
      setShowSuggestion(false);
    }
  };
  
  // Mouse tracking for auto-hide
  React.useEffect(() => {
    if (!toolbarAutoHide) return;
    
    const handleMouseMove = (e) => {
      const threshold = 80; // pixels from top to trigger reveal
      setIsNearTop(e.clientY < threshold);
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [toolbarAutoHide]);
  
  // Control toolbar visibility based on auto-hide and mouse position
  React.useEffect(() => {
    if (toolbarAutoHide) {
      setToolbarVisible(isNearTop || showSuggestion);
    } else {
      setToolbarVisible(true);
    }
  }, [toolbarAutoHide, isNearTop, showSuggestion, setToolbarVisible]);
  
  return (
    <div className={`global-controls ${toolbarAutoHide && !toolbarVisible ? 'hidden' : ''}`}>
      <div className="controls-container">
        {/* Add Stream Section */}
        <div className="add-stream-section">
          <div className="input-wrapper">
            <input
              type="text"
              placeholder="Paste URL or type username..."
              value={streamInput}
              onChange={handleInputChange}
              onKeyDown={handleKeyPress}
              className="stream-input"
              disabled={isAddingStream}
            />
            {showSuggestion && suggestions.length > 0 && (
              <div className="suggestions-dropdown">
                {suggestions.map((suggestion, idx) => (
                  <div
                    key={idx}
                    className={`suggestion-item ${idx === selectedSuggestion ? 'selected' : ''}`}
                    onClick={() => handleAddStream(suggestion.url, suggestion.platform)}
                    onMouseEnter={() => setSelectedSuggestion(idx)}
                  >
                    <span className="suggestion-label">{suggestion.label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
          <button 
            onClick={() => handleAddStream()}
            className="btn btn-primary btn-icon"
            disabled={isAddingStream}
            title="Add stream"
          >
            {isAddingStream ? '...' : '+'}
          </button>
        </div>
        
        {/* Control Buttons */}
        <div className="control-buttons">
          <button
            onClick={toggleMuteAll}
            className={`btn btn-control btn-icon ${isMuted ? 'active' : ''}`}
            title={isMuted ? 'Unmute all streams' : 'Mute all streams'}
          >
            {isMuted ? '🔇' : '🔊'}
          </button>
          
          <button
            onClick={() => setMode(mode === 'grid' ? 'free' : 'grid')}
            className="btn btn-control btn-icon"
            title={mode === 'grid' ? 'Switch to free mode' : 'Switch to grid mode'}
          >
            {mode === 'grid' ? '🔲' : '✋'}
          </button>
          
          <button
            onClick={toggleFullscreen}
            className={`btn btn-control btn-icon ${isFullscreen ? 'active' : ''}`}
            title={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
          >
            ⛶
          </button>
          
          <button
            onClick={toggleToolbarAutoHide}
            className={`btn btn-control btn-icon ${toolbarAutoHide ? 'active' : ''}`}
            title={toolbarAutoHide ? 'Pin toolbar (disable auto-hide)' : 'Enable auto-hide toolbar'}
          >
            {toolbarAutoHide ? '👁️' : '📌'}
          </button>
          
          <button
            onClick={() => {
              window.location.reload();
            }}
            className="btn btn-control btn-icon"
            title="Reload all streams"
          >
            🔄
          </button>
          
          <ShareButton />
          
          <button
            onClick={handleClearAll}
            className="btn btn-control btn-icon btn-danger"
            title="Remove all streams"
            disabled={streams.length === 0}
          >
            🗑️
          </button>
          
          <HelpModal />
        </div>
        
        {/* Stream Info */}
        <div className="stream-info">
          <span className="stream-count">
            {streams.length} {streams.length === 1 ? 'stream' : 'streams'} active
          </span>
        </div>
      </div>
    </div>
  );
};

export default GlobalControls;
