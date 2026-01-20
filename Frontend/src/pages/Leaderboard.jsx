import React, { useEffect, useMemo, useState } from "react";
import { api } from "../Api/client.js";
import { useNavigate } from "react-router-dom";
import { PieChart, Pie, Tooltip, ResponsiveContainer, Cell } from "recharts";

// Pie slice colors
const COLORS = ["#31c48d", "#60a5fa", "#f59e0b", "#ef4444", "#a855f7", "#14b8a6"];

const BG =
  "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=2400&q=80";

export default function Leaderboard() {
  const nav = useNavigate();
  const [tab, setTab] = useState("users");
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  function handleLogout() {
    localStorage.removeItem("studiovate_logged_in");
    localStorage.removeItem("studiovate_user");
    nav("/signin", { replace: true });
  }

  useEffect(() => {
    setLoading(true);
    setErr("");
    api
      .get("/leaderboard", { params: { scope: tab } })
      .then((r) => setRows(r.data || []))
      .catch((e) => setErr(e?.response?.data?.error || "Failed to load leaderboard"))
      .finally(() => setLoading(false));
  }, [tab]);

  const chartData = useMemo(() => {
    if (!rows.length) return [];
    const top = rows.slice(0, 6);
    return top.map((r) => ({
      name: tab === "users" ? prettyName(r.userId) : prettyName(r.name),
      value: Number(tab === "users" ? r.xpTotal : r.teamXP) || 0
    }));
  }, [rows, tab]);

  const chartTitle = tab === "users" ? "Top Users (XP share)" : "Top Teams (XP share)";
  const nameLabel = tab === "users" ? "User" : "Team";

  return (
    <div style={styles.page}>
      {/* Background */}
      <div style={styles.bgImage(BG)} />
      <div style={styles.overlay} />

      <div style={styles.container}>
        {/* Hero Header */}
        <div style={styles.hero}>
          <div>
            <div style={styles.title}>Leaderboard</div>
            <div style={styles.subtitle}>
              {tab === "users"
                ? "Compare user performance and levels 🚀"
                : "Track team performance and teamwork XP 🤝"}
            </div>

            <div style={styles.chips}>
              <span style={styles.chip}>🏆 Rankings</span>
              <span style={styles.chip}>📊 Analytics</span>
              <span style={styles.chip}>🔥 Streak Culture</span>
            </div>
          </div>

          <div style={styles.heroRight}>
            <div style={styles.tabRow}>
              <Tab active={tab === "users"} onClick={() => setTab("users")}>
                Users
              </Tab>
              <Tab active={tab === "teams"} onClick={() => setTab("teams")}>
                Teams
              </Tab>
            </div>

          
          </div>
        </div>

        {/* Content */}
        <div style={styles.grid}>
          {/* Table Card */}
          <div style={styles.glassCard}>
            <div style={styles.cardHeader}>
              <div>
                <div style={styles.cardTitle}>
                  {tab === "users" ? "User Rankings" : "Team Rankings"}
                </div>
                <div style={styles.cardSub}>
                  Sorted by {tab === "users" ? "XP" : "Team XP"} (highest first)
                </div>
              </div>

              <span style={styles.pill}>{rows.length} records</span>
            </div>

            {err ? <div style={styles.error}>{err}</div> : null}

            {loading ? (
              <div style={styles.muted}>Loading…</div>
            ) : rows.length === 0 ? (
              <div style={styles.muted}>No leaderboard data yet.</div>
            ) : (
              <div style={styles.tableWrap}>
                <table style={styles.table}>
                  <thead>
                    <tr>
                      <th style={styles.th}>Rank</th>
                      <th style={styles.th}>{nameLabel}</th>
                      <th style={styles.th}>XP</th>
                      <th style={styles.th}>{tab === "users" ? "Level" : "Members"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((r, idx) => {
                      const xp = tab === "users" ? r.xpTotal : r.teamXP;
                      const right = tab === "users" ? r.level : r.membersCount;

                      return (
                        <tr key={idx} style={styles.tr}>
                          <td style={styles.td}>
                            <span style={styles.rankBadge(idx)}>{idx + 1}</span>
                          </td>

                          <td style={styles.tdStrong}>
                            {tab === "users" ? prettyName(r.userId) : prettyName(r.name)}
                          </td>

                          <td style={styles.td}>{Number(xp || 0)}</td>
                          <td style={styles.td}>{Number(right || 0)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Pie Chart Card */}
          <div style={styles.glassCard}>
            <div style={styles.cardHeader}>
              <div>
                <div style={styles.cardTitle}>{chartTitle}</div>
                <div style={styles.cardSub}>
                  Showing top {Math.min(6, rows.length)} contributors
                </div>
              </div>

              <button
                onClick={() => setTab((t) => (t === "users" ? "teams" : "users"))}
                style={styles.switchBtn}
              >
                Switch View
              </button>
            </div>

            {chartData.length === 0 ? (
              <div style={styles.muted}>No data</div>
            ) : (
              <>
                <div style={{ width: "100%", height: 260 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={chartData}
                        dataKey="value"
                        nameKey="name"
                        innerRadius={62}
                        outerRadius={92}
                        paddingAngle={3}
                      >
                        {chartData.map((_, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                {/* Legend */}
                <div style={styles.legendWrap}>
                  {chartData.map((d, i) => (
                    <div key={d.name} style={styles.legendRow}>
                      <span
                        style={{
                          ...styles.legendDot,
                          background: COLORS[i % COLORS.length]
                        }}
                      />
                      <div style={styles.legendName}>{d.name}</div>
                      <div style={styles.legendVal}>{d.value}</div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* Helpers */
function prettyName(x) {
  if (!x) return "Unknown";
  const s = String(x);
  if (s.length > 16) return s.slice(0, 6) + "…" + s.slice(-4);
  return s;
}

function Tab({ active, children, ...props }) {
  return (
    <button
      {...props}
      style={{
        ...styles.tab,
        background: active
          ? "linear-gradient(135deg, #31c48d, #60a5fa)"
          : "rgba(255,255,255,0.12)",
        border: "1px solid rgba(255,255,255,0.18)",
        color: "white",
        boxShadow: active ? "0 16px 40px rgba(49,196,141,0.20)" : "none"
      }}
    >
      {children}
    </button>
  );
}

/* Styles */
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
  tabRow: { display: "flex", gap: 10 },

  grid: {
    display: "grid",
    gridTemplateColumns: "1.2fr 1fr",
    gap: 16
  },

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

  tableWrap: { overflowX: "auto", marginTop: 10 },
  table: { width: "100%", borderCollapse: "collapse" },

  th: {
    textAlign: "left",
    fontSize: 12,
    color: "rgba(255,255,255,0.75)",
    fontWeight: 900,
    padding: "10px 8px",
    borderBottom: "1px solid rgba(255,255,255,0.12)"
  },

  td: {
    padding: "10px 8px",
    borderBottom: "1px solid rgba(255,255,255,0.08)",
    fontWeight: 800,
    color: "white"
  },

  tdStrong: {
    padding: "10px 8px",
    borderBottom: "1px solid rgba(255,255,255,0.08)",
    fontWeight: 900,
    color: "white"
  },

  tr: {},

  rankBadge: (idx) => ({
    display: "inline-grid",
    placeItems: "center",
    width: 28,
    height: 28,
    borderRadius: 10,
    fontWeight: 900,
    background:
      idx === 0
        ? "rgba(245,158,11,0.22)"
        : idx === 1
        ? "rgba(96,165,250,0.22)"
        : idx === 2
        ? "rgba(49,196,141,0.22)"
        : "rgba(255,255,255,0.10)",
    border: "1px solid rgba(255,255,255,0.12)",
    color: "white"
  }),

  tab: {
    padding: "10px 14px",
    borderRadius: 12,
    fontWeight: 900,
    cursor: "pointer"
  },

  logoutBtn: {
    padding: "10px 12px",
    borderRadius: 12,
    border: "1px solid rgba(239,68,68,0.35)",
    background: "rgba(239,68,68,0.14)",
    color: "#fecaca",
    fontWeight: 900,
    cursor: "pointer"
  },

  switchBtn: {
    padding: "10px 12px",
    borderRadius: 12,
    border: "1px solid rgba(255,255,255,0.16)",
    background: "rgba(255,255,255,0.08)",
    color: "white",
    fontWeight: 900,
    cursor: "pointer"
  },

  muted: { color: "rgba(255,255,255,0.75)", fontWeight: 800, marginTop: 12 },

  legendWrap: { marginTop: 10, display: "grid", gap: 8 },
  legendRow: {
    display: "grid",
    gridTemplateColumns: "12px 1fr auto",
    gap: 8,
    alignItems: "center",
    padding: "8px 10px",
    borderRadius: 12,
    background: "rgba(0,0,0,0.18)",
    border: "1px solid rgba(255,255,255,0.10)"
  },
  legendDot: { width: 10, height: 10, borderRadius: 999 },
  legendName: { fontSize: 12, fontWeight: 900, color: "white" },
  legendVal: { fontSize: 12, fontWeight: 900, color: "white" },

  error: {
    background: "rgba(239,68,68,0.18)",
    border: "1px solid rgba(239,68,68,0.28)",
    color: "#fecaca",
    padding: 10,
    borderRadius: 12,
    fontWeight: 900,
    marginBottom: 10
  }
};
