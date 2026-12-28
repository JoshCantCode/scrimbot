import { createMiddleware } from "seyfert";
import { getUserViaDiscord } from "../lib/user";

export const registryMiddleware = createMiddleware<void>(async (middle) => {
  const user = await getUserViaDiscord(middle.context.author.id);
  if (!user) {
    await middle.context.followup({ content: "You are not linked! Use `/link` to get linked." });
    middle.stop();
  } else {
    middle.next();
  }

});
