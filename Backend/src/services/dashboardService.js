import Task from "../models/Task.js";
import Progress from "../models/Progress.js";
import Notification from "../models/Notification.js";
import { toYMD } from "../utils/date.js";

export async function getSummary({ userId, teamId = null }) {
  const taskQuery = { userId };
  if (teamId) taskQuery.teamId = teamId;

  const total = await Task.countDocuments(taskQuery);
  const completed = await Task.countDocuments({ ...taskQuery, status: "completed" });
  const pending = await Task.countDocuments({ ...taskQuery, status: "pending" });

  const progress = await Progress.findOne({ userId }).lean();
  const streak = progress?.streakCount ?? 0;
  const xpTotal = progress?.xpTotal ?? 0;
  const level = progress?.level ?? 1;
  const badgesUnlocked = progress?.badgesUnlocked ?? [];

  // chart: last 7 days completion counts
  const today = new Date();
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const ymd = toYMD(d);
    days.push(ymd);
  }

  const completedTasks = await Task.find({ userId, status: "completed", completedAt: { $ne: null } })
    .select("completedAt")
    .lean();

  const chart = days.map((ymd) => {
    const count = completedTasks.filter(t => toYMD(t.completedAt) === ymd).length;
    return { day: ymd, count };
  });

  // heatmap: last 30 days completion counts
  const heatmapDays = [];
  for (let i = 29; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const ymd = toYMD(d);
    const count = completedTasks.filter(t => toYMD(t.completedAt) === ymd).length;
    heatmapDays.push({ date: ymd, count });
  }

  const notifications = await Notification.find({ userId }).sort({ createdAt: -1 }).limit(10).lean();

  return {
    stats: { total, pending, completed },
    progress: { xpTotal, level, streak, badgesUnlocked },
    chart,
    heatmap: heatmapDays,
    notifications
  };
}
