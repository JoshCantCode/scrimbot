import { ActionRow, APIActionRowComponent, APIMessageActionRowComponent, ComponentCommand, ComponentContext, ContextComponentCommandInteractionMap, Embed, Formatter, Message, UsingClient } from "seyfert";
import { getTeam, getTeamWithMembers } from "../lib/team";
import { getUser } from "../lib/user";
import { cancelCup, createScrim, joinCupWithTeam } from "../lib/cup";
import { oneDayFromNow } from "../utils/date";
import { getUserInfo } from "../oauth";
import { getAccessToken } from "../lib/accounts";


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

				const result = await createScrim({
					teamOne: askingTeam,
					teamTwo: opponentTeam,
					date: oneDayFromNow(),
					interactionId: context.interaction.id,
        });

				await this.disableButtons(context.message)

				if (result.errors) {
					const embed = new Embed();
					embed.setTitle("An Error occured!");
					embed.setDescription(result.errors[0].message);
					embed.setColor("Red");

					return await context.followup({
						embeds: [embed],
					});
				}

				const embed = new Embed()
					.setTitle("Scrim Created!")
					.setDescription(result.cup?.links.overviewUrl)
					.addFields([
						{
							name: "Readied automatically?",
							value: result.cup?.schedule.automaticReady ? "Yes" : "No",
						},
					])
					.setColor("Blue");

				const message = await context.followup({
					embeds: [embed],
				});

				await this.addTeams(
					context.client,
					message.id,
					result.cup?.id as string,
					askingTeam.id,
					opponentTeam.id,
				);

				return undefined;
			}
			case "decline-scrim": {
				if (!isOwnerOfOpponent) {
					return await context.followup({
						content: "You cannot decline this scrim!",
					});
				}

				context.client.cache.scrim_invites.remove(id);
				await this.disableButtons(context.message)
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
				await this.disableButtons(context.message)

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

	private async updateEmbed(message: Message | undefined, content: string) {
		if (!message) {
			return console.warn(
				"Couldn't edit embed for scrim creation as it was not found",
			);
		}

		const embed = new Embed().setTitle("Setting up...");
		embed.setDescription(content);

		await message.edit({
			embeds: [embed],
		});
	}

	private async addTeams(
		client: UsingClient,
		messageId: string,
		cupId: string,
		teamOneId: string,
		teamTwoId: string,
	) {
		const teamOne = await getTeamWithMembers(teamOneId);
    const teamTwo = await getTeamWithMembers(teamTwoId);

    const teamOneOwner = await getUser(teamOne.ownerId);
    const teamTwoOwner = await getUser(teamTwo.ownerId);

		const message = client.cache.messages?.get(messageId);

		// using the EPIC power of promise.all they run in parallel so we dont wait years for team ones calls
		// but instead we call team twos stuff at the SAME time!!!
		// i really need to save their id in the yoke... i might just do that tbh
		// thats a todo now

		await this.updateEmbed(message, "⌛ Fetching all players");
		const getCmIds = (members: { discordId: string }[]) =>
			Promise.all(
				members.map(async (m) => {
					const info = await getUserInfo(m.discordId);
					return info!.cm.id;
				}),
			);

		const [teamOneResults, teamTwoResults] = await Promise.all([
			getCmIds(teamOne.members),
			getCmIds(teamTwo.members),
		]);

    await this.updateEmbed(message, `⌛ Adding members of ${teamOne.name}`);
		const leaderKeyOne = await getAccessToken(teamOneOwner.discordId)
		const addTeamOne = await joinCupWithTeam(
			cupId,
      teamOne.name,
			leaderKeyOne,
			teamOneResults,
		);
		if (addTeamOne.joinCup.errors) {
			await cancelCup(cupId);
			await this.updateEmbed(
				message,
				`An error occured adding members of ${teamOne.name}. This game has been cancelled.`,
			);
			console.error(addTeamOne.joinCup.errors);

			return;
		}
		await this.updateEmbed(message, `✅ Added members of ${teamOne.name}`);

    await this.updateEmbed(message, `⌛ Adding members of ${teamTwo.name}`);
    const leaderKeyTwo = await getAccessToken(teamTwoOwner.discordId);
		const addTeamTwo = await joinCupWithTeam(
			cupId,
      teamTwo.name,
			leaderKeyTwo,
			teamTwoResults,
		);
		if (addTeamTwo.joinCup.errors) {
			await cancelCup(cupId);
			await this.updateEmbed(
				message,
				`An error occured adding members of ${teamTwo.name}. This game has been cancelled.`,
			);
			console.error(addTeamTwo.joinCup.errors);
			return;
		}
		await this.updateEmbed(message, `✅ Added members of ${teamTwo.name}`);

		const embed = new Embed()
			.setTitle("Your scrim has been scheduled!")
			.setDescription(`Your scrim is set to start on ${oneDayFromNow()}`)
			.addFields([
				{
					name: "Cancelling",
					value:
						"Owners of either team can now cancel this scrim. To do so, press the button below or use `/scrim cancel <scrim_id>`",
				},
				{
					name: "Rules",
					value:
						"Rules are defined in ${channel_here}. Not abiding by these rules will result in a penalty.",
				},
				{
					name: "VCs",
					value:
						"A chat and two voice channels will be created an hour prior to your match. You are not required to join it but it is there at your convenience",
				},
			])
			.setFooter({ text: `ID: ${cupId}` });

		await message!.edit({
			embeds: [embed],
		});
	}
}
