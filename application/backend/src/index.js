/**
 * File: src/index.js
 * Team: CSC648-FA25-03-TEAM01
 * Purpose: Express server entry point for TutorLink backend.
 * Notes: Configures middleware, CORS, health checks, and mounts API routes.
 */

import "dotenv/config";
import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import db from "./db/knex.js";

dotenv.config();

import courses from "./routes/courses.js";
import tutorPosts from "./routes/tutorPosts.js";
import requests from "./routes/requests.js";
import tutorApplications from "./routes/tutorApplications.js";
import vpSearch from "./routes/vpSearch.js";

const app = express();
const port = process.env.PORT || 3001;

// CORS - allow frontend to call backend
app.use(
  cors({
    origin: [
      "http://localhost:3000", // Frontend dev server
      process.env.FRONTEND_URL, // Production frontend URL
    ].filter(Boolean),
    credentials: true,
  })
);

app.use(express.json());

// Health check
app.get("/api/health", async (req, res) => {
  try {
    await db.raw("SELECT 1");
    res.json({ status: "ok", db: "connected" });
  } catch (e) {
    res.status(500).json({ status: "error", message: e.message });
  }
});

app.get("/", (req, res) => {
  res.json({ message: "TutorLink Backend API", version: "1.0.0" });
});

// API Routes
app.use("/api/courses", courses);
app.use("/api/tutor-posts", tutorPosts);
app.use("/api/requests", requests);
app.use("/api/tutor-applications", tutorApplications);
app.use("/api/vp-search", vpSearch);

app.listen(port, () =>
  console.log(`✅ Backend API listening on http://localhost:${port}`)
);
