import { db, schema } from "../db";

export async function saveToken(discordId: string, token: any) {
  await db.insert(schema.cmAccounts).values({
    discordId,
    accessToken: String(token.access_token),
    refreshToken: token.refresh_token ? String(token.refresh_token) : null
  }).onConflictDoUpdate({
    target: schema.cmAccounts.discordId,
    set: { accessToken: String(token.access_token) }
  });
}
