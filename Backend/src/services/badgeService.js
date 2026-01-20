import Badge from "../models/Badge.js";
import Task from "../models/Task.js";

export async function getAllBadges() {
  return Badge.find().lean();
}

export async function checkUnlocks({ userId, progress }) {
  const allBadges = await Badge.find().lean();

  const completedCount = await Task.countDocuments({ userId, status: "completed" });
  const highCompletedCount = await Task.countDocuments({ userId, status: "completed", priority: "high" });

  const newlyUnlocked = [];

  for (const b of allBadges) {
    if (progress.badgesUnlocked.includes(b.badgeId)) continue;

    let ok = false;
    if (b.ruleType === "FIRST_TASK") ok = completedCount >= 1;
    if (b.ruleType === "STREAK_AT_LEAST") ok = progress.streakCount >= b.ruleValue;
    if (b.ruleType === "TASKS_COMPLETED_AT_LEAST") ok = completedCount >= b.ruleValue;
    if (b.ruleType === "HIGH_PRIORITY_COMPLETED_AT_LEAST") ok = highCompletedCount >= b.ruleValue;

    if (ok) newlyUnlocked.push(b);
  }

  return newlyUnlocked;
}
