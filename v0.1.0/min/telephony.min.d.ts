import type { GenesysPKCEClient } from './client.min.js';

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface AgentGreeting {
  id?: string;
  inboundPrompt?: Prompt;
  inboundPromptDefaultLanguage?: string;
  outboundPrompt?: Prompt;
  outboundPromptDefaultLanguage?: string;
  selfUri?: string;
}

export interface AudioFormat {
  bitsPerSample?: number;
  channels?: number;
  encoding?: "ULAW" | "ALAW" | "PCM";
  sampleRate?: number;
}

export interface Biography {
  biography?: string;
  education?: Education[];
  hobbies?: string[];
  interests?: string[];
  spouse?: string;
}

export interface BulkEntityErrorPrefix {
  code?: string;
  details?: BulkErrorDetail[];
  entity?: Prefix;
  message?: string;
  retryable?: boolean;
  status?: number;
}

export interface BulkErrorDetail {
  fieldName?: string;
  message?: string;
  value?: string;
}

export interface BulkPrefixesRequest {
  entities: Prefix[];
}

export interface BulkPrefixesResponse {
  errorCount?: number;
  errorIndexes?: number[];
  results?: BulkResponseResultPrefixPrefixBulkEntityErrorPrefix[];
}

export interface BulkResponseResultPrefixPrefixBulkEntityErrorPrefix {
  entity?: Prefix;
  error?: BulkEntityErrorPrefix;
  id?: string;
  status?: number;
  success?: boolean;
}

export interface CallSimulationResult {
  allowed: boolean;
  level?: "NGN" | "BlockPrefixSupport" | "AllowPrefix" | "BlockPrefix" | "HighCost";
  matchedPrefix?: string;
}

export interface CallerId {
  customNumber: string;
}

export interface CallerIdGroup {
  callerIds?: CallerId[];
  createdBy?: string;
  createdByApp?: string;
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  directoryGroups?: DomainEntityRef[];
  division?: Division;
  id?: string;
  modifiedBy?: string;
  modifiedByApp?: string;
  name: string;
  selfUri?: string;
  users?: DomainEntityRef[];
  version?: number;
}

