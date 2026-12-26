export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  /** The `DateTime` scalar represents an ISO-8601 compliant date time type, 2019-12-31T23:59:59.9999999Z. */
  DateTime: { input: string; output: string; }
  JSON: { input: unknown; output: unknown; }
  /** A scalar type representing a JSON string. */
  JsonString: { input: unknown; output: unknown; }
  /** The `Long` scalar type represents non-fractional signed whole 64-bit numeric values. Long can represent values between -(2^63) and 2^63 - 1. */
  Long: { input: unknown; output: unknown; }
  /** The `UUID` scalar represents a unique identifier and is formatted as 32 digit string guids separated by hyphens 00000000-0000-0000-0000-000000000000. */
  UUID: { input: unknown; output: unknown; }
};

export type AcceptMatchmakingOfferInput = {
  queueId: Scalars['UUID']['input'];
};

/** The result of a user accepting a matchmaking offer. */
export type AcceptMatchmakingOfferResponse = {
  /** Whether the user accepted the matchmaking offer successfully. */
  success: Scalars['Boolean']['output'];
};

export type AddSubscriptionCorrectionCreditError = ErrorDetails | NotFound;

export type AddSubscriptionCorrectionCreditInput = {
  /** The subscription plan ID for applying the subscription credit. */
  planId: Scalars['UUID']['input'];
  /** The user ID to add credit for. */
  userId: Scalars['UUID']['input'];
};

export type AddSubscriptionCorrectionCreditResponse = {
  addSubscriptionCorrectionCreditSuccess?: Maybe<AddSubscriptionCorrectionCreditSuccess>;
  errors?: Maybe<Array<AddSubscriptionCorrectionCreditError>>;
};

/** Successfully force added credit to a user's subscription */
export type AddSubscriptionCorrectionCreditSuccess = {
  ok: Scalars['Boolean']['output'];
};

/** A connection to a list of items. */
export type AllActivitiesConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<AllActivitiesEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<ILeaderboardActivity>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
};

/** An edge in a connection. */
export type AllActivitiesEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: ILeaderboardActivity;
};

/** List of available actions for a user in a tournament. */
export type AllowedTournamentAction =
  /** The user should confirm their participation in the tournament. Call `Mutation::confirmTournamentParticipation` */
  | 'CONFIRM'
  /** The user should confirm their participation in their current match. Call `Mutation::confirmMatchParticipation` */
  | 'CONFIRM_MATCH'
  /** The user can leave the tournament. To let the user leave, call `Mutation::leaveTournament` */
  | 'LEAVE'
  /** No action is available. */
  | 'NONE'
  /** The user can sign up to the tournament. To let the user sign up, call `Mutation::signupTournament` */
  | 'SIGN_UP';

/** Defines when a policy shall be executed. */
export type ApplyPolicy =
  /** After the resolver was executed. */
  | 'AFTER_RESOLVER'
  /** Before the resolver was executed. */
  | 'BEFORE_RESOLVER'
  /** The policy is applied in the validation step before the execution. */
  | 'VALIDATION';

/** Provides an overview of participation/attendance in a competition, including details of the lineups involved, the rosters, and the waiting list. */
export type Attendance = {
  /** The number of remaining available lineup slots before the competition is full. Null if unlimited. */
  availableSlotCount?: Maybe<Scalars['Int']['output']>;
  /** The number of lineups that have confirmed their participation in the competition. */
  confirmedSlotCount?: Maybe<Scalars['Int']['output']>;
  /** The number of lineups that have signed up for the competition. */
  lineupCount: Scalars['Int']['output'];
  /** The maximum number of lineups that the competition supports. Null if unlimited. */
  maxLineupCount?: Maybe<Scalars['Int']['output']>;
  /** The number of lineups that are ready. */
  readyLineupCount: Scalars['Int']['output'];
  /** List of lineups that are confirmed to participate in the competition. This is null until the competition has started. */
  roster?: Maybe<Roster>;
  /** List of lineups that have signed up for the competition. */
  signups: Signups;
};

/** The size of a thumbnail image */
export type BannerSize =
  /** 600 * 2400 */
  | 'LARGE'
  /** 300 * 1200 */
  | 'MEDIUM'
  /** 150 * 600 */
  | 'SMALL';

/** A stream Broadcast which covers an event such as a Tournament. */
export type Broadcast = {
  /** The public description of the broadcast. */
  description?: Maybe<Scalars['String']['output']>;
  /** The ID of the broadcast. */
  id: Scalars['UUID']['output'];
  /** The public name of the broadcast. */
  name?: Maybe<Scalars['String']['output']>;
  /** The Streams scheduled for this broadcast. */
  streams: Array<Stream>;
  /** The URL where the broadcast is available. */
  url: Scalars['String']['output'];
};

export type CanPlayInCupInput = {
  /** The ID of the cup to check. */
  cupId: Scalars['UUID']['input'];
};

export type CanPlayInTournamentInput = {
  /** The ID of the tournament to check. */
  tournamentId: Scalars['UUID']['input'];
};

export type CancelCupError = ErrorDetails;

export type CancelCupInput = {
  /** The ID of the cup to cancel. */
  cupId: Scalars['UUID']['input'];
};

/** Response from cancelling a cup successfully. */
export type CancelCupResponse = {
  /** The cup that was cancelled. */
  cup?: Maybe<Cup>;
  errors?: Maybe<Array<CancelCupError>>;
};

/** Can't leave a running cup without explicitly confirming action. Use the optional 'confirmLeaveRunningCup' flag, to allow the user or team to forfeit from a running cup. */
export type CantLeaveRunningCup = IErrorDetails & {
  errorCode: PublicApiErrorCode;
  errorCodeDescription: Scalars['String']['output'];
  message: Scalars['String']['output'];
};

/** The context of an entity (e.g match, result, lineup etc) within a competition. */
export type CompetitionContext = {
  /** If the context is within a Tournament, this property will provide the tournament context. */
  tournamentContext?: Maybe<ITournamentContext>;
};

/** A lineup in a competition. */
export type CompetitionLineup = {
  isConfirmed: Scalars['Boolean']['output'];
  isReady: Scalars['Boolean']['output'];
  /** The list of members in this lineup. */
  members: Array<CompetitionParticipant>;
  /** The name of the lineup. */
  name: Scalars['String']['output'];
  /** The matchmaking rating of the lineup, if available. */
  rating?: Maybe<MatchmakingRating>;
};

export type CompetitionParticipant = {
  captain: Scalars['Boolean']['output'];
  /** The ID of the user's game account. */
  gameAccountId?: Maybe<Scalars['String']['output']>;
  /** The user profile of this member. */
  user: UserProfile;
};

/** A restriction may prohibit users from participating in a competition. */
export type CompetitionRestriction =
  /** Users must connect a specific external account (e.g Discord) to their profile. Direct them to the platform. */
  | 'CONNECTION'
  /** The competition has an entry fee which must be paid. */
  | 'ENTRY_FEE'
  /** Users must follow the hosting Space. Direct them to the platform. */
  | 'FOLLOW_SPACE'
  /** Users must have received and accepted an invitation. */
  | 'INVITATION'
  /**
   * Some competitions formats, such as Leaderboards, support users joining implicitly only based on their play activity.
   * This restriction indicates that users must explicitly join the competition to participate.
   */
  | 'JOIN'
  /** Users must fill in KYC (know your customer) information. Direct them to the platform. */
  | 'KYC'
  /** Users must have a game account linked. Verify the users account again using one of the available account linking methods in the game integration API. */
  | 'LINKED_GAME_ACCOUNT'
  /** A restriction not (yet) described in the public API. These should be rare and only apply to specific Spaces. Direct users to the platform to fulfill these. */
  | 'OTHER'
  /** Users must be ranked within the range specified by the organizer. */
  | 'RANK'
  /** Users must have a specific subscription to the hosting Space. Direct them to the platform. */
  | 'SUBSCRIPTION'
  /** Users must fill in a survey. Direct them to the platform. */
  | 'SURVEY'
  /** Users must not be banned. */
  | 'USER_NOT_BANNED'
  /** Users must verify their phone number. Direct them to the platform. */
  | 'VERIFIED_PHONE_NUMBER';

/** Lists restrictions that users must meet to be eligible to participate in the competition. */
export type CompetitionRestrictions = {
  restrictions: Array<CompetitionRestriction>;
};

export type CompetitionStageSettings = {
  /** The id of the competition stage. */
  competitionStageId: Scalars['UUID']['output'];
};

/** A statistic which is part of a competitor result. */
export type CompetitorStatistic = Statistic & {
  /** Get the competitor (match member) that the statistic is for. */
  competitor: MatchMember;
  dataType: StatisticDataType;
  /** The display name of the statistic. This is a human readable name for the statistic. */
  displayName?: Maybe<Scalars['String']['output']>;
  /** The statistic's value ready to show to a user. Prefer this over `serializedValue` for display: it returns a clean, human-readable string for every value type, and when the game has configured a score format (e.g. a currency or time style for match scores) that formatting is already applied here. Falls back to the plain value when no special format applies. Null only when the value is missing or can't be read. */
  formattedValue?: Maybe<Scalars['String']['output']>;
  /** The name of the statistic. This identifier is unique for each entity type it relates to, e.g a statistic for a lineup. */
  name: Scalars['String']['output'];
  /** The value of the statistic. Use the `DataType` field for deserialization to most common data types. */
  serializedValue?: Maybe<Scalars['String']['output']>;
};

/** A connection to a list of items. */
export type CompetitorStatisticsConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<CompetitorStatisticsEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<CompetitorStatistic>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
};

/** An edge in a connection. */
export type CompetitorStatisticsEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: CompetitorStatistic;
};

/** Returns only completed tournaments. */
export type CompletedTournamentSelectorInput = {
  /** Returns only tournaments completed after this date. */
  tournamentsAfter: Scalars['DateTime']['input'];
};

export type ConfirmMatchParticipationInput = {
  matchId: Scalars['UUID']['input'];
};

/** The result of a confirming a tournament match participation. */
export type ConfirmMatchParticipationResponse = {
  /** Whether the user successfully confirmed their participation in the tournament match. */
  success: Scalars['Boolean']['output'];
};

export type ConfirmTournamentParticipationInput = {
  tournamentId: Scalars['UUID']['input'];
};

/** The result of a user confirming their participation in a tournament. */
export type ConfirmTournamentParticipationResponse = {
  errorCode?: Maybe<PublicApiErrorCode>;
  /** Whether the user confirmed their participation in the tournament successfully. */
  success: Scalars['Boolean']['output'];
};

/** A connected external account that a user has connected to their account, typically through OAuth. */
export type ConnectedAccount = {
  /** The external account public account ID. */
  id?: Maybe<Scalars['String']['output']>;
  /** The external account provider. */
  provider: ExternalAccountProvider;
};

export type CreateCupError = ErrorDetails;

export type CreateCupInput = {
  /** Teams will automatically be set to ready and checked-in after joining the cup lobby. Caution: this will bypass restriction settings. Defaults to true. */
  autoForceReady?: InputMaybe<Scalars['Boolean']['input']>;
  /** Parameters that define the competitions the cup will generate. */
  competitionParameters: CupCompetitionParametersInput;
  /** The public description of the cup. By default maximum length of 4000. */
  description?: InputMaybe<Scalars['String']['input']>;
  /** An external ID can be used to guarantee idempotency (strongly recommended). */
  externalId?: InputMaybe<Scalars['String']['input']>;
  /** The game you want to create a cup for. Optional if you are creating the cup from a template. */
  game?: InputMaybe<GameIdentifierInput>;
  /** The minimum number of teams required for the cup to start. Defaults to 8. */
  minimumTeamCount?: InputMaybe<Scalars['Int']['input']>;
  /** The public name of the cup. By default minimum length of 3 and maximum length of 100. */
  name: Scalars['String']['input'];
  /** When the registration window should open. If not provided, players can register at any time. */
  registrationWindowOpenAt?: InputMaybe<Scalars['DateTime']['input']>;
  /** Time at which the cup should start automatically. Specify in UTC RFC3339 compliant format, e.g 2025-05-05T13:10:20Z. */
  scheduledStartTimeAt?: InputMaybe<Scalars['DateTime']['input']>;
  /**
   * The Space hosting the Cup.
   * Note that for BOT access, your bot must have admin rights in said space. This is configurable in the application dashboard or in your spaces under 'Roles'.
   * Optional if you are creating the cup from a template.
   */
  space?: InputMaybe<SpaceIdentifierInput>;
};

/** Response from creating a cup successfully. */
export type CreateCupResponse = {
  /** The cup that was created. */
  cup?: Maybe<Cup>;
  errors?: Maybe<Array<CreateCupError>>;
};

/** Cups gather a large number of teams to match them into smaller, pre-configured tournaments with opponents of similar skill. */
export type Cup = {
  /** Provides an overview of participation in a cup. */
  attendance: Attendance;
  /** Description of the cup. */
  description: Scalars['String']['output'];
  /** List of hosts that are hosting the cup. */
  hosts: Hosts;
  /** The cup's unique ID. */
  id: Scalars['UUID']['output'];
  idSuffix?: Maybe<Scalars['String']['output']>;
  /** Links to external resources related to the cup. */
  links: Links;
  /** Name of the cup. */
  name: Scalars['String']['output'];
  /** List of restrictions users must meet to be eligible to participate in the cup. */
  restrictions: CompetitionRestrictions;
  /** Key timestamps related to the cup, such as when the cup is scheduled to start. */
  schedule: Schedule;
  /** Settings for the cup. */
  settings: CupSettings;
  /** The current state of the cup. */
  state: CupState;
  /** The ids of tournaments created from this cup. Returns tournaments from all queues, or a single queue when queueId is provided. */
  tournamentIds: Array<Scalars['UUID']['output']>;
};


/** Cups gather a large number of teams to match them into smaller, pre-configured tournaments with opponents of similar skill. */
export type CupTournamentIdsArgs = {
  queueId?: InputMaybe<Scalars['UUID']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
  take?: InputMaybe<Scalars['Int']['input']>;
};

/** Parameters for the competitions that the cup should produce. */
export type CupCompetitionParametersInput =
  /** Parameterized the cup to create tournaments. */
  { tournamentParameters: CupTournamentParametersInput; };

/** Settings related to a cup. */
export type CupSettings = {
  /** Competition settings for each stage of the cup. Expected length 1. */
  competitionStageSettings: Array<CompetitionStageSettings>;
  /** The maximum number of players in each lineup. */
  maxLineupSize?: Maybe<Scalars['Int']['output']>;
  /** The minimum number of lineups required for the cup to start. */
  minLineupCount?: Maybe<Scalars['Int']['output']>;
  /** The minimum number of players in each lineup. */
  minLineupSize?: Maybe<Scalars['Int']['output']>;
};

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

/** Filter by the current state of a cup. */
export type CupStateFilterInput = {
  /** List of spaces to include in filter. */
  states: Array<CupState>;
};

/**
 * Parameters for creating a cup which produces tournaments.
 * You can use this to create a cup tournament from scratch, or when customizing from a pre-configured template.
 */
export type CupTournamentParametersInput = {
  /** Allows you to override or patch game settings for the competition blueprint that will be used in the cup. */
  gameSettings?: InputMaybe<TournamentGameSettingsInput>;
  /** The required size of each lineup. Must be compatible with the game. */
  teamSize?: InputMaybe<Scalars['Int']['input']>;
  /**
   * Tournament template ID, when creating the cup from an existing template on Challengermode.
   * Recommended for advanced configuration.
   * Templates for your cups can be found in your space settings under `Tournament Templates` -> `Cups`.
   */
  templateId?: InputMaybe<Scalars['UUID']['input']>;
};

/** The settings for a tournament stage of a cup. These settings will be used to create one or many tournaments for the cup participants in this stage. */
export type CupTournamentStageSettings = CompetitionStageSettings & {
  /** The ID of the competition stage. */
  competitionStageId: Scalars['UUID']['output'];
  /** The settings for the tournament. */
  settings: TournamentSettingsGroup;
  /** The tournament template for this stage. This tournament will not contain any teams but will be copied and used to create multiple tournaments. */
  template: Tournament;
};

/** A connection to a list of items. */
export type CupsForGameConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<CupsForGameEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<Cup>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
};

/** An edge in a connection. */
export type CupsForGameEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: Cup;
};

export type CupsForGameInput = {
  /**
   * Cursor to start after.
   * @deprecated Use property on CupsForGame instead
   */
  after?: InputMaybe<Scalars['String']['input']>;
  /**
   * Number of cups to fetch.
   * @deprecated Use property on CupsForGame instead
   */
  first?: InputMaybe<Scalars['Int']['input']>;
  /** The slug of the target game title, for example `lol`. */
  gameSlug?: InputMaybe<Scalars['String']['input']>;
  /** Filter by the state of the cup. By default Upcoming and Running cups will be searched. */
  stateFilter?: InputMaybe<Array<CupState>>;
};

export type DeactivateSubscriptionError = ErrorDetails | NotFound;

export type DeactivateSubscriptionInput = {
  /** The subscription ID to deactivate. */
  subscriptionId: Scalars['UUID']['input'];
};

export type DeactivateSubscriptionResponse = {
  deactivateSubscriptionSuccess?: Maybe<DeactivateSubscriptionSuccess>;
  errors?: Maybe<Array<DeactivateSubscriptionError>>;
};

