# Multi-Stream Viewer

A modern, lightweight multi-stream viewer application that allows you to watch multiple streams from Twitch, YouTube, and Kick simultaneously.

## Features

### 🎯 Dual View Modes
- **Grid Mode**: Automatically arranges streams in a responsive grid layout
- **Free Mode**: Drag and resize streams freely to create your custom layout

### 🎮 Global Controls
- Mute/Unmute all streams at once
- Reload all streams simultaneously
- Toggle fullscreen mode
- Switch between Grid and Free modes
- Clear all streams with one click

### 🌐 Multi-Platform Support
- **Twitch**: Full embed support with persistent authentication
- **YouTube**: Live streams and videos
- **Kick**: Native stream embedding

### 🔗 Sharable URLs
- Automatically generates sharable URLs with all your streams
- Simply copy and share the URL to recreate your multi-stream setup
- URL parameters include stream configurations and layout mode

### 💾 Persistent Authentication
- Twitch authentication state saved across sessions
- Maturity confirmation remembered to avoid repeated prompts
- Seamless experience when adding multiple streams

### 🎨 Modern UI/UX
- Clean, minimal, professional design
- Dark theme optimized for viewing content
- Fully responsive for all screen sizes
- Smooth animations and transitions

## Quick Start

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Usage

1. **Add a Stream**: Paste a Twitch, YouTube, or Kick URL in the input field and click "Add Stream"
2. **Switch Modes**: Toggle between Grid and Free modes using the mode button
3. **Control Streams**: Use global controls to mute, reload, or manage all streams
4. **Share Your Setup**: Copy the URL from your browser to share your multi-stream configuration

### Example URLs

```
# Twitch
https://www.twitch.tv/channelname

# YouTube
https://www.youtube.com/watch?v=VIDEO_ID
https://youtu.be/VIDEO_ID

# Kick
https://kick.com/channelname
```

## Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **State Management**: Zustand
- **Drag & Resize**: react-rnd
- **Notifications**: react-hot-toast
- **Styling**: CSS3 with custom properties

## License

MIT
