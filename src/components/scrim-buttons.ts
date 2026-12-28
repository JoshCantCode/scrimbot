import type { APIActionRowComponent, APIMessageActionRowComponent, ComponentContext, ContextComponentCommandInteractionMap, Message, WebhookMessage } from "seyfert";
import { ActionRow, ComponentCommand, Embed, Formatter } from "seyfert";
import { getTeam } from "../lib/team";
import { getUser } from "../lib/user";
import { createScrimWithTeams } from "../lib/scrim";
import { oneDayFromNow } from "../utils/date";

export default class ScrimButtons extends ComponentCommand {
  componentType: keyof ContextComponentCommandInteractionMap<string[]> =
    "Button" as const;

  filter(context: ComponentContext<typeof this.componentType>) {
    return /^(accept|decline|cancel)-scrim:/.test(context.customId);
  }

  async run(context: ComponentContext<typeof this.componentType>) {
    await context.deferReply();
    type ScrimAction = "accept-scrim" | "decline-scrim" | "cancel-scrim";

    const [type, id] = context.customId.split(":") as [ScrimAction, string];

    const invitiation = context.client.cache.scrim_invites.get(id);

    if (!invitiation) {
      return await context.followup({
        content:
          "We couldn't find this invite. Has it been accepted/declined already?",
      });
    }

    if (invitiation.expiresAt < new Date()) {
      return await context.followup({
        content: "This invite expired!",
      });
    }

    const user = context.interaction.user;

    const askingTeam = await getTeam(invitiation.teamOneId);
    const opponentTeam = await getTeam(invitiation.teamTwoId);

    const ownerOfOpponent = await getUser(opponentTeam.ownerId);
    const ownerOfAsking = await getUser(askingTeam.ownerId);

    const isOwnerOfOpponent = user.id === ownerOfOpponent.discordId;
    const isOwnerOfAsking = user.id === ownerOfAsking.discordId;

    switch (type) {
      case "accept-scrim": {
        if (!isOwnerOfOpponent) {
          return await context.followup({
            content: "You cannot accept this scrim!",
          });
        }
        // remove the invite right after the check so we don't create two cups if a person spams the button
        context.client.cache.scrim_invites.remove(id);
        await this.disableButtons(context.message);

        const progressMessage = await context.followup({
          embeds: [new Embed().setTitle("Setting up...").setDescription("⌛ Creating scrim")],
        });
        const result = await createScrimWithTeams({
          teamOne: askingTeam,
          teamTwo: opponentTeam,
          date: oneDayFromNow(),
          interactionId: context.interaction.id,
        }, (status) => this.updateEmbed(progressMessage, status));

        if (!result.ok) {
          const embed = new Embed();
          embed.setTitle("An error occurred!");
          embed.setDescription(result.error);
          embed.setColor("Red");
          return progressMessage.edit({ embeds: [embed] });
        }

        const embed = new Embed()
          .setTitle("Your scrim has been scheduled!")
          .setDescription(`Your scrim is set to start on ${oneDayFromNow()}\n${result.cup.links.overviewUrl}`)
          .addFields([
            {
              name: "Readied automatically?",
              value: result.cup.schedule.automaticReady ? "Yes" : "No",
            },
            {
              name: "Cancelling",
              value: "Owners of either team can cancel this scrim using `/scrim cancel <scrim_id>`.",
            },
            {
              name: "Rules",
              value: "Rules are defined in ${channel_here}. Not abiding by these rules will result in a penalty.",
            },
            {
              name: "VCs",
              value: "A chat and two voice channels will be created an hour prior to your match. You are not required to join it, but they are available for your convenience.",
            },
          ])
          .setColor("Blue")
          .setFooter({ text: `ID: ${result.cup.id}` });
        return progressMessage.edit({ embeds: [embed] });
      }
      case "decline-scrim": {
        if (!isOwnerOfOpponent) {
          return await context.followup({
            content: "You cannot decline this scrim!",
          });
        }

        context.client.cache.scrim_invites.remove(id);
        await this.disableButtons(context.message);
        return await context.followup({
          content: `${Formatter.userMention(ownerOfAsking.discordId)} | This scrim invite has been declined`,
        });
      }
      case "cancel-scrim": {
        if (!isOwnerOfAsking) {
          return await context.followup({
            content: "You cannot cancel this scrim!",
          });
        }

        context.client.cache.scrim_invites.remove(id);
        await this.disableButtons(context.message);

        return await context.followup({
          content: `${Formatter.userMention(ownerOfOpponent.discordId)} | This scrim has been cancelled`,
        });
      }
    }
  }

  private async disableButtons(message: Message) {
    const rows = message.components.map((c) => {
      const { components } =
        c.toJSON() as APIActionRowComponent<APIMessageActionRowComponent>;

      return new ActionRow({
        components: components.map((x) => ({ ...x, disabled: true })),
      });
    });

    await message.edit({ components: rows });
  }

  private async updateEmbed(message: WebhookMessage, content: string) {
    const embed = new Embed().setTitle("Setting up...");
    embed.setDescription(content);

    await message.edit({
      embeds: [embed],
    });
  }
}
