import React from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";

const APP_BG =
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=2400&q=80";

export default function Layout() {
  const nav = useNavigate();

  function logout() {
    localStorage.removeItem("studiovate_logged_in");
    localStorage.removeItem("studiovate_user");
    nav("/signin", { replace: true });
  }

  return (
    <div style={styles.page}>
      {/* Background */}
      <div style={styles.bgImage(APP_BG)} />
      <div style={styles.bgOverlay} />

      {/* App Shell */}
      <div style={styles.shell}>
        {/* Sidebar */}
        <aside style={styles.sidebar}>
          <div style={styles.brandRow}>
            <div style={styles.logoDot} />
            <div>
              <div style={styles.brand}>Studiovate</div>
              <div style={styles.tagline}>Learn • Track • Win</div>
            </div>
          </div>

          <nav style={styles.nav}>
            <SideLink to="/dashboard" label="Dashboard" emoji="📌" />
            <SideLink to="/teams" label="Teams" emoji="🤝" />
            <SideLink to="/leaderboard" label="Leaderboard" emoji="🏆" />
          </nav>

          <div style={{ flex: 1 }} />

          {/* Logout */}
          <button onClick={logout} style={styles.logoutBtn}>
            🚪 Logout
          </button>

          <div style={styles.footerNote}>© {new Date().getFullYear()} Studiovate</div>
        </aside>

        {/* Main */}
        <main style={styles.main}>
          {/* Topbar */}
          <div style={styles.topbar}>
            <div>
              <div style={styles.topTitle}>Welcome back 👋</div>
              <div style={styles.topSub}>
                Stay consistent. Keep shipping tasks. Level up your progress.
              </div>
            </div>

            <div style={styles.topActions}>
              <button
                style={styles.btnPrimary}
                onClick={() => nav("/dashboard")}
                title="Go to Dashboard"
              >
                ⚡ Quick Start
              </button>

              <button
                style={styles.btnInfo}
                onClick={() => nav("/leaderboard")}
                title="Check Leaderboard"
              >
                📈 Insights
              </button>
            </div>
          </div>

          {/* Routed pages render here */}
          <div style={styles.content}>
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

function SideLink({ to, label, emoji }) {
  return (
    <NavLink
      to={to}
      style={({ isActive }) => ({
        ...styles.link,
        background: isActive ? "rgba(49,196,141,0.16)" : "rgba(255,255,255,0.06)",
        borderColor: isActive ? "rgba(49,196,141,0.55)" : "rgba(255,255,255,0.12)",
        boxShadow: isActive ? "0 18px 40px rgba(49,196,141,0.16)" : "none"
      })}
    >
      <span style={styles.linkIcon}>{emoji}</span>
      <span style={styles.linkText}>{label}</span>
      <span style={styles.linkArrow}>›</span>
    </NavLink>
  );
}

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
    opacity: 0.28
  }),

  bgOverlay: {
    position: "absolute",
    inset: 0,
    background:
      "radial-gradient(1200px 800px at 20% 10%, rgba(49,196,141,0.20), transparent 60%)," +
      "radial-gradient(1100px 800px at 90% 20%, rgba(96,165,250,0.18), transparent 55%)," +
      "radial-gradient(900px 650px at 60% 92%, rgba(168,85,247,0.16), transparent 60%)," +
      "linear-gradient(180deg, rgba(3,7,18,0.55), rgba(3,7,18,0.92))"
  },

  shell: {
    position: "relative",
    display: "grid",
    gridTemplateColumns: "280px 1fr",
    gap: 16,
    padding: 18,
    maxWidth: 1400,
    margin: "0 auto",
    minHeight: "100vh",
    boxSizing: "border-box"
  },

  sidebar: {
    borderRadius: 22,
    border: "1px solid rgba(255,255,255,0.14)",
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(14px)",
    boxShadow: "0 18px 55px rgba(0,0,0,0.35)",
    padding: 16,
    display: "flex",
    flexDirection: "column"
  },

  brandRow: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: 12,
    borderRadius: 16,
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(0,0,0,0.14)"
  },

  logoDot: {
    width: 14,
    height: 14,
    borderRadius: 999,
    background: "linear-gradient(135deg, #31c48d, #60a5fa)"
  },

  brand: { color: "white", fontWeight: 1000, letterSpacing: 0.4, fontSize: 16 },
  tagline: { marginTop: 2, color: "rgba(255,255,255,0.72)", fontWeight: 700, fontSize: 12 },

  nav: { marginTop: 14, display: "grid", gap: 10 },

  link: {
    display: "grid",
    gridTemplateColumns: "26px 1fr 18px",
    alignItems: "center",
    gap: 10,
    padding: "12px 12px",
    borderRadius: 16,
    border: "1px solid rgba(255,255,255,0.12)",
    textDecoration: "none",
    color: "white",
    fontWeight: 900
  },

  linkIcon: { fontSize: 16 },
  linkText: { fontSize: 13, letterSpacing: 0.2 },
  linkArrow: { opacity: 0.7, fontWeight: 900 },

  logoutBtn: {
    marginTop: 14,
    padding: "12px 12px",
    borderRadius: 16,
    border: "1px solid rgba(239,68,68,0.40)",
    background: "rgba(239,68,68,0.12)",
    color: "#fecaca",
    fontWeight: 1000,
    cursor: "pointer"
  },

  footerNote: {
    marginTop: 12,
    textAlign: "center",
    color: "rgba(255,255,255,0.55)",
    fontSize: 12,
    fontWeight: 700
  },

  main: {
    borderRadius: 22,
    border: "1px solid rgba(255,255,255,0.14)",
    background: "rgba(255,255,255,0.06)",
    backdropFilter: "blur(14px)",
    boxShadow: "0 18px 55px rgba(0,0,0,0.30)",
    padding: 16,
    display: "grid",
    gridTemplateRows: "auto 1fr",
    minWidth: 0
  },

  topbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-end",
    gap: 12,
    flexWrap: "wrap",
    padding: 14,
    borderRadius: 18,
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(0,0,0,0.14)",
    marginBottom: 14
  },

  topTitle: { color: "white", fontSize: 18, fontWeight: 1000 },
  topSub: { marginTop: 6, color: "rgba(255,255,255,0.72)", fontWeight: 700, fontSize: 12 },

  topActions: { display: "flex", gap: 10 },

  btnPrimary: {
    padding: "11px 14px",
    borderRadius: 14,
    border: "none",
    background: "linear-gradient(135deg, #31c48d, #60a5fa)",
    color: "white",
    fontWeight: 1000,
    cursor: "pointer",
    boxShadow: "0 14px 30px rgba(49,196,141,0.22)"
  },

  btnInfo: {
    padding: "11px 14px",
    borderRadius: 14,
    border: "none",
    background: "linear-gradient(135deg, #60a5fa, #a855f7)",
    color: "white",
    fontWeight: 1000,
    cursor: "pointer",
    boxShadow: "0 14px 30px rgba(96,165,250,0.20)"
  },

  content: {
    minWidth: 0
  }
};
