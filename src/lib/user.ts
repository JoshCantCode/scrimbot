import { eq } from "drizzle-orm";
import { db, schema } from "../db";

export async function getUser(id: string) {
  const [user] = await db.select().from(schema.users).where(eq(schema.users.id, id));
  return user;
}

export async function getUserViaDiscord(discordId: string) {
  const [user] = await db.select().from(schema.users).where(eq(schema.users.discordId, discordId));
  return user;
}

export async function ensureUser(discordId: string) {
  const user = await getUserViaDiscord(discordId);
  if (user) return user;

  const [createdUser] = await db.insert(schema.users).values({ discordId }).returning();
  return createdUser;
}

export async function saveChallengermodeId(discordId: string, challengermodeId: string) {
  const [user] = await db
    .update(schema.users)
    .set({ challengermodeId })
    .where(eq(schema.users.discordId, discordId))
    .returning();
  return user;
}
