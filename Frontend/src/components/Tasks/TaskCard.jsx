import React from "react";

export default function TaskCard({ task, onEdit, onComplete, onDelete }) {
  const priorityColor =
    task.priority === "high"
      ? "#ef4444"
      : task.priority === "medium"
      ? "#f59e0b"
      : "#22c55e";

  const isDone = task.status === "completed";

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 14,
        padding: 14,
        border: `2px solid ${isDone ? "#e5e7eb" : priorityColor}`,
        boxShadow: "0 10px 24px rgba(0,0,0,0.06)"
      }}
    >
      {/* Title + Priority */}
      <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
        <div style={{ fontWeight: 900 }}>{task.title}</div>

        <div
          style={{
            fontSize: 12,
            fontWeight: 900,
            color: priorityColor,
            textTransform: "uppercase"
          }}
        >
          {task.priority}
        </div>
      </div>

      {/* Description */}
      <p style={{ color: "#444", marginTop: 8, minHeight: 40, fontWeight: 600 }}>
        {task.description || "—"}
      </p>

      {/* Due + Status */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: 10,
          gap: 10,
          flexWrap: "wrap"
        }}
      >
        <div style={{ fontSize: 12, color: "#666", fontWeight: 700 }}>
          {task.dueDate ? `Due: ${new Date(task.dueDate).toLocaleDateString()}` : "No due date"}
        </div>

        <span
          style={{
            fontSize: 12,
            fontWeight: 900,
            padding: "6px 10px",
            borderRadius: 999,
            background: isDone ? "#dcfce7" : "#fff7ed",
            color: isDone ? "#166534" : "#9a3412"
          }}
        >
          {isDone ? "COMPLETED" : "PENDING"}
        </span>
      </div>

      {/* Actions */}
      <div
        style={{
          display: "flex",
          gap: 10,
          marginTop: 12,
          justifyContent: "flex-end",
          flexWrap: "wrap"
        }}
      >
        <button
          onClick={() => onEdit?.(task)}
          style={styles.btnGhost}
          type="button"
        >
          Edit
        </button>

        <button
          onClick={() => onComplete?.(task)}
          disabled={isDone}
          style={isDone ? styles.btnDone : styles.btnPrimary}
          type="button"
        >
          {isDone ? "Done" : "Complete"}
        </button>

        <button
          onClick={() => onDelete?.(task)}
          style={styles.btnDanger}
          type="button"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

const styles = {
  btnGhost: {
    padding: "9px 12px",
    borderRadius: 12,
    border: "1px solid #e5e7eb",
    background: "#fff",
    fontWeight: 900,
    cursor: "pointer"
  },
  btnPrimary: {
    padding: "9px 12px",
    borderRadius: 12,
    border: "none",
    background: "#31c48d",
    color: "white",
    fontWeight: 900,
    cursor: "pointer",
    boxShadow: "0 10px 22px rgba(49,196,141,0.20)"
  },
  btnDone: {
    padding: "9px 12px",
    borderRadius: 12,
    border: "1px solid #e5e7eb",
    background: "#f3f4f6",
    color: "#6b7280",
    fontWeight: 900,
    cursor: "not-allowed"
  },
  btnDanger: {
    padding: "9px 12px",
    borderRadius: 12,
    border: "1px solid rgba(239,68,68,0.35)",
    background: "rgba(239,68,68,0.10)",
    color: "#b91c1c",
    fontWeight: 900,
    cursor: "pointer"
  }
};
