import { Command, Declare, Options } from "seyfert";
import CreateTeamCommand from "./create.command";


@Declare({
  name: "team",
  description: "All commands regarding teams",
})
@Options([CreateTeamCommand])
export default class TeamCommand extends Command {}
