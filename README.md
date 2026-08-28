# Adetimehin Daniel Portfolio

React portfolio site built with Vite. The Node server serves the production build and proxies Gemini requests through `/api/gemini`.

## Local development

```bash
npm install
npm run dev
```

Create a `.env` file from `.env.example` when using the Gemini chat feature.

## Production

```bash
npm install
npm run build
npm start
```

The server listens on `PORT` when provided, or port `5178` by default. Set `VITE_APP_URL` to the deployed site URL for CORS and provide `GEMINI_API_KEY` for the chat API.
