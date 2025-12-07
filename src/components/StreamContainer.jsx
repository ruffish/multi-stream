import React, { useState } from 'react';
import { Rnd } from 'react-rnd';
import { useStreamStore } from '../store/streamStore';
import PlayerWindow from './PlayerWindow';
import '../styles/StreamContainer.css';

const StreamContainer = ({ toolbarHidden = false }) => {
  const [draggedId, setDraggedId] = useState(null);
  const streams = useStreamStore((state) => state.streams);
  const mode = useStreamStore((state) => state.mode);
  const reorderStreams = useStreamStore((state) => state.reorderStreams);
  const setWindowPosition = useStreamStore((state) => state.setWindowPosition);
  const windowPositions = useStreamStore((state) => state.windowPositions);
  
  // Calculate optimal grid dimensions based on stream count
  const getGridClass = (count) => {
    if (count === 1) return 'grid-1';
    if (count === 2) return 'grid-2';
    if (count <= 4) return 'grid-2x2';
    if (count <= 6) return 'grid-3x2';
    if (count <= 9) return 'grid-3x3';
    if (count <= 12) return 'grid-4x3';
    if (count <= 16) return 'grid-4x4';
    return 'grid-5x5';
  };
  
  if (streams.length === 0) {
    return (
      <div className={`stream-container empty ${toolbarHidden ? 'toolbar-hidden' : ''}`}>
        <div className="empty-state">
          <div className="empty-icon">📺</div>
          <h2>No streams yet</h2>
          <p>Add a stream URL above to get started</p>
          <p className="platforms-hint">Supports Twitch, YouTube, and Kick</p>
        </div>
      </div>
    );
  }
  
  if (mode === 'grid') {
    return (
      <div className={`stream-container grid-mode ${toolbarHidden ? 'toolbar-hidden' : ''}`}>
        <div className={`grid-layout ${getGridClass(streams.length)}`}>
          {streams.map((stream) => (
            <div key={stream.id} className="grid-item">
              <PlayerWindow stream={stream} isDragging={draggedId === stream.id} />
            </div>
          ))}
        </div>
      </div>
    );
  }
  
  // Free mode with drag/resize
  return (
    <div className={`stream-container free-mode ${toolbarHidden ? 'toolbar-hidden' : ''}`}>
      <div className="free-layout-container">
        {streams.map((stream) => {
          const position = windowPositions[stream.id] || {
            x: (streams.indexOf(stream) % 2) * 400,
            y: Math.floor(streams.indexOf(stream) / 2) * 300,
            width: 400,
            height: 300,
          };
          
          return (
            <Rnd
              key={stream.id}
              default={{
                x: position.x,
                y: position.y,
                width: position.width,
                height: position.height,
              }}
              minWidth={300}
              minHeight={200}
              onDragStart={() => setDraggedId(stream.id)}
              onDragStop={(e, d) => {
                setDraggedId(null);
                setWindowPosition(stream.id, {
                  ...position,
                  x: d.x,
                  y: d.y,
                });
              }}
              onResizeStop={(e, direction, ref, delta, position) => {
                setWindowPosition(stream.id, {
                  x: position.x,
                  y: position.y,
                  width: ref.offsetWidth,
                  height: ref.offsetHeight,
                });
              }}
              className="rnd-window"
              enableResizing={{
                top: true,
                right: true,
                bottom: true,
                left: true,
                topRight: true,
                bottomRight: true,
                bottomLeft: true,
                topLeft: true,
              }}
              bounds="parent"
            >
              <PlayerWindow stream={stream} isDragging={draggedId === stream.id} />
            </Rnd>
          );
        })}
      </div>
    </div>
  );
};

export default StreamContainer;
