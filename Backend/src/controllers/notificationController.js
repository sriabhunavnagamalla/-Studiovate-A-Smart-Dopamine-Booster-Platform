import * as NotificationService from "../services/notificationService.js";

export async function listNotifications(req, res) {
  try {
    const userId = req.demoUserId;
    res.json(await NotificationService.listNotifications({ userId }));
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
}

export async function markSeen(req, res) {
  try {
    res.json(await NotificationService.markSeen(req.params.id));
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
}
