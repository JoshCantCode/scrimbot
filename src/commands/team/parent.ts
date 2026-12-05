import { Command, Declare, Options } from "seyfert";
import CreateTeamCommand from "./create.command";
import TeamInviteCommand from "./invite.command";
import JoinTeamCommand from "./join.command";


@Declare({
  name: "team",
  description: "All commands regarding teams",
})
@Options([CreateTeamCommand, TeamInviteCommand, JoinTeamCommand])
export default class TeamCommand extends Command {}
