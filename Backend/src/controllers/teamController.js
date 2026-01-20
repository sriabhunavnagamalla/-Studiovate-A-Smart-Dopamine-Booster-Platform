import * as TeamService from "../services/teamService.js";

export async function listTeams(req, res) {
  try {
    res.json(await TeamService.listTeams());
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
}

export async function createTeam(req, res) {
  try {
    const userId = req.demoUserId;
    res.json(await TeamService.createTeam({ name: req.body.name, userId }));
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
}

export async function joinTeam(req, res) {
  try {
    const userId = req.demoUserId;
    res.json(await TeamService.joinTeam({ code: req.body.code, userId }));
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
}

export async function teamMembers(req, res) {
  try {
    res.json(await TeamService.teamMembers(req.params.id));
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
}

export async function teamSummary(req, res) {
  try {
    const userId = req.demoUserId;
    res.json(await TeamService.teamSummary({ teamId: req.params.id, userId }));
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
}
