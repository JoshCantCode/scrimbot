import type { ComponentContext } from "seyfert";
import { ComponentCommand } from "seyfert";
import { getTeam, joinTeam } from "../lib/team";

export default class SelectInviteMenu extends ComponentCommand {

  componentType = "StringSelect" as const;

  filter(context: ComponentContext<typeof this.componentType>): Promise<boolean> | boolean {
    return context.customId === "bot:accept-invite";
  }

  async run(context: ComponentContext<typeof this.componentType>) {
    const inviteId = context.interaction.values[0];
    const invite = context.client.cache.team_invites.get(inviteId);

    if (!invite) {
      return await context.followup({
        content: "There was an issue finding the invite data",
      });
    }

    if (invite.discordId !== context.author.id) {
      return await context.followup({
        content: "This invite isn't for you.",
      });
    }

    const team = await getTeam(invite.teamId);
    await joinTeam(team.id, context.author.id);
    await context.client.cache.team_invites.remove(inviteId);

    return await context.followup({
      content: `You've been added to ${team.name}!`,
    });
  }
}
