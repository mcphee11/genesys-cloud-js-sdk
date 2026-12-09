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

export interface Adjacents {
  directReports?: User[];
  siblings?: User[];
  superiors?: User[];
}

export interface AgentOwnedRouting {
  enableAgentOwnedCallbacks?: boolean;
  maxOwnedCallbackDelayHours?: number;
  maxOwnedCallbackHours?: number;
}

export interface AuthenticationExtensionsLargeBlobOutputs {
  blob?: boolean;
  supported?: boolean;
}

export interface AuthenticationExtensionsPRFOutputs {
  enabled?: boolean;
  results?: Record<string, string>;
}

export interface AuthenticatorAttestationResponse {
  attestationObject: string;
  clientDataJSON: string;
  transports?: string[];
}

export interface AuthenticatorSelection {
  authenticatorAttachment?: string;
  requireResidentKey?: boolean;
  residentKey?: string;
  userVerification?: string;
}

export interface AutoAnswerSetting {
  enabled: boolean;
}

export interface AutoAnswerSettings {
  settings: Record<string, AutoAnswerSetting>;
}

export interface BeginWebAuthnRegistrationResponse {
  publicKey: PublicKeyCredentialCreationOptions;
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

export interface CallForwarding {
  calls?: CallRoute[];
  enabled?: boolean;
  id?: string;
  modifiedDate?: string;
  name?: string;
  phoneNumber?: string;
  selfUri?: string;
  user?: User;
  voicemail?: "PURECLOUD" | "LASTCALL" | "NONE";
}

export interface CallRoute {
  targets?: CallTarget[];
}

export interface CallTarget {
  type?: "STATION" | "PHONENUMBER";
  value?: string;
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

export interface ChangeMyPasswordRequest {
  newPassword: string;
  oldPassword: string;
}

export interface ChangePasswordRequest {
  newPassword: string;
}

export interface Chat {
  jabberId?: string;
}

export interface ChatFavorite {
  externalId: string;
  id: string;
}

export interface ChatItem {
  chatType: "adhoc" | "acd" | "group" | "oneOnOne" | "supervisorAssistance";
  dateClosed?: string;
  dateLastMessage?: string;
  favorite?: ChatFavorite;
  id?: string;
  images?: Image[];
  name?: string;
  open: boolean;
  room?: Room;
  selfUri?: string;
  user?: ChatUserRef;
}

export interface ChatItemCursorListing {
  entities?: ChatItem[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface ChatPresence {
  dateModified?: string;
  message?: string;
  organizationPresence?: OrganizationPresence;
  outOfOffice?: OutOfOffice;
  source?: string;
  systemPresence?: "Available" | "Away" | "Busy" | "Offline" | "Idle" | "OnQueue" | "Meal" | "Training" | "Meeting" | "Break";
}

export interface ChatUserRef {
  id?: string;
  inactive?: boolean;
  integrations?: Contact[];
  jid?: string;
  name?: string;
  presence?: ChatPresence;
  selfUri?: string;
}

export interface ClientExtensionResults {
  appid?: boolean;
  credProps?: CredentialPropertiesOutput;
  hmacCreateSecret?: boolean;
  largeBlob?: AuthenticationExtensionsLargeBlobOutputs;
  prf?: AuthenticationExtensionsPRFOutputs;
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

export interface Coretype {
  current?: boolean;
  dateCreated?: string;
  id?: string;
  itemValidationFields?: string[];
  itemValidationLimits?: ItemValidationLimits;
  name?: string;
  schema?: Schema;
  selfUri?: string;
  validationFields?: string[];
  validationLimits?: ValidationLimits;
  version?: number;
}

export interface CoretypeListing {
  entities?: Coretype[];
  selfUri?: string;
  total?: number;
}

export interface CreateUser {
  addresses?: Contact[];
  department?: string;
  divisionId: string;
  email: string;
  name: string;
  password?: string;
  state?: "active" | "inactive" | "deleted";
  title?: string;
}

export interface CreateVerifierRequest {
  algorithm?: "SHA1" | "SHA256" | "SHA512";
  default?: boolean;
  digits?: number;
  enabled?: boolean;
  name: string;
  period?: number;
  secretSize?: number;
}

export interface CreateVerifierResponse {
  default?: boolean;
  enabled?: boolean;
  encodedQuickResponseCode?: string;
  id?: string;
  keyUri?: string;
  name?: string;
  type?: "totp" | "webauthn";
}

export interface Credential {
  credentialFields?: Record<string, string>;
  id?: string;
  name?: string;
  selfUri?: string;
  type: CredentialType;
}

export interface CredentialDescriptor {
  id: string;
  transports?: string[];
  type: string;
}

export interface CredentialParameter {
  alg: number;
  type: string;
}

export interface CredentialPropertiesOutput {
  rk?: boolean;
}

export interface CredentialType {
  displayOrder?: string[];
  id?: string;
  name?: string;
  properties?: Record<string, unknown>;
  required?: string[];
}

export interface DataSchema {
  appliesTo?: string[];
  createdBy?: DomainEntityRef;
  dateCreated?: string;
  enabled?: boolean;
  id?: string;
  jsonSchema: JsonSchemaDocument;
  name?: string;
  selfUri?: string;
  version: number;
}

export interface DataSchemaListing {
  entities?: DataSchema[];
  selfUri?: string;
  total?: number;
}

export interface DeleteVerifierResponse {
  defaultVerifier?: Verifier;
}

export interface DevelopmentActivity {
  archivalMode?: "Graceful" | "Immediate";
  attendees?: UserReference[];
  createdBy?: UserReference;
  dateCompleted?: string;
  dateCreated?: string;
  dateDue?: string;
  facilitator?: UserReference;
  id?: string;
  isLatest?: boolean;
  isModuleArchived?: boolean;
  isOverdue?: boolean;
  isPassed?: boolean;
  name?: string;
  percentageScore?: number;
  selfUri?: string;
  status?: "Planned" | "InProgress" | "Completed" | "InvalidSchedule" | "NotCompleted";
  type?: "Informational" | "Coaching" | "AssessedContent" | "Assessment" | "External" | "Native";
}

export interface DevelopmentActivityAggregateParam {
  filter: DevelopmentActivityAggregateQueryRequestFilter;
  groupBy?: string[];
  interval: string;
  metrics?: string[];
}

export interface DevelopmentActivityAggregateQueryRequestClause {
  predicates: DevelopmentActivityAggregateQueryRequestPredicate[];
  type: "And" | "Or";
}

export interface DevelopmentActivityAggregateQueryRequestFilter {
  clauses: DevelopmentActivityAggregateQueryRequestClause[];
  type: "And" | "Or";
}

export interface DevelopmentActivityAggregateQueryRequestPredicate {
  dimension: "attendeeId" | "type" | "moduleId" | "isPassed";
  value: string;
}

export interface DevelopmentActivityAggregateQueryResponseData {
  interval?: string;
  metrics?: DevelopmentActivityAggregateQueryResponseMetric[];
}

export interface DevelopmentActivityAggregateQueryResponseGroupedData {
  data?: DevelopmentActivityAggregateQueryResponseData[];
  group?: Record<string, string>;
}

export interface DevelopmentActivityAggregateQueryResponseMetric {
  metric?: "nActivities" | "nPlannedActivities" | "nInProgressActivities" | "nCompleteActivities" | "nOverdueActivities" | "nInvalidScheduleActivities" | "nPassedActivities" | "nFailedActivities" | "oActivityScore" | "nNotCompletedActivities";
  stats?: DevelopmentActivityAggregateQueryResponseStatistics;
}

export interface DevelopmentActivityAggregateQueryResponseStatistics {
  count?: number;
  max?: number;
  min?: number;
  sum?: number;
}

export interface DevelopmentActivityAggregateResponse {
  results?: DevelopmentActivityAggregateQueryResponseGroupedData[];
}

export interface DevelopmentActivityListing {
  entities?: DevelopmentActivity[];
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

export interface DomainEntityRef {
  id?: string;
  name?: string;
  selfUri?: string;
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

export interface Empty {
}

export interface Entity {
  id?: string;
}

export interface ExpansionCriterium {
  threshold?: number;
  type?: "TIMEOUT_SECONDS";
}

export interface FieldConfig {
  entityType?: "person" | "group" | "org";
  id?: string;
  name?: string;
  schemaVersion?: string;
  sections?: Section[];
  selfUri?: string;
  state?: string;
  version?: string;
}

export interface FieldConfigs {
  group?: FieldConfig;
  org?: FieldConfig;
  person?: FieldConfig;
}

export interface FieldList {
  customLabels?: boolean;
  gdpr?: boolean;
  instructionText?: string;
  key?: string;
  labelKeys?: string[];
  params?: Record<string, Record<string, unknown>>;
  repeatable?: boolean;
  required?: boolean;
  state?: string;
  type?: string;
}

export interface FinishWebAuthnRegistrationRequest {
  credential: PublicKeyCredentialCreationResponse;
  default?: boolean;
  name: string;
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

export interface GeolocationSettings {
  enabled?: boolean;
  id?: string;
  mapboxKey?: string;
  name?: string;
  selfUri?: string;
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

export interface ItemValidationLimits {
  maxLength: MaxLength;
  minLength: MinLength;
}

export interface Items {
  pattern?: string;
  type?: string;
}

export interface JsonSchemaDocument {
  $schema?: string;
  additionalProperties?: Record<string, unknown>;
  description?: string;
  id?: string;
  properties?: Record<string, Record<string, unknown>>;
  required?: string[];
  title?: string;
  type?: string;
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

export interface MaxLength {
  max: number;
  min: number;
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

export interface MinLength {
  max: number;
  min: number;
}

export interface NamedEntity {
  id?: string;
  name?: string;
}

export interface OAuthLastTokenIssued {
  dateIssued?: string;
}

export interface OrgOAuthClient {
  authorizedGrantType: "CODE" | "TOKEN" | "SAML2-BEARER" | "PASSWORD" | "CLIENT-CREDENTIALS";
  createdBy?: DomainEntityRef;
  dateCreated?: string;
  dateModified?: string;
  dateToDelete?: string;
  id?: string;
  modifiedBy?: DomainEntityRef;
  name: string;
  organization?: NamedEntity;
  roleDivisions?: RoleDivision[];
  scope?: string[];
  state?: "active" | "disabled" | "inactive";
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

export interface PatchUser {
  acdAutoAnswer?: boolean;
  id?: string;
}

export interface PresenceDefinition {
  id?: string;
  selfUri?: string;
  systemPresence?: string;
}

export interface PublicKeyCredentialCreationOptions {
  attestation?: string;
  attestationFormats?: string[];
  authenticatorSelection?: AuthenticatorSelection;
  challenge: string;
  excludeCredentials?: CredentialDescriptor[];
  extensions?: Record<string, Record<string, unknown>>;
  hints?: string[];
  pubKeyCredParams: CredentialParameter[];
  rp: RelyingPartyEntity;
  timeout?: number;
  user: UserEntity;
}

export interface PublicKeyCredentialCreationResponse {
  authenticatorAttachment?: string;
  clientExtensionResults?: ClientExtensionResults;
  id: string;
  rawId: string;
  response: AuthenticatorAttestationResponse;
  type: string;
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

export interface RelyingPartyEntity {
  id: string;
  name: string;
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

export interface RoleDivision {
  divisionId: string;
  roleId: string;
}

export interface Room {
  dateCreated?: string;
  description?: string;
  id?: string;
  jid?: string;
  name?: string;
  owners?: UserReference[];
  participantLimit?: number;
  pinnedMessages?: AddressableEntityRef[];
  roomType?: "adhoc" | "acd" | "group" | "oneOnOne" | "supervisorAssistance";
  selfUri?: string;
  subject?: string;
}

export interface RoutingRule {
  operator?: "MEETS_THRESHOLD" | "ANY";
  threshold?: number;
  waitSeconds?: number;
}

export interface RoutingSkill {
  dateModified?: string;
  division?: Division;
  id?: string;
  name: string;
  selfUri?: string;
  state?: "active" | "inactive" | "deleted";
  version?: string;
}

export interface RoutingStatus {
  startTime?: string;
  status?: "OFF_QUEUE" | "IDLE" | "INTERACTING" | "NOT_RESPONDING" | "COMMUNICATING";
  userId?: string;
}

export interface Schema {
  description?: string;
  items?: Items;
  pattern?: string;
  title?: string;
  type?: string[];
}

export interface SchemaQuantityLimits {
  id?: string;
  maxFieldDescriptionCharacters?: number;
  maxFieldNameCharacters?: number;
  maxFieldTitleCharacters?: number;
  maxNumberOfFieldsPerOrg?: number;
  maxNumberOfFieldsPerSchema?: number;
  maxNumberOfSchemasPerOrg?: number;
  maxSchemaDescriptionCharacters?: number;
  maxSchemaNameCharacters?: number;
  minFieldDescriptionCharacters?: number;
  minFieldNameCharacters?: number;
  minFieldTitleCharacters?: number;
  minSchemaDescriptionCharacters?: number;
  minSchemaNameCharacters?: number;
  name?: string;
  selfUri?: string;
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

export interface SearchSort {
  sortBy?: string;
  sortOrder?: "ASC" | "DESC" | "SCORE";
}

export interface Section {
  fieldList?: FieldList[];
  instructionText?: string;
  key?: string;
  state?: string;
}

export interface ServerDate {
  currentDate?: string;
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

export interface TokenInfo {
  OAuthClient?: OrgOAuthClient;
  amr?: string[];
  authorizedScope?: string[];
  clonedUser?: TokenInfoClonedUser;
  dateTokenIdles?: string;
  homeOrganization?: NamedEntity;
  organization?: NamedEntity;
}

export interface TokenInfoClonedUser {
  id?: string;
  organization?: Entity;
}

export interface TrusteeAuthorization {
  permissions?: string[];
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

export interface UpdateUser {
  acdAutoAnswer?: boolean;
  addresses?: Contact[];
  biography?: Biography;
  certifications?: string[];
  chat?: Chat;
  department?: string;
  email?: string;
  employerInfo?: EmployerInfo;
  groups?: Group[];
  id?: string;
  images?: Image[];
  locations?: Location[];
  manager?: string;
  name?: string;
  preferredName?: string;
  primaryContactInfo?: Contact[];
  profileSkills?: string[];
  selfUri?: string;
  state?: "active" | "inactive" | "deleted";
  title?: string;
  username?: string;
  version: number;
}

export interface UpdateVerifierRequest {
  credential?: Credential;
  default?: boolean;
  enabled?: boolean;
  name: string;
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

export interface UserCursorEntityListing {
  cursor?: string;
  entities?: User[];
  nextUri?: string;
  results?: number;
  selfUri?: string;
}

export interface UserCustomAttributes {
  attributes: Record<string, Record<string, unknown>>;
  id?: string;
  name?: string;
  schema?: DataSchema;
  selfUri?: string;
  userId?: string;
}

export interface UserCustomAttributesUpdateRequest {
  attributes: Record<string, Record<string, unknown>>;
  schemaId?: string;
  schemaVersion?: number;
}

export interface UserEntity {
  displayName: string;
  id: string;
  name: string;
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

export interface UserExpands {
  authorization?: UserAuthorization;
  conversationSummary?: UserConversationSummary;
  geolocation?: Geolocation;
  integrationPresence?: UserPresence;
  outOfOffice?: OutOfOffice;
  presence?: UserPresence;
  routingStatus?: RoutingStatus;
  station?: UserStations;
}

export interface UserExternalIdentifier {
  authorityName: string;
  externalKey: string;
  selfUri?: string;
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

export interface UserLanguageEntityListing {
  entities?: UserRoutingLanguage[];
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

export interface UserMe {
  acdAutoAnswer?: boolean;
  addresses?: Contact[];
  adjacents?: Adjacents;
  authorization?: UserAuthorization;
  autoAnswerSettings?: AutoAnswerSettings;
  biography?: Biography;
  certifications?: string[];
  chat?: Chat;
  conversationSummary?: UserConversationSummary;
  date?: ServerDate;
  dateLastLogin?: string;
  dateWelcomeSent?: string;
  department?: string;
  directReports?: User[];
  division?: Division;
  divisionedPresenceDefinitions?: OrganizationPresenceDefinition[];
  email?: string;
  employerInfo?: EmployerInfo;
  favorites?: User[];
  fieldConfigs?: FieldConfigs;
  geolocation?: Geolocation;
  geolocationSettings?: GeolocationSettings;
  groups?: Group[];
  id?: string;
  images?: Image[];
  integrationPresence?: UserPresence;
  languagePreference?: string;
  languages?: UserRoutingLanguage[];
  lastTokenIssued?: OAuthLastTokenIssued;
  locationDefinitions?: LocationDefinition[];
  locations?: Location[];
  manager?: User;
  name?: string;
  orgAuthorization?: DomainOrganizationRole[];
  orgProducts?: DomainOrganizationProduct[];
  organization?: Organization;
  outOfOffice?: OutOfOffice;
  preferredName?: string;
  presence?: UserPresence;
  presenceDefinitions?: OrganizationPresence[];
  primaryContactInfo?: Contact[];
  profileSkills?: string[];
  routingSkills?: RoutingSkill[];
  routingStatus?: RoutingStatus;
  selfUri?: string;
  skills?: UserRoutingSkill[];
  state?: "active" | "inactive" | "deleted";
  station?: UserStations;
  superiors?: User[];
  team?: Team;
  title?: string;
  token?: TokenInfo;
  trustors?: Trustor[];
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

export interface UserProfile {
  dateModified?: string;
  expands?: UserExpands;
  id?: string;
  name?: string;
  selfUri?: string;
  state?: "active" | "inactive" | "deleted";
  version: number;
}

export interface UserProfileEntityListing {
  entities?: UserProfile[];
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

export interface UserReference {
  id?: string;
  selfUri?: string;
}

export interface UserRoutingLanguage {
  id?: string;
  languageUri?: string;
  name?: string;
  proficiency?: number;
  selfUri?: string;
  state?: "active" | "inactive" | "deleted";
}

export interface UserRoutingLanguagePost {
  id: string;
  languageUri?: string;
  proficiency: number;
  selfUri?: string;
}

export interface UserRoutingSkill {
  id?: string;
  name?: string;
  proficiency?: number;
  selfUri?: string;
  skillUri?: string;
  state?: "active" | "inactive" | "deleted";
}

export interface UserRoutingSkillPost {
  id: string;
  proficiency: number;
  selfUri?: string;
  skillUri?: string;
}

export interface UserSearchCriteria {
  dateFormat?: string;
  endValue?: string;
  fields?: string[];
  group?: UserSearchCriteria[];
  operator?: "AND" | "OR" | "NOT";
  startValue?: string;
  type: string;
  value?: string;
  values?: string[];
}

export interface UserSearchRequest {
  enforcePermissions?: boolean;
  expand?: string[];
  integrationPresenceSource?: "MicrosoftTeams" | "ZoomPhone" | "EightByEight" | "RingCentral";
  pageNumber?: number;
  pageSize?: number;
  query?: UserSearchCriteria[];
  sort?: SearchSort[];
  sortBy?: string;
  sortOrder?: "ASC" | "DESC" | "SCORE";
}

export interface UserSkillEntityListing {
  entities?: UserRoutingSkill[];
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

export interface UserState {
  state?: "active" | "inactive" | "deleted";
  stateChangeDate?: string;
  stateChangeReason?: "Voluntary" | "Seasonal" | "Leave" | "Performance" | "Conduct" | "Unknown";
  version?: number;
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

export interface UsersSearchResponse {
  currentPage?: string;
  nextPage?: string;
  pageCount: number;
  pageNumber: number;
  pageSize: number;
  previousPage?: string;
  results: User[];
  total: number;
  types: string[];
}

export interface ValidateVerifierRequest {
  enable?: boolean;
  token: string;
}

export interface ValidationLimits {
  maxItems?: MaxLength;
  maxLength?: MaxLength;
  maximum?: MaxLength;
  minItems?: MinLength;
  minLength?: MinLength;
  minimum?: MinLength;
}

export interface Verifier {
  credential?: Credential;
  default?: boolean;
  enabled?: boolean;
  id?: string;
  name?: string;
  selfUri?: string;
  type?: "totp" | "webauthn";
}

export interface VerifierEntityListing {
  entities?: Verifier[];
  selfUri?: string;
  total?: number;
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

export interface deleteUserOptions {
  signal?: AbortSignal;
}
export declare function deleteUser(
  client: GenesysPKCEClient,
  userId: string,
  options?: deleteUserOptions
): Promise<Empty>;

export interface deleteUserCustomattributeOptions {
  signal?: AbortSignal;
}
export declare function deleteUserCustomattribute(
  client: GenesysPKCEClient,
  userId: string,
  schemaId: string,
  options?: deleteUserCustomattributeOptions
): Promise<void>;

export interface deleteUserExternalidAuthorityNameExternalKeyOptions {
  signal?: AbortSignal;
}
export declare function deleteUserExternalidAuthorityNameExternalKey(
  client: GenesysPKCEClient,
  userId: string,
  authorityName: string,
  externalKey: string,
  options?: deleteUserExternalidAuthorityNameExternalKeyOptions
): Promise<void>;

export interface deleteUserRoutinglanguageOptions {
  signal?: AbortSignal;
}
export declare function deleteUserRoutinglanguage(
  client: GenesysPKCEClient,
  userId: string,
  languageId: string,
  options?: deleteUserRoutinglanguageOptions
): Promise<void>;

export interface deleteUserRoutingskillOptions {
  signal?: AbortSignal;
}
export declare function deleteUserRoutingskill(
  client: GenesysPKCEClient,
  userId: string,
  skillId: string,
  options?: deleteUserRoutingskillOptions
): Promise<void>;

export interface deleteUserStationAssociatedstationOptions {
  signal?: AbortSignal;
}
export declare function deleteUserStationAssociatedstation(
  client: GenesysPKCEClient,
  userId: string,
  options?: deleteUserStationAssociatedstationOptions
): Promise<void>;

export interface deleteUserStationDefaultstationOptions {
  signal?: AbortSignal;
}
export declare function deleteUserStationDefaultstation(
  client: GenesysPKCEClient,
  userId: string,
  options?: deleteUserStationDefaultstationOptions
): Promise<void>;

export interface deleteUserVerifierOptions {
  signal?: AbortSignal;
}
export declare function deleteUserVerifier(
  client: GenesysPKCEClient,
  userId: string,
  verifierId: string,
  options?: deleteUserVerifierOptions
): Promise<void>;

export interface deleteUsersCustomattributesSchemaOptions {
  signal?: AbortSignal;
}
export declare function deleteUsersCustomattributesSchema(
  client: GenesysPKCEClient,
  schemaId: string,
  options?: deleteUsersCustomattributesSchemaOptions
): Promise<void>;

export interface deleteUsersMeVerifierOptions {
  replacementDefaultVerifierId?: string;
  signal?: AbortSignal;
}
export declare function deleteUsersMeVerifier(
  client: GenesysPKCEClient,
  verifierId: string,
  options?: deleteUsersMeVerifierOptions
): Promise<DeleteVerifierResponse>;

export interface deleteUsersStationsMeAssociatedstationOptions {
  signal?: AbortSignal;
}
export declare function deleteUsersStationsMeAssociatedstation(
  client: GenesysPKCEClient,
  options?: deleteUsersStationsMeAssociatedstationOptions
): Promise<void>;

export interface getFieldconfigOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getFieldconfig(
  client: GenesysPKCEClient,
  type: string,
  options?: getFieldconfigOptions
): Promise<FieldConfig>;

export interface getProfilesUsersOptions {
  pageSize?: number;
  pageNumber?: number;
  id?: string[];
  jid?: string[];
  sortOrder?: string;
  expand?: string[];
  integrationPresenceSource?: string;
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getProfilesUsers(
  client: GenesysPKCEClient,
  options?: getProfilesUsersOptions
): Promise<UserProfileEntityListing>;

/** @deprecated */
export declare function getProfilesUsersAllPages(
  client: GenesysPKCEClient,
  options?: getProfilesUsersOptions
): Promise<UserProfile[]>;

export interface getUserOptions {
  expand?: string[];
  integrationPresenceSource?: string;
  userCustomAttributeSchemaIds?: string[];
  state?: string;
  signal?: AbortSignal;
}
export declare function getUser(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserOptions
): Promise<User>;

export interface getUserAdjacentsOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getUserAdjacents(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserAdjacentsOptions
): Promise<Adjacents>;

export interface getUserCallforwardingOptions {
  signal?: AbortSignal;
}
export declare function getUserCallforwarding(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserCallforwardingOptions
): Promise<CallForwarding>;

export interface getUserCustomattributeOptions {
  signal?: AbortSignal;
}
export declare function getUserCustomattribute(
  client: GenesysPKCEClient,
  userId: string,
  schemaId: string,
  options?: getUserCustomattributeOptions
): Promise<UserCustomAttributes>;

export interface getUserCustomattributesBulkOptions {
  signal?: AbortSignal;
}
export declare function getUserCustomattributesBulk(
  client: GenesysPKCEClient,
  userId: string,
  schemaIds: string[],
  options?: getUserCustomattributesBulkOptions
): Promise<Record<string, unknown>[]>;

export interface getUserDirectreportsOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getUserDirectreports(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserDirectreportsOptions
): Promise<User[]>;

export interface getUserExternalidOptions {
  signal?: AbortSignal;
}
export declare function getUserExternalid(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserExternalidOptions
): Promise<UserExternalIdentifier[]>;

export interface getUserExternalidAuthorityNameOptions {
  signal?: AbortSignal;
}
export declare function getUserExternalidAuthorityName(
  client: GenesysPKCEClient,
  userId: string,
  authorityName: string,
  options?: getUserExternalidAuthorityNameOptions
): Promise<UserExternalIdentifier>;

export interface getUserFavoritesOptions {
  pageSize?: number;
  pageNumber?: number;
  sortOrder?: string;
  expand?: string[];
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getUserFavorites(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserFavoritesOptions
): Promise<UserEntityListing>;

/** @deprecated */
export declare function getUserFavoritesAllPages(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserFavoritesOptions
): Promise<User[]>;

export interface getUserOutofofficeOptions {
  signal?: AbortSignal;
}
export declare function getUserOutofoffice(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserOutofofficeOptions
): Promise<OutOfOffice>;

export interface getUserProfileOptions {
  expand?: string[];
  integrationPresenceSource?: string;
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getUserProfile(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserProfileOptions
): Promise<UserProfile>;

export interface getUserProfileskillsOptions {
  signal?: AbortSignal;
}
export declare function getUserProfileskills(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserProfileskillsOptions
): Promise<string[]>;

export interface getUserRoutinglanguagesOptions {
  pageSize?: number;
  pageNumber?: number;
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getUserRoutinglanguages(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserRoutinglanguagesOptions
): Promise<UserLanguageEntityListing>;

export declare function getUserRoutinglanguagesAllPages(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserRoutinglanguagesOptions
): Promise<UserRoutingLanguage[]>;

export interface getUserRoutingskillsOptions {
  pageSize?: number;
  pageNumber?: number;
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getUserRoutingskills(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserRoutingskillsOptions
): Promise<UserSkillEntityListing>;

export declare function getUserRoutingskillsAllPages(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserRoutingskillsOptions
): Promise<UserRoutingSkill[]>;

export interface getUserRoutingstatusOptions {
  signal?: AbortSignal;
}
export declare function getUserRoutingstatus(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserRoutingstatusOptions
): Promise<RoutingStatus>;

export interface getUserStateOptions {
  signal?: AbortSignal;
}
export declare function getUserState(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserStateOptions
): Promise<UserState>;

export interface getUserStationOptions {
  signal?: AbortSignal;
}
export declare function getUserStation(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserStationOptions
): Promise<UserStations>;

export interface getUserSuperiorsOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getUserSuperiors(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserSuperiorsOptions
): Promise<User[]>;

export interface getUserTrustorsOptions {
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function getUserTrustors(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserTrustorsOptions
): Promise<TrustorEntityListing>;

export declare function getUserTrustorsAllPages(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserTrustorsOptions
): Promise<Trustor[]>;

export interface getUserVerifierOptions {
  signal?: AbortSignal;
}
export declare function getUserVerifier(
  client: GenesysPKCEClient,
  userId: string,
  verifierId: string,
  options?: getUserVerifierOptions
): Promise<Verifier>;

export interface getUserVerifiersOptions {
  signal?: AbortSignal;
}
export declare function getUserVerifiers(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserVerifiersOptions
): Promise<VerifierEntityListing>;

export interface getUsersOptions {
  pageSize?: number;
  pageNumber?: number;
  id?: string[];
  jabberId?: string[];
  sortOrder?: string;
  expand?: string[];
  integrationPresenceSource?: string;
  userCustomAttributeSchemaIds?: string[];
  state?: string;
  signal?: AbortSignal;
}
export declare function getUsers(
  client: GenesysPKCEClient,
  options?: getUsersOptions
): Promise<UserEntityListing>;

export declare function getUsersAllPages(
  client: GenesysPKCEClient,
  options?: getUsersOptions
): Promise<User[]>;

export interface getUsersChatsMeOptions {
  excludeClosed?: boolean;
  includePresence?: boolean;
  includeRoomOwners?: boolean;
  after?: string;
  signal?: AbortSignal;
}
export declare function getUsersChatsMe(
  client: GenesysPKCEClient,
  options?: getUsersChatsMeOptions
): Promise<ChatItemCursorListing>;

export interface getUsersCustomattributesSchemaOptions {
  signal?: AbortSignal;
}
export declare function getUsersCustomattributesSchema(
  client: GenesysPKCEClient,
  schemaId: string,
  options?: getUsersCustomattributesSchemaOptions
): Promise<DataSchema>;

export interface getUsersCustomattributesSchemaVersionOptions {
  signal?: AbortSignal;
}
export declare function getUsersCustomattributesSchemaVersion(
  client: GenesysPKCEClient,
  schemaId: string,
  versionId: string,
  options?: getUsersCustomattributesSchemaVersionOptions
): Promise<DataSchema>;

export interface getUsersCustomattributesSchemaVersionsOptions {
  signal?: AbortSignal;
}
export declare function getUsersCustomattributesSchemaVersions(
  client: GenesysPKCEClient,
  schemaId: string,
  options?: getUsersCustomattributesSchemaVersionsOptions
): Promise<DataSchemaListing>;

export interface getUsersCustomattributesSchemasOptions {
  signal?: AbortSignal;
}
export declare function getUsersCustomattributesSchemas(
  client: GenesysPKCEClient,
  options?: getUsersCustomattributesSchemasOptions
): Promise<DataSchemaListing>;

export interface getUsersCustomattributesSchemasCoretypeOptions {
  signal?: AbortSignal;
}
export declare function getUsersCustomattributesSchemasCoretype(
  client: GenesysPKCEClient,
  coreTypeName: string,
  options?: getUsersCustomattributesSchemasCoretypeOptions
): Promise<Coretype>;

export interface getUsersCustomattributesSchemasCoretypesOptions {
  signal?: AbortSignal;
}
export declare function getUsersCustomattributesSchemasCoretypes(
  client: GenesysPKCEClient,
  options?: getUsersCustomattributesSchemasCoretypesOptions
): Promise<CoretypeListing>;

export interface getUsersCustomattributesSchemasLimitsOptions {
  signal?: AbortSignal;
}
export declare function getUsersCustomattributesSchemasLimits(
  client: GenesysPKCEClient,
  options?: getUsersCustomattributesSchemasLimitsOptions
): Promise<SchemaQuantityLimits>;

export interface getUsersDevelopmentActivitiesOptions {
  userId?: string[];
  moduleId?: string;
  interval?: string;
  completionInterval?: string;
  overdue?: string;
  pass?: string;
  pageSize?: number;
  pageNumber?: number;
  sortOrder?: string;
  types?: string[];
  statuses?: string[];
  relationship?: string[];
  signal?: AbortSignal;
}
export declare function getUsersDevelopmentActivities(
  client: GenesysPKCEClient,
  options?: getUsersDevelopmentActivitiesOptions
): Promise<DevelopmentActivityListing>;

export declare function getUsersDevelopmentActivitiesAllPages(
  client: GenesysPKCEClient,
  options?: getUsersDevelopmentActivitiesOptions
): Promise<DevelopmentActivity[]>;

export interface getUsersDevelopmentActivitiesMeOptions {
  moduleId?: string;
  interval?: string;
  completionInterval?: string;
  overdue?: string;
  pass?: string;
  pageSize?: number;
  pageNumber?: number;
  sortOrder?: string;
  types?: string[];
  statuses?: string[];
  relationship?: string[];
  signal?: AbortSignal;
}
export declare function getUsersDevelopmentActivitiesMe(
  client: GenesysPKCEClient,
  options?: getUsersDevelopmentActivitiesMeOptions
): Promise<DevelopmentActivityListing>;

export declare function getUsersDevelopmentActivitiesMeAllPages(
  client: GenesysPKCEClient,
  options?: getUsersDevelopmentActivitiesMeOptions
): Promise<DevelopmentActivity[]>;

export interface getUsersDevelopmentActivityOptions {
  signal?: AbortSignal;
}
export declare function getUsersDevelopmentActivity(
  client: GenesysPKCEClient,
  activityId: string,
  type: string,
  options?: getUsersDevelopmentActivityOptions
): Promise<DevelopmentActivity>;

export interface getUsersExternalidAuthorityNameExternalKeyOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getUsersExternalidAuthorityNameExternalKey(
  client: GenesysPKCEClient,
  authorityName: string,
  externalKey: string,
  options?: getUsersExternalidAuthorityNameExternalKeyOptions
): Promise<User>;

export interface getUsersMeOptions {
  expand?: string[];
  integrationPresenceSource?: string;
  userCustomAttributeSchemaIds?: string[];
  signal?: AbortSignal;
}
export declare function getUsersMe(
  client: GenesysPKCEClient,
  options?: getUsersMeOptions
): Promise<UserMe>;

export interface getUsersMeVerifiersOptions {
  signal?: AbortSignal;
}
export declare function getUsersMeVerifiers(
  client: GenesysPKCEClient,
  options?: getUsersMeVerifiersOptions
): Promise<VerifierEntityListing>;

export interface getUsersQueryOptions {
  cursor?: string;
  pageSize?: number;
  sortOrder?: string;
  expand?: string[];
  integrationPresenceSource?: string;
  userCustomAttributeSchemaIds?: string[];
  state?: string;
  signal?: AbortSignal;
}
export declare function getUsersQuery(
  client: GenesysPKCEClient,
  options?: getUsersQueryOptions
): Promise<UserCursorEntityListing>;

export interface getUsersSearchOptions {
  expand?: string[];
  integrationPresenceSource?: string;
  signal?: AbortSignal;
}
export declare function getUsersSearch(
  client: GenesysPKCEClient,
  q64: string,
  options?: getUsersSearchOptions
): Promise<UsersSearchResponse>;

export interface getUsersStationsMeOptions {
  signal?: AbortSignal;
}
export declare function getUsersStationsMe(
  client: GenesysPKCEClient,
  options?: getUsersStationsMeOptions
): Promise<UserStations>;

export interface patchUserOptions {
  signal?: AbortSignal;
}
export declare function patchUser(
  client: GenesysPKCEClient,
  userId: string,
  body: UpdateUser,
  options?: patchUserOptions
): Promise<User>;

export interface patchUserCallforwardingOptions {
  signal?: AbortSignal;
}
export declare function patchUserCallforwarding(
  client: GenesysPKCEClient,
  userId: string,
  body: CallForwarding,
  options?: patchUserCallforwardingOptions
): Promise<CallForwarding>;

export interface patchUserCustomattributesOptions {
  signal?: AbortSignal;
}
export declare function patchUserCustomattributes(
  client: GenesysPKCEClient,
  userId: string,
  body: UserCustomAttributesUpdateRequest,
  options?: patchUserCustomattributesOptions
): Promise<UserCustomAttributes>;

export interface patchUserCustomattributesBulkOptions {
  signal?: AbortSignal;
}
export declare function patchUserCustomattributesBulk(
  client: GenesysPKCEClient,
  userId: string,
  body: UserCustomAttributesUpdateRequest[],
  options?: patchUserCustomattributesBulkOptions
): Promise<UserCustomAttributes>;

export interface patchUserRoutinglanguageOptions {
  signal?: AbortSignal;
}
export declare function patchUserRoutinglanguage(
  client: GenesysPKCEClient,
  userId: string,
  languageId: string,
  body: UserRoutingLanguage,
  options?: patchUserRoutinglanguageOptions
): Promise<UserRoutingLanguage>;

export interface patchUserRoutinglanguagesBulkOptions {
  signal?: AbortSignal;
}
export declare function patchUserRoutinglanguagesBulk(
  client: GenesysPKCEClient,
  userId: string,
  body: UserRoutingLanguagePost[],
  options?: patchUserRoutinglanguagesBulkOptions
): Promise<UserLanguageEntityListing>;

export interface patchUserRoutingskillsBulkOptions {
  signal?: AbortSignal;
}
export declare function patchUserRoutingskillsBulk(
  client: GenesysPKCEClient,
  userId: string,
  body: UserRoutingSkillPost[],
  options?: patchUserRoutingskillsBulkOptions
): Promise<UserSkillEntityListing>;

export interface patchUsersBulkOptions {
  signal?: AbortSignal;
}
export declare function patchUsersBulk(
  client: GenesysPKCEClient,
  body: PatchUser[],
  options?: patchUsersBulkOptions
): Promise<UserEntityListing>;

export interface postUserExternalidOptions {
  signal?: AbortSignal;
}
export declare function postUserExternalid(
  client: GenesysPKCEClient,
  userId: string,
  body: UserExternalIdentifier,
  options?: postUserExternalidOptions
): Promise<UserExternalIdentifier[]>;

export interface postUserInviteOptions {
  force?: boolean;
  signal?: AbortSignal;
}
export declare function postUserInvite(
  client: GenesysPKCEClient,
  userId: string,
  options?: postUserInviteOptions
): Promise<void>;

export interface postUserPasswordOptions {
  signal?: AbortSignal;
}
export declare function postUserPassword(
  client: GenesysPKCEClient,
  userId: string,
  body: ChangePasswordRequest,
  options?: postUserPasswordOptions
): Promise<void>;

export interface postUserRoutinglanguagesOptions {
  signal?: AbortSignal;
}
export declare function postUserRoutinglanguages(
  client: GenesysPKCEClient,
  userId: string,
  body: UserRoutingLanguagePost,
  options?: postUserRoutinglanguagesOptions
): Promise<UserRoutingLanguage>;

export interface postUserRoutingskillsOptions {
  signal?: AbortSignal;
}
export declare function postUserRoutingskills(
  client: GenesysPKCEClient,
  userId: string,
  body: UserRoutingSkillPost,
  options?: postUserRoutingskillsOptions
): Promise<UserRoutingSkill>;

export interface postUsersOptions {
  signal?: AbortSignal;
}
export declare function postUsers(
  client: GenesysPKCEClient,
  body: CreateUser,
  options?: postUsersOptions
): Promise<User>;

export interface postUsersCustomattributesSchemasOptions {
  signal?: AbortSignal;
}
export declare function postUsersCustomattributesSchemas(
  client: GenesysPKCEClient,
  body: DataSchema,
  options?: postUsersCustomattributesSchemasOptions
): Promise<DataSchema>;

export interface postUsersDevelopmentActivitiesAggregatesQueryOptions {
  signal?: AbortSignal;
}
export declare function postUsersDevelopmentActivitiesAggregatesQuery(
  client: GenesysPKCEClient,
  body: DevelopmentActivityAggregateParam,
  options?: postUsersDevelopmentActivitiesAggregatesQueryOptions
): Promise<DevelopmentActivityAggregateResponse>;

export interface postUsersMePasswordOptions {
  signal?: AbortSignal;
}
export declare function postUsersMePassword(
  client: GenesysPKCEClient,
  body: ChangeMyPasswordRequest,
  options?: postUsersMePasswordOptions
): Promise<void>;

export interface postUsersMeVerifiersTotpOptions {
  signal?: AbortSignal;
}
export declare function postUsersMeVerifiersTotp(
  client: GenesysPKCEClient,
  body: CreateVerifierRequest,
  options?: postUsersMeVerifiersTotpOptions
): Promise<CreateVerifierResponse>;

export interface postUsersMeVerifiersTotpVerifierIdOptions {
  signal?: AbortSignal;
}
export declare function postUsersMeVerifiersTotpVerifierId(
  client: GenesysPKCEClient,
  verifierId: string,
  body: ValidateVerifierRequest,
  options?: postUsersMeVerifiersTotpVerifierIdOptions
): Promise<void>;

export interface postUsersMeVerifiersWebauthnRegisterOptions {
  signal?: AbortSignal;
}
export declare function postUsersMeVerifiersWebauthnRegister(
  client: GenesysPKCEClient,
  body: FinishWebAuthnRegistrationRequest,
  options?: postUsersMeVerifiersWebauthnRegisterOptions
): Promise<Verifier>;

export interface postUsersMeVerifiersWebauthnRegisterOptionsOptions {
  signal?: AbortSignal;
}
export declare function postUsersMeVerifiersWebauthnRegisterOptions(
  client: GenesysPKCEClient,
  options?: postUsersMeVerifiersWebauthnRegisterOptionsOptions
): Promise<BeginWebAuthnRegistrationResponse>;

export interface postUsersSearchOptions {
  signal?: AbortSignal;
}
export declare function postUsersSearch(
  client: GenesysPKCEClient,
  body: UserSearchRequest,
  options?: postUsersSearchOptions
): Promise<UsersSearchResponse>;

export interface postUsersSearchTeamsAssignOptions {
  signal?: AbortSignal;
}
export declare function postUsersSearchTeamsAssign(
  client: GenesysPKCEClient,
  body: UserSearchRequest,
  options?: postUsersSearchTeamsAssignOptions
): Promise<UsersSearchResponse>;

export interface putUserCallforwardingOptions {
  signal?: AbortSignal;
}
export declare function putUserCallforwarding(
  client: GenesysPKCEClient,
  userId: string,
  body: CallForwarding,
  options?: putUserCallforwardingOptions
): Promise<CallForwarding>;

export interface putUserCustomattributesOptions {
  signal?: AbortSignal;
}
export declare function putUserCustomattributes(
  client: GenesysPKCEClient,
  userId: string,
  body: UserCustomAttributesUpdateRequest,
  options?: putUserCustomattributesOptions
): Promise<UserCustomAttributes>;

export interface putUserOutofofficeOptions {
  signal?: AbortSignal;
}
export declare function putUserOutofoffice(
  client: GenesysPKCEClient,
  userId: string,
  body: OutOfOffice,
  options?: putUserOutofofficeOptions
): Promise<OutOfOffice>;

export interface putUserProfileskillsOptions {
  signal?: AbortSignal;
}
export declare function putUserProfileskills(
  client: GenesysPKCEClient,
  userId: string,
  body: string[],
  options?: putUserProfileskillsOptions
): Promise<string[]>;

export interface putUserRoutingskillOptions {
  signal?: AbortSignal;
}
export declare function putUserRoutingskill(
  client: GenesysPKCEClient,
  userId: string,
  skillId: string,
  body: UserRoutingSkill,
  options?: putUserRoutingskillOptions
): Promise<UserRoutingSkill>;

export interface putUserRoutingskillsBulkOptions {
  signal?: AbortSignal;
}
export declare function putUserRoutingskillsBulk(
  client: GenesysPKCEClient,
  userId: string,
  body: UserRoutingSkillPost[],
  options?: putUserRoutingskillsBulkOptions
): Promise<UserSkillEntityListing>;

export interface putUserRoutingstatusOptions {
  signal?: AbortSignal;
}
export declare function putUserRoutingstatus(
  client: GenesysPKCEClient,
  userId: string,
  body: RoutingStatus,
  options?: putUserRoutingstatusOptions
): Promise<RoutingStatus>;

export interface putUserStateOptions {
  signal?: AbortSignal;
}
export declare function putUserState(
  client: GenesysPKCEClient,
  userId: string,
  body: UserState,
  options?: putUserStateOptions
): Promise<UserState>;

export interface putUserStationAssociatedstationStationIdOptions {
  signal?: AbortSignal;
}
export declare function putUserStationAssociatedstationStationId(
  client: GenesysPKCEClient,
  userId: string,
  stationId: string,
  options?: putUserStationAssociatedstationStationIdOptions
): Promise<void>;

export interface putUserStationDefaultstationStationIdOptions {
  signal?: AbortSignal;
}
export declare function putUserStationDefaultstationStationId(
  client: GenesysPKCEClient,
  userId: string,
  stationId: string,
  options?: putUserStationDefaultstationStationIdOptions
): Promise<void>;

export interface putUserVerifierOptions {
  signal?: AbortSignal;
}
export declare function putUserVerifier(
  client: GenesysPKCEClient,
  userId: string,
  verifierId: string,
  body: UpdateVerifierRequest,
  options?: putUserVerifierOptions
): Promise<Verifier>;

export interface putUsersCustomattributesSchemaOptions {
  signal?: AbortSignal;
}
export declare function putUsersCustomattributesSchema(
  client: GenesysPKCEClient,
  schemaId: string,
  body: DataSchema,
  options?: putUsersCustomattributesSchemaOptions
): Promise<DataSchema>;

export interface putUsersMeVerifierOptions {
  signal?: AbortSignal;
}
export declare function putUsersMeVerifier(
  client: GenesysPKCEClient,
  verifierId: string,
  body: UpdateVerifierRequest,
  options?: putUsersMeVerifierOptions
): Promise<Verifier>;

export interface putUsersStationsMeAssociatedstationStationIdOptions {
  signal?: AbortSignal;
}
export declare function putUsersStationsMeAssociatedstationStationId(
  client: GenesysPKCEClient,
  stationId: string,
  options?: putUsersStationsMeAssociatedstationStationIdOptions
): Promise<void>;

