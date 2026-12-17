import type { GenesysPKCEClient } from './client.min.js';

export interface Celebration {
  /**
   * The creator of the celebration
   */
  createdBy?: UserReference;
  /**
   * The date the celebration was created on. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The Celebration note
   */
  note?: string;
  /**
   * The Recipient of the celebration
   */
  recipient?: UserReference;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The celebration's source entity
   */
  sourceEntity?: SourceEntity;
  /**
   * The Celebration title
   */
  title?: string;
  /**
   * The Celebration Type
   * Allowed values: Recognition, ContestComplete
   */
  type?: "Recognition" | "ContestComplete";
}

export interface CelebrationStateParam {
  /**
   * The state of the celebration
   * Allowed values: Displayed
   */
  state?: "Displayed";
}

export interface ContestCompleteData {
  /**
   * Anonymization of the contest
   * Allowed values: NoAnonymization, All, AllExceptTop
   */
  anonymization?: "NoAnonymization" | "All" | "AllExceptTop";
  /**
   * End date of the contest. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateEnd?: string;
  /**
   * Metrics of the contest
   */
  metrics?: ContestDataMetrics[];
  /**
   * Prizes of the contest
   */
  prizes?: ContestDataPrizes[];
  /**
   * Winners of the contest
   */
  winners?: ContestDataWinners[];
}

export interface ContestCompleteDataScore {
  /**
   * The Contest score
   */
  score?: number;
}

