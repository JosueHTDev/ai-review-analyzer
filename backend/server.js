require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;

app.get('/', (req, res) => {
  res.json({ ok: true, msg: 'AI Review Analyzer API' });
});

// Health check
app.get('/health', (req, res) => res.send('ok'));

// Upload endpoint placeholder (CSV upload will be implemented)
app.post('/api/projects/:projectId/reviews/upload', (req, res) => {
  // TODO: parse multipart/form-data CSV using multer
  res.status(501).json({ error: 'Upload endpoint not implemented yet' });
});

// Simple analysis endpoint placeholder (demo)
app.post('/api/projects/:projectId/reviews/analyze', async (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: 'No text provided' });

  // Placeholder sentiment: basic rule-based demo
  const score = (text.match(/good|great|excelente|bueno|awesome|perfect/i) || []).length
              - (text.match(/bad|malo|terrible|horrible|pesimo|mal/i) || []).length;
  const label = score > 0 ? 'positive' : score < 0 ? 'negative' : 'neutral';

  res.json({ text, sentiment_score: score, sentiment_label: label });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
