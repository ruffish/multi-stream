import React, { useState } from 'react';
import '../styles/HelpModal.css';

const HelpModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="btn btn-control btn-icon help-btn"
        title="Show keyboard shortcuts and help"
      >
        ❓
      </button>
      
      {isOpen && (
        <div className="modal-overlay" onClick={() => setIsOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Keyboard Shortcuts</h2>
              <button onClick={() => setIsOpen(false)} className="modal-close">×</button>
            </div>
            
            <div className="modal-body">
              <div className="shortcut-list">
                <div className="shortcut-item">
                  <kbd>Ctrl/Cmd + M</kbd>
                  <span>Mute/Unmute all streams</span>
                </div>
                <div className="shortcut-item">
                  <kbd>Ctrl/Cmd + F</kbd>
                  <span>Toggle fullscreen</span>
                </div>
                <div className="shortcut-item">
                  <kbd>Ctrl/Cmd + G</kbd>
                  <span>Switch Grid/Free mode</span>
                </div>
                <div className="shortcut-item">
                  <kbd>Ctrl/Cmd + R</kbd>
                  <span>Reload page</span>
                </div>
                <div className="shortcut-item">
                  <kbd>Ctrl/Cmd + K</kbd>
                  <span>Clear all streams</span>
                </div>
                <div className="shortcut-item">
                  <kbd>?</kbd>
                  <span>Show this help</span>
                </div>
              </div>
              
              <div className="help-section">
                <h3>How to Use</h3>
                <ol>
                  <li>Paste a stream URL from Twitch, YouTube, or Kick</li>
                  <li>Click "Add Stream" or press Enter</li>
                  <li>Switch between Grid and Free modes</li>
                  <li>In Free mode, drag and resize streams</li>
                  <li>Share your setup using the Share button</li>
                </ol>
              </div>
              
              <div className="help-section">
                <h3>Supported Platforms</h3>
                <ul>
                  <li>📺 Twitch - https://www.twitch.tv/channel</li>
                  <li>▶️ YouTube - https://www.youtube.com/watch?v=ID</li>
                  <li>🎮 Kick - https://kick.com/channel</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default HelpModal;
