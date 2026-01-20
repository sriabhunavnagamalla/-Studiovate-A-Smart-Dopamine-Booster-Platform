import React, { useMemo } from "react";
import { PieChart, Pie, Tooltip, ResponsiveContainer, Cell } from "recharts";

// ✅ Colors for categories
const PIE_COLORS = {
  Completed: "#31c48d", // green
  Pending: "#f59e0b"    // orange
};

export default function StatsPanel({ summary }) {
  const s = summary?.stats || { total: 0, pending: 0, completed: 0 };
  const p =
    summary?.progress || { streak: 0, xpTotal: 0, level: 1, badgesUnlocked: [] };

  const pieData = useMemo(
    () => [
      { name: "Completed", value: Number(s.completed || 0) },
      { name: "Pending", value: Number(s.pending || 0) }
    ],
    [s.completed, s.pending]
  );

  const completionPct = useMemo(() => {
    const total = Number(s.total || 0);
    const completed = Number(s.completed || 0);
    if (!total) return 0;
    return Math.round((completed / total) * 100);
  }, [s.total, s.completed]);

  const xpThisLevel = p.xpTotal % 100;
  const xpPct = Math.min(100, Math.round((xpThisLevel / 100) * 100));

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <div>
          <div style={styles.title}>Progress</div>
          <div style={styles.subtitle}>Stay consistent, earn dopamine rewards ✨</div>
        </div>
        <div style={styles.pill}>{completionPct}% done</div>
      </div>

      {!summary ? (
        <div style={styles.loading}>Loading…</div>
      ) : (
        <>
          {/* Top stats */}
          <div style={styles.boxGrid}>
            <StatBox label="Total Tasks" value={s.total} />
            <StatBox label="Pending" value={s.pending} />
            <StatBox label="Completed" value={s.completed} />
            <StatBox label="Streak" value={`${p.streak} days`} />
          </div>

          <div style={{ height: 14 }} />

          {/* Chart + XP */}
          <div style={styles.midGrid}>
            {/* Pie Chart */}
            <div style={styles.innerCard}>
              <div style={styles.innerTitle}>Task Completion</div>

              <div style={styles.chartWrap}>
                <ResponsiveContainer width="100%" height={170}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="value"
                      nameKey="name"
                      outerRadius={70}
                      innerRadius={42}
                      paddingAngle={2}
                    >
                      {pieData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={PIE_COLORS[entry.name] || "#94a3b8"}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Legend */}
              <div style={styles.legend}>
                <LegendDot color={PIE_COLORS.Completed} />
                <span style={styles.legendText}>Completed</span>
                <span style={styles.legendValue}>{s.completed}</span>
              </div>

              <div style={styles.legend}>
                <LegendDot color={PIE_COLORS.Pending} />
                <span style={styles.legendText}>Pending</span>
                <span style={styles.legendValue}>{s.pending}</span>
              </div>
            </div>

            {/* XP / Level */}
            <div style={styles.innerCard}>
              <div style={styles.innerTitle}>XP & Level</div>

              <div style={styles.kvRow}>
                <div style={styles.kvLabel}>XP Total</div>
                <div style={styles.kvValue}>{p.xpTotal}</div>
              </div>

              <div style={styles.kvRow}>
                <div style={styles.kvLabel}>Level</div>
                <div style={styles.kvValue}>{p.level}</div>
              </div>

              <div style={{ height: 10 }} />
              <div style={styles.smallMuted}>Level progress</div>
              <div style={styles.progressBar}>
                <div style={{ ...styles.progressFill, width: `${xpPct}%` }} />
              </div>
              <div style={styles.smallMuted}>{xpThisLevel}/100 XP to next level</div>

              <div style={{ height: 12 }} />
              <div style={styles.badgesRow}>
                <div style={styles.badgesTitle}>Badges unlocked</div>
                <div style={styles.badgesCount}>{p.badgesUnlocked?.length || 0}</div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function StatBox({ label, value }) {
  return (
    <div style={styles.box}>
      <div style={styles.boxLabel}>{label}</div>
      <div style={styles.boxValue}>{value}</div>
    </div>
  );
}

function LegendDot({ color }) {
  return <span style={{ ...styles.dot, background: color }} />;
}

const styles = {
  card: {
    background: "#fff",
    borderRadius: 16,
    padding: 16,
    border: "1px solid #eee",
    boxShadow: "0 12px 30px rgba(0,0,0,0.06)"
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 10,
    marginBottom: 12
  },
  title: { fontSize: 16, fontWeight: 900 },
  subtitle: { marginTop: 4, fontSize: 12, color: "#666", fontWeight: 700 },
  pill: {
    fontSize: 12,
    fontWeight: 900,
    padding: "6px 10px",
    borderRadius: 999,
    background: "#f3f4f6"
  },
  loading: { padding: 10, color: "#555", fontWeight: 700 },

  boxGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 10
  },
  box: {
    padding: 12,
    borderRadius: 14,
    background: "#f9fafb",
    border: "1px solid #eee"
  },
  boxLabel: { fontSize: 12, color: "#666", fontWeight: 800 },
  boxValue: { fontWeight: 900, fontSize: 20, marginTop: 4 },

  midGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 12
  },
  innerCard: {
    padding: 12,
    borderRadius: 14,
    border: "1px solid #eee",
    background: "#fff"
  },
  innerTitle: { fontSize: 13, fontWeight: 900, marginBottom: 8 },
  chartWrap: { width: "100%", height: 170 },

  legend: {
    display: "grid",
    gridTemplateColumns: "14px 1fr auto",
    gap: 8,
    alignItems: "center",
    marginTop: 6
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 999
  },
  legendText: { fontSize: 12, color: "#555", fontWeight: 800 },
  legendValue: { fontSize: 12, fontWeight: 900 },

  kvRow: { display: "flex", justifyContent: "space-between", marginTop: 6 },
  kvLabel: { fontSize: 12, color: "#666", fontWeight: 800 },
  kvValue: { fontSize: 12, fontWeight: 900 },

  smallMuted: { fontSize: 12, color: "#666", fontWeight: 700, marginTop: 6 },

  progressBar: {
    height: 10,
    borderRadius: 999,
    background: "#eef2f7",
    overflow: "hidden",
    marginTop: 8
  },
  progressFill: {
    height: "100%",
    background: "#31c48d"
  },

  badgesRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 10,
    borderRadius: 12,
    background: "#f9fafb",
    border: "1px solid #eee"
  },
  badgesTitle: { fontSize: 12, fontWeight: 900, color: "#111" },
  badgesCount: { fontSize: 12, fontWeight: 900 }
};
