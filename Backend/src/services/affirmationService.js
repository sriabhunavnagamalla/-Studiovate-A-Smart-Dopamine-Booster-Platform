export function generateAffirmation({ priority, streak, levelUp, badgeUnlocked }) {
  const base = [
    "Nice work — momentum is building!",
    "You did it. Small wins = big growth.",
    "Proud of you — keep going!",
    "Progress looks good today 🔥"
  ];

  const high = [
    "High-priority win! That’s discipline.",
    "You handled the hardest one — respect.",
    "Big task energy. Keep it up!"
  ];

  const streakLines = [
    `Streak: ${streak} days — consistency is your superpower.`,
    `You’re on a ${streak}-day streak. Don’t stop now.`
  ];

  const levelLines = [
    "LEVEL UP! Your effort is paying off.",
    "New level unlocked — you’re growing fast."
  ];

  const badgeLines = [
    `Badge unlocked: ${badgeUnlocked.name} 🏅`,
    `Achievement unlocked: ${badgeUnlocked.name}!`
  ];

  let msg = (priority === "high" ? pick(high) : pick(base));
  if (streak >= 3) msg += " " + pick(streakLines);
  if (levelUp) msg += " " + pick(levelLines);
  if (badgeUnlocked) msg += " " + pick(badgeLines);
  return msg;
}

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
