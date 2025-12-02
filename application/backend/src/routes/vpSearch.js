/**
 * File: src/routes/vpSearch.js
 * Team: CSC648-FA25-03-TEAM01
 * Purpose: VP search endpoints for tutor_posts with category and text filters.
 * Notes: Used by the Vertical Prototype search UI to demo realistic tutor search.
 */

import express from "express";
import db from "../db/knex.js";

const router = express.Router();

/**
 * GET /api/vp-search
 * Query params:
 *   - category: department filter (e.g., "CSC", "MATH", "BIOL") or "all"
 *   - query: free text search string
 *
 * Returns: Array of tutor posts with joined course and user data
 */
router.get("/", async (req, res) => {
  try {
    const { category, query } = req.query;

    // Start building the query
    let dbQuery = db("tutor_post")
      .join("course", "tutor_post.course_code", "course.course_code")
      .join("user_account", "tutor_post.tutor_id", "user_account.user_id")
      .select(
        "tutor_post.*",
        "course.course_name",
        "course.department",
        "user_account.name_first",
        "user_account.name_last"
      );

    // Apply category filter (department) if provided and not "all"
    if (category && category !== "all") {
      dbQuery = dbQuery.where("course.department", category);
    }

    // Apply text search if provided
    // Search across: course_code + course_name + bio_intro
    if (query && query.trim()) {
      const searchTerm = `%${query.trim()}%`;
      dbQuery = dbQuery.where(function () {
        this.where("tutor_post.course_code", "like", searchTerm)
          .orWhere("course.course_name", "like", searchTerm)
          .orWhere("tutor_post.bio_intro", "like", searchTerm);
      });
    }

    // Execute query
    const results = await dbQuery;

    res.json({
      success: true,
      count: results.length,
      data: results,
    });
  } catch (error) {
    console.error("VP Search error:", error);
    res.status(500).json({
      success: false,
      message: "Error searching tutor posts",
      error: error.message,
    });
  }
});

export default router;
