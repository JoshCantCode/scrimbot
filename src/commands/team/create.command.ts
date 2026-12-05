import { CommandContext, createStringOption, Declare, Options, SubCommand } from "seyfert";
import { getUserInfo } from "../../oauth";
import { createNewTeam } from "../../lib/team";

const options = {
  name: createStringOption({
    description: "The name of your team",
    required: true,
  })
}


@Declare({
	name: "create",
	description: "Create a new team",
})
@Options(options)
export default class CreateTeamCommand extends SubCommand {
  async run(context: CommandContext<typeof options>) {
    await context.deferReply();
    const info = await getUserInfo(context.author.id);
    if (!info) {
      return await context.followup({
        content: "You are not linked! Link using `/link` first!"
      })
    }

    console.log(info)

		// if the user already has a team
		if (info?.user.teamId) {
			return await context.followup({
				content: "You already own a team!",
			});
    }

    const team = (await createNewTeam(info!.user.discordId, context.options.name));

    if (!team) {
      return await context.followup({
        content: "There was an error creating your team!"
      })
    }

    return await context.followup({
      content: "Your team is created. You can view information about your team using `/userinfo`"
    })

  }


}
