import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../Api/client.js";

const BG =
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=2400&q=80";

export default function SignIn() {
  const nav = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [remember, setRemember] = useState(true);

  function onChange(e) {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setErr("");
    setLoading(true);

    try {
      const res = await api.post("/auth/signin", form);
      localStorage.setItem("studiovate_user", JSON.stringify(res.data.user));
      localStorage.setItem("studiovate_logged_in", "true");
      localStorage.setItem("studiovate_remember", remember ? "true" : "false");
      nav("/dashboard", { replace: true });
    } catch (e2) {
      setErr(e2?.response?.data?.error || "Invalid email or password.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="sv-auth">
      <style>{css}</style>

      <div className="sv-bg" style={{ backgroundImage: `url(${BG})` }} />
      <div className="sv-overlay" />

      <div className="sv-shell">
        {/* Left */}
        <div className="sv-card">
          <div className="sv-brandRow">
            <div className="sv-logo">S</div>
            <div>
              <div className="sv-brand">Studiovate</div>
              <div className="sv-subtitle">
                Build focus. Track streaks. Win the day 🔥
              </div>
            </div>
          </div>

          {err ? (
            <div className="sv-error">
              <div className="sv-errorTitle">Sign in failed</div>
              <div className="sv-errorText">{err}</div>
            </div>
          ) : null}

          <form onSubmit={onSubmit} className="sv-form">
            <div className="sv-field">
              <label className="sv-label">Email</label>
              <div className="sv-inputWrap">
                <input
                  className="sv-input"
                  name="email"
                  value={form.email}
                  onChange={onChange}
                  type="email"
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>

            <div className="sv-field">
              <label className="sv-label">Password</label>
              <div className="sv-inputWrap">
                <input
                  className="sv-input sv-inputPw"
                  name="password"
                  value={form.password}
                  onChange={onChange}
                  type={showPw ? "text" : "password"}
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  className="sv-eyeBtn"
                  onClick={() => setShowPw((s) => !s)}
                  aria-label="Toggle password"
                  title={showPw ? "Hide password" : "Show password"}
                >
                  {showPw ? "🙈" : "👁️"}
                </button>
              </div>
            </div>

            <div className="sv-metaRow">
              <label className="sv-checkRow">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                <span>Remember me</span>
              </label>

              <button
                type="button"
                className="sv-linkBtn"
                onClick={() => alert("Add forgot password flow later")}
              >
                Forgot password?
              </button>
            </div>

            <button className="sv-primary" type="submit" disabled={loading}>
              {loading ? "Signing in..." : "Sign In"}
            </button>

            <div className="sv-divider">
              <span />
              <p>or</p>
              <span />
            </div>

            <button
              type="button"
              className="sv-secondary"
              onClick={() => nav("/signup")}
            >
              Create an account
            </button>

            <p className="sv-terms">
              By continuing, you agree to Studiovate’s <b>Terms</b> & <b>Privacy</b>
            </p>

            <div className="sv-bottomLink">
              <Link to="/signup">Don’t have an account? Sign up →</Link>
            </div>
          </form>
        </div>

        {/* Right */}
        <div className="sv-side">
          <div className="sv-sideTitle">Your personal productivity studio</div>
          <div className="sv-sideDesc">
            Track daily tasks, maintain streaks, and level up with XP — designed for students and teams.
          </div>

          <div className="sv-pills">
            <span className="sv-pill">⚡ Fast</span>
            <span className="sv-pill">🔒 Secure</span>
            <span className="sv-pill">📈 Motivating</span>
          </div>

          <div className="sv-miniGrid">
            <div className="sv-miniBox">
              <div className="sv-miniK">Streaks</div>
              <div className="sv-miniV">Stay consistent</div>
            </div>
            <div className="sv-miniBox">
              <div className="sv-miniK">Rewards</div>
              <div className="sv-miniV">Earn XP daily</div>
            </div>
            <div className="sv-miniBox">
              <div className="sv-miniK">Teams</div>
              <div className="sv-miniV">Shared goals</div>
            </div>
            <div className="sv-miniBox">
              <div className="sv-miniK">Progress</div>
              <div className="sv-miniV">See charts</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const css = `
  .sv-auth{
    min-height:100vh;
    position:relative;
    overflow:hidden;
    background:#0b1220;
    font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, "Noto Sans";
  }

  .sv-bg{
    position:absolute; inset:0;
    background-size:cover; background-position:center;
    transform:scale(1.06);
    filter:blur(14px);
    opacity:.28;
  }

  .sv-overlay{
    position:absolute; inset:0;
    background:
      radial-gradient(1200px 800px at 20% 10%, rgba(49,196,141,0.24), transparent 60%),
      radial-gradient(1000px 700px at 90% 20%, rgba(96,165,250,0.22), transparent 55%),
      linear-gradient(180deg, rgba(3,7,18,0.55), rgba(3,7,18,0.92));
  }

  /* ✅ FIX: responsive grid that NEVER overlaps */
  .sv-shell{
    position:relative;
    min-height:100vh;
    width: min(1200px, 100%);
    margin: 0 auto;
    padding: 24px;

    display:grid;
    grid-template-columns: repeat(auto-fit, minmax(360px, 1fr));
    gap: 22px;

    align-items: start;        /* ✅ prevents vertical collision */
    justify-items: center;     /* ✅ centers cards */
    box-sizing: border-box;
  }

  /* ✅ both cards always fit */
  .sv-card, .sv-side{
    width: 100%;
    max-width: 520px;
    box-sizing: border-box;
    border-radius:22px;
    border:1px solid rgba(255,255,255,.14);
    background: rgba(255,255,255,.08);
    backdrop-filter: blur(14px);
    box-shadow: 0 22px 70px rgba(0,0,0,.45);
  }

  .sv-card{ padding:18px; }
  .sv-side{ padding:18px; }

  /* ✅ mobile spacing */
  @media (max-width: 420px){
    .sv-shell{ padding: 16px; }
  }

  .sv-brandRow{ display:flex; align-items:center; gap:12px; margin-bottom:14px; }
  .sv-logo{
    width:44px; height:44px; border-radius:14px;
    display:grid; place-items:center;
    color:white; font-weight:1000; font-size:18px;
    background: linear-gradient(135deg, #31c48d, #60a5fa);
    box-shadow: 0 12px 30px rgba(49,196,141,.25);
    flex:0 0 auto;
  }
  .sv-brand{ color:white; font-size:22px; font-weight:1000; line-height:1.1; }
  .sv-subtitle{ margin-top:4px; color:rgba(255,255,255,.78); font-weight:700; font-size:12px; }

  .sv-error{
    margin-bottom:12px;
    padding:12px;
    border-radius:16px;
    border:1px solid rgba(239,68,68,.30);
    background:rgba(239,68,68,.12);
    color:#fecaca;
  }
  .sv-errorTitle{ font-weight:1000; }
  .sv-errorText{ margin-top:4px; font-weight:800; }

  .sv-form{ display:grid; gap:12px; }

  .sv-field{ display:grid; gap:7px; }
  .sv-label{ color:rgba(255,255,255,.80); font-weight:900; font-size:12px; }

  .sv-inputWrap{
    position:relative;
    width:100%;
    border-radius:14px;
    border:1px solid rgba(255,255,255,.14);
    background:rgba(0,0,0,.18);
    overflow:hidden;
    box-sizing:border-box;
  }

  .sv-input{
    width:100%;
    box-sizing:border-box;
    padding:12px 12px;
    border:none; outline:none;
    background:transparent;
    color:white;
    font-weight:800;
    font-size:14px;
  }

  .sv-inputPw{ padding-right:54px; }

  .sv-eyeBtn{
    position:absolute;
    right:8px; top:50%;
    transform:translateY(-50%);
    border:1px solid rgba(255,255,255,.14);
    background:rgba(255,255,255,.06);
    color:white;
    border-radius:12px;
    padding:6px 8px;
    cursor:pointer;
    font-weight:900;
  }

  .sv-metaRow{
    display:flex;
    justify-content:space-between;
    align-items:center;
    gap:12px;
    margin-top:2px;
    flex-wrap: wrap; /* ✅ avoids overlap inside row */
  }

  .sv-checkRow{
    display:flex;
    align-items:center;
    gap:8px;
    cursor:pointer;
    color:rgba(255,255,255,.78);
    font-weight:800;
    font-size:12px;
  }

  .sv-linkBtn{
    border:none;
    background:transparent;
    color:#93c5fd;
    font-weight:900;
    cursor:pointer;
    padding: 0;
  }

  .sv-primary{
    margin-top:4px;
    padding:12px 14px;
    border-radius:14px;
    border:none;
    cursor:pointer;
    color:white;
    font-weight:1000;
    background: linear-gradient(135deg, #31c48d, #60a5fa);
    box-shadow: 0 14px 32px rgba(49,196,141,.22);
  }
  .sv-primary:disabled{
    cursor:not-allowed;
    opacity:.75;
    box-shadow:none;
  }

  .sv-divider{
    display:grid;
    grid-template-columns: 1fr auto 1fr;
    align-items:center;
    gap:10px;
    margin-top:2px;
  }
  .sv-divider span{ height:1px; background:rgba(255,255,255,.14); }
  .sv-divider p{ margin:0; color:rgba(255,255,255,.70); font-weight:900; font-size:12px; }

  .sv-secondary{
    padding:12px 14px;
    border-radius:14px;
    border:1px solid rgba(255,255,255,.16);
    background:rgba(255,255,255,.08);
    color:white;
    font-weight:1000;
    cursor:pointer;
  }

  .sv-terms{
    margin:6px 0 0;
    text-align:center;
    color:rgba(255,255,255,.75);
    font-weight:800;
    font-size:12px;
  }
  .sv-terms b{ color:white; }

  .sv-bottomLink{ text-align:center; margin-top:6px; }
  .sv-bottomLink a{
    color:rgba(255,255,255,.90);
    font-weight:900;
    text-decoration:none;
  }
  .sv-bottomLink a:hover{ text-decoration:underline; }

  .sv-sideTitle{ color:white; font-weight:1000; font-size:18px; }
  .sv-sideDesc{ margin-top:10px; color:rgba(255,255,255,.76); font-weight:700; line-height:1.5; }

  .sv-pills{ margin-top:12px; display:flex; gap:8px; flex-wrap:wrap; }
  .sv-pill{
    padding:6px 10px;
    border-radius:999px;
    border:1px solid rgba(255,255,255,.14);
    background:rgba(0,0,0,.18);
    color:rgba(255,255,255,.85);
    font-weight:900;
    font-size:12px;
  }

  .sv-miniGrid{
    margin-top:14px;
    display:grid;
    grid-template-columns: 1fr 1fr;
    gap:10px;
  }
  @media (max-width: 420px){
    .sv-miniGrid{ grid-template-columns: 1fr; }
  }

  .sv-miniBox{
    padding:12px;
    border-radius:16px;
    border:1px solid rgba(255,255,255,.14);
    background:rgba(0,0,0,.16);
  }
  .sv-miniK{
    color:rgba(255,255,255,.75);
    font-weight:900;
    font-size:12px;
  }
  .sv-miniV{
    margin-top:6px;
    color:white;
    font-weight:1000;
    font-size:13px;
  }
`;
