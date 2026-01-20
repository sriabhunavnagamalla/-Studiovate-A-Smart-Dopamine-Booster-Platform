import { getAllBadges } from "../services/badgeService.js";
import Progress from "../models/Progress.js";

export async function listBadges(req, res) {
  try {
    res.json(await getAllBadges());
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
}

export async function progress(req, res) {
  try {
    const userId = req.demoUserId;
    const p = await Progress.findOne({ userId }).lean();
    res.json(p || { userId, xpTotal: 0, level: 1, streakCount: 0, badgesUnlocked: [] });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
}
