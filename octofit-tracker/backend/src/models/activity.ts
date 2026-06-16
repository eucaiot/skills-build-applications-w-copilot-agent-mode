import mongoose from 'mongoose';

export interface IActivity extends mongoose.Document {
  userId: mongoose.Types.ObjectId;
  type: 'run' | 'cycle' | 'swim' | 'strength';
  distanceKm?: number;
  durationMin: number;
  caloriesBurned: number;
  timestamp: Date;
}

const activitySchema = new mongoose.Schema<IActivity>({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, required: true, enum: ['run', 'cycle', 'swim', 'strength'] },
  distanceKm: { type: Number },
  durationMin: { type: Number, required: true },
  caloriesBurned: { type: Number, required: true },
  timestamp: { type: Date, required: true, default: () => new Date() }
});

export const Activity = mongoose.model<IActivity>('Activity', activitySchema);
