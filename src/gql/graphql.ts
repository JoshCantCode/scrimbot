/* eslint-disable */
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type CancelCupInput = {
  /** The ID of the cup to cancel. */
  cupId: unknown;
};

export type CreateCupInput = {
  /** Teams will automatically be set to ready and checked-in after joining the cup lobby. Caution: this will bypass restriction settings. Defaults to true. */
  autoForceReady?: boolean | null | undefined;
  /** Parameters that define the competitions the cup will generate. */
  competitionParameters: CupCompetitionParametersInput;
  /** The public description of the cup. By default maximum length of 4000. */
  description?: string | null | undefined;
  /** An external ID can be used to guarantee idempotency (strongly recommended). */
  externalId?: string | null | undefined;
  /** The game you want to create a cup for. Optional if you are creating the cup from a template. */
  game?: GameIdentifierInput | null | undefined;
  /** The minimum number of teams required for the cup to start. Defaults to 8. */
  minimumTeamCount?: number | null | undefined;
  /** The public name of the cup. By default minimum length of 3 and maximum length of 100. */
  name: string;
  /** When the registration window should open. If not provided, players can register at any time. */
  registrationWindowOpenAt?: unknown;
  /** Time at which the cup should start automatically. Specify in UTC RFC3339 compliant format, e.g 2025-05-05T13:10:20Z. */
  scheduledStartTimeAt?: unknown;
  /**
   * The Space hosting the Cup.
   * Note that for BOT access, your bot must have admin rights in said space. This is configurable in the application dashboard or in your spaces under 'Roles'.
   * Optional if you are creating the cup from a template.
   */
  space?: SpaceIdentifierInput | null | undefined;
};

/** Parameters for the competitions that the cup should produce. */
export type CupCompetitionParametersInput =
  {   /** Parameterized the cup to create tournaments. */
  tournamentParameters: CupTournamentParametersInput; };

/** The state of a cup. */
export type CupState =
  /** The cup is canceled. */
  | 'CANCELED'
  /** The cup is completed. */
  | 'COMPLETED'
  /** The cup is currently running. */
  | 'RUNNING'
  | 'UNKNOWN'
  /** The cup is not listed on the website. */
  | 'UNLISTED'
  /** The cup is scheduled to start in the future. */
  | 'UPCOMING';

/**
 * Parameters for creating a cup which produces tournaments.
 * You can use this to create a cup tournament from scratch, or when customizing from a pre-configured template.
 */
export type CupTournamentParametersInput = {
  /** Allows you to override or patch game settings for the competition blueprint that will be used in the cup. */
  gameSettings?: TournamentGameSettingsInput | null | undefined;
  /** The required size of each lineup. Must be compatible with the game. */
  teamSize?: number | null | undefined;
  /**
   * Tournament template ID, when creating the cup from an existing template on Challengermode.
   * Recommended for advanced configuration.
   * Templates for your cups can be found in your space settings under `Tournament Templates` -> `Cups`.
   */
  templateId?: unknown;
};

/** Unique identifier for a game title. */
export type GameIdentifierInput =
  {   /** The Game Integration ID of the game, as found in your application dashboard. */
  gameIntegrationId: unknown; id?: never; slug?: never; }
  |  { gameIntegrationId?: never;   /** The unique identifier of the game title. */
  id: unknown; slug?: never; }
  |  { gameIntegrationId?: never; id?: never;   /**
   * The slug of the game title
   * Prefer using ID if you are building a worker or script for automation.
   */
  slug: string; };

export type JoinCupInput = {
  /** The ID of the cup to join. */
  cupId: unknown;
  /**
   * The game account IDs of the players to join the cup with.
   * If provided, the authenticated user's own game account must be included.
   *  If not provided, the user will join solo with their primary game account.
   */
  gameAccountIds?: Array<string> | null | undefined;
  /** Optional. Place the team in a bucket where it is only matched with teams in the same bucket. */
  teamBucket?: unknown;
  /** Optional. Team name that the lineup will use throughout the cup. */
  teamName?: string | null | undefined;
  /** Optional. External numerical rating of the team. */
  teamRating?: number | null | undefined;
};

