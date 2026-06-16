import mongoose from 'mongoose';

export interface ITeam extends mongoose.Document {
  name: string;
  members: number;
  createdAt: Date;
  captain: string;
}

const teamSchema = new mongoose.Schema<ITeam>({
  name: { type: String, required: true },
  members: { type: Number, required: true },
  createdAt: { type: Date, required: true, default: () => new Date() },
  captain: { type: String, required: true }
});

export const Team = mongoose.model<ITeam>('Team', teamSchema);
