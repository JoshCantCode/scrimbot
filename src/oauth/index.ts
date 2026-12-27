import { createHash, randomBytes } from 'node:crypto';
import { db, schema } from '../db';
import { eq } from 'drizzle-orm';
import { getAccessToken } from '../lib/accounts';
import { CMUser } from '../types/user';

const AUTHORIZE_URL = 'https://www.challengermode.com/oauth/authorize';
const TOKEN_URL = 'https://www.challengermode.com/oauth/token';
const REFRESH_URL = "https://publicapi.challengermode.com/mk1/v1/auth/access_keys"

export const createVerifier = () => randomBytes(32).toString('base64url');

const createChallenge = (verifier: string) =>
  createHash('sha256').update(verifier).digest('base64url');

export function url(verifier: string) {
  const params = new URLSearchParams({
    client_id: process.env.APP_ID!,
    redirect_uri: process.env.APP_REDIRECT_URI!,
    scope: 'offline_access',
    response_type: 'code',
    code_challenge: createChallenge(verifier),
    code_challenge_method: 'S256'
  });
  return `${AUTHORIZE_URL}?${params}`;
}

export async function getBotToken() {
  const refreshKey = process.env.APP_REFRESH_KEY;

  const res = await fetch(REFRESH_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({refreshKey})
  });

  if (!res.ok) {
    console.log(res);
    throw new Error("Unable to refresh BOT token")
  };
  const data = await res.json();
  return data.value;
}

export async function refreshAuthToken(refreshToken: string) {
  const res = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'refresh_token',
      client_id: process.env.APP_ID!,
      client_secret: process.env.APP_SECRET!,
      refresh_token: refreshToken
    })
  });
  if (!res.ok) throw new Error(`Refresh failed: ${res.status}`);
  return res.json();
}

export async function fetchAuthToken(verifier: string, authCode: string) {
  const redirectUri = process.env.APP_REDIRECT_URI!;
  const res = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      grant_type: 'authorization_code',
      code_verifier: verifier,
      code: authCode,
      client_secret: process.env.APP_SECRET!,
      client_id: process.env.APP_ID!,
      redirect_uri: redirectUri
    })
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`Token exchange failed: ${res.status} ${text}`);
  return JSON.parse(text);
}

export async function getUserInfo(discordId: string) {
  let token: string;
  try {
    token = await getAccessToken(discordId);
  } catch (e) {
    if (e instanceof Error && (e.message === 'NOT_LINKED' || e.message === 'RELINK')) {
      return null;
    }
    throw e;
  }

  const res = await fetch(process.env.API_URL! + '/v1/me/', {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) return null;

  const cmData = await res.json();

  if (!cmData) return null;

  const [user] = await db.select().from(schema.users).where(eq(schema.users.discordId, discordId));
  if (!user) return null;

  return { user, cm: cmData as CMUser };
}
