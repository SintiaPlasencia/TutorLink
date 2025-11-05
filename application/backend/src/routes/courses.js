import { Router } from "express";
import db from "../db/knex.js";

const router = Router();

// GET /api/courses?query=CSC
router.get("/", async (req, res) => {
  const q = (req.query.query || "").trim();
  try {
    let query = db("course").select("*");
    if (q) {
      query = query.where((b) => {
        b.where("course_code", "like", `%${q}%`)
          .orWhere("department", "like", `%${q}%`)
          .orWhere("course_name", "like", `%${q}%`);
      });
    }
    const rows = await query.orderBy(["department", "course_number"]);
    res.json(rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

export default router;

