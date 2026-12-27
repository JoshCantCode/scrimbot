import { ComponentCommand, ComponentContext, ContextComponentCommandInteractionMap } from "seyfert";


export default class ScrimButtons extends ComponentCommand {

  componentType: keyof ContextComponentCommandInteractionMap<string[]> = "Button" as const;

  async run(context: ComponentContext<typeof this.componentType>) {
    const [type, id] = context.customId.split(":")

    const invitiation = await context.client.cache.scrim_invites.get(id);

    const result = await createScrim({
		teamOne: team,
		teamTwo: opponent,
		date: oneDayFromNow(),
		interactionId: context.interaction.id,
	});

	if (result.errors) {
		const embed = new Embed();
		embed.setTitle("An Error occured!");
		embed.setDescription(result.errors[0].message);
		embed.setColor("Red");

		return await context.write({
			embeds: [embed],
		});
	}


  }
}
