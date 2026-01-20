import React, { useEffect, useMemo, useState } from "react";
import { api } from "../Api/client.js";

import TaskModal from "../components/tasks/TaskModal.jsx";
import TaskCard from "../components/tasks/TaskCard.jsx";
import RewardModal from "../components/rewards/RewardModal.jsx";
import StatsPanel from "../components/common/StatsPanel.jsx";
import Notifications from "../components/common/Notifications.jsx";

const HERO_BG =
  "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=2400&q=80";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [summary, setSummary] = useState(null);
  const [filter, setFilter] = useState({ priority: "", status: "" });

  const [openModal, setOpenModal] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const [reward, setReward] = useState(null);

  async function loadAppData() {
    const [t, s] = await Promise.all([
      api.get("/tasks", { params: filter }),
      api.get("/dashboard/summary")
    ]);
    setTasks(t.data || []);
    setSummary(s.data);
  }

  useEffect(() => {
    loadAppData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    api.get("/tasks", { params: filter }).then((r) => setTasks(r.data || []));
  }, [filter]);

  const visibleTasks = useMemo(() => tasks, [tasks]);

  async function onCreate(data) {
    const res = await api.post("/tasks", data);
    setTasks((prev) => [res.data, ...prev]);
    setOpenModal(false);
    await refreshSummary();
  }

  async function onUpdate(id, data) {
    const res = await api.put(`/tasks/${id}`, data);
    setTasks((prev) => prev.map((t) => (t._id === id ? res.data : t)));
    setEditTask(null);
    setOpenModal(false);
    await refreshSummary();
  }

  async function onDelete(id) {
    await api.delete(`/tasks/${id}`);
    setTasks((prev) => prev.filter((t) => t._id !== id));
    await refreshSummary();
  }

  async function onComplete(id) {
    const res = await api.patch(`/tasks/${id}/complete`);
    setTasks((prev) => prev.map((t) => (t._id === id ? res.data.task : t)));
    if (res.data.reward) setReward(res.data.reward);
    await refreshSummary();
  }

  async function refreshSummary() {
    const s = await api.get("/dashboard/summary");
    setSummary(s.data);
  }

  return (
    <div style={styles.page}>
      {/* background */}
      <div style={styles.bgImage(HERO_BG)} />
      <div style={styles.bgOverlay} />

      <div style={styles.container}>
        {/* Header */}
        <div style={styles.hero}>
          <div style={{ minWidth: 260 }}>
            <div style={styles.heroTitle}>Dashboard</div>
            <div style={styles.heroSubtitle}>Track tasks, build streaks, earn rewards ✨</div>
          </div>

          <div style={styles.heroRight}>
            <div style={styles.filtersRow}>
              <select
                value={filter.priority}
                onChange={(e) => setFilter((f) => ({ ...f, priority: e.target.value }))}
                style={styles.select}
              >
                <option value="">All Priorities</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>

              <select
                value={filter.status}
                onChange={(e) => setFilter((f) => ({ ...f, status: e.target.value }))}
                style={styles.select}
              >
                <option value="">All Status</option>
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
              </select>
            </div>

            <div style={styles.heroActions}>
              <button
                onClick={() => {
                  setEditTask(null);
                  setOpenModal(true);
                }}
                style={styles.btnPrimary}
              >
                + Add Task
              </button>

              <button onClick={refreshSummary} style={styles.btnGhost}>
                Refresh
              </button>
            </div>
          </div>
        </div>

        {/* Main grid */}
        <div style={styles.mainGrid}>
          {/* Left */}
          <div style={styles.leftCard}>
            <div style={styles.sectionTop}>
              <div>
                <div style={styles.sectionTitle}>Tasks</div>
                <div style={styles.sectionSub}>Manage priorities, finish tasks, and push your XP.</div>
              </div>

              <div style={styles.pill}>{visibleTasks.length} tasks</div>
            </div>

            <div style={styles.taskGrid}>
              {visibleTasks.map((t) => (
                <TaskCard
                  key={t._id}
                  task={t}
                  onEdit={() => {
                    setEditTask(t);
                    setOpenModal(true);
                  }}
                  onDelete={() => onDelete(t._id)}
                  onComplete={() => onComplete(t._id)}
                />
              ))}

              {visibleTasks.length === 0 ? (
                <div style={styles.emptyState}>
                  <div style={styles.emptyTitle}>No tasks yet</div>
                  <div style={styles.emptyDesc}>Create your first task and start building momentum.</div>
                  <button
                    onClick={() => {
                      setEditTask(null);
                      setOpenModal(true);
                    }}
                    style={styles.btnPrimary}
                  >
                    Create Task
                  </button>
                </div>
              ) : null}
            </div>
          </div>

          {/* Right */}
          <div style={styles.rightCol}>
            <div style={styles.rightStack}>
              <div style={styles.rightCard}>
                <div style={styles.rightTitle}>Progress</div>
                <div style={{ height: 10 }} />
                <StatsPanel summary={summary} />
              </div>

              <div style={styles.rightCard}>
                <div style={styles.rightTitle}>Notifications</div>
                <div style={{ height: 10 }} />
                <div style={styles.notificationsScroll}>
                  <Notifications />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      {openModal && (
        <TaskModal
          initial={editTask}
          onClose={() => {
            setOpenModal(false);
            setEditTask(null);
          }}
          onSubmit={(data) => (editTask ? onUpdate(editTask._id, data) : onCreate(data))}
        />
      )}

      {reward && <RewardModal reward={reward} onClose={() => setReward(null)} />}
    </div>
  );
}