/** Successfully deactivated a subscription. */
export type DeactivateSubscriptionSuccess = {
  ok: Scalars['Boolean']['output'];
};

export type DeclineMatchmakingOfferInput = {
  queueId: Scalars['UUID']['input'];
};

/** The result of a user declining a matchmaking offer. */
export type DeclineMatchmakingOfferResponse = {
  /** Whether the user declined the matchmaking offer successfully. */
  success: Scalars['Boolean']['output'];
};

export type EditCupError = ErrorDetails;

export type EditCupInput = {
  /** The ID of the cup to edit. */
  cupId: Scalars['UUID']['input'];
  /** The public description of the cup. By default maximum length of 4000. */
  description?: InputMaybe<OptionalInputOfStringInput>;
  /** The public name of the cup. By default minimum length of 3 and maximum length of 100. */
  name?: InputMaybe<OptionalInputOfStringInput>;
  /** The time at which registrations open. */
  registrationWindowOpenAt?: InputMaybe<OptionalInputOfNullableOfDateTimeInput>;
  /** The time at which the cup should start automatically. */
  scheduledStartTimeAt?: InputMaybe<OptionalInputOfNullableOfDateTimeInput>;
  /** The team size that should be used. */
  teamSize?: InputMaybe<OptionalInputOfInt32Input>;
};

/** Response from creating a cup successfully. */
export type EditCupResponse = {
  /** The cup that was created. */
  cup?: Maybe<Cup>;
  errors?: Maybe<Array<EditCupError>>;
};

/** A resource that can be embedded on an external website or application. */
export type Embed = {
  /** The embed url. */
  embedUrl: Scalars['String']['output'];
};

export type ErrorDetails = IErrorDetails & {
  errorCode: PublicApiErrorCode;
  errorCodeDescription: Scalars['String']['output'];
  message: Scalars['String']['output'];
};

/** External account provider that users can connect to their account. */
export type ExternalAccountProvider =
  | 'DISCORD'
  | 'EA'
  | 'KRAFTON'
  /** Steam account IDs are formatted as SteamId64, see https://developer.valvesoftware.com/wiki/SteamID for details. */
  | 'STEAM'
  | 'TWITCH';

export type GameAccount = IGameAccount & {
  /**
   * The name this account goes by in the game.
   * What it contains is decided by the game title, so it is not a stable identifier and its format may differ between titles — for League of Legends and Teamfight Tactics it is the Riot ID, for most other titles a bare in-game name. Null when we hold no name for the account.
   */
  displayName?: Maybe<Scalars['String']['output']>;
  /** The game title that this game account is associated with. */
  gameTitle: GameTitle;
  /**
   * The ID that identifies this account outside the platform, unique within the game's own ID domain.
   * Depending on the game title, this ID may often be used in other external APIs or services related to the game title.
   */
  id: Scalars['String']['output'];
  /** The user that this game account belongs to. */
  user: UserProfile;
};

/** The player does not have a game account linked in the specified game. */
export type GameAccountNotConnected = IErrorDetails & {
  errorCode: PublicApiErrorCode;
  errorCodeDescription: Scalars['String']['output'];
  message: Scalars['String']['output'];
};

/** The specific game account could not be associated with any user. */
export type GameAccountNotLinked = IErrorDetails & {
  errorCode: PublicApiErrorCode;
  errorCodeDescription: Scalars['String']['output'];
  /** The external game account ID which is not associated with any user. */
  gameAccountId: Scalars['String']['output'];
  message: Scalars['String']['output'];
};

/** A connection to a list of items. */
export type GameAccountsConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<GameAccountsEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<IGameAccount>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type GameAccountsEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: IGameAccount;
};

/** Unique identifier for a game title. */
export type GameIdentifierInput =
  /** The Game Integration ID of the game, as found in your application dashboard. */
  { gameIntegrationId: Scalars['UUID']['input']; id?: never; slug?: never; }
  |  /** The unique identifier of the game title. */
  { gameIntegrationId?: never; id: Scalars['UUID']['input']; slug?: never; }
  |  /**
   * The slug of the game title
   * Prefer using ID if you are building a worker or script for automation.
   */
  { gameIntegrationId?: never; id?: never; slug: Scalars['String']['input']; };

/** Represents the in-game game session that is associated with an activity (e.g a match). */
export type GameSession = {
  /** Approximate duration in milliseconds based on platform start and resolution times. Null if the match has not been resolved. */
  durationInMilliseconds?: Maybe<Scalars['Long']['output']>;
  /** When the match was resolved on the platform. This is when the result was processed, not necessarily when the in-game match ended — there may be a delay for automated integrations, and for manually reported results this reflects when the result was submitted. Also set for cancelled matches. */
  endedAt?: Maybe<Scalars['DateTime']['output']>;
  /** Information about the game session lobby. */
  lobbyInformation: LobbyInformation;
  /** The match that corresponds to this game session. */
  match: Match;
  /** When the match entered the running state on the platform. Null if the match has not started yet. */
  startedAt?: Maybe<Scalars['DateTime']['output']>;
  /** Statistics relating to the game session, such as results that scoring is based upon. */
  statistics: GameSessionStatisticsCollection;
};

/** A statistic which is part of a global result of a game session. */
export type GameSessionStatistic = Statistic & {
  dataType: StatisticDataType;
  /** The display name of the statistic. This is a human readable name for the statistic. */
  displayName?: Maybe<Scalars['String']['output']>;
  /** The statistic's value ready to show to a user. Prefer this over `serializedValue` for display: it returns a clean, human-readable string for every value type, and when the game has configured a score format (e.g. a currency or time style for match scores) that formatting is already applied here. Falls back to the plain value when no special format applies. Null only when the value is missing or can't be read. */
  formattedValue?: Maybe<Scalars['String']['output']>;
  /** Get the game session that the statistic is for. */
  gameSession: GameSession;
  /** The name of the statistic. This identifier is unique for each entity type it relates to, e.g a statistic for a lineup. */
  name: Scalars['String']['output'];
  /** The value of the statistic. Use the `DataType` field for deserialization to most common data types. */
  serializedValue?: Maybe<Scalars['String']['output']>;
};

/** Statistics of a game session. This includes all the results of the game session, including team and competitor results. This is includes the base data that is was to calculate the scoring and match results. */
export type GameSessionStatisticsCollection = {
  /** Get the statistics items relating to the game session competitor results. */
  competitorStatistics?: Maybe<CompetitorStatisticsConnection>;
  /** Get the in-game game session that the statistics are for. */
  gameSession: GameSession;
  /** Statistics relating to the game session global results. */
  globalStatistics?: Maybe<GlobalStatisticsConnection>;
  /** Get the statistics items relating to the game session lineup results. */
  lineupStatistics?: Maybe<LineupStatisticsConnection>;
  /** Get the match that the game session statistics are for. */
  match: Match;
};


/** Statistics of a game session. This includes all the results of the game session, including team and competitor results. This is includes the base data that is was to calculate the scoring and match results. */
export type GameSessionStatisticsCollectionCompetitorStatisticsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


/** Statistics of a game session. This includes all the results of the game session, including team and competitor results. This is includes the base data that is was to calculate the scoring and match results. */
export type GameSessionStatisticsCollectionGlobalStatisticsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


/** Statistics of a game session. This includes all the results of the game session, including team and competitor results. This is includes the base data that is was to calculate the scoring and match results. */
export type GameSessionStatisticsCollectionLineupStatisticsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};

/** The game session tag describes information about how to find a a game session, including it's in-game game session ID. */
export type GameSessionTag = {
  /** The in-game game session ID. This is determined by the game and is unique per game session. */
  gameSessionId?: Maybe<Scalars['String']['output']>;
  /** The name of the lobby that the game session is in. This may be null for some game titles. */
  lobbyName?: Maybe<Scalars['String']['output']>;
};

/** Filter by json values set as in-game settings. */
export type GameSettingFilterInput = {
  /** Path to the setting in the json structure. */
  path: Scalars['String']['input'];
  /** Value to filter by. */
  value: Scalars['String']['input'];
};

/**
 * Game specific settings that will be used in the tournament. These settings are unique for each game title and emitted as json.
 *
 * Note that this may in some cases vary throughout the tournament.
 */
export type GameSpecificSettings = {
  /** JSON formatted value holding game-title specific game settings. */
  jsonValue: Scalars['JsonString']['output'];
  /**
   * JSON stored as an escaped string value holding game-title specific game settings.
   * @deprecated Use JsonValue instead.
   */
  value: Scalars['String']['output'];
};

/** A game title. */
export type GameTitle = {
  /**
   * The ID of the game title. This ID is persistent and suitable for programmatic applications.
   * Tip: to find the ID of a game, enable `developer mode` on the platform.
   */
  id: Scalars['UUID']['output'];
  /** The slug of the game title. This identifier might change, so prefer using the ID for programmatic use cases. */
  slug: Scalars['String']['output'];
  /** The public name of the space. */
  title: Scalars['String']['output'];
};

/** Filter by game title. */
export type GameTitleFilterInput = {
  /** List of game titles to filter by. */
  gameTitles: Array<GameIdentifierInput>;
};

/** A connection to a list of items. */
export type GlobalStatisticsConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<GlobalStatisticsEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<GameSessionStatistic>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
};

/** An edge in a connection. */
export type GlobalStatisticsEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: GameSessionStatistic;
};

/** List of hosts of a competition. */
export type Hosts = {
  /** List of space hosts. */
  spaces: Array<Space>;
};

/** Base class for mutation error responses. */
export type IErrorDetails = {
  /** The error that ocurred. See ~/developers/docs/error-codes for details. */
  errorCode: PublicApiErrorCode;
  /** Error code description. */
  errorCodeDescription: Scalars['String']['output'];
  /** Detailed error message. */
  message: Scalars['String']['output'];
};

/**
 * Represents a game account that a user is using to participate in game activities.
 *  Most competition formats, such as a Tournaments etc, require the user to have a game account added to their profile for the corresponding game title.
 */
export type IGameAccount = {
  /**
   * The name this account goes by in the game.
   * What it contains is decided by the game title, so it is not a stable identifier and its format may differ between titles — for League of Legends and Teamfight Tactics it is the Riot ID, for most other titles a bare in-game name. Null when we hold no name for the account.
   */
  displayName?: Maybe<Scalars['String']['output']>;
  /** The game title that this game account is associated with. */
  gameTitle: GameTitle;
  /**
   * The ID that identifies this account outside the platform, unique within the game's own ID domain.
   * Depending on the game title, this ID may often be used in other external APIs or services related to the game title.
   */
  id: Scalars['String']['output'];
  /** The user that this game account belongs to. */
  user: UserProfile;
};

/** A activity that acts as a contribution to a leaderboard, such as tournaments or individual matches etc. */
export type ILeaderboardActivity = {
  /** Whether this activity was picked to be included in the total score in the leaderboard. */
  picked: Scalars['Boolean']['output'];
  /** The calculated score associated with this activity. */
  score: Scalars['Float']['output'];
  /** The type of this activity. */
  type: LeaderboardActivityType;
};

/** A game account on a Riot Games title, which can be addressed by Riot ID. */
export type IRiotGameAccount = {
  /**
   * The name this account goes by in the game.
   * What it contains is decided by the game title, so it is not a stable identifier and its format may differ between titles — for League of Legends and Teamfight Tactics it is the Riot ID, for most other titles a bare in-game name. Null when we hold no name for the account.
   */
  displayName?: Maybe<Scalars['String']['output']>;
  /** The game title that this game account is associated with. */
  gameTitle: GameTitle;
  /**
   * The ID that identifies this account outside the platform, unique within the game's own ID domain.
   * Depending on the game title, this ID may often be used in other external APIs or services related to the game title.
   */
  id: Scalars['String']['output'];
  /**
   * The Riot ID of this account.
   * Null when we hold no Riot ID for it — most commonly a League of Legends account that was linked before Riot retired Summoner Names in 2023 and has not been used since, for which the Riot ID is no longer recoverable.
   */
  riotId?: Maybe<RiotId>;
  /** The user that this game account belongs to. */
  user: UserProfile;
};

/** The tournament context of an entity. For match-specific context, see TournamentMatchContext. */
export type ITournamentContext = {
  /** Reference to the tournament. */
  tournament?: Maybe<Tournament>;
};

/** An image resource. */
export type Image = {
  /** The image height. */
  height: Scalars['Int']['output'];
  /** The url where the image is hosted. */
  url: Scalars['String']['output'];
  /** The image width. */
  width: Scalars['Int']['output'];
};

/** The number of team members is invalid for this competition. */
export type InvalidTeamSize = IErrorDetails & {
  errorCode: PublicApiErrorCode;
  errorCodeDescription: Scalars['String']['output'];
  /** The maximum team size. */
  maxSize?: Maybe<Scalars['Int']['output']>;
  message: Scalars['String']['output'];
  /** The minimum team size. */
  minSize?: Maybe<Scalars['Int']['output']>;
  /** The team size used. */
  teamSize?: Maybe<Scalars['Int']['output']>;
};

export type InviteTeamToTournamentError = ErrorDetails | NotFound;

/**
 * Parameters for inviting a team to a tournament.
 *
 * Pass `socialTeamId` for a tournament played in teams, or one player in `players` for a solo tournament. Which of the two applies follows from the tournament, and passing the other one is rejected rather than ignored.
 */
export type InviteTeamToTournamentInput = {
  /** The player to invite. Required for solo tournaments, and must hold exactly one user ID. */
  players?: InputMaybe<Array<Scalars['UUID']['input']>>;
  /** The team to invite. Required for tournaments played in teams. The team must already exist on Challengermode. */
  socialTeamId?: InputMaybe<Scalars['UUID']['input']>;
  /** The ID of the tournament to invite to. */
  tournamentId: Scalars['UUID']['input'];
};

/** The result of successfully inviting a team to a tournament. */
export type InviteTeamToTournamentResponse = {
  errors?: Maybe<Array<InviteTeamToTournamentError>>;
  /** The ID of the invitation. Inviting the same team again returns this same ID rather than creating a second invitation. */
  invitationId?: Maybe<Scalars['UUID']['output']>;
  /** The invited team, for a tournament played in teams. */
  socialTeamId?: Maybe<Scalars['UUID']['output']>;
  /** The ID of the tournament the invitation is for. */
  tournamentId?: Maybe<Scalars['UUID']['output']>;
  /** The invited player, for a solo tournament. */
  userId?: Maybe<Scalars['UUID']['output']>;
};

export type JoinCupError = ErrorDetails | GameAccountNotLinked | InvalidTeamSize | NotFound | PlayerInOtherTeam;

export type JoinCupInput = {
  /** The ID of the cup to join. */
  cupId: Scalars['UUID']['input'];
  /**
   * The game account IDs of the players to join the cup with.
   * If provided, the authenticated user's own game account must be included.
   *  If not provided, the user will join solo with their primary game account.
   */
  gameAccountIds?: InputMaybe<Array<Scalars['String']['input']>>;
  /** Optional. Place the team in a bucket where it is only matched with teams in the same bucket. */
  teamBucket?: InputMaybe<Scalars['Long']['input']>;
  /** Optional. Team name that the lineup will use throughout the cup. */
  teamName?: InputMaybe<Scalars['String']['input']>;
  /** Optional. External numerical rating of the team. */
  teamRating?: InputMaybe<Scalars['Float']['input']>;
};

/** The response of the join cup mutation, indicating whether the player successfully joined and now has a participation in the cup. */
export type JoinCupResponse = {
  errors?: Maybe<Array<JoinCupError>>;
  /** The user's own participation in a cup. */
  participation?: Maybe<OwnCupParticipation>;
};

export type JoinLadderInput = {
  ladderId: Scalars['UUID']['input'];
};

/** The result of a joining a ladder. */
export type JoinLadderResponse = {
  /** Whether the user signed up to the ladder successfully. */
  success: Scalars['Boolean']['output'];
};

export type JoinLeaderboardError = ErrorDetails | NotFound;

export type JoinLeaderboardInput = {
  /** The ID of the leaderboard to join */
  leaderboardId: Scalars['UUID']['input'];
};

export type JoinLeaderboardResponse = {
  errors?: Maybe<Array<JoinLeaderboardError>>;
  joinLeaderboardSuccess?: Maybe<JoinLeaderboardSuccess>;
};

/** The result of trying to join a leaderboard. */
export type JoinLeaderboardSuccess = {
  /** The leaderboard that was successfully joined. */
  leaderboard: Leaderboard;
};

export type JoinMatchmakingQueueError = GameAccountNotConnected;

export type JoinMatchmakingQueueInput = {
  queueId: Scalars['UUID']['input'];
};

/** The result of a user joining a matchmaking queue. */
export type JoinMatchmakingQueueResponse = {
  /** If successful, the timestamp when the user joined the matchmaking queue. */
  dateJoined?: Maybe<Scalars['DateTime']['output']>;
  errors?: Maybe<Array<JoinMatchmakingQueueError>>;
  /** Whether the user joined the matchmaking queue successfully. */
  success?: Maybe<Scalars['Boolean']['output']>;
};

/** Available methods when applying JSON overrides to an existing json value. */
export type JsonUpdateMethod =
  /** Overrides will be applied as a merge patch, for details of merge behaviour refer to RFC 7386. */
  | 'MERGE'
  /** Overrides will completely overwrite, replacing any existing values with the new ones. */
  | 'REPLACE';

