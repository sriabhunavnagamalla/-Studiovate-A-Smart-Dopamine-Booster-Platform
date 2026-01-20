import React, { useEffect, useMemo, useState } from "react";
import { api } from "../Api/client.js"; // ✅ use lowercase api

const BG =
  "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=2400&q=80";

export default function Teams() {
  const [teams, setTeams] = useState([]);
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [active, setActive] = useState(null);
  const [error, setError] = useState("");

  // load tasks once so we can show counts in team list
  const [allTasks, setAllTasks] = useState([]);

  async function loadTeams() {
    const r = await api.get("/teams");
    setTeams(r.data || []);
    if (!active && r.data?.length) setActive(r.data[0]._id);
  }

  async function loadAllTasks() {
    const r = await api.get("/tasks");
    setAllTasks(r.data || []);
  }

  async function loadAll() {
    try {
      setError("");
      await Promise.all([loadTeams(), loadAllTasks()]);
    } catch (e) {
      setError(e?.response?.data?.error || "Failed to load teams/tasks");
    }
  }

  useEffect(() => {
    loadAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // stats per teamId
  const teamTaskStats = useMemo(() => {
    const map = {};
    for (const t of allTasks) {
      const id = t.teamId;
      if (!id) continue;
      if (!map[id]) map[id] = { total: 0, completed: 0 };
      map[id].total += 1;
      if (t.status === "completed") map[id].completed += 1;
    }
    return map;
  }, [allTasks]);

  async function createTeam() {
    try {
      setError("");
      const r = await api.post("/teams", { name });
      setTeams((prev) => [r.data, ...prev]);
      setName("");
      setActive(r.data._id);
    } catch (e) {
      setError(e?.response?.data?.error || "Failed to create team");
    }
  }

  async function joinTeam() {
    try {
      setError("");
      const r = await api.post("/teams/join", { code });
      await loadAll();
      setCode("");
      setActive(r.data._id);
    } catch (e) {
      setError(e?.response?.data?.error || "Failed to join team");
    }
  }

  async function refreshTasks() {
    try {
      await loadAllTasks();
    } catch (e) {
      console.error("Failed to refresh tasks", e);
    }
  }

  return (
    <div style={styles.page}>
      {/* Background */}
      <div style={styles.bgImage(BG)} />
      <div style={styles.overlay} />

      <div style={styles.container}>
        {/* Hero */}
        <div style={styles.hero}>
          <div>
            <div style={styles.title}>Teams</div>
            <div style={styles.subtitle}>
              Create teams, add tasks, and track progress like a startup squad 🚀
            </div>

            <div style={styles.chips}>
              <span style={styles.chip}>🤝 Collaboration</span>
              <span style={styles.chip}>✅ Team Tasks</span>
              <span style={styles.chip}>📈 Progress</span>
            </div>
          </div>

          <div style={styles.heroRight}>
            <button onClick={loadAll} style={styles.ghostBtn}>
              Refresh
            </button>
          </div>
        </div>

        {error ? <div style={styles.error}>{error}</div> : null}

        <div style={styles.grid}>
          {/* Left */}
          <div style={styles.glassCard}>
            <div style={styles.cardHeader}>
              <div>
                <div style={styles.cardTitle}>Your Teams</div>
                <div style={styles.cardSub}>Switch teams and view progress instantly</div>
              </div>
              <span style={styles.pill}>{teams.length} teams</span>
            </div>

            {/* Create / Join */}
            <div style={styles.forms}>
              <div style={styles.formRow}>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="New team name"
                  style={styles.input}
                />
                <button
                  onClick={createTeam}
                  disabled={!name.trim()}
                  style={{
                    ...styles.primaryBtn,
                    opacity: !name.trim() ? 0.6 : 1,
                    cursor: !name.trim() ? "not-allowed" : "pointer"
                  }}
                >
                  Create
                </button>
              </div>

              <div style={styles.formRow}>
                <input
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="Join with code"
                  style={styles.input}
                />
                <button
                  onClick={joinTeam}
                  disabled={!code.trim()}
                  style={{
                    ...styles.secondaryBtn,
                    opacity: !code.trim() ? 0.6 : 1,
                    cursor: !code.trim() ? "not-allowed" : "pointer"
                  }}
                >
                  Join
                </button>
              </div>
            </div>

            {/* List */}
            <div style={styles.teamList}>
              {teams.map((t) => {
                const isActive = t._id === active;
                const stats = teamTaskStats[t._id] || { total: 0, completed: 0 };
                const pct = stats.total ? Math.round((stats.completed / stats.total) * 100) : 0;

                return (
                  <button
                    key={t._id}
                    onClick={() => setActive(t._id)}
                    style={{
                      ...styles.teamItem,
                      borderColor: isActive ? "rgba(49,196,141,0.55)" : "rgba(255,255,255,0.12)",
                      background: isActive ? "rgba(49,196,141,0.10)" : "rgba(255,255,255,0.06)"
                    }}
                  >
                    <div style={styles.teamTop}>
                      <div style={styles.teamName}>{t.name}</div>
                      <span style={styles.teamCode}>Code: {t.code}</span>
                    </div>

                    <div style={styles.teamMeta}>
                      <span>Members: {t.members?.length || 0}</span>
                      <span style={{ opacity: 0.6 }}>•</span>
                      <span>XP: {t.teamXP || 0}</span>
                    </div>

                    <div style={{ marginTop: 10 }}>
                      <div style={styles.taskMetaLine}>
                        <span style={styles.taskMetaText}>Tasks: {stats.total}</span>
                        <span style={styles.taskMetaText}>
                          Done: {stats.completed} ({pct}%)
                        </span>
                      </div>

                      <div style={styles.progressBarWrap}>
                        <div style={{ ...styles.progressBarFill, width: `${pct}%` }} />
                      </div>
                    </div>
                  </button>
                );
              })}

              {teams.length === 0 ? (
                <div style={styles.empty}>
                  <div style={{ fontWeight: 900, color: "white" }}>No teams yet</div>
                  <div style={{ color: "rgba(255,255,255,0.80)", marginTop: 6 }}>
                    Create a team and start tracking shared goals.
                  </div>
                </div>
              ) : null}
            </div>
          </div>

          {/* Right */}
          <TeamDetail teamId={active} onTasksChanged={refreshTasks} />
        </div>
      </div>
    </div>
  );
}

function TeamDetail({ teamId, onTasksChanged }) {
  const [data, setData] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [taskForm, setTaskForm] = useState({
    title: "",
    description: "",
    priority: "medium",
    dueDate: ""
  });
  const [err, setErr] = useState("");

  async function loadTeamSummary(id) {
    const r = await api.get(`/teams/${id}/summary`);
    setData(r.data);
  }

  async function loadTeamTasks(id) {
    const r = await api.get("/tasks", { params: { teamId: id } });
    setTasks(r.data || []);
  }

  useEffect(() => {
    if (!teamId) return;
    setErr("");
    setData(null);
    setTasks([]);

    (async () => {
      try {
        await Promise.all([loadTeamSummary(teamId), loadTeamTasks(teamId)]);
      } catch (e) {
        setErr(e?.response?.data?.error || "Failed to load team data");
      }
    })();
  }, [teamId]);

  const progress = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.status === "completed").length;
    const pending = total - completed;
    const pct = total === 0 ? 0 : Math.round((completed / total) * 100);
    return { total, completed, pending, pct };
  }, [tasks]);

  async function addTeamTask() {
    if (!teamId) return;
    setErr("");

    try {
      const payload = { ...taskForm, teamId, status: "pending" };
      const res = await api.post("/tasks", payload);
      setTasks((prev) => [res.data, ...prev]);
      setTaskForm({ title: "", description: "", priority: "medium", dueDate: "" });
      await loadTeamSummary(teamId);
      onTasksChanged?.();
    } catch (e) {
      setErr(e?.response?.data?.error || "Failed to create team task");
    }
  }

  async function completeTask(taskId) {
    setErr("");
    try {
      const res = await api.patch(`/tasks/${taskId}/complete`);
      setTasks((prev) => prev.map((t) => (t._id === taskId ? res.data.task : t)));
      await loadTeamSummary(teamId);
      onTasksChanged?.();
    } catch (e) {
      setErr(e?.response?.data?.error || "Failed to complete task");
    }
  }

  async function deleteTask(taskId) {
    setErr("");
    try {
      await api.delete(`/tasks/${taskId}`);
      setTasks((prev) => prev.filter((t) => t._id !== taskId));
      await loadTeamSummary(teamId);
      onTasksChanged?.();
    } catch (e) {
      setErr(e?.response?.data?.error || "Failed to delete task");
    }
  }

  if (!teamId) {
    return (
      <div style={styles.glassCard}>
        <div style={styles.cardTitle}>Team Overview</div>
        <div style={{ color: "rgba(255,255,255,0.80)", marginTop: 8 }}>
          Select a team to view tasks and progress.
        </div>
      </div>
    );
  }

  if (err) {
    return (
      <div style={styles.glassCard}>
        <div style={styles.cardTitle}>Team Overview</div>
        <div style={styles.error}>{err}</div>
      </div>
    );
  }

  if (!data) {
    return (
      <div style={styles.glassCard}>
        <div style={styles.cardTitle}>Team Overview</div>
        <div style={{ marginTop: 10, color: "rgba(255,255,255,0.80)" }}>Loading…</div>
      </div>
    );
  }

  return (
    <div style={{ display: "grid", gap: 14 }}>
      {/* Overview */}
      <div style={styles.glassCard}>
        <div style={styles.teamHeader}>
          <div>
            <div style={styles.teamBig}>{data.team.name}</div>
            <div style={styles.smallMuted}>
              Join code: <b style={{ color: "white" }}>{data.team.code}</b>
            </div>
          </div>

          <div style={{ minWidth: 240 }}>
            <div style={styles.smallMuted}>Team Completion</div>
            <div style={styles.progressBarWrap}>
              <div style={{ ...styles.progressBarFill, width: `${progress.pct}%` }} />
            </div>
            <div style={styles.smallMuted}>
              {progress.completed}/{progress.total} completed • {progress.pct}%
            </div>
          </div>
        </div>

        <div style={styles.statsRow}>
          <MiniStat label="Total" value={progress.total} />
          <MiniStat label="Completed" value={progress.completed} />
          <MiniStat label="Pending" value={progress.pending} />
        </div>
      </div>

      {/* Add task */}
      <div style={styles.glassCard}>
        <div style={styles.cardHeader}>
          <div>
            <div style={styles.cardTitle}>Add Team Task</div>
            <div style={styles.cardSub}>Tasks here affect team progress</div>
          </div>
          <span style={styles.pill}>Team tasks</span>
        </div>

        <div style={styles.taskFormGrid}>
          <input
            style={styles.input}
            placeholder="Task title"
            value={taskForm.title}
            onChange={(e) => setTaskForm((p) => ({ ...p, title: e.target.value }))}
          />

          <select
            style={styles.input}
            value={taskForm.priority}
            onChange={(e) => setTaskForm((p) => ({ ...p, priority: e.target.value }))}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>

          <input
            style={styles.input}
            type="date"
            value={taskForm.dueDate}
            onChange={(e) => setTaskForm((p) => ({ ...p, dueDate: e.target.value }))}
          />

          <textarea
            style={{ ...styles.input, gridColumn: "1 / -1", minHeight: 80, resize: "vertical" }}
            placeholder="Description (optional)"
            value={taskForm.description}
            onChange={(e) => setTaskForm((p) => ({ ...p, description: e.target.value }))}
          />

          <button
            onClick={addTeamTask}
            disabled={!taskForm.title.trim()}
            style={{
              ...styles.primaryBtn,
              opacity: !taskForm.title.trim() ? 0.6 : 1,
              cursor: !taskForm.title.trim() ? "not-allowed" : "pointer"
            }}
          >
            + Add Task
          </button>
        </div>
      </div>

      {/* Tasks */}
      <div style={styles.glassCard}>
        <div style={styles.cardHeader}>
          <div>
            <div style={styles.cardTitle}>Team Work</div>
            <div style={styles.cardSub}>Complete tasks to push team progress</div>
          </div>
          <span style={styles.pill}>{tasks.length} tasks</span>
        </div>

        {tasks.length === 0 ? (
          <div style={styles.empty}>
            <div style={{ fontWeight: 900, color: "white" }}>No team tasks yet</div>
            <div style={{ color: "rgba(255,255,255,0.80)", marginTop: 6 }}>
              Add a task above and track progress as a team.
            </div>
          </div>
        ) : (
          <div style={styles.tasksList}>
            {tasks.map((t) => (
              <div key={t._id} style={styles.taskRow}>
                <div style={{ display: "grid", gap: 6 }}>
                  <div style={styles.taskTitle}>
                    {t.title}
                    <span style={styles.priorityTag(t.priority)}>{t.priority}</span>
                    <span style={styles.statusTag(t.status)}>{t.status}</span>
                  </div>

                  <div style={styles.smallMuted}>
                    {t.dueDate ? `Due: ${new Date(t.dueDate).toLocaleDateString()}` : "No due date"}
                  </div>

                  {t.description ? (
                    <div style={{ color: "rgba(255,255,255,0.82)", fontWeight: 700, fontSize: 12 }}>
                      {t.description}
                    </div>
                  ) : null}
                </div>

                <div style={styles.rowActions}>
                  <button
                    onClick={() => completeTask(t._id)}
                    disabled={t.status === "completed"}
                    style={{
                      ...styles.successBtn,
                      opacity: t.status === "completed" ? 0.6 : 1,
                      cursor: t.status === "completed" ? "not-allowed" : "pointer"
                    }}
                  >
                    {t.status === "completed" ? "Done" : "Complete"}
                  </button>

                  <button onClick={() => deleteTask(t._id)} style={styles.dangerBtn}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function MiniStat({ label, value }) {
  return (
    <div style={styles.miniStat}>
      <div style={styles.smallMuted}>{label}</div>
      <div style={styles.miniValue}>{value}</div>
    </div>
  );
}

/* ---------- Styles (Startup glass UI) ---------- */
const styles = {
  page: {
    minHeight: "100vh",
    position: "relative",
    overflow: "hidden",
    background: "#0b1220"
  },
  bgImage: (url) => ({
    position: "absolute",
    inset: 0,
    backgroundImage: `url(${url})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    filter: "blur(10px)",
    transform: "scale(1.05)",
    opacity: 0.35
  }),
  overlay: {
    position: "absolute",
    inset: 0,
    background:
      "radial-gradient(1200px 800px at 15% 10%, rgba(49,196,141,0.18), transparent 60%)," +
      "radial-gradient(1100px 800px at 90% 20%, rgba(96,165,250,0.18), transparent 55%)," +
      "linear-gradient(180deg, rgba(3,7,18,0.55), rgba(3,7,18,0.88))"
  },
  container: {
    position: "relative",
    padding: 18,
    maxWidth: 1280,
    margin: "0 auto"
  },

  hero: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-end",
    gap: 16,
    flexWrap: "wrap",
    padding: 18,
    borderRadius: 20,
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(12px)",
    boxShadow: "0 20px 60px rgba(0,0,0,0.35)",
    marginBottom: 16
  },
  title: { fontSize: 26, fontWeight: 900, color: "white" },
  subtitle: { marginTop: 6, color: "rgba(255,255,255,0.82)", fontWeight: 700 },
  chips: { marginTop: 12, display: "flex", gap: 8, flexWrap: "wrap" },
  chip: {
    padding: "6px 10px",
    borderRadius: 999,
    background: "rgba(255,255,255,0.10)",
    border: "1px solid rgba(255,255,255,0.12)",
    color: "rgba(255,255,255,0.9)",
    fontWeight: 900,
    fontSize: 12
  },
  heroRight: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" },

  grid: { display: "grid", gridTemplateColumns: "1fr 1.1fr", gap: 16 },

  glassCard: {
    borderRadius: 20,
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(12px)",
    boxShadow: "0 20px 60px rgba(0,0,0,0.30)",
    padding: 16,
    color: "white"
  },

  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 12,
    flexWrap: "wrap",
    marginBottom: 10
  },
  cardTitle: { fontWeight: 900, fontSize: 15, color: "white" },
  cardSub: { marginTop: 6, fontSize: 12, color: "rgba(255,255,255,0.75)", fontWeight: 700 },

  pill: {
    fontSize: 12,
    fontWeight: 900,
    background: "rgba(255,255,255,0.10)",
    border: "1px solid rgba(255,255,255,0.12)",
    padding: "6px 10px",
    borderRadius: 999,
    color: "white"
  },

  forms: { display: "grid", gap: 10, marginTop: 12 },
  formRow: { display: "grid", gridTemplateColumns: "1fr 120px", gap: 10 },

  input: {
    padding: "11px 12px",
    borderRadius: 12,
    border: "1px solid rgba(255,255,255,0.16)",
    outline: "none",
    fontWeight: 800,
    background: "rgba(0,0,0,0.18)",
    color: "white"
  },

  primaryBtn: {
    padding: "11px 12px",
    borderRadius: 12,
    border: "none",
    background: "linear-gradient(135deg, #31c48d, #60a5fa)",
    color: "white",
    fontWeight: 900
  },

  secondaryBtn: {
    padding: "11px 12px",
    borderRadius: 12,
    border: "1px solid rgba(255,255,255,0.18)",
    background: "rgba(255,255,255,0.10)",
    color: "white",
    fontWeight: 900
  },

  ghostBtn: {
    padding: "10px 12px",
    borderRadius: 12,
    border: "1px solid rgba(255,255,255,0.18)",
    background: "rgba(255,255,255,0.08)",
    color: "white",
    fontWeight: 900,
    cursor: "pointer"
  },

  teamList: { marginTop: 14, display: "grid", gap: 10, maxHeight: "65vh", overflowY: "auto" },

  teamItem: {
    textAlign: "left",
    borderRadius: 16,
    border: "1px solid rgba(255,255,255,0.12)",
    padding: 14,
    cursor: "pointer",
    color: "white"
  },

  teamTop: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 },
  teamName: { fontWeight: 900, color: "white" },
  teamCode: { fontSize: 12, fontWeight: 900, color: "rgba(255,255,255,0.75)" },
  teamMeta: { display: "flex", gap: 8, marginTop: 6, fontSize: 12, color: "rgba(255,255,255,0.75)", fontWeight: 800 },

  taskMetaLine: { display: "flex", justifyContent: "space-between", marginBottom: 6 },
  taskMetaText: { fontSize: 12, fontWeight: 900, color: "rgba(255,255,255,0.85)" },

  progressBarWrap: {
    height: 10,
    background: "rgba(255,255,255,0.12)",
    borderRadius: 999,
    overflow: "hidden"
  },
  progressBarFill: {
    height: "100%",
    background: "linear-gradient(135deg, #31c48d, #60a5fa)"
  },

  empty: {
    padding: 14,
    borderRadius: 16,
    background: "rgba(255,255,255,0.06)",
    border: "1px dashed rgba(255,255,255,0.18)"
  },

  error: {
    background: "rgba(239,68,68,0.18)",
    border: "1px solid rgba(239,68,68,0.28)",
    color: "#fecaca",
    padding: 10,
    borderRadius: 12,
    fontWeight: 900,
    marginBottom: 12
  },

  teamHeader: { display: "flex", justifyContent: "space-between", gap: 14, flexWrap: "wrap" },
  teamBig: { fontSize: 20, fontWeight: 900, color: "white" },
  smallMuted: { fontSize: 12, color: "rgba(255,255,255,0.78)", fontWeight: 800 },

  statsRow: { display: "flex", gap: 12, marginTop: 12, flexWrap: "wrap" },
  miniStat: {
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: 16,
    padding: 12,
    minWidth: 110
  },
  miniValue: { fontSize: 18, fontWeight: 900, color: "white" },

  taskFormGrid: {
    marginTop: 12,
    display: "grid",
    gridTemplateColumns: "1fr 160px 180px",
    gap: 10
  },

  tasksList: { marginTop: 12, display: "grid", gap: 10 },

  taskRow: {
    display: "flex",
    justifyContent: "space-between",
    gap: 12,
    padding: 14,
    borderRadius: 16,
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(0,0,0,0.16)"
  },

  taskTitle: { fontWeight: 900, display: "flex", alignItems: "center", gap: 8, color: "white", flexWrap: "wrap" },

  priorityTag: (p) => ({
    fontSize: 11,
    fontWeight: 900,
    padding: "4px 8px",
    borderRadius: 999,
    background:
      p === "high"
        ? "rgba(239,68,68,0.18)"
        : p === "medium"
        ? "rgba(245,158,11,0.18)"
        : "rgba(34,197,94,0.18)",
    color:
      p === "high" ? "#fecaca" : p === "medium" ? "#fde68a" : "#bbf7d0",
    border: "1px solid rgba(255,255,255,0.12)"
  }),

  statusTag: (s) => ({
    fontSize: 11,
    fontWeight: 900,
    padding: "4px 8px",
    borderRadius: 999,
    background: s === "completed" ? "rgba(49,196,141,0.18)" : "rgba(96,165,250,0.18)",
    color: s === "completed" ? "#bbf7d0" : "#bfdbfe",
    border: "1px solid rgba(255,255,255,0.12)"
  }),

  rowActions: { display: "flex", gap: 8, alignItems: "center" },

  successBtn: {
    padding: "10px 12px",
    borderRadius: 12,
    border: "1px solid rgba(49,196,141,0.28)",
    background: "rgba(49,196,141,0.14)",
    color: "#bbf7d0",
    fontWeight: 900
  },

  dangerBtn: {
    padding: "10px 12px",
    borderRadius: 12,
    border: "1px solid rgba(239,68,68,0.28)",
    background: "rgba(239,68,68,0.14)",
    color: "#fecaca",
    fontWeight: 900,
    cursor: "pointer"
  }
};
