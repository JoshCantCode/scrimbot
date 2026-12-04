import { Command, CommandContext, createUserOption, Options } from "seyfert";
import { Declare } from "seyfert";

const options = {
  user: createUserOption({
    description: "The user you want to invite",
  })
}


@Declare({
  name: "invite",
  description: "Invite a player to your team!",
})
@Options(options)
export default class TeamInviteCommand extends Command {

  async run(context: CommandContext<typeof options>) {

  }
}
