import mongoose from 'mongoose';
import { User } from '../models/user.js';
import { Team } from '../models/team.js';
import { Activity } from '../models/activity.js';
import { Leaderboard } from '../models/leaderboard.js';
import { Workout } from '../models/workout.js';

/**
 * Seed the octofit_db database with test data.
 */
const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/octofit_db';

async function runSeed() {
  console.log('Seed the octofit_db database with test data');

  await mongoose.connect(mongoUri);
  console.log('Connected to MongoDB for seeding:', mongoUri);

  await Promise.all([
    User.deleteMany({}),
    Team.deleteMany({}),
    Activity.deleteMany({}),
    Leaderboard.deleteMany({}),
    Workout.deleteMany({})
  ]);

  const teams = await Team.create([
    { name: 'OctoRunners', members: 12, captain: 'Avery' },
    { name: 'FitForce', members: 9, captain: 'Jordan' }
  ]);

  const users = await User.create([
    { name: 'Avery', email: 'avery@example.com', role: 'athlete', joinedAt: new Date('2026-01-12'), teamId: teams[0]._id },
    { name: 'Jordan', email: 'jordan@example.com', role: 'coach', joinedAt: new Date('2025-11-03'), teamId: teams[1]._id },
    { name: 'Mia', email: 'mia@example.com', role: 'athlete', joinedAt: new Date('2026-02-18'), teamId: teams[0]._id }
  ]);

  await Activity.create([
    { userId: users[0]._id, type: 'run', distanceKm: 8.3, durationMin: 50, caloriesBurned: 620, timestamp: new Date('2026-06-14T07:30:00Z') },
    { userId: users[2]._id, type: 'strength', durationMin: 45, caloriesBurned: 430, timestamp: new Date('2026-06-15T18:00:00Z') },
    { userId: users[0]._id, type: 'cycle', distanceKm: 22.5, durationMin: 75, caloriesBurned: 840, timestamp: new Date('2026-06-16T06:00:00Z') }
  ]);

  await Leaderboard.create([
    { teamId: teams[0]._id, rank: 1, score: 1560 },
    { teamId: teams[1]._id, rank: 2, score: 1410 }
  ]);

  await Workout.create([
    { title: 'Sunrise HIIT Blast', type: 'HIIT', durationMin: 25, difficulty: 'medium', recommendedFor: ['athlete', 'coach'] },
    { title: 'Evening Recovery Yoga', type: 'Yoga', durationMin: 40, difficulty: 'easy', recommendedFor: ['athlete'] },
    { title: 'Endurance Builder', type: 'Endurance', durationMin: 55, difficulty: 'hard', recommendedFor: ['athlete'] }
  ]);

  console.log('Seed complete: users=%d teams=%d activities=%d leaderboard=%d workouts=%d',
    users.length, teams.length, 3, 2, 3);

  await mongoose.disconnect();
  console.log('Disconnected from MongoDB after seeding');
}

runSeed().catch((error) => {
  console.error('Seeding failed:', error);
  process.exit(1);
});
