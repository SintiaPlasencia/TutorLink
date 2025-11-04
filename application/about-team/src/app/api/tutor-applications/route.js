import db from "../../../lib/db.js";

// POST /api/tutor-applications
export async function POST(request) {
  try {
    const body = await request.json();
    const { applicant_user_id, courses_applied, gpa, experience_text } =
      body || {};

    if (!applicant_user_id) {
      return Response.json(
        { error: "applicant_user_id required" },
        { status: 400 }
      );
    }

    const [id] = await db("tutor_application").insert({
      applicant_user_id,
      courses_applied,
      gpa,
      experience_text,
      status: "pending",
    });

    return Response.json({ application_id: id }, { status: 201 });
  } catch (e) {
    return Response.json({ error: e.message }, { status: 500 });
  }
}
