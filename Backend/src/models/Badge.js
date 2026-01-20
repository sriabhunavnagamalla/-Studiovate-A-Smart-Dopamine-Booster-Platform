import mongoose from "mongoose";

const BadgeSchema = new mongoose.Schema(
  {
    badgeId: { type: String, unique: true, required: true },
    name: { type: String, required: true },
    ruleType: { type: String, enum: ["FIRST_TASK", "STREAK_AT_LEAST", "TASKS_COMPLETED_AT_LEAST", "HIGH_PRIORITY_COMPLETED_AT_LEAST"], required: true },
    ruleValue: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export default mongoose.model("Badge", BadgeSchema);
