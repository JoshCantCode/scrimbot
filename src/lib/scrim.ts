import { getAccessToken } from "./accounts";
import { cancelCup, createScrim, joinCupWithTeam } from "./cup";
import { getTeamWithMembers } from "./team";
import { getUser } from "./user";
import { getUserInfo } from "../oauth";
import type { Team } from "../types";

interface ScrimInput {
  teamOne: Team;
  teamTwo: Team;
  date: Date;
  interactionId: string;
}

// fancy type
type ScrimSetupResult =
  | { ok: true; cup: NonNullable<Awaited<ReturnType<typeof createScrim>>["cup"]> }
  | { ok: false; error: string };

type Progress = (message: string) => Promise<void>;

export async function createScrimWithTeams(
  input: ScrimInput,
  progress: Progress,
): Promise<ScrimSetupResult> {
  let result: Awaited<ReturnType<typeof createScrim>>;
  try {
    result = await createScrim(input);
  } catch (error) {
    return { ok: false, error: errorMessage(error) };
  }

  if (result.errors?.length) {
    return { ok: false, error: result.errors[0].message };
  }

  const cup = result.cup;
  if (!cup) {
    return { ok: false, error: "Cup creation returned no Cup." };
  }
  const cupId = String(cup.id);

  try {
    await progress("⌛ Fetching all players");

    const [teamOne, teamTwo] = await Promise.all([
      getTeamWithMembers(input.teamOne.id),
      getTeamWithMembers(input.teamTwo.id),
    ]);
    const [teamOneMemberIds, teamTwoMemberIds] = await Promise.all([
      getGameAccountIds(teamOne.members),
      getGameAccountIds(teamTwo.members),
    ]);

    await addTeamToCup(teamOne, teamOneMemberIds, cupId, progress);
    await addTeamToCup(teamTwo, teamTwoMemberIds, cupId, progress);

    return { ok: true, cup };
  } catch (error) {
    try {
      await cancelCup(cupId);
    } catch (cancelError) {
      console.error("Failed to cancel partially configured scrim:", cancelError);
    }
    return { ok: false, error: errorMessage(error) };
  }
}

async function getGameAccountIds(members: {
  discordId: string;
  challengermodeId: string | null;
}[]) {
  return Promise.all(members.map(async (member) => {
    if (member.challengermodeId) return member.challengermodeId;

    const info = await getUserInfo(member.discordId);
    if (!info) {
      throw new Error("A team member is not linked to a Challengermode account.");
    }
    return info.cm.id;
  }));
}

async function addTeamToCup(
  team: Awaited<ReturnType<typeof getTeamWithMembers>>,
  memberIds: string[],
  cupId: string,
  progress: Progress,
) {
  const owner = await getUser(team.ownerId);
  if (!owner) {
    throw new Error(`Could not find the owner of ${team.name}.`);
  }

  await progress(`⌛ Adding members of ${team.name}`);
  const result = await joinCupWithTeam(
    cupId,
    team.name,
    await getAccessToken(owner.discordId),
    memberIds,
  );
  const error = result.joinCup.errors?.[0];
  if (error) {
    throw new Error(error.message);
  }

  await progress(`✅ Added members of ${team.name}`);
}

function errorMessage(error: unknown) {
  return error instanceof Error ? error.message : String(error);
}
