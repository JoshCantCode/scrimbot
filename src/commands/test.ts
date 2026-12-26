import { Command, CommandContext, Declare } from "seyfert";
import { testQuery } from "../lib/cup";


@Declare({
  name: "test",
  description: "Test command for josh"
})
export default class TestCommand extends Command {

  async run(context: CommandContext) {
    const result = await testQuery();
    console.log(result)

    console.log(result.createCup.errors);
    console.log(result.createCup.cup);
    return await context.write({
					content: "console"
				});
  }
}
