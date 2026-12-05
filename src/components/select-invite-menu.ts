import { ComponentCommand, ComponentContext, ContextComponentCommandInteractionMap } from "seyfert";
import { getTeam, joinTeam } from "../lib/team";


export default class SelectInviteMenu extends ComponentCommand {

  componentType = "StringSelect" as const;

  filter(context: ComponentContext<typeof this.componentType>): Promise<boolean> | boolean {
    return context.customId === "bot:accept-invite"
  }

  async run(context: ComponentContext<typeof this.componentType>) {
    const invite = context.client.cache.team_invites.get(context.interaction.values[0])

    if (!invite) {
      return await context.followup({
        content: "There was an issue finding the invite data"
      })
    }

    const team = await getTeam(invite.teamId);
    await joinTeam(team.id, context.interaction.id)

    return await context.followup({
      content: `You've been added to ${team.name}!`
    })
  }
}
