import Progress from "../models/Progress.js";
import Team from "../models/Team.js";

export async function globalUsers() {
  const list = await Progress.find().sort({ xpTotal: -1 }).limit(50).lean();
  return list.map(p => ({
    userId: p.userId,
    xpTotal: p.xpTotal,
    level: p.level,
    streak: p.streakCount
  }));
}

export async function globalTeams() {
  const list = await Team.find().sort({ teamXP: -1 }).limit(50).lean();
  return list.map(t => ({
    teamId: t._id,
    name: t.name,
    teamXP: t.teamXP,
    membersCount: t.members.length
  }));
}
