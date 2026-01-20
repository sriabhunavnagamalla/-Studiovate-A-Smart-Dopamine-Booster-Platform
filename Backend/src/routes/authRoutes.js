import express from "express";
import User from "../models/User.js";

const router = express.Router();

// Sign Up
router.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;

  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ error: "Email already exists" });

  const user = await User.create({ name, email, password });
  res.json({ user });
});

// Sign In
router.post("/signin", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email, password });
  if (!user) return res.status(401).json({ error: "Invalid email or password" });

  res.json({ user });
});

export default router;