/** A ladder is a competition that ranks players based on their best performances over a set period of time. */
export type Ladder = {
  /** Description of the ladder. */
  description: Scalars['String']['output'];
  /** The time when the ladder ends. */
  endDate: Scalars['DateTime']['output'];
  /** How many matches count towards a user's position in the ladder. */
  matchCount: Scalars['Int']['output'];
  /** The name of the ladder. */
  name: Scalars['String']['output'];
  /**
   * The current placement entries in the ladder.
   * @deprecated Use the `GetPlacementsPage` field instead.
   */
  placements: Array<LadderPlacement>;
  /** The current placement entries in the ladder. `totalCount` counts registered competitors, including any that fail to load, so it is an upper bound on the entries reachable by paging. */
  placementsPage?: Maybe<PlacementsPageConnection>;
  /** The time when the ladder starts. */
  startDate: Scalars['DateTime']['output'];
  /** The current state of the ladder. */
  state: LadderState;
};


/** A ladder is a competition that ranks players based on their best performances over a set period of time. */
export type LadderPlacementsPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
};

/** A match that the player participated in, that is associated with a specific Ladder. The results of the match may count towards their placement in the ladder. */
export type LadderMatch = {
  /** Whether the match counts towards the placement in the ladder. If this is false, player likely played other games with higher scores that are included in their placement. */
  includedInScoring: Scalars['Boolean']['output'];
  /** The score of the match. */
  score: Scalars['Float']['output'];
};

/** A users placement in a ladder. */
export type LadderPlacement = {
  /**
   * The in-game game account id of the corresponding user.
   *
   * Since this is game-title specific the format might vary.
   */
  gameAccountId: Scalars['String']['output'];
  /**
   * The list of matches that counts towards this placement.
   * @deprecated Use GetMatchesPageAsync instead.
   */
  matches: Array<LadderMatch>;
  /** The list of matches that counts towards this placement. */
  matchesPage?: Maybe<MatchesPageConnection>;
  /** The 1-indexed placement in the ladder. */
  placement: Scalars['Int']['output'];
  /** The score of this placement, accumulated from the matches that counts towards the placement. */
  score: Scalars['Float']['output'];
  /** The user profile of this placement. */
  user: UserProfile;
};


/** A users placement in a ladder. */
export type LadderPlacementMatchesArgs = {
  includeNonContributing?: Scalars['Boolean']['input'];
};


/** A users placement in a ladder. */
export type LadderPlacementMatchesPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  includeNonContributing?: Scalars['Boolean']['input'];
};

/** The state of a ladder. */
export type LadderState =
  /** Ladder is cancelled. */
  | 'CANCELLED'
  /** Finished collecting results and setting the final positions. */
  | 'FINISHED'
  /** Ladder is created but not yet joinable. */
  | 'NEW'
  /** Ladder is open and joinable, but not started. */
  | 'OPEN'
  /** Running and collecting game results. */
  | 'RUNNING'
  | 'UNKNOWN';

/** Search parameters for searching ladders for a specific game title. */
export type LaddersForGameInput = {
  /** The slug of the target game title, for example `lol`. */
  gameSlug: Scalars['String']['input'];
};

/** Search parameters for searching tournaments for a specific Space. */
export type LaddersForSpaceInput = {
  /** The ID of the target space. */
  spaceId: Scalars['UUID']['input'];
};

/** A leaderboard is an asynchronous competition format that ranks players based on their best performances over a set period of time. */
export type Leaderboard = {
  /** Description of the leaderboard. */
  description: Scalars['String']['output'];
  /** The time when the leaderboard ends. */
  endDate: Scalars['DateTime']['output'];
  /** The ID of the leaderboard. */
  id: Scalars['UUID']['output'];
  /** The name of the leaderboard. */
  name: Scalars['String']['output'];
  /** The participants and their entries in the leaderboard, filtered by placement status. Defaults to `PLACED`, so without a filter this returns only ranked participants and can be fewer than `totalParticipantCount`; pass `filter: ALL` to page through everyone. Banned participants are never returned by any filter. Whether an unplaced participant is only registered or has played but is not yet ranked can be told apart via `placement`, `score`, and `totalActivitiesCount`. */
  participants?: Maybe<ParticipantsConnection>;
  /** Number of participants that have a placement in the leaderboard, i.e. they have recorded enough activities to be ranked. */
  placedParticipantCount: Scalars['Int']['output'];
  /** The settings for this leaderboard, including scoring settings and restrictions. */
  settings: LeaderboardSettings;
  /** The time when the leaderboard starts. */
  startDate: Scalars['DateTime']['output'];
  /** The current state of the leaderboard. */
  state: LeaderboardState;
  /** Total number of participants in the leaderboard, both placed and unplaced. Banned participants are excluded. */
  totalParticipantCount: Scalars['Int']['output'];
  /** Number of participants without a placement, i.e. those that are just registered or have not yet recorded enough activities to get a placement (see `settings.minContributions`). */
  unplacedParticipantCount: Scalars['Int']['output'];
};


/** A leaderboard is an asynchronous competition format that ranks players based on their best performances over a set period of time. */
export type LeaderboardParticipantsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  filter?: LeaderboardParticipantFilter;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};

/** A activity that acts as a contribution to a leaderboard. */
export type LeaderboardActivity = ILeaderboardActivity & {
  /** Whether this activity was picked to be included in the total score in the leaderboard. */
  picked: Scalars['Boolean']['output'];
  /** The calculated score associated with this activity. */
  score: Scalars['Float']['output'];
  type: LeaderboardActivityType;
};

/** The type of activity contributing to a leaderboard. */
export type LeaderboardActivityType =
  /** A contribution from participating in a tournament. */
  | 'TOURNAMENT'
  /** The type of this activity is not specified. */
  | 'UNSPECIFIED';

/** Represents a participant in a leaderboard and contains their score and placement in the leaderboard. A participant can be either a single user or a team; use the `... on` syntax to query subtypes. */
export type LeaderboardParticipant = {
  /** List of all activities related to this participation. */
  allActivities?: Maybe<AllActivitiesConnection>;
  /** Whether the participant is banned from the leaderboard. */
  banned: Scalars['Boolean']['output'];
  /** If the user is banned in the leaderboard, the time at which they were banned. */
  bannedAt?: Maybe<Scalars['DateTime']['output']>;
  /** Formatted string representing the participant's current score in the leaderboard. Suitable for visualizing. */
  displayScore: Scalars['String']['output'];
  /** The leaderboard that this entry belongs to. */
  leaderboard: Leaderboard;
  /** List of activities that was picked to contribute to total score and placement in the leaderboard. */
  pickedActivities: Array<ILeaderboardActivity>;
  /** Whether the participant has a placement in the leaderboard. False while they are only registered or have not yet recorded enough activities to be ranked (see `leaderboard.settings.minContributions`). */
  placed: Scalars['Boolean']['output'];
  /** The participant's current placement in the leaderboard. 1-indexed, null if they have no placement yet. */
  placement?: Maybe<Scalars['Int']['output']>;
  /** Whether the participant is a team or a solo user. Note that if a single user is playing representing a persistent team, the their participation is considered as a team participation. */
  playingAsTeam: Scalars['Boolean']['output'];
  /** Whether the participant is playing solo. */
  playingSolo: Scalars['Boolean']['output'];
  /** The participant's current score in the leaderboard. Null if they have no score yet. */
  score?: Maybe<Scalars['Float']['output']>;
  /** The total number of activities this participant has that are related to this leaderboard. */
  totalActivitiesCount: Scalars['Int']['output'];
};


/** Represents a participant in a leaderboard and contains their score and placement in the leaderboard. A participant can be either a single user or a team; use the `... on` syntax to query subtypes. */
export type LeaderboardParticipantAllActivitiesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};

/** Selects which participants to return based on whether they have a placement in the leaderboard. */
export type LeaderboardParticipantFilter =
  /** All participants: those with a placement first (ordered by placement), followed by participants without a placement (ordered by score). */
  | 'ALL'
  /** Only participants that have a placement, i.e. they have recorded enough activities to be ranked. */
  | 'PLACED'
  /** Only participants without a placement, i.e. those that are just registered or have not yet recorded enough activities to get a placement (see `leaderboard.settings.minContributions`). */
  | 'UNPLACED';

/** Settings for a leaderboard, such as scoring rules etc. */
export type LeaderboardSettings = {
  /** The maximum number of scoring contributions (e.g games) that will be counted towards your final leaderboard placement. */
  maxContributions: Scalars['Int']['output'];
  /** The minimum number of scoring contributions (e.g games) required to be placed in the leaderboard. */
  minContributions: Scalars['Int']['output'];
  /** Restrictions that users must meet to be eligible to participate in the leaderboard. */
  restrictions?: Maybe<CompetitionRestrictions>;
};

/** The state of a leaderboard. */
export type LeaderboardState =
  /** Leaderboard is cancelled. */
  | 'CANCELLED'
  /** Finished collecting results and setting the final positions. */
  | 'FINISHED'
  /** Leaderboard is created but not yet joinable. */
  | 'NEW'
  /** Leaderboard is open and joinable, but not started. */
  | 'OPEN'
  /** Running and collecting game results. */
  | 'RUNNING'
  | 'UNKNOWN';

/** A team participating in a leaderboard. */
export type LeaderboardTeam = LeaderboardParticipant & {
  /** List of all activities related to this participation. */
  allActivities?: Maybe<AllActivitiesConnection>;
  /** Whether the participant is banned from the leaderboard. */
  banned: Scalars['Boolean']['output'];
  /** If the user is banned in the leaderboard, the time at which they were banned. */
  bannedAt?: Maybe<Scalars['DateTime']['output']>;
  /** Formatted string representing the participant's current score in the leaderboard. Suitable for visualizing. */
  displayScore: Scalars['String']['output'];
  /** The leaderboard that this entry belongs to. */
  leaderboard: Leaderboard;
  /** The team members' user profiles. */
  members: Array<UserProfile>;
  /** List of activities that was picked to contribute to total score and placement in the leaderboard. */
  pickedActivities: Array<ILeaderboardActivity>;
  /** Whether the participant has a placement in the leaderboard. False while they are only registered or have not yet recorded enough activities to be ranked (see `leaderboard.settings.minContributions`). */
  placed: Scalars['Boolean']['output'];
  /** The participant's current placement in the leaderboard. 1-indexed, null if they have no placement yet. */
  placement?: Maybe<Scalars['Int']['output']>;
  playingAsTeam: Scalars['Boolean']['output'];
  playingSolo: Scalars['Boolean']['output'];
  /** The participant's current score in the leaderboard. Null if they have no score yet. */
  score?: Maybe<Scalars['Float']['output']>;
  /** The total number of activities this participant has that are related to this leaderboard. */
  totalActivitiesCount: Scalars['Int']['output'];
};


/** A team participating in a leaderboard. */
export type LeaderboardTeamAllActivitiesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};

/** A contribution from participating in a tournament. */
export type LeaderboardTournamentActivity = ILeaderboardActivity & {
  /** The lineup that played for this contribution. */
  lineup: TournamentLineup;
  /** Whether this activity was picked to be included in the total score in the leaderboard. */
  picked: Scalars['Boolean']['output'];
  /** The calculated score associated with this activity. */
  score: Scalars['Float']['output'];
  /** The tournament this contribution comes from. */
  tournament: Tournament;
  type: LeaderboardActivityType;
};

/** A solo user who is participating in the leaderboard. */
export type LeaderboardUser = LeaderboardParticipant & {
  /** List of all activities related to this participation. */
  allActivities?: Maybe<AllActivitiesConnection>;
  /** Whether the participant is banned from the leaderboard. */
  banned: Scalars['Boolean']['output'];
  /** If the user is banned in the leaderboard, the time at which they were banned. */
  bannedAt?: Maybe<Scalars['DateTime']['output']>;
  /** Formatted string representing the participant's current score in the leaderboard. Suitable for visualizing. */
  displayScore: Scalars['String']['output'];
  /** The leaderboard that this entry belongs to. */
  leaderboard: Leaderboard;
  /** List of activities that was picked to contribute to total score and placement in the leaderboard. */
  pickedActivities: Array<ILeaderboardActivity>;
  /** Whether the participant has a placement in the leaderboard. False while they are only registered or have not yet recorded enough activities to be ranked (see `leaderboard.settings.minContributions`). */
  placed: Scalars['Boolean']['output'];
  /** The participant's current placement in the leaderboard. 1-indexed, null if they have no placement yet. */
  placement?: Maybe<Scalars['Int']['output']>;
  playingAsTeam: Scalars['Boolean']['output'];
  playingSolo: Scalars['Boolean']['output'];
  /** The participant's current score in the leaderboard. Null if they have no score yet. */
  score?: Maybe<Scalars['Float']['output']>;
  /** The total number of activities this participant has that are related to this leaderboard. */
  totalActivitiesCount: Scalars['Int']['output'];
  /** The user's profile. */
  user: UserProfile;
};


/** A solo user who is participating in the leaderboard. */
export type LeaderboardUserAllActivitiesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};

/** A connection to a list of items. */
export type LeaderboardsConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<LeaderboardsEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<OwnLeaderboardParticipation>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type LeaderboardsEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: OwnLeaderboardParticipation;
};

export type LeaveCupError = CantLeaveRunningCup | NotFound;

export type LeaveCupInput = {
  /** Optional. If true the user or team will be allowed to forfeit, leaving a running cup. */
  confirmLeaveRunningCup?: Scalars['Boolean']['input'];
  /** The ID of the cup to leave. */
  cupId: Scalars['UUID']['input'];
};

export type LeaveCupResponse = {
  errors?: Maybe<Array<LeaveCupError>>;
  success?: Maybe<Scalars['Boolean']['output']>;
};

export type LeaveLadderInput = {
  ladderId: Scalars['UUID']['input'];
};

/** The result of a user leaving a ladder. */
export type LeaveLadderResponse = {
  /** Whether the user successfully left the ladder. */
  success: Scalars['Boolean']['output'];
};

export type LeaveLeaderboardError = ErrorDetails | NotFound;

export type LeaveLeaderboardInput = {
  /** The ID of the leaderboard to leave */
  leaderboardId: Scalars['UUID']['input'];
};

export type LeaveLeaderboardResponse = {
  errors?: Maybe<Array<LeaveLeaderboardError>>;
  leaveLeaderboardSuccess?: Maybe<LeaveLeaderboardSuccess>;
};

/** Leaderboard leave action success response. */
export type LeaveLeaderboardSuccess = {
  /** The leaderboard that was left. */
  leaderboard: Leaderboard;
};

export type LeaveMatchmakingQueueInput = {
  queueId: Scalars['UUID']['input'];
};

/** The result of a user leaving a matchmaking queue. */
export type LeaveMatchmakingQueueResponse = {
  /** Whether the user successfully left the matchmaking queue. */
  success: Scalars['Boolean']['output'];
};

export type LeaveTournamentInput = {
  tournamentId: Scalars['UUID']['input'];
};

/** The result of a user leaving a tournament. */
export type LeaveTournamentResponse = {
  /** Whether the user successfully left the tournament. */
  success: Scalars['Boolean']['output'];
};

/** A statistic which is part of a lineup result. */
export type LineupStatistic = Statistic & {
  dataType: StatisticDataType;
  /** The display name of the statistic. This is a human readable name for the statistic. */
  displayName?: Maybe<Scalars['String']['output']>;
  /** The statistic's value ready to show to a user. Prefer this over `serializedValue` for display: it returns a clean, human-readable string for every value type, and when the game has configured a score format (e.g. a currency or time style for match scores) that formatting is already applied here. Falls back to the plain value when no special format applies. Null only when the value is missing or can't be read. */
  formattedValue?: Maybe<Scalars['String']['output']>;
  /** Get the match lineup that the statistic is for. */
  lineup: MatchLineup;
  /** The name of the statistic. This identifier is unique for each entity type it relates to, e.g a statistic for a lineup. */
  name: Scalars['String']['output'];
  /** The value of the statistic. Use the `DataType` field for deserialization to most common data types. */
  serializedValue?: Maybe<Scalars['String']['output']>;
};

/** A connection to a list of items. */
export type LineupStatisticsConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<LineupStatisticsEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<LineupStatistic>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
};

/** An edge in a connection. */
export type LineupStatisticsEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: LineupStatistic;
};

/** A connection to a list of items. */
export type LineupsConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<LineupsEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<CompetitionLineup>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type LineupsEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: CompetitionLineup;
};

/** List of resources related to a competition, such as links to an overview page or image resources. */
export type Links = {
  /** Competition banner image. */
  banner?: Maybe<Image>;
  /** Competition logo image. */
  logo?: Maybe<Image>;
  /** Link to the competition's overview page. */
  overviewUrl: Scalars['String']['output'];
  /** Competition thumbnail image. */
  thumbnail?: Maybe<Image>;
};


/** List of resources related to a competition, such as links to an overview page or image resources. */
export type LinksBannerArgs = {
  size?: BannerSize;
};


/** List of resources related to a competition, such as links to an overview page or image resources. */
export type LinksLogoArgs = {
  size?: LogoSize;
};


/** List of resources related to a competition, such as links to an overview page or image resources. */
export type LinksThumbnailArgs = {
  size?: ThumbnailSize;
};

/** The game session tag describes information about how to find a a game session, including it's in-game game session ID. */
export type LobbyInformation = {
  /** The in-game game session ID. This is determined by the game and is unique per game session. */
  gameSessionId?: Maybe<Scalars['String']['output']>;
  /** The name of the lobby that the game session is in. This may be null for some game titles. */
  lobbyName?: Maybe<Scalars['String']['output']>;
};

