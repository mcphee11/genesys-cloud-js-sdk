import type { GenesysPKCEClient } from './client.min.js';

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface AuditQueryResponse {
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

export interface ClonedUser {
  id?: string;
  name?: string;
  selfUri?: string;
  trustor?: DomainEntityRef;
}

export interface ClonedUserEntityListing {
  entities?: ClonedUser[];
  selfUri?: string;
  total?: number;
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

export interface DomainEntityRef {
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

export interface Facet {
  name: string;
  type: string;
}

export interface Filter {
  name: string;
  operator: string;
  type: string;
  values: string[];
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

export interface OAuthLastTokenIssued {
  dateIssued?: string;
}

export interface OrgUser {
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
  organization?: Organization;
  outOfOffice?: OutOfOffice;
  preferredName?: string;
  presence?: UserPresence;
  primaryContactInfo?: Contact[];
  profileSkills?: string[];
  routingStatus?: RoutingStatus;
  skills?: UserRoutingSkill[];
  state?: "active" | "inactive" | "deleted";
  station?: UserStations;
  team?: Team;
  title?: string;
  username?: string;
  version: number;
  workPlanBidRanks?: WorkPlanBidRanks;
}

export interface Organization {
  defaultCountryCode?: string;
  defaultLanguage?: string;
  defaultSiteId?: string;
  domain?: string;
  features?: Record<string, boolean>;
  id?: string;
  name?: string;
  productPlatform?: "GenesysCloud" | "PureCloud" | "PureEngage" | "PureEngageCloud" | "PureConnect" | "PureConnectCloud" | "Unknown";
  selfUri?: string;
  state?: "active" | "inactive" | "deleted";
  supportURI?: string;
  thirdPartyOrgName?: string;
  thirdPartyURI?: string;
  version: number;
  voicemailEnabled?: boolean;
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

export interface RoleDivisionGrants {
  grants: RoleDivisionPair[];
}

export interface RoleDivisionPair {
  divisionId: string;
  roleId: string;
}

export interface RoutingStatus {
  startTime?: string;
  status?: "OFF_QUEUE" | "IDLE" | "INTERACTING" | "NOT_RESPONDING" | "COMMUNICATING";
  userId?: string;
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

export interface TrustCreate {
  dateExpired?: string;
  enabled: boolean;
  groups?: TrustMemberCreate[];
  pairingId?: string;
  users?: TrustMemberCreate[];
}

export interface TrustEntityListing {
  entities?: Trustee[];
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

export interface TrustGroup {
  addresses?: GroupContact[];
  callsEnabled?: boolean;
  createdBy?: OrgUser;
  dateCreated?: string;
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
  state?: "active" | "inactive" | "deleted";
  type: "official" | "social";
  version?: number;
  visibility: "public" | "owners" | "members";
}

export interface TrustGroupEntityListing {
  entities?: TrustGroup[];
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

export interface TrustMemberCreate {
  id: string;
  roleDivisions?: RoleDivisionGrants;
  roleIds?: string[];
}

export interface TrustRequest {
  createdBy?: OrgUser;
  dateCreated?: string;
  groups?: TrustGroup[];
  id?: string;
  selfUri?: string;
  trustee: Organization;
  users?: OrgUser[];
}

export interface TrustRequestCreate {
  groupIds?: string[];
  userIds?: string[];
}

export interface TrustUpdate {
  dateExpired?: string;
  enabled: boolean;
}

export interface TrustUser {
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
  skills?: UserRoutingSkill[];
  state?: "active" | "inactive" | "deleted";
  station?: UserStations;
  team?: Team;
  title?: string;
  trustUserDetails?: TrustUserDetails;
  username?: string;
  version: number;
  workPlanBidRanks?: WorkPlanBidRanks;
}

export interface TrustUserDetails {
  createdBy?: OrgUser;
  dateCreated?: string;
}

export interface TrustUserEntityListing {
  entities?: TrustUser[];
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

export interface Trustee {
  createdBy?: OrgUser;
  dateCreated?: string;
  dateExpired?: string;
  enabled: boolean;
  hasFullAccess?: boolean;
  id?: string;
  isTrustedUser?: boolean;
  organization?: Organization;
  selfUri?: string;
  usesDefaultRole?: boolean;
}

export interface TrusteeAuditQueryRequest {
  endDate?: string;
  facets?: Facet[];
  filters?: Filter[];
  queryPhrase?: string;
  startDate?: string;
  trusteeOrganizationIds: string[];
  trusteeUserIds: string[];
}

export interface TrusteeAuthorization {
  permissions?: string[];
}

export interface TrusteeReferenceList {
  entities?: AddressableEntityRef[];
}

export interface Trustor {
  authorization?: TrusteeAuthorization;
  createdBy?: OrgUser;
  dateCreated?: string;
  enabled: boolean;
  id?: string;
  organization?: Organization;
  selfUri?: string;
}

export interface TrustorAuditQueryRequest {
  endDate?: string;
  facets?: Facet[];
  filters?: Filter[];
  queryPhrase?: string;
  startDate?: string;
  trusteeUserIds: string[];
  trustorOrganizationId: string;
}

export interface TrustorEntityListing {
  entities?: Trustor[];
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

export interface deleteOrgauthorizationTrusteeOptions {
  signal?: AbortSignal;
}
export declare function deleteOrgauthorizationTrustee(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  options?: deleteOrgauthorizationTrusteeOptions
): Promise<void>;

export interface deleteOrgauthorizationTrusteeCloneduserOptions {
  signal?: AbortSignal;
}
export declare function deleteOrgauthorizationTrusteeCloneduser(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  trusteeUserId: string,
  options?: deleteOrgauthorizationTrusteeCloneduserOptions
): Promise<void>;

export interface deleteOrgauthorizationTrusteeGroupOptions {
  signal?: AbortSignal;
}
export declare function deleteOrgauthorizationTrusteeGroup(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  trusteeGroupId: string,
  options?: deleteOrgauthorizationTrusteeGroupOptions
): Promise<void>;

export interface deleteOrgauthorizationTrusteeGroupRolesOptions {
  signal?: AbortSignal;
}
export declare function deleteOrgauthorizationTrusteeGroupRoles(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  trusteeGroupId: string,
  options?: deleteOrgauthorizationTrusteeGroupRolesOptions
): Promise<void>;

export interface deleteOrgauthorizationTrusteeUserOptions {
  signal?: AbortSignal;
}
export declare function deleteOrgauthorizationTrusteeUser(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  trusteeUserId: string,
  options?: deleteOrgauthorizationTrusteeUserOptions
): Promise<void>;

export interface deleteOrgauthorizationTrusteeUserRolesOptions {
  signal?: AbortSignal;
}
export declare function deleteOrgauthorizationTrusteeUserRoles(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  trusteeUserId: string,
  options?: deleteOrgauthorizationTrusteeUserRolesOptions
): Promise<void>;

export interface deleteOrgauthorizationTrustorOptions {
  signal?: AbortSignal;
}
export declare function deleteOrgauthorizationTrustor(
  client: GenesysPKCEClient,
  trustorOrgId: string,
  options?: deleteOrgauthorizationTrustorOptions
): Promise<void>;

export interface deleteOrgauthorizationTrustorCloneduserOptions {
  signal?: AbortSignal;
}
export declare function deleteOrgauthorizationTrustorCloneduser(
  client: GenesysPKCEClient,
  trustorOrgId: string,
  trusteeUserId: string,
  options?: deleteOrgauthorizationTrustorCloneduserOptions
): Promise<void>;

export interface deleteOrgauthorizationTrustorGroupOptions {
  signal?: AbortSignal;
}
export declare function deleteOrgauthorizationTrustorGroup(
  client: GenesysPKCEClient,
  trustorOrgId: string,
  trustorGroupId: string,
  options?: deleteOrgauthorizationTrustorGroupOptions
): Promise<void>;

export interface deleteOrgauthorizationTrustorUserOptions {
  signal?: AbortSignal;
}
export declare function deleteOrgauthorizationTrustorUser(
  client: GenesysPKCEClient,
  trustorOrgId: string,
  trusteeUserId: string,
  options?: deleteOrgauthorizationTrustorUserOptions
): Promise<void>;

export interface getOrgauthorizationPairingOptions {
  signal?: AbortSignal;
}
export declare function getOrgauthorizationPairing(
  client: GenesysPKCEClient,
  pairingId: string,
  options?: getOrgauthorizationPairingOptions
): Promise<TrustRequest>;

export interface getOrgauthorizationTrusteeOptions {
  signal?: AbortSignal;
}
export declare function getOrgauthorizationTrustee(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  options?: getOrgauthorizationTrusteeOptions
): Promise<Trustee>;

export interface getOrgauthorizationTrusteeClonedusersOptions {
  signal?: AbortSignal;
}
export declare function getOrgauthorizationTrusteeClonedusers(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  options?: getOrgauthorizationTrusteeClonedusersOptions
): Promise<ClonedUserEntityListing>;

export interface getOrgauthorizationTrusteeGroupOptions {
  signal?: AbortSignal;
}
export declare function getOrgauthorizationTrusteeGroup(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  trusteeGroupId: string,
  options?: getOrgauthorizationTrusteeGroupOptions
): Promise<TrustGroup>;

export interface getOrgauthorizationTrusteeGroupRolesOptions {
  signal?: AbortSignal;
}
export declare function getOrgauthorizationTrusteeGroupRoles(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  trusteeGroupId: string,
  options?: getOrgauthorizationTrusteeGroupRolesOptions
): Promise<UserAuthorization>;

export interface getOrgauthorizationTrusteeGroupsOptions {
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function getOrgauthorizationTrusteeGroups(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  options?: getOrgauthorizationTrusteeGroupsOptions
): Promise<TrustGroupEntityListing>;

export declare function getOrgauthorizationTrusteeGroupsAllPages(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  options?: getOrgauthorizationTrusteeGroupsOptions
): Promise<TrustGroup[]>;

export interface getOrgauthorizationTrusteeUserOptions {
  signal?: AbortSignal;
}
export declare function getOrgauthorizationTrusteeUser(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  trusteeUserId: string,
  options?: getOrgauthorizationTrusteeUserOptions
): Promise<TrustUser>;

export interface getOrgauthorizationTrusteeUserRolesOptions {
  signal?: AbortSignal;
}
export declare function getOrgauthorizationTrusteeUserRoles(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  trusteeUserId: string,
  options?: getOrgauthorizationTrusteeUserRolesOptions
): Promise<UserAuthorization>;

export interface getOrgauthorizationTrusteeUsersOptions {
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function getOrgauthorizationTrusteeUsers(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  options?: getOrgauthorizationTrusteeUsersOptions
): Promise<TrustUserEntityListing>;

export declare function getOrgauthorizationTrusteeUsersAllPages(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  options?: getOrgauthorizationTrusteeUsersOptions
): Promise<TrustUser[]>;

export interface getOrgauthorizationTrusteesOptions {
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function getOrgauthorizationTrustees(
  client: GenesysPKCEClient,
  options?: getOrgauthorizationTrusteesOptions
): Promise<TrustEntityListing>;

export declare function getOrgauthorizationTrusteesAllPages(
  client: GenesysPKCEClient,
  options?: getOrgauthorizationTrusteesOptions
): Promise<Trustee[]>;

export interface getOrgauthorizationTrusteesCareOptions {
  signal?: AbortSignal;
}
export declare function getOrgauthorizationTrusteesCare(
  client: GenesysPKCEClient,
  options?: getOrgauthorizationTrusteesCareOptions
): Promise<TrusteeReferenceList>;

export interface getOrgauthorizationTrusteesDefaultOptions {
  signal?: AbortSignal;
}
export declare function getOrgauthorizationTrusteesDefault(
  client: GenesysPKCEClient,
  options?: getOrgauthorizationTrusteesDefaultOptions
): Promise<Trustee>;

export interface getOrgauthorizationTrustorOptions {
  signal?: AbortSignal;
}
export declare function getOrgauthorizationTrustor(
  client: GenesysPKCEClient,
  trustorOrgId: string,
  options?: getOrgauthorizationTrustorOptions
): Promise<Trustor>;

export interface getOrgauthorizationTrustorCloneduserOptions {
  signal?: AbortSignal;
}
export declare function getOrgauthorizationTrustorCloneduser(
  client: GenesysPKCEClient,
  trustorOrgId: string,
  trusteeUserId: string,
  options?: getOrgauthorizationTrustorCloneduserOptions
): Promise<ClonedUser>;

export interface getOrgauthorizationTrustorClonedusersOptions {
  signal?: AbortSignal;
}
export declare function getOrgauthorizationTrustorClonedusers(
  client: GenesysPKCEClient,
  trustorOrgId: string,
  options?: getOrgauthorizationTrustorClonedusersOptions
): Promise<ClonedUserEntityListing>;

export interface getOrgauthorizationTrustorGroupOptions {
  signal?: AbortSignal;
}
export declare function getOrgauthorizationTrustorGroup(
  client: GenesysPKCEClient,
  trustorOrgId: string,
  trustorGroupId: string,
  options?: getOrgauthorizationTrustorGroupOptions
): Promise<TrustGroup>;

export interface getOrgauthorizationTrustorGroupsOptions {
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function getOrgauthorizationTrustorGroups(
  client: GenesysPKCEClient,
  trustorOrgId: string,
  options?: getOrgauthorizationTrustorGroupsOptions
): Promise<TrustGroupEntityListing>;

export declare function getOrgauthorizationTrustorGroupsAllPages(
  client: GenesysPKCEClient,
  trustorOrgId: string,
  options?: getOrgauthorizationTrustorGroupsOptions
): Promise<TrustGroup[]>;

export interface getOrgauthorizationTrustorUserOptions {
  signal?: AbortSignal;
}
export declare function getOrgauthorizationTrustorUser(
  client: GenesysPKCEClient,
  trustorOrgId: string,
  trusteeUserId: string,
  options?: getOrgauthorizationTrustorUserOptions
): Promise<TrustUser>;

export interface getOrgauthorizationTrustorUsersOptions {
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function getOrgauthorizationTrustorUsers(
  client: GenesysPKCEClient,
  trustorOrgId: string,
  options?: getOrgauthorizationTrustorUsersOptions
): Promise<TrustUserEntityListing>;

export declare function getOrgauthorizationTrustorUsersAllPages(
  client: GenesysPKCEClient,
  trustorOrgId: string,
  options?: getOrgauthorizationTrustorUsersOptions
): Promise<TrustUser[]>;

export interface getOrgauthorizationTrustorsOptions {
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function getOrgauthorizationTrustors(
  client: GenesysPKCEClient,
  options?: getOrgauthorizationTrustorsOptions
): Promise<TrustorEntityListing>;

export declare function getOrgauthorizationTrustorsAllPages(
  client: GenesysPKCEClient,
  options?: getOrgauthorizationTrustorsOptions
): Promise<Trustor[]>;

export interface postOrgauthorizationPairingsOptions {
  signal?: AbortSignal;
}
export declare function postOrgauthorizationPairings(
  client: GenesysPKCEClient,
  body: TrustRequestCreate,
  options?: postOrgauthorizationPairingsOptions
): Promise<TrustRequest>;

export interface postOrgauthorizationTrusteeGroupsOptions {
  signal?: AbortSignal;
}
export declare function postOrgauthorizationTrusteeGroups(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  body: TrustMemberCreate,
  options?: postOrgauthorizationTrusteeGroupsOptions
): Promise<TrustGroup>;

export interface postOrgauthorizationTrusteeUsersOptions {
  signal?: AbortSignal;
}
export declare function postOrgauthorizationTrusteeUsers(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  body: TrustMemberCreate,
  options?: postOrgauthorizationTrusteeUsersOptions
): Promise<TrustUser>;

export interface postOrgauthorizationTrusteesOptions {
  signal?: AbortSignal;
}
export declare function postOrgauthorizationTrustees(
  client: GenesysPKCEClient,
  body: TrustCreate,
  options?: postOrgauthorizationTrusteesOptions
): Promise<Trustee>;

export interface postOrgauthorizationTrusteesAuditsOptions {
  pageSize?: number;
  pageNumber?: number;
  sortBy?: string;
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function postOrgauthorizationTrusteesAudits(
  client: GenesysPKCEClient,
  body: TrusteeAuditQueryRequest,
  options?: postOrgauthorizationTrusteesAuditsOptions
): Promise<AuditQueryResponse>;

export interface postOrgauthorizationTrusteesCareOptions {
  assignDefaultRole?: boolean;
  autoExpire?: boolean;
  assignFullAccess?: boolean;
  allowTrustedUserAccess?: boolean;
  signal?: AbortSignal;
}
export declare function postOrgauthorizationTrusteesCare(
  client: GenesysPKCEClient,
  options?: postOrgauthorizationTrusteesCareOptions
): Promise<TrustEntityListing>;

export interface postOrgauthorizationTrusteesDefaultOptions {
  assignDefaultRole?: boolean;
  autoExpire?: boolean;
  signal?: AbortSignal;
}
export declare function postOrgauthorizationTrusteesDefault(
  client: GenesysPKCEClient,
  options?: postOrgauthorizationTrusteesDefaultOptions
): Promise<Trustee>;

export interface postOrgauthorizationTrustorAuditsOptions {
  pageSize?: number;
  pageNumber?: number;
  sortBy?: string;
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function postOrgauthorizationTrustorAudits(
  client: GenesysPKCEClient,
  body: TrustorAuditQueryRequest,
  options?: postOrgauthorizationTrustorAuditsOptions
): Promise<AuditQueryResponse>;

export interface putOrgauthorizationTrusteeOptions {
  signal?: AbortSignal;
}
export declare function putOrgauthorizationTrustee(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  body: TrustUpdate,
  options?: putOrgauthorizationTrusteeOptions
): Promise<Trustee>;

export interface putOrgauthorizationTrusteeGroupRoledivisionsOptions {
  signal?: AbortSignal;
}
export declare function putOrgauthorizationTrusteeGroupRoledivisions(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  trusteeGroupId: string,
  body: RoleDivisionGrants,
  options?: putOrgauthorizationTrusteeGroupRoledivisionsOptions
): Promise<UserAuthorization>;

export interface putOrgauthorizationTrusteeGroupRolesOptions {
  signal?: AbortSignal;
}
export declare function putOrgauthorizationTrusteeGroupRoles(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  trusteeGroupId: string,
  body: string[],
  options?: putOrgauthorizationTrusteeGroupRolesOptions
): Promise<UserAuthorization>;

export interface putOrgauthorizationTrusteeUserRoledivisionsOptions {
  signal?: AbortSignal;
}
export declare function putOrgauthorizationTrusteeUserRoledivisions(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  trusteeUserId: string,
  body: RoleDivisionGrants,
  options?: putOrgauthorizationTrusteeUserRoledivisionsOptions
): Promise<UserAuthorization>;

export interface putOrgauthorizationTrusteeUserRolesOptions {
  signal?: AbortSignal;
}
export declare function putOrgauthorizationTrusteeUserRoles(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  trusteeUserId: string,
  body: string[],
  options?: putOrgauthorizationTrusteeUserRolesOptions
): Promise<UserAuthorization>;

export interface putOrgauthorizationTrustorCloneduserOptions {
  signal?: AbortSignal;
}
export declare function putOrgauthorizationTrustorCloneduser(
  client: GenesysPKCEClient,
  trustorOrgId: string,
  trusteeUserId: string,
  options?: putOrgauthorizationTrustorCloneduserOptions
): Promise<ClonedUser>;

export interface putOrgauthorizationTrustorGroupOptions {
  signal?: AbortSignal;
}
export declare function putOrgauthorizationTrustorGroup(
  client: GenesysPKCEClient,
  trustorOrgId: string,
  trustorGroupId: string,
  options?: putOrgauthorizationTrustorGroupOptions
): Promise<TrustGroup>;

export interface putOrgauthorizationTrustorUserOptions {
  signal?: AbortSignal;
}
export declare function putOrgauthorizationTrustorUser(
  client: GenesysPKCEClient,
  trustorOrgId: string,
  trusteeUserId: string,
  options?: putOrgauthorizationTrustorUserOptions
): Promise<TrustUser>;

