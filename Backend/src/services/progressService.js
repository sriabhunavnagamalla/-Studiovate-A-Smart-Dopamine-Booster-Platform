import Progress from "../models/Progress.js";
import { toYMD, daysBetweenYMD } from "../utils/date.js";
import { levelFromXP } from "./pointsService.js";

export async function getOrCreateProgress(userId) {
  let p = await Progress.findOne({ userId });
  if (!p) p = await Progress.create({ userId });
  return p;
}

export function updateStreak(progressDoc, completedAt) {
  const today = toYMD(completedAt);
  const last = progressDoc.lastCompletedDate;

  if (!last) {
    progressDoc.streakCount = 1;
    progressDoc.lastCompletedDate = today;
    return progressDoc.streakCount;
  }

  const diff = daysBetweenYMD(last, today);

  if (diff === 0) {
    // same day completion does not increase streak
  } else if (diff === 1) {
    progressDoc.streakCount += 1;
    progressDoc.lastCompletedDate = today;
  } else {
    progressDoc.streakCount = 1;
    progressDoc.lastCompletedDate = today;
  }

  return progressDoc.streakCount;
}

export function applyXPAndLevel(progressDoc, xpGained) {
  const oldLevel = progressDoc.level;
  progressDoc.xpTotal += xpGained;
  progressDoc.level = levelFromXP(progressDoc.xpTotal);
  return { levelUp: progressDoc.level > oldLevel, oldLevel, newLevel: progressDoc.level };
}
