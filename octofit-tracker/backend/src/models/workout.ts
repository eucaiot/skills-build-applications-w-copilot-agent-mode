import mongoose from 'mongoose';

export interface IWorkout extends mongoose.Document {
  title: string;
  type: 'HIIT' | 'Yoga' | 'Endurance' | 'Strength';
  durationMin: number;
  difficulty: 'easy' | 'medium' | 'hard';
  recommendedFor: string[];
}

const workoutSchema = new mongoose.Schema<IWorkout>({
  title: { type: String, required: true },
  type: { type: String, required: true, enum: ['HIIT', 'Yoga', 'Endurance', 'Strength'] },
  durationMin: { type: Number, required: true },
  difficulty: { type: String, required: true, enum: ['easy', 'medium', 'hard'] },
  recommendedFor: { type: [String], required: true }
});

export const Workout = mongoose.model<IWorkout>('Workout', workoutSchema);
