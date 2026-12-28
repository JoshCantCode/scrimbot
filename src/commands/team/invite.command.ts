import { CacheFrom, CommandContext, createUserOption, Options, SubCommand } from "seyfert";
import { Declare } from "seyfert";
import { getUserInfo } from "../../oauth";
import { randomUUID } from "crypto";

const options = {
  user: createUserOption({
    description: "The user you want to invite",
  }),
};

@Declare({
  name: "invite",
  description: "Invite a player to your team!",
})
@Options(options)
export default class TeamInviteCommand extends SubCommand {

  async run(context: CommandContext<typeof options>) {
    const invited = context.options.user;
    const inviteeInfo = await getUserInfo(context.author.id);

    if (!inviteeInfo) {
      return await context.followup({
        content: "You are not linked! Link using `/link` first",
      });
    }

    if (!inviteeInfo.user.ownedTeamId) {
      return await context.followup({
        content: "You do not own a team! Only the team owner can invite members!",
      });
    }

    if (!invited) {
      return await context.followup({
        content: "There was an issue finding the user you wanted to invite. Please try again!",
      });
    }

    const info = await getUserInfo(invited.id);

    if (!info) {
      return await context.followup({
        content: "The user you're trying to invite isn't linked. Have them link using `/link` first!",
      });
    }

    if (info.user.teamId === inviteeInfo.user.teamId) {
      return await context.followup({
        content: "The user is already in this team!",
      });
    }

    if (info.user.ownedTeamId === inviteeInfo.user.teamId) {
      return await context.followup(({
        content: "The user owns this team!",
      }));
    }

    const sentAt = new Date();
    const expiresAt = new Date().setDate(sentAt.getDate() + 7);
    const inviteId = randomUUID().slice(0, 8);
    await context.client.cache.team_invites.set(
      CacheFrom.Gateway,
      inviteId,
      {
        inviteId,
        discordId: invited.id,
        sentAt,
        expiresAt: new Date(expiresAt),
        teamId: inviteeInfo.user.ownedTeamId,
      },
    );

    return await context.followup({
      content: `${invited.name} has been invited to join your team! They have 7 days to accept.`,
    });
  }
}
