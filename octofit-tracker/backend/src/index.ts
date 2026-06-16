import express from 'express';
import mongoose from 'mongoose';
import { User } from './models/user.js';
import { Team } from './models/team.js';
import { Activity } from './models/activity.js';
import { Leaderboard } from './models/leaderboard.js';
import { Workout } from './models/workout.js';

const app = express();
const port = Number(process.env.PORT ?? 8000);
const codespaceName = process.env.CODESPACE_NAME;
const apiBaseUrl = codespaceName
  ? `https://${codespaceName}-8000.githubpreview.dev`
  : `http://localhost:${port}`;

const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/octofit_db';

app.use(express.json());

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok', service: 'octofit-tracker-backend' });
});

app.get('/api/config', (_req, res) => {
  res.json({ apiBaseUrl, port, environment: process.env.NODE_ENV || 'development' });
});

app.get('/api/users/', async (_req, res) => {
  const users = await User.find().lean();
  res.json({ users });
});

app.get('/api/teams/', async (_req, res) => {
  const teams = await Team.find().lean();
  res.json({ teams });
});

app.get('/api/activities/', async (_req, res) => {
  const activities = await Activity.find().populate('userId', 'name role').lean();
  res.json({ activities });
});

app.get('/api/leaderboard/', async (_req, res) => {
  const leaderboard = await Leaderboard.find().populate('teamId', 'name').sort('rank').lean();
  res.json({ leaderboard });
});

app.get('/api/workouts/', async (_req, res) => {
  const workouts = await Workout.find().lean();
  res.json({ workouts });
});

mongoose.connect(mongoUri)
  .then(() => {
    console.log('Connected to MongoDB:', mongoUri);
    console.log('API base URL:', apiBaseUrl);
    app.listen(port, () => {
      console.log(`Backend server listening on http://localhost:${port}`);
    });
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  });