/** The size of a thumbnail image */
export type LogoSize =
  /** 256 * 256 */
  | 'EXTRA_LARGE'
  /** 128 * 128 */
  | 'LARGE'
  /** 64 * 64 */
  | 'MEDIUM'
  /** 32 * 32 */
  | 'SMALL';

/** Represents a League of Legends game account that a user is using to participate in LoL competition activities. */
export type LolGameAccount = IGameAccount & IRiotGameAccount & {
  /**
   * The name this account goes by in the game.
   * What it contains is decided by the game title, so it is not a stable identifier and its format may differ between titles — for League of Legends and Teamfight Tactics it is the Riot ID, for most other titles a bare in-game name. Null when we hold no name for the account.
   */
  displayName?: Maybe<Scalars['String']['output']>;
  /** The game title that this game account is associated with. */
  gameTitle: GameTitle;
  /**
   * The ID that identifies this account outside the platform, unique within the game's own ID domain.
   * Depending on the game title, this ID may often be used in other external APIs or services related to the game title.
   */
  id: Scalars['String']['output'];
  /** The League of Legends game realm this summoner is for. */
  realm: LolGameRealm;
  /**
   * The Riot ID of this account.
   * Null when we hold no Riot ID for it — most commonly a League of Legends account that was linked before Riot retired Summoner Names in 2023 and has not been used since, for which the Riot ID is no longer recoverable.
   */
  riotId?: Maybe<RiotId>;
  /** The user that this game account belongs to. */
  user: UserProfile;
};

/** Represents a League of Legends game realm. */
export type LolGameRealm =
  /** Brazilian League of Legends realm. */
  | 'BR'
  /** European Nordic & East League of Legends realm. */
  | 'EUNE'
  /** European West League of Legends realm. */
  | 'EUW'
  /** Global League of Legends realm, used for cross-region services. */
  | 'GLOBAL'
  /** Japanese League of Legends realm. */
  | 'JP'
  /** Korean League of Legends realm. */
  | 'KR'
  /** Latin America North League of Legends realm. */
  | 'LAN'
  /** Latin America South League of Legends realm. */
  | 'LAS'
  /** Middle East League of Legends realm. */
  | 'ME'
  /** North American League of Legends realm. */
  | 'NA'
  /** Oceanian League of Legends realm. */
  | 'OCE'
  /** Public Beta Environment for League of Legends, used for testing. */
  | 'PBE'
  /** Philippine League of Legends realm. */
  | 'PH'
  /** Russian League of Legends realm. */
  | 'RU'
  /** Singaporean League of Legends realm. */
  | 'SG'
  /** Thai League of Legends realm. */
  | 'TH'
  /** Turkish League of Legends realm. */
  | 'TR'
  /** Taiwanese League of Legends realm. */
  | 'TW'
  /** Unknown or unspecified League of Legends realm. */
  | 'UNKNOWN'
  /** Vietnamese League of Legends realm. */
  | 'VN';

/** A match, either standalone or part of a larger competition format such as a tournament. */
export type Match = {
  /** The competition context of the match. */
  context: CompetitionContext;
  /** The in-game game session corresponding to this match. */
  gameSession: GameSession;
  /**
   * Information about how to find a a game session, including it's in-game game session ID.
   * @deprecated Use GameSession instead.
   */
  gameSessionTag: GameSessionTag;
  /** The unique identifier of the match. */
  id: Scalars['UUID']['output'];
  /** The list of lineups in the match. */
  lineups: Array<MatchLineup>;
  /** If not set to 0, players must join the in-game lobby during this period to avoid losing on walkover. */
  maximumGoToGameMinutes: Scalars['Int']['output'];
  /**
   * Numbers of minutes the players have to go to the match lobby after the match starts.
   * If set to 0 the match will start without players going to the match screen.
   */
  maximumLobbyMinutes: Scalars['Int']['output'];
  /** The public name of the match. */
  name: Scalars['String']['output'];
  /** The results of the match. */
  results: MatchResults;
  /** The current state of the match. */
  state: MatchState;
  /** Statistics for this match, including game session statistics. */
  statistics: MatchStatisticsCollection;
  /**
   * The tournament context of the match, if the match is part of a tournament.
   * @deprecated Use CompetitionContext instead.
   */
  tournamentContext?: Maybe<TournamentMatchContext>;
};

/** A lineup is one or many players playing together in this match. */
export type MatchLineup = {
  /** The lineup name. */
  lineupName: Scalars['String']['output'];
  /** The members in this match lineup. */
  members: Array<MatchMember>;
  /** Whether the lineup missed the ready check. */
  missedReadyCheck: Scalars['Boolean']['output'];
  /** The lineup number, 0-indexed. */
  number: Scalars['Int']['output'];
  /**
   * If determined, the 1-indexed placement of the lineup in the match. 1 corresponds to first place.
   * @deprecated Use MatchResult instead.
   */
  placement?: Maybe<Scalars['Int']['output']>;
  /**
   * If determined, the resulting position of the lineup in the match.
   * @deprecated Use MatchResult instead.
   */
  position?: Maybe<Scalars['Int']['output']>;
  /**
   * If determined, the resulting score of the lineup in the match.
   * @deprecated Use MatchResult instead.
   */
  score?: Maybe<Scalars['Int']['output']>;
  /** Get statistics corresponding to this lineup. */
  statistics?: Maybe<StatisticsConnection>;
};


/** A lineup is one or many players playing together in this match. */
export type MatchLineupStatisticsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};

/** A member of a match lineup. */
export type MatchMember = {
  /** Whether the user has confirmed their participation in the match. */
  confirmedParticipation: Scalars['Boolean']['output'];
  /** The competition context for the memeber, e.g the match and their lineup etc. */
  context: CompetitionContext;
  /**
   * The in-game game account id of the member.
   *
   * Since this is game-title specific the format might vary.
   */
  gameAccountId: Scalars['String']['output'];
  /** Get statistics corresponding to this lineup. */
  statistics?: Maybe<StatisticsConnection>;
  /** The user profile of this member. */
  user: UserProfile;
};


/** A member of a match lineup. */
export type MatchMemberStatisticsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};

/** Represents match results, such as score and position, associated with a user or lineup within a competition. */
export type MatchResult = {
  /** The competition context of the result, e.g the match, which team it belongs to etc. */
  context: CompetitionContext;
  /** Whether the score is final, propagating the competition. */
  final: Scalars['Boolean']['output'];
  /** Score rendered as a display string. When the game has an active value format configured (or pinned on this match), prefix + decimal-scaled body + suffix is applied — i18n-key prefix/suffix are resolved server-side against the backend translation pack (English today). Otherwise the raw integer is returned as an invariant string so consumers don't need to fall back to `score` for un-formatted matches. Null only when there is no score (e.g. unresolved) or when the score is not a measured value (tournament series). */
  formattedScore?: Maybe<Scalars['String']['output']>;
  /**
   * The lineup number that the result belongs to. A user is always assigned a team number, even if they are playing solo.
   * See TournamentMatchContext for additional info. 0-indexed.
   */
  lineupNumber: Scalars['Int']['output'];
  /** If determined, the 1-indexed placement of the lineup in the match. 1 corresponds to first place. Derived from the match outcome, so an abandoned or disqualified lineup is placed last even in a walkover with no games played. */
  placement?: Maybe<Scalars['Int']['output']>;
  /**
   * If determined, the resulting position of the lineup in the match. Deprecated: use the 1-indexed `placement`. `position` has mixed indexing — 0-indexed in tournament lineup results, 1-indexed in versus results and in game lineup results.
   * @deprecated Use the 1-indexed `placement` instead. `position` has mixed (0-/1-) indexing across result types.
   */
  position?: Maybe<Scalars['Int']['output']>;
  /** The score value. */
  score?: Maybe<Scalars['Int']['output']>;
  /** Reference to the value-format spec that applies to this match score. Non-null only when the match resolved with a pinned format (or the game currently has one configured) AND the format is active (carries at least one of decimal places, prefix, suffix). Tournament matches always return null (series-win counts). */
  scoreFormatId?: Maybe<Scalars['UUID']['output']>;
};

/** Represents the results of a match or match series. */
export type MatchResults = {
  /** Whether the match ended in a draw. */
  draw: Scalars['Boolean']['output'];
  /** Whether the results are final and will propagate within the competition. */
  final: Scalars['Boolean']['output'];
  /** The results of the each of lineups in the match. */
  lineupResults: Array<MatchResult>;
};

/** A series of matches between the same lineups or players, typically describing when a competition has a best-of-N setup. If a match is cancelled, a match series can be extended with additional matches. */
export type MatchSeries = {
  /** The best-of setting used for this match series. For example, "best of 3" means that the first team to win 2 matches wins the match series. */
  bestOf: Scalars['Int']['output'];
  /** The competition context of the match series. */
  context: CompetitionContext;
  /**
   * Specific game settings used for this match series. This can differ from the default game settings configured on the tournament.
   * @deprecated Use game specific settings instead.
   */
  gameSessionSettings?: Maybe<Scalars['JSON']['output']>;
  /**
   * Specific game settings used for this match series. This can differ from the default game settings configured on the tournament.
   * @deprecated Use GameSessionSettings instead.
   */
  gameSettings?: Maybe<GameSpecificSettings>;
  id: Scalars['UUID']['output'];
  labels: Array<TournamentNodeLabel>;
  /** The number of lineups in each match of the match series. */
  lineupCount: Scalars['Int']['output'];
  /** List of lineups in the match series. */
  lineups: Array<Maybe<TournamentLineup>>;
  /** Ordered list of matches in this match series. */
  matches: Array<Match>;
  /** The ordinal number of the match series in the tournament. */
  ordinal: Scalars['Int']['output'];
  /** The results of the match series. */
  results: MatchResults;
  /** The scheduled start time of the first match of the series. May be null. */
  scheduledStartTimeAt?: Maybe<Scalars['DateTime']['output']>;
  /** The time when the match series started. Null if the match series has not started yet. */
  startedAt?: Maybe<Scalars['DateTime']['output']>;
  /** The current state of the match series. */
  state: MatchSeriesState;
  /** The streams covering this series. */
  streams: Array<Stream>;
  title: Scalars['String']['output'];
  /**
   * The tournament that this match series is a part of.
   * @deprecated Use Context instead.
   */
  tournament: Tournament;
};


/** A series of matches between the same lineups or players, typically describing when a competition has a best-of-N setup. If a match is cancelled, a match series can be extended with additional matches. */
export type MatchSeriesMatchesArgs = {
  includeFailed?: Scalars['Boolean']['input'];
};

/** A connection to a list of items. */
export type MatchSeriesPageConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<MatchSeriesPageEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<MatchSeries>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
};

/** An edge in a connection. */
export type MatchSeriesPageEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: MatchSeries;
};

/** The state of a match series. */
export type MatchSeriesState =
  /** The match series is completed and the result of this match has been decided. */
  | 'COMPLETED'
  /** The result of this match was discarded, and "no opponent" was propagated. */
  | 'NULLIFIED'
  /** The match series is paused. If the match involves several games, there may be some time in between each game (to allow for player substitutions, short breaks etc). */
  | 'PAUSED'
  /** The match series is currently running and some matches have been created. */
  | 'RUNNING'
  | 'UNKNOWN'
  /** The match series has been created and some "parameters" (game settings, teams) are known. Playing has not yet begun, either because parameters are missing or because it needs to be started manually. */
  | 'WAITING';

/** A Stream which covers a MatchSeries in a Tournament. */
export type MatchSeriesStream = Stream & {
  /** The broadcast that this stream is a part of. */
  broadcast: Broadcast;
  matchSeries: MatchSeries;
  type: StreamType;
};

/** The state of a match. */
export type MatchState =
  /** The match series was cancelled, either because not enough players joined or because an admin cancelled it. */
  | 'CANCELLED'
  /** The match series is completed and results have been propagated. */
  | 'COMPLETED'
  /** The match series is created and is in a lobby state where players are joining. */
  | 'LOBBY'
  /** The match series is running and one or more matching have been created. */
  | 'RUNNING'
  /** All players have joined and the first match in the match series is starting. In some cases admins may force-start a match series. */
  | 'STARTING'
  | 'UNKNOWN';

/** Statistics of a match, including the statistics of it's corresponding in-game session. */
export type MatchStatisticsCollection = {
  /** Statistics for the corresponding in-game session. */
  gameSessionStatistics: GameSessionStatisticsCollection;
  /** Get the match that the game session statistics are for. */
  match: Match;
};

/** A connection to a list of items. */
export type MatchesPageConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<MatchesPageEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<LadderMatch>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
};

/** An edge in a connection. */
export type MatchesPageEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: LadderMatch;
};

/**
 * An offer for an available match or tournament, resulting from a matching in a matchmaking queue.
 *
 * The user should be prompted to either accept or decline the offer. If enough players accept, the offer then points to the competition (e.g tournament) that is created as a result.
 */
export type MatchmakingOffer = {
  /** The number of people that has accepted this offer. */
  acceptedParticipantCount: Scalars['Int']['output'];
  /** The match that can be created when the offer is accepted by all. */
  match?: Maybe<Match>;
  /** Total number of people that needs to accept the offer. */
  participantCount: Scalars['Int']['output'];
  queue?: Maybe<MatchmakingQueue>;
  /** The offer needs to be accepted by. */
  responseDeadlineAt: Scalars['DateTime']['output'];
  /** The state of this offer, when this is Open the offer needs to be accepted. */
  state: MatchmakingOfferState;
  /** The tournament that can be created when the offer is accepted by all. */
  tournament?: Maybe<Tournament>;
};

/** The state of a matchmaking offer. Open, Accepted and Playing are considered active states and will generally include the offer in ongoing active offer listings. */
export type MatchmakingOfferState =
  /** The offer has been accepted and a competition is being created. */
  | 'ACCEPTED'
  /** The offer is completed and the competition has been concluded. */
  | 'COMPLETED'
  /** The offer has failed and users have been requeued into the matchmaking queue. */
  | 'FAILED'
  /** The offer is open and the users need to either accept or decline. */
  | 'OPEN'
  /** The corrpesonding competition has been created and the users are playing. */
  | 'PLAYING';

/** A match or tournament matchmaking queue. */
export type MatchmakingQueue = {
  /** Description of the queue. */
  description?: Maybe<Scalars['String']['output']>;
  /** The matchmaking queue unique identifier. */
  id: Scalars['UUID']['output'];
  idSuffix?: Maybe<Scalars['String']['output']>;
  /** Queue logo image. */
  logo?: Maybe<Image>;
  /** The public name of the queue. */
  name: Scalars['String']['output'];
  /** Whether the queue is open for users to join. */
  open: Scalars['Boolean']['output'];
  /** The current users participation in the queue. This can be used to render a personal view of the queue. */
  participation?: Maybe<OwnMatchmakingQueueParticipation>;
  /** The type of competitions that the matchmaking queue produces once players are matched together. */
  queueType: MatchmakingQueueType;
  /** The settings of the matchmaking queue, configurable by the organizer. */
  settings: MatchmakingSettings;
  /** Number of users currently in waiting the queue. */
  waitingCount: Scalars['Int']['output'];
};


/** A match or tournament matchmaking queue. */
export type MatchmakingQueueLogoArgs = {
  size?: LogoSize;
};

/** The type of competitions that the matchmaking queue produces once players are matched together. */
export type MatchmakingQueueType =
  /** A standard matchmaking queue where the queue produces invidiual matches. */
  | 'MATCH'
  /**
   * A tournament matchmaking queue where the queue produces tournaments.
   *
   * See `MatchmakingSettings::tournamentQueueSettings` for tournament specific settings.
   */
  | 'TOURNAMENT';

/** The matchmaking rating of a lineup. */
export type MatchmakingRating = {
  /** The rating value. */
  value: Scalars['Float']['output'];
};

/** Various settings related to matchmaking queue, including the game settings. */
export type MatchmakingSettings = {
  gameSessionSettings?: Maybe<Scalars['JSON']['output']>;
  /** In the case of tournament matchmaking queues, the default settings of the resulting tournaments. */
  getTournamentQueueSettings?: Maybe<TournamentSettingsGroup>;
  matchQueueSettings?: Maybe<Scalars['String']['output']>;
};

/** A summary of a user's current matchmaking activity. Can be used to find if the user is currently active in a matchmaking queue or has any active matchmaking offers. */
export type MatchmakingSummary = {
  idSuffix?: Maybe<Scalars['String']['output']>;
  /** Return the matchmaking queue the user is either queueing or participating in a competition as a result of matchmaking. If the user is not part of any matchmaking activity, this will be null. */
  joinedQueue?: Maybe<MatchmakingQueue>;
  /** Lists all active matchmaking offers for the user. Only active offers, that are not concluded or failed, are not included. */
  offers: Array<MatchmakingOffer>;
};

