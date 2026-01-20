import mongoose from "mongoose";

const TeamSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    code: { type: String, unique: true, required: true },
    members: { type: [String], default: [] }, // demo user IDs or names
    teamXP: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export default mongoose.model("Team", TeamSchema);
