import * as LeaderboardService from "../services/leaderboardService.js";

export async function leaderboard(req, res) {
  try {
    const scope = req.query.scope || "users";
    if (scope === "teams") return res.json(await LeaderboardService.globalTeams());
    return res.json(await LeaderboardService.globalUsers());
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
}
