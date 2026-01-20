import Task from "../models/Task.js";
import { calculateXP } from "./pointsService.js";
import { getOrCreateProgress, updateStreak, applyXPAndLevel } from "./progressService.js";
import { checkUnlocks } from "./badgeService.js";
import { createNotification } from "./notificationService.js";
import { generateAffirmation } from "./affirmationService.js";

export async function listTasks({ userId, status, priority, teamId }) {
  const q = { userId };
  if (status) q.status = status;
  if (priority) q.priority = priority;
  if (teamId) q.teamId = teamId;
  return Task.find(q).sort({ createdAt: -1 }).lean();
}

export async function createTask({ userId, ...data }) {
  return Task.create({ userId, ...data });
}

export async function updateTask(id, { userId, ...data }) {
  return Task.findOneAndUpdate({ _id: id, userId }, data, { new: true }).lean();
}

export async function deleteTask(id, userId) {
  await Task.deleteOne({ _id: id, userId });
  return { ok: true };
}

export async function completeTask(id, userId) {
  const task = await Task.findOne({ _id: id, userId });
  if (!task) throw new Error("Task not found");
  if (task.status === "completed") {
    return { task, reward: null };
  }

  task.status = "completed";
  task.completedAt = new Date();
  await task.save();

  const xpGained = calculateXP(task);
  const progress = await getOrCreateProgress(userId);

  const streak = updateStreak(progress, task.completedAt);
  const { levelUp } = applyXPAndLevel(progress, xpGained);

  // badge check
  const newlyUnlocked = await checkUnlocks({ userId, progress });
  let badgeUnlocked = null;

  if (newlyUnlocked.length > 0) {
    badgeUnlocked = newlyUnlocked[0];
    progress.badgesUnlocked.push(badgeUnlocked.badgeId);
  }

  await progress.save();

  // notifications
  await createNotification({
    userId,
    type: "PRAISE",
    message: "Task completed! Keep the streak alive."
  });

  if (badgeUnlocked) {
    await createNotification({
      userId,
      type: "BADGE_UNLOCK",
      message: `Badge unlocked: ${badgeUnlocked.name}`
    });
  }

  const affirmation = generateAffirmation({
    priority: task.priority,
    streak,
    levelUp,
    badgeUnlocked
  });

  const reward = {
    xpGained,
    newXP: progress.xpTotal,
    streak: progress.streakCount,
    level: progress.level,
    levelUp,
    badgeUnlocked,
    affirmation,
    effects: ["CONFETTI"]
  };

  return { task: task.toObject(), reward };
}
