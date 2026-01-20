import { api } from "../Aclient.js";

// TASKS
export const fetchTasks = (params = {}) => api.get("/tasks", { params }).then(r => r.data);
export const createTask = (data) => api.post("/tasks", data).then(r => r.data);
export const updateTask = (id, data) => api.put(`/tasks/${id}`, data).then(r => r.data);
export const deleteTask = (id) => api.delete(`/tasks/${id}`).then(r => r.data);
export const completeTask = (id) => api.patch(`/tasks/${id}/complete`).then(r => r.data);

// DASHBOARD
export const fetchDashboardSummary = (params = {}) =>
  api.get("/dashboard/summary", { params }).then(r => r.data);

// TEAMS
export const fetchTeams = () => api.get("/teams").then(r => r.data);
export const createTeam = (name) => api.post("/teams", { name }).then(r => r.data);
export const joinTeam = (code) => api.post("/teams/join", { code }).then(r => r.data);
export const fetchTeamSummary = (id) => api.get(`/teams/${id}/summary`).then(r => r.data);
export const fetchTeamMembers = (id) => api.get(`/teams/${id}/members`).then(r => r.data);

// LEADERBOARD
export const fetchLeaderboard = (scope = "users") =>
  api.get("/leaderboard", { params: { scope } }).then(r => r.data);

// BADGES + PROGRESS
export const fetchBadges = () => api.get("/badges").then(r => r.data);
export const fetchProgress = () => api.get("/progress").then(r => r.data);

// NOTIFICATIONS
export const fetchNotifications = () => api.get("/notifications").then(r => r.data);
export const markNotificationSeen = (id) =>
  api.patch(`/notifications/${id}/seen`).then(r => r.data);


