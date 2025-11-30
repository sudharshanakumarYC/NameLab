console.log("SERVER STARTING…");

import dotenv from "dotenv";
dotenv.config();

// Debug: print API key to check if .env is loading
console.log("DEBUG — Loaded API Key:", process.env.OPENAI_API_KEY);

import express from "express";
import cors from "cors";
import rateLimit from "express-rate-limit";
import { generateNames } from "./services/aiService.js";

const app = express();

// Basic middleware
app.use(express.json());
app.use(cors());

// Rate limiting for safety
app.use(
  rateLimit({
    windowMs: 10 * 1000,
    max: 20,
  })
);

// Test route
app.get("/", (req, res) => {
  res.send("NameLab Backend Running ✔");
});

// Main AI route
app.post("/api/generate", async (req, res) => {
  try {
    const { idea, style, tone, count } = req.body;

    if (!idea || idea.length < 2) {
      return res.status(400).json({
        error: "Invalid input — idea is missing",
      });
    }

    const results = await generateNames(idea, style, tone, count);
    res.json({ ok: true, data: results });
  } catch (err) {
    console.error("SERVER ERROR:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT} ✔`);
});
