import {
  Command, Declare, Options, createStringOption, MessageFlags,
  type CommandContext,
} from "seyfert";
import { fetchAuthToken, getUserInfo } from "../oauth";
import { saveToken } from "../lib/accounts";
import { ensureUser } from "../lib/user";

const options = {
  code: createStringOption({
    description: "The code, or the full URL, from the page after authorizing",
    required: true,
  }),
};

// this accepts either the whole url or just the code
// stupid-proof
function extractCode(input: string) {
  const trimmed = input.trim();
  try {
    return new URL(trimmed).searchParams.get("code") ?? trimmed;
  } catch {
    return trimmed;
  }
}

const TEN_MINUTES = 10 * 60 * 1000;

@Declare({ name: "link-finish", description: "Finish linking your Challengermode account" })
@Options(options)
export default class LinkFinishCommand extends Command {
  async run(ctx: CommandContext<typeof options>) {
    const pending = ctx.client.cache.user_tokens.get(ctx.author.id);

    if (!pending || Date.now() - pending.createdAt > TEN_MINUTES) {
      return ctx.write({
        content: "No active link attempt. Run `/link` first.",
        flags: MessageFlags.Ephemeral,
      });
    }

    await ctx.deferReply(true);

    try {
      const token = await fetchAuthToken(pending.verifier, extractCode(ctx.options.code));

      await saveToken(ctx.author.id, token);
      await ensureUser(ctx.author.id);
      try {
        await getUserInfo(ctx.author.id);
      } catch (error) {
        console.error("Could not save Challengermode ID while linking:", error);
      }

      await ctx.client.cache.user_tokens.remove(ctx.author.id);
      return ctx.editOrReply({ content: "Linked!" });
    } catch {
      return ctx.editOrReply({
        content: "That code did not work. It may have expired or already been used. Run `/link` again.",
      });
    }
  }
}