/* ---------------- styles ---------------- */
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
    filter: "blur(14px)",
    transform: "scale(1.06)",
    opacity: 0.25
  }),

  bgOverlay: {
    position: "absolute",
    inset: 0,
    background:
      "radial-gradient(1200px 800px at 20% 10%, rgba(49,196,141,0.20), transparent 60%)," +
      "radial-gradient(1100px 800px at 90% 20%, rgba(96,165,250,0.18), transparent 55%)," +
      "linear-gradient(180deg, rgba(3,7,18,0.55), rgba(3,7,18,0.92))"
  },

  container: {
    position: "relative",
    padding: 18,
    maxWidth: 1320,
    margin: "0 auto",
    boxSizing: "border-box"
  },

  hero: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-end",
    gap: 14,
    flexWrap: "wrap",
    padding: 16,
    borderRadius: 20,
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(12px)",
    boxShadow: "0 20px 60px rgba(0,0,0,0.35)",
    marginBottom: 14
  },

  heroTitle: { color: "white", fontSize: 26, fontWeight: 1000 },
  heroSubtitle: { marginTop: 6, color: "rgba(255,255,255,0.78)", fontWeight: 700, fontSize: 12 },

  heroRight: {
    display: "flex",
    gap: 12,
    flexWrap: "wrap",
    alignItems: "flex-end",
    justifyContent: "flex-end"
  },

  filtersRow: { display: "flex", gap: 10, flexWrap: "wrap" },

  select: {
    padding: "10px 12px",
    borderRadius: 12,
    border: "1px solid rgba(255,255,255,0.18)",
    background: "rgba(0,0,0,0.18)",
    color: "white",
    fontWeight: 800,
    outline: "none",
    minWidth: 160
  },

  heroActions: { display: "flex", gap: 10 },

  btnPrimary: {
    padding: "11px 14px",
    borderRadius: 12,
    border: "none",
    background: "linear-gradient(135deg, #31c48d, #60a5fa)",
    color: "white",
    fontWeight: 1000,
    cursor: "pointer",
    boxShadow: "0 12px 28px rgba(49,196,141,0.22)"
  },

  btnGhost: {
    padding: "11px 14px",
    borderRadius: 12,
    border: "1px solid rgba(255,255,255,0.18)",
    background: "rgba(255,255,255,0.08)",
    color: "white",
    fontWeight: 900,
    cursor: "pointer"
  },

  mainGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 360px",
    gap: 16,
    alignItems: "start"
  },

  leftCard: {
    borderRadius: 20,
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(12px)",
    boxShadow: "0 20px 60px rgba(0,0,0,0.30)",
    padding: 16,
    minWidth: 0
  },

  sectionTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-end",
    gap: 12,
    flexWrap: "wrap",
    marginBottom: 12
  },

  sectionTitle: { color: "white", fontWeight: 1000, fontSize: 16 },
  sectionSub: { marginTop: 4, color: "rgba(255,255,255,0.72)", fontWeight: 700, fontSize: 12 },

  pill: {
    padding: "6px 10px",
    borderRadius: 999,
    border: "1px solid rgba(255,255,255,0.14)",
    background: "rgba(0,0,0,0.18)",
    color: "rgba(255,255,255,0.85)",
    fontWeight: 900,
    fontSize: 12
  },

  // ✅ This is the big fix: responsive task grid
  taskGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: 12,
    alignItems: "start"
  },

  rightCol: { minWidth: 0 },

  rightStack: {
    position: "sticky",
    top: 14,
    display: "grid",
    gap: 14
  },

  rightCard: {
    borderRadius: 20,
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(12px)",
    boxShadow: "0 20px 60px rgba(0,0,0,0.30)",
    padding: 16
  },

  rightTitle: { color: "white", fontWeight: 1000, fontSize: 14 },

  // ✅ Notifications scroll area (so it doesn’t overflow)
  notificationsScroll: {
    maxHeight: 360,
    overflowY: "auto",
    paddingRight: 6
  },

  emptyState: {
    gridColumn: "1 / -1",
    padding: 18,
    borderRadius: 18,
    border: "1px dashed rgba(255,255,255,0.25)",
    background: "rgba(0,0,0,0.18)",
    textAlign: "center",
    color: "white"
  },

  emptyTitle: { fontSize: 16, fontWeight: 1000 },
  emptyDesc: { marginTop: 6, marginBottom: 12, fontWeight: 700, color: "rgba(255,255,255,0.78)" }
};