/** Available methods when applying JSON overrides to an existing json value. */
export type JsonUpdateMethod =
  /** Overrides will be applied as a merge patch, for details of merge behaviour refer to RFC 7386. */
  | 'MERGE'
  /** Overrides will completely overwrite, replacing any existing values with the new ones. */
  | 'REPLACE';

/** Identifier for a space by either ID or slug. */
export type SpaceIdentifierInput =
  {   /** The ID of the space, as found in settings. */
  id: unknown; slug?: never; }
  |  { id?: never;   /**
   * The slug of the space, e.g https://challengermode.com/s/{space-slug}.
   * Prefer using ID if you are building a worker or script for automation.
   */
  slug: string; };

/** Input object for overriding settings in a tournament, for example when using a tournament template. */
export type TournamentGameSettingsInput = {
  /** Where in the tournament to apply the settings override. */
  locations: Array<TournamentGameSettingsLocation>;
  /** How to apply each game setting override, based on the existing value. */
  updateMethod?: JsonUpdateMethod | null | undefined;
  /** The new settings to apply. Must follow the game settings schema defined by the game. */
  value: unknown;
};

/** Available methods when applying game settings to a tournament */
export type TournamentGameSettingsLocation =
  /** The default settings, used for all matches without explicit override of game settings. */
  | 'DEFAULT_SETTINGS'
  /** All settings across the whole competition. (DEFAULT_SETTINGS|MATCH_SERIES_WITH_OVERRIDES) */
  | 'EVERYWHERE'
  /** All matches that already have explicit overrides for game settings. */
  | 'MATCH_SERIES_WITH_OVERRIDES';

export type CreateCupMutationVariables = Exact<{
  input: CreateCupInput;
}>;


export type CreateCupMutation = { createCup: { __typename: 'CreateCupResponse', cup: { id: unknown, name: string, tournamentIds: Array<unknown>, state: CupState, schedule: { automaticReady: boolean }, links: { overviewUrl: string } } | null, errors: Array<{ __typename: 'ErrorDetails', message: string, errorCodeDescription: string }> | null } };

export type CancelCupMutationVariables = Exact<{
  input: CancelCupInput;
}>;


export type CancelCupMutation = { cancelCup: { __typename: 'CancelCupResponse' } };

export type JoinCupMutationVariables = Exact<{
  input: JoinCupInput;
}>;


export type JoinCupMutation = { joinCup: { participation: { __typename: 'OwnCupParticipation' } | null, errors: Array<{ message: string, errorCodeDescription: string }> | null } };


export const CreateCupDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateCup"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"CreateCupInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createCup"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"__typename"}},{"kind":"Field","name":{"kind":"Name","value":"cup"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"tournamentIds"}},{"kind":"Field","name":{"kind":"Name","value":"state"}},{"kind":"Field","name":{"kind":"Name","value":"schedule"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"automaticReady"}}]}},{"kind":"Field","name":{"kind":"Name","value":"links"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"overviewUrl"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"errors"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"__typename"}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"IErrorDetails"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"message"}},{"kind":"Field","name":{"kind":"Name","value":"errorCodeDescription"}}]}}]}}]}}]}}]} as unknown as DocumentNode<CreateCupMutation, CreateCupMutationVariables>;
export const CancelCupDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CancelCup"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"CancelCupInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cancelCup"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"__typename"}}]}}]}}]} as unknown as DocumentNode<CancelCupMutation, CancelCupMutationVariables>;
export const JoinCupDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"JoinCup"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"JoinCupInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"joinCup"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"participation"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"__typename"}}]}},{"kind":"Field","name":{"kind":"Name","value":"errors"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"IErrorDetails"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"message"}},{"kind":"Field","name":{"kind":"Name","value":"errorCodeDescription"}}]}}]}}]}}]}}]} as unknown as DocumentNode<JoinCupMutation, JoinCupMutationVariables>;