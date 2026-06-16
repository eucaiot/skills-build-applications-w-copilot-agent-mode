import mongoose from 'mongoose';

export interface IUser extends mongoose.Document {
  name: string;
  email: string;
  role: 'athlete' | 'coach' | 'manager';
  joinedAt: Date;
  teamId?: mongoose.Types.ObjectId;
}

const userSchema = new mongoose.Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  role: { type: String, required: true, enum: ['athlete', 'coach', 'manager'] },
  joinedAt: { type: Date, required: true, default: () => new Date() },
  teamId: { type: mongoose.Schema.Types.ObjectId, ref: 'Team' }
});

export const User = mongoose.model<IUser>('User', userSchema);
