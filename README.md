# Backend

The backend is a Node.js and Express API. It calls YouTube and Gemini from the
server, so their API keys stay private in this project.

## Setup

From this directory:

```powershell
npm install
Copy-Item .env.example .env
npm run dev
```

Add your keys to `.env`:

```env
GOOGLE_API_KEY=your_youtube_data_api_key
GEMINI_API_KEY=your_gemini_api_key
PORT=5001
FRONTEND_URL=http://localhost:5173
```

Never put these keys in the frontend or prefix them with `VITE_`. The server
defaults to port 5001. For deployment, set `FRONTEND_URL` to your deployed
frontend's origin (for example, `https://your-site.example`), without a path.
Multiple allowed origins can be comma-separated.

## API routes

- `GET /api/videos` — popular videos; accepts `pageToken`.
- `GET /api/search?q=...` — video search; accepts `pageToken`.
- `GET /api/suggest?q=...` — search suggestions.
- `GET /api/comments?videoId=...` — video comments; accepts `pageToken`.
- `GET /api/shorts` — trending shorts; accepts `pageToken`.
- `GET /api/ai-summary/:videoId` — generate a multilingual summary.

## Commands

- `npm run dev` — run Express with automatic restart.
- `npm start` — start Express for production.

Build the frontend first with `npm run build` from `frontend/`. The backend
serves `frontend/dist/` when that production build exists.