/** Contains information relating to the current user. */
export type Me = {
  /** Search among this user's cups. */
  cups: Array<OwnCupParticipation>;
  /** Get cups which the current user is part of. */
  currentCups: Array<OwnCupParticipation>;
  /** Get user's own leaderboard participations. */
  leaderboards?: Maybe<LeaderboardsConnection>;
  /** Get info about matchmaking queues user is part of */
  matchmaking?: Maybe<MatchmakingSummary>;
  /**
   * Get participation in cups which the current user is part of.
   * @deprecated Use '/me/cups' or '/me/currentCups' instead.
   */
  ownCupParticipation: Array<OwnCupParticipation>;
  /**
   * Get Ladders which the current user is part of.
   * @deprecated Ladders are replaced by `leaderboards` throughout the API.
   */
  ownLadders: Array<Ladder>;
  /**
   * Get get tournament participations for current tournaments.
   * @deprecated Use 'tournaments' instead.
   */
  ownTournamentParticipations: Array<OwnTournamentParticipation>;
  /**
   * Get tournaments which the current user is part of.
   * @deprecated Use GetOwnTournamentParticipations instead.
   */
  ownTournaments: Array<Tournament>;
  /** Get get tournament participations for current tournaments. */
  tournaments?: Maybe<TournamentsConnection>;
  /** The profile of the current user. */
  user: UserProfile;
};


/** Contains information relating to the current user. */
export type MeCupsArgs = {
  descending?: InputMaybe<Scalars['Boolean']['input']>;
  filters: SearchOwnCupsFiltersInput;
  limit?: InputMaybe<Scalars['Int']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
};


/** Contains information relating to the current user. */
export type MeLeaderboardsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


/** Contains information relating to the current user. */
export type MeMatchmakingArgs = {
  filter?: InputMaybe<OwnMatchmakingFilterInput>;
};


/** Contains information relating to the current user. */
export type MeOwnLaddersArgs = {
  filter?: InputMaybe<OwnLaddersInput>;
};


/** Contains information relating to the current user. */
export type MeOwnTournamentParticipationsArgs = {
  filter?: InputMaybe<OwnTournamentsInput>;
};


/** Contains information relating to the current user. */
export type MeOwnTournamentsArgs = {
  filter?: InputMaybe<OwnTournamentsInput>;
};


/** Contains information relating to the current user. */
export type MeTournamentsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<OwnTournamentsInput>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};

/** The result of a multi-team (N vs N) match. */
export type MultiTeamMatchResults = MatchResults & {
  /** Whether the match ended in a draw. */
  draw: Scalars['Boolean']['output'];
  /** Whether the results are final and will propagate within the competition. */
  final: Scalars['Boolean']['output'];
  /** The results of the each of lineups in the match. */
  lineupResults: Array<MatchResult>;
};

export type Mutation = {
  /**
   * Let a user accept a matchmaking offer.
   *
   * If enough players accept they will be part of the resulting competition.
   */
  acceptMatchmakingOffer: AcceptMatchmakingOfferResponse;
  /** Force add credit to a user's subscription. */
  addSubscriptionCorrectionCredit: AddSubscriptionCorrectionCreditResponse;
  /** Allows you to cancel a cup. */
  cancelCup: CancelCupResponse;
  /** Let a user confirm their participation in a tournament match. If the tournament is configured to require this step, failing to confirm participation will result in a walkover. */
  confirmMatchParticipation: ConfirmMatchParticipationResponse;
  /** Let a user confirm their participation in a tournament before the tournament starts. Players that don't confirm their participation will not play in the tournament. */
  confirmTournamentParticipation: ConfirmTournamentParticipationResponse;
  /**
   * Creates a cup as a user or via a BOT user (recommended).
   * The cup can be hosted by a specific space if the user or BOT is a space admin.
   * Simple cups can be created directly using parameters, while complex setups can utilize a pre-created templates.
   */
  createCup: CreateCupResponse;
  /** Force cancel renewal and immediately deactivate a subscription. */
  deactivateSubscription: DeactivateSubscriptionResponse;
  /**
   * Let a user decline a matchmaking offer.
   *
   * Declining an offer will not put them back into the matchmaking queue. If the user times out however, they will be put back into the queue automatically.
   */
  declineMatchmakingOffer: DeclineMatchmakingOfferResponse;
  /** Edit an existing cup. */
  editCup: EditCupResponse;
  /**
   * Invite a team to a tournament, so that they are able to sign up to it.
   *
   * An invitation does not enter the team into the tournament. It clears them to sign up to a tournament that is invite-only; someone on the team still has to sign up, and nothing is added to the bracket until they do.
   *
   * Inviting the same team twice succeeds and returns the first invitation, so retrying is safe.
   *
   * Requires admin rights in the Space hosting the tournament. Grant those before the tournament is created. If the tournament already exists, an organizer must afterwards use Refresh on the host row under Manage > Hosting for the new rights to apply to it.
   */
  inviteTeamToTournament: InviteTeamToTournamentResponse;
  /** Join a cup with a set of players. */
  joinCup: JoinCupResponse;
  /**
   * Let user join a ladder.
   * @deprecated Use leaderboard mutations instead.
   */
  joinLadder: JoinLadderResponse;
  /** Let user join a leaderboard by ID. Note that only some leaderboards require the user joining explicitly to participate in the leaderboard. */
  joinLeaderboard: JoinLeaderboardResponse;
  /** Let a user join a matchmaking queue. */
  joinMatchmakingQueue: JoinMatchmakingQueueResponse;
  /** Leave a cup. */
  leaveCup: LeaveCupResponse;
  /**
   * Let user leave a ladder.
   * @deprecated Use leaderboard mutations instead.
   */
  leaveLadder: LeaveLadderResponse;
  /** Let user leave a leaderboard by ID. */
  leaveLeaderboard: LeaveLeaderboardResponse;
  /** Let a user leave a matchmaking queue. */
  leaveMatchmakingQueue: LeaveMatchmakingQueueResponse;
  /** Let a user leave a tournament. */
  leaveTournament: LeaveTournamentResponse;
  /** Set pre-seeds for tournament lineups. */
  setTournamentPreSeed: SetTournamentPreSeedResponse;
  /** Let a user sign up to a tournament, putting them on the waiting list. */
  signupTournament: SignupTournamentResponse;
  /** Allows you to start a cup directly. */
  startCup: StartCupResponse;
};


export type MutationAcceptMatchmakingOfferArgs = {
  input: AcceptMatchmakingOfferInput;
};


export type MutationAddSubscriptionCorrectionCreditArgs = {
  input: AddSubscriptionCorrectionCreditInput;
};


export type MutationCancelCupArgs = {
  input: CancelCupInput;
};


export type MutationConfirmMatchParticipationArgs = {
  input: ConfirmMatchParticipationInput;
};


export type MutationConfirmTournamentParticipationArgs = {
  input: ConfirmTournamentParticipationInput;
};


export type MutationCreateCupArgs = {
  input: CreateCupInput;
};


export type MutationDeactivateSubscriptionArgs = {
  input: DeactivateSubscriptionInput;
};


export type MutationDeclineMatchmakingOfferArgs = {
  input: DeclineMatchmakingOfferInput;
};


export type MutationEditCupArgs = {
  input: EditCupInput;
};


export type MutationInviteTeamToTournamentArgs = {
  input: InviteTeamToTournamentInput;
};


export type MutationJoinCupArgs = {
  input: JoinCupInput;
};


export type MutationJoinLadderArgs = {
  input: JoinLadderInput;
};


export type MutationJoinLeaderboardArgs = {
  input: JoinLeaderboardInput;
};


export type MutationJoinMatchmakingQueueArgs = {
  input: JoinMatchmakingQueueInput;
};


export type MutationLeaveCupArgs = {
  input: LeaveCupInput;
};


export type MutationLeaveLadderArgs = {
  input: LeaveLadderInput;
};


export type MutationLeaveLeaderboardArgs = {
  input: LeaveLeaderboardInput;
};


export type MutationLeaveMatchmakingQueueArgs = {
  input: LeaveMatchmakingQueueInput;
};


export type MutationLeaveTournamentArgs = {
  input: LeaveTournamentInput;
};


export type MutationSetTournamentPreSeedArgs = {
  input: SetTournamentPreSeedInput;
};


export type MutationSignupTournamentArgs = {
  input: SignupTournamentInput;
};


export type MutationStartCupArgs = {
  input: StartCupInput;
};

/** Resource not found. */
export type NotFound = IErrorDetails & {
  errorCode: PublicApiErrorCode;
  errorCodeDescription: Scalars['String']['output'];
  message: Scalars['String']['output'];
  /** The ID of the resource. */
  resourceId?: Maybe<Scalars['String']['output']>;
};

/** Returns only upcoming and ongoing tournaments. */
export type OpenTournamentSelectorInput = {
  /** Returns only upcoming tournaments that haven't started yet. */
  excludeRunning?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Represents an input field that is optional, utilized to be ablet to explicitly set nullable values. */
export type OptionalInputOfInt32Input = {
  /** The value of the field. */
  value: Scalars['Int']['input'];
};

/** Represents an input field that is optional, utilized to be ablet to explicitly set nullable values. */
export type OptionalInputOfNullableOfDateTimeInput = {
  /** The value of the field. */
  value?: InputMaybe<Scalars['DateTime']['input']>;
};

/** Represents an input field that is optional, utilized to be ablet to explicitly set nullable values. */
export type OptionalInputOfStringInput = {
  /** The value of the field. */
  value: Scalars['String']['input'];
};

/** The user's own participation in a cup. */
export type OwnCupParticipation = {
  /** The cup that the user is participating in. */
  cup?: Maybe<Cup>;
  /**
   * The user's own participation in the current tournament within the cup, in case one is created. If the cup is not for tournaments, this property will be null.
   * @deprecated Use 'tournamentParticipation' instead.
   */
  currentTournamentParticipation?: Maybe<OwnTournamentParticipation>;
  /** Description of whether the user is eligible to join the competition. */
  eligibility?: Maybe<OwnEligibility>;
  /** The team the user is participating in the cup with. */
  ownTeam?: Maybe<CompetitionLineup>;
  /**
   * The user's tournament participation within the cup, if the tournament is created.
   * Null if the tournament is not created, or the cup is configured to create other competition types.
   */
  tournamentParticipation?: Maybe<OwnTournamentParticipation>;
};

/**
 * A summary of whether a user meets the requirements (restrictions) to participate in a competition.
 *
 * If a user is not eligible to play, please refer to the documentation of each unmet restriction to determine a course of action. For example, if the user does not have a game account linked, the user must connect and verify their game account.
 */
export type OwnEligibility = {
  /** Whether the user is eligible to participate in the competition. If false, see the list of unmet restrictions for details. */
  eligible: Scalars['Boolean']['output'];
  idSuffix?: Maybe<Scalars['String']['output']>;
  /** List of restrictions that the user has met. */
  metRestrictions: Array<CompetitionRestriction>;
  /** List of restrictions that the user has not met. Refer to the documentation of each restriction to determine a course of action. Some restrictions may require redirecting the user to Challengermode to meet them. */
  unmetRestrictions: Array<CompetitionRestriction>;
};

/** Filter own ladders to limit the results returned. */
export type OwnLaddersInput = {
  /** Filters the ladders to only for the specified games. */
  gameSlugs?: InputMaybe<Array<Scalars['String']['input']>>;
  /** Filters the ladders to only ongoing or completed. Omit filter for both. */
  onlyOngoing?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Represents a user's own participation in a leaderboard. */
export type OwnLeaderboardParticipation = {
  /** The leaderboard that the user is participating in. */
  leaderboard: Leaderboard;
  /** The leaderboard participation (entry) of this user. */
  participation: LeaderboardParticipant;
  /** The user's profile. */
  user: UserProfile;
};

/** Filter parameters when fetching own matchmaking games for the current user. */
export type OwnMatchmakingFilterInput = {
  /** Filter by game title slug */
  gameSlug: Scalars['String']['input'];
};

/** A users participation in a matchmaking queue. This can be used to render a personal view of the queue. */
export type OwnMatchmakingQueueParticipation = {
  /** The time the user joined the queue. */
  joinedAt?: Maybe<Scalars['DateTime']['output']>;
  /**
   * The users active offers, if any are available.
   *
   * This can both be used to render when a new offer is available and to find the corresponding competition if one has been created (e.g a tournament).
   */
  offer?: Maybe<MatchmakingOffer>;
  /** Whether the user is currently queueing. Note that receiving an offer sets this to false while awaiting the player's answer. If the offer fails, players that accepted it will automatically queue again. */
  queueing: Scalars['Boolean']['output'];
};

/** A user's own participation in a tournament. This can be used to render personal views of a tournament. */
export type OwnTournamentParticipation = {
  /**
   * Whether the user has confirmed their participation in the tournament.
   *
   *  To let the user confirm their participation, use `Mutation::confirmTournamentParticipation`.
   *
   *  For all available actions, refer to `OwnTournamentParticipation::lobbyFeedback`.
   */
  confirmed: Scalars['Boolean']['output'];
  /** The competition context of the user's participation in the tournament. */
  context: CompetitionContext;
  /** The current match user is playing in, if any. */
  currentMatch?: Maybe<Match>;
  /** Description of whether the user is eligible to join the competition. */
  eligibility?: Maybe<OwnEligibility>;
  /** The in-game ID of the player which the current user is participating with in the tournament. This is game-title specific so the format may vary. */
  gameAccountId?: Maybe<Scalars['String']['output']>;
  /** Personalized feedback for the current user, detailing the available actions that the user can currently perform in the tournament e.g sign up to the tournament or confirm their participation. */
  lobbyFeedback: TournamentLobbyFeedback;
  /** Whether the user has a tournament match running. */
  matchRunning: Scalars['Boolean']['output'];
  /** The matchseries that your lineup has played in or is currently playing in. */
  matchseries: Array<MatchSeries>;
  /** Whether the user is currently on the waiting list of the tournament. */
  onWaitingList: Scalars['Boolean']['output'];
  /** Whether the users participation in the tournament is completed. If this is null, the user has upcoming matches. */
  participationComplete: Scalars['Boolean']['output'];
  /** If available, the final placement of the user's lineup in this tournament. This is only available if the tournament is completed. */
  placement?: Maybe<TournamentLineupPlacement>;
  /** Whether the user has signed up for the tournament. */
  signedUp: Scalars['Boolean']['output'];
  /** @deprecated Use CompetitionContext instead. */
  tournament: Tournament;
  /** @deprecated Use CompetitionContext instead. */
  tournamentId: Scalars['UUID']['output'];
  /** Whether the user is currently waiting for their next match. */
  waitingForNextMatch: Scalars['Boolean']['output'];
};

/** Filter own tournaments to limit the results returned. */
export type OwnTournamentsInput = {
  /** Filter to only specified game titles. */
  gameSlugs?: InputMaybe<Array<Scalars['String']['input']>>;
  /** Filters the tournaments to only ongoing or completed. Omit filter for both */
  onlyOngoing?: InputMaybe<Scalars['Boolean']['input']>;
  /** Filter to only specified tournaments. */
  tournamentIds?: InputMaybe<Array<Scalars['UUID']['input']>>;
  /** Filter tournament that ended after specific date (or started in case on ongoing). */
  tournamentsAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

/** Information about pagination in a connection. */
export type PageInfo = {
  /** When paginating forwards, the cursor to continue. */
  endCursor?: Maybe<Scalars['String']['output']>;
  /** Indicates whether more edges exist following the set defined by the clients arguments. */
  hasNextPage: Scalars['Boolean']['output'];
  /** Indicates whether more edges exist prior the set defined by the clients arguments. */
  hasPreviousPage: Scalars['Boolean']['output'];
  /** When paginating backwards, the cursor to continue. */
  startCursor?: Maybe<Scalars['String']['output']>;
};

/** A connection to a list of items. */
export type ParticipantsConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<ParticipantsEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<LeaderboardParticipant>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type ParticipantsEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: LeaderboardParticipant;
};

/** A connection to a list of items. */
export type PlacementsPageConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<PlacementsPageEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<LadderPlacement>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type PlacementsPageEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: LadderPlacement;
};

/** The player is a member of another team. */
export type PlayerInOtherTeam = IErrorDetails & {
  errorCode: PublicApiErrorCode;
  errorCodeDescription: Scalars['String']['output'];
  /** The external game account ID of the player. */
  gameAccountId: Scalars['String']['output'];
  message: Scalars['String']['output'];
};

/** The pre-seed data for a team in a tournament. */
export type PreSeedInput = {
  /** The lineup ID of the team to pre-seed. */
  lineupId: Scalars['UUID']['input'];
  /** The seed value for the team. 1-indexed. This can be used later with manual seeding when the actual seeds are assigned. */
  seed?: InputMaybe<Scalars['Int']['input']>;
};

/** Response for successfully pre-seeding a lineup in a tournament. */
export type PreSeedLineupResponse = {
  /** List of lineup IDs that were successfully pre-seeded. */
  affectedLineupIds: Array<Scalars['UUID']['output']>;
};

export type PublicApiErrorCode =
  | 'ACTION_NOT_ALLOWED'
  | 'ALREADY_JOINED_LADDER'
  | 'APP_DEACTIVATED'
  | 'APP_NOT_APPROVED'
  | 'BAD_ARGUMENTS'
  | 'COMPETITION_STATE_INVALID'
  | 'COUNTRY_INVALID'
  | 'CREATE_USERNAME_FAILED'
  | 'EMAIL_CLAIMED'
  | 'EMAIL_INVALID'
  | 'FEATURE_NOT_ENABLED'
  | 'GAME_ACCOUNT_ALREADY_LINKED'
  | 'GAME_ACCOUNT_NOT_LINKED'
  | 'GAME_INTEGRATION_NOT_CONFIGURED'
  | 'INTERNAL_SERVICE_ERROR'
  | 'INVALID_API_NAME'
  | 'INVALID_API_VERSION'
  | 'INVALID_GAME_SETTINGS'
  | 'INVALID_GAME_STATE'
  | 'INVALID_TEAM_SIZE'
  | 'INVALID_TIME_ZONE_ID'
  | 'MISSING_API_VERSION'
  | 'NOT_FOUND'
  | 'NO_RUNNING_LADDER'
  | 'O_AUTH_ASSERTION_GRANT_PROVIDER_NOT_AUTHORIZED'
  | 'O_AUTH_ASSERTION_MISSING'
  | 'O_AUTH_ASSERTION_VALIDATION_FAILED'
  | 'O_AUTH_CLIENT_NOT_FOUND'
  | 'O_AUTH_TOKEN_EXCHANGE_ERROR'
  | 'O_AUTH_UNSUPPORTED_GRANT_TYPE'
  | 'O_AUTH_USER_CODE_MISSING'
  | 'O_AUTH_USER_CODE_WRONG'
  | 'PLAYER_IN_OTHER_TEAM'
  | 'REGISTRATION_CLOSED'
  | 'REQUEST_TIMEOUT'
  | 'REQUIRED_PARAMTER_NULL_OR_EMPTY'
  | 'RESTRICTION_NOT_MET'
  | 'TEAM_SIZE_NOT_CORRECT'
  | 'TOKEN_EXPIRED'
  | 'TOO_FEW_TEAMS'
  | 'TOURNAMENT_IP_RESTRICTED'
  | 'TOURNAMENT_REQUIRES_RESERVATION'
  | 'TOURNAMENT_STATE_DISALLOWS_ACTION'
  | 'TOURNAMENT_TIER_RESTRICTED'
  | 'UNAUTHORIZED'
  | 'UNKNOWN'
  | 'USER_BANNED'
  | 'VALIDATION_ERROR';

export type Query = {
  /** Get a Broadcast by it's ID. */
  broadcast: Broadcast;
  /** Get a cup by its ID. */
  cup?: Maybe<Cup>;
  /**
   * Search for cups based on search input critera.
   * @deprecated Use 'searchCups' instead.
   */
  cupsForGame?: Maybe<CupsForGameConnection>;
  /** Get a game title. */
  gameTitle: GameTitle;
  /**
   * Get ladder by ID.
   * @deprecated Use leaderboard queries instead.
   */
  ladder: Ladder;
  /**
   * Find ladders in a specific game title.
   * @deprecated Use leaderboard queries instead.
   */
  laddersForGame: Array<Ladder>;
  /**
   * Find ladders in a specific Space.
   * @deprecated Use leaderboard queries instead.
   */
  laddersForSpace: Array<Ladder>;
  /** Get leaderboard by ID. */
  leaderboard: Leaderboard;
  /**
   * Get a match by ID.
   *
   * A match can be part  of a larger competition type such as a tournament or matchmaking queue, or created as a custom game.
   */
  match: Match;
  /** Get a match series by ID. */
  matchSeries: MatchSeries;
  /** Find matchmaking queue by ID. */
  matchmakingQueue?: Maybe<MatchmakingQueue>;
  /** Find match making queues in a specific game title. */
  matchmakingQueuesForGame: Array<MatchmakingQueue>;
  /**
   * Get the authenticated user's profile.
   *
   * This can be used as a starting point to find the activities (e.g. tournaments) the user is participating in.
   */
  me: Me;
  /** Description of whether the user is eligible to join the competition. */
  ownCupEligibility?: Maybe<OwnEligibility>;
  /** Summarizes whether a user meets the requirements to participate in the tournament. */
  ownTournamentEligibility?: Maybe<OwnEligibility>;
  /** Search for cups. */
  searchCups: Array<Cup>;
  /** Get a Space by its slug. */
  space: Space;
  /** Get a team by ID. */
  team: Team;
  /** Get tournament by ID. */
  tournament?: Maybe<Tournament>;
  /** Get tournament lineup by ID. */
  tournamentLineup?: Maybe<TournamentLineup>;
  /** Find tournaments in a specific game title. */
  tournamentsForGame: Array<Tournament>;
  /** Find tournaments in a specific Space. */
  tournamentsForSpace: Array<Tournament>;
  /** Get a user by their user ID, as found on `~/users/<user-id>`. */
  user: UserProfile;
  /** Get the active subscriptions that grant a specific perk to a user. */
  userActiveSubscriptionsByPerk?: Maybe<UserActiveSubscriptionsByPerkResponse>;
};


export type QueryBroadcastArgs = {
  id: Scalars['UUID']['input'];
};


export type QueryCupArgs = {
  id: Scalars['UUID']['input'];
};


export type QueryCupsForGameArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  input: CupsForGameInput;
};


