# Contributing to Multi-Stream Viewer

Thank you for your interest in contributing! This document provides guidelines for contributing to the project.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/multi-stream.git`
3. Install dependencies: `npm install`
4. Start development server: `npm run dev`

## Development Workflow

1. Create a new branch for your feature: `git checkout -b feature/your-feature-name`
2. Make your changes
3. Test your changes thoroughly
4. Commit your changes: `git commit -m "Add: your feature description"`
5. Push to your fork: `git push origin feature/your-feature-name`
6. Create a Pull Request

## Code Style

- Use functional React components with hooks
- Follow existing code formatting
- Keep components focused and modular
- Add comments for complex logic
- Use meaningful variable and function names

## Project Structure

```
src/
├── components/     # React components
├── store/          # Zustand state management
├── utils/          # Utility functions
├── hooks/          # Custom React hooks
└── styles/         # CSS files
```

## Adding New Features

### Adding a New Platform

1. Update `src/utils/platforms.js` with the platform configuration
2. Add embed URL generation logic
3. Update the README with platform support

### Adding UI Components

1. Create component in `src/components/`
2. Create corresponding CSS in `src/styles/`
3. Import and use in parent components

## Testing

Before submitting a PR:
- Test all existing features still work
- Test your new feature in both Grid and Free modes
- Test responsive design (mobile, tablet, desktop)
- Test keyboard shortcuts
- Test with multiple streams

## Pull Request Guidelines

- Provide a clear description of the changes
- Reference any related issues
- Include screenshots for UI changes
- Ensure all tests pass
- Keep PRs focused on a single feature/fix

## Bug Reports

When reporting bugs, please include:
- Browser and version
- Steps to reproduce
- Expected behavior
- Actual behavior
- Screenshots if applicable

## Feature Requests

- Check if the feature already exists
- Clearly describe the feature and use case
- Explain why it would be valuable

## Questions?

Feel free to open an issue for any questions or clarifications.

Thank you for contributing! 🎉
