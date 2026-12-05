import { eq } from "drizzle-orm"
import { db, schema } from "../db"

export async function getTeam(id: string) {
  const [team] = await db.select().from(schema.teams).where(eq(schema.teams.id, id))
  return team
}

export async function createNewTeam(id: string, name: string) {
  return await db.insert(schema.teams).values({
    ownerId: id,
    name,
  }).returning();
}

export async function joinTeam(teamId: string, userId: string) {
  const team = await getTeam(teamId);

  return await db.update(schema.users).set({teamId}).where(eq(schema.users.discordId, userId))

}
