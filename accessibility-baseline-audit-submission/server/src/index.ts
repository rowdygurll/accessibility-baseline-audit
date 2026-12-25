import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json({ limit: '32kb' }));

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

app.post('/api/issues', (req, res) => {
  const { subject, details } = req.body ?? {};
  if (typeof subject !== 'string' || !subject.trim() ||
      typeof details !== 'string' || !details.trim()) {
    return res.status(400).json({ error: 'Subject and details are required.' });
  }
  return res.status(201).json({ message: 'Issue accepted.' });
});

const port = Number(process.env.PORT ?? 3001);
app.listen(port, () => console.log(`API listening on http://localhost:${port}`));
