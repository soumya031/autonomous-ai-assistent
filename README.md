# Autonomous AI Assistant

A modern web application built with React and Vite that demonstrates a sophisticated chat interface for an autonomous AI assistant.

## Features

- Real-time chat interface with message history
- Responsive design with dark/light mode support
- Simulated AI responses with contextual awareness
- Auto-resizing text input area
- Typing indicators for AI responses
- Message timestamps
- Conversation context management
- Clear chat history functionality
- Keyboard shortcuts (Enter to send, Shift+Enter for new line)

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm (comes with Node.js)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

To start the development server:

```bash
npm run dev
```

The application will be available at http://localhost:5173

### Build

To create a production build:

```bash
npm run build
```

### Preview

To preview the production build locally:

```bash
npm run preview
```

## Project Structure

```
src/
  ├── assets/          # Static assets
  ├── components/      # React components
  ├── constants/       # Application constants
  ├── hooks/           # Custom React hooks
  ├── services/        # Business logic and API services
  ├── App.jsx          # Main App component
  ├── main.jsx         # Entry point
  └── index.css        # Global styles
```

## Technologies Used

- [React](https://reactjs.org/) - JavaScript library for building user interfaces
- [Vite](https://vitejs.dev/) - Next generation frontend tooling
- CSS3 - For styling

## Architecture

The application follows a modular architecture with clear separation of concerns:

- **Components**: Reusable UI components
- **Services**: Business logic and external API integrations
- **Hooks**: Custom React hooks for reusable logic
- **Constants**: Application-wide constants and configuration

## Future Enhancements

- Integration with real AI APIs (OpenAI, etc.)
- User authentication and profiles
- Persistent chat history
- Voice input/output capabilities
- Plugin system for extended functionality
- Multi-language support

## License

This project is licensed under the MIT License.