/**
 * File: src/routes/tutorPosts.js
 * Team: CSC648-FA25-03-TEAM01
 * Purpose: API endpoints for listing tutor_posts with optional search by course or tutor name.
 * Notes: Used on the main search/landing page of the tutoring app.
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
      .modify((qb) => {
        if (course) qb.where("p.course_code", "like", `%${course}%`);
        if (name)
          qb.whereRaw(`CONCAT(u.name_first,' ',u.name_last) LIKE ?`, [
            `%${name}%`,
          ]);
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
        "p.updated_at"
      )
      .orderBy([
        { column: "p.course_code" },
        { column: "p.updated_at", order: "desc" },
      ]);

    res.json(rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

export default router;

