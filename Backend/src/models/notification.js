import mongoose from "mongoose";

const NotificationSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    teamId: { type: mongoose.Schema.Types.ObjectId, ref: "Team", default: null },
    type: { type: String, enum: ["REMINDER", "PRAISE", "BADGE_UNLOCK", "STREAK"], required: true },
    message: { type: String, required: true },
    isSeen: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.model("Notification", NotificationSchema);