export interface CallerIdGroupEntityListing {
  entities?: CallerIdGroup[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  selfUri?: string;
  total?: number;
  totalNumberOfEntities?: number;
}

export interface CallerIdGroupSearchCriteria {
  dateFormat?: string;
  endValue?: string;
  fields?: string[];
  group?: CallerIdGroupSearchCriteria[];
  operator?: "AND" | "OR" | "NOT";
  startValue?: string;
  type: "EXACT" | "STARTS_WITH" | "CONTAINS";
  value?: string;
  values?: string[];
}

export interface CallerIdGroupSearchRequest {
  pageNumber?: number;
  pageSize?: number;
  query: CallerIdGroupSearchCriteria[];
  sort?: SearchSort[];
  sortBy?: string;
  sortOrder?: "ASC" | "DESC" | "SCORE";
}

export interface CallerIdGroupsSearchResponse {
  currentPage?: string;
  nextPage?: string;
  pageCount: number;
  pageNumber: number;
  pageSize: number;
  previousPage?: string;
  results: CallerIdGroup[];
  total: number;
  types: string[];
}

export interface CallerIdOwnerDomainEntityRef {
  id?: string;
  name?: string;
  selfUri?: string;
  type: "User" | "Group" | "CallerIdGroup";
}

export interface Callheader {
  headers?: Record<string, string[]>;
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface Callmessage {
  id?: string;
  message?: string;
  name?: string;
  selfUri?: string;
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

export interface CreateOrganizationLink {
  targetOrganizationId: string;
  targetRegion: string;
}

export interface Detail {
  entityId?: string;
  entityName?: string;
  errorCode?: string;
  fieldName?: string;
}

export interface DisasterRecoveryAllRoutingRequest {
  sourceOrganizationId: string;
  switchOrganizationId: string;
  targetRegion: string;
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

export interface HomerRecord {
  auth?: string;
  authUser?: string;
  callid?: string;
  callidAleg?: string;
  contactIp?: string;
  contactPort?: string;
  contactUser?: string;
  contentType?: string;
  conversationId?: string;
  correlationId?: string;
  cseq?: string;
  date?: string;
  dbnode?: string;
  destinationAlias?: string;
  destinationIp?: string;
  destinationPort?: string;
  diversion?: string;
  family?: string;
  fromDomain?: string;
  fromTag?: string;
  fromUser?: string;
  id?: string;
  method?: string;
  microTs?: string;
  milliTs?: string;
  msg?: string;
  name?: string;
  node?: string;
  originatorIp?: string;
  originatorPort?: string;
  participantId?: string;
  pidUser?: string;
  proto?: string;
  reason?: string;
  replyReason?: string;
  rtpStat?: string;
  ruri?: string;
  ruriDomain?: string;
  ruriUser?: string;
  selfUri?: string;
  sourceAlias?: string;
  sourceIp?: string;
  sourcePort?: string;
  toDomain?: string;
  toTag?: string;
  toUser?: string;
  trans?: string;
  type?: string;
  userAgent?: string;
  via1?: string;
  via1Branch?: string;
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

export interface MediaRegions {
  awsCoreRegions?: string[];
  awsHomeRegion?: string;
  awsSatelliteRegions?: string[];
}

export interface MediaSummary {
  contactCenter?: MediaSummaryDetail;
  enterprise?: MediaSummaryDetail;
}

export interface MediaSummaryDetail {
  active?: number;
  acw?: number;
}

export interface NumberRouting {
  activeOrganizationId?: string;
  carrierCode?: string;
  linkedOrganizationIds?: string[];
  numberId?: string;
  ownerOrganizationId?: string;
  pendingOrganizationId?: string;
  region?: string;
  status?: "Normal" | "Redirected" | "Pending";
}

export interface NumberRoutingListing {
  entities?: NumberRouting[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface NumberRoutingRequest {
  numberId?: string;
  organizationId?: string;
  targetRegion?: string;
}

export interface NumberRoutingResetOrganizationRequest {
  resetOrganizationId: string;
}

export interface OAuthLastTokenIssued {
  dateIssued?: string;
}

export interface Operation {
  actionName?: "CREATE" | "CHECKIN" | "CHECKOUT" | "DEBUG" | "DELETE" | "HISTORY" | "PUBLISH" | "REVERT" | "SAVE" | "STATE_CHANGE" | "UPDATE" | "VALIDATE";
  actionStatus?: "LOCKED" | "UNLOCKED" | "STARTED" | "PENDING_GENERATION" | "PENDING_BACKEND_NOTIFICATION" | "SUCCESS" | "FAILURE";
  client?: DomainEntityRef;
  complete?: boolean;
  errorCode?: string;
  errorDetails?: Detail[];
  errorMessage?: string;
  errorMessageParams?: Record<string, string>;
  id?: string;
  user?: User;
}

export interface OrganizationCallMetrics {
  autoScaleInProgress: "Up" | "Down" | "None" | "Unknown";
  autoScalingTriggerPercentage: number;
  concurrentCallCount: number;
  concurrentCallSessionCount: number;
  cpuIntensity: "Low" | "Medium" | "High" | "Unknown";
  maxCallCapacity: number;
  maxCallSessionCapacity: number;
  memoryIntensity: "Low" | "Medium" | "High" | "Unknown";
  usage: number;
}

export interface OrganizationLink {
  sourceOrganizationId: string;
  sourceRegion: string;
  status?: "Approved" | "Pending" | "ApprovalPending" | "Rejected";
  targetOrganizationId: string;
  targetRegion: string;
}

export interface OrganizationLinkApprovalRequest {
  approval: boolean;
}

export interface OrganizationLinkResponse {
  sourceOrganizationId?: string;
  sourceRegion?: string;
  status?: "Approved" | "Pending" | "ApprovalPending" | "Rejected";
  targetName?: string;
  targetOrganizationId?: string;
  targetRegion?: string;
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

export interface OwnedCallerId {
  customNumber: string;
  owner: CallerIdOwnerDomainEntityRef;
}

export interface OwnedCallerIdPagedEntityListing {
  entities?: OwnedCallerId[];
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  total?: number;
}

export interface Prefix {
  action?: "Add" | "Delete";
  countryCode: string;
  number?: string;
  type?: "Allow" | "Block";
}

export interface PrefixListing {
  entities?: PrefixListingItem[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface PrefixListingItem {
  countryCode?: string;
  number?: string;
  type?: "Allow" | "Block";
}

export interface PresenceDefinition {
  id?: string;
  selfUri?: string;
  systemPresence?: string;
}

export interface Prompt {
  currentOperation?: Operation;
  description?: string;
  division?: WritableStarrableDivision;
  id?: string;
  name: string;
  resources?: PromptAsset[];
  selfUri?: string;
}

export interface PromptAsset {
  audioFormat?: AudioFormat;
  durationSeconds?: number;
  id?: string;
  language?: string;
  languageDefault?: boolean;
  mediaUri?: string;
  name?: string;
  promptId?: string;
  selfUri?: string;
  tags?: Record<string, string[]>;
  text?: string;
  ttsString?: string;
  uploadStatus?: "created" | "uploaded" | "transcoded" | "transcodeFailed";
  uploadUri?: string;
}

export interface RegionResponse {
  regionName?: string;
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

export interface SIPSearchPublicRequest {
  callId?: string;
  conversationId?: string;
  dateEnd: string;
  dateStart: string;
  fromUser?: string;
  id?: string;
  name?: string;
  participantId?: string;
  selfUri?: string;
  toUser?: string;
}

export interface SearchSort {
  sortBy?: string;
  sortOrder?: "ASC" | "DESC" | "SCORE";
}

export interface SelfAgentGreeting {
  id?: string;
  inboundPrompt?: Prompt;
  inboundPromptDefaultLanguage?: string;
  outboundPrompt?: Prompt;
  outboundPromptDefaultLanguage?: string;
  selfUri?: string;
}

export interface SignedUrlResponse {
  id?: string;
  name?: string;
  selfUri?: string;
  url?: string;
}

export interface SipDownloadResponse {
  documentId?: string;
  downloadId?: string;
}

export interface SipSearchResult {
  auth?: string;
  count?: number;
  data?: HomerRecord[];
  id?: string;
  message?: string;
  selfUri?: string;
  sid?: string;
  status?: number;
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

export interface TelephonySettings {
  blockCallerIdAccessCode?: string;
  persistentConnectionRequired?: boolean;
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

export interface WritableStarrableDivision {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface deleteTelephonyCalleridgroupOptions {
  signal?: AbortSignal;
}
export declare function deleteTelephonyCalleridgroup(
  client: GenesysPKCEClient,
  callerIdGroupId: string,
  options?: deleteTelephonyCalleridgroupOptions
): Promise<void>;

export interface deleteTelephonyOrganizationLinkTargetOrganizationIdOptions {
  signal?: AbortSignal;
}
export declare function deleteTelephonyOrganizationLinkTargetOrganizationId(
  client: GenesysPKCEClient,
  targetOrganizationId: string,
  options?: deleteTelephonyOrganizationLinkTargetOrganizationIdOptions
): Promise<void>;

export interface getTelephonyAgentGreetingsOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyAgentGreetings(
  client: GenesysPKCEClient,
  agentId: string,
  options?: getTelephonyAgentGreetingsOptions
): Promise<AgentGreeting>;

export interface getTelephonyAgentsGreetingsMeOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyAgentsGreetingsMe(
  client: GenesysPKCEClient,
  options?: getTelephonyAgentsGreetingsMeOptions
): Promise<SelfAgentGreeting>;

export interface getTelephonyCalleridgroupOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyCalleridgroup(
  client: GenesysPKCEClient,
  callerIdGroupId: string,
  options?: getTelephonyCalleridgroupOptions
): Promise<CallerIdGroup>;

export interface getTelephonyCalleridgroupsOptions {
  pageSize?: number;
  pageNumber?: number;
  divisionId?: string[];
  signal?: AbortSignal;
}
export declare function getTelephonyCalleridgroups(
  client: GenesysPKCEClient,
  options?: getTelephonyCalleridgroupsOptions
): Promise<CallerIdGroupEntityListing>;

export declare function getTelephonyCalleridgroupsAllPages(
  client: GenesysPKCEClient,
  options?: getTelephonyCalleridgroupsOptions
): Promise<CallerIdGroup[]>;

export interface getTelephonyCalleridgroupsEffectiveMeOptions {
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function getTelephonyCalleridgroupsEffectiveMe(
  client: GenesysPKCEClient,
  options?: getTelephonyCalleridgroupsEffectiveMeOptions
): Promise<OwnedCallerIdPagedEntityListing>;

export declare function getTelephonyCalleridgroupsEffectiveMeAllPages(
  client: GenesysPKCEClient,
  options?: getTelephonyCalleridgroupsEffectiveMeOptions
): Promise<OwnedCallerId[]>;

export interface getTelephonyCallsMetricsOptions {
  metricType?: string;
  signal?: AbortSignal;
}
export declare function getTelephonyCallsMetrics(
  client: GenesysPKCEClient,
  options?: getTelephonyCallsMetricsOptions
): Promise<OrganizationCallMetrics>;

export interface getTelephonyMediaregionsOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyMediaregions(
  client: GenesysPKCEClient,
  options?: getTelephonyMediaregionsOptions
): Promise<MediaRegions>;

export interface getTelephonyNumbersRoutingOptions {
  before?: string;
  after?: string;
  pageSize?: string;
  numberId?: string;
  activeRoutingOrganizationId?: string;
  ownerOrganizationId?: string;
  status?: string;
  signal?: AbortSignal;
}
export declare function getTelephonyNumbersRouting(
  client: GenesysPKCEClient,
  options?: getTelephonyNumbersRoutingOptions
): Promise<NumberRoutingListing>;

export interface getTelephonyOrganizationLinkOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyOrganizationLink(
  client: GenesysPKCEClient,
  options?: getTelephonyOrganizationLinkOptions
): Promise<OrganizationLinkResponse[]>;

export interface getTelephonyOrganizationLinkRegionsOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyOrganizationLinkRegions(
  client: GenesysPKCEClient,
  options?: getTelephonyOrganizationLinkRegionsOptions
): Promise<RegionResponse[]>;

export interface getTelephonyPrefixesOptions {
  before?: string;
  after?: string;
  pageSize?: string;
  prefix?: string;
  signal?: AbortSignal;
}
export declare function getTelephonyPrefixes(
  client: GenesysPKCEClient,
  type: string,
  options?: getTelephonyPrefixesOptions
): Promise<PrefixListing>;

export interface getTelephonyPrefixesSimulateCallOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyPrefixesSimulateCall(
  client: GenesysPKCEClient,
  number: string,
  options?: getTelephonyPrefixesSimulateCallOptions
): Promise<CallSimulationResult>;

export interface getTelephonySettingsOptions {
  signal?: AbortSignal;
}
export declare function getTelephonySettings(
  client: GenesysPKCEClient,
  options?: getTelephonySettingsOptions
): Promise<TelephonySettings>;

export interface getTelephonySipmessagesConversationOptions {
  signal?: AbortSignal;
}
export declare function getTelephonySipmessagesConversation(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getTelephonySipmessagesConversationOptions
): Promise<Callmessage>;

export interface getTelephonySipmessagesConversationHeadersOptions {
  keys?: string[];
  signal?: AbortSignal;
}
export declare function getTelephonySipmessagesConversationHeaders(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getTelephonySipmessagesConversationHeadersOptions
): Promise<Callheader>;

export interface getTelephonySiptracesOptions {
  callId?: string;
  toUser?: string;
  fromUser?: string;
  conversationId?: string;
  signal?: AbortSignal;
}
export declare function getTelephonySiptraces(
  client: GenesysPKCEClient,
  dateStart: string,
  dateEnd: string,
  options?: getTelephonySiptracesOptions
): Promise<SipSearchResult>;

export interface getTelephonySiptracesDownloadDownloadIdOptions {
  signal?: AbortSignal;
}
export declare function getTelephonySiptracesDownloadDownloadId(
  client: GenesysPKCEClient,
  downloadId: string,
  options?: getTelephonySiptracesDownloadDownloadIdOptions
): Promise<SignedUrlResponse>;

export interface patchTelephonyOrganizationLinkApproveRequestingOrganizationIdOptions {
  signal?: AbortSignal;
}
export declare function patchTelephonyOrganizationLinkApproveRequestingOrganizationId(
  client: GenesysPKCEClient,
  requestingOrganizationId: string,
  body: OrganizationLinkApprovalRequest,
  options?: patchTelephonyOrganizationLinkApproveRequestingOrganizationIdOptions
): Promise<void>;

export interface postTelephonyCalleridgroupsOptions {
  signal?: AbortSignal;
}
export declare function postTelephonyCalleridgroups(
  client: GenesysPKCEClient,
  body: CallerIdGroup,
  options?: postTelephonyCalleridgroupsOptions
): Promise<CallerIdGroup>;

export interface postTelephonyCalleridgroupsSearchOptions {
  divisionId?: string[];
  signal?: AbortSignal;
}
export declare function postTelephonyCalleridgroupsSearch(
  client: GenesysPKCEClient,
  body: CallerIdGroupSearchRequest,
  options?: postTelephonyCalleridgroupsSearchOptions
): Promise<CallerIdGroupsSearchResponse>;

export interface postTelephonyNumbersRoutingOptions {
  signal?: AbortSignal;
}
export declare function postTelephonyNumbersRouting(
  client: GenesysPKCEClient,
  body: NumberRoutingRequest[],
  options?: postTelephonyNumbersRoutingOptions
): Promise<void>;

export interface postTelephonyNumbersRoutingAllOptions {
  signal?: AbortSignal;
}
export declare function postTelephonyNumbersRoutingAll(
  client: GenesysPKCEClient,
  body: DisasterRecoveryAllRoutingRequest,
  options?: postTelephonyNumbersRoutingAllOptions
): Promise<void>;

export interface postTelephonyNumbersRoutingResetOptions {
  signal?: AbortSignal;
}
export declare function postTelephonyNumbersRoutingReset(
  client: GenesysPKCEClient,
  body: NumberRoutingResetOrganizationRequest,
  options?: postTelephonyNumbersRoutingResetOptions
): Promise<void>;

export interface postTelephonyOrganizationLinkOptions {
  signal?: AbortSignal;
}
export declare function postTelephonyOrganizationLink(
  client: GenesysPKCEClient,
  body: CreateOrganizationLink,
  options?: postTelephonyOrganizationLinkOptions
): Promise<OrganizationLink>;

export interface postTelephonyPrefixesBulkOptions {
  signal?: AbortSignal;
}
export declare function postTelephonyPrefixesBulk(
  client: GenesysPKCEClient,
  body: BulkPrefixesRequest,
  options?: postTelephonyPrefixesBulkOptions
): Promise<BulkPrefixesResponse>;

export interface postTelephonySiptracesDownloadOptions {
  signal?: AbortSignal;
}
export declare function postTelephonySiptracesDownload(
  client: GenesysPKCEClient,
  body: SIPSearchPublicRequest,
  options?: postTelephonySiptracesDownloadOptions
): Promise<SipDownloadResponse>;

export interface putTelephonyAgentGreetingsOptions {
  signal?: AbortSignal;
}
export declare function putTelephonyAgentGreetings(
  client: GenesysPKCEClient,
  agentId: string,
  body: AgentGreeting,
  options?: putTelephonyAgentGreetingsOptions
): Promise<AgentGreeting>;

export interface putTelephonyAgentsGreetingsMeOptions {
  signal?: AbortSignal;
}
export declare function putTelephonyAgentsGreetingsMe(
  client: GenesysPKCEClient,
  body: SelfAgentGreeting,
  options?: putTelephonyAgentsGreetingsMeOptions
): Promise<SelfAgentGreeting>;

export interface putTelephonyCalleridgroupOptions {
  signal?: AbortSignal;
}
export declare function putTelephonyCalleridgroup(
  client: GenesysPKCEClient,
  callerIdGroupId: string,
  body: CallerIdGroup,
  options?: putTelephonyCalleridgroupOptions
): Promise<CallerIdGroup>;

export interface putTelephonySettingsOptions {
  signal?: AbortSignal;
}
export declare function putTelephonySettings(
  client: GenesysPKCEClient,
  body: TelephonySettings,
  options?: putTelephonySettingsOptions
): Promise<TelephonySettings>;

