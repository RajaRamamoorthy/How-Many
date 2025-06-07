import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();
const port = 8080;

// Disable all caching completely
app.use((req, res, next) => {
  res.set({
    'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
    'Pragma': 'no-cache',
    'Expires': '0',
    'Surrogate-Control': 'no-store',
    'ETag': `"${Date.now()}"`,
    'Last-Modified': new Date().toUTCString()
  });
  next();
});

// Serve static files with cache busting
app.use(express.static(path.join(__dirname, 'dist/public'), {
  maxAge: 0,
  etag: false,
  lastModified: false
}));

// Fallback to index.html for SPA
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist/public', 'index.html'));
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Fresh dev server running on http://0.0.0.0:${port}`);
});