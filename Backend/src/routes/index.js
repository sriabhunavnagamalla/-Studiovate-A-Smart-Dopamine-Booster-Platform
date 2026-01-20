import { Router } from "express";
import * as task from "../controllers/taskController.js";
import * as dash from "../controllers/dashboardController.js";
import * as team from "../controllers/teamController.js";
import * as lb from "../controllers/leaderboardController.js";
import * as badge from "../controllers/badgeController.js";
import * as notif from "../controllers/notificationController.js";

const r = Router();

r.get("/health", (req, res) => res.json({ ok: true }));

// tasks
r.get("/tasks", task.listTasks);
r.post("/tasks", task.createTask);
r.put("/tasks/:id", task.updateTask);
r.delete("/tasks/:id", task.removeTask);
r.patch("/tasks/:id/complete", task.completeTask);

// dashboard
r.get("/dashboard/summary", dash.dashboardSummary);

// teams
r.get("/teams", team.listTeams);
r.post("/teams", team.createTeam);
r.post("/teams/join", team.joinTeam);
r.get("/teams/:id/summary", team.teamSummary);
r.get("/teams/:id/members", team.teamMembers);

// leaderboard
r.get("/leaderboard", lb.leaderboard);

// badges/progress
r.get("/badges", badge.listBadges);
r.get("/progress", badge.progress);

// notifications
r.get("/notifications", notif.listNotifications);
r.patch("/notifications/:id/seen", notif.markSeen);

export default r;
