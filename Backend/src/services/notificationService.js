import Notification from "../models/Notification.js";

export async function createNotification({ userId, teamId = null, type, message }) {
  return Notification.create({ userId, teamId, type, message });
}

export async function listNotifications({ userId }) {
  return Notification.find({ userId }).sort({ createdAt: -1 }).limit(50).lean();
}

export async function markSeen(id) {
  return Notification.findByIdAndUpdate(id, { isSeen: true }, { new: true }).lean();
}
