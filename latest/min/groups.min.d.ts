import type { GenesysPKCEClient } from './client.min.js';

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface Biography {
  biography?: string;
  education?: Education[];
  hobbies?: string[];
  interests?: string[];
  spouse?: string;
}

export interface Chat {
  jabberId?: string;
}

export interface Contact {
  address?: string;
  countryCode?: string;
  display?: string;
  extension?: string;
  integration?: string;
  mediaType?: "PHONE" | "EMAIL" | "SMS";
  type?: "PRIMARY" | "WORK" | "WORK2" | "WORK3" | "WORK4" | "HOME" | "MOBILE" | "MAIN" | "OTHER";
}

export interface Division {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface DomainRole {
  id?: string;
  name?: string;
}

export interface Education {
  dateEnd?: string;
  dateStart?: string;
  fieldOfStudy?: string;
  notes?: string;
  school?: string;
}

export interface EmployerInfo {
  dateHire?: string;
  employeeId?: string;
  employeeType?: string;
  officialName?: string;
}

export interface Empty {
}

export interface Geolocation {
  city?: string;
  country?: string;
  id?: string;
  latitude?: number;
  locations?: LocationDefinition[];
  longitude?: number;
  name?: string;
  primary?: boolean;
  region?: string;
  selfUri?: string;
  type?: string;
}

export interface Group {
  addresses?: GroupContact[];
  callsEnabled?: boolean;
  dateModified?: string;
  description?: string;
  email?: string;
  id?: string;
  images?: Image[];
  includeOwners?: boolean;
  memberCount?: number;
  name: string;
  owners?: User[];
  rolesEnabled?: boolean;
  rulesVisible: boolean;
  selfUri?: string;
  state?: "active" | "inactive" | "deleted";
  type: "official" | "social";
  version?: number;
  visibility: "public" | "owners" | "members";
}

export interface GroupContact {
  address: string;
  display?: string;
  extension?: string;
  mediaType: "PHONE";
  type: "GROUPRING" | "GROUPPHONE";
}

export interface GroupCreate {
  addresses?: GroupContact[];
  callsEnabled?: boolean;
  dateModified?: string;
  description?: string;
  email?: string;
  id?: string;
  images?: Image[];
  includeOwners?: boolean;
  memberCount?: number;
  name: string;
  ownerIds?: string[];
  rolesEnabled?: boolean;
  rulesVisible: boolean;
  selfUri?: string;
  state?: "active" | "inactive" | "deleted";
  type: "official" | "social";
  version?: number;
  visibility: "public" | "owners" | "members";
}

export interface GroupEntityListing {
  entities?: Group[];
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

export interface GroupMembersUpdate {
  memberIds: string[];
  version?: number;
}

export interface GroupProfile {
  dateModified?: string;
  id?: string;
  name?: string;
  selfUri?: string;
  state?: "active" | "inactive" | "deleted";
  version: number;
}

export interface GroupProfileEntityListing {
  entities?: GroupProfile[];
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

export interface GroupSearchCriteria {
  dateFormat?: string;
  endValue?: string;
  fields?: string[];
  group?: GroupSearchCriteria[];
  operator?: "AND" | "OR" | "NOT";
  startValue?: string;
  type: "EXACT" | "STARTS_WITH" | "CONTAINS" | "REGEX" | "TERM" | "TERMS" | "REQUIRED_FIELDS" | "MATCH_ALL";
  value?: string;
  values?: string[];
}

export interface GroupSearchRequest {
  pageNumber?: number;
  pageSize?: number;
  query?: GroupSearchCriteria[];
  sort?: SearchSort[];
  sortBy?: string;
  sortOrder?: "ASC" | "DESC" | "SCORE";
}

export interface GroupUpdate {
  addresses?: GroupContact[];
  callsEnabled?: boolean;
  description?: string;
  email?: string;
  id?: string;
  images?: Image[];
  includeOwners?: boolean;
  name?: string;
  ownerIds?: string[];
  rolesEnabled?: boolean;
  rulesVisible?: boolean;
  selfUri?: string;
  state?: "active" | "inactive" | "deleted";
  version: number;
  visibility?: "public" | "ownerIds" | "members";
}

export interface GroupsSearchResponse {
  currentPage?: string;
  nextPage?: string;
  pageCount: number;
  pageNumber: number;
  pageSize: number;
  previousPage?: string;
  results: Group[];
  total: number;
  types: string[];
}

export interface Image {
  imageUri?: string;
  resolution?: string;
}

export interface Location {
  coordinates?: Record<string, number>;
  floorplanId?: string;
  id?: string;
  locationDefinition?: LocationDefinition;
  notes?: string;
}

export interface LocationAddress {
  city?: string;
  country?: string;
  countryName?: string;
  state?: string;
  street1?: string;
  street2?: string;
  zipcode?: string;
}

export interface LocationAddressVerificationDetails {
  dateFinished?: string;
  dateStarted?: string;
  service?: string;
  status?: "Pending" | "InProgress" | "Retry" | "Complete" | "Failed";
}

export interface LocationDefinition {
  address?: LocationAddress;
  addressStored?: boolean;
  addressVerificationDetails?: LocationAddressVerificationDetails;
  addressVerified?: boolean;
  contactUser?: AddressableEntityRef;
  emergencyNumber?: LocationEmergencyNumber;
  floorplanImage?: LocationImage[];
  id?: string;
  images?: string;
  name?: string;
  notes?: string;
  path?: string[];
  profileImage?: LocationImage[];
  selfUri?: string;
  state?: "active" | "deleted";
  version?: number;
}

export interface LocationEmergencyNumber {
  e164?: string;
  number?: string;
  type?: "default" | "elin";
}

export interface LocationImage {
  imageUri?: string;
  resolution?: string;
}

export interface MediaSummary {
  contactCenter?: MediaSummaryDetail;
  enterprise?: MediaSummaryDetail;
}

export interface MediaSummaryDetail {
  active?: number;
  acw?: number;
}

export interface OAuthLastTokenIssued {
  dateIssued?: string;
}

export interface OutOfOffice {
  active?: boolean;
  endDate?: string;
  id?: string;
  indefinite?: boolean;
  name?: string;
  selfUri?: string;
  startDate?: string;
  user?: User;
}

export interface PresenceDefinition {
  id?: string;
  selfUri?: string;
  systemPresence?: string;
}

export interface ResourceConditionNode {
  conjunction?: "AND" | "OR";
  operands?: ResourceConditionValue[];
  operator?: "EQ" | "IN" | "GE" | "GT" | "LE" | "LT";
  terms?: ResourceConditionNode[];
  variableName?: string;
}

export interface ResourceConditionValue {
  type?: "SCALAR" | "VARIABLE" | "USER" | "QUEUE" | "TEAM";
  value?: string;
}

export interface ResourcePermissionPolicy {
  actionSet?: string[];
  actionSetKey?: string;
  allowConditions?: boolean;
  domain?: string;
  entityName?: string;
  id?: string;
  namedResources?: string[];
  policyDescription?: string;
  policyName?: string;
  resourceCondition?: string;
  resourceConditionNode?: ResourceConditionNode;
}

export interface RoutingStatus {
  startTime?: string;
  status?: "OFF_QUEUE" | "IDLE" | "INTERACTING" | "NOT_RESPONDING" | "COMMUNICATING";
  userId?: string;
}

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

export interface User {
  acdAutoAnswer?: boolean;
  addresses?: Contact[];
  authorization?: UserAuthorization;
  biography?: Biography;
  certifications?: string[];
  chat?: Chat;
  conversationSummary?: UserConversationSummary;
  dateLastLogin?: string;
  dateWelcomeSent?: string;
  department?: string;
  division?: Division;
  email?: string;
  employerInfo?: EmployerInfo;
  geolocation?: Geolocation;
  groups?: Group[];
  id?: string;
  images?: Image[];
  integrationPresence?: UserPresence;
  languagePreference?: string;
  languages?: UserRoutingLanguage[];
  lastTokenIssued?: OAuthLastTokenIssued;
  locations?: Location[];
  manager?: User;
  name?: string;
  outOfOffice?: OutOfOffice;
  preferredName?: string;
  presence?: UserPresence;
  primaryContactInfo?: Contact[];
  profileSkills?: string[];
  routingStatus?: RoutingStatus;
  selfUri?: string;
  skills?: UserRoutingSkill[];
  state?: "active" | "inactive" | "deleted";
  station?: UserStations;
  team?: Team;
  title?: string;
  username?: string;
  version: number;
  workPlanBidRanks?: WorkPlanBidRanks;
}

export interface UserAuthorization {
  permissionPolicies?: ResourcePermissionPolicy[];
  permissions?: string[];
  roles?: DomainRole[];
  unusedRoles?: DomainRole[];
}

export interface UserConversationSummary {
  call?: MediaSummary;
  callback?: MediaSummary;
  chat?: MediaSummary;
  email?: MediaSummary;
  message?: MediaSummary;
  socialExpression?: MediaSummary;
  userId?: string;
  video?: MediaSummary;
}

export interface UserEntityListing {
  entities?: User[];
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

export interface UserPresence {
  futurePresenceDefinition?: PresenceDefinition;
  id?: string;
  message?: string;
  modifiedDate?: string;
  name?: string;
  presenceDefinition?: PresenceDefinition;
  primary?: boolean;
  selfUri?: string;
  source?: string;
  sourceId?: string;
}

export interface UserRoutingLanguage {
  id?: string;
  languageUri?: string;
  name?: string;
  proficiency?: number;
  selfUri?: string;
  state?: "active" | "inactive" | "deleted";
}

export interface UserRoutingSkill {
  id?: string;
  name?: string;
  proficiency?: number;
  selfUri?: string;
  skillUri?: string;
  state?: "active" | "inactive" | "deleted";
}

export interface UserStation {
  associatedDate?: string;
  associatedUser?: User;
  defaultUser?: User;
  id?: string;
  name?: string;
  providerInfo?: Record<string, string>;
  type?: string;
  webRtcCallAppearances?: number;
}

export interface UserStations {
  associatedStation?: UserStation;
  defaultStation?: UserStation;
  effectiveStation?: UserStation;
  lastAssociatedStation?: UserStation;
}

export interface WorkPlanBidRanks {
  biddingTieBreaker?: string;
  id?: string;
  selfUri?: string;
  workPlanBiddingPerformance?: number;
}

export interface WritableDivision {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface deleteGroupOptions {
  signal?: AbortSignal;
}
export declare function deleteGroup(
  client: GenesysPKCEClient,
  groupId: string,
  options?: deleteGroupOptions
): Promise<void>;

export interface deleteGroupMembersOptions {
  signal?: AbortSignal;
}
export declare function deleteGroupMembers(
  client: GenesysPKCEClient,
  groupId: string,
  ids: string,
  options?: deleteGroupMembersOptions
): Promise<Empty>;

export interface getGroupOptions {
  signal?: AbortSignal;
}
export declare function getGroup(
  client: GenesysPKCEClient,
  groupId: string,
  options?: getGroupOptions
): Promise<Group>;

export interface getGroupIndividualsOptions {
  signal?: AbortSignal;
}
export declare function getGroupIndividuals(
  client: GenesysPKCEClient,
  groupId: string,
  options?: getGroupIndividualsOptions
): Promise<UserEntityListing>;

export interface getGroupMembersOptions {
  pageSize?: number;
  pageNumber?: number;
  sortOrder?: string;
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getGroupMembers(
  client: GenesysPKCEClient,
  groupId: string,
  options?: getGroupMembersOptions
): Promise<UserEntityListing>;

export declare function getGroupMembersAllPages(
  client: GenesysPKCEClient,
  groupId: string,
  options?: getGroupMembersOptions
): Promise<User[]>;

export interface getGroupProfileOptions {
  fields?: string;
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getGroupProfile(
  client: GenesysPKCEClient,
  groupId: string,
  options?: getGroupProfileOptions
): Promise<GroupProfile>;

export interface getGroupsOptions {
  pageSize?: number;
  pageNumber?: number;
  id?: string[];
  jabberId?: string[];
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getGroups(
  client: GenesysPKCEClient,
  options?: getGroupsOptions
): Promise<GroupEntityListing>;

export declare function getGroupsAllPages(
  client: GenesysPKCEClient,
  options?: getGroupsOptions
): Promise<Group[]>;

export interface getGroupsSearchOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getGroupsSearch(
  client: GenesysPKCEClient,
  q64: string,
  options?: getGroupsSearchOptions
): Promise<GroupsSearchResponse>;

export interface getProfilesGroupsOptions {
  pageSize?: number;
  pageNumber?: number;
  id?: string[];
  jabberId?: string[];
  sortOrder?: string;
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getProfilesGroups(
  client: GenesysPKCEClient,
  options?: getProfilesGroupsOptions
): Promise<GroupProfileEntityListing>;

/** @deprecated */
export declare function getProfilesGroupsAllPages(
  client: GenesysPKCEClient,
  options?: getProfilesGroupsOptions
): Promise<GroupProfile[]>;

export interface postGroupMembersOptions {
  signal?: AbortSignal;
}
export declare function postGroupMembers(
  client: GenesysPKCEClient,
  groupId: string,
  body: GroupMembersUpdate,
  options?: postGroupMembersOptions
): Promise<Empty>;

export interface postGroupsOptions {
  signal?: AbortSignal;
}
export declare function postGroups(
  client: GenesysPKCEClient,
  body: GroupCreate,
  options?: postGroupsOptions
): Promise<Group>;

export interface postGroupsSearchOptions {
  signal?: AbortSignal;
}
export declare function postGroupsSearch(
  client: GenesysPKCEClient,
  body: GroupSearchRequest,
  options?: postGroupsSearchOptions
): Promise<GroupsSearchResponse>;

export interface putGroupOptions {
  signal?: AbortSignal;
}
export declare function putGroup(
  client: GenesysPKCEClient,
  groupId: string,
  body: GroupUpdate,
  options?: putGroupOptions
): Promise<Group>;

