import { CommandContext, createStringOption, Declare, Options, SubCommand } from "seyfert";
import { getUserInfo } from "../../oauth";
import { db, schema } from "../../db";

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
		const info = await getUserInfo(context.author.id);
		// if the user already has a team
		if (info?.user.teamId) {
			return await context.followup({
				content: "You already own a team!",
			});
    }

    const team = (await this.createNewTeam(info!.user.id, context.options.name)).at(0);

    if (!team) {
      return await context.followup({
        content: "There was an error creating your team!"
      })
    }

    return await context.followup({
      content: "Your team is created. You can view information about your team using `/userinfo`"
    })

  }

  async createNewTeam(id: string, name: string) {
    return await db.insert(schema.teams).values({
      ownerId: id,
      name,
    }).returning();
  }
}