export type QueryGameTitleArgs = {
  game: GameIdentifierInput;
};


export type QueryLadderArgs = {
  ladderId: Scalars['UUID']['input'];
};


export type QueryLaddersForGameArgs = {
  input: LaddersForGameInput;
};


export type QueryLaddersForSpaceArgs = {
  input: LaddersForSpaceInput;
};


export type QueryLeaderboardArgs = {
  id: Scalars['UUID']['input'];
};


export type QueryMatchArgs = {
  matchId: Scalars['UUID']['input'];
};


export type QueryMatchSeriesArgs = {
  matchSeriesId: Scalars['UUID']['input'];
};


export type QueryMatchmakingQueueArgs = {
  queueId: Scalars['UUID']['input'];
};


export type QueryMatchmakingQueuesForGameArgs = {
  gameSlug: Scalars['String']['input'];
};


export type QueryOwnCupEligibilityArgs = {
  input: CanPlayInCupInput;
};


export type QueryOwnTournamentEligibilityArgs = {
  input: CanPlayInTournamentInput;
};


export type QuerySearchCupsArgs = {
  descending?: InputMaybe<Scalars['Boolean']['input']>;
  filters: SearchCupsFiltersInput;
  limit?: InputMaybe<Scalars['Int']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
};


export type QuerySpaceArgs = {
  slug?: InputMaybe<Scalars['String']['input']>;
  space?: InputMaybe<SpaceIdentifierInput>;
};


export type QueryTeamArgs = {
  id: Scalars['UUID']['input'];
};


export type QueryTournamentArgs = {
  tournamentId: Scalars['UUID']['input'];
};


export type QueryTournamentLineupArgs = {
  id: Scalars['UUID']['input'];
};


export type QueryTournamentsForGameArgs = {
  input: TournamentsForGameInput;
};


export type QueryTournamentsForSpaceArgs = {
  input: TournamentsForSpaceInput;
};


export type QueryUserArgs = {
  userId: Scalars['UUID']['input'];
};


export type QueryUserActiveSubscriptionsByPerkArgs = {
  catalogId: Scalars['UUID']['input'];
  perkId: Scalars['UUID']['input'];
  userId: Scalars['UUID']['input'];
};

/** A Riot Games account identifier. Riot retired Summoner Names in 2023, and the Riot ID is how Riot's own APIs have addressed an account since — see https://developer.riotgames.com/apis#account-v1. */
export type RiotId = {
  /** The part of the Riot ID before the '#'. Not unique on its own. */
  gameName: Scalars['String']['output'];
  /** The part of the Riot ID after the '#', without the '#' itself. */
  tagLine: Scalars['String']['output'];
  /** The full Riot ID, in 'gameName#tagLine' form. */
  value: Scalars['String']['output'];
};

/** List of lineups that are going to play or have played in the competition. */
export type Roster = {
  /** If seeded the teams that are playing will be returned, otherwise the list of teams that are ready to play will be returned. */
  lineups?: Maybe<LineupsConnection>;
};


/** List of lineups that are going to play or have played in the competition. */
export type RosterLineupsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};

/** Key timestamps related to the competition, such as registration windows, confirmation windows and scheduled start times. */
export type Schedule = {
  /** When true, teams will automatically be marked as ready (and checked-in if applicable) when they join the competition. */
  automaticReady: Scalars['Boolean']['output'];
  /** Whether the competition requires teams confirm their participation to secure their spot in the competition. */
  confirmationNeeded: Scalars['Boolean']['output'];
  /** When the confirmation window closes. */
  confirmationWindowCloseAt?: Maybe<Scalars['DateTime']['output']>;
  /** Whether the confirmation window is currently open.Determined by the values of ConfirmationNeeded, ConfirmationWindowOpenAt and ConfirmationWindowCloseAt. */
  confirmationWindowOpen: Scalars['Boolean']['output'];
  /** When the confirmation window opens. */
  confirmationWindowOpenAt?: Maybe<Scalars['DateTime']['output']>;
  /** Whether the competition has ended. */
  ended: Scalars['Boolean']['output'];
  /** When the competition ended. */
  endedAt?: Maybe<Scalars['DateTime']['output']>;
  /** When the competition no longer allows players to ready up. If null, the close time is considered open-ended and players may join at any time after the start time. */
  readyWindowCloseAt?: Maybe<Scalars['DateTime']['output']>;
  /** Whether the ready-up window is currently open. Determined by the values of ReadyWindowOpenAt and ReadyWindowCloseAt. */
  readyWindowOpen: Scalars['Boolean']['output'];
  /** When the competition allows players to ready up. If null, the start time is considered open-ended and players may ready up at any point until the close time. */
  readyWindowOpenAt?: Maybe<Scalars['DateTime']['output']>;
  /** When registrations close. If null, the close time is considered open ended. */
  registrationClosesAt?: Maybe<Scalars['DateTime']['output']>;
  /** When registrations open. If null, the registration start time is considered open ended. */
  registrationOpensAt?: Maybe<Scalars['DateTime']['output']>;
  /** Whether the registration window is currently open. Registration refers to the process of signing up i.e registering to a competition.Deternmined by the values of RegistrationOpensAt and RegistrationClosesAt. */
  registrationWindowOpen: Scalars['Boolean']['output'];
  /** When the competition is scheduled to start. */
  scheduledStartTimeAt?: Maybe<Scalars['DateTime']['output']>;
  /** Whether the competition scheduled start time has passed. */
  scheduledStartTimePassed: Scalars['Boolean']['output'];
  /** Whether the competition has started. */
  started: Scalars['Boolean']['output'];
  /** When the competition actually started. */
  startedAt?: Maybe<Scalars['DateTime']['output']>;
};

/** List of available filters for searching for cups for a specific user. */
export type SearchCupsFiltersInput = {
  /** Filter by game title. */
  gameTitleFilter?: InputMaybe<GameTitleFilterInput>;
  /** Filter by space host. */
  spaceFilter?: InputMaybe<SpaceFilterInput>;
  /** Filter by when the cup started. */
  startedAtFilter?: InputMaybe<StartedAtFilterInput>;
  /** Filter by cup state. */
  stateFilter?: InputMaybe<CupStateFilterInput>;
  /** Filter by participating users. */
  userFilter?: InputMaybe<UserFilterInput>;
};

/** List of available filters for searching for cups for a specific user. */
export type SearchOwnCupsFiltersInput = {
  /** Filter by game title. */
  gameTitleFilter?: InputMaybe<GameTitleFilterInput>;
  /** Filter by space host. */
  spaceFilter?: InputMaybe<SpaceFilterInput>;
  /** Filter by when the cup started. */
  startedAtFilter?: InputMaybe<StartedAtFilterInput>;
  /** Filter by cup state. */
  stateFilter?: InputMaybe<CupStateFilterInput>;
};

export type SetTournamentPreSeedError = ErrorDetails | NotFound;

export type SetTournamentPreSeedInput = {
  /** The pre-seed for lineups in the tournament. */
  preSeeds: Array<PreSeedInput>;
};

export type SetTournamentPreSeedResponse = {
  errors?: Maybe<Array<SetTournamentPreSeedError>>;
  preSeedLineupResponse?: Maybe<PreSeedLineupResponse>;
};

/**
 * Parameters for letting a user sign up for a tournament.
 *
 * After they have signed up to the tournament, the user still needs to confirm their participation when the tournament confirmation window opens. Refer to `OwnTournamentParticipation::lobbyFeedback` to see whether the user can confirm their participation.
 */
export type SignupTournamentInput = {
  /** The User IDs of the players who will sign up for the tournament as a team. */
  players: Array<Scalars['UUID']['input']>;
  socialTeamId?: InputMaybe<Scalars['UUID']['input']>;
  /** Optional name of the temporary team that will sign up for the tournament. */
  teamName?: InputMaybe<Scalars['String']['input']>;
  /** The ID of the tournament the player should sign up to. */
  tournamentId: Scalars['UUID']['input'];
};

/** The result of a user signing up to a tournament. */
export type SignupTournamentResponse = {
  errorCode?: Maybe<PublicApiErrorCode>;
  /** Whether the user signed up to the tournament successfully. */
  success: Scalars['Boolean']['output'];
};

/** List of all lineups that signed up for the competition. */
export type Signups = {
  /** The lineups that signed up for this competition. */
  lineups?: Maybe<LineupsConnection>;
};


/** List of all lineups that signed up for the competition. */
export type SignupsLineupsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};

/** A community. */
export type Space = {
  /** Space banner image. */
  banner?: Maybe<Image>;
  /** The list of Broadcasts that are managed through this Space. */
  broadcasts: Array<Broadcast>;
  /** Description of the space. */
  description: Scalars['String']['output'];
  /** Public ID of the space. This is permanent and suitable for automation purposes, e.g creating a competition hosted within a specific space. */
  id: Scalars['UUID']['output'];
  /** Space logo image. */
  logo?: Maybe<Image>;
  /** The public name of the space. */
  name: Scalars['String']['output'];
  /** The slug of the space. */
  slug: Scalars['String']['output'];
  /** Whether the space is verified. */
  verified: Scalars['Boolean']['output'];
};


/** A community. */
export type SpaceBannerArgs = {
  size?: BannerSize;
};


/** A community. */
export type SpaceLogoArgs = {
  size?: LogoSize;
};

/** Filter by Space. */
export type SpaceFilterInput = {
  /** List of spaces to include in filter. */
  spaces: Array<SpaceIdentifierInput>;
};

/** Identifier for a space by either ID or slug. */
export type SpaceIdentifierInput =
  /** The ID of the space, as found in settings. */
  { id: Scalars['UUID']['input']; slug?: never; }
  |  /**
   * The slug of the space, e.g https://challengermode.com/s/{space-slug}.
   * Prefer using ID if you are building a worker or script for automation.
   */
  { id?: never; slug: Scalars['String']['input']; };

export type StartCupError = ErrorDetails;

export type StartCupInput = {
  /** The ID of the cup to start. */
  cupId: Scalars['UUID']['input'];
};

/** Response from starting a cup successfully. */
export type StartCupResponse = {
  /** The cup that was started. */
  cup?: Maybe<Cup>;
  errors?: Maybe<Array<StartCupError>>;
};

/**
 * Filter by start date and time.
 * Allows a maximum of 1 year window.
 * Note that the default window is 30 days if only one side of the range is provided.
 */
export type StartedAtFilterInput = {
  /**
   * Only include cups that started after this date and time.
   * If 'Before' is not provided, 'Before' defaults to 30 days after this date.
   */
  after?: InputMaybe<Scalars['DateTime']['input']>;
  /**
   * Only include cups that started before this date and time.
   * If 'After' is not provided, 'After' defaults to 30 days before this date.
   */
  before?: InputMaybe<Scalars['DateTime']['input']>;
};

/** A single piece of data that is part of a result. Note that the `..` syntax allows you to retrieve subclasses of this type that has relationships to it's corresponding entity. */
export type Statistic = {
  dataType: StatisticDataType;
  /** The display name of the statistic. This is a human readable name for the statistic. */
  displayName?: Maybe<Scalars['String']['output']>;
  /** The statistic's value ready to show to a user. Prefer this over `serializedValue` for display: it returns a clean, human-readable string for every value type, and when the game has configured a score format (e.g. a currency or time style for match scores) that formatting is already applied here. Falls back to the plain value when no special format applies. Null only when the value is missing or can't be read. */
  formattedValue?: Maybe<Scalars['String']['output']>;
  /** The name of the statistic. This identifier is unique for each entity type it relates to, e.g a statistic for a lineup. */
  name: Scalars['String']['output'];
  /** The value of the statistic. Use the `DataType` field for deserialization to most common data types. */
  serializedValue?: Maybe<Scalars['String']['output']>;
};

/** The available data types for statistic items. */
export type StatisticDataType =
  /** The value is a boolean. */
  | 'BOOLEAN'
  /** The value is a decimal. */
  | 'DECIMAL'
  /** The value is a double. */
  | 'DOUBLE'
  /** The value is a integer. */
  | 'INTEGER'
  /** The value is a string. */
  | 'STRING'
  /** The value is of unknown type. */
  | 'UNKNOWN';

/** A connection to a list of items. */
export type StatisticsConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<StatisticsEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<CompetitorStatistic>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
};

/** An edge in a connection. */
export type StatisticsEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: CompetitorStatistic;
};

/** A Stream which covers a something in an event, such as a Match in a Tournament. */
export type Stream = {
  /** The broadcast that this stream is a part of. */
  broadcast: Broadcast;
  type: StreamType;
};

/** Different types of streams target different kinds of entities, such as a stream streaming a MatchSeries in a Tournament. */
export type StreamType =
  | 'MATCH_SERIES'
  | 'UNKNOWN';

