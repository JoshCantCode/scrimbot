import { createHash, randomBytes } from 'node:crypto';

const AUTHORIZE_URL = 'https://www.challengermode.com/oauth/authorize';
const TOKEN_URL = 'https://www.challengermode.com/oauth/token';

export const createVerifier = () => randomBytes(32).toString('base64url');

const createChallenge = (verifier: string) =>
  createHash('sha256').update(verifier).digest('base64url');

export function url(verifier: string) {
  const params = new URLSearchParams({
    client_id: process.env.APP_ID!,
    redirect_uri: process.env.APP_REDIRECT_URI!,
    response_type: 'code',
    code_challenge: createChallenge(verifier),
    code_challenge_method: 'S256'
  });
  return `${AUTHORIZE_URL}?${params}`;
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
  console.log('token endpoint:', res.status, text, { redirectUri });
  if (!res.ok) throw new Error(`Token exchange failed: ${res.status} ${text}`);
  return JSON.parse(text);
}
