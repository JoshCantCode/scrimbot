import { createMiddleware } from "seyfert";
import { db, schema } from "../db";
import { eq } from "drizzle-orm";

export const registryMiddleware = createMiddleware<void>(async (middle) => {
  const user = middle.context.author.id

  const [data] = await db.select().from(schema.users).where(eq(schema.users.discordId, user));
  if (!data) {
    await middle.context.followup({content: "You are not linked! Use `/link` to get linked."})
    middle.stop();
  } else {
    middle.next();
  }


});
