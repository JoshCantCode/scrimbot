import { eq } from "drizzle-orm";
import { db, schema } from "../db";
import type { Team } from "../types";

export async function getTeam(id: string): Promise<Team> {
  const team = await db.query.teams.findFirst({
    where: eq(schema.teams.id, id),
  });

  if (!team) {
    throw new Error("TEAM_NOT_FOUND");
  }
  return team;
}

export async function getAllTeams() {
  const team = await db.select().from(schema.teams);

  if (!team) {
    throw new Error("TEAM_NOT_FOUND");
  }
  return team;
}

export async function getTeamWithMembers(id: string) {
  const team = await db.query.teams.findFirst({
    where: eq(schema.teams.id, id),
    with: {
      members: true,
    },
  });

  if (!team) {
    throw new Error("TEAM_NOT_FOUND");
  }
  return team;
}

export async function createNewTeam(discordId: string, name: string) {
  return db.transaction(async (tx) => {
    const [user] = await tx
      .select()
      .from(schema.users)
      .where(eq(schema.users.discordId, discordId));
    if (!user) throw new Error("USER_NOT_FOUND");
    if (user.teamId || user.ownedTeamId) throw new Error("ALREADY_ON_A_TEAM");

    const [team] = await tx
      .insert(schema.teams)
      .values({ name, ownerId: user.id })
      .returning();

    await tx
      .update(schema.users)
      .set({ teamId: team.id, ownedTeamId: team.id })
      .where(eq(schema.users.id, user.id));

    return team;
  });
}

export async function joinTeam(teamId: string, userId: string) {
  return await db.update(schema.users).set({ teamId }).where(eq(schema.users.discordId, userId));

}
