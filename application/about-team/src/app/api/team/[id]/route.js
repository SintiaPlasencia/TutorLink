import { NextResponse } from "next/server";
import { getTeamMemberById } from "@/services/teamService";

/**
 * GET /api/team/:id
 * Returns a single team member by ID
 */
export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const memberId = parseInt(id, 10);

    if (isNaN(memberId)) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid ID format",
        },
        { status: 400 }
      );
    }

    const member = await getTeamMemberById(memberId);

    if (!member) {
      return NextResponse.json(
        {
          success: false,
          error: "Team member not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: member,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch team member",
        message: error.message,
      },
      { status: 500 }
    );
  }
}
