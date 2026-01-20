import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../Api/client.js";

const bgUrl =
  "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=2000&q=80";

export default function SignUp() {
  const nav = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [err, setErr] = useState("");

  function onChange(e) {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setErr("");

    try {
      const res = await api.post("/auth/signup", form); // ✅ backend signup
      localStorage.setItem("studiovate_user", JSON.stringify(res.data.user));
      localStorage.setItem("studiovate_logged_in", "true");
      nav("/dashboard", { replace: true });
    } catch (e2) {
      setErr(e2?.response?.data?.error || "Signup failed");
    }
  }

  return (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center" }}>
      <div style={{ width: 420, background: "#fff", padding: 20, borderRadius: 12 }}>
        <h2>Sign Up</h2>

        {err ? <div style={{ background: "#fee2e2", padding: 10, borderRadius: 10 }}>{err}</div> : null}

        <form onSubmit={onSubmit} style={{ display: "grid", gap: 10 }}>
          <input name="name" value={form.name} onChange={onChange} placeholder="Name" required />
          <input name="email" value={form.email} onChange={onChange} placeholder="Email" required />
          <input name="password" value={form.password} onChange={onChange} placeholder="Password" type="password" required />
          <button type="submit">Create Account</button>
        </form>

        <p style={{ marginTop: 10 }}>
          Already have an account? <Link to="/signin">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
