import React, { useEffect, useState } from "react";

export default function TaskModal({ initial, onClose, onSubmit }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("low");
  const [dueDate, setDueDate] = useState("");

  useEffect(() => {
    if (!initial) return;
    setTitle(initial.title || "");
    setDescription(initial.description || "");
    setPriority(initial.priority || "low");
    setDueDate(initial.dueDate ? initial.dueDate.slice(0, 10) : "");
  }, [initial]);

  function submit(e) {
    e.preventDefault();
    onSubmit({
      title,
      description,
      priority,
      dueDate: dueDate ? new Date(dueDate).toISOString() : null
    });
  }

  return (
    <div style={styles.overlay}>
      <form onSubmit={submit} style={styles.modal}>
        {/* Header */}
        <div style={styles.header}>
          <div>
            <div style={styles.title}>
              {initial ? "Edit Task" : "Create New Task"}
            </div>
            <div style={styles.subtitle}>
              Plan it clearly, finish it proudly 🚀
            </div>
          </div>
          <button type="button" onClick={onClose} style={styles.closeBtn}>
            ✕
          </button>
        </div>

        {/* Title */}
        <div style={styles.field}>
          <label style={styles.label}>Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            placeholder="e.g. Revise AI notes"
            style={styles.input}
          />
        </div>

        {/* Description */}
        <div style={styles.field}>
          <label style={styles.label}>Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Optional details about this task"
            style={{ ...styles.input, minHeight: 80, resize: "vertical" }}
          />
        </div>

        {/* Priority */}
        <div style={styles.field}>
          <label style={styles.label}>Priority</label>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            style={styles.input}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        {/* Due date */}
        <div style={styles.field}>
          <label style={styles.label}>Due Date</label>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            style={styles.input}
          />
        </div>

        {/* Submit */}
        <button type="submit" style={styles.primaryBtn}>
          {initial ? "Update Task" : "Create Task"}
        </button>
      </form>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.45)",
    display: "grid",
    placeItems: "center",
    zIndex: 50
  },
  modal: {
    width: "min(420px, 94vw)",
    background: "#fff",
    borderRadius: 18,
    padding: 18,
    boxShadow: "0 30px 80px rgba(0,0,0,0.35)",
    display: "grid",
    gap: 12
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 10
  },
  title: { fontSize: 18, fontWeight: 900 },
  subtitle: {
    fontSize: 12,
    color: "#555",
    fontWeight: 700,
    marginTop: 4
  },
  closeBtn: {
    border: "none",
    background: "#f3f4f6",
    borderRadius: 10,
    width: 34,
    height: 34,
    fontSize: 16,
    fontWeight: 900,
    cursor: "pointer"
  },
  field: { display: "grid", gap: 6 },
  label: { fontSize: 12, fontWeight: 900, color: "#111" },
  input: {
    width: "100%",
    padding: "12px 12px",
    borderRadius: 12,
    border: "1px solid #e5e7eb",
    outline: "none",
    fontSize: 14,
    fontWeight: 600
  },
  primaryBtn: {
    marginTop: 8,
    padding: "12px 14px",
    borderRadius: 14,
    border: "none",
    background: "#31c48d",
    color: "white",
    fontWeight: 900,
    cursor: "pointer",
    boxShadow: "0 10px 25px rgba(49,196,141,0.35)"
  }
};
