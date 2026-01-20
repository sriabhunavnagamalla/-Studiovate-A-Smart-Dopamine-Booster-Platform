import React from "react";
import Confetti from "react-confetti";

export default function RewardModal({ reward, onClose }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.35)", display: "grid", placeItems: "center" }}>
      <Confetti numberOfPieces={250} recycle={false} />
      <div style={{ width: 460, background: "#fff", borderRadius: 14, padding: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <h3 style={{ margin: 0 }}>Reward Moment 🎉</h3>
          <button onClick={onClose}>X</button>
        </div>

        <p style={{ fontWeight: 800 }}>{reward.affirmation}</p>

        <div style={{ display: "grid", gap: 8 }}>
          <div>XP Gained: <b>{reward.xpGained}</b></div>
          <div>Total XP: <b>{reward.newXP}</b></div>
          <div>Streak: <b>{reward.streak}</b> days</div>
          <div>Level: <b>{reward.level}</b> {reward.levelUp ? " (Level Up!)" : ""}</div>

          {reward.badgeUnlocked && (
            <div style={{ padding: 10, borderRadius: 10, background: "#f0fdf4" }}>
              🏅 Badge Unlocked: <b>{reward.badgeUnlocked.name}</b>
            </div>
          )}
        </div>

        <button onClick={onClose} style={{ width: "100%", marginTop: 12, padding: "10px 12px", borderRadius: 10, border: "none", background: "#111827", color: "white", fontWeight: 800 }}>
          Continue
        </button>
      </div>
    </div>
  );
}
