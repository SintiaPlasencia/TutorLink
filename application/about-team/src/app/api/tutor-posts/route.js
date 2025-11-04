import db from "../../../lib/db.js";

// GET /api/tutor-posts?course=CSC%20648&name=elena
export async function GET(request) {
  const searchParams = request.nextUrl.searchParams;
  const course = (searchParams.get("course") || "").trim();
  const name = (searchParams.get("name") || "").trim();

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

    return Response.json(rows);
  } catch (e) {
    return Response.json({ error: e.message }, { status: 500 });
  }
}
