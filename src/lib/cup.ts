import { graphQLClient } from "..";
import { graphql } from "../gql";
import { CreateCupInput } from "../gql/schema";


type CreateScrimData = {
  teamOneName: string;
  teamTwoName: string;
  date: Date;
  interactionId: string
}

//const GAME_TEMPLATE_ID = process.env.CM_TEMPLATE_ID
const MARVEL_RIVALS = process.env.CM_GAME_ID
const SPACE_ID = process.env.CM_SPACE_ID
// 878625ea-1bb0-46e5-cc22-08df5ae1def3


export async function testQuery() {
  return await createScrim({
		teamOneName: "Josh",
		teamTwoName: "testing",
    date: new Date(),
    interactionId: "bleh"
  });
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
    name: `${data.teamOneName} vs ${data.teamTwoName} | ${data.date.toLocaleDateString()}`,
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
        templateId: "c998b828-3164-48be-d9dc-08df5c771b89",
        teamSize: 6,
      },
    },
  };
  return await graphQLClient.request(createCup, {
    input
  });

}
