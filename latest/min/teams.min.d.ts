import type { GenesysPKCEClient } from './client.min.js';

export interface SearchSort {
  sortBy?: string;
  sortOrder?: "ASC" | "DESC" | "SCORE";
}

export interface Team {
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  division?: WritableDivision;
  id?: string;
  memberCount?: number;
  name: string;
  selfUri?: string;
}

export interface TeamAddMemberFailure {
  id?: string;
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
  failures?: TeamAddMemberFailure[];
}

export interface TeamMemberEntityListing {
  entities?: UserReferenceWithName[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface TeamMembers {
  memberIds: string[];
}

export interface TeamSearchCriteria {
  dateFormat?: string;
  endValue?: string;
  fields?: string[];
  group?: TeamSearchCriteria[];
  operator?: "AND" | "OR" | "NOT";
  startValue?: string;
  type: "EXACT" | "STARTS_WITH";
  value?: string;
  values?: string[];
}

export interface TeamSearchRequest {
  pageNumber?: number;
  pageSize?: number;
  query: TeamSearchCriteria[];
  sort?: SearchSort[];
  sortBy?: string;
  sortOrder?: "ASC" | "DESC" | "SCORE";
}

export interface TeamsSearchResponse {
  currentPage?: string;
  nextPage?: string;
  pageCount: number;
  pageNumber: number;
  pageSize: number;
  previousPage?: string;
  results: Team[];
  total: number;
  types: string[];
}

export interface UserReference {
  id?: string;
  selfUri?: string;
}

export interface UserReferenceWithName {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface WritableDivision {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface deleteTeamOptions {
  signal?: AbortSignal;
}
export declare function deleteTeam(
  client: GenesysPKCEClient,
  teamId: string,
  options?: deleteTeamOptions
): Promise<void>;

export interface deleteTeamMembersOptions {
  signal?: AbortSignal;
}
export declare function deleteTeamMembers(
  client: GenesysPKCEClient,
  teamId: string,
  id: string,
  options?: deleteTeamMembersOptions
): Promise<void>;

export interface getTeamOptions {
  expand?: string;
  signal?: AbortSignal;
}
export declare function getTeam(
  client: GenesysPKCEClient,
  teamId: string,
  options?: getTeamOptions
): Promise<Team>;

export interface getTeamMembersOptions {
  pageSize?: number;
  before?: string;
  after?: string;
  expand?: string;
  signal?: AbortSignal;
}
export declare function getTeamMembers(
  client: GenesysPKCEClient,
  teamId: string,
  options?: getTeamMembersOptions
): Promise<TeamMemberEntityListing>;

export interface getTeamsOptions {
  pageSize?: number;
  name?: string;
  after?: string;
  before?: string;
  expand?: string;
  signal?: AbortSignal;
}
export declare function getTeams(
  client: GenesysPKCEClient,
  options?: getTeamsOptions
): Promise<TeamEntityListing>;

export interface patchTeamOptions {
  signal?: AbortSignal;
}
export declare function patchTeam(
  client: GenesysPKCEClient,
  teamId: string,
  body: Team,
  options?: patchTeamOptions
): Promise<Team>;

export interface postTeamMembersOptions {
  signal?: AbortSignal;
}
export declare function postTeamMembers(
  client: GenesysPKCEClient,
  teamId: string,
  body: TeamMembers,
  options?: postTeamMembersOptions
): Promise<TeamMemberAddListingResponse>;

export interface postTeamsOptions {
  signal?: AbortSignal;
}
export declare function postTeams(
  client: GenesysPKCEClient,
  body: Team,
  options?: postTeamsOptions
): Promise<Team>;

export interface postTeamsSearchOptions {
  signal?: AbortSignal;
}
export declare function postTeamsSearch(
  client: GenesysPKCEClient,
  body: TeamSearchRequest,
  options?: postTeamsSearchOptions
): Promise<TeamsSearchResponse>;

