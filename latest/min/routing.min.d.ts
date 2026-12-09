import type { GenesysPKCEClient } from './client.min.js';

export interface Actions {
  skillsToRemove?: SkillsToRemove[];
}

export interface AcwSettings {
  timeoutMs?: number;
  wrapupPrompt?: "MANDATORY" | "OPTIONAL" | "MANDATORY_TIMEOUT" | "MANDATORY_FORCED_TIMEOUT" | "AGENT_REQUESTED";
}

export interface AdditionalLanguagesIntent {
  id?: string;
  utterances?: NluUtterance[];
}

export interface AdditionalLanguagesSynonyms {
  synonyms?: string[];
}

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface AgentDirectRoutingBackupSettings {
  agentWaitSeconds?: number;
  backedUpUsers?: string[];
  queueId?: string;
  userId?: string;
  waitForAgent?: boolean;
}

export interface AgentMaxUtilizationResponse {
  labelUtilizations?: Record<string, LabelUtilizationResponse>;
  level?: "Agent" | "Organization";
  maxInboundCalls?: number;
  utilization?: Record<string, MediaUtilization>;
}

export interface AgentOwnedRouting {
  enableAgentOwnedCallbacks?: boolean;
  maxOwnedCallbackDelayHours?: number;
  maxOwnedCallbackHours?: number;
}

export interface AnswerGenerationConfig {
  enabled: boolean;
}

export interface AssessmentJobListing {
  entities?: BenefitAssessmentJob[];
  selfUri?: string;
  total?: number;
}

