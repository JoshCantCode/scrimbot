import { CacheFrom, Command, type CommandContext, Declare, Embed, MessageFlags } from 'seyfert';
import { createVerifier, url } from '../oauth';

@Declare({
  name: 'link',
  description: 'Link your Challengermode account to Discord'
})
export default class LinkCommand extends Command {
  async run(context: CommandContext) {
    const verifier = createVerifier();

    await context.client.cache.user_tokens.set(
					CacheFrom.Gateway,
					context.author.id,
					{
						verifier,
						token: "null",
						createdAt: Date.now(),
					},
				);

    const embed = new Embed()
      .setTitle('Linking your Challengermode account')
      .setDescription(
        `1. [Authorize on Challengermode](${url(verifier)})\n` +
        `2. After authorizing, copy the \`code\` from the page's address bar (or the whole URL)\n` +
        `3. Run \`/link-finish\` and paste it in`
      )

    return context.write({ embeds: [embed], flags: MessageFlags.Ephemeral });
  }
}