export type Subscription = {
  /**
   * Subscribe to a matchmaking queue updates.
   *
   * This data can be used to render a users participation in a matchmaking queue, such as their current queue status and available matchmaking offers.
   */
  matchmakingQueueUpdated: MatchmakingQueue;
  /** Subscribe to updates in a specific space. */
  spaceUpdated: Space;
  /** Subscribe to all tournaments in a specific game title. */
  tournamentForGameUpdated: Tournament;
  /** Subscribe to all tournaments in a specific Space. */
  tournamentForSpaceUpdated: Tournament;
  /**
   * Subscribe to a user's participation in a tournament.
   *
   * This data can be used render the users own participation throughout the tournament, for example if they can perform a specific action on the tournament.
   */
  tournamentParticipationUpdated: TournamentParticipationUpdate;
  /** Subscribe to updates in a specific tournament. */
  tournamentUpdated: Tournament;
};


export type SubscriptionMatchmakingQueueUpdatedArgs = {
  gameSlug?: InputMaybe<Scalars['String']['input']>;
};


export type SubscriptionSpaceUpdatedArgs = {
  slug?: InputMaybe<Scalars['String']['input']>;
  space?: InputMaybe<SpaceIdentifierInput>;
};


export type SubscriptionTournamentForGameUpdatedArgs = {
  gameSlug: Scalars['String']['input'];
};


export type SubscriptionTournamentForSpaceUpdatedArgs = {
  spaceId: Scalars['UUID']['input'];
};


export type SubscriptionTournamentParticipationUpdatedArgs = {
  gameSlug: Scalars['String']['input'];
};


export type SubscriptionTournamentUpdatedArgs = {
  id: Scalars['UUID']['input'];
};

/** A persistent team. */
export type Team = {
  /** The team banner image. */
  banner?: Maybe<Image>;
  /** The public description of the team. */
  description: Scalars['String']['output'];
  /** The ID of the team. */
  id: Scalars['UUID']['output'];
  /** The team logo image. */
  logo?: Maybe<Image>;
  /** The public name of the team. */
  name: Scalars['String']['output'];
  /** Whether the team is verified. */
  verified: Scalars['Boolean']['output'];
};


/** A persistent team. */
export type TeamBannerArgs = {
  size?: BannerSize;
};


/** A persistent team. */
export type TeamLogoArgs = {
  size?: LogoSize;
};

/** Represents a Teamfight Tactics game account that a user is using to participate in TFT competition activities. */
export type TftGameAccount = IGameAccount & IRiotGameAccount & {
  /**
   * The name this account goes by in the game.
   * What it contains is decided by the game title, so it is not a stable identifier and its format may differ between titles — for League of Legends and Teamfight Tactics it is the Riot ID, for most other titles a bare in-game name. Null when we hold no name for the account.
   */
  displayName?: Maybe<Scalars['String']['output']>;
  /** The game title that this game account is associated with. */
  gameTitle: GameTitle;
  /**
   * The ID that identifies this account outside the platform, unique within the game's own ID domain.
   * Depending on the game title, this ID may often be used in other external APIs or services related to the game title.
   */
  id: Scalars['String']['output'];
  /**
   * The Riot ID of this account.
   * Null when we hold no Riot ID for it — most commonly a League of Legends account that was linked before Riot retired Summoner Names in 2023 and has not been used since, for which the Riot ID is no longer recoverable.
   */
  riotId?: Maybe<RiotId>;
  /** The user that this game account belongs to. */
  user: UserProfile;
};

/** The size of a thumbnail image */
export type ThumbnailSize =
  /** 720 * 1280 */
  | 'LARGE'
  /** 360 * 640 */
  | 'MEDIUM'
  /** 180 * 320 */
  | 'SMALL';

/** Tournaments have players or teams compete directly against each other in a series of matches typically arranged in a bracket format. */
export type Tournament = {
  /** Provides an overview of participation in a tournament, including details of the players and teams involved, the roster, and the waiting list. */
  attendance: TournamentAttendance;
  /** Lists restrictions that users must meet to be eligible to participate in the competition. */
  competitionRestrictions: CompetitionRestrictions;
  /** The contact address for the organiser. */
  contactUrl: Scalars['String']['output'];
  /** The source cup when this tournament was created from a cup. Null for tournaments that are not cup-backed. */
  cup?: Maybe<Cup>;
  /** A description of the current tournament. */
  description: Scalars['String']['output'];
  /** Get which game title this tournament is for. */
  gameTitle: GameTitle;
  /** List of the Spaces hosting this tournament. */
  hosts: Hosts;
  /** The tournament's unique ID. */
  id: Scalars['UUID']['output'];
  idSuffix?: Maybe<Scalars['String']['output']>;
  /** Links to external resources related to the tournament. */
  links: TournamentLinks;
  /**
   * All match series that are a part of the tournament.
   * @deprecated Use `stages` instead.
   */
  matchSeries: Array<MatchSeries>;
  /** The name of the tournament. */
  name?: Maybe<Scalars['String']['output']>;
  /** The participation status of the current user. */
  ownParticipation?: Maybe<OwnTournamentParticipation>;
  /**
   * List of restrictions for joining the tournament.
   * @deprecated Use competitionRestrictions instead.
   */
  restrictions: TournamentRestrictions;
  /** Key timestamps related to the tournament, such as the start time and the opening of the confirmation window. */
  schedule: TournamentSchedule;
  /** Settings for how the current tournament and matches are run. */
  settings: TournamentSettingsGroup;
  /** The stages of this tournament, played consecutively. This provides the overall structure of the tournament. */
  stages: Array<TournamentStage>;
  /** Current state of the tournament. */
  state: TournamentState;
  /** The streams covering this tournament. */
  streams: Array<Stream>;
};


/** Tournaments have players or teams compete directly against each other in a series of matches typically arranged in a bracket format. */
export type TournamentStagesArgs = {
  fromIndex?: InputMaybe<Scalars['Int']['input']>;
  toIndex?: InputMaybe<Scalars['Int']['input']>;
};

/** Provides a overview of participation/attendance in a tournament, including details of the players and teams involved, the roster, and the waiting list. */
export type TournamentAttendance = {
  /** The number of remaining available lineup slots before tournament is full. For total number of slots, see TournamentSettings */
  availableSlotCount: Scalars['Int']['output'];
  /** The number of confirmed lineups. This is the number of lineups that confirmed their participation. */
  confirmedLineupCount: Scalars['Int']['output'];
  /** Lists lineups and users who is confirmed to participate in tournament. This is null before the tournament is started. */
  roster?: Maybe<TournamentRoster>;
  /** Lists lineups and users who have signed up to tournament. */
  signups: TournamentSignup;
  /** Lists lineups and users who are on the waiting list. */
  waitingList: TournamentWaitingList;
};

/** A bracket consists of multiple rounds of match series and creates the structure of a tournament. */
export type TournamentBracket = {
  /** The tournament context of the bracket. */
  context: CompetitionContext;
  /** A list of labels that describe the bracket. */
  labels: Array<TournamentNodeLabel>;
  /** The number of rounds in the bracket. */
  roundCount: Scalars['Int']['output'];
  /** The list of rounds in the bracket. */
  rounds: Array<TournamentRound>;
  /** The stage that the bracket belongs to. */
  stage?: Maybe<TournamentStage>;
  /** A descriptive name for the bracket. */
  title: Scalars['String']['output'];
  /**
   * The tournament that the bracket belongs to.
   * @deprecated Use CompetitionContext instead.
   */
  tournament: Tournament;
};

/** Format of brackets within a tournament or tournament stage. */
export type TournamentBracketFormat =
  /** Participants are eliminated after losing two matches. Losers in the upper bracket get a 2nd chance in the lower bracket, with the option to work their way back into the grand finals. */
  | 'DOUBLE_ELIMINATION'
  /** Custom bracket format. */
  | 'OTHER'
  /** In round-robin, participants play against every other player or team in their group for a specified number of encounters. */
  | 'ROUND_ROBIN'
  /** The most common bracket format. Participants are eliminated after one loss. */
  | 'SINGLE_ELIMINATION'
  /** A non-elimination format where participants compete against opponents with similar records each round. */
  | 'SWISS'
  /** Unknown bracket format. */
  | 'UNKNOWN';

/** The tournament context of an entity. For match-specific context, see TournamentMatchContext. */
export type TournamentContext = ITournamentContext & {
  /** Reference to the tournament. */
  tournament?: Maybe<Tournament>;
};

/** In elimination stages, such as single and double elimination, teams get eliminated from the competition after a set number of losses. */
export type TournamentEliminationStage = TournamentStage & {
  /** The brackets in this stage. */
  brackets: Array<TournamentBracket>;
  /** The format of the stage. */
  format: TournamentBracketFormat;
  /** The index of the stage within the tournament. 0-indexed. */
  index: Scalars['Int']['output'];
  /** The number of lineups in this stage. */
  lineupCount: Scalars['Int']['output'];
};

/** The format of the tournament and its stages and brackets. */
export type TournamentFormat =
  /** Tournament with only a double elimination bracket. */
  | 'DOUBLE_ELIMINATION'
  /** Tournament consisting of multiple bracket formats. */
  | 'OTHER'
  /** Tournament with a round-robin bracket. */
  | 'ROUND_ROBIN'
  /** Tournament with only a single elimination bracket. */
  | 'SINGLE_ELIMINATION'
  /** Tournament with only a Swiss bracket. */
  | 'SWISS'
  | 'UNKNOWN';

/** Settings related to the format of the tournament and its stages and brackets. */
export type TournamentFormatSettings = {
  /** The list of bracket formats the tournament consists of. */
  bracketFormats: Array<TournamentBracketFormat>;
  /** A descriptive name for the tournament format. */
  description: Scalars['String']['output'];
};

/** Input object for overriding settings in a tournament, for example when using a tournament template. */
export type TournamentGameSettingsInput = {
  /** Where in the tournament to apply the settings override. */
  locations: Array<TournamentGameSettingsLocation>;
  /** How to apply each game setting override, based on the existing value. */
  updateMethod?: InputMaybe<JsonUpdateMethod>;
  /** The new settings to apply. Must follow the game settings schema defined by the game. */
  value: Scalars['JSON']['input'];
};

/** Available methods when applying game settings to a tournament */
export type TournamentGameSettingsLocation =
  /** The default settings, used for all matches without explicit override of game settings. */
  | 'DEFAULT_SETTINGS'
  /** All settings across the whole competition. (DEFAULT_SETTINGS|MATCH_SERIES_WITH_OVERRIDES) */
  | 'EVERYWHERE'
  /** All matches that already have explicit overrides for game settings. */
  | 'MATCH_SERIES_WITH_OVERRIDES';

/** A group within a tournament's group stage. */
export type TournamentGroup = {
  /** The number of lineups advancing to the next tournament stage. */
  advancingLineupCount: Scalars['Int']['output'];
  /** Number of encounters played in this group. */
  encounterCount: Scalars['Int']['output'];
  /** The number of lineups in this group. */
  lineupCount: Scalars['Int']['output'];
  /**
   * List of all match series in this group.
   * @deprecated Use GetMatchSeriesPageAsync instead.
   */
  matchSeries: Array<MatchSeries>;
  matchSeriesPage?: Maybe<MatchSeriesPageConnection>;
  /** The group number. 1-indexed. */
  number: Scalars['Int']['output'];
  /** The current state of the group. */
  state: TournamentGroupState;
  /** A descriptive name for the group. */
  title: Scalars['String']['output'];
};


/** A group within a tournament's group stage. */
export type TournamentGroupMatchSeriesPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
};

/** Group stages divide the participants into groups to compete against each other, typically in a round-robin format. */
export type TournamentGroupStage = TournamentStage & {
  /** The format of the stage. */
  format: TournamentBracketFormat;
  /** The number of groups in the group stage. */
  groupCount: Scalars['Int']['output'];
  /** The groups in the group stage. */
  groups: Array<TournamentGroup>;
  /** The index of the stage within the tournament. 0-indexed. */
  index: Scalars['Int']['output'];
  /** The number of lineups in this stage. */
  lineupCount: Scalars['Int']['output'];
};

/** Current state of the tournament group. */
export type TournamentGroupState =
  /** The result of this group has been decided. */
  | 'COMPLETED'
  /** Playing is in progress. */
  | 'RUNNING'
  /** The group has concluded playing but requires tiebreaking. */
  | 'TIED'
  | 'UNKNOWN'
  /** Playing has not yet begun, either because teams are missing or because it needs to be started manually. */
  | 'WAITING';

/** A lineup consists of one or many players playing together in a tournament. */
export type TournamentLineup = {
  /** The team banner image. */
  banner?: Maybe<Image>;
  /** Denotes if a lineup has been disqualified from the tournament. A disqualified lineup will concede all matches, and disappear from the bracket entirely. */
  disqualified: Scalars['Boolean']['output'];
  /** The ID of the lineup. */
  id: Scalars['UUID']['output'];
  /** The team logo for this lineup. This will be available primarily if the lineup has a registered Team. */
  logo?: Maybe<Image>;
  /** All members of this lineup. */
  members: Array<Maybe<TournamentLineupMember>>;
  /**
   * The name of the tournament lineup. It may be sourced from a Challengermode team or party.
   * The value returned here is a snapshot, but it is not immutable - it might be adjusted when the name of a team changes globally, or it might not.
   */
  name: Scalars['String']['output'];
  /** The participation status of the lineup. */
  participationStatus: TournamentLineupParticipation;
  /**
   * The placement in the tournament for this lineup.
   *
   * If no results are available yet this will be null.
   */
  placement?: Maybe<TournamentLineupPlacement>;
  /** A manual seed value that can be used during manual seeding to set the team's actual seed. 1-indexed. */
  preSeed?: Maybe<Scalars['Int']['output']>;
  /** A team's tournament seed is its ranking or placement in the tournament bracket, determined by automatic factors or manual input, to ensure fair and balanced matchups.This number is 1-indexed where lower means better. A team will always have a seed if they are part of the roster and the tournament has started. */
  seed?: Maybe<Scalars['Int']['output']>;
  /** Get the persistent team that the lineup is playing as, if any. */
  team?: Maybe<Team>;
};


/** A lineup consists of one or many players playing together in a tournament. */
export type TournamentLineupBannerArgs = {
  size?: BannerSize;
};


/** A lineup consists of one or many players playing together in a tournament. */
export type TournamentLineupLogoArgs = {
  size: LogoSize;
};

/** A member of a tournament lineup. */
export type TournamentLineupMember = {
  /** Whether the member is captain of the team. */
  captain: Scalars['Boolean']['output'];
  /** Whether the user has confirmed their participation. */
  confirmedTournamentParticipation: Scalars['Boolean']['output'];
  /**
   * The in-game game account id of the member.
   *
   * Since this is game-title specific the format might vary.
   */
  gameAccountId: Scalars['String']['output'];
  /** A summary of member current status and available actions. */
  lobbyFeedback: TournamentLobbyFeedback;
  /**
   * The lineup role of the member
   * @deprecated Field no longer supported
   */
  role: Scalars['String']['output'];
  /** The user profile of this member. */
  user: UserProfile;
};

/** A lineups current participation status in a tournament. */
export type TournamentLineupParticipation = {
  /** Whether the lineup has a ongoing match in the tournament. */
  matchRunning: Scalars['Boolean']['output'];
  /** The start time of the next match scheduled for the lineup in the tournament. */
  nextMatchScheduledAt?: Maybe<Scalars['DateTime']['output']>;
  /** Whether the lineups participation in the tournament is complete. */
  participationComplete: Scalars['Boolean']['output'];
  /** Whether the lineup is waiting for their next match in the tournament. */
  waitingForNextMatch: Scalars['Boolean']['output'];
};

/**
 * Placement for a team in the tournament.
 *
 * Depending on the resolution of the tournament this is a range. E.g. If the tournament doesn't have bronze medal match, the semifinalist loosers will both have placement 3-4.
 */
export type TournamentLineupPlacement = {
  /** The best placement in the placement range. */
  bestPlacement: Scalars['Int']['output'];
  /** A display text showing the placement range in which the team performed. */
  displayPlacement: Scalars['String']['output'];
  /** The worst placement in the placement range. */
  worstPlacement: Scalars['Int']['output'];
};

/** List of resources related to a tournament, such as links to the tournament overview page or image resources. */
export type TournamentLinks = {
  /** Tournament banner image. */
  banner?: Maybe<Image>;
  /** Tournament logo image. */
  logo?: Maybe<Image>;
  /** An embed for vizualising matches. */
  matchesOverviewEmbed: Embed;
  /** An embed for a tournament overview. */
  overviewEmbed: Embed;
  /** Link to the tournament overview page. */
  overviewUrl: Scalars['String']['output'];
  /** A thumbnail image. */
  thumbnail?: Maybe<Image>;
};


/** List of resources related to a tournament, such as links to the tournament overview page or image resources. */
export type TournamentLinksBannerArgs = {
  size?: BannerSize;
};


/** List of resources related to a tournament, such as links to the tournament overview page or image resources. */
export type TournamentLinksLogoArgs = {
  size?: LogoSize;
};


/** List of resources related to a tournament, such as links to the tournament overview page or image resources. */
export type TournamentLinksThumbnailArgs = {
  size: ThumbnailSize;
};

/**
 * Description of lobby feedback for a user in a tournament.
 *
 * Use this to determine what feedback to show to the user if they view a tournament.
 */
