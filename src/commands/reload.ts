import { Command, CommandContext, Declare } from "seyfert";

@Declare({
  name: "reload",
  description: "Reload commands (dev only)",
})
export default class ReloadCommand extends Command {

  async run(context: CommandContext) {
    await context.client.commands.reloadAll();
    await context.client.events.reloadAll();
    await context.client.components.reloadAll();

    return await context.write({
      content: "Reloaded.",
    });
  }
}
