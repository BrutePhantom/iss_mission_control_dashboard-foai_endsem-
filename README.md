# ISS Mission Control Dashboard

A beginner-friendly React + JSX + CSS dashboard for ISS tracking, mission news, and a restricted AI assistant.

## Install Commands

```bash
npm install
npm install react-leaflet leaflet
npm install recharts
npm install react-toastify
```

## Run

```bash
npm run dev
```

## Environment Variables

Create a `.env` file in the project root:

```bash
VITE_NEWS_API_KEY=your_news_api_key_here
VITE_HF_API_KEY=your_huggingface_api_key
```

After changing `.env`, restart the Vite dev server.

`.env` is listed in `.gitignore` with `node_modules` and `dist`.

## Vercel Deployment

This project is frontend-only and uses Vite environment variables. There is no Express server, no Node backend, and no filesystem usage at runtime.

Build command:

```bash
npm run build
```

Output directory:

```bash
dist
```

Add environment variables in Vercel:

1. Open Vercel Dashboard
2. Open Project Settings
3. Go to Environment Variables
4. Add `VITE_NEWS_API_KEY`
5. Add `VITE_HF_API_KEY`
6. Redeploy the project

Security note: Vite `VITE_*` variables are available to frontend code and can be inspected in the browser. For a truly secret key, use a backend or serverless function. This project follows the requested frontend-only architecture.

## Included

- Live ISS tracking only
- Interactive Leaflet map
- ISS trajectory from the latest 15 positions
- Speed calculation with the Haversine formula
- Live speed chart with the latest 30 readings
- People currently in space
- Reverse geocoding fallback for ocean or remote locations
- Dark and light mode with localStorage
- Loading, error, retry, and toast states
- News dashboard with search, sorting, caching, loading states, and responsive article cards
- Restricted AI chatbot using only current dashboard ISS, astronaut, and news data

The chatbot does not use general internet knowledge and responds with the restricted message for unrelated questions.
