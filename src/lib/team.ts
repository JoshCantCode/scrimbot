import { eq } from "drizzle-orm"
import { db, schema } from "../db"

export async function getTeam(id: string) {
  const [team] = await db.select().from(schema.teams).where(eq(schema.teams.id, id))
  return team
}
