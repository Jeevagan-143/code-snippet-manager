// frontend/server.js
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const PORT = process.env.PORT || 3000;

// __dirname support in ES Module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Serve static files from build folder (React production)
app.use(express.static(path.join(__dirname, 'dist')));

// Simple API route (frontend testing)
app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from frontend server!' });
});

// All other routes -> React index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`Frontend server running on http://localhost:${PORT}`);
});
