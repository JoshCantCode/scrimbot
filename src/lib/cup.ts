import { graphQLClient } from "..";
import { graphql } from "../gql";
import { CancelCupInput, CreateCupInput, JoinCupInput } from "../gql/schema";
import { Team } from "../types";
import {formatDate} from "../utils/date";


type CreateScrimData = {
  teamOne: Team;
  teamTwo: Team;
  date: Date;
  interactionId: string
}

const GAME_TEMPLATE_ID = process.env.CM_TEMPLATE_ID
const MARVEL_RIVALS = process.env.CM_GAME_ID
const SPACE_ID = process.env.CM_SPACE_ID


export async function testQuery() {
  console.log("hio")
}

/**
 * Creates a new scrim via the Cup system on challengermode
 */
export async function createScrim(data: CreateScrimData) {
  const createCup = graphql(`
      mutation CreateCup($input: CreateCupInput!) {
          createCup(input: $input) {
              __typename
                  cup {
                    id
                    name
                    tournamentIds
                    state
                    schedule {
                        automaticReady
                    }
                    links {
                        overviewUrl
                    }
                  }
                  errors {
                      __typename
                            ... on IErrorDetails {
                              message
                              errorCodeDescription
                            }

                  }
          }
      }
`);

  const input: CreateCupInput = {
    name: `${data.teamOne.name} vs ${data.teamTwo.name} | ${formatDate(data.date)}`,
    description: 'An (unofficial) IECS Marvel Rivals Scrim between two teams. Run by ScrimBot',
    externalId: `scrim-${data.interactionId}`,
    scheduledStartTimeAt: new Date(data.date.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    minimumTeamCount: 2,
    game: {
      slug: MARVEL_RIVALS as string,
    },
    space: {
      id: SPACE_ID
    },
    competitionParameters: {
      tournamentParameters: {
        templateId: GAME_TEMPLATE_ID,
        teamSize: 6,
      },
    },
  };
  return (
			await graphQLClient.request(createCup, {
				input,
			})
		).createCup;
}

export async function cancelCup(cupId: string) {
  const cancelCup = graphql(`
    mutation CancelCup($input: CancelCupInput!) {
        cancelCup(input: $input) {
            __typename
        }
    }

    `)

  const input: CancelCupInput = {
    cupId
  }

  return await graphQLClient.request(cancelCup, {
    input
  })
}


export async function joinCupWithTeam(cupId: string, teamName: string, leaderKey: string, members: string[]) {
  const joinCup = graphql(`
    mutation JoinCup($input: JoinCupInput!) {
        joinCup(input: $input) {
            participation {
                __typename
            }
            errors {
                ... on IErrorDetails {
                    message
                    errorCodeDescription
                }
            }
        }
    }

    `)

  const input: JoinCupInput = {
    cupId,
    teamName,
    gameAccountIds: members
  }

  return await graphQLClient.request(joinCup, {
    input,
  },
    { Authorization: `Bearer ${leaderKey}`}
  )
}
