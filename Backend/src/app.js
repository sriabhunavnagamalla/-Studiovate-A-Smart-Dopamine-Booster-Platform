import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

import { connectDB } from "./db.js";
import routes from "./routes/index.js";
import { startReminderJob } from "./jobs/reminderJob.js";

const app = express();
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

// Demo user middleware (NO AUTH)
app.use((req, _res, next) => {
  req.demoUserId = process.env.DEMO_USER_ID || "demo-user";
  next();
});

app.use("/api", routes);

const PORT = process.env.PORT || 5000;

async function start() {
  await connectDB(process.env.MONGO_URI);
  app.listen(PORT, () => console.log(`✅ Backend running on http://localhost:${PORT}`));
  startReminderJob(process.env.DEMO_USER_ID || "demo-user");
}
import authRoutes from "./routes/authRoutes.js";
app.use("/api/auth", authRoutes);

start();
