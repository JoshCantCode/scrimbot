import { eq } from "drizzle-orm";
import { db, schema } from "../db";
import { refreshAuthToken } from "../oauth";

interface TokenResponse {
  access_token: string;
  refresh_token?: string;
  expires_in?: number | string;
}

export async function saveToken(discordId: string, token: TokenResponse) {
  const expiresAt = token.expires_in
    ? new Date(Date.now() + Number(token.expires_in) * 1000)
    : null;

  const values = {
    accessToken: String(token.access_token),
    // only insert the refresh token if the response included a new one
    ...(token.refresh_token ? { refreshToken: String(token.refresh_token) } : {}),
    expiresAt,
  };

  await db
    .insert(schema.cmAccounts)
    .values({ discordId, ...values })
    .onConflictDoUpdate({ target: schema.cmAccounts.discordId, set: values });
}

const inflight = new Map<string, Promise<string>>();

export function getAccessToken(discordId: string) {
  let p = inflight.get(discordId);
  if (!p) {
    p = load(discordId).finally(() => inflight.delete(discordId));
    inflight.set(discordId, p);
  }
  return p;
}

async function load(discordId: string) {
  const [acc] = await db
    .select()
    .from(schema.cmAccounts)
    .where(eq(schema.cmAccounts.discordId, discordId));

  if (!acc) throw new Error("NOT_LINKED");

  const stillValid = acc.expiresAt && acc.expiresAt.getTime() - Date.now() > 60_000;
  if (stillValid) return acc.accessToken;

  if (!acc.refreshToken) throw new Error("RELINK");

  try {
    const token = await refreshAuthToken(acc.refreshToken);
    await saveToken(discordId, token);
    return String(token.access_token);
  } catch (e) {
    console.error("refresh failed:", e);
    throw new Error("RELINK"); // refresh token expired or revoked
  }
}
