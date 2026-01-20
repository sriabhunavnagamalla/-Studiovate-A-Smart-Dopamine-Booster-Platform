import dotenv from "dotenv";
dotenv.config();
import { connectDB } from "./db.js";
import Badge from "./models/Badge.js";

const badges = [
  { badgeId: "first-task", name: "First Win", ruleType: "FIRST_TASK", ruleValue: 1 },
  { badgeId: "streak-3", name: "3-Day Streak", ruleType: "STREAK_AT_LEAST", ruleValue: 3 },
  { badgeId: "tasks-10", name: "10 Tasks Done", ruleType: "TASKS_COMPLETED_AT_LEAST", ruleValue: 10 },
  { badgeId: "high-3", name: "High Priority Hero", ruleType: "HIGH_PRIORITY_COMPLETED_AT_LEAST", ruleValue: 3 }
];

async function main() {
  await connectDB(process.env.MONGO_URI);
  await Badge.deleteMany({});
  await Badge.insertMany(badges);
  console.log("✅ Seeded badges");
  process.exit(0);
}

main();
