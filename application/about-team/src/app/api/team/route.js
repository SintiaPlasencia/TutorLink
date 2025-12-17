import { NextResponse } from "next/server";
import { getTeamMembers } from "@/services/teamService";

export async function GET() {
  try {
    const teamMembers = await getTeamMembers();
    return NextResponse.json({
      success: true,
      data: teamMembers,
      count: teamMembers.length,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch team members",
        message: error.message,
      },
      { status: 500 }
    );
  }
}
