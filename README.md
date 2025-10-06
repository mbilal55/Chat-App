# Chat App Frontend

A modern React-based chat application with real-time messaging capabilities using WebSocket and JWT authentication.

## Features

- 🔐 JWT Authentication
- 💬 Real-time messaging with WebSocket
- 👥 User list with online status
- 🔍 User search functionality
- 📱 Responsive design with Tailwind CSS
- ⚡ Typing indicators
- 📨 Message status (sent, delivered, read)
- 🎨 Modern UI with smooth animations

## Tech Stack

- **React 19** - Frontend framework
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **Axios** - HTTP client
- **SockJS + STOMP** - WebSocket communication
- **Vite** - Build tool

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Create a `.env` file in the root directory:
   ```env
   REACT_APP_API_URL=http://localhost:8080/api
   REACT_APP_WS_URL=http://localhost:8080
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

## Project Structure

```
src/
├── components/
│   ├── Login.jsx          # Login form component
│   ├── Chat.jsx           # Main chat interface
│   ├── MessageList.jsx    # Message display component
│   ├── MessageInput.jsx   # Message input component
│   └── UserList.jsx       # Users sidebar component
├── context/
│   └── AuthContext.jsx    # Authentication context
├── services/
│   ├── api.js            # API service functions
│   └── websocket.js      # WebSocket service
├── App.jsx               # Main app component
└── main.jsx             # App entry point
```

## Backend Integration

This frontend expects a Spring Boot backend with the following features:
- JWT authentication
- WebSocket support with SockJS
- Oracle DB for production, H2 for development
- RESTful APIs for user and message management

See `BACKEND_API_REQUIREMENTS.md` for detailed API specifications.

## Usage

1. **Login:** Enter your email and password to authenticate
2. **Select User:** Click on a user from the sidebar to start chatting
3. **Send Messages:** Type your message and press Enter or click send
4. **Real-time Updates:** Messages appear instantly via WebSocket
5. **Typing Indicators:** See when other users are typing

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `REACT_APP_API_URL` | Backend API base URL | `http://localhost:8080/api` |
| `REACT_APP_WS_URL` | WebSocket server URL | `http://localhost:8080` |

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Style

- Uses ESLint for code linting
- Follows React best practices
- Tailwind CSS for consistent styling
- Functional components with hooks

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.