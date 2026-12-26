import { CommandContext, Declare, SubCommand } from "seyfert";



@Declare({
  name: "create",
  description: "Create a new scrim to be scheduled"
})
export default class CreateScrimCommand extends SubCommand {

  async run(context: CommandContext) {
    return await context.write({content: "not yet"})
  }
}
