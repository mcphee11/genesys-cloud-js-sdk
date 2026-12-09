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

export interface MutableUserPresence {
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

export interface OAuthLastTokenIssued {
  dateIssued?: string;
}

export interface OrganizationPresence {
  createdBy?: User;
  createdDate?: string;
  deactivated?: boolean;
  id?: string;
  languageLabels: Record<string, string>;
  modifiedBy?: User;
  modifiedDate?: string;
  name?: string;
  primary?: boolean;
  selfUri?: string;
  systemPresence?: string;
}

export interface OrganizationPresenceDefinition {
  deactivated?: boolean;
  divisionId?: string;
  id?: string;
  languageLabels: Record<string, string>;
  name?: string;
  selfUri?: string;
  systemPresence?: "Available" | "Away" | "Busy" | "Offline" | "Idle" | "OnQueue" | "Meal" | "Training" | "Meeting" | "Break";
  type?: "System" | "User";
}

export interface OrganizationPresenceDefinitionEntityListing {
  entities?: OrganizationPresenceDefinition[];
  selfUri?: string;
  total?: number;
}

export interface OrganizationPresenceEntityListing {
  entities?: OrganizationPresence[];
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

export interface PresenceSettings {
  defaultPrimaryPresenceRegisteredSourceId?: string;
  id?: string;
  name?: string;
  requestingOffQueueEnabled?: boolean;
  restorePresenceSettings?: RestorePresenceSettings;
  selfUri?: string;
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

export interface RestorePresenceSettings {
  enabled: boolean;
  restoreOnQueueEnabled: boolean;
  restoreTimeMilliseconds: number;
}

export interface RoutingStatus {
  startTime?: string;
  status?: "OFF_QUEUE" | "IDLE" | "INTERACTING" | "NOT_RESPONDING" | "COMMUNICATING";
  userId?: string;
}

export interface Source {
  deactivated?: boolean;
  description?: string;
  id?: string;
  name: string;
  selfUri?: string;
  type?: "System" | "User";
}

export interface SourceEntityListing {
  entities?: Source[];
  selfUri?: string;
  total?: number;
}

export interface SystemPresence {
  id?: string;
  name?: string;
  selfUri?: string;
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

export interface UcUserPresence {
  id?: string;
  message?: string;
  modifiedDate?: string;
  name?: string;
  presenceDefinition?: PresenceDefinition;
  selfUri?: string;
  source?: string;
  sourceId?: string;
  userId?: string;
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

export interface UserPrimarySource {
  id?: string;
  name?: string;
  registered?: boolean;
  selfUri?: string;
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

export interface deletePresenceDefinitionOptions {
  signal?: AbortSignal;
}
export declare function deletePresenceDefinition(
  client: GenesysPKCEClient,
  definitionId: string,
  options?: deletePresenceDefinitionOptions
): Promise<void>;

export interface deletePresenceSourceOptions {
  signal?: AbortSignal;
}
export declare function deletePresenceSource(
  client: GenesysPKCEClient,
  sourceId: string,
  options?: deletePresenceSourceOptions
): Promise<void>;

export interface deletePresencedefinitionOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function deletePresencedefinition(
  client: GenesysPKCEClient,
  presenceId: string,
  options?: deletePresencedefinitionOptions
): Promise<void>;

export interface getPresenceDefinitionOptions {
  localeCode?: string;
  signal?: AbortSignal;
}
export declare function getPresenceDefinition(
  client: GenesysPKCEClient,
  definitionId: string,
  options?: getPresenceDefinitionOptions
): Promise<OrganizationPresenceDefinition>;

export interface getPresenceDefinitionsOptions {
  deactivated?: string;
  divisionId?: string[];
  localeCode?: string;
  signal?: AbortSignal;
}
export declare function getPresenceDefinitions(
  client: GenesysPKCEClient,
  options?: getPresenceDefinitionsOptions
): Promise<OrganizationPresenceDefinitionEntityListing>;

export interface getPresenceSettingsOptions {
  signal?: AbortSignal;
}
export declare function getPresenceSettings(
  client: GenesysPKCEClient,
  options?: getPresenceSettingsOptions
): Promise<PresenceSettings>;

export interface getPresenceSourceOptions {
  signal?: AbortSignal;
}
export declare function getPresenceSource(
  client: GenesysPKCEClient,
  sourceId: string,
  options?: getPresenceSourceOptions
): Promise<Source>;

export interface getPresenceSourcesOptions {
  deactivated?: string;
  signal?: AbortSignal;
}
export declare function getPresenceSources(
  client: GenesysPKCEClient,
  options?: getPresenceSourcesOptions
): Promise<SourceEntityListing>;

export interface getPresenceUserPrimarysourceOptions {
  signal?: AbortSignal;
}
export declare function getPresenceUserPrimarysource(
  client: GenesysPKCEClient,
  userId: string,
  options?: getPresenceUserPrimarysourceOptions
): Promise<UserPrimarySource>;

export interface getPresencedefinitionOptions {
  localeCode?: string;
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getPresencedefinition(
  client: GenesysPKCEClient,
  presenceId: string,
  options?: getPresencedefinitionOptions
): Promise<OrganizationPresence>;

export interface getPresencedefinitionsOptions {
  pageNumber?: number;
  pageSize?: number;
  deleted?: string;
  localeCode?: string;
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getPresencedefinitions(
  client: GenesysPKCEClient,
  options?: getPresencedefinitionsOptions
): Promise<OrganizationPresenceEntityListing>;

/** @deprecated */
export declare function getPresencedefinitionsAllPages(
  client: GenesysPKCEClient,
  options?: getPresencedefinitionsOptions
): Promise<OrganizationPresence[]>;

export interface getSystempresencesOptions {
  signal?: AbortSignal;
}
export declare function getSystempresences(
  client: GenesysPKCEClient,
  options?: getSystempresencesOptions
): Promise<SystemPresence[]>;

export interface getUserPresenceOptions {
  signal?: AbortSignal;
}
export declare function getUserPresence(
  client: GenesysPKCEClient,
  userId: string,
  sourceId: string,
  options?: getUserPresenceOptions
): Promise<UserPresence>;

export interface getUserPresencesPurecloudOptions {
  signal?: AbortSignal;
}
export declare function getUserPresencesPurecloud(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserPresencesPurecloudOptions
): Promise<UserPresence>;

export interface getUsersPresenceBulkOptions {
  id?: string[];
  signal?: AbortSignal;
}
export declare function getUsersPresenceBulk(
  client: GenesysPKCEClient,
  sourceId: string,
  options?: getUsersPresenceBulkOptions
): Promise<UcUserPresence[]>;

export interface getUsersPresencesPurecloudBulkOptions {
  id?: string[];
  signal?: AbortSignal;
}
export declare function getUsersPresencesPurecloudBulk(
  client: GenesysPKCEClient,
  options?: getUsersPresencesPurecloudBulkOptions
): Promise<UcUserPresence[]>;

export interface patchUserPresenceOptions {
  signal?: AbortSignal;
}
export declare function patchUserPresence(
  client: GenesysPKCEClient,
  userId: string,
  sourceId: string,
  body: UserPresence,
  options?: patchUserPresenceOptions
): Promise<UserPresence>;

export interface patchUserPresencesPurecloudOptions {
  signal?: AbortSignal;
}
export declare function patchUserPresencesPurecloud(
  client: GenesysPKCEClient,
  userId: string,
  body: UserPresence,
  options?: patchUserPresencesPurecloudOptions
): Promise<UserPresence>;

export interface postPresenceDefinitionsOptions {
  signal?: AbortSignal;
}
export declare function postPresenceDefinitions(
  client: GenesysPKCEClient,
  body: OrganizationPresenceDefinition,
  options?: postPresenceDefinitionsOptions
): Promise<OrganizationPresenceDefinition>;

export interface postPresenceSourcesOptions {
  signal?: AbortSignal;
}
export declare function postPresenceSources(
  client: GenesysPKCEClient,
  body: Source,
  options?: postPresenceSourcesOptions
): Promise<Source>;

export interface postPresencedefinitionsOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function postPresencedefinitions(
  client: GenesysPKCEClient,
  body: OrganizationPresence,
  options?: postPresencedefinitionsOptions
): Promise<OrganizationPresence>;

export interface putPresenceDefinitionOptions {
  signal?: AbortSignal;
}
export declare function putPresenceDefinition(
  client: GenesysPKCEClient,
  definitionId: string,
  body: OrganizationPresenceDefinition,
  options?: putPresenceDefinitionOptions
): Promise<OrganizationPresenceDefinition>;

export interface putPresenceSettingsOptions {
  signal?: AbortSignal;
}
export declare function putPresenceSettings(
  client: GenesysPKCEClient,
  body: PresenceSettings,
  options?: putPresenceSettingsOptions
): Promise<PresenceSettings>;

export interface putPresenceSourceOptions {
  signal?: AbortSignal;
}
export declare function putPresenceSource(
  client: GenesysPKCEClient,
  sourceId: string,
  body: Source,
  options?: putPresenceSourceOptions
): Promise<Source>;

export interface putPresenceUserPrimarysourceOptions {
  signal?: AbortSignal;
}
export declare function putPresenceUserPrimarysource(
  client: GenesysPKCEClient,
  userId: string,
  body: UserPrimarySource,
  options?: putPresenceUserPrimarysourceOptions
): Promise<UserPrimarySource>;

export interface putPresencedefinitionOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function putPresencedefinition(
  client: GenesysPKCEClient,
  presenceId: string,
  body: OrganizationPresence,
  options?: putPresencedefinitionOptions
): Promise<OrganizationPresence>;

export interface putUsersPresencesBulkOptions {
  signal?: AbortSignal;
}
export declare function putUsersPresencesBulk(
  client: GenesysPKCEClient,
  body: MutableUserPresence[],
  options?: putUsersPresencesBulkOptions
): Promise<UserPresence[]>;

