import { Command, CommandContext, Declare } from "seyfert";
import { getUserInfo } from "../oauth";

@Declare({
  name: "test",
  description: "Test command for josh",
})
export default class TestCommand extends Command {

  async run(context: CommandContext) {
    const result = await getUserInfo(context.author.id);
    console.log(result);

    return await context.write({
      content: "console",
    });
  }
}
