import React, { useEffect, useState } from "react";
import { api } from "../../Api/client.js"; // ✅ lowercase path

export default function Notifications() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  async function load() {
    try {
      setLoading(true);
      const r = await api.get("/notifications");
      setItems(r.data || []);
    } catch (e) {
      console.error("Failed to load notifications", e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function seen(id) {
    try {
      await api.patch(`/notifications/${id}/seen`);
      setItems((prev) =>
        prev.map((n) => (n._id === id ? { ...n, isSeen: true } : n))
      );
    } catch (e) {
      console.error("Failed to mark seen", e);
    }
  }

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <div style={styles.title}>Notifications</div>
        <span style={styles.pill}>{items.length}</span>
      </div>

      <div style={styles.list}>
        {loading && <div style={styles.muted}>Loading…</div>}

        {!loading && items.length === 0 && (
          <div style={styles.muted}>No notifications yet</div>
        )}

        {items.slice(0, 15).map((n) => (
          <div
            key={n._id}
            style={{
              ...styles.item,
              background: n.isSeen ? "#f9fafb" : "rgba(49,196,141,0.10)",
              borderColor: n.isSeen ? "#eee" : "#31c48d"
            }}
          >
            <div style={styles.itemTop}>
              <span style={styles.type}>{n.type}</span>
              {!n.isSeen && <span style={styles.newBadge}>NEW</span>}
            </div>

            <div style={styles.message}>{n.message}</div>

            {!n.isSeen && (
              <button onClick={() => seen(n._id)} style={styles.seenBtn}>
                Mark as seen
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: "#fff",
    borderRadius: 16,
    padding: 14,
    border: "1px solid #eee",
    boxShadow: "0 12px 30px rgba(0,0,0,0.06)",
    display: "flex",
    flexDirection: "column",
    maxHeight: 420
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10
  },
  title: { fontSize: 15, fontWeight: 900 },
  pill: {
    fontSize: 12,
    fontWeight: 900,
    padding: "6px 10px",
    borderRadius: 999,
    background: "#f3f4f6"
  },
  list: {
    display: "grid",
    gap: 10,
    overflowY: "auto",   // ✅ scrolling fixed
    paddingRight: 6
  },
  item: {
    padding: 12,
    borderRadius: 14,
    border: "1px solid",
    display: "grid",
    gap: 6
  },
  itemTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  type: { fontSize: 12, fontWeight: 900, color: "#111" },
  newBadge: {
    fontSize: 10,
    fontWeight: 900,
    background: "#31c48d",
    color: "white",
    padding: "3px 8px",
    borderRadius: 999
  },
  message: { fontSize: 13, color: "#333", fontWeight: 600 },
  seenBtn: {
    marginTop: 6,
    alignSelf: "flex-start",
    padding: "7px 10px",
    borderRadius: 10,
    border: "1px solid #e5e7eb",
    background: "#fff",
    fontWeight: 800,
    cursor: "pointer"
  },
  muted: { color: "#666", fontWeight: 700, fontSize: 13 }
};
