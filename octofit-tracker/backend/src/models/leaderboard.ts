import mongoose from 'mongoose';

export interface ILeaderboardEntry extends mongoose.Document {
  teamId: mongoose.Types.ObjectId;
  rank: number;
  score: number;
  updatedAt: Date;
}

const leaderboardSchema = new mongoose.Schema<ILeaderboardEntry>({
  teamId: { type: mongoose.Schema.Types.ObjectId, ref: 'Team', required: true },
  rank: { type: Number, required: true },
  score: { type: Number, required: true },
  updatedAt: { type: Date, required: true, default: () => new Date() }
});

export const Leaderboard = mongoose.model<ILeaderboardEntry>('Leaderboard', leaderboardSchema);
