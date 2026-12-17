// WebSocket URL of the backend. SERVER_URL is set when building (.env file or Vercel settings).
const url = process.env.SERVER_URL;

// http:// becomes ws:// and https:// becomes wss://. Without SERVER_URL, use this same site.
export const serverUrl = (url || window.location.origin).replace(/^http/, "ws");
