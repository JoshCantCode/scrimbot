import { Command, Declare, Options } from "seyfert";
import CreateScrimCommand from "./create.command";


@Declare({
  name: "scrim",
  description: "Commands concerning scrims",
})
@Options([CreateScrimCommand])
export default class ScrimCommand extends Command { }
