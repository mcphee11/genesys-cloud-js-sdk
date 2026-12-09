import type { GenesysPKCEClient } from './client.min.js';

export interface Actions {
  skillsToRemove?: SkillsToRemove[];
}

export interface AcwSettings {
  timeoutMs?: number;
  wrapupPrompt?: "MANDATORY" | "OPTIONAL" | "MANDATORY_TIMEOUT" | "MANDATORY_FORCED_TIMEOUT" | "AGENT_REQUESTED";
}

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface AgentOwnedRouting {
  enableAgentOwnedCallbacks?: boolean;
  maxOwnedCallbackDelayHours?: number;
  maxOwnedCallbackHours?: number;
}

export interface AuthorizationPolicy {
  active?: boolean;
  applyToClients?: boolean;
  condition?: PolicyCondition;
  dateModified?: string;
  description?: string;
  effect: "ALLOW" | "DENY";
  id?: string;
  name?: string;
  presetAttributes?: Record<string, TypedAttribute>;
  selfUri?: string;
  subject: Subject;
  targetResource?: string;
}

export interface AuthorizationPolicyEntityListing {
  entities?: AuthorizationPolicy[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface AuthorizationSettings {
  analysisDays?: number;
  analysisEnabled?: boolean;
  dateLastActive?: string;
  dateLastCalculated?: string;
  id?: string;
  selfUri?: string;
}

export interface AuthzDefaultSearchRequest {
  attributeName: string;
  schemaName: string;
}

export interface AuthzDefaultSearchResponse {
  attributeName?: string;
  itemType?: "Conversation" | "Transcript" | "Evaluation" | "Workitem";
  schema?: DomainEntityRef;
}

export interface AuthzDivision {
  description: string;
  homeDivision?: boolean;
  id?: string;
  name?: string;
  objectCounts?: Record<string, number>;
  selfUri?: string;
}

export interface AuthzDivisionCursorListing {
  entities?: AuthzDivision[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface AuthzDivisionEntityListing {
  entities?: AuthzDivision[];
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

export interface AuthzDivisionGrantEntityListing {
  entities?: AuthzGrant[];
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  total?: number;
}

export interface AuthzGrant {
  division?: AuthzDivision;
  grantMadeAt?: string;
  role?: AuthzGrantRole;
  subjectId?: string;
}

export interface AuthzGrantPolicy {
  actions?: string[];
  condition?: string;
  domain?: string;
  entityName?: string;
}

export interface AuthzGrantRole {
  default?: boolean;
  description?: string;
  id?: string;
  name?: string;
  policies?: AuthzGrantPolicy[];
  selfUri?: string;
}

export interface AuthzSubject {
  grants?: AuthzGrant[];
  id?: string;
  name?: string;
  selfUri?: string;
  version?: number;
}

export interface Biography {
  biography?: string;
  education?: Education[];
  hobbies?: string[];
  interests?: string[];
  spouse?: string;
}

export interface Bullseye {
  rings?: Ring[];
}

export interface CallbackMediaSettings {
  alertingTimeoutSeconds?: number;
  answeringMachineFlow?: DomainEntityRef;
  answeringMachineReactionType?: "HangUp" | "TransferToQueue" | "TransferToFlow";
  autoAnswerAlertToneSeconds?: number;
  autoDialDelaySeconds?: number;
  autoEndDelaySeconds?: number;
  edgeGroup?: DomainEntityRef;
  enableAgentReservation?: boolean;
  enableAutoAnswer?: boolean;
  enableAutoDialAndEnd?: boolean;
  liveVoiceFlow?: DomainEntityRef;
  liveVoiceReactionType?: "HangUp" | "TransferToQueue" | "TransferToFlow";
  manualAnswerAlertToneSeconds?: number;
  maxCallbackDelayHours?: number;
  maxRetryCount?: number;
  mode?: "AgentFirst" | "CustomerFirst";
  pacingModifier?: number;
  retryDelaySeconds?: number;
  serviceLevel?: ServiceLevel;
  site?: DomainEntityRef;
}

export interface CannedResponseLibraries {
  libraryIds?: string[];
  mode?: "All" | "SelectedOnly" | "None";
}

export interface Chat {
  jabberId?: string;
}

export interface ConditionalGroupActivation {
  pilotRule?: ConditionalGroupActivationPilotRule;
  rules?: ConditionalGroupActivationRule[];
}

export interface ConditionalGroupActivationCondition {
  operator?: "GreaterThan" | "GreaterThanOrEqualTo" | "LessThan" | "LessThanOrEqualTo" | "EqualTo" | "NotEqualTo";
  simpleMetric?: ConditionalGroupActivationSimpleMetric;
  value?: number;
}

export interface ConditionalGroupActivationPilotRule {
  conditionExpression?: string;
  conditions?: ConditionalGroupActivationCondition[];
}

export interface ConditionalGroupActivationRule {
  conditionExpression?: string;
  conditions?: ConditionalGroupActivationCondition[];
  groups?: MemberGroup[];
}

export interface ConditionalGroupActivationSimpleMetric {
  metric?: "EstimatedWaitTime" | "IdleAgentCount" | "ServiceLevel";
  queue?: DomainEntityRef;
}

export interface ConditionalGroupRouting {
  rules?: ConditionalGroupRoutingRule[];
}

export interface ConditionalGroupRoutingRule {
  conditionValue?: number;
  groups?: MemberGroup[];
  metric?: "EstimatedWaitTime" | "ServiceLevel";
  operator?: "GreaterThan" | "GreaterThanOrEqualTo" | "LessThan" | "LessThanOrEqualTo";
  queue?: DomainEntityRef;
  waitSeconds?: number;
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

export interface DirectRouting {
  agentWaitSeconds?: number;
  backupQueueId?: string;
  callMediaSettings?: DirectRoutingMediaSettings;
  emailMediaSettings?: DirectRoutingMediaSettings;
  messageMediaSettings?: DirectRoutingMediaSettings;
  waitForAgent?: boolean;
}

export interface DirectRoutingMediaSettings {
  useAgentAddressOutbound?: boolean;
}

export interface Division {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface DivsPermittedEntityListing {
  allDivsPermitted?: boolean;
  entities?: AuthzDivision[];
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

export interface DomainEntityRef {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface DomainOrgRoleDifference {
  addedPermissionPolicies?: DomainPermissionPolicy[];
  removedPermissionPolicies?: DomainPermissionPolicy[];
  roleFromDefault?: DomainOrganizationRole;
  samePermissionPolicies?: DomainPermissionPolicy[];
  userOrgRole?: DomainOrganizationRole;
}

export interface DomainOrganizationProduct {
  id?: string;
}

export interface DomainOrganizationRole {
  addonLicenses?: string[];
  base?: boolean;
  baseLicense?: string;
  dateLicenseLastUpdated?: string;
  default?: boolean;
  defaultRoleId?: string;
  description?: string;
  id?: string;
  name?: string;
  permissionPolicies?: DomainPermissionPolicy[];
  permissions?: string[];
  roleNeedsUpdate?: boolean;
  selfUri?: string;
  unusedPermissions?: string[];
  userCount?: number;
}

export interface DomainOrganizationRoleCreate {
  addonLicenses?: string[];
  base?: boolean;
  baseLicense?: string;
  dateLicenseLastUpdated?: string;
  default?: boolean;
  defaultRoleId?: string;
  description?: string;
  id?: string;
  name: string;
  permissionPolicies?: DomainPermissionPolicy[];
  permissions?: string[];
  roleNeedsUpdate?: boolean;
  selfUri?: string;
  unusedPermissions?: string[];
  userCount?: number;
}

export interface DomainOrganizationRoleUpdate {
  description?: string;
  id?: string;
  name: string;
  permissionPolicies?: DomainPermissionPolicy[];
  permissions?: string[];
  selfUri?: string;
}

export interface DomainPermission {
  action?: string;
  allowsConditions?: boolean;
  divisionAware?: boolean;
  domain?: string;
  entityType?: string;
  label?: string;
}

export interface DomainPermissionCollection {
  domain?: string;
  id?: string;
  name?: string;
  permissionMap?: Record<string, DomainPermission[]>;
  selfUri?: string;
}

export interface DomainPermissionPolicy {
  actionSet?: string[];
  allowConditions?: boolean;
  domain?: string;
  entityName?: string;
  namedResources?: string[];
  policyDescription?: string;
  policyName?: string;
  resourceConditionNode?: DomainResourceConditionNode;
}

export interface DomainResourceConditionNode {
  conjunction?: "AND" | "OR";
  operands?: DomainResourceConditionValue[];
  operator?: "EQ" | "IN" | "GE" | "GT" | "LE" | "LT";
  terms?: DomainResourceConditionNode[];
  variableName?: string;
}

export interface DomainResourceConditionValue {
  queue?: QueueFullReference;
  team?: TeamFullReference;
  type?: "SCALAR" | "VARIABLE" | "USER" | "TEAM" | "QUEUE";
  user?: UserFullReference;
  value?: string;
}

export interface DomainRole {
  id?: string;
  name?: string;
}

export interface DomainUserDivisionsResult {
  divisions?: string[];
  id?: string;
  name?: string;
  permission?: string;
  selfUri?: string;
}

export interface DomainUserDivisionsResultListing {
  entities?: DomainUserDivisionsResult[];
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

export interface Education {
  dateEnd?: string;
  dateStart?: string;
  fieldOfStudy?: string;
  notes?: string;
  school?: string;
}

export interface EmailAddress {
  email?: string;
  name?: string;
}

export interface EmailMediaSettings {
  alertingTimeoutSeconds?: number;
  allOutboundEmailAddresses?: QueueEmailAddress[];
  autoAnswerAlertToneSeconds?: number;
  enableAutoAnswer?: boolean;
  manualAnswerAlertToneSeconds?: number;
  serviceLevel?: ServiceLevel;
}

export interface EmployerInfo {
  dateHire?: string;
  employeeId?: string;
  employeeType?: string;
  officialName?: string;
}

export interface ExpansionCriterium {
  threshold?: number;
  type?: "TIMEOUT_SECONDS";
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

export interface InactivityTimeoutSettings {
  actionType?: "DISCONNECT" | "SEND_TO_ARCHITECT_FLOW";
  flowId?: DomainEntityRef;
  timeoutSeconds?: number;
}

export interface InboundRoute {
  allowMultipleActions?: boolean;
  autoBcc?: EmailAddress[];
  flow?: DomainEntityRef;
  fromEmail?: string;
  fromName: string;
  historyInclusion?: "Include" | "Exclude" | "Optional";
  id?: string;
  language?: DomainEntityRef;
  mailboxFolders?: string[];
  name?: string;
  pattern: string;
  priority?: number;
  queue?: DomainEntityRef;
  replyEmailAddress?: QueueEmailAddress;
  selfUri?: string;
  signature?: Signature;
  skills?: DomainEntityRef[];
  spamFlow?: DomainEntityRef;
  status?: "Pending" | "Active" | "Removing" | "Error";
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

export interface MediaSettings {
  alertingTimeoutSeconds?: number;
  autoAnswerAlertToneSeconds?: number;
  enableAutoAnswer?: boolean;
  manualAnswerAlertToneSeconds?: number;
  serviceLevel?: ServiceLevel;
}

export interface MediaSummary {
  contactCenter?: MediaSummaryDetail;
  enterprise?: MediaSummaryDetail;
}

export interface MediaSummaryDetail {
  active?: number;
  acw?: number;
}

export interface MemberGroup {
  division?: WritableDivision;
  id?: string;
  memberCount?: number;
  name?: string;
  selfUri?: string;
  type?: "TEAM" | "GROUP" | "SKILLGROUP";
}

export interface MessageMediaSettings {
  alertingTimeoutSeconds?: number;
  autoAnswerAlertToneSeconds?: number;
  enableAutoAnswer?: boolean;
  enableInactivityTimeout?: boolean;
  inactivityTimeoutSettings?: InactivityTimeoutSettings;
  manualAnswerAlertToneSeconds?: number;
  serviceLevel?: ServiceLevel;
  subTypeSettings?: Record<string, MessageSubtypeSettings>;
}

export interface MessageSubtypeSettings {
  enableAutoAnswer?: boolean;
  enableInactivityTimeout?: boolean;
}

export interface OAuthLastTokenIssued {
  dateIssued?: string;
}

export interface OrganizationProductEntityListing {
  entities?: DomainOrganizationProduct[];
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  total?: number;
}

export interface OrganizationRoleEntityListing {
  entities?: DomainOrganizationRole[];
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

export interface Page {
  createdDate?: string;
  id?: string;
  modifiedDate?: string;
  name?: string;
  properties?: Record<string, Record<string, unknown>>;
  rootContainer?: Record<string, Record<string, unknown>>;
  selfUri?: string;
  versionId?: string;
}

export interface PermissionCollectionEntityListing {
  entities?: DomainPermissionCollection[];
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

export interface PolicyAttribute {
  description?: string;
  featureToggle?: string;
  name?: string;
  type?: "BOOLEAN" | "NUMBER" | "STRING" | "STRING_LIST" | "TIME" | "RELATIVE_TIME" | "DATE" | "TIME_RANGE" | "DAY_RANGE" | "IP_ADDRESS" | "IP_CIDR";
}

export interface PolicyAttributeSet {
  id?: string;
  name?: string;
  policyAttributes?: PolicyAttribute[];
  presetAttributes?: Record<string, TypedAttribute>;
  selfUri?: string;
}

export interface PolicyCondition {
}

export interface PolicyConditionResult {
  name?: string;
  result?: boolean;
}

export interface PolicyTestPayload {
  attributeData: Record<string, TypedAttribute>;
}

export interface PolicyTestResult {
  id?: string;
  name?: string;
  policyConditionResults?: PolicyConditionResult[];
  result?: string;
}

export interface PresenceDefinition {
  id?: string;
  selfUri?: string;
  systemPresence?: string;
}

export interface QueueEmailAddress {
  domain?: DomainEntityRef;
  route?: InboundRoute;
}

export interface QueueFullReference {
  acwSettings?: AcwSettings;
  agentOwnedRouting?: AgentOwnedRouting;
  autoAnswerOnly?: boolean;
  bullseye?: Bullseye;
  callingPartyName?: string;
  callingPartyNumber?: string;
  cannedResponseLibraries?: CannedResponseLibraries;
  conditionalGroupActivation?: ConditionalGroupActivation;
  conditionalGroupRouting?: ConditionalGroupRouting;
  createdBy?: string;
  dateCreated?: string;
  dateModified?: string;
  defaultMediaLanguage?: string;
  defaultScripts?: Record<string, Script>;
  description?: string;
  directRouting?: DirectRouting;
  division?: Division;
  emailInQueueFlow?: DomainEntityRef;
  enableAudioMonitoring?: boolean;
  enableManualAssignment?: boolean;
  enableTranscription?: boolean;
  id?: string;
  joinedMemberCount?: number;
  lastAgentRoutingMode?: "Disabled" | "QueueMembersOnly" | "AnyAgent";
  mediaSettings?: QueueMediaSettings;
  memberCount?: number;
  memberGroups?: MemberGroup[];
  messageInQueueFlow?: DomainEntityRef;
  modifiedBy?: string;
  name?: string;
  onHoldPrompt?: DomainEntityRef;
  outboundEmailAddress?: QueueEmailAddress;
  outboundMessagingAddresses?: QueueMessagingAddresses;
  peerId?: string;
  queueFlow?: DomainEntityRef;
  routingRules?: RoutingRule[];
  scoringMethod?: "TimestampAndPriority" | "PriorityOnly";
  selfUri?: string;
  skillEvaluationMethod?: "NONE" | "BEST" | "ALL";
  suppressInQueueCallRecording?: boolean;
  userMemberCount?: number;
  whisperPrompt?: DomainEntityRef;
}

export interface QueueMediaSettings {
  call?: MediaSettings;
  callback?: CallbackMediaSettings;
  chat?: MediaSettings;
  email?: EmailMediaSettings;
  message?: MessageMediaSettings;
}

export interface QueueMessagingAddresses {
  openMessagingRecipient?: DomainEntityRef;
  smsAddress?: DomainEntityRef;
  whatsAppRecipient?: DomainEntityRef;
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

export interface Ring {
  actions?: Actions;
  expansionCriteria?: ExpansionCriterium[];
  memberGroups?: MemberGroup[];
}

export interface RoleDivisionGrants {
  grants: RoleDivisionPair[];
}

export interface RoleDivisionPair {
  divisionId: string;
  roleId: string;
}

export interface RoleSettings {
  authorizationGrantDivisionAware?: boolean;
  backfillEnabled?: boolean;
  genesysOrgPolicyBypass?: boolean;
  id?: string;
  selfUri?: string;
}

export interface RoutingRule {
  operator?: "MEETS_THRESHOLD" | "ANY";
  threshold?: number;
  waitSeconds?: number;
}

export interface RoutingStatus {
  startTime?: string;
  status?: "OFF_QUEUE" | "IDLE" | "INTERACTING" | "NOT_RESPONDING" | "COMMUNICATING";
  userId?: string;
}

export interface Script {
  createdDate?: string;
  customActions?: Record<string, unknown>;
  division?: Division;
  features?: Record<string, unknown>;
  id?: string;
  modifiedDate?: string;
  name?: string;
  pages?: Page[];
  publishedDate?: string;
  selfUri?: string;
  startPageId?: string;
  startPageName?: string;
  variables?: Record<string, unknown>;
  versionDate?: string;
  versionId?: string;
}

export interface ServiceLevel {
  durationMs?: number;
  percentage?: number;
}

export interface Signature {
  alwaysIncluded?: boolean;
  cannedResponseId?: string;
  enabled?: boolean;
  inclusionType?: "Draft" | "Send" | "SendOnce";
}

export interface SkillsToRemove {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface Subject {
  id?: string;
  type?: "USER" | "CLIENT" | "GROUP" | "TEAM" | "ALL";
}

export interface SubjectDivisionGrants {
  divisions?: Division[];
  id?: string;
  name?: string;
  selfUri?: string;
  type?: "PC_USER" | "PC_GROUP" | "PC_OAUTH_CLIENT" | "PC_TRUSTEE_USER" | "PC_TRUSTEE_GROUP" | "UNKNOWN";
}

export interface SubjectDivisionGrantsEntityListing {
  entities?: SubjectDivisionGrants[];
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

export interface SubjectDivisions {
  divisionIds: string[];
  subjectIds: string[];
}

export interface TargetAttributeValue {
  description?: string;
  policyAttributes?: PolicyAttribute[];
}

export interface TargetAttributes {
  baseAttributes?: PolicyAttribute[];
  targetAttributes?: Record<string, TargetAttributeValue>;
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

export interface TeamFullReference {
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  division?: WritableDivision;
  id?: string;
  memberCount?: number;
  name: string;
  selfUri?: string;
}

export interface TypedAttribute {
  type?: string;
  value?: string;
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

export interface UserFullReference {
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

export interface UserReference {
  id?: string;
  selfUri?: string;
}

export interface UserReferenceEntityListing {
  entities?: UserReference[];
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  total?: number;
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

export interface ValidationErrorListing {
  entities?: ValidationErrorResponse[];
}

export interface ValidationErrorResponse {
  arguments?: Record<string, string>;
  errorType?: string;
  message?: string;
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

export interface deleteAuthorizationCustomattributesItemtypeOptions {
  signal?: AbortSignal;
}
export declare function deleteAuthorizationCustomattributesItemtype(
  client: GenesysPKCEClient,
  itemType: string,
  options?: deleteAuthorizationCustomattributesItemtypeOptions
): Promise<void>;

export interface deleteAuthorizationDivisionOptions {
  force?: boolean;
  signal?: AbortSignal;
}
export declare function deleteAuthorizationDivision(
  client: GenesysPKCEClient,
  divisionId: string,
  options?: deleteAuthorizationDivisionOptions
): Promise<void>;

export interface deleteAuthorizationPoliciesTargetSubjectSubjectIdOptions {
  signal?: AbortSignal;
}
export declare function deleteAuthorizationPoliciesTargetSubjectSubjectId(
  client: GenesysPKCEClient,
  targetName: string,
  subjectId: string,
  options?: deleteAuthorizationPoliciesTargetSubjectSubjectIdOptions
): Promise<void>;

export interface deleteAuthorizationRoleOptions {
  signal?: AbortSignal;
}
export declare function deleteAuthorizationRole(
  client: GenesysPKCEClient,
  roleId: string,
  options?: deleteAuthorizationRoleOptions
): Promise<void>;

export interface deleteAuthorizationSubjectDivisionRoleOptions {
  signal?: AbortSignal;
}
export declare function deleteAuthorizationSubjectDivisionRole(
  client: GenesysPKCEClient,
  subjectId: string,
  divisionId: string,
  roleId: string,
  options?: deleteAuthorizationSubjectDivisionRoleOptions
): Promise<void>;

export interface getAuthorizationCustomattributesItemtypeOptions {
  signal?: AbortSignal;
}
export declare function getAuthorizationCustomattributesItemtype(
  client: GenesysPKCEClient,
  itemType: string,
  options?: getAuthorizationCustomattributesItemtypeOptions
): Promise<AuthzDefaultSearchResponse>;

export interface getAuthorizationDivisionOptions {
  objectCount?: boolean;
  signal?: AbortSignal;
}
export declare function getAuthorizationDivision(
  client: GenesysPKCEClient,
  divisionId: string,
  options?: getAuthorizationDivisionOptions
): Promise<AuthzDivision>;

export interface getAuthorizationDivisionGrantsOptions {
  pageNumber?: number;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getAuthorizationDivisionGrants(
  client: GenesysPKCEClient,
  divisionId: string,
  options?: getAuthorizationDivisionGrantsOptions
): Promise<AuthzDivisionGrantEntityListing>;

export declare function getAuthorizationDivisionGrantsAllPages(
  client: GenesysPKCEClient,
  divisionId: string,
  options?: getAuthorizationDivisionGrantsOptions
): Promise<AuthzGrant[]>;

export interface getAuthorizationDivisionsOptions {
  pageSize?: number;
  pageNumber?: number;
  sortBy?: string;
  expand?: string[];
  nextPage?: string;
  previousPage?: string;
  objectCount?: boolean;
  id?: string[];
  name?: string;
  signal?: AbortSignal;
}
export declare function getAuthorizationDivisions(
  client: GenesysPKCEClient,
  options?: getAuthorizationDivisionsOptions
): Promise<AuthzDivisionEntityListing>;

export declare function getAuthorizationDivisionsAllPages(
  client: GenesysPKCEClient,
  options?: getAuthorizationDivisionsOptions
): Promise<AuthzDivision[]>;

export interface getAuthorizationDivisionsDeletedOptions {
  pageNumber?: number;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getAuthorizationDivisionsDeleted(
  client: GenesysPKCEClient,
  options?: getAuthorizationDivisionsDeletedOptions
): Promise<AuthzDivisionEntityListing>;

export declare function getAuthorizationDivisionsDeletedAllPages(
  client: GenesysPKCEClient,
  options?: getAuthorizationDivisionsDeletedOptions
): Promise<AuthzDivision[]>;

export interface getAuthorizationDivisionsHomeOptions {
  signal?: AbortSignal;
}
export declare function getAuthorizationDivisionsHome(
  client: GenesysPKCEClient,
  options?: getAuthorizationDivisionsHomeOptions
): Promise<AuthzDivision>;

export interface getAuthorizationDivisionsLimitOptions {
  signal?: AbortSignal;
}
export declare function getAuthorizationDivisionsLimit(
  client: GenesysPKCEClient,
  options?: getAuthorizationDivisionsLimitOptions
): Promise<number>;

export interface getAuthorizationDivisionsQueryOptions {
  before?: string;
  after?: string;
  pageSize?: string;
  id?: string[];
  name?: string;
  signal?: AbortSignal;
}
export declare function getAuthorizationDivisionsQuery(
  client: GenesysPKCEClient,
  options?: getAuthorizationDivisionsQueryOptions
): Promise<AuthzDivisionCursorListing>;

export interface getAuthorizationDivisionspermittedMeOptions {
  name?: string;
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getAuthorizationDivisionspermittedMe(
  client: GenesysPKCEClient,
  permission: string,
  options?: getAuthorizationDivisionspermittedMeOptions
): Promise<AuthzDivision[]>;

export interface getAuthorizationDivisionspermittedPagedMeOptions {
  pageNumber?: number;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getAuthorizationDivisionspermittedPagedMe(
  client: GenesysPKCEClient,
  permission: string,
  options?: getAuthorizationDivisionspermittedPagedMeOptions
): Promise<DivsPermittedEntityListing>;

export declare function getAuthorizationDivisionspermittedPagedMeAllPages(
  client: GenesysPKCEClient,
  permission: string,
  options?: getAuthorizationDivisionspermittedPagedMeOptions
): Promise<AuthzDivision[]>;

export interface getAuthorizationDivisionspermittedPagedSubjectIdOptions {
  pageNumber?: number;
  pageSize?: number;
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getAuthorizationDivisionspermittedPagedSubjectId(
  client: GenesysPKCEClient,
  subjectId: string,
  permission: string,
  options?: getAuthorizationDivisionspermittedPagedSubjectIdOptions
): Promise<DivsPermittedEntityListing>;

/** @deprecated */
export declare function getAuthorizationDivisionspermittedPagedSubjectIdAllPages(
  client: GenesysPKCEClient,
  subjectId: string,
  permission: string,
  options?: getAuthorizationDivisionspermittedPagedSubjectIdOptions
): Promise<AuthzDivision[]>;

export interface getAuthorizationPermissionsOptions {
  pageSize?: number;
  pageNumber?: number;
  queryType?: string;
  query?: string;
  signal?: AbortSignal;
}
export declare function getAuthorizationPermissions(
  client: GenesysPKCEClient,
  options?: getAuthorizationPermissionsOptions
): Promise<PermissionCollectionEntityListing>;

export declare function getAuthorizationPermissionsAllPages(
  client: GenesysPKCEClient,
  options?: getAuthorizationPermissionsOptions
): Promise<DomainPermissionCollection[]>;

export interface getAuthorizationPoliciesOptions {
  after?: string;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getAuthorizationPolicies(
  client: GenesysPKCEClient,
  options?: getAuthorizationPoliciesOptions
): Promise<AuthorizationPolicyEntityListing>;

export interface getAuthorizationPoliciesSubjectSubjectIdOptions {
  after?: string;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getAuthorizationPoliciesSubjectSubjectId(
  client: GenesysPKCEClient,
  subjectId: string,
  options?: getAuthorizationPoliciesSubjectSubjectIdOptions
): Promise<AuthorizationPolicyEntityListing>;

export interface getAuthorizationPoliciesTargetOptions {
  after?: string;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getAuthorizationPoliciesTarget(
  client: GenesysPKCEClient,
  targetName: string,
  options?: getAuthorizationPoliciesTargetOptions
): Promise<AuthorizationPolicyEntityListing>;

export interface getAuthorizationPoliciesTargetSubjectSubjectIdOptions {
  signal?: AbortSignal;
}
export declare function getAuthorizationPoliciesTargetSubjectSubjectId(
  client: GenesysPKCEClient,
  targetName: string,
  subjectId: string,
  options?: getAuthorizationPoliciesTargetSubjectSubjectIdOptions
): Promise<AuthorizationPolicy>;

export interface getAuthorizationPoliciesTargetsOptions {
  signal?: AbortSignal;
}
export declare function getAuthorizationPoliciesTargets(
  client: GenesysPKCEClient,
  options?: getAuthorizationPoliciesTargetsOptions
): Promise<TargetAttributes>;

export interface getAuthorizationPolicyOptions {
  signal?: AbortSignal;
}
export declare function getAuthorizationPolicy(
  client: GenesysPKCEClient,
  policyId: string,
  options?: getAuthorizationPolicyOptions
): Promise<AuthorizationPolicy>;

export interface getAuthorizationPolicyAttributesOptions {
  signal?: AbortSignal;
}
export declare function getAuthorizationPolicyAttributes(
  client: GenesysPKCEClient,
  policyId: string,
  options?: getAuthorizationPolicyAttributesOptions
): Promise<PolicyAttributeSet>;

export interface getAuthorizationProductsOptions {
  signal?: AbortSignal;
}
export declare function getAuthorizationProducts(
  client: GenesysPKCEClient,
  options?: getAuthorizationProductsOptions
): Promise<OrganizationProductEntityListing>;

export interface getAuthorizationRoleOptions {
  userCount?: boolean;
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getAuthorizationRole(
  client: GenesysPKCEClient,
  roleId: string,
  options?: getAuthorizationRoleOptions
): Promise<DomainOrganizationRole>;

export interface getAuthorizationRoleComparedefaultRightRoleIdOptions {
  signal?: AbortSignal;
}
export declare function getAuthorizationRoleComparedefaultRightRoleId(
  client: GenesysPKCEClient,
  leftRoleId: string,
  rightRoleId: string,
  options?: getAuthorizationRoleComparedefaultRightRoleIdOptions
): Promise<DomainOrgRoleDifference>;

export interface getAuthorizationRoleSubjectgrantsOptions {
  pageSize?: number;
  pageNumber?: number;
  sortBy?: string;
  expand?: string[];
  nextPage?: string;
  previousPage?: string;
  signal?: AbortSignal;
}
export declare function getAuthorizationRoleSubjectgrants(
  client: GenesysPKCEClient,
  roleId: string,
  options?: getAuthorizationRoleSubjectgrantsOptions
): Promise<SubjectDivisionGrantsEntityListing>;

export declare function getAuthorizationRoleSubjectgrantsAllPages(
  client: GenesysPKCEClient,
  roleId: string,
  options?: getAuthorizationRoleSubjectgrantsOptions
): Promise<SubjectDivisionGrants[]>;

export interface getAuthorizationRoleUsersOptions {
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function getAuthorizationRoleUsers(
  client: GenesysPKCEClient,
  roleId: string,
  options?: getAuthorizationRoleUsersOptions
): Promise<UserReferenceEntityListing>;

export declare function getAuthorizationRoleUsersAllPages(
  client: GenesysPKCEClient,
  roleId: string,
  options?: getAuthorizationRoleUsersOptions
): Promise<UserReference[]>;

export interface getAuthorizationRolesOptions {
  pageSize?: number;
  pageNumber?: number;
  sortBy?: string;
  expand?: string[];
  nextPage?: string;
  previousPage?: string;
  name?: string;
  permission?: string[];
  defaultRoleId?: string[];
  userCount?: boolean;
  id?: string[];
  signal?: AbortSignal;
}
export declare function getAuthorizationRoles(
  client: GenesysPKCEClient,
  options?: getAuthorizationRolesOptions
): Promise<OrganizationRoleEntityListing>;

export declare function getAuthorizationRolesAllPages(
  client: GenesysPKCEClient,
  options?: getAuthorizationRolesOptions
): Promise<DomainOrganizationRole[]>;

export interface getAuthorizationRolesSettingsOptions {
  signal?: AbortSignal;
}
export declare function getAuthorizationRolesSettings(
  client: GenesysPKCEClient,
  options?: getAuthorizationRolesSettingsOptions
): Promise<RoleSettings>;

export interface getAuthorizationSettingsOptions {
  signal?: AbortSignal;
}
export declare function getAuthorizationSettings(
  client: GenesysPKCEClient,
  options?: getAuthorizationSettingsOptions
): Promise<AuthorizationSettings>;

export interface getAuthorizationSubjectOptions {
  includeDuplicates?: boolean;
  includeFullRoles?: boolean;
  signal?: AbortSignal;
}
export declare function getAuthorizationSubject(
  client: GenesysPKCEClient,
  subjectId: string,
  options?: getAuthorizationSubjectOptions
): Promise<AuthzSubject>;

export interface getAuthorizationSubjectsMeOptions {
  includeDuplicates?: boolean;
  includeFullRoles?: boolean;
  signal?: AbortSignal;
}
export declare function getAuthorizationSubjectsMe(
  client: GenesysPKCEClient,
  options?: getAuthorizationSubjectsMeOptions
): Promise<AuthzSubject>;

export interface getAuthorizationSubjectsRolecountsOptions {
  id?: string[];
  signal?: AbortSignal;
}
export declare function getAuthorizationSubjectsRolecounts(
  client: GenesysPKCEClient,
  options?: getAuthorizationSubjectsRolecountsOptions
): Promise<Record<string, Record<string, unknown>>>;

export interface getUserRolesOptions {
  signal?: AbortSignal;
}
export declare function getUserRoles(
  client: GenesysPKCEClient,
  subjectId: string,
  options?: getUserRolesOptions
): Promise<UserAuthorization>;

export interface patchAuthorizationRoleOptions {
  signal?: AbortSignal;
}
export declare function patchAuthorizationRole(
  client: GenesysPKCEClient,
  roleId: string,
  body: DomainOrganizationRole,
  options?: patchAuthorizationRoleOptions
): Promise<DomainOrganizationRole>;

export interface patchAuthorizationSettingsOptions {
  signal?: AbortSignal;
}
export declare function patchAuthorizationSettings(
  client: GenesysPKCEClient,
  body: AuthorizationSettings,
  options?: patchAuthorizationSettingsOptions
): Promise<AuthorizationSettings>;

export interface postAuthorizationCustomattributesItemtypeOptions {
  signal?: AbortSignal;
}
export declare function postAuthorizationCustomattributesItemtype(
  client: GenesysPKCEClient,
  itemType: string,
  body: AuthzDefaultSearchRequest,
  options?: postAuthorizationCustomattributesItemtypeOptions
): Promise<AuthzDefaultSearchResponse>;

export interface postAuthorizationDivisionObjectOptions {
  signal?: AbortSignal;
}
export declare function postAuthorizationDivisionObject(
  client: GenesysPKCEClient,
  divisionId: string,
  objectType: string,
  body: string[],
  options?: postAuthorizationDivisionObjectOptions
): Promise<void>;

export interface postAuthorizationDivisionRestoreOptions {
  signal?: AbortSignal;
}
export declare function postAuthorizationDivisionRestore(
  client: GenesysPKCEClient,
  divisionId: string,
  body: AuthzDivision,
  options?: postAuthorizationDivisionRestoreOptions
): Promise<AuthzDivision>;

export interface postAuthorizationDivisionsOptions {
  signal?: AbortSignal;
}
export declare function postAuthorizationDivisions(
  client: GenesysPKCEClient,
  body: AuthzDivision,
  options?: postAuthorizationDivisionsOptions
): Promise<AuthzDivision>;

export interface postAuthorizationPoliciesTargetOptions {
  skipLockoutCheck?: boolean;
  signal?: AbortSignal;
}
export declare function postAuthorizationPoliciesTarget(
  client: GenesysPKCEClient,
  targetName: string,
  body: AuthorizationPolicy,
  options?: postAuthorizationPoliciesTargetOptions
): Promise<AuthorizationPolicy>;

export interface postAuthorizationPoliciesTargetValidateOptions {
  signal?: AbortSignal;
}
export declare function postAuthorizationPoliciesTargetValidate(
  client: GenesysPKCEClient,
  targetName: string,
  body: AuthorizationPolicy,
  options?: postAuthorizationPoliciesTargetValidateOptions
): Promise<ValidationErrorListing>;

export interface postAuthorizationPolicySimulateOptions {
  signal?: AbortSignal;
}
export declare function postAuthorizationPolicySimulate(
  client: GenesysPKCEClient,
  policyId: string,
  body: PolicyTestPayload,
  options?: postAuthorizationPolicySimulateOptions
): Promise<PolicyTestResult>;

export interface postAuthorizationRoleOptions {
  subjectType?: string;
  signal?: AbortSignal;
}
export declare function postAuthorizationRole(
  client: GenesysPKCEClient,
  roleId: string,
  body: SubjectDivisions,
  options?: postAuthorizationRoleOptions
): Promise<void>;

export interface postAuthorizationRoleComparedefaultRightRoleIdOptions {
  signal?: AbortSignal;
}
export declare function postAuthorizationRoleComparedefaultRightRoleId(
  client: GenesysPKCEClient,
  leftRoleId: string,
  rightRoleId: string,
  body: DomainOrganizationRole,
  options?: postAuthorizationRoleComparedefaultRightRoleIdOptions
): Promise<DomainOrgRoleDifference>;

export interface postAuthorizationRolesOptions {
  signal?: AbortSignal;
}
export declare function postAuthorizationRoles(
  client: GenesysPKCEClient,
  body: DomainOrganizationRoleCreate,
  options?: postAuthorizationRolesOptions
): Promise<DomainOrganizationRole>;

export interface postAuthorizationRolesDefaultOptions {
  force?: boolean;
  signal?: AbortSignal;
}
export declare function postAuthorizationRolesDefault(
  client: GenesysPKCEClient,
  options?: postAuthorizationRolesDefaultOptions
): Promise<OrganizationRoleEntityListing>;

export interface postAuthorizationSubjectBulkaddOptions {
  subjectType?: string;
  signal?: AbortSignal;
}
export declare function postAuthorizationSubjectBulkadd(
  client: GenesysPKCEClient,
  subjectId: string,
  body: RoleDivisionGrants,
  options?: postAuthorizationSubjectBulkaddOptions
): Promise<void>;

export interface postAuthorizationSubjectBulkremoveOptions {
  signal?: AbortSignal;
}
export declare function postAuthorizationSubjectBulkremove(
  client: GenesysPKCEClient,
  subjectId: string,
  body: RoleDivisionGrants,
  options?: postAuthorizationSubjectBulkremoveOptions
): Promise<void>;

export interface postAuthorizationSubjectBulkreplaceOptions {
  subjectType?: string;
  signal?: AbortSignal;
}
export declare function postAuthorizationSubjectBulkreplace(
  client: GenesysPKCEClient,
  subjectId: string,
  body: RoleDivisionGrants,
  options?: postAuthorizationSubjectBulkreplaceOptions
): Promise<void>;

export interface postAuthorizationSubjectDivisionRoleOptions {
  subjectType?: string;
  signal?: AbortSignal;
}
export declare function postAuthorizationSubjectDivisionRole(
  client: GenesysPKCEClient,
  subjectId: string,
  divisionId: string,
  roleId: string,
  options?: postAuthorizationSubjectDivisionRoleOptions
): Promise<void>;

export interface postAuthorizationSubjectDivisionsQueryOptions {
  signal?: AbortSignal;
}
export declare function postAuthorizationSubjectDivisionsQuery(
  client: GenesysPKCEClient,
  subjectId: string,
  body: string[],
  options?: postAuthorizationSubjectDivisionsQueryOptions
): Promise<DomainUserDivisionsResultListing>;

export interface putAuthorizationDivisionOptions {
  signal?: AbortSignal;
}
export declare function putAuthorizationDivision(
  client: GenesysPKCEClient,
  divisionId: string,
  body: AuthzDivision,
  options?: putAuthorizationDivisionOptions
): Promise<AuthzDivision>;

export interface putAuthorizationPoliciesTargetOptions {
  skipLockoutCheck?: boolean;
  signal?: AbortSignal;
}
export declare function putAuthorizationPoliciesTarget(
  client: GenesysPKCEClient,
  targetName: string,
  body: AuthorizationPolicy,
  options?: putAuthorizationPoliciesTargetOptions
): Promise<AuthorizationPolicy>;

export interface putAuthorizationPolicyOptions {
  skipLockoutCheck?: boolean;
  signal?: AbortSignal;
}
export declare function putAuthorizationPolicy(
  client: GenesysPKCEClient,
  policyId: string,
  body: AuthorizationPolicy,
  options?: putAuthorizationPolicyOptions
): Promise<AuthorizationPolicy>;

export interface putAuthorizationRoleOptions {
  signal?: AbortSignal;
}
export declare function putAuthorizationRole(
  client: GenesysPKCEClient,
  roleId: string,
  body: DomainOrganizationRoleUpdate,
  options?: putAuthorizationRoleOptions
): Promise<DomainOrganizationRole>;

export interface putAuthorizationRoleUsersAddOptions {
  signal?: AbortSignal;
}
export declare function putAuthorizationRoleUsersAdd(
  client: GenesysPKCEClient,
  roleId: string,
  body: string[],
  options?: putAuthorizationRoleUsersAddOptions
): Promise<string[]>;

export interface putAuthorizationRoleUsersRemoveOptions {
  signal?: AbortSignal;
}
export declare function putAuthorizationRoleUsersRemove(
  client: GenesysPKCEClient,
  roleId: string,
  body: string[],
  options?: putAuthorizationRoleUsersRemoveOptions
): Promise<string[]>;

export interface putAuthorizationRolesDefaultOptions {
  signal?: AbortSignal;
}
export declare function putAuthorizationRolesDefault(
  client: GenesysPKCEClient,
  body: DomainOrganizationRole[],
  options?: putAuthorizationRolesDefaultOptions
): Promise<OrganizationRoleEntityListing>;

export interface putAuthorizationRolesSettingsOptions {
  signal?: AbortSignal;
}
export declare function putAuthorizationRolesSettings(
  client: GenesysPKCEClient,
  body: RoleSettings,
  options?: putAuthorizationRolesSettingsOptions
): Promise<RoleSettings>;

export interface putUserRolesOptions {
  signal?: AbortSignal;
}
export declare function putUserRoles(
  client: GenesysPKCEClient,
  subjectId: string,
  body: string[],
  options?: putUserRolesOptions
): Promise<UserAuthorization>;

