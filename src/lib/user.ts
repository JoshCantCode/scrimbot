import { eq } from "drizzle-orm";
import { db, schema } from "../db";


export async function getUser(id: string) {
  const [user] = await db.select().from(schema.users).where(eq(schema.users.id, id))
  return user;
}

export async function getUserViaDiscord(discordId: string) {
  const [user] = await db.select().from(schema.users).where(eq(schema.users.discordId, discordId))
  return user;
}
