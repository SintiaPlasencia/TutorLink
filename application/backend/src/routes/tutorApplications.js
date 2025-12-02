/**
 * File: src/routes/tutorApplications.js
 * Team: CSC648-FA25-03-TEAM01
 * Purpose: API endpoints for submitting tutor_applications.
 * Notes: Used when a student applies to become a tutor in the system.
 */

import { Router } from "express";
import db from "../db/knex.js";

const router = Router();

// POST /api/tutor-applications
router.post("/", async (req, res) => {
  const { applicant_user_id, courses_applied, gpa, experience_text } =
    req.body || {};

  if (!applicant_user_id) {
    return res.status(400).json({ error: "applicant_user_id required" });
  }

  try {
    const [id] = await db("tutor_application").insert({
      applicant_user_id,
      courses_applied,
      gpa,
      experience_text,
      status: "pending",
    });
    res.status(201).json({ application_id: id });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

export default router;

