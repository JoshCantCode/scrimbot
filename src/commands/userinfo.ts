import { Command, CommandContext, Declare } from "seyfert";
import { getUserInfo } from "../oauth";
import { Embed } from "seyfert";
import { getTeam } from "../lib/team";
import { getUser } from "../lib/user";

@Declare({
  name: "userinfo",
  description: "Get information about your CM account",
  aliases: ["uinfo", "ui"],
})
export default class UserInfoCommand extends Command {

  async run(context: CommandContext) {
    await context.deferReply();
    const userInfo = await getUserInfo(context.author.id);
    console.log(userInfo);

    if (!userInfo) {
      return await context.followup({ content: "Your account isn't linked! Use `/link` to link your account." });
    }

    const { cm, user } = userInfo;

    console.log(cm.dateCreated);
    const unix = Math.floor(new Date(cm.dateCreated).getTime() / 1000);

    const embed = new Embed()
      .setImage(cm.picture)
      .setAuthor({ name: cm.username })
      .setTitle("ChallengerMode Account")
      .setDescription(cm.biography)
      .setFooter({ text: "Created" })
      .setTimestamp(unix);

    if (user.teamId) {
      const team = await getTeam(user.teamId);
      const owner = await getUser(team.ownerId);
      const discordOwner = context.client.cache.users?.get(owner.discordId);

      if (!discordOwner) {
        console.error("Issue fetching team owner via cache");
      }

      const fields = [
        { name: "Team", value: team.name! },
        { name: "Owner", value: discordOwner!.username },
      ];

      embed.addFields(fields);
    }

    return await context.followup({ embeds: [embed] });

  }
}