export type TournamentLobbyFeedback = {
  /** The current updated list of available actions for the user in the tournament. */
  allowedActions: Array<AllowedTournamentAction>;
  /** Translation key that can be used to describe the current state. */
  feedbackTranslationKey: Scalars['String']['output'];
  /** If the first action has a deadline, this time shows when it will expire. */
  timer?: Maybe<Scalars['DateTime']['output']>;
};

/** The tournament context of a match , such as its position in the tournament. */
export type TournamentMatchContext = ITournamentContext & {
  /** If relevant, the specific lineup in this context. */
  lineup?: Maybe<MatchLineup>;
  /** If relevant, the member specific in this context. */
  member?: Maybe<MatchMember>;
  /** The round number of this match in the tournament. */
  roundNumber: Scalars['Int']['output'];
  /** The stage number of this match in the tournament. */
  stageNumber: Scalars['Int']['output'];
  /** Reference to the tournament. */
  tournament?: Maybe<Tournament>;
};

/** Labels used to describe tournament nodes, such as brackets, matches, rounds, etc. */
export type TournamentNodeLabel =
  /** The bronze match of a tournament bracket. */
  | 'BRONZE_MATCH'
  /** The grand finals bracket of a double elimination stage. */
  | 'DOUBLE_ELIMINATION_FINALS_BRACKET'
  /** The lower bracket of a double elimination stage.Teams that lose in this bracket are eliminated from the tournament. */
  | 'DOUBLE_ELIMINATION_LOWER_BRACKET'
  /** The upper bracket of a double elimination stage. Teams that lose in this bracket are sent to the lower bracket. */
  | 'DOUBLE_ELIMINATION_UPPER_BRACKET'
  /** The final match of a tournament bracket. */
  | 'FINALS_MATCH'
  /** The final round of a tournament bracket. */
  | 'FINALS_ROUND'
  /** The quarter-finals round of a tournament bracket. */
  | 'QUARTER_FINALS_ROUND'
  /** A bracket with round robin format, where each team or player plays against every other team or player in their group for a specified number of encounters. */
  | 'ROUND_ROBIN_BRACKET'
  /** A semi-finals match of a tournament bracket. */
  | 'SEMI_FINALS_MATCH'
  /** The semi-finals round of a tournament bracket. */
  | 'SEMI_FINALS_ROUND'
  /** A single elimination bracket. */
  | 'SINGLE_ELIMINATION_BRACKET'
  /** A bracket using a swiss format - a non-elimination format where players compete against opponents with similar records each round. */
  | 'SWISS_BRACKET';

/**
 * Description of when a users participation in a tournament is updated.
 *
 * This data can be used to inform the user that their participation in the tournament is updated, for example when it is time for them to confirm their participation.
 */
export type TournamentParticipationUpdate = {
  idSuffix?: Maybe<Scalars['String']['output']>;
  /** The updated participation status of the current user. */
  ownParticipation?: Maybe<OwnTournamentParticipation>;
  tournamentId: Scalars['UUID']['output'];
};

/** Available restrictions which may prohibit a user from participating in a tournament. */
export type TournamentRestriction =
  /** The user must connect a specific external account to their profile. Direct them to the platform. */
  | 'CONNECTION'
  /** The tournament has an entry fee which must be paid in order to participate in the tournament. */
  | 'ENTRY_FEE'
  /** The user must fill in KYC (know your customer) information in order to participate in the tournament. Direct them to the platform. */
  | 'KYC'
  /** The tournament has another restriction which is not described in the public API. This may be restrictions that only apply to specific Spaces. Direct them to the platform. */
  | 'OTHER'
  /** The tournament is only accessible by users with a specific subscription. Direct them to the platform. */
  | 'SUBSCRIPTION'
  /** The user must fill in a survey in order to participate in the tournament. Direct them to the platform. */
  | 'SURVEY'
  /** The user must verify their phone number in order to participate in the tournament. Direct them to the platform. */
  | 'VERIFIED_PHONE_NUMBER';

/** Lists restrictions that are required in order to participate in a tournament. */
export type TournamentRestrictions = {
  restrictions: Array<TournamentRestriction>;
};

/** Lists lineups and members that are confirmed to be playing in tournament. */
export type TournamentRoster = {
  /** The number of lineups participating in the tournament. */
  lineupCount: Scalars['Int']['output'];
  /** The lineups participating in the tournament. */
  lineups: Array<TournamentLineup>;
  /** The number of users participating in the tournament. */
  userCount: Scalars['Int']['output'];
};


/** Lists lineups and members that are confirmed to be playing in tournament. */
export type TournamentRosterLineupsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
};

/** A round in a tournament, consisting of a number of match series. Rounds appear in elimination brackets, as well as in round-robin groups and swiss stages. */
export type TournamentRound = {
  /** The number of advancing teams in this round. */
  advancingLineupCount: Scalars['Int']['output'];
  /** Whether this is the last round in its stage or bracket. */
  isLastRound: Scalars['Boolean']['output'];
  /** A list of labels that describe the round. */
  labels: Array<TournamentNodeLabel>;
  /** The number of lineups in this round. */
  lineupCount: Scalars['Int']['output'];
  /** Number of matches in round. May be a placeholder number for format types such as swiss where the number of matches is variable. */
  matchCount: Scalars['Int']['output'];
  /** List of all match series in this round. */
  matchSeries: Array<MatchSeries>;
  /** Gets a page of matchseries for this round. */
  matchSeriesPage?: Maybe<MatchSeriesPageConnection>;
  /**
   * List of all match series in this round.
   * @deprecated Use matchSeries
   */
  matchesSeries: Array<MatchSeries>;
  /** The round number. 0-indexed. */
  roundNumber: Scalars['Int']['output'];
  /** A descriptive name for the bracket. */
  title: Scalars['String']['output'];
};


/** A round in a tournament, consisting of a number of match series. Rounds appear in elimination brackets, as well as in round-robin groups and swiss stages. */
export type TournamentRoundMatchSeriesPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type TournamentSchedule = {
  /**
   * Shows if the tournament allows for early confirmation when available.
   * @deprecated TODD: remove. This shouldn't be included here. We wanted to remove this complexity.
   */
  allowEarlyConfirmation: Scalars['Boolean']['output'];
  /** When the tournament confirmation window opens. */
  confirmationWindowOpenAt?: Maybe<Scalars['DateTime']['output']>;
  /**
   * When the tournament confirmation window opens for players who has fast pass.
   * @deprecated TODO: remove. This shouldn't be included here. We wanted to remove this complexity.
   */
  earlyConfirmationWindowOpenAt?: Maybe<Scalars['DateTime']['output']>;
  /** When the tournament concluded. */
  endedAt?: Maybe<Scalars['DateTime']['output']>;
  /** When the tournament is scheduled to start. */
  scheduledStartTimeAt?: Maybe<Scalars['DateTime']['output']>;
  /** When the tournament actually started. */
  startedAt?: Maybe<Scalars['DateTime']['output']>;
};

/**
 * List of settings related to the tournament.
 *
 * These settings are configurable by the tournament organizer.
 */
export type TournamentSettingsGroup = {
  /** JSON formatted value holding game-title specific game settings. */
  gameSessionSettings?: Maybe<Scalars['JSON']['output']>;
  /**
   * Game specific settings that will be used in the tournament. Note that this may in some cases vary throughout the tournament.
   * @deprecated Use GameSessionSettings instead.
   */
  gameSettings?: Maybe<GameSpecificSettings>;
  /** Settings relating to the tournament itself, such as the number of available slots in the tournament. */
  tournamentSettings: TournamentSpecificSettings;
};

/** Overview of the players and lineups that have signed up to this tournament. */
export type TournamentSignup = {
  /** The number of lineups that have signed up to this tournament. */
  lineupCount: Scalars['Int']['output'];
  /** The lineups that have signed up to this tournament. */
  lineups: Array<TournamentLineup>;
  /** The number of players that have signed up to this tournament. */
  userCount: Scalars['Int']['output'];
};


/** Overview of the players and lineups that have signed up to this tournament. */
export type TournamentSignupLineupsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
};

/** Tournament settings, configurable by the tournament organizer. */
export type TournamentSpecificSettings = {
  /** The tournament bracket format. */
  format: TournamentFormat;
  formatSettings: TournamentFormatSettings;
  /** The maximum number of lineups that the tournament supports. */
  maxLineupCount: Scalars['Int']['output'];
  /** The maximum number of players in each lineup. */
  maxLineupSize: Scalars['Int']['output'];
};

/** Tournaments consist of one or more stages (similar to brackets). Stages are played consecutively. */
export type TournamentStage = {
  /** The format of the stage. */
  format: TournamentBracketFormat;
  /** The index of the stage within the tournament. 0-indexed. */
  index: Scalars['Int']['output'];
  /** The number of lineups in this stage. */
  lineupCount: Scalars['Int']['output'];
};

/** The state of a tournament. */
export type TournamentState =
  /** Tournament is cancelled or removed. */
  | 'CANCELLED'
  /** Results are available and final team placements are known. */
  | 'COMPLETED'
  /** Tournament is listed and users can signup and confirm their participation. */
  | 'OPEN'
  /** Tournament is running. */
  | 'RUNNING'
  /** Tournament is ready to start. */
  | 'STARTING'
  | 'UNKNOWN'
  /** Tournament is created but only visible to organizers. */
  | 'UNLISTED';

/** Filters tournament results based on their state. */
export type TournamentStateFilterInput =
  /** Returns only completed tournaments. */
  { completedTournamentSelector: CompletedTournamentSelectorInput; openTournamentSelector?: never; }
  |  /** Returns only upcoming and ongoing tournaments. */
  { completedTournamentSelector?: never; openTournamentSelector: OpenTournamentSelectorInput; };

/** Swiss is a non-elimination format where participants of similar record face each other in a number of rounds. */
export type TournamentSwissStage = TournamentStage & {
  /** The format of the stage. */
  format: TournamentBracketFormat;
  /** The index of the stage within the tournament. 0-indexed. */
  index: Scalars['Int']['output'];
  /** The number of lineups in this stage. */
  lineupCount: Scalars['Int']['output'];
  /** The number of rounds in the Swiss stage. Note that this number may be variable. */
  roundCount: Scalars['Int']['output'];
  /** The created rounds in the Swiss stage. *Note that advancing teams count is not yet supported. */
  rounds: Array<TournamentRound>;
};

/** Lists the lineups that have signed up but that do not yet have a confirmed spot in the tournament. */
export type TournamentWaitingList = {
  /** The number of lineups on the waiting list. */
  lineupCount: Scalars['Int']['output'];
  /** The list of lineups on the waiting list. */
  lineups: Array<TournamentLineup>;
};


/** Lists the lineups that have signed up but that do not yet have a confirmed spot in the tournament. */
export type TournamentWaitingListLineupsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
};

/** A connection to a list of items. */
export type TournamentsConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<TournamentsEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<OwnTournamentParticipation>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type TournamentsEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: OwnTournamentParticipation;
};

/** Search parameters for searching tournaments for a specific game title. */
export type TournamentsForGameInput = {
  /** Filter parameters for the game settings of the tournaments. */
  gameSettingFilters?: InputMaybe<Array<GameSettingFilterInput>>;
  /** The slug of the target game title, for example `lol`. */
  gameSlug: Scalars['String']['input'];
  /** Whether to include invite-only tournaments, which are excluded by default. No permissions required — check competitionRestrictions to tell them apart. */
  includeInviteOnly?: InputMaybe<Scalars['Boolean']['input']>;
  /** Whether to include unlisted tournaments, which are excluded by default. Based on the Space permissions granted to your user — or to your application's bot user — e.g. as co-admin. */
  includeUnlisted?: InputMaybe<Scalars['Boolean']['input']>;
  /** Filter parameters for the kind of tournaments to search for. */
  tournamentFilter: TournamentStateFilterInput;
};

/** Search parameters for searching tournaments for a specific Space. */
export type TournamentsForSpaceInput = {
  /** Filter parameters for the game settings of the tournaments. */
  gameSettingFilters?: InputMaybe<Array<GameSettingFilterInput>>;
  /** Whether to include invite-only tournaments, which are excluded by default. No permissions required — check competitionRestrictions to tell them apart. */
  includeInviteOnly?: InputMaybe<Scalars['Boolean']['input']>;
  /** Whether to include unlisted tournaments, which are excluded by default. Based on the Space permissions granted to your user — or to your application's bot user — e.g. as co-admin. */
  includeUnlisted?: InputMaybe<Scalars['Boolean']['input']>;
  /** The ID of the target Space. */
  spaceId: Scalars['UUID']['input'];
  /** Filter parameters for the kind of tournaments to search for. */
  tournamentFilter: TournamentStateFilterInput;
};

/** Object representing a competition restriction that a specific user did not meet when trying to perform an action related to a competition. */
export type UnmetRestriction = {
  /** The restriction that was not met by the user. */
  restriction: CompetitionRestriction;
  /** The user ID that did not meet the restriction. */
  userId: Scalars['UUID']['output'];
};

export type UserActiveSubscriptionsByPerkResponse = {
  catalogId: Scalars['UUID']['output'];
  perkId: Scalars['UUID']['output'];
  subscriptionIds?: Maybe<Array<Scalars['UUID']['output']>>;
  userId: Scalars['UUID']['output'];
};

/** Filter that allows filtering users by their external Game Account ID. */
export type UserFilterByGameAccountIdInput = {
  /** List of game account IDs to filter by. */
  gameAccountIds: Array<Scalars['String']['input']>;
};

/** Filter that allows filtering users by their user ID. */
export type UserFilterByIdInput = {
  /** List of user IDs to filter by. */
  userIds: Array<Scalars['UUID']['input']>;
};

/** Filter by user. */
export type UserFilterInput =
  /** Filter by game account IDs. */
  { gameAccountIdFilter: UserFilterByGameAccountIdInput; userIdFilter?: never; }
  |  /** Filter by user IDs. */
  { gameAccountIdFilter?: never; userIdFilter: UserFilterByIdInput; };

/** A user profile. */
export type UserProfile = {
  /** Whether or not the user is banned. */
  banned: Scalars['Boolean']['output'];
  /** The user's own description of themselves. */
  biography: Scalars['String']['output'];
  /** Whether this is a BOT user. */
  bot: Scalars['Boolean']['output'];
  /** A list of the external accounts that the user has connected to their account. Note that the user may decide to hide specific connected accounts. */
  connectedAccounts: Array<ConnectedAccount>;
  /** When the user joined the platform. */
  createdAt: Scalars['DateTime']['output'];
  /** List of all the game accounts that the user has added to their account and is ready to participate in competitions in. */
  gameAccounts?: Maybe<GameAccountsConnection>;
  /** The user's user ID. */
  id: Scalars['UUID']['output'];
  /** The user's profile picture. */
  profilePicture?: Maybe<Image>;
  /** The user's profile URL. */
  profileUrl: Scalars['String']['output'];
  /** User statistics of their platform activity. */
  statistics?: Maybe<UserStatistics>;
  /**
   * The user's user ID.
   * @deprecated Use `id` instead.
   */
  userId: Scalars['UUID']['output'];
  /** The user's username. */
  username: Scalars['String']['output'];
};


/** A user profile. */
export type UserProfileGameAccountsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


/** A user profile. */
export type UserProfileProfilePictureArgs = {
  size?: LogoSize;
};

/** Global statistics about the user's platform activity. This is helpful to infer overall commitment and reliability. */
export type UserStatistics = {
  /** Average placement in multi-team games. */
  placementRate: Scalars['Float']['output'];
  /** The ratio of number of games signed up for to number of games played. This is helpful to infer reliability. */
  playRate: Scalars['Float']['output'];
  /** Ratio of number of played games to number of won games. */
  playWinRate: Scalars['Float']['output'];
  /** Total number of competitive matches played. This is helpful to infer overall commitment. */
  totalPlayedChallenges: Scalars['Int']['output'];
};

/** Represents a VALORANT game account that a user is using to participate in VALORANT competition activities. */
export type ValorantGameAccount = IGameAccount & IRiotGameAccount & {
  /**
   * The name this account goes by in the game.
   * What it contains is decided by the game title, so it is not a stable identifier and its format may differ between titles — for League of Legends and Teamfight Tactics it is the Riot ID, for most other titles a bare in-game name. Null when we hold no name for the account.
   */
  displayName?: Maybe<Scalars['String']['output']>;
  /** The game title that this game account is associated with. */
  gameTitle: GameTitle;
  /**
   * The ID that identifies this account outside the platform, unique within the game's own ID domain.
   * Depending on the game title, this ID may often be used in other external APIs or services related to the game title.
   */
  id: Scalars['String']['output'];
  /**
   * The Riot ID of this account.
   * Null when we hold no Riot ID for it — most commonly a League of Legends account that was linked before Riot retired Summoner Names in 2023 and has not been used since, for which the Riot ID is no longer recoverable.
   */
  riotId?: Maybe<RiotId>;
  /** The user that this game account belongs to. */
  user: UserProfile;
};

/** A versus (1v1) match result. */
export type VersusMatchResults = MatchResults & {
  /** Whether the match ended in a draw. */
  draw: Scalars['Boolean']['output'];
  /** Whether the results are final and will propagate within the competition. */
  final: Scalars['Boolean']['output'];
  /** The result of the left side lineup, corresponding to team number 0. */
  leftSideResult?: Maybe<MatchResult>;
  /** The results of the each of lineups in the match. */
  lineupResults: Array<MatchResult>;
  /** The result of the right side lineup, corresponding to team number 1. */
  rightSideResult?: Maybe<MatchResult>;
};
