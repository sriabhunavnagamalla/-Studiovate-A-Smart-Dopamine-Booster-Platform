export function calculateXP(task) {
  let xp = 10; // base
  if (task.priority === "medium") xp += 10;
  if (task.priority === "high") xp += 20;

  // due soon bonus
  if (task.dueDate) {
    const hoursLeft = (new Date(task.dueDate).getTime() - Date.now()) / (1000 * 60 * 60);
    if (hoursLeft <= 24 && hoursLeft >= 0) xp += 10;
    if (hoursLeft < 0) xp += 5; // overdue but still completed
  }

  return xp;
}

export function levelFromXP(xpTotal) {
  // simple curve: level 1 at 0, level 2 at 100, level 3 at 250, ...
  // threshold formula: 50 * level * (level-1)
  let level = 1;
  while (xpTotal >= 50 * level * (level + 1)) level += 1;
  return level;
}
