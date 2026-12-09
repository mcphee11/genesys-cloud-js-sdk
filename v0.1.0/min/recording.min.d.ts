import type { GenesysPKCEClient } from './client.min.js';

export interface AcknowledgeScreenRecordingRequest {
  conversationId?: string;
  participantJid?: string;
  roomId?: string;
}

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

export interface AiScoringSetting {
  enabled?: boolean;
}

export interface AiScoringSettings {
  id?: string;
  questionGroupSettings?: QuestionGroupSettings[];
  selfUri?: string;
}

export interface Annotation {
  absoluteDurationMs?: number;
  absoluteLocation?: number;
  annotations?: Annotation[];
  description?: string;
  durationMs?: number;
  id?: string;
  location?: number;
  name?: string;
  realtimeLocation?: number;
  reason?: "Hold" | "SecurePause" | "FlowOrQueue" | "Pause";
  recordingDurationMs?: number;
  recordingLocation?: number;
  selfUri?: string;
  type?: string;
  user?: User;
}

export interface AnswerOption {
  assistanceConditions?: AssistanceCondition[];
  builtInType?: "Selected" | "Unselected";
  contextId?: string;
  id?: string;
  text?: string;
  value?: number;
}

export interface AppleOpaqueId {
  value?: string;
}

export interface ArchiveRetention {
  days?: number;
  storageMedium?: "CLOUDARCHIVE";
}

export interface AssistanceCondition {
  operator?: "EXISTS" | "NOTEXISTS";
  topicIds?: string[];
}

export interface AsyncConversationQuery {
  conversationFilters?: ConversationDetailQueryFilter[];
  evaluationFilters?: EvaluationDetailQueryFilter[];
  interval: string;
  limit?: number;
  order?: "asc" | "desc" | "unordered";
  orderBy?: "conversationStart" | "conversationEnd" | "segmentStart" | "segmentEnd";
  resolutionFilters?: ResolutionDetailQueryFilter[];
  segmentFilters?: SegmentDetailQueryFilter[];
  startOfDayIntervalMatching?: boolean;
  surveyFilters?: SurveyDetailQueryFilter[];
}

export interface BatchDownloadJobResult {
  contentType?: string;
  conversationId?: string;
  errorMsg?: string;
  recordingId?: string;
  resultUrl?: string;
}

export interface BatchDownloadJobStatusResult {
  errorCount?: number;
  expectedResultCount?: number;
  id?: string;
  jobId?: string;
  resultCount?: number;
  results?: BatchDownloadJobResult[];
  selfUri?: string;
  status?: "InProgress" | "Completed";
}

export interface BatchDownloadJobSubmission {
  batchDownloadRequestList: BatchDownloadRequest[];
}

export interface BatchDownloadJobSubmissionResult {
  id?: string;
  selfUri?: string;
}

