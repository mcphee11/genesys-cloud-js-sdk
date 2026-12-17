import type { GenesysPKCEClient } from './client.min.js';

export interface SearchSort {
  /**
   * The field in the resource that you want to sort the results by
   */
  sortBy?: string;
  /**
   * The sort order for results
   * Allowed values: ASC, DESC, SCORE
   */
  sortOrder?: "ASC" | "DESC" | "SCORE";
}

export interface Team {
  /**
   * Last modified datetime. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Last modified datetime. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * Team information.
   */
  description?: string;
  /**
   * The division to which this entity belongs.
   */
  division?: WritableDivision;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Number of members in a team
   * @readonly
   */
  memberCount?: number;
  /**
   * The team name
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface TeamAddMemberFailure {
  id?: string;
  /**
   * Specific reason the member could not be added.
   * Allowed values: UserNotFound, UserGroupLimitExceeded, UserGroupDivisionMismatch
   * @readonly
   */
  reason?: "UserNotFound" | "UserGroupLimitExceeded" | "UserGroupDivisionMismatch";
}

export interface TeamEntityListing {
  entities?: Team[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface TeamMemberAddListingResponse {
  entities?: UserReference[];
  /**
   * List of any user ids that were not added.
   * @readonly
   */
  failures?: TeamAddMemberFailure[];
}

export interface TeamMemberEntityListing {
  entities?: UserReferenceWithName[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface TeamMembers {
  /**
   * A list of the ids of the members to add or remove
   */
  memberIds: string[];
}

export interface TeamSearchCriteria {
  /**
   * Set date format for criteria values when using date range search type.  Supports Java date format syntax, example yyyy-MM-dd'T'HH:mm:ss.SSSX.
   */
  dateFormat?: string;
  /**
   * The end value of the range. This field is used for range search types.
   */
  endValue?: string;
  /**
   * Field names to search against
   */
  fields?: string[];
  /**
   * Groups multiple conditions
   */
  group?: TeamSearchCriteria[];
  /**
   * How to apply this search criteria against other criteria
   * Allowed values: AND, OR, NOT
   */
  operator?: "AND" | "OR" | "NOT";
  /**
   * The start value of the range. This field is used for range search types.
   */
  startValue?: string;
  /**
   * Search Type
   * Allowed values: EXACT, STARTS_WITH
   */
  type: "EXACT" | "STARTS_WITH";
  /**
   * A value for the search to match against
   */
  value?: string;
  /**
   * A list of values for the search to match against
   */
  values?: string[];
}

export interface TeamSearchRequest {
  /**
   * The page of resources you want to retrieve
   */
  pageNumber?: number;
  /**
   * The number of results per page
   */
  pageSize?: number;
  /**
   * Team Search Criteria
   */
  query: TeamSearchCriteria[];
  /**
   * Multi-value sort order, list of multiple sort values
   */
  sort?: SearchSort[];
  /**
   * The field in the resource that you want to sort the results by
   */
  sortBy?: string;
  /**
   * The sort order for results
   * Allowed values: ASC, DESC, SCORE
   */
  sortOrder?: "ASC" | "DESC" | "SCORE";
}

export interface TeamsSearchResponse {
  /**
   * Q64 value for the current page of results
   */
  currentPage?: string;
  /**
   * Q64 value for the next page of results
   */
  nextPage?: string;
  /**
   * The total number of pages
   */
  pageCount: number;
  /**
   * The current page number
   */
  pageNumber: number;
  /**
   * The current page size
   */
  pageSize: number;
  /**
   * Q64 value for the previous page of results
   */
  previousPage?: string;
  /**
   * Search results
   */
  results: Team[];
  /**
   * The total number of results found
   */
  total: number;
  /**
   * Resource types the search was performed against
   */
  types: string[];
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

export interface UserReferenceWithName {
  /**
   * The globally unique identifier for the object.
   */
  id?: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface WritableDivision {
  /**
   * The globally unique identifier for the object.
   */
  id?: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

/** Options for {@link deleteTeam}. */
export interface deleteTeamOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteTeam calls the DELETE /api/v2/teams/{teamId} endpoint. Delete team
 */
export declare function deleteTeam(
  client: GenesysPKCEClient,
  teamId: string,
  options?: deleteTeamOptions
): Promise<void>;

/** Options for {@link deleteTeamMembers}. */
export interface deleteTeamMembersOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteTeamMembers calls the DELETE /api/v2/teams/{teamId}/members endpoint. Delete team members
 */
export declare function deleteTeamMembers(
  client: GenesysPKCEClient,
  teamId: string,
  id: string,
  options?: deleteTeamMembersOptions
): Promise<void>;

/** Options for {@link getTeam}. */
export interface getTeamOptions {
  /**
   * Expand the division name
   * Allowed values: entities.division
   */
  expand?: "entities.division";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTeam calls the GET /api/v2/teams/{teamId} endpoint. Get team
 */
export declare function getTeam(
  client: GenesysPKCEClient,
  teamId: string,
  options?: getTeamOptions
): Promise<Team>;

/** Options for {@link getTeamMembers}. */
export interface getTeamMembersOptions {
  /**
   * Page size
   * Default: 25
   */
  pageSize?: number;
  /**
   * The cursor that points to the previous item in the complete list of teams
   */
  before?: string;
  /**
   * The cursor that points to the next item in the complete list of teams
   */
  after?: string;
  /**
   * Expand the name on each user
   * Allowed values: entities
   */
  expand?: "entities";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTeamMembers calls the GET /api/v2/teams/{teamId}/members endpoint. Get team membership
 */
export declare function getTeamMembers(
  client: GenesysPKCEClient,
  teamId: string,
  options?: getTeamMembersOptions
): Promise<TeamMemberEntityListing>;

/** Options for {@link getTeams}. */
export interface getTeamsOptions {
  /**
   * Page size
   * Default: 25
   */
  pageSize?: number;
  /**
   * Return only teams whose names start with this value (case-insensitive matching)
   */
  name?: string;
  /**
   * The cursor that points to the next item in the complete list of teams
   */
  after?: string;
  /**
   * The cursor that points to the previous item in the complete list of teams
   */
  before?: string;
  /**
   * Expand the division on each team
   * Allowed values: entities.division
   */
  expand?: "entities.division";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTeams calls the GET /api/v2/teams endpoint. Get Team listing
 */
export declare function getTeams(
  client: GenesysPKCEClient,
  options?: getTeamsOptions
): Promise<TeamEntityListing>;

/** Options for {@link patchTeam}. */
export interface patchTeamOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchTeam calls the PATCH /api/v2/teams/{teamId} endpoint. Update team
 */
export declare function patchTeam(
  client: GenesysPKCEClient,
  teamId: string,
  body: Team,
  options?: patchTeamOptions
): Promise<Team>;

/** Options for {@link postTeamMembers}. */
export interface postTeamMembersOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTeamMembers calls the POST /api/v2/teams/{teamId}/members endpoint. Add team members
 */
export declare function postTeamMembers(
  client: GenesysPKCEClient,
  teamId: string,
  body: TeamMembers,
  options?: postTeamMembersOptions
): Promise<TeamMemberAddListingResponse>;

/** Options for {@link postTeams}. */
export interface postTeamsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTeams calls the POST /api/v2/teams endpoint. Create a team
 */
export declare function postTeams(
  client: GenesysPKCEClient,
  body: Team,
  options?: postTeamsOptions
): Promise<Team>;

/** Options for {@link postTeamsSearch}. */
export interface postTeamsSearchOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTeamsSearch calls the POST /api/v2/teams/search endpoint. Search resources.
 */
export declare function postTeamsSearch(
  client: GenesysPKCEClient,
  body: TeamSearchRequest,
  options?: postTeamsSearchOptions
): Promise<TeamsSearchResponse>;

