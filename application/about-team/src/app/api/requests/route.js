import db from "../../../lib/db.js";

// POST /api/requests
export async function POST(request) {
  try {
    const body = await request.json();
    const {
      requester_user_id,
      tutor_id,
      post_id,
      course_code,
      student_contact,
      message,
    } = body || {};

    if (
      !requester_user_id ||
      !tutor_id ||
      !post_id ||
      !course_code ||
      !student_contact
    ) {
      return Response.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const [id] = await db("tutoring_request").insert({
      requester_user_id,
      tutor_id,
      post_id,
      course_code,
      student_contact,
      message,
    });

    return Response.json({ request_id: id }, { status: 201 });
  } catch (e) {
    return Response.json({ error: e.message }, { status: 500 });
  }
}
