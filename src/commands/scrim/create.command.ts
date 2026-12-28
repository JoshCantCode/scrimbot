import { ActionRow, Button, ButtonStyle, CacheFrom, CommandContext, createStringOption, Declare, Embed, Formatter, Options, SubCommand } from "seyfert";
import { oneDayFromNow } from "../../utils/date";
import { getAllTeams, getTeam } from "../../lib/team";
import { randomUUID } from "crypto";
import { getUser, getUserViaDiscord } from "../../lib/user";

const options = {
  opponent: createStringOption({
    description: "The team you want to scrim against",
    required: true,
    autocomplete: async (interaction) => {
      const input = interaction.getInput().toLowerCase();
      const teams = await getAllTeams();

      await interaction.respond(
        teams
          .filter((t) => t.name.toLowerCase().includes(input))
          .slice(0, 25)
          .map((t) => ({ name: t.name, value: String(t.id) })),
      );
    },
  }),
};
@Declare({
  name: "create",
  description: "Create a new scrim to be scheduled",
})
@Options(options)
export default class CreateScrimCommand extends SubCommand {
  async run(context: CommandContext<typeof options>) {
    await context.deferReply();

    const user = await getUserViaDiscord(context.author.id);

    if (!user.ownedTeamId) {
      return await context.followup({
        content: "You do not own a team!",
      });
    }

    // is the tema they're trying to invite their own team?
    if (user.ownedTeamId === context.options.opponent) {
      return await context.followup({
        content: "You cannot create a scrim against yourself!",
      });
    }

    // teamId has to exist if they own a team
    const team = await getTeam(user.teamId!);
    const opponent = await getTeam(context.options.opponent);
    const opponentOwner = await getUser(opponent.ownerId);
    const id = randomUUID().slice(0, 8);
    const row = new ActionRow();
    const acceptButton = new Button().setCustomId(`accept-scrim:${id}`).setLabel("Accept").setStyle(ButtonStyle.Success).setEmoji("🏆");
    const declineButton = new Button().setCustomId(`decline-scrim:${id}`).setLabel("Decline").setStyle(ButtonStyle.Secondary).setEmoji("✖️");
    const cancelButton = new Button().setCustomId(`cancel-scrim:${id}`).setLabel("Cancel").setStyle(ButtonStyle.Danger).setEmoji("🗑️");

    row.addComponents(acceptButton, declineButton, cancelButton);
    await context.client.cache.scrim_invites.set(CacheFrom.Gateway, id, {
      teamOneId: team.id,
      teamTwoId: opponent.id,
      expiresAt: oneDayFromNow(),
    });

    const embed = new Embed()
      .setTitle("Scrim Invite Sent!")
      .setDescription(`The owner of ${opponent.name} has one day to accept this invite`)
      .setColor("Blue")
      .addFields([
        { name: "Cancelling", value: `Only ${Formatter.userMention(context.author.id)} can cancel this invite` },
        { name: "Accepting/Declining", value: `Only ${Formatter.userMention(opponentOwner.discordId)} can accept/decline this invite` },
      ]);

    return await context.followup({
      content: Formatter.userMention(opponentOwner.discordId),
      embeds: [embed],
      components: [row],
    });

  }
}