export interface ContestDataMetrics {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The Contest Metrics name
   * @readonly
   */
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface ContestDataPrizes {
  /**
   * Id of the prize image
   */
  imageId?: string;
  /**
   * Name of the prize
   */
  name?: string;
  /**
   * Tier of the prize
   */
  tier?: number;
}

export interface ContestDataWinners {
  /**
   * Number of winners in this tier
   */
  contestScore?: ContestCompleteDataScore;
  /**
   * Tier of the winners
   */
  tier?: number;
  /**
   * List of users in this tier
   */
  users?: ContestDataWinnersUsers[];
  /**
   * Number of winners in this tier
   */
  winnersCount?: number;
}

export interface ContestDataWinnersUsers {
  /**
   * The globally unique identifier for the object.
   */
  id?: string;
  /**
   * The Contest user's rank
   */
  rank?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface CreateRecognition {
  /**
   * The context id (optional)
   */
  contextId?: string;
  /**
   * The context type (optional)
   * Allowed values: Interaction, Insights, Development, Scorecard
   */
  contextType?: "Interaction" | "Insights" | "Development" | "Scorecard";
  /**
   * The note of the recognition. Max length of 800 characters (optional)
   */
  note?: string;
  /**
   * The recipient of the recognition
   */
  recipientId: string;
  /**
   * The title of the recognition. Max length of 100 characters
   */
  title: string;
  /**
   * The type of the recognition
   * Allowed values: ThankYou, Congratulations, HighPerformance, CompanyValues
   */
  type: "ThankYou" | "Congratulations" | "HighPerformance" | "CompanyValues";
}

export interface GetCelebrationListing {
  entities?: Celebration[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  selfUri?: string;
  total?: number;
}

export interface Recognition {
  /**
   * The context id (optional)
   */
  contextId?: string;
  /**
   * The context type (optional)
   * Allowed values: Interaction, Insights, Development, Scorecard
   */
  contextType?: "Interaction" | "Insights" | "Development" | "Scorecard";
  /**
   * The creator of the recognition
   */
  createdBy?: UserReference;
  /**
   * The acknowledged date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateAcknowledged?: string;
  /**
   * The creation date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * The displayed date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateDisplayed?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The recognition note
   */
  note?: string;
  /**
   * The recipient of the recognition
   */
  recipient?: UserReference;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The recognition title
   */
  title?: string;
  /**
   * The type of recognition
   * Allowed values: ThankYou, Congratulations, HighPerformance, CompanyValues
   */
  type?: "ThankYou" | "Congratulations" | "HighPerformance" | "CompanyValues";
}

export interface RecognitionBase {
  /**
   * The context id (optional)
   */
  contextId?: string;
  /**
   * The context type (optional)
   * Allowed values: Interaction, Insights, Development, Scorecard
   */
  contextType?: "Interaction" | "Insights" | "Development" | "Scorecard";
  /**
   * The creator of the recognition
   */
  createdBy?: UserReference;
  /**
   * The creation date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The recognition note
   */
  note?: string;
  /**
   * The recipient of the recognition
   */
  recipient?: UserReference;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The recognition title
   */
  title?: string;
  /**
   * The type of recognition
   * Allowed values: ThankYou, Congratulations, HighPerformance, CompanyValues
   */
  type?: "ThankYou" | "Congratulations" | "HighPerformance" | "CompanyValues";
}

export interface Recognitions {
  entities?: Recognition[];
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  total?: number;
}

export interface SourceEntity {
  /**
   * The contest data - Only supplied when celebration is of type ContestComplete
   */
  contestCompleteData?: ContestCompleteData;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The type of the source entity
   * Allowed values: ThankYou, Congratulations, HighPerformance, CompanyValues, Competition, Race, Raffle, TeamGoal
   */
  type?: "ThankYou" | "Congratulations" | "HighPerformance" | "CompanyValues" | "Competition" | "Race" | "Raffle" | "TeamGoal";
}

export interface UserReference {
  /**
   * The globally unique identifier for the object.
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

/** Options for {@link deleteEmployeeengagementCelebration}. */
export interface deleteEmployeeengagementCelebrationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteEmployeeengagementCelebration calls the DELETE /api/v2/employeeengagement/celebrations/{celebrationId} endpoint. Deletes a celebration
 */
export declare function deleteEmployeeengagementCelebration(
  client: GenesysPKCEClient,
  celebrationId: string,
  options?: deleteEmployeeengagementCelebrationOptions
): Promise<void>;

/** Options for {@link getEmployeeengagementCelebrations}. */
export interface getEmployeeengagementCelebrationsOptions {
  /**
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Default: 25
   */
  pageSize?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getEmployeeengagementCelebrations calls the GET /api/v2/employeeengagement/celebrations endpoint. Get all celebrations
 */
export declare function getEmployeeengagementCelebrations(
  client: GenesysPKCEClient,
  options?: getEmployeeengagementCelebrationsOptions
): Promise<GetCelebrationListing>;

/**
 * getEmployeeengagementCelebrationsAllPages calls the GET /api/v2/employeeengagement/celebrations endpoint for every page and returns all entities. Get all celebrations
 */
export declare function getEmployeeengagementCelebrationsAllPages(
  client: GenesysPKCEClient,
  options?: getEmployeeengagementCelebrationsOptions
): Promise<Celebration[]>;

/** Options for {@link getEmployeeengagementRecognition}. */
export interface getEmployeeengagementRecognitionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getEmployeeengagementRecognition calls the GET /api/v2/employeeengagement/recognitions/{recognitionId} endpoint. Gets a single recognition
 */
export declare function getEmployeeengagementRecognition(
  client: GenesysPKCEClient,
  recognitionId: string,
  options?: getEmployeeengagementRecognitionOptions
): Promise<Recognition>;

/** Options for {@link getEmployeeengagementRecognitions}. */
export interface getEmployeeengagementRecognitionsOptions {
  /**
   * The direction of the recognitions.
   * Allowed values: sent, received
   * Default: received
   */
  direction?: "sent" | "received";
  /**
   * The ID of the recipient (when direction is sent).
   */
  recipient?: string;
  /**
   * The start date of the search range. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateStart?: string;
  /**
   * The end date of the search range. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateEnd?: string;
  /**
   * Page size
   * Default: 100
   */
  pageSize?: number;
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getEmployeeengagementRecognitions calls the GET /api/v2/employeeengagement/recognitions endpoint. Gets sent recognitions
 */
export declare function getEmployeeengagementRecognitions(
  client: GenesysPKCEClient,
  options?: getEmployeeengagementRecognitionsOptions
): Promise<Recognitions>;

/**
 * getEmployeeengagementRecognitionsAllPages calls the GET /api/v2/employeeengagement/recognitions endpoint for every page and returns all entities. Gets sent recognitions
 */
export declare function getEmployeeengagementRecognitionsAllPages(
  client: GenesysPKCEClient,
  options?: getEmployeeengagementRecognitionsOptions
): Promise<Recognition[]>;

/** Options for {@link patchEmployeeengagementCelebration}. */
export interface patchEmployeeengagementCelebrationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchEmployeeengagementCelebration calls the PATCH /api/v2/employeeengagement/celebrations/{celebrationId} endpoint. Set a state for a celebration
 */
export declare function patchEmployeeengagementCelebration(
  client: GenesysPKCEClient,
  celebrationId: string,
  body: CelebrationStateParam,
  options?: patchEmployeeengagementCelebrationOptions
): Promise<void>;

/** Options for {@link postEmployeeengagementRecognitions}. */
export interface postEmployeeengagementRecognitionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postEmployeeengagementRecognitions calls the POST /api/v2/employeeengagement/recognitions endpoint. Creates a recognition
 */
export declare function postEmployeeengagementRecognitions(
  client: GenesysPKCEClient,
  body: CreateRecognition,
  options?: postEmployeeengagementRecognitionsOptions
): Promise<RecognitionBase>;

