# Claude Chatbot App

A full-stack chatbot powered by Claude (Anthropic), built with Node.js/Express and React + Tailwind CSS.

## Setup

1. **Install dependencies**
   ```bash
   npm run install:all
   ```

2. **Add your API key**
   ```bash
   cp .env.example .env
   # Edit .env and set ANTHROPIC_API_KEY=your_key_here
   ```

3. **Run in development** (two terminals)
   ```bash
   # Terminal 1 — backend
   npm run dev

   # Terminal 2 — frontend
   cd client && npm run dev
   ```
   Open http://localhost:5173

4. **Build for production**
   ```bash
   npm run build:client
   npm start
   ```
   Open http://localhost:3001

## Project Structure

```
chatbot-app/
├── server.js          # Express backend
├── package.json       # Backend dependencies
├── .env               # API key (not committed)
├── .env.example       # Template
└── client/
    ├── src/
    │   ├── App.jsx    # Chat UI
    │   ├── main.jsx   # React entry
    │   └── index.css  # Tailwind imports
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    └── postcss.config.js
```

## API

`POST /api/chat`

```json
// Request
{ "message": "Hello!", "history": [] }

// Response
{ "reply": "Hi there! How can I help?" }
```
