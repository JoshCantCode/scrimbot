const REFRESH_URL = "https://publicapi.challengermode.com/mk1/v1/auth/access_keys";

export async function getBotToken() {
  const res = await fetch(REFRESH_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ refreshKey: process.env.APP_REFRESH_KEY }),
  });

  if (!res.ok) {
    throw new Error("Unable to refresh BOT token");
  }

  const data = await res.json();
  return data.value as string;
}
