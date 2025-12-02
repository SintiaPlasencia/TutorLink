/**
 * File: src/routes/tutorPosts.js
 * Team: CSC648-FA25-03-TEAM01
 * Purpose: API endpoint for listing tutor_post records with optional search
 *          by course code or tutor full name.
 * Notes:
 *  - Only returns posts where is_live = true so students see approved tutors.
 *  - Used by the main search/landing page of the tutoring app.
 */

import { Router } from "express";
import db from "../db/knex.js";

const router = Router();

// GET /api/tutor-posts?course=CSC%20648&name=elena
router.get("/", async (req, res) => {
  const course = (req.query.course || "").trim();
  const name = (req.query.name || "").trim();

  try {
    const rows = await db("tutor_post as p")
      .join("user_account as u", "u.user_id", "p.tutor_id")
      .join("course as c", "c.course_code", "p.course_code")
      // Only show approved / live tutor posts in public search
      .where("p.is_live", true)
      .modify((qb) => {
        if (course) {
          qb.where("p.course_code", "like", `%${course}%`);
        }
        if (name) {
          // Match on full name so search feels natural to students
          qb.whereRaw(`CONCAT(u.name_first, ' ', u.name_last) LIKE ?`, [
            `%${name}%`,
          ]);
        }
      })
      .select(
        "p.post_id",
        "p.course_code",
        "c.course_name",
        "c.department",
        "u.user_id as tutor_id",
        "u.name_first",
        "u.name_last",
        "p.bio_intro",
        "p.availability_text",
        "p.hourly_rate",
        "p.updated_at"
      )
      .orderBy([
        { column: "p.course_code" },
        { column: "p.updated_at", order: "desc" },
      ]);

    return res.json(rows);
  } catch (e) {
    // Return structured error so frontend can debug & show a friendly message
    return res.status(500).json({
      error: "Failed to load tutor posts",
      message: e.message,
    });
  }
});

export default router;
