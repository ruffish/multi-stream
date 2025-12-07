import { useEffect } from 'react';
import { useStreamStore } from '../store/streamStore';
import { toast } from 'react-hot-toast';

export const useKeyboardShortcuts = () => {
  const toggleMuteAll = useStreamStore((state) => state.toggleMuteAll);
  const toggleFullscreen = useStreamStore((state) => state.toggleFullscreen);
  const setMode = useStreamStore((state) => state.setMode);
  const mode = useStreamStore((state) => state.mode);
  const streams = useStreamStore((state) => state.streams);
  const removeStream = useStreamStore((state) => state.removeStream);
  
  useEffect(() => {
    const handleKeyPress = (e) => {
      // Don't trigger shortcuts if user is typing in an input
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
        return;
      }
      
      // Ctrl/Cmd + M: Mute/Unmute all
      if ((e.ctrlKey || e.metaKey) && e.key === 'm') {
        e.preventDefault();
        toggleMuteAll();
        toast.success('Toggled mute');
      }
      
      // Ctrl/Cmd + F: Toggle fullscreen
      if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
        e.preventDefault();
        toggleFullscreen();
      }
      
      // Ctrl/Cmd + G: Toggle Grid/Free mode
      if ((e.ctrlKey || e.metaKey) && e.key === 'g') {
        e.preventDefault();
        setMode(mode === 'grid' ? 'free' : 'grid');
        toast.success(`Switched to ${mode === 'grid' ? 'Free' : 'Grid'} mode`);
      }
      
      // Ctrl/Cmd + R: Reload all
      if ((e.ctrlKey || e.metaKey) && e.key === 'r') {
        // Let browser handle this natively
      }
      
      // Ctrl/Cmd + K: Clear all streams
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (streams.length > 0 && window.confirm('Remove all streams?')) {
          streams.forEach(s => removeStream(s.id));
          toast.success('All streams cleared');
        }
      }
      
      // ? key: Show help
      if (e.key === '?' && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        toast(
          'Keyboard Shortcuts:\n' +
          'Ctrl/Cmd + M: Mute/Unmute\n' +
          'Ctrl/Cmd + F: Fullscreen\n' +
          'Ctrl/Cmd + G: Toggle Mode\n' +
          'Ctrl/Cmd + K: Clear All',
          { duration: 5000 }
        );
      }
    };
    
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [toggleMuteAll, toggleFullscreen, setMode, mode, streams, removeStream]);
};