export interface BatchDownloadRequest {
  conversationId?: string;
  recordingId?: string;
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

export interface ButtonResponse {
  messageType?: "QuickReply" | "Card" | "Carousel";
  originatingMessageId?: string;
  payload?: string;
  text?: string;
  type?: "Button" | "QuickReply" | "DatePicker" | "ListPicker" | "Form";
}

export interface CalibrationAssignment {
  calibrator?: User;
  evaluationForm?: EvaluationForm;
  evaluators?: User[];
  expertEvaluator?: User;
}

export interface CallMediaPolicy {
  actions?: PolicyActions;
  conditions?: CallMediaPolicyConditions;
}

export interface CallMediaPolicyConditions {
  dateRanges?: string[];
  directions?: string[];
  duration?: DurationCondition;
  forQueues?: Queue[];
  forUsers?: PolicyUser[];
  languages?: Language[];
  teams?: Team[];
  timeAllowed?: TimeAllowed;
  wrapupCodes?: WrapupCode[];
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

export interface Card {
  actions?: CardAction[];
  defaultAction?: CardAction;
  description?: string;
  title?: string;
  url?: string;
}

export interface CardAction {
  isSelected?: boolean;
  payload?: string;
  text?: string;
  type?: "Link" | "Postback";
  url?: string;
}

export interface Chat {
  jabberId?: string;
}

export interface ChatMediaPolicy {
  actions?: PolicyActions;
  conditions?: ChatMediaPolicyConditions;
}

export interface ChatMediaPolicyConditions {
  dateRanges?: string[];
  duration?: DurationCondition;
  forQueues?: Queue[];
  forUsers?: PolicyUser[];
  languages?: Language[];
  teams?: Team[];
  timeAllowed?: TimeAllowed;
  wrapupCodes?: WrapupCode[];
}

export interface ChatMessage {
  body?: string;
  bodyType?: "STANDARD" | "ACTIVITY" | "TYPING" | "NOTICE" | "MEMBERJOIN" | "MEMBERLEAVE" | "MEDIAREQUEST";
  chat?: string;
  from?: string;
  id?: string;
  message?: string;
  participantPurpose?: string;
  senderCommunicationId?: string;
  to?: string;
  type?: string;
  user?: ChatMessageUser;
  utc?: string;
}

export interface ChatMessageUser {
  displayName?: string;
  id?: string;
  images?: Image[];
  name?: string;
  username?: string;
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

export interface ContactAddress {
  address1?: string;
  address2?: string;
  city?: string;
  countryCode?: string;
  postalCode?: string;
  state?: string;
}

export interface ContactAddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface ContactIdentifier {
  dateCreated?: string;
  division?: WritableStarrableDivision;
  externalSource?: ExternalSource;
  portfolioId?: string;
  type: "SocialLine" | "SocialFacebook" | "SocialTwitter" | "SocialWhatsapp" | "SocialInstagram" | "SocialWhatsappBsuid" | "AppleOpaqueId" | "Email" | "Phone" | "Cookie" | "ExternalId" | "SocialInstagramHandle";
  value: string;
}

export interface ConversationContentReceivedReplyMessage {
  buttonLabel?: string;
  header?: string;
  imageUrl?: string;
  subtitle?: string;
  title?: string;
}

export interface ConversationDeletionProtectionQuery {
  conversationIds: string[];
}

export interface ConversationDetailQueryClause {
  predicates: ConversationDetailQueryPredicate[];
  type: "and" | "or";
}

export interface ConversationDetailQueryFilter {
  clauses?: ConversationDetailQueryClause[];
  predicates?: ConversationDetailQueryPredicate[];
  type: "and" | "or";
}

export interface ConversationDetailQueryPredicate {
  dimension?: "accessAttribute" | "conversationEnd" | "conversationId" | "conversationInitiator" | "conversationStart" | "customerParticipation" | "divisionId" | "externalTag" | "mediaStatsMinConversationMos" | "originatingDirection" | "originatingSocialMediaPublic";
  metric?: string;
  operator?: "matches" | "exists" | "notExists";
  range?: NumericRange;
  type?: "dimension" | "property" | "metric";
  value?: string;
}

export interface ConversationEventCoBrowse {
  sessionId?: string;
  sessionJoinToken?: string;
  type: "Offering" | "OfferingExpired" | "OfferingAccepted" | "OfferingRejected";
}

export interface ConversationEventPresence {
  receivedMessage?: ConversationContentReceivedReplyMessage;
  replyMessage?: ConversationContentReceivedReplyMessage;
  type: "Join" | "Disconnect" | "Clear" | "SignIn" | "SessionExpired" | "Authenticate" | "AuthenticateFailure" | "AuthenticateCancel";
}

export interface ConversationEventTyping {
  duration?: number;
  type: "On";
}

export interface ConversationEventVideo {
  jwt?: string;
  offeringId?: string;
  type: "Offering" | "OfferingExpired" | "OfferingAccepted" | "OfferingRejected";
}

export interface ConversationMessageEvent {
  coBrowse?: ConversationEventCoBrowse;
  eventType: "CoBrowse" | "Typing" | "Presence" | "Video" | "Unknown";
  presence?: ConversationEventPresence;
  typing?: ConversationEventTyping;
  video?: ConversationEventVideo;
}

export interface ConversationReference {
  id?: string;
  selfUri?: string;
}

export interface CrossPlatformCallMediaPolicy {
  actions?: CrossPlatformPolicyActions;
  conditions?: CallMediaPolicyConditions;
}

export interface CrossPlatformChatMediaPolicy {
  actions?: CrossPlatformPolicyActions;
  conditions?: ChatMediaPolicyConditions;
}

export interface CrossPlatformEmailMediaPolicy {
  actions?: CrossPlatformPolicyActions;
  conditions?: EmailMediaPolicyConditions;
}

export interface CrossPlatformMediaPolicies {
  callPolicy?: CrossPlatformCallMediaPolicy;
  chatPolicy?: CrossPlatformChatMediaPolicy;
  emailPolicy?: CrossPlatformEmailMediaPolicy;
  messagePolicy?: CrossPlatformMessageMediaPolicy;
}

export interface CrossPlatformMessageMediaPolicy {
  actions?: CrossPlatformPolicyActions;
  conditions?: MessageMediaPolicyConditions;
}

export interface CrossPlatformPolicy {
  actions?: CrossPlatformPolicyActions;
  conditions?: PolicyConditions;
  createdDate?: string;
  description?: string;
  enabled?: boolean;
  id?: string;
  mediaPolicies?: CrossPlatformMediaPolicies;
  modifiedDate?: string;
  name?: string;
  order?: number;
  policyErrors?: PolicyErrors;
  selfUri?: string;
}

export interface CrossPlatformPolicyActions {
  alwaysDelete?: boolean;
  assignCalibrations?: CalibrationAssignment[];
  assignEvaluations?: EvaluationAssignment[];
  assignMeteredAssignmentByAgent?: MeteredAssignmentByAgent[];
  assignMeteredEvaluations?: MeteredEvaluationAssignment[];
  deleteRecording?: boolean;
  integrationExport?: IntegrationExport;
  retainRecording?: boolean;
  retentionDuration?: RetentionDuration;
}

export interface CrossPlatformPolicyCreate {
  actions?: CrossPlatformPolicyActions;
  conditions?: PolicyConditions;
  createdDate?: string;
  description?: string;
  enabled?: boolean;
  id?: string;
  mediaPolicies?: CrossPlatformMediaPolicies;
  modifiedDate?: string;
  name: string;
  order?: number;
  policyErrors?: PolicyErrors;
  selfUri?: string;
}

export interface CrossPlatformPolicyUpdate {
  enabled?: boolean;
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

export interface DatePicker {
  datePickerAvailableDateTimes: DatePickerAvailableDateTime[];
  dateSelected?: string;
  id?: string;
  subtitle?: string;
  title?: string;
}

export interface DatePickerAvailableDateTime {
  dateTime?: string;
  duration?: number;
}

export interface DefaultAnswer {
  id?: string;
  notApplicable?: boolean;
}

export interface DefaultAnswersTo {
  highestScore?: boolean;
  lowestScore?: boolean;
  notApplicable?: boolean;
  userDefined?: boolean;
}

export interface DeleteRetention {
  days?: number;
}

export interface Detail {
  entityId?: string;
  entityName?: string;
  errorCode?: string;
  fieldName?: string;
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

export interface DomainEntityListingEvaluationForm {
  entities?: EvaluationForm[];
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

export interface DomainRole {
  id?: string;
  name?: string;
}

export interface DurationCondition {
  durationMode?: "Between" | "Over" | "Under";
  durationOperator?: string;
  durationRange?: string;
  durationTarget?: "DURATION" | "DURATION_RANGE";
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

export interface EmailAttachment {
  attachmentId?: string;
  contentLength?: number;
  contentPath?: string;
  contentType?: string;
  name?: string;
}

export interface EmailMediaPolicy {
  actions?: PolicyActions;
  conditions?: EmailMediaPolicyConditions;
}

export interface EmailMediaPolicyConditions {
  customerParticipation?: "YES" | "NO";
  dateRanges?: string[];
  forQueues?: Queue[];
  forUsers?: PolicyUser[];
  languages?: Language[];
  teams?: Team[];
  timeAllowed?: TimeAllowed;
  wrapupCodes?: WrapupCode[];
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

export interface EncryptionKey {
  createDate?: string;
  id?: string;
  keyConfigurationType?: "KmsSymmetric" | "LocalKeyManager" | "Native" | "None";
  keydataSummary?: string;
  kmsKeyArn?: string;
  localEncryptionConfiguration?: LocalEncryptionConfiguration;
  name?: string;
  selfUri?: string;
  user?: User;
}

export interface EncryptionKeyEntityListing {
  entities?: EncryptionKey[];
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

export interface Endpoint {
  count?: number;
  createdBy?: string;
  createdByApp?: string;
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  dids?: string[];
  division?: Division;
  enabled?: boolean;
  id?: string;
  modifiedBy?: string;
  modifiedByApp?: string;
  name: string;
  properties?: Record<string, Record<string, unknown>>;
  schema: DomainEntityRef;
  selfUri?: string;
  site?: DomainEntityRef;
  state?: "active" | "inactive" | "deleted";
  version?: number;
}

export interface ErrorBody {
  code?: string;
  contextId?: string;
  details?: Detail[];
  entityId?: string;
  entityName?: string;
  errors?: ErrorBody[];
  limit?: Limit;
  message?: string;
  messageParams?: Record<string, string>;
  messageWithParams?: string;
  status?: number;
}

export interface EvaluationAssignment {
  evaluationForm?: EvaluationForm;
  user?: User;
}

export interface EvaluationDetailQueryClause {
  predicates: EvaluationDetailQueryPredicate[];
  type: "and" | "or";
}

export interface EvaluationDetailQueryFilter {
  clauses?: EvaluationDetailQueryClause[];
  predicates?: EvaluationDetailQueryPredicate[];
  type: "and" | "or";
}

export interface EvaluationDetailQueryPredicate {
  dimension?: string;
  metric?: "oTotalCriticalScore" | "oTotalScore";
  operator?: "matches" | "exists" | "notExists";
  range?: NumericRange;
  type?: "dimension" | "property" | "metric";
  value?: string;
}

export interface EvaluationForm {
  aiScoring?: AiScoringSettings;
  contextId?: string;
  dialect?: string;
  division?: WritableStarrableDivision;
  evaluationFormType?: "Traditional" | "Automated";
  evaluationSettings?: EvaluationSettings;
  id?: string;
  latestVersionFormName?: string;
  modifiedDate?: string;
  name: string;
  published?: boolean;
  publishedVersions?: DomainEntityListingEvaluationForm;
  questionGroups: EvaluationQuestionGroup[];
  redacted?: boolean;
  selfUri?: string;
}

export interface EvaluationQuestion {
  answerOptions?: AnswerOption[];
  automatedScoringFocus?: "FullInteraction" | "EvaluatedAgent";
  commentsRequired?: boolean;
  contextId?: string;
  defaultAnswer?: DefaultAnswer;
  helpText?: string;
  id?: string;
  isCritical?: boolean;
  isKill?: boolean;
  multipleSelectOptionQuestions?: EvaluationQuestion[];
  naEnabled?: boolean;
  text?: string;
  type?: "multipleChoiceQuestion" | "multipleSelectQuestion" | "freeTextQuestion" | "npsQuestion" | "readOnlyTextBlockQuestion";
  visibilityCondition?: VisibilityCondition;
}

export interface EvaluationQuestionGroup {
  contextId?: string;
  defaultAnswersTo?: DefaultAnswersTo;
  defaultAnswersToHighest?: boolean;
  defaultAnswersToNA?: boolean;
  id?: string;
  manualWeight?: boolean;
  naEnabled?: boolean;
  name?: string;
  questions?: EvaluationQuestion[];
  type?: string;
  visibilityCondition?: VisibilityCondition;
  weight?: number;
}

export interface EvaluationSettings {
  disputesAllowedPerEvaluation?: number;
  disputesAssignees?: EvaluationSettingsAssignee[];
  disputesEnabled?: boolean;
  revisionsEnabled?: boolean;
}

export interface EvaluationSettingsAssignee {
  type?: "Original" | "Individual" | "None";
  user?: UserReferenceWithName;
}

export interface ExecuteRecordingJobsQuery {
  state: "PROCESSING";
}

export interface ExpansionCriterium {
  threshold?: number;
  type?: "TIMEOUT_SECONDS";
}

export interface ExternalContact {
  address?: ContactAddress;
  appleOpaqueIds?: AppleOpaqueId[];
  canonicalContact?: ContactAddressableEntityRef;
  cellPhone?: PhoneNumber;
  createDate?: string;
  customFields?: Record<string, Record<string, unknown>>;
  division?: WritableStarrableDivision;
  externalDataSources?: ExternalDataSource[];
  externalIds?: ExternalId[];
  externalOrganization?: ExternalOrganization;
  externalSystemUrl?: string;
  facebookId?: FacebookId;
  firstName?: string;
  homePhone?: PhoneNumber;
  id?: string;
  identifiers?: ContactIdentifier[];
  instagramId?: InstagramId;
  lastName?: string;
  lineId?: LineId;
  mergeOperation?: MergeOperation;
  mergeSet?: ContactAddressableEntityRef[];
  mergedFrom?: ContactAddressableEntityRef[];
  mergedTo?: ContactAddressableEntityRef;
  middleName?: string;
  modifyDate?: string;
  otherEmail?: string;
  otherPhone?: PhoneNumber;
  personalEmail?: string;
  salutation?: string;
  schema?: DataSchema;
  selfUri?: string;
  surveyOptOut?: boolean;
  title?: string;
  twitterId?: TwitterId;
  type?: "Ephemeral" | "Identified" | "Curated";
  whatsAppId?: WhatsAppId;
  workEmail?: string;
  workPhone?: PhoneNumber;
}

export interface ExternalDataSource {
  platform?: "SALESFORCE";
  url?: string;
}

export interface ExternalId {
  externalSource: ExternalSource;
  value: string;
}

export interface ExternalOrganization {
  address?: ContactAddress;
  companyType?: string;
  createDate?: string;
  customFields?: Record<string, Record<string, unknown>>;
  division?: WritableStarrableDivision;
  employeeCount?: number;
  externalDataSources?: ExternalDataSource[];
  externalIds?: ExternalId[];
  externalSystemUrl?: string;
  faxNumber?: PhoneNumber;
  id?: string;
  identifiers?: ExternalOrganizationIdentifier[];
  industry?: string;
  modifyDate?: string;
  name: string;
  phoneNumber?: PhoneNumber;
  revenue?: number;
  schema?: DataSchema;
  selfUri?: string;
  tags?: string[];
  tickers?: Ticker[];
  trustor?: Trustor;
  twitterId?: TwitterId;
  websites?: string[];
}

export interface ExternalOrganizationIdentifier {
  dateCreated?: string;
  division?: WritableStarrableDivision;
  externalSource?: ExternalSource;
  type: "ExternalId";
  value: string;
}

export interface ExternalSource {
  active?: boolean;
  id?: string;
  linkConfiguration?: LinkConfiguration;
  name: string;
  selfUri?: string;
}

export interface FacebookId {
  displayName?: string;
  ids: FacebookScopedId[];
}

export interface FacebookScopedId {
  scopedId: string;
}

export interface FailedDeleteProtectionUpdate {
  conversation?: ConversationReference;
  errorCode?: string;
  errorMessage?: string;
}

export interface FailedRecordingEntityListing {
  entities?: RecordingJobFailedRecording[];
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

export interface InitiateScreenRecording {
  archiveRetention?: ArchiveRetention;
  deleteRetention?: DeleteRetention;
  recordACW?: boolean;
}

export interface InstagramId {
  displayName?: string;
  handle?: string;
  ids: InstagramScopedId[];
}

export interface InstagramScopedId {
  scopedId: string;
}

export interface IntegrationExport {
  integration: DomainEntityRef;
  shouldExportScreenRecordings?: boolean;
}

export interface InteractiveApplication {
  name?: string;
  url?: string;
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

export interface KeyRotationSchedule {
  id?: string;
  name?: string;
  period: "DISABLED" | "DAILY" | "WEEKLY" | "MONTHLY" | "YEARLY";
  selfUri?: string;
}

export interface Language {
  dateModified?: string;
  id?: string;
  name: string;
  selfUri?: string;
  state?: "active" | "inactive" | "deleted";
  version?: string;
}

export interface Limit {
  key?: string;
  namespace?: string;
  value?: number;
}

export interface LineId {
  displayName?: string;
  ids: LineUserId[];
}

export interface LineUserId {
  userId: string;
}

export interface LinkConfiguration {
  uriTemplate: string;
}

export interface ListPicker {
  header?: string;
  id?: string;
  sections: ListPickerSection[];
  subtitle?: string;
  title?: string;
}

export interface ListPickerItem {
  id: string;
  selected: boolean;
  subtitle?: string;
  title: string;
}

export interface ListPickerSection {
  items: ListPickerItem[];
  multipleSelection: boolean;
  title: string;
}

export interface LocalEncryptionConfiguration {
  apiId: string;
  apiKey: string;
  id?: string;
  name?: string;
  selfUri?: string;
  url: string;
}

export interface LocalEncryptionKeyRequest {
  configId: string;
  keypairId: string;
  publicKey: string;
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

export interface ManageDeleteProtectionResult {
  failedUpdates?: FailedDeleteProtectionUpdate[];
}

export interface MediaPolicies {
  callPolicy?: CallMediaPolicy;
  chatPolicy?: ChatMediaPolicy;
  emailPolicy?: EmailMediaPolicy;
  messagePolicy?: MessageMediaPolicy;
}

export interface MediaResult {
  mediaUri?: string;
  waveformData?: number[];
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

export interface MergeOperation {
  resultingContact?: AddressableEntityRef;
  sourceContact?: AddressableEntityRef;
  targetContact?: AddressableEntityRef;
}

export interface MessageMediaAttachment {
  contentLength?: number;
  id?: string;
  mediaType?: "image/png" | "image/jpeg" | "image/gif";
  name?: string;
  url?: string;
}

export interface MessageMediaPolicy {
  actions?: PolicyActions;
  conditions?: MessageMediaPolicyConditions;
}

export interface MessageMediaPolicyConditions {
  customerParticipation?: "YES" | "NO";
  dateRanges?: string[];
  forQueues?: Queue[];
  forUsers?: PolicyUser[];
  languages?: Language[];
  teams?: Team[];
  timeAllowed?: TimeAllowed;
  wrapupCodes?: WrapupCode[];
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

export interface MessageStickerAttachment {
  id?: string;
  url?: string;
}

export interface MessageSubtypeSettings {
  enableAutoAnswer?: boolean;
  enableInactivityTimeout?: boolean;
}

export interface MeteredAssignmentByAgent {
  agentConnectedTimeCriteria?: DurationCondition;
  evaluationContextId?: string;
  evaluationForm?: EvaluationForm;
  evaluators?: User[];
  maxNumberEvaluations?: number;
  minimum?: number;
  percentage?: number;
  timeInterval?: TimeInterval;
  timeZone?: string;
}

export interface MeteredEvaluationAssignment {
  assignToActiveUser?: boolean;
  evaluationContextId?: string;
  evaluationForm?: EvaluationForm;
  evaluators?: User[];
  maxNumberEvaluations?: number;
  timeInterval?: TimeInterval;
}

export interface NumericRange {
  gt?: number;
  gte?: number;
  lt?: number;
  lte?: number;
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

export interface OrphanRecording {
  createdTime?: string;
  fileState?: "ARCHIVED" | "AVAILABLE" | "DELETED" | "RESTORED" | "RESTORING" | "UPLOADING";
  id?: string;
  mediaSizeBytes?: number;
  mediaSubject?: string;
  mediaSubtype?: "Trunk" | "Station" | "Consult" | "Screen" | "Snippet" | "Video";
  mediaType?: "CALL" | "CHAT" | "EMAIL" | "SCREEN";
  name?: string;
  orphanStatus?: "NO_CONVERSATION" | "UNKNOWN_CONVERSATION" | "CONVERSATION_NOT_COMPLETE" | "CONVERSATION_NOT_EVALUATED" | "EVALUATED";
  providerEndpoint?: Endpoint;
  providerType?: "EDGE" | "CHAT" | "EMAIL" | "SCREEN_RECORDING" | "PUREENGAGE" | "PURECONNECT";
  recording?: Recording;
  recoveredTime?: string;
  region?: string;
  selfUri?: string;
  sourceOrphaningId?: string;
}

export interface OrphanRecordingListing {
  entities?: OrphanRecording[];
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

export interface OrphanUpdateRequest {
  archiveDate?: string;
  conversationId?: string;
  deleteDate?: string;
  exportDate?: string;
  integrationId?: string;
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

export interface PaymentLineItem {
  name?: string;
  price?: number;
}

export interface PaymentRequest {
  countryCode?: string;
  currencyCode?: string;
  lineItems?: PaymentLineItem[];
  orderTotal: number;
  paymentPlatform?: "ApplePay";
  shippingOptions?: PaymentLineItem[];
}

export interface PaymentResponse {
  failureReason?: string;
  originatingMessageId?: string;
  paymentStatus?: "Completed" | "Failed";
}

export interface PhoneNumber {
  acceptsSMS?: boolean;
  countryCode?: string;
  display?: string;
  e164?: string;
  extension?: number;
  normalizationCountryCode?: string;
  userInput?: string;
}

export interface Policy {
  actions?: PolicyActions;
  conditions?: PolicyConditions;
  createdDate?: string;
  description?: string;
  enabled?: boolean;
  id?: string;
  mediaPolicies?: MediaPolicies;
  modifiedDate?: string;
  name?: string;
  order?: number;
  policyErrors?: PolicyErrors;
  selfUri?: string;
}

export interface PolicyActions {
  alwaysDelete?: boolean;
  assignCalibrations?: CalibrationAssignment[];
  assignEvaluations?: EvaluationAssignment[];
  assignMeteredAssignmentByAgent?: MeteredAssignmentByAgent[];
  assignMeteredEvaluations?: MeteredEvaluationAssignment[];
  assignSurveys?: SurveyAssignment[];
  deleteRecording?: boolean;
  initiateScreenRecording?: InitiateScreenRecording;
  integrationExport?: IntegrationExport;
  retainRecording?: boolean;
  retentionDuration?: RetentionDuration;
}

export interface PolicyConditions {
  customerParticipation?: "YES" | "NO";
  dateRanges?: string[];
  directions?: string[];
  duration?: DurationCondition;
  forQueues?: Queue[];
  forUsers?: PolicyUser[];
  mediaTypes?: string[];
  teams?: Team[];
  timeAllowed?: TimeAllowed;
  wrapupCodes?: WrapupCode[];
}

export interface PolicyCreate {
  actions?: PolicyActions;
  conditions?: PolicyConditions;
  createdDate?: string;
  description?: string;
  enabled?: boolean;
  id?: string;
  mediaPolicies?: MediaPolicies;
  modifiedDate?: string;
  name: string;
  order?: number;
  policyErrors?: PolicyErrors;
  selfUri?: string;
}

export interface PolicyEntityListing {
  entities?: Policy[];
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

export interface PolicyErrorMessage {
  correlationId?: string;
  errorCode?: string;
  insertDate?: string;
  statusCode?: number;
  userMessage?: Record<string, unknown>;
  userParams?: UserParam[];
  userParamsMessage?: string;
}

export interface PolicyErrors {
  policyErrorMessages?: PolicyErrorMessage[];
}

export interface PolicyUpdate {
  enabled?: boolean;
}

export interface PolicyUser {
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

export interface PresenceDefinition {
  id?: string;
  selfUri?: string;
  systemPresence?: string;
}

export interface PublishedSurveyFormReference {
  contextId?: string;
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface QuestionGroupSettings {
  questionGroupContextId?: string;
  questionSettings?: QuestionSettings[];
}

export interface QuestionSettings {
  questionContextId?: string;
  settings?: AiScoringSetting;
}

export interface Queue {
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

export interface QueueEmailAddress {
  domain?: DomainEntityRef;
  route?: InboundRoute;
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

export interface QuickReply {
  action?: "Message";
  isSelected?: boolean;
  payload?: string;
  text?: string;
  url?: string;
}

export interface ReceivedReplyMessage {
  subtitle?: string;
  title?: string;
}

export interface Recording {
  actualTranscodeTimeMs?: number;
  annotations?: Annotation[];
  archiveDate?: string;
  archiveMedium?: "CLOUDARCHIVE";
  associatedConversationIds?: string[];
  conversationId?: string;
  creationTime?: string;
  deleteDate?: string;
  emailTranscript?: RecordingEmailMessage[];
  endTime?: string;
  estimatedTranscodeTimeMs?: number;
  exportDate?: string;
  exportedDate?: string;
  fileState?: "ARCHIVED" | "AVAILABLE" | "DELETED" | "RESTORED" | "RESTORING" | "UPLOADING" | "ERROR";
  id?: string;
  maxAllowedRestorationsForOrg?: number;
  media?: string;
  mediaSubject?: string;
  mediaSubtype?: "Trunk" | "Station" | "Consult" | "Screen" | "Snippet" | "Video";
  mediaUris?: Record<string, MediaResult>;
  messagingTranscript?: RecordingMessagingMessage[];
  name?: string;
  originalRecordingStartTime?: string;
  outputDurationMs?: number;
  outputSizeInBytes?: number;
  path?: string;
  recordingErrorStatus?: "EMAIL_TRANSCRIPT_TOO_LARGE";
  recordingFileRole?: "CUSTOMER_EXPERIENCE" | "ADHOC";
  remainingRestorationsAllowedForOrg?: number;
  restoreExpirationTime?: string;
  selfUri?: string;
  sessionId?: string;
  startTime?: string;
  transcript?: ChatMessage[];
  users?: User[];
}

export interface RecordingAttachment {
  fileName?: string;
  id?: string;
  mediaType?: "Image" | "Video" | "Audio" | "File" | "Link";
  mime?: string;
  text?: string;
  url?: string;
}

export interface RecordingContentStory {
  replyToId?: string;
  type?: "Mention" | "Reply";
  url?: string;
}

export interface RecordingEmailMessage {
  attachments?: EmailAttachment[];
  bcc?: EmailAddress[];
  cc?: EmailAddress[];
  from?: EmailAddress;
  htmlBody?: string;
  id?: string;
  replyTo?: EmailAddress;
  subject?: string;
  textBody?: string;
  time?: string;
  to?: EmailAddress[];
}

export interface RecordingEncryptionConfiguration {
  apiId?: string;
  apiKey?: string;
  id?: string;
  keyConfigurationType: "KmsSymmetric" | "LocalKeyManager" | "Native" | "None";
  lastError?: ErrorBody;
  selfUri?: string;
  url: string;
}

export interface RecordingEncryptionConfigurationListing {
  entities?: RecordingEncryptionConfiguration[];
  selfUri?: string;
  total?: number;
}

export interface RecordingForm {
  cannedResponseId?: string;
  formPages?: RecordingFormPage[];
  introduction?: RecordingIntroduction;
  originatingMessageId?: string;
  receivedMessage?: ReceivedReplyMessage;
  replyMessage?: ReceivedReplyMessage;
  response?: RecordingFormResponseComponent[];
}

export interface RecordingFormPage {
  pageComponents?: RecordingFormPageComponent[];
  subtitle?: string;
  title?: string;
}

export interface RecordingFormPageComponent {
  datePicker?: DatePicker;
  formComponentType?: "ListPicker" | "DatePicker" | "WheelPicker" | "Input";
  input?: RecordingInput;
  listPicker?: ListPicker;
  wheelPicker?: RecordingWheelPicker;
}

export interface RecordingFormResponseComponent {
  component?: RecordingFormResponseContent;
  id?: string;
}

export interface RecordingFormResponseContent {
  buttonResponse?: ButtonResponse;
  contentType?: "ButtonResponse";
}

export interface RecordingInput {
  id?: string;
  responseText?: string;
  subtitle?: string;
  title?: string;
}

export interface RecordingIntroduction {
  subtitle?: string;
  title?: string;
}

export interface RecordingJob {
  dateCreated?: string;
  errorMessage?: string;
  failedRecordings?: string;
  id?: string;
  percentProgress?: number;
  recordingJobsQuery?: RecordingJobsQuery;
  selfUri?: string;
  state: "FULFILLED" | "PENDING" | "READY" | "PROCESSING" | "CANCELLED" | "FAILED";
  totalConversations?: number;
  totalFailedRecordings?: number;
  totalProcessedRecordings?: number;
  totalRecordings?: number;
  totalSkippedRecordings?: number;
  user?: AddressableEntityRef;
}

export interface RecordingJobEntityListing {
  entities?: RecordingJob[];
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

export interface RecordingJobFailedRecording {
  conversation?: AddressableEntityRef;
  recording?: AddressableEntityRef;
}

export interface RecordingJobsQuery {
  action: "ARCHIVE" | "DELETE" | "EXPORT";
  actionAge?: number;
  actionDate?: string;
  agedConversationInterval?: string;
  clearExport?: boolean;
  conversationQuery?: AsyncConversationQuery;
  includePolicyBasedRecordings?: boolean;
  includeRecordingsWithSensitiveData?: boolean;
  includeScreenRecordings?: boolean;
  includeSnippetRecordings?: boolean;
  integrationId?: string;
  screenRecordingActionAge?: number;
  screenRecordingActionDate?: string;
}

export interface RecordingLocation {
  address?: string;
  latitude?: number;
  longitude?: number;
  text?: string;
  url?: string;
}

export interface RecordingMessageReceipt {
  id?: string;
  reasons?: RecordingMessageReceiptReason[];
  receiptTime?: string;
  status?: "Sent" | "Delivered" | "Read" | "Failed" | "Published" | "Removed" | "Modified";
}

export interface RecordingMessageReceiptReason {
  code?: string;
  message?: string;
}

export interface RecordingMessagingMessage {
  buttonResponse?: ButtonResponse;
  buttonResponses?: ButtonResponse[];
  cards?: Card[];
  contentType?: string;
  datePicker?: DatePicker;
  events?: ConversationMessageEvent[];
  form?: RecordingForm;
  from?: string;
  fromExternalContact?: ExternalContact;
  fromUser?: User;
  id?: string;
  interactiveApplication?: InteractiveApplication;
  listPicker?: ListPicker;
  messageMediaAttachments?: MessageMediaAttachment[];
  messageReceipts?: RecordingMessageReceipt[];
  messageStickerAttachments?: MessageStickerAttachment[];
  messageText?: string;
  notificationResponse?: RecordingNotificationResponse;
  notificationTemplate?: RecordingNotificationTemplate;
  participantId?: string;
  paymentRequest?: PaymentRequest;
  paymentResponse?: PaymentResponse;
  purpose?: string;
  queue?: AddressableEntityRef;
  quickReplies?: QuickReply[];
  richLink?: RichLink;
  roadsideAssistance?: RecordingRoadsideAssistance;
  socialVisibility?: "Public" | "Private";
  status?: string;
  story?: RecordingContentStory;
  timestamp?: string;
  to?: string;
  workflow?: AddressableEntityRef;
}

export interface RecordingMetadata {
  annotations?: Annotation[];
  archiveDate?: string;
  archiveMedium?: "CLOUDARCHIVE";
  conversationId?: string;
  deleteDate?: string;
  endTime?: string;
  exportDate?: string;
  exportedDate?: string;
  fileState?: "ARCHIVED" | "AVAILABLE" | "DELETED" | "RESTORED" | "RESTORING" | "UPLOADING" | "ERROR";
  id?: string;
  maxAllowedRestorationsForOrg?: number;
  media?: string;
  mediaSubject?: string;
  mediaSubtype?: "Trunk" | "Station" | "Consult" | "Screen" | "Snippet" | "Video";
  name?: string;
  path?: string;
  region?: string;
  remainingRestorationsAllowedForOrg?: number;
  restoreExpirationTime?: string;
  selfUri?: string;
  sessionId?: string;
  startTime?: string;
}

export interface RecordingNotificationResponse {
  notificationStatus?: "Accepted" | "Declined";
  notificationText?: string;
  originatingMessageId?: string;
  referenceId?: string;
}

export interface RecordingNotificationTemplate {
  body?: RecordingTemplateBody;
  buttons?: RecordingTemplateButton[];
  carousel?: RecordingTemplateCarousel;
  footer?: RecordingTemplateFooter;
  header?: RecordingTemplateHeader;
  id?: string;
  language?: string;
}

export interface RecordingRetention {
  archiveDate?: string;
  archiveMedium?: "CLOUDARCHIVE";
  conversationId?: string;
  creationTime?: string;
  deleteDate?: string;
  exportDate?: string;
  exportedDate?: string;
  recordingId?: string;
}

export interface RecordingRetentionCursorEntityListing {
  entities?: RecordingRetention[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface RecordingRoadsideAssistance {
  isDevicePhoneNumber?: boolean;
  location?: RecordingLocation;
  messageNumber?: number;
  phoneNumber?: string;
  text?: string;
}

export interface RecordingSettings {
  hierarchyAccessControlEnabled?: boolean;
  maxConfigurableScreenRecordingStreams?: number;
  maxSimultaneousStreams?: number;
  recordingBatchDownloadUrlTtl?: number;
  recordingPlaybackUrlTtl?: number;
  regionalRecordingStorageEnabled?: boolean;
  stopRecordingWhenOnlyExternalParticipants?: boolean;
}

export interface RecordingTemplateBody {
  text?: string;
}

export interface RecordingTemplateButton {
  index?: number;
  isSelected?: boolean;
  phoneNumber?: string;
  text?: string;
  type?: "QuickReply" | "PhoneNumber" | "Url";
  url?: string;
}

export interface RecordingTemplateCard {
  body?: RecordingTemplateBody;
  buttons?: RecordingTemplateButton[];
  header?: RecordingTemplateHeader;
}

export interface RecordingTemplateCarousel {
  cards?: RecordingTemplateCard[];
}

export interface RecordingTemplateFooter {
  text?: string;
}

export interface RecordingTemplateHeader {
  media?: RecordingAttachment;
  text?: string;
  type?: "Text" | "Media";
}

export interface RecordingUploadReport {
  id?: string;
  name?: string;
  selfUri?: string;
  signedUrl?: string;
  state?: "InProgress" | "Completed" | "Failed";
}

export interface RecordingUploadReportRequest {
  dateSince: string;
  uploadStatus?: "Pending" | "Success" | "Failure" | "WaitForConversation";
}

export interface RecordingWheelPicker {
  id?: string;
  items?: RecordingWheelPickerItem[];
}

export interface RecordingWheelPickerItem {
  id?: string;
  isSelected?: boolean;
  title?: string;
  value?: string;
}

export interface ResolutionDetailQueryClause {
  predicates: ResolutionDetailQueryPredicate[];
  type: "and" | "or";
}

export interface ResolutionDetailQueryFilter {
  clauses?: ResolutionDetailQueryClause[];
  predicates?: ResolutionDetailQueryPredicate[];
  type: "and" | "or";
}

export interface ResolutionDetailQueryPredicate {
  metric?: "nNextContactAvoided";
  operator?: "matches" | "exists" | "notExists";
  range?: NumericRange;
  type?: "dimension" | "property" | "metric";
  value?: string;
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

export interface RetentionDuration {
  archiveRetention?: ArchiveRetention;
  deleteRetention?: DeleteRetention;
}

export interface RichLink {
  footer?: string;
  header?: RichLinkHeader;
  id?: string;
  text?: string;
  url?: string;
  urlLabel?: string;
}

export interface RichLinkHeader {
  type?: "Text" | "Image" | "File" | "Video";
  url?: string;
  value?: string;
}

export interface Ring {
  actions?: Actions;
  expansionCriteria?: ExpansionCriterium[];
  memberGroups?: MemberGroup[];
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

export interface ScreenRecordingActiveSessions {
  count?: number;
}

export interface ScreenRecordingMetaData {
  main?: boolean;
  mediaId?: string;
  originX?: number;
  originY?: number;
  primary?: boolean;
  screenId?: string;
  trackId?: string;
}

export interface ScreenRecordingMetaDataRequest {
  metaData?: ScreenRecordingMetaData[];
  participantJid?: string;
  roomId?: string;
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

export interface SegmentDetailQueryClause {
  predicates: SegmentDetailQueryPredicate[];
  type: "and" | "or";
}

export interface SegmentDetailQueryFilter {
  clauses?: SegmentDetailQueryClause[];
  predicates?: SegmentDetailQueryPredicate[];
  type: "and" | "or";
}

export interface SegmentDetailQueryPredicate {
  dimension?: string;
  metric?: "tSegmentDuration";
  operator?: "matches" | "exists" | "notExists";
  property?: string;
  propertyType?: "bool" | "integer" | "real" | "date" | "string" | "uuid";
  range?: NumericRange;
  type?: "dimension" | "property" | "metric";
  value?: string;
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

export interface SnippetRecordingSettings {
  daysToArchive?: number;
  daysToDelete?: number;
  exportIntegration?: DomainEntityRef;
}

export interface StarrableDivision {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface SurveyAssignment {
  flow?: DomainEntityRef;
  inviteTimeInterval?: string;
  sendingDomain: string;
  sendingUser?: string;
  surveyForm?: PublishedSurveyFormReference;
  useThreadingTimelineForSendTime?: boolean;
}

export interface SurveyDetailQueryClause {
  predicates: SurveyDetailQueryPredicate[];
  type: "and" | "or";
}

export interface SurveyDetailQueryFilter {
  clauses?: SurveyDetailQueryClause[];
  predicates?: SurveyDetailQueryPredicate[];
  type: "and" | "or";
}

export interface SurveyDetailQueryPredicate {
  dimension?: "eventTime" | "queueId" | "surveyCompletedDate" | "surveyFormContextId" | "surveyFormId" | "surveyId" | "surveyPartialResponse" | "surveyPromoterScore" | "surveyStatus" | "surveyType" | "userId";
  metric?: "oSurveyTotalScore";
  operator?: "matches" | "exists" | "notExists";
  range?: NumericRange;
  type?: "dimension" | "property" | "metric";
  value?: string;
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

export interface Ticker {
  exchange: string;
  symbol: string;
}

export interface TimeAllowed {
  empty?: boolean;
  timeSlots?: TimeSlot[];
  timeZoneId?: string;
}

export interface TimeInterval {
  days?: number;
  hours?: number;
  months?: number;
  weeks?: number;
}

export interface TimeSlot {
  day?: number;
  startTime?: string;
  stopTime?: string;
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

export interface TwitterId {
  id?: string;
  name?: string;
  profileUrl?: string;
  screenName?: string;
  verified?: boolean;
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

export interface UserParam {
  key?: string;
  value?: string;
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

export interface UserReferenceWithName {
  id?: string;
  name?: string;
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

export interface VisibilityCondition {
  combiningOperation?: "AND" | "OR";
  predicates?: Record<string, unknown>[];
}

export interface WhatsAppBusinessScopedId {
  bsuid: string;
  parent?: boolean;
  portfolioId?: string;
}

export interface WhatsAppId {
  displayName?: string;
  phoneNumber: PhoneNumber;
  username?: string;
  whatsAppBusinessScopedIds?: WhatsAppBusinessScopedId[];
}

export interface WorkPlanBidRanks {
  biddingTieBreaker?: string;
  id?: string;
  selfUri?: string;
  workPlanBiddingPerformance?: number;
}

export interface WrapupCode {
  createdBy?: string;
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  division?: StarrableDivision;
  id?: string;
  modifiedBy?: string;
  name: string;
  selfUri?: string;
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

export interface deleteConversationRecordingAnnotationOptions {
  signal?: AbortSignal;
}
export declare function deleteConversationRecordingAnnotation(
  client: GenesysPKCEClient,
  conversationId: string,
  recordingId: string,
  annotationId: string,
  options?: deleteConversationRecordingAnnotationOptions
): Promise<void>;

export interface deleteOrphanrecordingOptions {
  signal?: AbortSignal;
}
export declare function deleteOrphanrecording(
  client: GenesysPKCEClient,
  orphanId: string,
  options?: deleteOrphanrecordingOptions
): Promise<OrphanRecording>;

export interface deleteRecordingCrossplatformMediaretentionpoliciesOptions {
  signal?: AbortSignal;
}
export declare function deleteRecordingCrossplatformMediaretentionpolicies(
  client: GenesysPKCEClient,
  ids: string,
  options?: deleteRecordingCrossplatformMediaretentionpoliciesOptions
): Promise<void>;

export interface deleteRecordingCrossplatformMediaretentionpolicyOptions {
  signal?: AbortSignal;
}
export declare function deleteRecordingCrossplatformMediaretentionpolicy(
  client: GenesysPKCEClient,
  policyId: string,
  options?: deleteRecordingCrossplatformMediaretentionpolicyOptions
): Promise<void>;

export interface deleteRecordingJobOptions {
  signal?: AbortSignal;
}
export declare function deleteRecordingJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteRecordingJobOptions
): Promise<void>;

export interface deleteRecordingMediaretentionpoliciesOptions {
  signal?: AbortSignal;
}
export declare function deleteRecordingMediaretentionpolicies(
  client: GenesysPKCEClient,
  ids: string,
  options?: deleteRecordingMediaretentionpoliciesOptions
): Promise<void>;

export interface deleteRecordingMediaretentionpolicyOptions {
  signal?: AbortSignal;
}
export declare function deleteRecordingMediaretentionpolicy(
  client: GenesysPKCEClient,
  policyId: string,
  options?: deleteRecordingMediaretentionpolicyOptions
): Promise<void>;

export interface getConversationRecordingOptions {
  formatId?: string;
  emailFormatId?: string;
  chatFormatId?: string;
  messageFormatId?: string;
  download?: boolean;
  fileName?: string;
  locale?: string;
  mediaFormats?: string[];
  signal?: AbortSignal;
}
export declare function getConversationRecording(
  client: GenesysPKCEClient,
  conversationId: string,
  recordingId: string,
  options?: getConversationRecordingOptions
): Promise<Recording>;

export interface getConversationRecordingAnnotationOptions {
  signal?: AbortSignal;
}
export declare function getConversationRecordingAnnotation(
  client: GenesysPKCEClient,
  conversationId: string,
  recordingId: string,
  annotationId: string,
  options?: getConversationRecordingAnnotationOptions
): Promise<Annotation>;

export interface getConversationRecordingAnnotationsOptions {
  signal?: AbortSignal;
}
export declare function getConversationRecordingAnnotations(
  client: GenesysPKCEClient,
  conversationId: string,
  recordingId: string,
  options?: getConversationRecordingAnnotationsOptions
): Promise<Annotation[]>;

export interface getConversationRecordingmetadataOptions {
  signal?: AbortSignal;
}
export declare function getConversationRecordingmetadata(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getConversationRecordingmetadataOptions
): Promise<RecordingMetadata[]>;

export interface getConversationRecordingmetadataRecordingIdOptions {
  signal?: AbortSignal;
}
export declare function getConversationRecordingmetadataRecordingId(
  client: GenesysPKCEClient,
  conversationId: string,
  recordingId: string,
  options?: getConversationRecordingmetadataRecordingIdOptions
): Promise<RecordingMetadata>;

export interface getConversationRecordingsOptions {
  maxWaitMs?: number;
  formatId?: string;
  mediaFormats?: string[];
  locale?: string;
  includePauseAnnotationsForScreenRecordings?: boolean;
  signal?: AbortSignal;
}
export declare function getConversationRecordings(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getConversationRecordingsOptions
): Promise<Recording[]>;

export interface getOrphanrecordingOptions {
  signal?: AbortSignal;
}
export declare function getOrphanrecording(
  client: GenesysPKCEClient,
  orphanId: string,
  options?: getOrphanrecordingOptions
): Promise<OrphanRecording>;

export interface getOrphanrecordingMediaOptions {
  formatId?: string;
  emailFormatId?: string;
  chatFormatId?: string;
  messageFormatId?: string;
  download?: boolean;
  fileName?: string;
  locale?: string;
  mediaFormats?: string[];
  signal?: AbortSignal;
}
export declare function getOrphanrecordingMedia(
  client: GenesysPKCEClient,
  orphanId: string,
  options?: getOrphanrecordingMediaOptions
): Promise<Recording>;

export interface getOrphanrecordingsOptions {
  pageSize?: number;
  pageNumber?: number;
  sortBy?: string;
  expand?: string[];
  nextPage?: string;
  previousPage?: string;
  hasConversation?: boolean;
  media?: string;
  signal?: AbortSignal;
}
export declare function getOrphanrecordings(
  client: GenesysPKCEClient,
  options?: getOrphanrecordingsOptions
): Promise<OrphanRecordingListing>;

export declare function getOrphanrecordingsAllPages(
  client: GenesysPKCEClient,
  options?: getOrphanrecordingsOptions
): Promise<OrphanRecording[]>;

export interface getRecordingBatchrequestOptions {
  signal?: AbortSignal;
}
export declare function getRecordingBatchrequest(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getRecordingBatchrequestOptions
): Promise<BatchDownloadJobStatusResult>;

export interface getRecordingCrossplatformMediaretentionpoliciesOptions {
  pageSize?: number;
  pageNumber?: number;
  sortBy?: string;
  expand?: string[];
  nextPage?: string;
  previousPage?: string;
  name?: string;
  enabled?: boolean;
  summary?: boolean;
  hasErrors?: boolean;
  deleteDaysThreshold?: number;
  signal?: AbortSignal;
}
export declare function getRecordingCrossplatformMediaretentionpolicies(
  client: GenesysPKCEClient,
  options?: getRecordingCrossplatformMediaretentionpoliciesOptions
): Promise<PolicyEntityListing>;

export declare function getRecordingCrossplatformMediaretentionpoliciesAllPages(
  client: GenesysPKCEClient,
  options?: getRecordingCrossplatformMediaretentionpoliciesOptions
): Promise<Policy[]>;

export interface getRecordingCrossplatformMediaretentionpolicyOptions {
  signal?: AbortSignal;
}
export declare function getRecordingCrossplatformMediaretentionpolicy(
  client: GenesysPKCEClient,
  policyId: string,
  options?: getRecordingCrossplatformMediaretentionpolicyOptions
): Promise<CrossPlatformPolicy>;

export interface getRecordingJobOptions {
  signal?: AbortSignal;
}
export declare function getRecordingJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getRecordingJobOptions
): Promise<RecordingJob>;

export interface getRecordingJobFailedrecordingsOptions {
  pageSize?: number;
  pageNumber?: number;
  includeTotal?: boolean;
  cursor?: string;
  signal?: AbortSignal;
}
export declare function getRecordingJobFailedrecordings(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getRecordingJobFailedrecordingsOptions
): Promise<FailedRecordingEntityListing>;

export declare function getRecordingJobFailedrecordingsAllPages(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getRecordingJobFailedrecordingsOptions
): Promise<RecordingJobFailedRecording[]>;

export interface getRecordingJobsOptions {
  pageSize?: number;
  pageNumber?: number;
  sortBy?: string;
  state?: string;
  showOnlyMyJobs?: boolean;
  jobType?: string;
  includeTotal?: boolean;
  cursor?: string;
  signal?: AbortSignal;
}
export declare function getRecordingJobs(
  client: GenesysPKCEClient,
  options?: getRecordingJobsOptions
): Promise<RecordingJobEntityListing>;

export declare function getRecordingJobsAllPages(
  client: GenesysPKCEClient,
  options?: getRecordingJobsOptions
): Promise<RecordingJob[]>;

export interface getRecordingKeyconfigurationOptions {
  signal?: AbortSignal;
}
export declare function getRecordingKeyconfiguration(
  client: GenesysPKCEClient,
  keyConfigurationId: string,
  options?: getRecordingKeyconfigurationOptions
): Promise<RecordingEncryptionConfiguration>;

export interface getRecordingKeyconfigurationsOptions {
  signal?: AbortSignal;
}
export declare function getRecordingKeyconfigurations(
  client: GenesysPKCEClient,
  options?: getRecordingKeyconfigurationsOptions
): Promise<RecordingEncryptionConfigurationListing>;

export interface getRecordingMediaretentionpoliciesOptions {
  pageSize?: number;
  pageNumber?: number;
  sortBy?: string;
  expand?: string[];
  nextPage?: string;
  previousPage?: string;
  name?: string;
  enabled?: boolean;
  summary?: boolean;
  hasErrors?: boolean;
  deleteDaysThreshold?: number;
  signal?: AbortSignal;
}
export declare function getRecordingMediaretentionpolicies(
  client: GenesysPKCEClient,
  options?: getRecordingMediaretentionpoliciesOptions
): Promise<PolicyEntityListing>;

export declare function getRecordingMediaretentionpoliciesAllPages(
  client: GenesysPKCEClient,
  options?: getRecordingMediaretentionpoliciesOptions
): Promise<Policy[]>;

export interface getRecordingMediaretentionpolicyOptions {
  signal?: AbortSignal;
}
export declare function getRecordingMediaretentionpolicy(
  client: GenesysPKCEClient,
  policyId: string,
  options?: getRecordingMediaretentionpolicyOptions
): Promise<Policy>;

export interface getRecordingRecordingkeysOptions {
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function getRecordingRecordingkeys(
  client: GenesysPKCEClient,
  options?: getRecordingRecordingkeysOptions
): Promise<EncryptionKeyEntityListing>;

export declare function getRecordingRecordingkeysAllPages(
  client: GenesysPKCEClient,
  options?: getRecordingRecordingkeysOptions
): Promise<EncryptionKey[]>;

export interface getRecordingRecordingkeysRotationscheduleOptions {
  signal?: AbortSignal;
}
export declare function getRecordingRecordingkeysRotationschedule(
  client: GenesysPKCEClient,
  options?: getRecordingRecordingkeysRotationscheduleOptions
): Promise<KeyRotationSchedule>;

export interface getRecordingSettingsOptions {
  createDefault?: boolean;
  signal?: AbortSignal;
}
export declare function getRecordingSettings(
  client: GenesysPKCEClient,
  options?: getRecordingSettingsOptions
): Promise<RecordingSettings>;

export interface getRecordingSnippetsSettingsOptions {
  signal?: AbortSignal;
}
export declare function getRecordingSnippetsSettings(
  client: GenesysPKCEClient,
  options?: getRecordingSnippetsSettingsOptions
): Promise<SnippetRecordingSettings>;

export interface getRecordingUploadsReportOptions {
  signal?: AbortSignal;
}
export declare function getRecordingUploadsReport(
  client: GenesysPKCEClient,
  reportId: string,
  options?: getRecordingUploadsReportOptions
): Promise<RecordingUploadReport>;

export interface getRecordingsRetentionQueryOptions {
  cursor?: string;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getRecordingsRetentionQuery(
  client: GenesysPKCEClient,
  retentionThresholdDays: number,
  options?: getRecordingsRetentionQueryOptions
): Promise<RecordingRetentionCursorEntityListing>;

export interface getRecordingsScreensessionsDetailsOptions {
  signal?: AbortSignal;
}
export declare function getRecordingsScreensessionsDetails(
  client: GenesysPKCEClient,
  options?: getRecordingsScreensessionsDetailsOptions
): Promise<ScreenRecordingActiveSessions>;

export interface patchRecordingCrossplatformMediaretentionpolicyOptions {
  signal?: AbortSignal;
}
export declare function patchRecordingCrossplatformMediaretentionpolicy(
  client: GenesysPKCEClient,
  policyId: string,
  body: CrossPlatformPolicyUpdate,
  options?: patchRecordingCrossplatformMediaretentionpolicyOptions
): Promise<CrossPlatformPolicy>;

export interface patchRecordingMediaretentionpolicyOptions {
  signal?: AbortSignal;
}
export declare function patchRecordingMediaretentionpolicy(
  client: GenesysPKCEClient,
  policyId: string,
  body: PolicyUpdate,
  options?: patchRecordingMediaretentionpolicyOptions
): Promise<Policy>;

export interface postConversationRecordingAnnotationsOptions {
  signal?: AbortSignal;
}
export declare function postConversationRecordingAnnotations(
  client: GenesysPKCEClient,
  conversationId: string,
  recordingId: string,
  body: Annotation,
  options?: postConversationRecordingAnnotationsOptions
): Promise<Annotation>;

export interface postRecordingBatchrequestsOptions {
  signal?: AbortSignal;
}
export declare function postRecordingBatchrequests(
  client: GenesysPKCEClient,
  body: BatchDownloadJobSubmission,
  options?: postRecordingBatchrequestsOptions
): Promise<BatchDownloadJobSubmissionResult>;

export interface postRecordingCrossplatformMediaretentionpoliciesOptions {
  signal?: AbortSignal;
}
export declare function postRecordingCrossplatformMediaretentionpolicies(
  client: GenesysPKCEClient,
  body: CrossPlatformPolicyCreate,
  options?: postRecordingCrossplatformMediaretentionpoliciesOptions
): Promise<CrossPlatformPolicy>;

export interface postRecordingJobsOptions {
  signal?: AbortSignal;
}
export declare function postRecordingJobs(
  client: GenesysPKCEClient,
  body: RecordingJobsQuery,
  options?: postRecordingJobsOptions
): Promise<RecordingJob>;

export interface postRecordingKeyconfigurationsOptions {
  signal?: AbortSignal;
}
export declare function postRecordingKeyconfigurations(
  client: GenesysPKCEClient,
  body: RecordingEncryptionConfiguration,
  options?: postRecordingKeyconfigurationsOptions
): Promise<RecordingEncryptionConfiguration>;

export interface postRecordingKeyconfigurationsValidateOptions {
  signal?: AbortSignal;
}
export declare function postRecordingKeyconfigurationsValidate(
  client: GenesysPKCEClient,
  body: RecordingEncryptionConfiguration,
  options?: postRecordingKeyconfigurationsValidateOptions
): Promise<RecordingEncryptionConfiguration>;

export interface postRecordingLocalkeysOptions {
  signal?: AbortSignal;
}
export declare function postRecordingLocalkeys(
  client: GenesysPKCEClient,
  body: LocalEncryptionKeyRequest,
  options?: postRecordingLocalkeysOptions
): Promise<EncryptionKey>;

export interface postRecordingMediaretentionpoliciesOptions {
  signal?: AbortSignal;
}
export declare function postRecordingMediaretentionpolicies(
  client: GenesysPKCEClient,
  body: PolicyCreate,
  options?: postRecordingMediaretentionpoliciesOptions
): Promise<Policy>;

export interface postRecordingRecordingkeysOptions {
  signal?: AbortSignal;
}
export declare function postRecordingRecordingkeys(
  client: GenesysPKCEClient,
  options?: postRecordingRecordingkeysOptions
): Promise<EncryptionKey>;

export interface postRecordingUploadsReportsOptions {
  signal?: AbortSignal;
}
export declare function postRecordingUploadsReports(
  client: GenesysPKCEClient,
  body: RecordingUploadReportRequest,
  options?: postRecordingUploadsReportsOptions
): Promise<RecordingUploadReport>;

export interface postRecordingsDeletionprotectionOptions {
  signal?: AbortSignal;
}
export declare function postRecordingsDeletionprotection(
  client: GenesysPKCEClient,
  body: ConversationDeletionProtectionQuery,
  options?: postRecordingsDeletionprotectionOptions
): Promise<AddressableEntityRef[]>;

export interface postRecordingsScreensessionsAcknowledgeOptions {
  signal?: AbortSignal;
}
export declare function postRecordingsScreensessionsAcknowledge(
  client: GenesysPKCEClient,
  body: AcknowledgeScreenRecordingRequest,
  options?: postRecordingsScreensessionsAcknowledgeOptions
): Promise<void>;

export interface postRecordingsScreensessionsMetadataOptions {
  signal?: AbortSignal;
}
export declare function postRecordingsScreensessionsMetadata(
  client: GenesysPKCEClient,
  body: ScreenRecordingMetaDataRequest,
  options?: postRecordingsScreensessionsMetadataOptions
): Promise<void>;

export interface putConversationRecordingOptions {
  clearExport?: boolean;
  signal?: AbortSignal;
}
export declare function putConversationRecording(
  client: GenesysPKCEClient,
  conversationId: string,
  recordingId: string,
  body: Recording,
  options?: putConversationRecordingOptions
): Promise<Recording>;

export interface putConversationRecordingAnnotationOptions {
  signal?: AbortSignal;
}
export declare function putConversationRecordingAnnotation(
  client: GenesysPKCEClient,
  conversationId: string,
  recordingId: string,
  annotationId: string,
  body: Annotation,
  options?: putConversationRecordingAnnotationOptions
): Promise<Annotation>;

export interface putOrphanrecordingOptions {
  signal?: AbortSignal;
}
export declare function putOrphanrecording(
  client: GenesysPKCEClient,
  orphanId: string,
  body: OrphanUpdateRequest,
  options?: putOrphanrecordingOptions
): Promise<Recording>;

export interface putRecordingCrossplatformMediaretentionpolicyOptions {
  signal?: AbortSignal;
}
export declare function putRecordingCrossplatformMediaretentionpolicy(
  client: GenesysPKCEClient,
  policyId: string,
  body: CrossPlatformPolicy,
  options?: putRecordingCrossplatformMediaretentionpolicyOptions
): Promise<CrossPlatformPolicy>;

export interface putRecordingJobOptions {
  signal?: AbortSignal;
}
export declare function putRecordingJob(
  client: GenesysPKCEClient,
  jobId: string,
  body: ExecuteRecordingJobsQuery,
  options?: putRecordingJobOptions
): Promise<RecordingJob>;

export interface putRecordingKeyconfigurationOptions {
  signal?: AbortSignal;
}
export declare function putRecordingKeyconfiguration(
  client: GenesysPKCEClient,
  keyConfigurationId: string,
  body: RecordingEncryptionConfiguration,
  options?: putRecordingKeyconfigurationOptions
): Promise<RecordingEncryptionConfiguration>;

export interface putRecordingMediaretentionpolicyOptions {
  signal?: AbortSignal;
}
export declare function putRecordingMediaretentionpolicy(
  client: GenesysPKCEClient,
  policyId: string,
  body: Policy,
  options?: putRecordingMediaretentionpolicyOptions
): Promise<Policy>;

export interface putRecordingRecordingkeysRotationscheduleOptions {
  signal?: AbortSignal;
}
export declare function putRecordingRecordingkeysRotationschedule(
  client: GenesysPKCEClient,
  body: KeyRotationSchedule,
  options?: putRecordingRecordingkeysRotationscheduleOptions
): Promise<KeyRotationSchedule>;

export interface putRecordingSettingsOptions {
  signal?: AbortSignal;
}
export declare function putRecordingSettings(
  client: GenesysPKCEClient,
  body: RecordingSettings,
  options?: putRecordingSettingsOptions
): Promise<RecordingSettings>;

export interface putRecordingSnippetsSettingsOptions {
  signal?: AbortSignal;
}
export declare function putRecordingSnippetsSettings(
  client: GenesysPKCEClient,
  body: SnippetRecordingSettings,
  options?: putRecordingSnippetsSettingsOptions
): Promise<SnippetRecordingSettings>;

export interface putRecordingsDeletionprotectionOptions {
  protect?: boolean;
  signal?: AbortSignal;
}
export declare function putRecordingsDeletionprotection(
  client: GenesysPKCEClient,
  body: ConversationDeletionProtectionQuery,
  options?: putRecordingsDeletionprotectionOptions
): Promise<ManageDeleteProtectionResult>;

