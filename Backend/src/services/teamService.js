import Team from "../models/Team.js";
import Task from "../models/Task.js";

function makeCode() {
  return Math.random().toString(36).slice(2, 8).toUpperCase();
}

export async function listTeams() {
  return Team.find().sort({ createdAt: -1 }).lean();
}

export async function createTeam({ name, userId }) {
  const code = makeCode();
  return Team.create({ name, code, members: [userId], teamXP: 0 });
}

export async function joinTeam({ code, userId }) {
  const team = await Team.findOne({ code });
  if (!team) throw new Error("Invalid team code");
  if (!team.members.includes(userId)) team.members.push(userId);
  await team.save();
  return team.toObject();
}

export async function teamMembers(teamId) {
  const team = await Team.findById(teamId).lean();
  if (!team) throw new Error("Team not found");
  return team.members;
}

export async function teamSummary({ teamId, userId }) {
  const team = await Team.findById(teamId).lean();
  if (!team) throw new Error("Team not found");

  const total = await Task.countDocuments({ teamId });
  const completed = await Task.countDocuments({ teamId, status: "completed" });
  const pending = await Task.countDocuments({ teamId, status: "pending" });

  // user tasks in team
  const myTasks = await Task.find({ userId, teamId }).sort({ createdAt: -1 }).lean();

  return {
    team: { id: team._id, name: team.name, code: team.code, members: team.members, teamXP: team.teamXP },
    stats: { total, completed, pending },
    myTasks
  };
}
