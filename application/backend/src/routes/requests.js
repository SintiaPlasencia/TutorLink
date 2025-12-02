/**
 * File: src/routes/requests.js
 * Team: CSC648-FA25-03-TEAM01
 * Purpose: API endpoints for creating tutoring requests between students and tutors.
 * Notes: Each request links a requester, a tutor, and the originating tutor_post.
 */

import { Router } from "express";
import db from "../db/knex.js";

const router = Router();

// POST /api/requests
router.post("/", async (req, res) => {
  const {
    requester_user_id,
    tutor_id,
    post_id,
    course_code,
    student_contact,
    message,
  } = req.body || {};

  if (
    !requester_user_id ||
    !tutor_id ||
    !post_id ||
    !course_code ||
    !student_contact
  ) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    const [id] = await db("tutoring_request").insert({
      requester_user_id,
      tutor_id,
      post_id,
      course_code,
      student_contact,
      message,
    });
    res.status(201).json({ request_id: id });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

export default router;

