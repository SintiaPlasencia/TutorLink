import { teamMembers } from "@/data/teamData";

export async function getTeamMembers() {
  // Simulate async operation (useful for future database integration)
  return Promise.resolve(teamMembers);
}

export async function getTeamMemberById(id) {
  const member = teamMembers.find((m) => m.id === id);
  return Promise.resolve(member || null);
}

export async function getTeamStats() {
  return Promise.resolve({
    totalMembers: teamMembers.length,
    roles: [...new Set(teamMembers.map((m) => m.title))],
  });
}
