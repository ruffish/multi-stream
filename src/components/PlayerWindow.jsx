import React, { useState } from 'react';
import { useStreamStore } from '../store/streamStore';
import { PLATFORMS } from '../utils/platforms';
import '../styles/PlayerWindow.css';

const PlayerWindow = ({ stream, isDragging }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(stream.customName || '');
  const removeStream = useStreamStore((state) => state.removeStream);
  const renameStream = useStreamStore((state) => state.renameStream);
  const isMuted = useStreamStore((state) => state.isMuted);
  
  const platform = PLATFORMS[stream.platform];
  
  if (!platform) {
    return (
      <div className="player-window error">
        <div className="player-error">
          <p>Unknown platform: {stream.platform}</p>
          <button onClick={() => removeStream(stream.id)} className="close-btn">×</button>
        </div>
      </div>
    );
  }
  
  let embedUrl = '';
  if (stream.platform === 'twitch') {
    let channel = platform.extractChannel(stream.url);
    // If extraction fails, assume it's just a username
    if (!channel) channel = stream.url;
    embedUrl = platform.embedUrl(channel);
  } else if (stream.platform === 'youtube') {
    let videoId = platform.extractVideoId(stream.url);
    // If extraction fails, assume it's just a video ID
    if (!videoId) videoId = stream.url;
    embedUrl = platform.embedUrl(videoId);
  } else if (stream.platform === 'kick') {
    let channel = platform.extractChannel(stream.url);
    // If extraction fails, assume it's just a channel name
    if (!channel) channel = stream.url;
    embedUrl = platform.embedUrl(channel);
  }
  
  return (
    <div 
      className="player-window" 
      style={{ opacity: isDragging ? 0.7 : 1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Overlay Header - Shows on Hover */}
      <div className={`player-overlay-header ${isHovered ? 'visible' : ''}`}>
        <span className="platform-icon">{platform.icon}</span>
        {isEditing ? (
          <input
            type="text"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            onBlur={() => {
              renameStream(stream.id, editName);
              setIsEditing(false);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                renameStream(stream.id, editName);
                setIsEditing(false);
              } else if (e.key === 'Escape') {
                setEditName(stream.customName || '');
                setIsEditing(false);
              }
            }}
            autoFocus
            className="stream-title-edit"
          />
        ) : (
          <span 
            className="stream-title" 
            onDoubleClick={() => setIsEditing(true)}
            title="Double-click to rename"
          >
            {stream.customName || stream.url}
          </span>
        )}
        <button 
          onClick={() => removeStream(stream.id)} 
          className="close-btn"
          title="Remove stream"
        >
          ×
        </button>
      </div>
      
      <div className="player-container">
        {isLoading && <div className="loading-spinner" />}
        
        {!hasError ? (
          <iframe
            key={stream.id}
            src={embedUrl}
            title={`${platform.name} video player`}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            onLoad={() => setIsLoading(false)}
            onError={() => {
              setHasError(true);
              setIsLoading(false);
            }}
            className="player-iframe"
          />
        ) : (
          <div className="player-error">
            <p>Failed to load stream</p>
            <p className="error-detail">{stream.url}</p>
            <button onClick={() => window.location.reload()} className="retry-btn">
              Retry
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PlayerWindow;
