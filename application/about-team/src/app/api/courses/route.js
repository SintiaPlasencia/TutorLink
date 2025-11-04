import db from "../../../lib/db.js";

// GET /api/courses?query=CSC
export async function GET(request) {
  const searchParams = request.nextUrl.searchParams;
  const q = (searchParams.get("query") || "").trim();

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
    return Response.json(rows);
  } catch (e) {
    return Response.json({ error: e.message }, { status: 500 });
  }
}
