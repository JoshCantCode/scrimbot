import { ActionRow, CommandContext, Declare, Embed, StringSelectMenu, StringSelectOption, SubCommand } from "seyfert";
import { getTeam } from "../../lib/team";

@Declare({
  name: "join",
  description: "Join a team you've been invited to",
})
export default class JoinTeamCommand extends SubCommand {
  async run(context: CommandContext) {

    const invites = context.client.cache.team_invites.values().filter((invite) => invite.discordId === context.author.id);

    if (invites.length === 0) {
      return await context.followup({
        content: "You have no pending invites!",
      });
    }

    const embed = new Embed();
    embed.setTitle("Team Invites");
    embed.setDescription("Select an invite to accept below");

    const select = new StringSelectMenu();
    select.setCustomId("bot:accept-invite");
    select.setPlaceholder("Select an invite");
    select.setRequired(true);

    const options = await Promise.all(
      invites.map(async (invite) => {
        const team = await getTeam(invite.teamId);

        return new StringSelectOption({
          label: team.name,
          value: invite.inviteId,
          description: `You've been invited to ${team.name}. You have until ${invite.expiresAt.toLocaleDateString("en-us")} to accept.`,
        });
      }),
    );

    select.setOptions(options);

    return await context.followup({
      embeds: [embed],
      components: [new ActionRow().addComponents(select)],
    });
  }
}