export interface AssessmentListing {
  entities?: BenefitAssessment[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface Assistant {
  copilot?: Copilot;
  createdBy?: UserReference;
  dateCreated?: string;
  dateModified?: string;
  googleDialogflowConfig?: GoogleDialogflowConfig;
  id?: string;
  knowledgeSuggestionConfig?: KnowledgeSuggestionConfig;
  modifiedBy?: UserReference;
  name: string;
  selfUri?: string;
  state?: "Active" | "Inactive";
  transcriptionConfig: TranscriptionConfig;
  variationParent?: AddressableEntityRef;
}

export interface AssistantQueue {
  assistant?: Assistant;
  dateCreated?: string;
  dateModified?: string;
  id: string;
  mediaTypes: string[];
  selfUri?: string;
}

export interface AuthorizedDomains {
  outbound?: string[];
}

export interface AutoSearchConfig {
  type?: "ArticlesOnly" | "ArticlesWithAnswerHighlights" | "AnswerGeneration";
}

export interface AvailableMediaType {
  availableSubTypes?: string[];
  mediaType?: string;
}

export interface AvailableMediaTypeEntityListing {
  entities?: AvailableMediaType[];
}

export interface BenefitAssessment {
  dateCreated?: string;
  dateModified?: string;
  id?: string;
  jobId?: string;
  kpiAssessments?: KeyPerformanceIndicatorAssessment[];
  queues?: AddressableEntityRef[];
  selfUri?: string;
  state?: "Created" | "Finished" | "Failed";
}

export interface BenefitAssessmentJob {
  dateCreated?: string;
  dateModified?: string;
  id?: string;
  selfUri?: string;
  state?: "Created" | "Finished";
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

export interface Check {
  result?: "Passed" | "Failed" | "Unknown" | "Skipped" | "Error";
  type?: "HandleTimeValue" | "TransferRateValue" | "SalesConversionRateValue" | "SalesAmountValue" | "RetentionRateValue" | "ChurnRateValue" | "NextContactAvoidanceRateValue" | "InteractionVolume" | "UserVariance" | "DataCoverage" | "ModelQuality";
}

export interface ComparisonPeriod {
  dateEnded?: string;
  dateStarted?: string;
  id?: string;
  kpi?: string;
  kpiResults?: KpiResult[];
  percentageBenefit?: number;
  selfUri?: string;
}

export interface ComparisonPeriodListing {
  entities?: ComparisonPeriod[];
  selfUri?: string;
  total?: number;
}

export interface Compliance {
  helpSettings: HelpSettings[];
  optInSettings: OptInSettings[];
  stopSettings: StopSettings[];
}

export interface ComplianceResponse {
  message: string;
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

export interface ContactCenterSettings {
  removeSkillsFromBlindTransfer?: boolean;
}

export interface ConversationProfile {
  languageCode: "en" | "en-AU" | "en-CA" | "en-GB" | "en-IN" | "en-US";
  name: string;
}

export interface Copilot {
  answerGenerationConfig?: AnswerGenerationConfig;
  autoSearchConfig?: AutoSearchConfig;
  defaultLanguage: string;
  emailSummaryGenerationConfig?: EmailSummaryGenerationConfig;
  enabled?: boolean;
  knowledgeAnswerConfig?: KnowledgeAnswerConfig;
  liveOnQueue: boolean;
  manualSearchConfig?: ManualSearchConfig;
  nluConfig?: NluConfig;
  nluEngineType?: "NluV3";
  ruleEngineConfig?: RuleEngineConfig;
  selfUri?: string;
  summaryGenerationConfig?: SummaryGenerationConfig;
  wrapupCodePredictionConfig?: WrapupCodePredictionConfig;
}

export interface CopilotAction {
  actionType: "KnowledgeArticle" | "CannedResponse" | "Script" | "Checklist" | "ThirdPartyAction";
  attributes?: Record<string, string>;
}

export interface CopilotCondition {
  conditionType: "Intent" | "ConversationStart" | "ConversationTransfer" | "ConsultJoin" | "ConversationEnd" | "Sentiment";
  conditionValues: string[];
}

export interface CopilotFallbackAction {
  actionType: "KnowledgeArticle" | "CannedResponse" | "Script" | "KnowledgeSearch" | "ThirdPartyAction";
  attributes?: Record<string, string>;
}

export interface CopilotNluDomain {
  id: string;
  selfUri?: string;
  useLatestVersion: boolean;
  version?: CopilotNluDomainVersion;
}

export interface CopilotNluDomainVersion {
  id: string;
  selfUri?: string;
}

export interface CopilotRule {
  actions: CopilotAction[];
  conditions: CopilotCondition[];
}

export interface CreateBenefitAssessmentJobRequest {
  divisionIds?: string[];
}

export interface CreateBenefitAssessmentRequest {
  queueIds: string[];
}

export interface CreateKpiRequest {
  description?: string;
  kpiType: "SalesConversion" | "Churn" | "Retention" | "SalesValue";
  name: string;
  source: "WrapUpCode" | "Outcome" | "None";
  wrapUpCodeConfig?: WrapUpCodeConfig;
}

export interface CreatePredictorRequest {
  kpi: string;
  queueIds: string[];
  routingTimeoutSeconds?: number;
  schedule?: PredictorSchedule;
  workloadBalancingConfig?: PredictorWorkloadBalancing;
}

export interface CreateQueueRequest {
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
  division?: WritableDivision;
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
  name: string;
  onHoldPrompt?: DomainEntityRef;
  outboundEmailAddress?: QueueEmailAddress;
  outboundMessagingAddresses?: QueueMessagingAddresses;
  peerId?: string;
  queueFlow?: DomainEntityRef;
  routingRules?: RoutingRule[];
  scoringMethod?: "TimestampAndPriority" | "PriorityOnly";
  selfUri?: string;
  skillEvaluationMethod?: "NONE" | "BEST" | "ALL";
  sourceQueueId?: string;
  suppressInQueueCallRecording?: boolean;
  userMemberCount?: number;
  whisperPrompt?: DomainEntityRef;
}

export interface CreateRoutingSkill {
  divisionId?: string;
  name: string;
}

export interface CreateUtilizationLabelRequest {
  name: string;
  utilization?: LabelUtilizationRequest;
}

export interface CustomSmtpServerRequest {
  id?: string;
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

export interface DmarcResult {
  dateChecked: string;
  detectedPolicy?: "unknown" | "none" | "quarantine" | "reject";
  records: Record[];
  status: "NotPresent" | "Invalid" | "Valid";
}

export interface DnsRecordEntry {
  host?: string;
  recordContents?: string;
  verificationStatus?: "Pending" | "Verified" | "Failed" | "Unknown";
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

export interface Domains {
  allowExistingEmailParticipants?: boolean;
  allowOutboundToAnyDomainAcd?: boolean;
  authorizedDomains?: AuthorizedDomains;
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

export interface EmailErrorInfo {
  code?: string;
  message?: string;
}

export interface EmailMediaSettings {
  alertingTimeoutSeconds?: number;
  allOutboundEmailAddresses?: QueueEmailAddress[];
  autoAnswerAlertToneSeconds?: number;
  enableAutoAnswer?: boolean;
  manualAnswerAlertToneSeconds?: number;
  serviceLevel?: ServiceLevel;
}

export interface EmailOutboundDomainResult {
  dmarcVerificationResult?: DmarcResult;
  dnsCnameBounceRecord?: DnsRecordEntry;
  dnsTxtSendingRecord?: DnsRecordEntry;
  domainName?: string;
  emailSetting?: EmailSetting;
  senderStatus?: "RequestReceived" | "ProvisionRequestSentVendor" | "Provisioned" | "Error" | "Deprovisioned";
  senderType?: "Unknown" | "EmailDomain" | "MockEmailDomain" | "EmailSmtpDomain";
}

export interface EmailSetting {
  domains?: Domains;
  id: string;
  name: string;
  selfUri?: string;
}

export interface EmailSettingEntityListing {
  entities?: EmailSetting[];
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

export interface EmailSettingReference {
  id: string;
  name?: string;
  selfUri?: string;
}

export interface EmailSetup {
  rootDomain?: string;
}

export interface EmailSummaryGenerationConfig {
  enabled: boolean;
  summarySetting?: EmailSummarySettingsEntity;
}

export interface EmailSummarySettingsEntity {
  id?: string;
  selfUri?: string;
}

export interface EmployerInfo {
  dateHire?: string;
  employeeId?: string;
  employeeType?: string;
  officialName?: string;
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

export interface EstimatedWaitTimePredictions {
  results: PredictionResults[];
}

export interface ExpansionCriterium {
  threshold?: number;
  type?: "TIMEOUT_SECONDS";
}

export interface Fallback {
  actions?: CopilotFallbackAction[];
  enabled?: boolean;
}

export interface Flow {
  active?: boolean;
  checkedInVersion?: FlowVersion;
  compatibleFlowTypes?: string[];
  currentOperation?: Operation;
  debugVersion?: FlowVersion;
  deleted?: boolean;
  description?: string;
  division?: WritableDivision;
  id?: string;
  inputSchema?: Record<string, unknown>;
  lockedClient?: DomainEntityRef;
  lockedUser?: User;
  name: string;
  nluInfo?: NluInfo;
  outputSchema?: Record<string, unknown>;
  publishedBy?: User;
  publishedVersion?: FlowVersion;
  savedVersion?: FlowVersion;
  selfUri?: string;
  supportedLanguages?: SupportedLanguage[];
  system?: boolean;
  type?: string;
  virtualAgentEnabled?: boolean;
  worktypeId?: string;
}

export interface FlowVersion {
  commitVersion?: string;
  compatibleFlowTypes?: string[];
  configurationUri?: string;
  configurationVersion?: string;
  createdBy?: User;
  createdByClient?: DomainEntityRef;
  dateCheckedIn?: number;
  dateCreated?: number;
  datePublished?: string;
  datePublishedEnd?: string;
  dateSaved?: number;
  debug?: boolean;
  generationId?: string;
  id?: string;
  inputSchema?: JsonSchemaDocument;
  name?: string;
  nluInfo?: NluInfo;
  outputSchema?: JsonSchemaDocument;
  publishResultUri?: string;
  secure?: boolean;
  selfUri?: string;
  supportedLanguages?: SupportedLanguage[];
  type?: "PUBLISH" | "CHECKIN" | "SAVE";
  virtualAgentEnabled?: boolean;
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

export interface GoogleDialogflowConfig {
  conversationProfiles: ConversationProfile[];
  integrationId?: string;
}

export interface GraphApiSettings {
  errorInfo?: EmailErrorInfo;
  integration?: DomainEntityRef;
  status?: "Active" | "Error" | "Inactive" | "IntegrationDeleted" | "Unknown";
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

export interface HelpSettings {
  keyword: string[];
  response: ComplianceResponse;
}

export interface IdentityResolutionQueueConfig {
  callOnBehalfOfQueue?: OutboundQueueIdentityResolutionConfig;
}

export interface Image {
  imageUri?: string;
  resolution?: string;
}

export interface ImapSettings {
  errorInfo?: EmailErrorInfo;
  integration?: DomainEntityRef;
  status?: "Active" | "AwaitingFolders" | "Error" | "Inactive" | "IntegrationDeleted" | "Unknown";
}

export interface InactivityTimeoutSettings {
  actionType?: "DISCONNECT" | "SEND_TO_ARCHITECT_FLOW";
  flowId?: DomainEntityRef;
  timeoutSeconds?: number;
}

export interface InboundDomain {
  customSMTPServer?: DomainEntityRef;
  dmarcVerificationResult?: DmarcResult;
  emailSetting?: EmailSetting;
  graphApiSettings?: GraphApiSettings;
  id?: string;
  imapSettings?: ImapSettings;
  mailFromSettings?: MailFromResult;
  mxRecordStatus?: "VALID" | "INVALID" | "NOT_AVAILABLE";
  name?: string;
  selfUri?: string;
  subDomain?: boolean;
}

export interface InboundDomainCreateRequest {
  customSMTPServer?: DomainEntityRef;
  emailSetting?: EmailSettingReference;
  graphApiSettings?: GraphApiSettings;
  id: string;
  imapSettings?: ImapSettings;
  mailFromSettings?: MailFromResult;
  subDomain?: boolean;
}

export interface InboundDomainEntityListing {
  entities?: InboundDomain[];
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

export interface InboundDomainPatchRequest {
  customSMTPServer?: DomainEntityRef;
  emailSetting?: EmailSettingReference;
  graphApiSettings?: GraphApiSettings;
  imapSettings?: ImapSettings;
  mailFromSettings?: MailFromResult;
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

export interface InboundRouteEntityListing {
  entities?: InboundRoute[];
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

export interface Intent {
  description?: string;
  name?: string;
}

export interface IntentDefinition {
  additionalLanguages?: Record<string, AdditionalLanguagesIntent>;
  description?: string;
  entityNameReferences?: string[];
  entityTypeBindings?: NamedEntityTypeBinding[];
  id?: string;
  name: string;
  utterances: NluUtterance[];
}

export interface IntentReference {
  id?: string;
  name: string;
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

export interface KeyPerformanceIndicator {
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  id?: string;
  kpiGroup?: "Standard" | "Custom";
  kpiType?: "SalesConversion" | "Churn" | "Retention" | "SalesValue" | "HandleTime" | "NextContactAvoidance";
  name?: string;
  optimizationType?: "Maximization" | "Minimization";
  outcomeConfig?: OutcomeConfig;
  problemType?: "Classification" | "Regression";
  queues?: string[];
  selfUri?: string;
  source?: "WrapUpCode" | "Outcome" | "None";
  status?: "Enabled" | "Disabled";
  wrapUpCodeConfig?: WrapUpCodeConfig;
}

export interface KeyPerformanceIndicatorAssessment {
  assessmentResult?: "Unknown" | "NotSupported" | "High" | "Low" | "Error";
  checks?: Check[];
  kpi?: string;
}

export interface KeyPerformanceIndicatorEntityListing {
  entities?: KeyPerformanceIndicator[];
}

export interface KeyPerformanceIndicatorType {
  id?: "SalesConversion" | "Churn" | "Retention" | "SalesValue" | "HandleTime" | "NextContactAvoidance";
  sources?: string[];
}

export interface KnowledgeAnswerConfig {
  enabled: boolean;
}

export interface KnowledgeBaseReference {
  contentSearchEnabled?: boolean;
  id: string;
  languageCode?: string;
  selfUri?: string;
}

export interface KnowledgeBaseWithDialectReference {
  id: string;
  languageCode: string;
  selfUri?: string;
}

export interface KnowledgeSuggestionConfig {
  knowledgeBase?: KnowledgeBaseReference;
  knowledgeBases?: KnowledgeBaseWithDialectReference[];
  receiveSegmentedArticles?: boolean;
  vendorName: "GoogleDialogflow" | "GenesysKnowledge" | "GenesysKnowledgeV3" | "Unknown";
}

export interface KpiResult {
  interactionCountOff?: number;
  interactionCountOn?: number;
  kpiTotalOff?: number;
  kpiTotalOn?: number;
  mediaType?: "voice" | "email" | "message";
  percentageBenefit?: number;
}

export interface LabelUtilizationRequest {
  interruptingLabelIds?: string[];
  maximumCapacity?: number;
}

export interface LabelUtilizationResponse {
  interruptingLabelIds?: string[];
  labelName?: string;
  maximumCapacity?: number;
}

export interface Language {
  dateModified?: string;
  id?: string;
  name: string;
  selfUri?: string;
  state?: "active" | "inactive" | "deleted";
  version?: string;
}

export interface LanguageEntityListing {
  entities?: Language[];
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

export interface Limit {
  key?: string;
  namespace?: string;
  value?: number;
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

export interface MailFromResult {
  mailFromDomain: string;
  records?: Record[];
  status?: "FAILED" | "PENDING" | "VERIFIED" | "UNKNOWN";
}

export interface ManualSearchConfig {
  answerGeneration?: boolean;
  articlesWithAnswerHighlights?: boolean;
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

export interface MediaType {
  type?: string;
}

export interface MediaTypeAccess {
  inbound?: MediaType[];
  outbound?: MediaType[];
}

export interface MediaTypes {
  allow?: MediaTypeAccess;
}

export interface MediaUtilization {
  includeNonAcd?: boolean;
  interruptableMediaTypes?: string[];
  maximumCapacity?: number;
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

export interface ModelConfig {
  useLatestModel: boolean;
}

export interface NamedEntityAnnotation {
  name: string;
}

export interface NamedEntityDefinition {
  name: string;
  type: string;
}

export interface NamedEntityTypeBinding {
  entityName: string;
  entityType: string;
}

export interface NamedEntityTypeDefinition {
  description?: string;
  mechanism: NamedEntityTypeMechanism;
  name: string;
}

export interface NamedEntityTypeItem {
  additionalLanguages?: Record<string, AdditionalLanguagesSynonyms>;
  synonyms?: string[];
  value: string;
}

export interface NamedEntityTypeMechanism {
  allowSpecialChars?: boolean;
  examples?: NamedEntityTypeMechanismExample[];
  items: NamedEntityTypeItem[];
  maxLength?: number;
  minLength?: number;
  restricted?: boolean;
  subType?: "Alphanumeric" | "NumberSequence" | "FreeForm";
  type: "AI" | "DynamicDateTime" | "DynamicList" | "List" | "Regex" | "Unknown";
}

export interface NamedEntityTypeMechanismExample {
  resolvedValue: string;
  text: string;
}

export interface NluConfig {
  domain: CopilotNluDomain;
  intentConfidenceThreshold: number;
}

export interface NluDomain {
  dateCreated?: string;
  dateModified?: string;
  draftVersion?: NluDomainVersionReference;
  engineVersion?: string;
  id?: string;
  language?: string;
  lastPublishedVersion?: NluDomainVersionReference;
  name: string;
  selfUri?: string;
}

export interface NluDomainVersion {
  dateCreated?: string;
  dateModified?: string;
  datePublished?: string;
  dateTrained?: string;
  description?: string;
  domain?: NluDomain;
  entities?: NamedEntityDefinition[];
  entityTypes?: NamedEntityTypeDefinition[];
  evaluationStatus?: "Unevaluated" | "Evaluating" | "Evaluated" | "Error";
  id?: string;
  intents?: IntentDefinition[];
  language: string;
  languageVersions?: Record<string, string>;
  published?: boolean;
  selfUri?: string;
  trainingStatus?: "Untrained" | "Training" | "Trained" | "Error" | "Unknown";
}

export interface NluDomainVersionReference {
  domain?: NluDomain;
  id?: string;
  intents?: IntentReference[];
  selfUri?: string;
}

export interface NluInfo {
  domain?: AddressableEntityRef;
  engineVersion?: string;
  intents?: Intent[];
  nluData?: NluDomainVersion;
  version?: NluDomainVersion;
}

export interface NluUtterance {
  id?: string;
  segments: NluUtteranceSegment[];
  source?: "Generated" | "User";
}

export interface NluUtteranceSegment {
  entity?: NamedEntityAnnotation;
  text: string;
}

export interface OAuthLastTokenIssued {
  dateIssued?: string;
}

export interface OnDemandSummaryConfig {
  enabled: boolean;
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

export interface OptInSettings {
  keyword: string[];
  response: ComplianceResponse;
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

export interface OutboundDomain {
  cnameVerificationResult?: VerificationResult;
  dkimVerificationResult?: VerificationResult;
  dmarcVerificationResult?: DmarcResult;
  emailSetting?: EmailSetting;
  id: string;
  name?: string;
  selfUri?: string;
  senderType?: "Unknown" | "EmailDomain" | "MockEmailDomain" | "EmailSmtpDomain";
}

export interface OutboundDomainCreateRequest {
  emailSetting?: EmailSettingReference;
  id: string;
  name: string;
  senderType?: "Unknown" | "EmailDomain" | "MockEmailDomain" | "EmailSmtpDomain";
}

export interface OutboundDomainEntityListing {
  entities?: OutboundDomain[];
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

export interface OutboundDomainPatchRequest {
  customSMTPServer?: CustomSmtpServerRequest;
  emailSetting?: EmailSettingReference;
  senderType?: "Unknown" | "EmailDomain" | "MockEmailDomain" | "EmailSmtpDomain";
}

export interface OutboundQueueIdentityResolutionConfig {
  division?: WritableStarrableDivision;
  resolveIdentities: boolean;
  selfUri?: string;
}

export interface OutcomeConfig {
  values?: string[];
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

export interface PatchPredictorRequest {
  routingTimeoutSeconds?: number;
  schedule?: PredictorSchedule;
  workloadBalancingConfig?: PredictorWorkloadBalancing;
}

export interface PredictionResults {
  estimatedWaitTimeSeconds: number;
  formula: "BEST" | "SIMPLE" | "ABANDON" | "PATIENCE_ABANDON" | "AI-ADJUSTED-AHT" | "POSITION-IN-QUEUE";
  intent?: "ALL" | "CALL" | "CALLBACK" | "CHAT" | "EMAIL" | "SOCIALEXPRESSION" | "VIDEOCOMM" | "MESSAGE";
  label?: AddressableEntityRef;
}

export interface Predictor {
  dateCreated?: string;
  dateModified?: string;
  errorCode?: string;
  id?: string;
  kpi: string;
  models?: PredictorModelBrief[];
  queues: AddressableEntityRef[];
  routingTimeoutSeconds?: number;
  schedule?: PredictorSchedule;
  selfUri?: string;
  state?: "Created" | "Error" | "Active";
  workloadBalancingConfig?: PredictorWorkloadBalancing;
}

export interface PredictorListing {
  entities?: Predictor[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface PredictorModel {
  dateCreated?: string;
  dateTrained?: string;
  features?: PredictorModelFeature[];
  id?: string;
  kpi?: string;
  mediaType?: "voice" | "email" | "message";
  queues?: AddressableEntityRef[];
}

export interface PredictorModelBrief {
  dateModified?: string;
  mediaType?: "voice" | "email" | "message";
  retrainingErrors?: PredictorModelRetrainingError[];
  state?: "Trained" | "Error" | "InvalidDataset" | "Inactive";
}

export interface PredictorModelFeature {
  id?: string;
  percentageImportance?: number;
  type?: "User" | "Customer" | "Other";
}

export interface PredictorModelFeatureListing {
  entities?: PredictorModelFeature[];
}

export interface PredictorModelRetrainingError {
  dateOfFirstOccurrence: string;
  errorCode: "NotEnoughData" | "ServiceError" | "UnknownError";
  id?: string;
}

export interface PredictorModels {
  entities?: PredictorModel[];
  predictorModels?: PredictorModel[];
}

export interface PredictorSchedule {
  dateStarted?: string;
  scheduleType: "HourOnHourOff" | "OngoingValueMonitoring";
}

export interface PredictorWorkloadBalancing {
  enabled: boolean;
  maximumOccupancy?: number;
  minimumOccupancy?: number;
}

export interface PresenceDefinition {
  id?: string;
  selfUri?: string;
  systemPresence?: string;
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

export interface QueueEntityListing {
  entities?: Queue[];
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

export interface QueueMediaSettings {
  call?: MediaSettings;
  callback?: CallbackMediaSettings;
  chat?: MediaSettings;
  email?: EmailMediaSettings;
  message?: MessageMediaSettings;
}

export interface QueueMember {
  id?: string;
  joined?: boolean;
  memberBy?: string;
  name?: string;
  ringNumber?: number;
  routingStatus?: RoutingStatus;
  selfUri?: string;
  user?: User;
}

export interface QueueMemberEntityListing {
  entities?: QueueMember[];
  firstUri?: string;
  nextUri?: string;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  selfUri?: string;
}

export interface QueueMemberEntityListingV1 {
  entities?: QueueMember[];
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

export interface QueueMessagingAddresses {
  openMessagingRecipient?: DomainEntityRef;
  smsAddress?: DomainEntityRef;
  whatsAppRecipient?: DomainEntityRef;
}

export interface QueueRequest {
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
  division?: WritableDivision;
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
  name: string;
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

export interface Recipient {
  createdBy?: User;
  dateCreated?: string;
  dateModified?: string;
  flow?: Flow;
  id?: string;
  messengerType?: "sms" | "facebook" | "twitter" | "whatsapp" | "webmessaging" | "instagram" | "open" | "apple" | "linkedin";
  modifiedBy?: User;
  name?: string;
  selfUri?: string;
}

export interface RecipientFlow {
  id?: string;
}

export interface RecipientListing {
  entities?: Recipient[];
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

export interface RecipientRequest {
  flow?: RecipientFlow;
}

export interface Record {
  name: string;
  type: string;
  value: string;
}

export interface RequestScoredAgent {
  id?: string;
  score?: number;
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

export interface RouteIdentityResolutionConfig {
  division?: WritableStarrableDivision;
  resolveIdentities: boolean;
  selfUri?: string;
}

export interface RoutingConversationAttributesRequest {
  labelId?: string;
  languageId?: string;
  priority?: number;
  requestScoredAgents?: RequestScoredAgent[];
  skillExpression?: string;
  skillIds?: string[];
}

export interface RoutingConversationAttributesResponse {
  label?: UtilizationLabel;
  language?: Language;
  priority?: number;
  scoredAgents?: ScoredAgent[];
  skillExpression?: string;
  skillExpressionId?: string;
  skills?: RoutingSkill[];
}

export interface RoutingRule {
  operator?: "MEETS_THRESHOLD" | "ANY";
  threshold?: number;
  waitSeconds?: number;
}

export interface RoutingSettings {
  resetAgentScoreOnPresenceChange?: boolean;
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

export interface RuleConfig {
  enabled: boolean;
  id?: string;
  rule: CopilotRule;
}

export interface RuleEngineConfig {
  fallback?: Fallback;
  rules: RuleConfig[];
}

export interface SMSAvailablePhoneNumberEntityListing {
  entities?: SmsAvailablePhoneNumber[];
}

export interface ScoredAgent {
  agent?: DomainEntityRef;
  score?: number;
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

export interface SkillEntityListing {
  entities?: RoutingSkill[];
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

export interface SkillExpression {
  expression?: string;
  id?: string;
  name?: string;
  queueId?: string;
  selfUri?: string;
}

export interface SkillExpressionData {
  expression: string;
}

export interface SkillExpressionEntityListing {
  entities?: SkillExpression[];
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

export interface SkillExpressionValidationError {
  code?: string;
  message?: string;
  position?: number;
}

export interface SkillExpressionValidationResult {
  errors?: SkillExpressionValidationError[];
  expression?: string;
  hint?: string;
  skills?: SkillReference[];
  valid?: boolean;
}

export interface SkillGroup {
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  division?: WritableDivision;
  id?: string;
  memberCount?: number;
  name: string;
  selfUri?: string;
  skillConditions: SkillGroupCondition[];
  status?: "InProgress" | "Complete";
}

export interface SkillGroupCondition {
  languageSkillConditions: SkillGroupLanguageCondition[];
  operation: "And" | "Not" | "Or";
  routingSkillConditions: SkillGroupRoutingCondition[];
}

export interface SkillGroupDefinition {
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  division?: WritableDivision;
  id?: string;
  memberCount?: number;
  name: string;
  selfUri?: string;
}

export interface SkillGroupEntityListing {
  entities?: SkillGroupDefinition[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface SkillGroupLanguageCondition {
  childConditions?: SkillGroupCondition[];
  comparator: "EqualTo" | "NotEqualTo" | "LessThan" | "GreaterThan" | "GreaterThanOrEqualTo" | "LessThanOrEqualTo";
  languageSkill: string;
  proficiency: number;
}

export interface SkillGroupMemberDivisionList {
  entities?: Division[];
}

export interface SkillGroupMemberDivisions {
  addDivisionIds?: string[];
  removeDivisionIds?: string[];
}

export interface SkillGroupMemberEntityListing {
  entities?: UserReferenceWithName[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface SkillGroupRoutingCondition {
  childConditions?: SkillGroupCondition[];
  comparator: "EqualTo" | "NotEqualTo" | "LessThan" | "GreaterThan" | "GreaterThanOrEqualTo" | "LessThanOrEqualTo";
  proficiency: number;
  routingSkill: string;
}

export interface SkillGroupWithMemberDivisions {
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  division?: WritableDivision;
  id?: string;
  memberCount?: number;
  memberDivisions?: string[];
  name: string;
  selfUri?: string;
  skillConditions: SkillGroupCondition[];
  status?: "InProgress" | "Complete";
}

export interface SkillReference {
  id?: string;
  isLanguageSkill?: boolean;
  name?: string;
}

export interface SkillsToRemove {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface SmsAddress {
  city?: string;
  countryCode?: string;
  id?: string;
  name?: string;
  postalCode?: string;
  region?: string;
  selfUri?: string;
  street?: string;
  validated?: boolean;
}

export interface SmsAddressEntityListing {
  entities?: SmsAddress[];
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

export interface SmsAddressProvision {
  autoCorrectAddress?: boolean;
  city: string;
  countryCode: string;
  id?: string;
  name: string;
  postalCode: string;
  region: string;
  selfUri?: string;
  street: string;
}

export interface SmsAvailablePhoneNumber {
  addressRequirement?: "none" | "any" | "local" | "foreign";
  capabilities?: string[];
  city?: string;
  countryCode?: string;
  id?: string;
  name?: string;
  phoneNumber?: string;
  phoneNumberType?: "local" | "mobile" | "tollfree" | "shortcode" | "alphanumeric";
  region?: string;
  selfUri?: string;
}

export interface SmsIdentityResolutionConfig {
  division?: WritableStarrableDivision;
  resolveIdentities: boolean;
  selfUri?: string;
}

export interface SmsPhoneNumber {
  addressId?: SmsAddress;
  autoRenewable?: "Quarterly";
  cancellationDate?: string;
  capabilities?: string[];
  compliance?: Compliance;
  country?: string;
  countryCode?: string;
  createdBy?: User;
  dateCreated?: string;
  dateModified?: string;
  id?: string;
  integration?: DomainEntityRef;
  modifiedBy?: User;
  name?: string;
  phoneNumber: string;
  phoneNumberStatus?: "INVALID" | "ACTIVE" | "PORTING" | "PENDING" | "PENDING_CANCELLATION" | "INITIATED";
  phoneNumberType?: "local" | "mobile" | "tollfree" | "shortcode" | "alphanumeric";
  provisionedThroughPureCloud?: boolean;
  provisioningStatus?: SmsProvisioningStatus;
  purchaseDate?: string;
  renewalDate?: string;
  selfUri?: string;
  shortCodeBillingType?: "Basic" | "Vanity";
  supportedContent?: SupportedContentReference;
  supportsMms?: boolean;
  supportsSms?: boolean;
  supportsVoice?: boolean;
  version: number;
}

export interface SmsPhoneNumberEntityListing {
  entities?: SmsPhoneNumber[];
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

export interface SmsPhoneNumberImport {
  compliance?: Compliance;
  countryCode: string;
  id?: string;
  integrationId: string;
  phoneNumber: string;
  phoneNumberType: "local" | "mobile" | "tollfree" | "shortcode";
  selfUri?: string;
  supportedContent?: SupportedContentReference;
}

export interface SmsPhoneNumberPatchRequest {
  id?: string;
  selfUri?: string;
  supportedContent?: SupportedContentReference;
}

export interface SmsPhoneNumberProvision {
  addressId?: string;
  countryCode: string;
  id?: string;
  name?: string;
  phoneNumber: string;
  phoneNumberType: "local" | "mobile" | "tollfree" | "shortcode";
  selfUri?: string;
  supportedContent?: SupportedContentReference;
}

export interface SmsProvisioningStatus {
  action?: "Unknown" | "Create" | "Update" | "Delete";
  error?: ErrorBody;
  state?: "Running" | "Completed" | "Failed";
  version?: number;
}

export interface StarrableDivision {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface StopSettings {
  keyword: string[];
  response: ComplianceResponse;
}

export interface SummaryGenerationConfig {
  enabled: boolean;
  modelConfig?: ModelConfig;
  onDemandSummaryConfig?: OnDemandSummaryConfig;
  retentionSeconds?: number;
  summarySetting?: SummarySettingEntity;
}

export interface SummarySettingEntity {
  id?: string;
  selfUri?: string;
}

export interface SupportedContentReference {
  id: string;
  mediaTypes?: MediaTypes;
  name?: string;
  selfUri?: string;
}

export interface SupportedLanguage {
  isDefault?: boolean;
  language?: string;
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

export interface TestMessage {
  from: EmailAddress;
  htmlBody?: string;
  id?: string;
  subject?: string;
  textBody: string;
  time?: string;
  to: EmailAddress[];
}

export interface TranscriptionConfig {
  vendorName: "GoogleDialogflow" | "Unknown" | "Genesys";
}

export interface TranscriptionSettings {
  contentSearchEnabled?: boolean;
  lowLatencyTranscriptionEnabled?: boolean;
  pciDssRedactionEnabled?: boolean;
  piiRedactionEnabled?: boolean;
  transcription: "Disabled" | "EnabledGlobally" | "EnabledQueueFlow";
  transcriptionConfidenceThreshold: number;
}

export interface UpdateKpiRequest {
  description?: string;
  name?: string;
  status?: "Enabled" | "Disabled";
}

export interface UpdateSkillDivisionRequest {
  divisionId?: string;
}

export interface UpdateUtilizationLabelRequest {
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

export interface UserQueue {
  acwSettings?: AcwSettings;
  agentOwnedRouting?: AgentOwnedRouting;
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
  joined?: boolean;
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

export interface UserQueueEntityListing {
  entities?: UserQueue[];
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

export interface UserSkillGroupEntityListing {
  entities?: SkillGroup[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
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

export interface UtilizationLabel {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface UtilizationLabelEntityListing {
  entities?: UtilizationLabel[];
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

export interface UtilizationRequest {
  labelUtilizations?: Record<string, LabelUtilizationRequest>;
  maxInboundCalls?: number;
  utilization?: Record<string, MediaUtilization>;
}

export interface UtilizationResponse {
  labelUtilizations?: Record<string, LabelUtilizationResponse>;
  maxInboundCalls?: number;
  utilization?: Record<string, MediaUtilization>;
}

export interface VerificationResult {
  records?: Record[];
  status?: "FAILED" | "PENDING" | "VERIFIED" | "UNKNOWN";
}

export interface WorkPlanBidRanks {
  biddingTieBreaker?: string;
  id?: string;
  selfUri?: string;
  workPlanBiddingPerformance?: number;
}

export interface WrapUpCodeConfig {
  values: string[];
}

export interface WrapUpCodeReference {
  id?: string;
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

export interface WrapupCodeEntityListing {
  entities?: WrapupCode[];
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

export interface WrapupCodePredictionConfig {
  enabled: boolean;
}

export interface WrapupCodeRequest {
  createdBy?: string;
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  division?: WritableStarrableDivision;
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

export interface WritableEntity {
  id?: string;
}

export interface WritableStarrableDivision {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface deleteRoutingAssessmentOptions {
  signal?: AbortSignal;
}
export declare function deleteRoutingAssessment(
  client: GenesysPKCEClient,
  assessmentId: string,
  options?: deleteRoutingAssessmentOptions
): Promise<void>;

export interface deleteRoutingDirectroutingbackupSettingsMeOptions {
  signal?: AbortSignal;
}
export declare function deleteRoutingDirectroutingbackupSettingsMe(
  client: GenesysPKCEClient,
  options?: deleteRoutingDirectroutingbackupSettingsMeOptions
): Promise<void>;

export interface deleteRoutingEmailDomainOptions {
  signal?: AbortSignal;
}
export declare function deleteRoutingEmailDomain(
  client: GenesysPKCEClient,
  domainId: string,
  options?: deleteRoutingEmailDomainOptions
): Promise<void>;

export interface deleteRoutingEmailDomainRouteOptions {
  signal?: AbortSignal;
}
export declare function deleteRoutingEmailDomainRoute(
  client: GenesysPKCEClient,
  domainName: string,
  routeId: string,
  options?: deleteRoutingEmailDomainRouteOptions
): Promise<InboundRoute>;

export interface deleteRoutingEmailOutboundDomainOptions {
  signal?: AbortSignal;
}
export declare function deleteRoutingEmailOutboundDomain(
  client: GenesysPKCEClient,
  domainId: string,
  options?: deleteRoutingEmailOutboundDomainOptions
): Promise<void>;

export interface deleteRoutingEmailSettingEmailSettingIdOptions {
  signal?: AbortSignal;
}
export declare function deleteRoutingEmailSettingEmailSettingId(
  client: GenesysPKCEClient,
  emailSettingId: string,
  options?: deleteRoutingEmailSettingEmailSettingIdOptions
): Promise<void>;

export interface deleteRoutingLanguageOptions {
  signal?: AbortSignal;
}
export declare function deleteRoutingLanguage(
  client: GenesysPKCEClient,
  languageId: string,
  options?: deleteRoutingLanguageOptions
): Promise<void>;

export interface deleteRoutingPredictorOptions {
  signal?: AbortSignal;
}
export declare function deleteRoutingPredictor(
  client: GenesysPKCEClient,
  predictorId: string,
  options?: deleteRoutingPredictorOptions
): Promise<void>;

export interface deleteRoutingPredictorsKeyperformanceindicatorOptions {
  signal?: AbortSignal;
}
export declare function deleteRoutingPredictorsKeyperformanceindicator(
  client: GenesysPKCEClient,
  kpiId: string,
  options?: deleteRoutingPredictorsKeyperformanceindicatorOptions
): Promise<void>;

export interface deleteRoutingQueueOptions {
  forceDelete?: boolean;
  signal?: AbortSignal;
}
export declare function deleteRoutingQueue(
  client: GenesysPKCEClient,
  queueId: string,
  options?: deleteRoutingQueueOptions
): Promise<void>;

export interface deleteRoutingQueueMemberOptions {
  signal?: AbortSignal;
}
export declare function deleteRoutingQueueMember(
  client: GenesysPKCEClient,
  queueId: string,
  memberId: string,
  options?: deleteRoutingQueueMemberOptions
): Promise<void>;

export interface deleteRoutingQueueUserOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function deleteRoutingQueueUser(
  client: GenesysPKCEClient,
  queueId: string,
  memberId: string,
  options?: deleteRoutingQueueUserOptions
): Promise<void>;

export interface deleteRoutingQueueWrapupcodeOptions {
  signal?: AbortSignal;
}
export declare function deleteRoutingQueueWrapupcode(
  client: GenesysPKCEClient,
  queueId: string,
  codeId: string,
  options?: deleteRoutingQueueWrapupcodeOptions
): Promise<void>;

export interface deleteRoutingSettingsOptions {
  signal?: AbortSignal;
}
export declare function deleteRoutingSettings(
  client: GenesysPKCEClient,
  options?: deleteRoutingSettingsOptions
): Promise<void>;

export interface deleteRoutingSkillOptions {
  signal?: AbortSignal;
}
export declare function deleteRoutingSkill(
  client: GenesysPKCEClient,
  skillId: string,
  options?: deleteRoutingSkillOptions
): Promise<void>;

export interface deleteRoutingSkillexpressionOptions {
  signal?: AbortSignal;
}
export declare function deleteRoutingSkillexpression(
  client: GenesysPKCEClient,
  expressionId: string,
  options?: deleteRoutingSkillexpressionOptions
): Promise<void>;

export interface deleteRoutingSkillexpressionsOptions {
  id?: string[];
  signal?: AbortSignal;
}
export declare function deleteRoutingSkillexpressions(
  client: GenesysPKCEClient,
  options?: deleteRoutingSkillexpressionsOptions
): Promise<void>;

export interface deleteRoutingSkillgroupOptions {
  signal?: AbortSignal;
}
export declare function deleteRoutingSkillgroup(
  client: GenesysPKCEClient,
  skillGroupId: string,
  options?: deleteRoutingSkillgroupOptions
): Promise<void>;

export interface deleteRoutingSmsAddressOptions {
  signal?: AbortSignal;
}
export declare function deleteRoutingSmsAddress(
  client: GenesysPKCEClient,
  addressId: string,
  options?: deleteRoutingSmsAddressOptions
): Promise<void>;

export interface deleteRoutingSmsPhonenumberOptions {
  signal?: AbortSignal;
}
export declare function deleteRoutingSmsPhonenumber(
  client: GenesysPKCEClient,
  phoneNumberId: string,
  options?: deleteRoutingSmsPhonenumberOptions
): Promise<void>;

export interface deleteRoutingUserDirectroutingbackupSettingsOptions {
  signal?: AbortSignal;
}
export declare function deleteRoutingUserDirectroutingbackupSettings(
  client: GenesysPKCEClient,
  userId: string,
  options?: deleteRoutingUserDirectroutingbackupSettingsOptions
): Promise<void>;

export interface deleteRoutingUserUtilizationOptions {
  signal?: AbortSignal;
}
export declare function deleteRoutingUserUtilization(
  client: GenesysPKCEClient,
  userId: string,
  options?: deleteRoutingUserUtilizationOptions
): Promise<void>;

export interface deleteRoutingUtilizationOptions {
  signal?: AbortSignal;
}
export declare function deleteRoutingUtilization(
  client: GenesysPKCEClient,
  options?: deleteRoutingUtilizationOptions
): Promise<void>;

export interface deleteRoutingUtilizationLabelOptions {
  forceDelete?: boolean;
  signal?: AbortSignal;
}
export declare function deleteRoutingUtilizationLabel(
  client: GenesysPKCEClient,
  labelId: string,
  options?: deleteRoutingUtilizationLabelOptions
): Promise<void>;

export interface deleteRoutingWrapupcodeOptions {
  signal?: AbortSignal;
}
export declare function deleteRoutingWrapupcode(
  client: GenesysPKCEClient,
  codeId: string,
  options?: deleteRoutingWrapupcodeOptions
): Promise<void>;

export interface getRoutingAssessmentOptions {
  signal?: AbortSignal;
}
export declare function getRoutingAssessment(
  client: GenesysPKCEClient,
  assessmentId: string,
  options?: getRoutingAssessmentOptions
): Promise<BenefitAssessment>;

export interface getRoutingAssessmentsOptions {
  before?: string;
  after?: string;
  limit?: string;
  pageSize?: string;
  queueId?: string[];
  signal?: AbortSignal;
}
export declare function getRoutingAssessments(
  client: GenesysPKCEClient,
  options?: getRoutingAssessmentsOptions
): Promise<AssessmentListing>;

export interface getRoutingAssessmentsJobOptions {
  signal?: AbortSignal;
}
export declare function getRoutingAssessmentsJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getRoutingAssessmentsJobOptions
): Promise<BenefitAssessmentJob>;

export interface getRoutingAssessmentsJobsOptions {
  divisionId?: string[];
  signal?: AbortSignal;
}
export declare function getRoutingAssessmentsJobs(
  client: GenesysPKCEClient,
  options?: getRoutingAssessmentsJobsOptions
): Promise<AssessmentJobListing>;

export interface getRoutingAvailablemediatypesOptions {
  signal?: AbortSignal;
}
export declare function getRoutingAvailablemediatypes(
  client: GenesysPKCEClient,
  options?: getRoutingAvailablemediatypesOptions
): Promise<AvailableMediaTypeEntityListing>;

export interface getRoutingDirectroutingbackupSettingsMeOptions {
  signal?: AbortSignal;
}
export declare function getRoutingDirectroutingbackupSettingsMe(
  client: GenesysPKCEClient,
  options?: getRoutingDirectroutingbackupSettingsMeOptions
): Promise<AgentDirectRoutingBackupSettings>;

export interface getRoutingEmailDomainOptions {
  expand?: string;
  signal?: AbortSignal;
}
export declare function getRoutingEmailDomain(
  client: GenesysPKCEClient,
  domainId: string,
  options?: getRoutingEmailDomainOptions
): Promise<InboundDomain>;

export interface getRoutingEmailDomainDkimOptions {
  signal?: AbortSignal;
}
export declare function getRoutingEmailDomainDkim(
  client: GenesysPKCEClient,
  domainId: string,
  options?: getRoutingEmailDomainDkimOptions
): Promise<VerificationResult>;

export interface getRoutingEmailDomainMailfromOptions {
  signal?: AbortSignal;
}
export declare function getRoutingEmailDomainMailfrom(
  client: GenesysPKCEClient,
  domainId: string,
  options?: getRoutingEmailDomainMailfromOptions
): Promise<MailFromResult>;

export interface getRoutingEmailDomainRouteOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getRoutingEmailDomainRoute(
  client: GenesysPKCEClient,
  domainName: string,
  routeId: string,
  options?: getRoutingEmailDomainRouteOptions
): Promise<InboundRoute>;

export interface getRoutingEmailDomainRouteIdentityresolutionOptions {
  signal?: AbortSignal;
}
export declare function getRoutingEmailDomainRouteIdentityresolution(
  client: GenesysPKCEClient,
  domainName: string,
  routeId: string,
  options?: getRoutingEmailDomainRouteIdentityresolutionOptions
): Promise<RouteIdentityResolutionConfig>;

export interface getRoutingEmailDomainRoutesOptions {
  pageSize?: number;
  pageNumber?: number;
  pattern?: string;
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getRoutingEmailDomainRoutes(
  client: GenesysPKCEClient,
  domainName: string,
  options?: getRoutingEmailDomainRoutesOptions
): Promise<InboundRouteEntityListing>;

export declare function getRoutingEmailDomainRoutesAllPages(
  client: GenesysPKCEClient,
  domainName: string,
  options?: getRoutingEmailDomainRoutesOptions
): Promise<InboundRoute[]>;

export interface getRoutingEmailDomainVerificationOptions {
  signal?: AbortSignal;
}
export declare function getRoutingEmailDomainVerification(
  client: GenesysPKCEClient,
  domainId: string,
  options?: getRoutingEmailDomainVerificationOptions
): Promise<VerificationResult>;

export interface getRoutingEmailDomainsOptions {
  pageSize?: number;
  pageNumber?: number;
  excludeStatus?: boolean;
  filter?: string;
  expand?: string;
  signal?: AbortSignal;
}
export declare function getRoutingEmailDomains(
  client: GenesysPKCEClient,
  options?: getRoutingEmailDomainsOptions
): Promise<InboundDomainEntityListing>;

export declare function getRoutingEmailDomainsAllPages(
  client: GenesysPKCEClient,
  options?: getRoutingEmailDomainsOptions
): Promise<InboundDomain[]>;

export interface getRoutingEmailOutboundDomainOptions {
  expand?: string;
  signal?: AbortSignal;
}
export declare function getRoutingEmailOutboundDomain(
  client: GenesysPKCEClient,
  domainId: string,
  options?: getRoutingEmailOutboundDomainOptions
): Promise<OutboundDomain>;

export interface getRoutingEmailOutboundDomainActivationOptions {
  signal?: AbortSignal;
}
export declare function getRoutingEmailOutboundDomainActivation(
  client: GenesysPKCEClient,
  domainId: string,
  options?: getRoutingEmailOutboundDomainActivationOptions
): Promise<EmailOutboundDomainResult>;

export interface getRoutingEmailOutboundDomainsOptions {
  pageSize?: number;
  pageNumber?: number;
  filter?: string;
  expand?: string;
  signal?: AbortSignal;
}
export declare function getRoutingEmailOutboundDomains(
  client: GenesysPKCEClient,
  options?: getRoutingEmailOutboundDomainsOptions
): Promise<OutboundDomainEntityListing>;

export declare function getRoutingEmailOutboundDomainsAllPages(
  client: GenesysPKCEClient,
  options?: getRoutingEmailOutboundDomainsOptions
): Promise<OutboundDomain[]>;

export interface getRoutingEmailSettingOptions {
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function getRoutingEmailSetting(
  client: GenesysPKCEClient,
  options?: getRoutingEmailSettingOptions
): Promise<EmailSettingEntityListing>;

export declare function getRoutingEmailSettingAllPages(
  client: GenesysPKCEClient,
  options?: getRoutingEmailSettingOptions
): Promise<EmailSetting[]>;

export interface getRoutingEmailSettingEmailSettingIdOptions {
  signal?: AbortSignal;
}
export declare function getRoutingEmailSettingEmailSettingId(
  client: GenesysPKCEClient,
  emailSettingId: string,
  options?: getRoutingEmailSettingEmailSettingIdOptions
): Promise<EmailSetting>;

export interface getRoutingEmailSetupOptions {
  signal?: AbortSignal;
}
export declare function getRoutingEmailSetup(
  client: GenesysPKCEClient,
  options?: getRoutingEmailSetupOptions
): Promise<EmailSetup>;

export interface getRoutingLanguageOptions {
  signal?: AbortSignal;
}
export declare function getRoutingLanguage(
  client: GenesysPKCEClient,
  languageId: string,
  options?: getRoutingLanguageOptions
): Promise<Language>;

export interface getRoutingLanguagesOptions {
  pageSize?: number;
  pageNumber?: number;
  sortOrder?: string;
  name?: string;
  id?: string[];
  signal?: AbortSignal;
}
export declare function getRoutingLanguages(
  client: GenesysPKCEClient,
  options?: getRoutingLanguagesOptions
): Promise<LanguageEntityListing>;

export declare function getRoutingLanguagesAllPages(
  client: GenesysPKCEClient,
  options?: getRoutingLanguagesOptions
): Promise<Language[]>;

export interface getRoutingMessageRecipientOptions {
  signal?: AbortSignal;
}
export declare function getRoutingMessageRecipient(
  client: GenesysPKCEClient,
  recipientId: string,
  options?: getRoutingMessageRecipientOptions
): Promise<Recipient>;

export interface getRoutingMessageRecipientsOptions {
  messengerType?: string;
  name?: string;
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function getRoutingMessageRecipients(
  client: GenesysPKCEClient,
  options?: getRoutingMessageRecipientsOptions
): Promise<RecipientListing>;

export declare function getRoutingMessageRecipientsAllPages(
  client: GenesysPKCEClient,
  options?: getRoutingMessageRecipientsOptions
): Promise<Recipient[]>;

export interface getRoutingPredictorOptions {
  signal?: AbortSignal;
}
export declare function getRoutingPredictor(
  client: GenesysPKCEClient,
  predictorId: string,
  options?: getRoutingPredictorOptions
): Promise<Predictor>;

export interface getRoutingPredictorModelFeaturesOptions {
  signal?: AbortSignal;
}
export declare function getRoutingPredictorModelFeatures(
  client: GenesysPKCEClient,
  predictorId: string,
  modelId: string,
  options?: getRoutingPredictorModelFeaturesOptions
): Promise<PredictorModelFeatureListing>;

export interface getRoutingPredictorModelsOptions {
  signal?: AbortSignal;
}
export declare function getRoutingPredictorModels(
  client: GenesysPKCEClient,
  predictorId: string,
  options?: getRoutingPredictorModelsOptions
): Promise<PredictorModels>;

export interface getRoutingPredictorsOptions {
  before?: string;
  after?: string;
  limit?: string;
  pageSize?: string;
  queueId?: string[];
  kpiId?: string;
  state?: string;
  signal?: AbortSignal;
}
export declare function getRoutingPredictors(
  client: GenesysPKCEClient,
  options?: getRoutingPredictorsOptions
): Promise<PredictorListing>;

export interface getRoutingPredictorsKeyperformanceindicatorOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getRoutingPredictorsKeyperformanceindicator(
  client: GenesysPKCEClient,
  kpiId: string,
  options?: getRoutingPredictorsKeyperformanceindicatorOptions
): Promise<KeyPerformanceIndicator>;

export interface getRoutingPredictorsKeyperformanceindicatorsOptions {
  kpiGroup?: string;
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getRoutingPredictorsKeyperformanceindicators(
  client: GenesysPKCEClient,
  options?: getRoutingPredictorsKeyperformanceindicatorsOptions
): Promise<KeyPerformanceIndicatorEntityListing>;

export interface getRoutingPredictorsKeyperformanceindicatortypesOptions {
  signal?: AbortSignal;
}
export declare function getRoutingPredictorsKeyperformanceindicatortypes(
  client: GenesysPKCEClient,
  options?: getRoutingPredictorsKeyperformanceindicatortypesOptions
): Promise<KeyPerformanceIndicatorType[]>;

export interface getRoutingQueueOptions {
  expand?: string[];
  forceMemberRecount?: boolean;
  signal?: AbortSignal;
}
export declare function getRoutingQueue(
  client: GenesysPKCEClient,
  queueId: string,
  options?: getRoutingQueueOptions
): Promise<Queue>;

export interface getRoutingQueueAssistantOptions {
  expand?: string[];
  languageVariation?: string;
  fallbackToPrimaryAssistant?: boolean;
  signal?: AbortSignal;
}
export declare function getRoutingQueueAssistant(
  client: GenesysPKCEClient,
  queueId: string,
  options?: getRoutingQueueAssistantOptions
): Promise<AssistantQueue>;

export interface getRoutingQueueComparisonperiodOptions {
  signal?: AbortSignal;
}
export declare function getRoutingQueueComparisonperiod(
  client: GenesysPKCEClient,
  queueId: string,
  comparisonPeriodId: string,
  options?: getRoutingQueueComparisonperiodOptions
): Promise<ComparisonPeriod>;

export interface getRoutingQueueComparisonperiodsOptions {
  signal?: AbortSignal;
}
export declare function getRoutingQueueComparisonperiods(
  client: GenesysPKCEClient,
  queueId: string,
  options?: getRoutingQueueComparisonperiodsOptions
): Promise<ComparisonPeriodListing>;

export interface getRoutingQueueEstimatedwaittimeOptions {
  conversationId?: string;
  signal?: AbortSignal;
}
export declare function getRoutingQueueEstimatedwaittime(
  client: GenesysPKCEClient,
  queueId: string,
  options?: getRoutingQueueEstimatedwaittimeOptions
): Promise<EstimatedWaitTimePredictions>;

export interface getRoutingQueueIdentityresolutionOptions {
  signal?: AbortSignal;
}
export declare function getRoutingQueueIdentityresolution(
  client: GenesysPKCEClient,
  queueId: string,
  options?: getRoutingQueueIdentityresolutionOptions
): Promise<IdentityResolutionQueueConfig>;

export interface getRoutingQueueMediatypeEstimatedwaittimeOptions {
  labelId?: string;
  signal?: AbortSignal;
}
export declare function getRoutingQueueMediatypeEstimatedwaittime(
  client: GenesysPKCEClient,
  queueId: string,
  mediaType: string,
  options?: getRoutingQueueMediatypeEstimatedwaittimeOptions
): Promise<EstimatedWaitTimePredictions>;

export interface getRoutingQueueMembersOptions {
  pageNumber?: number;
  pageSize?: number;
  sortOrder?: string;
  expand?: string[];
  name?: string;
  profileSkills?: string[];
  skills?: string[];
  languages?: string[];
  routingStatus?: string[];
  presence?: string[];
  memberBy?: string;
  joined?: boolean;
  signal?: AbortSignal;
}
export declare function getRoutingQueueMembers(
  client: GenesysPKCEClient,
  queueId: string,
  options?: getRoutingQueueMembersOptions
): Promise<QueueMemberEntityListing>;

export interface getRoutingQueueUsersOptions {
  pageNumber?: number;
  pageSize?: number;
  sortOrder?: string;
  expand?: string[];
  joined?: boolean;
  name?: string;
  profileSkills?: string[];
  skills?: string[];
  languages?: string[];
  routingStatus?: string[];
  presence?: string[];
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getRoutingQueueUsers(
  client: GenesysPKCEClient,
  queueId: string,
  options?: getRoutingQueueUsersOptions
): Promise<QueueMemberEntityListingV1>;

/** @deprecated */
export declare function getRoutingQueueUsersAllPages(
  client: GenesysPKCEClient,
  queueId: string,
  options?: getRoutingQueueUsersOptions
): Promise<QueueMember[]>;

export interface getRoutingQueueWrapupcodesOptions {
  pageSize?: number;
  pageNumber?: number;
  name?: string;
  signal?: AbortSignal;
}
export declare function getRoutingQueueWrapupcodes(
  client: GenesysPKCEClient,
  queueId: string,
  options?: getRoutingQueueWrapupcodesOptions
): Promise<WrapupCodeEntityListing>;

export declare function getRoutingQueueWrapupcodesAllPages(
  client: GenesysPKCEClient,
  queueId: string,
  options?: getRoutingQueueWrapupcodesOptions
): Promise<WrapupCode[]>;

export interface getRoutingQueuesOptions {
  pageNumber?: number;
  pageSize?: number;
  sortOrder?: string;
  name?: string;
  id?: string[];
  divisionId?: string[];
  peerId?: string[];
  cannedResponseLibraryId?: string;
  hasPeer?: boolean;
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getRoutingQueues(
  client: GenesysPKCEClient,
  options?: getRoutingQueuesOptions
): Promise<QueueEntityListing>;

export declare function getRoutingQueuesAllPages(
  client: GenesysPKCEClient,
  options?: getRoutingQueuesOptions
): Promise<Queue[]>;

export interface getRoutingQueuesDivisionviewsOptions {
  pageSize?: number;
  pageNumber?: number;
  sortBy?: string;
  sortOrder?: string;
  name?: string;
  id?: string[];
  divisionId?: string[];
  signal?: AbortSignal;
}
export declare function getRoutingQueuesDivisionviews(
  client: GenesysPKCEClient,
  options?: getRoutingQueuesDivisionviewsOptions
): Promise<QueueEntityListing>;

export declare function getRoutingQueuesDivisionviewsAllPages(
  client: GenesysPKCEClient,
  options?: getRoutingQueuesDivisionviewsOptions
): Promise<Queue[]>;

export interface getRoutingQueuesDivisionviewsAllOptions {
  pageSize?: number;
  pageNumber?: number;
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getRoutingQueuesDivisionviewsAll(
  client: GenesysPKCEClient,
  options?: getRoutingQueuesDivisionviewsAllOptions
): Promise<QueueEntityListing>;

export declare function getRoutingQueuesDivisionviewsAllAllPages(
  client: GenesysPKCEClient,
  options?: getRoutingQueuesDivisionviewsAllOptions
): Promise<Queue[]>;

export interface getRoutingQueuesMeOptions {
  pageNumber?: number;
  pageSize?: number;
  joined?: boolean;
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getRoutingQueuesMe(
  client: GenesysPKCEClient,
  options?: getRoutingQueuesMeOptions
): Promise<UserQueueEntityListing>;

export declare function getRoutingQueuesMeAllPages(
  client: GenesysPKCEClient,
  options?: getRoutingQueuesMeOptions
): Promise<UserQueue[]>;

export interface getRoutingSettingsOptions {
  signal?: AbortSignal;
}
export declare function getRoutingSettings(
  client: GenesysPKCEClient,
  options?: getRoutingSettingsOptions
): Promise<RoutingSettings>;

export interface getRoutingSettingsContactcenterOptions {
  signal?: AbortSignal;
}
export declare function getRoutingSettingsContactcenter(
  client: GenesysPKCEClient,
  options?: getRoutingSettingsContactcenterOptions
): Promise<ContactCenterSettings>;

export interface getRoutingSettingsTranscriptionOptions {
  signal?: AbortSignal;
}
export declare function getRoutingSettingsTranscription(
  client: GenesysPKCEClient,
  options?: getRoutingSettingsTranscriptionOptions
): Promise<TranscriptionSettings>;

export interface getRoutingSkillOptions {
  signal?: AbortSignal;
}
export declare function getRoutingSkill(
  client: GenesysPKCEClient,
  skillId: string,
  options?: getRoutingSkillOptions
): Promise<RoutingSkill>;

export interface getRoutingSkillexpressionOptions {
  includeArchived?: boolean;
  format?: string;
  signal?: AbortSignal;
}
export declare function getRoutingSkillexpression(
  client: GenesysPKCEClient,
  expressionId: string,
  options?: getRoutingSkillexpressionOptions
): Promise<SkillExpression>;

export interface getRoutingSkillexpressionsOptions {
  format?: string;
  includeArchived?: boolean;
  id?: string[];
  signal?: AbortSignal;
}
export declare function getRoutingSkillexpressions(
  client: GenesysPKCEClient,
  options?: getRoutingSkillexpressionsOptions
): Promise<SkillExpressionEntityListing>;

export interface getRoutingSkillexpressionsQueueQueueIdOptions {
  format?: string;
  includeArchived?: boolean;
  signal?: AbortSignal;
}
export declare function getRoutingSkillexpressionsQueueQueueId(
  client: GenesysPKCEClient,
  queueId: string,
  options?: getRoutingSkillexpressionsQueueQueueIdOptions
): Promise<SkillExpressionEntityListing>;

export interface getRoutingSkillgroupOptions {
  signal?: AbortSignal;
}
export declare function getRoutingSkillgroup(
  client: GenesysPKCEClient,
  skillGroupId: string,
  options?: getRoutingSkillgroupOptions
): Promise<SkillGroup>;

export interface getRoutingSkillgroupMembersOptions {
  pageSize?: number;
  after?: string;
  before?: string;
  expand?: string;
  signal?: AbortSignal;
}
export declare function getRoutingSkillgroupMembers(
  client: GenesysPKCEClient,
  skillGroupId: string,
  options?: getRoutingSkillgroupMembersOptions
): Promise<SkillGroupMemberEntityListing>;

export interface getRoutingSkillgroupMembersDivisionsOptions {
  expand?: string;
  signal?: AbortSignal;
}
export declare function getRoutingSkillgroupMembersDivisions(
  client: GenesysPKCEClient,
  skillGroupId: string,
  options?: getRoutingSkillgroupMembersDivisionsOptions
): Promise<SkillGroupMemberDivisionList>;

export interface getRoutingSkillgroupsOptions {
  pageSize?: number;
  name?: string;
  after?: string;
  before?: string;
  signal?: AbortSignal;
}
export declare function getRoutingSkillgroups(
  client: GenesysPKCEClient,
  options?: getRoutingSkillgroupsOptions
): Promise<SkillGroupEntityListing>;

export interface getRoutingSkillsOptions {
  pageSize?: number;
  pageNumber?: number;
  name?: string;
  id?: string[];
  signal?: AbortSignal;
}
export declare function getRoutingSkills(
  client: GenesysPKCEClient,
  options?: getRoutingSkillsOptions
): Promise<SkillEntityListing>;

export declare function getRoutingSkillsAllPages(
  client: GenesysPKCEClient,
  options?: getRoutingSkillsOptions
): Promise<RoutingSkill[]>;

export interface getRoutingSmsAddressOptions {
  signal?: AbortSignal;
}
export declare function getRoutingSmsAddress(
  client: GenesysPKCEClient,
  addressId: string,
  options?: getRoutingSmsAddressOptions
): Promise<SmsAddress>;

export interface getRoutingSmsAddressesOptions {
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function getRoutingSmsAddresses(
  client: GenesysPKCEClient,
  options?: getRoutingSmsAddressesOptions
): Promise<SmsAddressEntityListing>;

export declare function getRoutingSmsAddressesAllPages(
  client: GenesysPKCEClient,
  options?: getRoutingSmsAddressesOptions
): Promise<SmsAddress[]>;

export interface getRoutingSmsAvailablephonenumbersOptions {
  region?: string;
  city?: string;
  areaCode?: string;
  pattern?: string;
  addressRequirement?: string;
  signal?: AbortSignal;
}
export declare function getRoutingSmsAvailablephonenumbers(
  client: GenesysPKCEClient,
  countryCode: string,
  phoneNumberType: string,
  options?: getRoutingSmsAvailablephonenumbersOptions
): Promise<SMSAvailablePhoneNumberEntityListing>;

export interface getRoutingSmsIdentityresolutionPhonenumberOptions {
  signal?: AbortSignal;
}
export declare function getRoutingSmsIdentityresolutionPhonenumber(
  client: GenesysPKCEClient,
  addressId: string,
  options?: getRoutingSmsIdentityresolutionPhonenumberOptions
): Promise<SmsIdentityResolutionConfig>;

export interface getRoutingSmsPhonenumberOptions {
  expand?: string;
  signal?: AbortSignal;
}
export declare function getRoutingSmsPhonenumber(
  client: GenesysPKCEClient,
  phoneNumberId: string,
  options?: getRoutingSmsPhonenumberOptions
): Promise<SmsPhoneNumber>;

export interface getRoutingSmsPhonenumbersOptions {
  phoneNumber?: string;
  phoneNumberType?: string[];
  phoneNumberStatus?: string[];
  countryCode?: string[];
  pageSize?: number;
  pageNumber?: number;
  sortBy?: string;
  sortOrder?: string;
  language?: string;
  integrationId?: string;
  supportedContentId?: string;
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getRoutingSmsPhonenumbers(
  client: GenesysPKCEClient,
  options?: getRoutingSmsPhonenumbersOptions
): Promise<SmsPhoneNumberEntityListing>;

export declare function getRoutingSmsPhonenumbersAllPages(
  client: GenesysPKCEClient,
  options?: getRoutingSmsPhonenumbersOptions
): Promise<SmsPhoneNumber[]>;

export interface getRoutingUserDirectroutingbackupSettingsOptions {
  signal?: AbortSignal;
}
export declare function getRoutingUserDirectroutingbackupSettings(
  client: GenesysPKCEClient,
  userId: string,
  options?: getRoutingUserDirectroutingbackupSettingsOptions
): Promise<AgentDirectRoutingBackupSettings>;

export interface getRoutingUserUtilizationOptions {
  signal?: AbortSignal;
}
export declare function getRoutingUserUtilization(
  client: GenesysPKCEClient,
  userId: string,
  options?: getRoutingUserUtilizationOptions
): Promise<AgentMaxUtilizationResponse>;

export interface getRoutingUtilizationOptions {
  signal?: AbortSignal;
}
export declare function getRoutingUtilization(
  client: GenesysPKCEClient,
  options?: getRoutingUtilizationOptions
): Promise<UtilizationResponse>;

export interface getRoutingUtilizationLabelOptions {
  signal?: AbortSignal;
}
export declare function getRoutingUtilizationLabel(
  client: GenesysPKCEClient,
  labelId: string,
  options?: getRoutingUtilizationLabelOptions
): Promise<UtilizationLabel>;

export interface getRoutingUtilizationLabelAgentsOptions {
  signal?: AbortSignal;
}
export declare function getRoutingUtilizationLabelAgents(
  client: GenesysPKCEClient,
  labelId: string,
  options?: getRoutingUtilizationLabelAgentsOptions
): Promise<Record<string, unknown>[]>;

export interface getRoutingUtilizationLabelsOptions {
  pageSize?: number;
  pageNumber?: number;
  sortOrder?: string;
  name?: string;
  signal?: AbortSignal;
}
export declare function getRoutingUtilizationLabels(
  client: GenesysPKCEClient,
  options?: getRoutingUtilizationLabelsOptions
): Promise<UtilizationLabelEntityListing>;

export declare function getRoutingUtilizationLabelsAllPages(
  client: GenesysPKCEClient,
  options?: getRoutingUtilizationLabelsOptions
): Promise<UtilizationLabel[]>;

export interface getRoutingWrapupcodeOptions {
  signal?: AbortSignal;
}
export declare function getRoutingWrapupcode(
  client: GenesysPKCEClient,
  codeId: string,
  options?: getRoutingWrapupcodeOptions
): Promise<WrapupCode>;

export interface getRoutingWrapupcodesOptions {
  pageSize?: number;
  pageNumber?: number;
  sortBy?: string;
  sortOrder?: string;
  name?: string;
  id?: string[];
  divisionId?: string[];
  signal?: AbortSignal;
}
export declare function getRoutingWrapupcodes(
  client: GenesysPKCEClient,
  options?: getRoutingWrapupcodesOptions
): Promise<WrapupCodeEntityListing>;

export declare function getRoutingWrapupcodesAllPages(
  client: GenesysPKCEClient,
  options?: getRoutingWrapupcodesOptions
): Promise<WrapupCode[]>;

export interface getRoutingWrapupcodesDivisionviewOptions {
  signal?: AbortSignal;
}
export declare function getRoutingWrapupcodesDivisionview(
  client: GenesysPKCEClient,
  codeId: string,
  options?: getRoutingWrapupcodesDivisionviewOptions
): Promise<WrapupCode>;

export interface getRoutingWrapupcodesDivisionviewsOptions {
  pageSize?: number;
  pageNumber?: number;
  name?: string;
  id?: string[];
  divisionId?: string[];
  includeState?: string;
  signal?: AbortSignal;
}
export declare function getRoutingWrapupcodesDivisionviews(
  client: GenesysPKCEClient,
  options?: getRoutingWrapupcodesDivisionviewsOptions
): Promise<WrapupCodeEntityListing>;

export declare function getRoutingWrapupcodesDivisionviewsAllPages(
  client: GenesysPKCEClient,
  options?: getRoutingWrapupcodesDivisionviewsOptions
): Promise<WrapupCode[]>;

export interface getUserQueuesOptions {
  pageSize?: number;
  pageNumber?: number;
  joined?: boolean;
  divisionId?: string[];
  signal?: AbortSignal;
}
export declare function getUserQueues(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserQueuesOptions
): Promise<UserQueueEntityListing>;

export declare function getUserQueuesAllPages(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserQueuesOptions
): Promise<UserQueue[]>;

export interface getUserSkillgroupsOptions {
  pageSize?: number;
  after?: string;
  before?: string;
  signal?: AbortSignal;
}
export declare function getUserSkillgroups(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserSkillgroupsOptions
): Promise<UserSkillGroupEntityListing>;

export interface patchRoutingConversationOptions {
  signal?: AbortSignal;
}
export declare function patchRoutingConversation(
  client: GenesysPKCEClient,
  conversationId: string,
  body: RoutingConversationAttributesRequest,
  options?: patchRoutingConversationOptions
): Promise<RoutingConversationAttributesResponse>;

export interface patchRoutingEmailDomainOptions {
  signal?: AbortSignal;
}
export declare function patchRoutingEmailDomain(
  client: GenesysPKCEClient,
  domainId: string,
  body: InboundDomainPatchRequest,
  options?: patchRoutingEmailDomainOptions
): Promise<InboundDomain>;

export interface patchRoutingEmailDomainValidateOptions {
  signal?: AbortSignal;
}
export declare function patchRoutingEmailDomainValidate(
  client: GenesysPKCEClient,
  domainId: string,
  body: InboundDomainPatchRequest,
  options?: patchRoutingEmailDomainValidateOptions
): Promise<InboundDomain>;

export interface patchRoutingEmailOutboundDomainOptions {
  signal?: AbortSignal;
}
export declare function patchRoutingEmailOutboundDomain(
  client: GenesysPKCEClient,
  domainId: string,
  body: OutboundDomainPatchRequest,
  options?: patchRoutingEmailOutboundDomainOptions
): Promise<OutboundDomain>;

export interface patchRoutingEmailSettingEmailSettingIdOptions {
  signal?: AbortSignal;
}
export declare function patchRoutingEmailSettingEmailSettingId(
  client: GenesysPKCEClient,
  emailSettingId: string,
  body: EmailSetting,
  options?: patchRoutingEmailSettingEmailSettingIdOptions
): Promise<EmailSetting>;

export interface patchRoutingPredictorOptions {
  signal?: AbortSignal;
}
export declare function patchRoutingPredictor(
  client: GenesysPKCEClient,
  predictorId: string,
  body: PatchPredictorRequest,
  options?: patchRoutingPredictorOptions
): Promise<Predictor>;

export interface patchRoutingPredictorsKeyperformanceindicatorOptions {
  signal?: AbortSignal;
}
export declare function patchRoutingPredictorsKeyperformanceindicator(
  client: GenesysPKCEClient,
  kpiId: string,
  body: UpdateKpiRequest,
  options?: patchRoutingPredictorsKeyperformanceindicatorOptions
): Promise<KeyPerformanceIndicator>;

export interface patchRoutingQueueMemberOptions {
  signal?: AbortSignal;
}
export declare function patchRoutingQueueMember(
  client: GenesysPKCEClient,
  queueId: string,
  memberId: string,
  body: QueueMember,
  options?: patchRoutingQueueMemberOptions
): Promise<void>;

export interface patchRoutingQueueMembersOptions {
  signal?: AbortSignal;
}
export declare function patchRoutingQueueMembers(
  client: GenesysPKCEClient,
  queueId: string,
  body: QueueMember[],
  options?: patchRoutingQueueMembersOptions
): Promise<QueueMemberEntityListing>;

export interface patchRoutingQueueUserOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function patchRoutingQueueUser(
  client: GenesysPKCEClient,
  queueId: string,
  memberId: string,
  body: QueueMember,
  options?: patchRoutingQueueUserOptions
): Promise<void>;

export interface patchRoutingQueueUsersOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function patchRoutingQueueUsers(
  client: GenesysPKCEClient,
  queueId: string,
  body: QueueMember[],
  options?: patchRoutingQueueUsersOptions
): Promise<QueueMemberEntityListingV1>;

export interface patchRoutingSettingsContactcenterOptions {
  signal?: AbortSignal;
}
export declare function patchRoutingSettingsContactcenter(
  client: GenesysPKCEClient,
  body: ContactCenterSettings,
  options?: patchRoutingSettingsContactcenterOptions
): Promise<void>;

export interface patchRoutingSettingsTranscriptionOptions {
  signal?: AbortSignal;
}
export declare function patchRoutingSettingsTranscription(
  client: GenesysPKCEClient,
  body: TranscriptionSettings,
  options?: patchRoutingSettingsTranscriptionOptions
): Promise<TranscriptionSettings>;

export interface patchRoutingSkillOptions {
  signal?: AbortSignal;
}
export declare function patchRoutingSkill(
  client: GenesysPKCEClient,
  skillId: string,
  body: UpdateSkillDivisionRequest,
  options?: patchRoutingSkillOptions
): Promise<RoutingSkill>;

export interface patchRoutingSkillgroupOptions {
  signal?: AbortSignal;
}
export declare function patchRoutingSkillgroup(
  client: GenesysPKCEClient,
  skillGroupId: string,
  body: SkillGroup,
  options?: patchRoutingSkillgroupOptions
): Promise<SkillGroup>;

export interface patchRoutingSmsPhonenumberOptions {
  signal?: AbortSignal;
}
export declare function patchRoutingSmsPhonenumber(
  client: GenesysPKCEClient,
  phoneNumberId: string,
  body: SmsPhoneNumberPatchRequest,
  options?: patchRoutingSmsPhonenumberOptions
): Promise<SmsPhoneNumber>;

export interface patchUserQueueOptions {
  signal?: AbortSignal;
}
export declare function patchUserQueue(
  client: GenesysPKCEClient,
  queueId: string,
  userId: string,
  body: UserQueue,
  options?: patchUserQueueOptions
): Promise<UserQueue>;

export interface patchUserQueuesOptions {
  divisionId?: string[];
  signal?: AbortSignal;
}
export declare function patchUserQueues(
  client: GenesysPKCEClient,
  userId: string,
  body: UserQueue[],
  options?: patchUserQueuesOptions
): Promise<UserQueueEntityListing>;

export interface postRoutingAssessmentsOptions {
  signal?: AbortSignal;
}
export declare function postRoutingAssessments(
  client: GenesysPKCEClient,
  body: CreateBenefitAssessmentRequest,
  options?: postRoutingAssessmentsOptions
): Promise<BenefitAssessment>;

export interface postRoutingAssessmentsJobsOptions {
  signal?: AbortSignal;
}
export declare function postRoutingAssessmentsJobs(
  client: GenesysPKCEClient,
  body: CreateBenefitAssessmentJobRequest,
  options?: postRoutingAssessmentsJobsOptions
): Promise<BenefitAssessmentJob>;

export interface postRoutingEmailDomainDkimOptions {
  signal?: AbortSignal;
}
export declare function postRoutingEmailDomainDkim(
  client: GenesysPKCEClient,
  domainId: string,
  options?: postRoutingEmailDomainDkimOptions
): Promise<VerificationResult>;

export interface postRoutingEmailDomainMailfromOptions {
  signal?: AbortSignal;
}
export declare function postRoutingEmailDomainMailfrom(
  client: GenesysPKCEClient,
  domainId: string,
  body: MailFromResult,
  options?: postRoutingEmailDomainMailfromOptions
): Promise<MailFromResult>;

export interface postRoutingEmailDomainRoutesOptions {
  signal?: AbortSignal;
}
export declare function postRoutingEmailDomainRoutes(
  client: GenesysPKCEClient,
  domainName: string,
  body: InboundRoute,
  options?: postRoutingEmailDomainRoutesOptions
): Promise<InboundRoute>;

export interface postRoutingEmailDomainTestconnectionOptions {
  signal?: AbortSignal;
}
export declare function postRoutingEmailDomainTestconnection(
  client: GenesysPKCEClient,
  domainId: string,
  body: TestMessage,
  options?: postRoutingEmailDomainTestconnectionOptions
): Promise<TestMessage>;

export interface postRoutingEmailDomainVerificationOptions {
  signal?: AbortSignal;
}
export declare function postRoutingEmailDomainVerification(
  client: GenesysPKCEClient,
  domainId: string,
  options?: postRoutingEmailDomainVerificationOptions
): Promise<VerificationResult>;

export interface postRoutingEmailDomainsOptions {
  signal?: AbortSignal;
}
export declare function postRoutingEmailDomains(
  client: GenesysPKCEClient,
  body: InboundDomainCreateRequest,
  options?: postRoutingEmailDomainsOptions
): Promise<InboundDomain>;

export interface postRoutingEmailOutboundDomainTestconnectionOptions {
  signal?: AbortSignal;
}
export declare function postRoutingEmailOutboundDomainTestconnection(
  client: GenesysPKCEClient,
  domainId: string,
  body: TestMessage,
  options?: postRoutingEmailOutboundDomainTestconnectionOptions
): Promise<TestMessage>;

export interface postRoutingEmailOutboundDomainsOptions {
  signal?: AbortSignal;
}
export declare function postRoutingEmailOutboundDomains(
  client: GenesysPKCEClient,
  body: OutboundDomainCreateRequest,
  options?: postRoutingEmailOutboundDomainsOptions
): Promise<EmailOutboundDomainResult>;

export interface postRoutingEmailOutboundDomainsSimulatedOptions {
  signal?: AbortSignal;
}
export declare function postRoutingEmailOutboundDomainsSimulated(
  client: GenesysPKCEClient,
  body: OutboundDomainCreateRequest,
  options?: postRoutingEmailOutboundDomainsSimulatedOptions
): Promise<EmailOutboundDomainResult>;

export interface postRoutingEmailSettingOptions {
  signal?: AbortSignal;
}
export declare function postRoutingEmailSetting(
  client: GenesysPKCEClient,
  body: EmailSetting,
  options?: postRoutingEmailSettingOptions
): Promise<EmailSetting>;

export interface postRoutingLanguagesOptions {
  signal?: AbortSignal;
}
export declare function postRoutingLanguages(
  client: GenesysPKCEClient,
  body: Language,
  options?: postRoutingLanguagesOptions
): Promise<Language>;

export interface postRoutingPredictorsOptions {
  signal?: AbortSignal;
}
export declare function postRoutingPredictors(
  client: GenesysPKCEClient,
  body: CreatePredictorRequest,
  options?: postRoutingPredictorsOptions
): Promise<Predictor>;

export interface postRoutingPredictorsKeyperformanceindicatorsOptions {
  signal?: AbortSignal;
}
export declare function postRoutingPredictorsKeyperformanceindicators(
  client: GenesysPKCEClient,
  body: CreateKpiRequest,
  options?: postRoutingPredictorsKeyperformanceindicatorsOptions
): Promise<KeyPerformanceIndicator>;

export interface postRoutingQueueMembersOptions {
  deleteParam?: boolean;
  signal?: AbortSignal;
}
export declare function postRoutingQueueMembers(
  client: GenesysPKCEClient,
  queueId: string,
  body: WritableEntity[],
  options?: postRoutingQueueMembersOptions
): Promise<void>;

export interface postRoutingQueueUsersOptions {
  deleteParam?: boolean;
  signal?: AbortSignal;
}
/** @deprecated */
export declare function postRoutingQueueUsers(
  client: GenesysPKCEClient,
  queueId: string,
  body: WritableEntity[],
  options?: postRoutingQueueUsersOptions
): Promise<void>;

export interface postRoutingQueueWrapupcodesOptions {
  signal?: AbortSignal;
}
export declare function postRoutingQueueWrapupcodes(
  client: GenesysPKCEClient,
  queueId: string,
  body: WrapUpCodeReference[],
  options?: postRoutingQueueWrapupcodesOptions
): Promise<WrapupCode[]>;

export interface postRoutingQueuesOptions {
  signal?: AbortSignal;
}
export declare function postRoutingQueues(
  client: GenesysPKCEClient,
  body: CreateQueueRequest,
  options?: postRoutingQueuesOptions
): Promise<Queue>;

export interface postRoutingSkillexpressionsValidateOptions {
  signal?: AbortSignal;
}
export declare function postRoutingSkillexpressionsValidate(
  client: GenesysPKCEClient,
  body: SkillExpressionData,
  options?: postRoutingSkillexpressionsValidateOptions
): Promise<SkillExpressionValidationResult>;

export interface postRoutingSkillgroupMembersDivisionsOptions {
  signal?: AbortSignal;
}
export declare function postRoutingSkillgroupMembersDivisions(
  client: GenesysPKCEClient,
  skillGroupId: string,
  body: SkillGroupMemberDivisions,
  options?: postRoutingSkillgroupMembersDivisionsOptions
): Promise<void>;

export interface postRoutingSkillgroupsOptions {
  signal?: AbortSignal;
}
export declare function postRoutingSkillgroups(
  client: GenesysPKCEClient,
  body: SkillGroupWithMemberDivisions,
  options?: postRoutingSkillgroupsOptions
): Promise<SkillGroupWithMemberDivisions>;

export interface postRoutingSkillsOptions {
  signal?: AbortSignal;
}
export declare function postRoutingSkills(
  client: GenesysPKCEClient,
  body: CreateRoutingSkill,
  options?: postRoutingSkillsOptions
): Promise<RoutingSkill>;

export interface postRoutingSmsAddressesOptions {
  signal?: AbortSignal;
}
export declare function postRoutingSmsAddresses(
  client: GenesysPKCEClient,
  body: SmsAddressProvision,
  options?: postRoutingSmsAddressesOptions
): Promise<SmsAddress>;

export interface postRoutingSmsPhonenumbersOptions {
  signal?: AbortSignal;
}
export declare function postRoutingSmsPhonenumbers(
  client: GenesysPKCEClient,
  body: SmsPhoneNumberProvision,
  options?: postRoutingSmsPhonenumbersOptions
): Promise<SmsPhoneNumber>;

export interface postRoutingSmsPhonenumbersImportOptions {
  signal?: AbortSignal;
}
export declare function postRoutingSmsPhonenumbersImport(
  client: GenesysPKCEClient,
  body: SmsPhoneNumberImport,
  options?: postRoutingSmsPhonenumbersImportOptions
): Promise<SmsPhoneNumber>;

export interface postRoutingUtilizationLabelsOptions {
  signal?: AbortSignal;
}
export declare function postRoutingUtilizationLabels(
  client: GenesysPKCEClient,
  body: CreateUtilizationLabelRequest,
  options?: postRoutingUtilizationLabelsOptions
): Promise<UtilizationLabel>;

export interface postRoutingWrapupcodesOptions {
  signal?: AbortSignal;
}
export declare function postRoutingWrapupcodes(
  client: GenesysPKCEClient,
  body: WrapupCodeRequest,
  options?: postRoutingWrapupcodesOptions
): Promise<WrapupCode>;

export interface putRoutingDirectroutingbackupSettingsMeOptions {
  signal?: AbortSignal;
}
export declare function putRoutingDirectroutingbackupSettingsMe(
  client: GenesysPKCEClient,
  body: AgentDirectRoutingBackupSettings,
  options?: putRoutingDirectroutingbackupSettingsMeOptions
): Promise<AgentDirectRoutingBackupSettings>;

export interface putRoutingEmailDomainRouteOptions {
  signal?: AbortSignal;
}
export declare function putRoutingEmailDomainRoute(
  client: GenesysPKCEClient,
  domainName: string,
  routeId: string,
  body: InboundRoute,
  options?: putRoutingEmailDomainRouteOptions
): Promise<InboundRoute>;

export interface putRoutingEmailDomainRouteIdentityresolutionOptions {
  signal?: AbortSignal;
}
export declare function putRoutingEmailDomainRouteIdentityresolution(
  client: GenesysPKCEClient,
  domainName: string,
  routeId: string,
  body: RouteIdentityResolutionConfig,
  options?: putRoutingEmailDomainRouteIdentityresolutionOptions
): Promise<RouteIdentityResolutionConfig>;

export interface putRoutingEmailOutboundDomainActivationOptions {
  signal?: AbortSignal;
}
export declare function putRoutingEmailOutboundDomainActivation(
  client: GenesysPKCEClient,
  domainId: string,
  options?: putRoutingEmailOutboundDomainActivationOptions
): Promise<EmailOutboundDomainResult>;

export interface putRoutingMessageRecipientOptions {
  signal?: AbortSignal;
}
export declare function putRoutingMessageRecipient(
  client: GenesysPKCEClient,
  recipientId: string,
  body: RecipientRequest,
  options?: putRoutingMessageRecipientOptions
): Promise<Recipient>;

export interface putRoutingQueueOptions {
  signal?: AbortSignal;
}
export declare function putRoutingQueue(
  client: GenesysPKCEClient,
  queueId: string,
  body: QueueRequest,
  options?: putRoutingQueueOptions
): Promise<Queue>;

export interface putRoutingQueueIdentityresolutionOptions {
  signal?: AbortSignal;
}
export declare function putRoutingQueueIdentityresolution(
  client: GenesysPKCEClient,
  queueId: string,
  body: IdentityResolutionQueueConfig,
  options?: putRoutingQueueIdentityresolutionOptions
): Promise<IdentityResolutionQueueConfig>;

export interface putRoutingSettingsOptions {
  signal?: AbortSignal;
}
export declare function putRoutingSettings(
  client: GenesysPKCEClient,
  body: RoutingSettings,
  options?: putRoutingSettingsOptions
): Promise<RoutingSettings>;

export interface putRoutingSettingsTranscriptionOptions {
  signal?: AbortSignal;
}
export declare function putRoutingSettingsTranscription(
  client: GenesysPKCEClient,
  body: TranscriptionSettings,
  options?: putRoutingSettingsTranscriptionOptions
): Promise<TranscriptionSettings>;

export interface putRoutingSmsIdentityresolutionPhonenumberOptions {
  signal?: AbortSignal;
}
export declare function putRoutingSmsIdentityresolutionPhonenumber(
  client: GenesysPKCEClient,
  addressId: string,
  body: SmsIdentityResolutionConfig,
  options?: putRoutingSmsIdentityresolutionPhonenumberOptions
): Promise<SmsIdentityResolutionConfig>;

export interface putRoutingUserDirectroutingbackupSettingsOptions {
  signal?: AbortSignal;
}
export declare function putRoutingUserDirectroutingbackupSettings(
  client: GenesysPKCEClient,
  userId: string,
  body: AgentDirectRoutingBackupSettings,
  options?: putRoutingUserDirectroutingbackupSettingsOptions
): Promise<AgentDirectRoutingBackupSettings>;

export interface putRoutingUserUtilizationOptions {
  signal?: AbortSignal;
}
export declare function putRoutingUserUtilization(
  client: GenesysPKCEClient,
  userId: string,
  body: UtilizationRequest,
  options?: putRoutingUserUtilizationOptions
): Promise<AgentMaxUtilizationResponse>;

export interface putRoutingUtilizationOptions {
  signal?: AbortSignal;
}
export declare function putRoutingUtilization(
  client: GenesysPKCEClient,
  body: UtilizationRequest,
  options?: putRoutingUtilizationOptions
): Promise<UtilizationResponse>;

export interface putRoutingUtilizationLabelOptions {
  signal?: AbortSignal;
}
export declare function putRoutingUtilizationLabel(
  client: GenesysPKCEClient,
  labelId: string,
  body: UpdateUtilizationLabelRequest,
  options?: putRoutingUtilizationLabelOptions
): Promise<UtilizationLabel>;

export interface putRoutingWrapupcodeOptions {
  signal?: AbortSignal;
}
export declare function putRoutingWrapupcode(
  client: GenesysPKCEClient,
  codeId: string,
  body: WrapupCodeRequest,
  options?: putRoutingWrapupcodeOptions
): Promise<WrapupCode>;

