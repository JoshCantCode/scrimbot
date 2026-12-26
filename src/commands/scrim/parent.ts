import { Command, Declare, Options } from "seyfert";


@Declare({
  name: "scrim",
  description: "Commands concerning scrims",
})
@Options([])
export default class ScrimCommand extends Command { }
