import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import db from './db.js';

import courses from './routes/courses.js';
import tutorPosts from './routes/tutorPosts.js';
import requests from './routes/requests.js';
import tutorApplications from './routes/tutorApplications.js';

const app  = express();
const port = process.env.PORT || 3001;

app.use(cors({ origin: ['http://localhost:3000'], credentials: false }));
app.use(express.json());

// Health check
app.get('/api/health', async (req, res) => {
  try {
    await db.raw('SELECT 1');
    res.json({ status: 'ok', db: 'connected' });
  } catch (e) {
    res.status(500).json({ status: 'error', message: e.message });
  }
});

app.get('/', (req, res) => {
  res.send('TutorLink backend is running!');
});

app.use('/api/courses', courses);
app.use('/api/tutor-posts', tutorPosts);
app.use('/api/requests', requests);
app.use('/api/tutor-applications', tutorApplications);

app.listen(port, () => console.log(`✅ Backend listening on http://localhost:${port}`));

