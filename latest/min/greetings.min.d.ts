import type { GenesysPKCEClient } from './client.min.js';

export interface DefaultGreetingList {
  createdBy?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  createdDate?: string;
  greetings?: Record<string, Greeting>;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  modifiedBy?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  modifiedDate?: string;
  name?: string;
  owner?: GreetingOwner;
  /**
   * Allowed values: USER, ORGANIZATION, GROUP
   */
  ownerType?: "USER" | "ORGANIZATION" | "GROUP";
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface DomainEntity {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface DomainEntityListing {
  entities?: DomainEntity[];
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

export interface Greeting {
  audioFile?: GreetingAudioFile;
  audioTTS?: string;
  createdBy?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  createdDate?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  modifiedBy?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  modifiedDate?: string;
  name?: string;
  /**
   * Greeting owner
   */
  owner: DomainEntity;
  /**
   * Greeting owner type
   * Allowed values: USER, ORGANIZATION, GROUP
   */
  ownerType: "USER" | "ORGANIZATION" | "GROUP";
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Greeting type
   * Allowed values: STATION, VOICEMAIL, NAME
   */
  type: "STATION" | "VOICEMAIL" | "NAME";
}

export interface GreetingAudioFile {
  durationMilliseconds?: number;
  selfUri?: string;
  sizeBytes?: number;
}

export interface GreetingListing {
  entities?: Greeting[];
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

export interface GreetingMediaInfo {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  mediaFileUri?: string;
  mediaImageUri?: string;
}

export interface GreetingOwner {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

/** Options for {@link deleteGreeting}. */
export interface deleteGreetingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteGreeting calls the DELETE /api/v2/greetings/{greetingId} endpoint. Deletes a Greeting with the given GreetingId
 */
export declare function deleteGreeting(
  client: GenesysPKCEClient,
  greetingId: string,
  options?: deleteGreetingOptions
): Promise<void>;

/** Options for {@link getGreeting}. */
export interface getGreetingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGreeting calls the GET /api/v2/greetings/{greetingId} endpoint. Get a Greeting with the given GreetingId
 */
export declare function getGreeting(
  client: GenesysPKCEClient,
  greetingId: string,
  options?: getGreetingOptions
): Promise<Greeting>;

/** Options for {@link getGreetingDownloads}. */
export interface getGreetingDownloadsOptions {
  /**
   * The desired media format.
   * Allowed values: WAV, WEBM, WAV_ULAW, OGG_VORBIS, OGG_OPUS, MP3, NONE
   * Default: WAV
   */
  formatId?: "WAV" | "WEBM" | "WAV_ULAW" | "OGG_VORBIS" | "OGG_OPUS" | "MP3" | "NONE";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGreetingDownloads calls the GET /api/v2/greetings/{greetingId}/downloads endpoint. Download a organization greeting recording
 */
export declare function getGreetingDownloads(
  client: GenesysPKCEClient,
  greetingId: string,
  options?: getGreetingDownloadsOptions
): Promise<GreetingMediaInfo>;

/** Options for {@link getGreetingGroupsDownloads}. */
export interface getGreetingGroupsDownloadsOptions {
  /**
   * The desired media format.
   * Allowed values: WAV, WEBM, WAV_ULAW, OGG_VORBIS, OGG_OPUS, MP3, NONE
   * Default: WAV
   */
  formatId?: "WAV" | "WEBM" | "WAV_ULAW" | "OGG_VORBIS" | "OGG_OPUS" | "MP3" | "NONE";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGreetingGroupsDownloads calls the GET /api/v2/greetings/{greetingId}/groups/downloads endpoint. Download a group greeting recording
 */
export declare function getGreetingGroupsDownloads(
  client: GenesysPKCEClient,
  greetingId: string,
  options?: getGreetingGroupsDownloadsOptions
): Promise<GreetingMediaInfo>;

/** Options for {@link getGreetingMedia}. */
export interface getGreetingMediaOptions {
  /**
   * The desired media format.
   * Allowed values: WAV, WEBM, WAV_ULAW, OGG_VORBIS, OGG_OPUS, MP3, NONE
   * Default: WAV
   */
  formatId?: "WAV" | "WEBM" | "WAV_ULAW" | "OGG_VORBIS" | "OGG_OPUS" | "MP3" | "NONE";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGreetingMedia calls the GET /api/v2/greetings/{greetingId}/media endpoint. Get media playback URI for this greeting
 * 
 * API should migrate to use GET api/v2/greetings/{greetingId}/downloads
 */
export declare function getGreetingMedia(
  client: GenesysPKCEClient,
  greetingId: string,
  options?: getGreetingMediaOptions
): Promise<GreetingMediaInfo>;

/** Options for {@link getGreetingUsersDownloads}. */
export interface getGreetingUsersDownloadsOptions {
  /**
   * The desired media format.
   * Allowed values: WAV, WEBM, WAV_ULAW, OGG_VORBIS, OGG_OPUS, MP3, NONE
   * Default: WAV
   */
  formatId?: "WAV" | "WEBM" | "WAV_ULAW" | "OGG_VORBIS" | "OGG_OPUS" | "MP3" | "NONE";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGreetingUsersDownloads calls the GET /api/v2/greetings/{greetingId}/users/downloads endpoint. Download a user greeting recording
 */
export declare function getGreetingUsersDownloads(
  client: GenesysPKCEClient,
  greetingId: string,
  options?: getGreetingUsersDownloadsOptions
): Promise<GreetingMediaInfo>;

/** Options for {@link getGreetings}. */
export interface getGreetingsOptions {
  /**
   * Page size
   * Default: 25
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
 * getGreetings calls the GET /api/v2/greetings endpoint. Gets an Organization's Greetings
 */
export declare function getGreetings(
  client: GenesysPKCEClient,
  options?: getGreetingsOptions
): Promise<DomainEntityListing>;

/**
 * getGreetingsAllPages calls the GET /api/v2/greetings endpoint for every page and returns all entities. Gets an Organization's Greetings
 */
export declare function getGreetingsAllPages(
  client: GenesysPKCEClient,
  options?: getGreetingsOptions
): Promise<DomainEntity[]>;

/** Options for {@link getGreetingsDefaults}. */
export interface getGreetingsDefaultsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGreetingsDefaults calls the GET /api/v2/greetings/defaults endpoint. Get an Organization's DefaultGreetingList
 */
export declare function getGreetingsDefaults(
  client: GenesysPKCEClient,
  options?: getGreetingsDefaultsOptions
): Promise<DefaultGreetingList>;

/** Options for {@link getGroupGreetings}. */
export interface getGroupGreetingsOptions {
  /**
   * Page size
   * Default: 25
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
 * getGroupGreetings calls the GET /api/v2/groups/{groupId}/greetings endpoint. Get a list of the Group's Greetings
 */
export declare function getGroupGreetings(
  client: GenesysPKCEClient,
  groupId: string,
  options?: getGroupGreetingsOptions
): Promise<GreetingListing>;

/**
 * getGroupGreetingsAllPages calls the GET /api/v2/groups/{groupId}/greetings endpoint for every page and returns all entities. Get a list of the Group's Greetings
 */
export declare function getGroupGreetingsAllPages(
  client: GenesysPKCEClient,
  groupId: string,
  options?: getGroupGreetingsOptions
): Promise<Greeting[]>;

/** Options for {@link getGroupGreetingsDefaults}. */
export interface getGroupGreetingsDefaultsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGroupGreetingsDefaults calls the GET /api/v2/groups/{groupId}/greetings/defaults endpoint. Grabs the list of Default Greetings given a Group's ID
 */
export declare function getGroupGreetingsDefaults(
  client: GenesysPKCEClient,
  groupId: string,
  options?: getGroupGreetingsDefaultsOptions
): Promise<DefaultGreetingList>;

/** Options for {@link getUserGreetings}. */
export interface getUserGreetingsOptions {
  /**
   * Page size
   * Default: 25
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
 * getUserGreetings calls the GET /api/v2/users/{userId}/greetings endpoint. Get a list of the User's Greetings
 */
export declare function getUserGreetings(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserGreetingsOptions
): Promise<DomainEntityListing>;

/**
 * getUserGreetingsAllPages calls the GET /api/v2/users/{userId}/greetings endpoint for every page and returns all entities. Get a list of the User's Greetings
 */
export declare function getUserGreetingsAllPages(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserGreetingsOptions
): Promise<DomainEntity[]>;

/** Options for {@link getUserGreetingsDefaults}. */
export interface getUserGreetingsDefaultsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUserGreetingsDefaults calls the GET /api/v2/users/{userId}/greetings/defaults endpoint. Grabs the list of Default Greetings given a User's ID
 */
export declare function getUserGreetingsDefaults(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserGreetingsDefaultsOptions
): Promise<DefaultGreetingList>;

/** Options for {@link postGreetings}. */
export interface postGreetingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postGreetings calls the POST /api/v2/greetings endpoint. Create a Greeting for an Organization
 */
export declare function postGreetings(
  client: GenesysPKCEClient,
  body: Greeting,
  options?: postGreetingsOptions
): Promise<Greeting>;

/** Options for {@link postGroupGreetings}. */
export interface postGroupGreetingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postGroupGreetings calls the POST /api/v2/groups/{groupId}/greetings endpoint. Creates a Greeting for a Group
 */
export declare function postGroupGreetings(
  client: GenesysPKCEClient,
  groupId: string,
  body: Greeting,
  options?: postGroupGreetingsOptions
): Promise<Greeting>;

/** Options for {@link postUserGreetings}. */
export interface postUserGreetingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postUserGreetings calls the POST /api/v2/users/{userId}/greetings endpoint. Creates a Greeting for a User
 */
export declare function postUserGreetings(
  client: GenesysPKCEClient,
  userId: string,
  body: Greeting,
  options?: postUserGreetingsOptions
): Promise<Greeting>;

/** Options for {@link putGreeting}. */
export interface putGreetingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putGreeting calls the PUT /api/v2/greetings/{greetingId} endpoint. Updates the Greeting with the given GreetingId
 */
export declare function putGreeting(
  client: GenesysPKCEClient,
  greetingId: string,
  body: Greeting,
  options?: putGreetingOptions
): Promise<Greeting>;

/** Options for {@link putGreetingsDefaults}. */
export interface putGreetingsDefaultsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putGreetingsDefaults calls the PUT /api/v2/greetings/defaults endpoint. Update an Organization's DefaultGreetingList
 */
export declare function putGreetingsDefaults(
  client: GenesysPKCEClient,
  body: DefaultGreetingList,
  options?: putGreetingsDefaultsOptions
): Promise<DefaultGreetingList>;

/** Options for {@link putGroupGreetingsDefaults}. */
export interface putGroupGreetingsDefaultsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putGroupGreetingsDefaults calls the PUT /api/v2/groups/{groupId}/greetings/defaults endpoint. Updates the DefaultGreetingList of the specified Group
 */
export declare function putGroupGreetingsDefaults(
  client: GenesysPKCEClient,
  groupId: string,
  body: DefaultGreetingList,
  options?: putGroupGreetingsDefaultsOptions
): Promise<DefaultGreetingList>;

/** Options for {@link putUserGreetingsDefaults}. */
export interface putUserGreetingsDefaultsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putUserGreetingsDefaults calls the PUT /api/v2/users/{userId}/greetings/defaults endpoint. Updates the DefaultGreetingList of the specified User
 */
export declare function putUserGreetingsDefaults(
  client: GenesysPKCEClient,
  userId: string,
  body: DefaultGreetingList,
  options?: putUserGreetingsDefaultsOptions
): Promise<DefaultGreetingList>;

