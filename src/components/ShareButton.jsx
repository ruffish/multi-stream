import React, { useState } from 'react';
import { useStreamStore } from '../store/streamStore';
import { urlState } from '../utils/urlState';
import { toast } from 'react-hot-toast';
import '../styles/ShareButton.css';

const ShareButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const streams = useStreamStore((state) => state.streams);
  const mode = useStreamStore((state) => state.mode);
  
  const handleShare = () => {
    if (streams.length === 0) {
      toast.error('Add some streams first!');
      return;
    }
    
    const shareUrl = urlState.buildShareUrl(streams, mode);
    
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl)
        .then(() => {
          toast.success('Link copied to clipboard!');
          setIsOpen(false);
        })
        .catch(() => {
          toast.error('Failed to copy link');
        });
    } else {
      // Fallback for older browsers
      const input = document.createElement('input');
      input.value = shareUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      toast.success('Link copied to clipboard!');
      setIsOpen(false);
    }
  };
  
  return (
    <div className="share-button-container">
      <button
        onClick={handleShare}
        className="btn btn-control btn-icon share-btn"
        title="Share this multi-stream setup"
        disabled={streams.length === 0}
      >
        🔗
      </button>
    </div>
  );
};

export default ShareButton;
