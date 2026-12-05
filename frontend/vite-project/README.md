# React + Vite

## Virtual assistant

On `/home`, choose **Start talking** to have a hands-free voice conversation. The assistant detects the language of each request and replies in that language, including Hindi. Search and app commands open the destination in a new tab when allowed; if the browser blocks popups, the destination opens in the current tab. Weather requests can name a city or allow browser location access.

Commands such as "open Instagram," "open calculator," and "open Spotify" open their web versions in a new tab; a browser cannot launch arbitrary installed desktop or phone apps. Voice recognition depends on browser support and microphone permission.

General answers use the configured Gemini API. Weather is provided by Open-Meteo.

## Backend API

Set `VITE_API_URL` in the Vite project root `.env` to the backend origin for local development. Vite proxies `/api` requests during development, and `vercel.json` routes them through Vercel in production so the browser uses the frontend's origin. Requests use the shared Axios client in `src/config/api.js` and include session cookies. Production session cookies require HTTPS.

## Vite template notes

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
