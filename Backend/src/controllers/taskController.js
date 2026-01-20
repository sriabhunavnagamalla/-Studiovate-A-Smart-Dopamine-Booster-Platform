import * as TaskService from "../services/taskService.js";

export async function listTasks(req, res) {
  try {
    const userId = req.demoUserId;
    const { status, priority, teamId } = req.query;
    const tasks = await TaskService.listTasks({ userId, status, priority, teamId });
    res.json(tasks);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
}

export async function createTask(req, res) {
  try {
    const userId = req.demoUserId;
    const task = await TaskService.createTask({ userId, ...req.body });
    res.json(task);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
}

export async function updateTask(req, res) {
  try {
    const userId = req.demoUserId;
    const task = await TaskService.updateTask(req.params.id, { userId, ...req.body });
    res.json(task);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
}

export async function removeTask(req, res) {
  try {
    const userId = req.demoUserId;
    const out = await TaskService.deleteTask(req.params.id, userId);
    res.json(out);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
}

export async function completeTask(req, res) {
  try {
    const userId = req.demoUserId;
    const out = await TaskService.completeTask(req.params.id, userId);
    res.json(out);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
}
