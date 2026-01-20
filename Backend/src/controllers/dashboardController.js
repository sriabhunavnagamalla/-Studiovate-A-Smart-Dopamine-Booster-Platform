import { getSummary } from "../services/dashboardService.js";

export async function dashboardSummary(req, res) {
  try {
    const userId = req.demoUserId;
    const { teamId } = req.query;
    const summary = await getSummary({ userId, teamId: teamId || null });
    res.json(summary);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
}
