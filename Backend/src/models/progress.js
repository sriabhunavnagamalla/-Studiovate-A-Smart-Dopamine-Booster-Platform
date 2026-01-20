import mongoose from "mongoose";

const ProgressSchema = new mongoose.Schema(
  {
    userId: { type: String, unique: true, required: true },
    xpTotal: { type: Number, default: 0 },
    level: { type: Number, default: 1 },
    streakCount: { type: Number, default: 0 },
    lastCompletedDate: { type: String, default: null }, // YYYY-MM-DD
    badgesUnlocked: { type: [String], default: [] }
  },
  { timestamps: true }
);

export default mongoose.model("Progress", ProgressSchema);
