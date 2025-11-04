import db from "../../../lib/db.js";

// Health check with database connection test
export async function GET() {
  try {
    await db.raw("SELECT 1");
    return Response.json({
      status: "ok",
      db: "connected",
      timestamp: new Date().toISOString(),
    });
  } catch (e) {
    return Response.json(
      {
        status: "error",
        db: "disconnected",
        message: e.message,
      },
      { status: 500 }
    );
  }
}
