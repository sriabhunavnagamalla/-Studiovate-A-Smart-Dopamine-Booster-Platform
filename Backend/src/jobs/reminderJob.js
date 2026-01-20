import cron from "node-cron";
import Task from "../models/Task.js";
import { createNotification } from "../services/notificationService.js";

export function startReminderJob(userId) {
  // every 10 minutes
  cron.schedule("*/10 * * * *", async () => {
    const now = new Date();
    const next24 = new Date(now.getTime() + 24 * 60 * 60 * 1000);

    const dueSoon = await Task.find({
      userId,
      status: "pending",
      dueDate: { $ne: null, $gte: now, $lte: next24 }
    }).limit(3).lean();

    const overdue = await Task.find({
      userId,
      status: "pending",
      dueDate: { $ne: null, $lt: now }
    }).limit(3).lean();

    for (const t of dueSoon) {
      await createNotification({
        userId,
        type: "REMINDER",
        message: `Due soon: "${t.title}" (within 24h)`
      });
    }

    for (const t of overdue) {
      await createNotification({
        userId,
        type: "REMINDER",
        message: `Overdue: "${t.title}" — do a small step now.`
      });
    }

    if (dueSoon.length || overdue.length) {
      console.log("⏰ Reminder notifications created");
    }
  });
}
