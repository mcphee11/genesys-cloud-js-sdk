import type { GenesysPKCEClient } from './client.min.js';

export interface Actions {
  skillsToRemove?: SkillsToRemove[];
}

export interface AcwSettings {
  timeoutMs?: number;
  wrapupPrompt?: "MANDATORY" | "OPTIONAL" | "MANDATORY_TIMEOUT" | "MANDATORY_FORCED_TIMEOUT" | "AGENT_REQUESTED";
}

export interface Address {
  addressDisplayable?: string;
  addressNormalized?: string;
  addressRaw?: string;
  name?: string;
  nameRaw?: string;
}

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface AdjustableLiveSpeakerDetection {
  eventName?: string;
  isPersonLikely?: boolean;
  lineConnected?: boolean;
  mode?: "unknown" | "disabled" | "low" | "medium" | "high";
  preconnectDuration?: string;
  totalRingbacks?: number;
}

export interface AfterCallWork {
  endTime?: string;
  startTime?: string;
  state?: "unknown" | "notApplicable" | "skipped" | "pending" | "complete";
}

export interface AgentOwnedRouting {
  enableAgentOwnedCallbacks?: boolean;
  maxOwnedCallbackDelayHours?: number;
  maxOwnedCallbackHours?: number;
}

export interface AiAnswer {
  answerId?: string;
  explanation?: string;
  failureType?: "LowConfidenceError" | "ParsingError" | "ServiceError" | "LowHistoricalAccuracyError";
  markedNotApplicable?: boolean;
}

export interface AiScoring {
  dateLastChanged?: string;
  failureType?: "QuotaReached" | "ParsingError" | "ServiceError" | "InvalidRequest" | "DuplicateFormSameAgent" | "Unauthorized" | "DuplicateAutomatedFormWithCopiedScore";
  pending?: boolean;
}

export interface AiScoringSetting {
  enabled?: boolean;
}

export interface AiScoringSettings {
  id?: string;
  questionGroupSettings?: QuestionGroupSettings[];
  selfUri?: string;
}

export interface AnswerOption {
  assistanceConditions?: AssistanceCondition[];
  builtInType?: "Selected" | "Unselected";
  contextId?: string;
  id?: string;
  text?: string;
  value?: number;
}

export interface AssistanceCondition {
  operator?: "EXISTS" | "NOTEXISTS";
  topicIds?: string[];
}

export interface Attachment {
  attachmentId?: string;
  contentLength?: number;
  contentType?: string;
  contentUri?: string;
  inlineImage?: boolean;
  name?: string;
}

export interface AutomatedAnswer {
  answerId?: string;
  type?: "HighestScoring" | "NotApplicable" | "AiScoring" | "EvaluationAssistance" | "LowestScoring" | "UserDefined";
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

export interface Calibration {
  agent?: User;
  averageScore?: number;
  calibrator?: User;
  contextId?: string;
  conversation?: ConversationReference;
  createdDate?: string;
  evaluationForm?: EvaluationForm;
  evaluations?: Evaluation[];
  evaluators?: User[];
  expertEvaluator?: User;
  highScore?: number;
  id?: string;
  lowScore?: number;
  name?: string;
  scoringIndex?: Evaluation;
  selfUri?: string;
}

export interface Call {
  afterCallWork?: AfterCallWork;
  afterCallWorkRequired?: boolean;
  agentAssistantId?: string;
  clientIpAddress?: string;
  confined?: boolean;
  connectedTime?: string;
  direction?: "inbound" | "outbound";
  disconnectReasons?: DisconnectReason[];
  disconnectType?: string;
  disconnectedTime?: string;
  disposition?: Disposition;
  documentId?: string;
  errorInfo?: ErrorInfo;
  faxStatus?: FaxStatus;
  held?: boolean;
  id?: string;
  initialState?: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "converting" | "uploading" | "transmitting" | "none";
  muted?: boolean;
  other?: Address;
  peerId?: string;
  provider?: string;
  queueMediaSettings?: ConversationQueueMediaSettings;
  recordersState?: RecordersState;
  recording?: boolean;
  recordingId?: string;
  recordingState?: "none" | "active" | "paused";
  scriptId?: string;
  securePause?: boolean;
  segments?: Segment[];
  self?: Address;
  startAlertingTime?: string;
  startHoldTime?: string;
  state?: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "converting" | "uploading" | "transmitting" | "none";
  transferSource?: string;
  uuiData?: string;
  wrapup?: Wrapup;
}

export interface Callback {
  afterCallWork?: AfterCallWork;
  afterCallWorkRequired?: boolean;
  automatedCallbackConfigId?: string;
  callbackNumbers?: string[];
  callbackScheduledTime?: string;
  callbackUserName?: string;
  callerId?: string;
  callerIdName?: string;
  clientIpAddress?: string;
  connectedTime?: string;
  dialerPreview?: DialerPreview;
  direction?: "inbound" | "outbound";
  disconnectType?: string;
  disconnectedTime?: string;
  externalCampaign?: boolean;
  held?: boolean;
  id?: string;
  initialState?: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "scheduled" | "none";
  peerId?: string;
  provider?: string;
  queueMediaSettings?: ConversationQueueMediaSettings;
  scriptId?: string;
  segments?: Segment[];
  skipEnabled?: boolean;
  startAlertingTime?: string;
  startHoldTime?: string;
  state?: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "scheduled" | "none";
  timeoutSeconds?: number;
  voicemail?: Voicemail;
  wrapup?: Wrapup;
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

export interface Cobrowsesession {
  afterCallWork?: AfterCallWork;
  afterCallWorkRequired?: boolean;
  cobrowseRole?: string;
  cobrowseSessionId?: string;
  connectedTime?: string;
  controlling?: string[];
  disconnectType?: string;
  disconnectedTime?: string;
  id?: string;
  initialState?: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "scheduled" | "none";
  peerId?: string;
  provider?: string;
  providerEventTime?: string;
  segments?: Segment[];
  self?: Address;
  startAlertingTime?: string;
  state?: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "scheduled" | "none";
  viewerUrl?: string;
  wrapup?: Wrapup;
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

export interface Conversation {
  address?: string;
  conversationIds?: string[];
  divisions?: ConversationDivisionMembership[];
  endTime?: string;
  externalTag?: string;
  id?: string;
  inactivityTimeout?: string;
  maxParticipants?: number;
  name?: string;
  participants: Participant[];
  recentTransfers?: TransferResponse[];
  recordingState?: "ACTIVE" | "PAUSED" | "NONE";
  securePause?: boolean;
  selfUri?: string;
  startTime: string;
  state?: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "converting" | "uploading" | "transmitting" | "parked" | "none";
  utilizationLabelId?: string;
}

export interface ConversationChat {
  afterCallWork?: AfterCallWork;
  afterCallWorkRequired?: boolean;
  avatarImageUrl?: string;
  connectedTime?: string;
  direction?: "inbound" | "outbound";
  disconnectType?: "endpoint" | "client" | "system" | "transfer" | "transfer.conference" | "transfer.consult" | "transfer.forward" | "error" | "peer" | "other" | "uncallable" | "timeout";
  disconnectedTime?: string;
  held?: boolean;
  id?: string;
  initialState?: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "none";
  journeyContext?: JourneyContext;
  peerId?: string;
  provider?: string;
  queueMediaSettings?: ConversationQueueMediaSettings;
  recordingId?: string;
  roomId?: string;
  scriptId?: string;
  segments?: Segment[];
  startAlertingTime?: string;
  startHoldTime?: string;
  state?: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "none";
  wrapup?: Wrapup;
}

export interface ConversationDivisionMembership {
  division?: DomainEntityRef;
  entities?: DivisionEntityRef[];
}

export interface ConversationMessageMetadata {
  content?: ConversationMessageMetadataContent[];
  events?: ConversationMessageMetadataEvent[];
  type?: "Text" | "Structured" | "Receipt" | "Event" | "Message" | "Unknown";
}

export interface ConversationMessageMetadataContent {
  contentType?: string;
  subType?: "Image" | "Video" | "Audio" | "File" | "Link" | "Mention" | "Reply" | "Button" | "QuickReply" | "Postback" | "Unknown";
}

export interface ConversationMessageMetadataEvent {
  eventType?: "CoBrowse" | "Typing" | "Presence" | "Video" | "Unknown";
  subType?: string;
}

export interface ConversationQueueMediaSettings {
  alertingTimeoutSeconds?: number;
  autoAnswerAlertToneSeconds?: number;
  enableAutoAnswer?: boolean;
  manualAnswerAlertToneSeconds?: number;
}

export interface ConversationReference {
  id?: string;
  selfUri?: string;
}

export interface ConversationRoutingData {
  label?: string;
  language?: AddressableEntityRef;
  priority?: number;
  queue?: AddressableEntityRef;
  scoredAgents?: ScoredAgent[];
  skillExpression?: string;
  skillExpressionId?: string;
  skills?: AddressableEntityRef[];
}

export interface CopyVoicemailMessage {
  groupId?: string;
  userId?: string;
  voicemailMessageId: string;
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

export interface Detail {
  entityId?: string;
  entityName?: string;
  errorCode?: string;
  fieldName?: string;
}

export interface DialerPreview {
  callbackAutoAnswer?: boolean;
  campaignId?: string;
  contactId?: string;
  contactListId?: string;
  id?: string;
  phoneNumberColumns?: PhoneNumberColumn[];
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

export interface DisconnectReason {
  code?: number;
  phrase?: string;
  reason?: string;
  type?: "q850" | "sip";
}

export interface Disposition {
  amdTimeout?: DispositionAmdTimeout;
  analyzer?: string;
  detectedSpeechEnd?: string;
  detectedSpeechStart?: string;
  dispositionParameters?: DispositionParameters;
  name: string;
  silentCallTimeout?: DispositionSilentCallTimeout;
}

export interface DispositionAmdTimeout {
  timeoutMs?: number;
  timerEndTime?: string;
  timerStartEvent?: string;
  timerStartTime?: string;
}

export interface DispositionParameters {
  adjustableLiveSpeakerDetection?: AdjustableLiveSpeakerDetection;
}

export interface DispositionSilentCallTimeout {
  timeoutMs?: number;
  timerEndTime?: string;
  timerStartTime?: string;
}

export interface Division {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface DivisionEntityRef {
  dateDivisionUpdated?: string;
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

export interface Education {
  dateEnd?: string;
  dateStart?: string;
  fieldOfStudy?: string;
  notes?: string;
  school?: string;
}

export interface Email {
  afterCallWork?: AfterCallWork;
  afterCallWorkRequired?: boolean;
  autoGenerated?: boolean;
  connectedTime?: string;
  direction?: "inbound" | "outbound";
  disconnectType?: string;
  disconnectedTime?: string;
  draftAttachments?: Attachment[];
  errorInfo?: ErrorBody;
  held?: boolean;
  id?: string;
  initialState?: "alerting" | "connected" | "disconnected" | "none" | "parked" | "transmitting";
  messageId?: string;
  messagesSent?: number;
  parkTime?: string;
  peerId?: string;
  provider?: string;
  queueMediaSettings?: ConversationQueueMediaSettings;
  recordingId?: string;
  scriptId?: string;
  segments?: Segment[];
  spam?: boolean;
  startAlertingTime?: string;
  startHoldTime?: string;
  state?: "alerting" | "connected" | "disconnected" | "none" | "parked" | "transmitting";
  subject?: string;
  wrapup?: Wrapup;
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

export interface ErrorInfo {
  code?: string;
  message?: string;
}

export interface Evaluation {
  agent?: User;
  agentHasRead?: boolean;
  agentTeam?: Team;
  aiScoring?: AiScoring;
  answers?: EvaluationScoringSet;
  assigned?: boolean;
  assignedDate?: string;
  assignee?: User;
  assigneeApplicable?: boolean;
  authorizedActions?: string[];
  calibration?: Calibration;
  changedDate?: string;
  conversation?: ConversationReference;
  conversationDate?: string;
  conversationEndDate?: string;
  createdDate?: string;
  dateAssigneeChanged?: string;
  declinedReview?: boolean;
  disputeCount?: number;
  divisionIds?: string[];
  evaluationContextId?: string;
  evaluationForm?: EvaluationForm;
  evaluationSource?: EvaluationSource;
  evaluator?: User;
  hasAssistanceFailed?: boolean;
  id?: string;
  isScoringIndex?: boolean;
  mediaType?: string[];
  name?: string;
  neverRelease?: boolean;
  queue?: Queue;
  redacted?: boolean;
  releaseDate?: string;
  rescore?: boolean;
  resourceId?: string;
  resourceType?: "EMAIL";
  retractedEvaluation?: EvaluationReference;
  revisionCreatedDate?: string;
  selfUri?: string;
  status?: "PENDING" | "INPROGRESS" | "FINISHED" | "INREVIEW" | "RETRACTED";
  submittedDate?: string;
  systemSubmitted?: boolean;
  version?: number;
  versionHistory?: PagelessDomainEntityListingEvaluationVersion;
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

export interface EvaluationQuestionGroupScore {
  markedNA?: boolean;
  maxTotalCriticalScore?: number;
  maxTotalCriticalScoreUnweighted?: number;
  maxTotalNonCriticalScore?: number;
  maxTotalNonCriticalScoreUnweighted?: number;
  maxTotalScore?: number;
  maxTotalScoreUnweighted?: number;
  questionGroupId?: string;
  questionScores?: EvaluationQuestionScore[];
  systemMarkedNA?: boolean;
  totalCriticalScore?: number;
  totalCriticalScoreUnweighted?: number;
  totalNonCriticalScore?: number;
  totalNonCriticalScoreUnweighted?: number;
  totalScore?: number;
  totalScoreUnweighted?: number;
}

export interface EvaluationQuestionScore {
  aiAnswer?: AiAnswer;
  answerId?: string;
  assistedAnswerId?: string;
  automatedAnswer?: AutomatedAnswer;
  comments?: string;
  failedKillQuestion?: boolean;
  markedNA?: boolean;
  multipleSelectQuestionOptionScores?: EvaluationQuestionScore[];
  questionId?: string;
  score?: number;
  systemMarkedNA?: boolean;
}

export interface EvaluationReference {
  id?: string;
  selfUri?: string;
}

export interface EvaluationScoringSet {
  agentComments?: string;
  anyFailedKillQuestions?: boolean;
  comments?: string;
  maxTotalRawCriticalScore?: number;
  maxTotalRawScore?: number;
  privateComments?: string;
  questionGroupScores?: EvaluationQuestionGroupScore[];
  totalCriticalScore?: number;
  totalNonCriticalScore?: number;
  totalScore?: number;
  transcriptTopics?: TranscriptTopic[];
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

export interface EvaluationSource {
  id?: string;
  name?: string;
  selfUri?: string;
  type?: "Policy" | "User" | "Unknown" | "Program";
}

export interface EvaluationVersion {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface ExpansionCriterium {
  threshold?: number;
  type?: "TIMEOUT_SECONDS";
}

export interface FaxStatus {
  activePage?: number;
  baudRate?: number;
  bytesTransmitted?: number;
  direction?: string;
  expectedPages?: number;
  lineErrors?: number;
  linesTransmitted?: number;
  pageErrors?: number;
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

export interface GroupEmailPolicy {
  emailGroup?: boolean;
  emailMembers?: boolean;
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

export interface InternalMessage {
  connectedTime?: string;
  disconnectType?: "client" | "system" | "peer" | "transfer";
  disconnectedTime?: string;
  fromAddress?: Address;
  id?: string;
  initialState?: "alerting" | "connected" | "disconnected";
  messages?: InternalMessageDetails[];
  peerId?: string;
  provider?: string;
  segments?: Segment[];
  sourceUserId?: string;
  startAlertingTime?: string;
  state?: "alerting" | "connected" | "disconnected";
  targetUserId?: string;
  toAddress?: Address;
}

export interface InternalMessageDetails {
  messageId?: string;
  messageTime?: string;
}

export interface JourneyAction {
  actionMap: JourneyActionMap;
  id: string;
}

export interface JourneyActionMap {
  id: string;
  version: number;
}

export interface JourneyContext {
  customer: JourneyCustomer;
  customerSession?: JourneyCustomerSession;
  triggeringAction?: JourneyAction;
}

export interface JourneyCustomer {
  id: string;
  idType: string;
}

export interface JourneyCustomerSession {
  id: string;
  type: string;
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

export interface Message {
  afterCallWork?: AfterCallWork;
  afterCallWorkRequired?: boolean;
  agentAssistantId?: string;
  authenticated?: boolean;
  byoSmsIntegrationId?: string;
  connectedTime?: string;
  direction?: "inbound" | "outbound";
  disconnectType?: string;
  disconnectedTime?: string;
  engagementSource?: string;
  errorInfo?: ErrorBody;
  fromAddress?: Address;
  held?: boolean;
  id?: string;
  initialState?: "alerting" | "connected" | "parked" | "disconnected";
  journeyContext?: JourneyContext;
  messages?: MessageDetails[];
  parkTime?: string;
  peerId?: string;
  provider?: string;
  queueMediaSettings?: ConversationQueueMediaSettings;
  recipientCountry?: string;
  recipientType?: string;
  recordingId?: string;
  resumeTime?: string;
  scriptId?: string;
  segments?: Segment[];
  startAlertingTime?: string;
  startHoldTime?: string;
  state?: "alerting" | "connected" | "parked" | "disconnected";
  toAddress?: Address;
  type?: string;
  wrapup?: Wrapup;
}

export interface MessageDetails {
  errorInfo?: ErrorBody;
  media?: MessageMedia[];
  messageId?: string;
  messageMetadata?: ConversationMessageMetadata;
  messageSegmentCount?: number;
  messageStatus?: "queued" | "sent" | "failed" | "received" | "delivery-success" | "delivery-failed" | "read" | "removed" | "published";
  messageTime?: string;
  messageURI?: string;
  socialVisibility?: "private" | "public";
  stickers?: MessageSticker[];
}

export interface MessageMedia {
  contentLengthBytes?: number;
  id?: string;
  mediaType?: string;
  name?: string;
  url?: string;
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

export interface MessageSticker {
  id?: string;
  url?: string;
}

export interface MessageSubtypeSettings {
  enableAutoAnswer?: boolean;
  enableInactivityTimeout?: boolean;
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

export interface PINConfiguration {
  maximumLength?: number;
  minimumLength?: number;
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

export interface PagelessDomainEntityListingEvaluationVersion {
  entities?: EvaluationVersion[];
  selfUri?: string;
  total?: number;
}

export interface Participant {
  address?: string;
  alertingTimeoutMs?: number;
  ani?: string;
  aniName?: string;
  attributes?: Record<string, string>;
  bargedParticipantId?: string;
  callbacks?: Callback[];
  calls?: Call[];
  chats?: ConversationChat[];
  coachedParticipantId?: string;
  cobrowsesessions?: Cobrowsesession[];
  connectedTime?: string;
  consultParticipantId?: string;
  conversationRoutingData?: ConversationRoutingData;
  dnis?: string;
  emails?: Email[];
  endAcwTime?: string;
  endTime?: string;
  evaluations?: Evaluation[];
  externalContactId?: string;
  externalContactInitialDivisionId?: string;
  externalOrganizationId?: string;
  flaggedReason?: "general";
  groupId?: string;
  id?: string;
  internalMessages?: InternalMessage[];
  locale?: string;
  mediaRoles?: string[];
  messages?: Message[];
  monitoredParticipantId?: string;
  name?: string;
  participantType?: string;
  purpose?: string;
  queueId?: string;
  queueName?: string;
  screenMonitorings?: ScreenMonitoring[];
  screenRecordingState?: "requested" | "active" | "paused" | "stopped" | "error" | "timeout";
  screenshares?: Screenshare[];
  socialExpressions?: SocialExpression[];
  startAcwTime?: string;
  startTime?: string;
  teamId?: string;
  userId?: string;
  userUri?: string;
  videos?: Video[];
  wrapup?: Wrapup;
  wrapupPrompt?: "mandatory" | "optional" | "agentRequested" | "timeout" | "forcedTimeout";
  wrapupRequired?: boolean;
  wrapupSkipped?: boolean;
  wrapupTimeoutMs?: number;
}

export interface PhoneNumberColumn {
  callableTimeColumnName?: string;
  columnName?: string;
  type?: string;
}

export interface PresenceDefinition {
  id?: string;
  selfUri?: string;
  systemPresence?: string;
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

export interface RecordersState {
  adhocState?: "ACTIVE" | "PAUSED" | "NONE";
  agentExperienceState?: "ACTIVE" | "PAUSED" | "NONE";
  customerExperienceState?: "ACTIVE" | "PAUSED" | "NONE";
  snippetState?: "ACTIVE" | "PAUSED" | "NONE";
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

export interface ScoredAgent {
  agent?: DomainEntityRef;
  score?: number;
}

export interface ScreenMonitoring {
  connectedTime?: string;
  count?: number;
  disconnectType?: "system";
  disconnectedTime?: string;
  id?: string;
  initialState?: "none" | "connected" | "disconnected";
  monitoringType?: "Unknown" | "AgentLevel" | "ConversationLevel";
  provider?: string;
  screenMonitoring?: AddressableEntityRef;
  segments?: Segment[];
  state?: "none" | "connected" | "disconnected";
  targetUser?: AddressableEntityRef;
}

export interface Screenshare {
  afterCallWork?: AfterCallWork;
  afterCallWorkRequired?: boolean;
  connectedTime?: string;
  context?: string;
  disconnectType?: string;
  disconnectedTime?: string;
  id?: string;
  initialState?: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "none";
  peerCount?: number;
  peerId?: string;
  provider?: string;
  segments?: Segment[];
  sharing?: boolean;
  startAlertingTime?: string;
  state?: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "none";
  wrapup?: Wrapup;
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

export interface Segment {
  disconnectType?: string;
  endTime: string;
  howEnded?: string;
  startTime: string;
  type?: string;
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

export interface SocialExpression {
  afterCallWork?: AfterCallWork;
  afterCallWorkRequired?: boolean;
  connectedTime?: string;
  disconnectType?: string;
  disconnectedTime?: string;
  held?: boolean;
  id?: string;
  peerId?: string;
  previewText?: string;
  provider?: string;
  recordingId?: string;
  scriptId?: string;
  segments?: Segment[];
  socialMediaHub?: string;
  socialMediaId?: string;
  socialUserName?: string;
  startAlertingTime?: string;
  startHoldTime?: string;
  state?: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "none";
  wrapup?: Wrapup;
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

export interface TopicDuration {
  totalMilliseconds?: number;
}

export interface TopicOffset {
  characterCount?: number;
  wordCount?: number;
}

export interface TranscriptTopic {
  confidence?: number;
  duration?: TopicDuration;
  id?: string;
  name?: string;
  offset?: TopicOffset;
  recordingLocation?: number;
  startTimeMilliseconds?: number;
  topicPhrase?: string;
  transcriptPhrase?: string;
}

export interface TransferDestination {
  address?: string;
  userId?: string;
}

export interface TransferInitiator {
  userId?: string;
}

export interface TransferResponse {
  dateIssued?: string;
  destination?: TransferDestination;
  id?: string;
  initiator?: TransferInitiator;
  modifiedBy?: TransferResponseModifiedBy;
  state?: "Pending" | "Active" | "Complete" | "Canceled" | "Failed" | "Timeout" | "Unknown";
  transferType?: "Attended" | "Unattended";
}

export interface TransferResponseModifiedBy {
  id?: string;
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

export interface Video {
  afterCallWork?: AfterCallWork;
  afterCallWorkRequired?: boolean;
  audioMuted?: boolean;
  connectedTime?: string;
  context?: string;
  disconnectType?: string;
  disconnectedTime?: string;
  id?: string;
  initialState?: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "none";
  msids?: string[];
  peerCount?: number;
  peerId?: string;
  provider?: string;
  self?: Address;
  sharingScreen?: boolean;
  startAlertingTime?: string;
  state?: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "none";
  videoMuted?: boolean;
  wrapup?: Wrapup;
}

export interface VisibilityCondition {
  combiningOperation?: "AND" | "OR";
  predicates?: Record<string, unknown>[];
}

export interface Voicemail {
  id?: string;
  uploadStatus?: "pending" | "complete" | "failed" | "timeout" | "none";
}

export interface VoicemailCopyRecord {
  date?: string;
  group?: Group;
  user?: User;
}

export interface VoicemailGroupPolicy {
  disableEmailPii?: boolean;
  emailPolicy?: GroupEmailPolicy;
  enabled?: boolean;
  group?: Group;
  groupAlertType?: "RANDOM" | "ROUND_ROBIN" | "SEQUENTIAL";
  includeEmailTranscriptions?: boolean;
  includeGroupNumberInUserCallerIdLists?: boolean;
  interactiveResponsePromptId?: string;
  interactiveResponseRequired?: boolean;
  languagePreference?: string;
  name?: string;
  overflowGroupId?: string;
  rotateCallsSecs?: number;
  sendEmailNotifications?: boolean;
  stopRingingAfterRotations?: number;
}

export interface VoicemailMailboxInfo {
  createdDate?: string;
  deletedCount?: number;
  id?: string;
  modifiedDate?: string;
  newestReadDate?: string;
  newestUnreadDate?: string;
  oldestReadDate?: string;
  oldestUnreadDate?: string;
  ownerType?: "User" | "Group" | "Queue";
  selfUri?: string;
  totalCount?: number;
  unreadCount?: number;
  usageSizeBytes?: number;
}

export interface VoicemailMediaInfo {
  id?: string;
  mediaFileUri?: string;
  mediaImageUri?: string;
  waveformData?: number[];
}

export interface VoicemailMessage {
  audioRecordingDurationSeconds?: number;
  audioRecordingSizeBytes?: number;
  callerAddress?: string;
  callerName?: string;
  callerUser?: User;
  conversation?: Conversation;
  copiedFrom?: VoicemailCopyRecord;
  copiedTo?: VoicemailCopyRecord[];
  createdDate?: string;
  deleteRetentionPolicy?: VoicemailRetentionPolicy;
  deleted?: boolean;
  deletedDate?: string;
  group?: Group;
  id?: string;
  modifiedDate?: string;
  note?: string;
  queue?: Queue;
  read?: boolean;
  selfUri?: string;
  transcription?: string;
  user?: User;
}

export interface VoicemailMessageEntityListing {
  entities?: VoicemailMessage[];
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

export interface VoicemailOrganizationPolicy {
  alertTimeoutSeconds?: number;
  disableEmailPii?: boolean;
  enabled?: boolean;
  includeEmailTranscriptions?: boolean;
  interactiveResponseRequired?: boolean;
  maximumRecordingTimeSeconds?: number;
  modifiedDate?: string;
  pinConfiguration?: PINConfiguration;
  pinRequired?: boolean;
  sendEmailNotifications?: boolean;
  voicemailExtension?: string;
}

export interface VoicemailRetentionPolicy {
  numberOfDays?: number;
  voicemailRetentionPolicyType?: "RETAIN_INDEFINITELY" | "RETAIN_WITH_TTL" | "IMMEDIATE_DELETE";
}

export interface VoicemailSearchCriteria {
  dateFormat?: string;
  endValue?: string;
  fields?: string[];
  group?: VoicemailSearchCriteria[];
  operator?: "AND" | "OR" | "NOT";
  startValue?: string;
  type: "EXACT" | "STARTS_WITH" | "CONTAINS" | "REGEX" | "TERM" | "TERMS" | "REQUIRED_FIELDS" | "MATCH_ALL" | "DATE_RANGE";
  value?: string;
  values?: string[];
}

export interface VoicemailSearchRequest {
  expand?: string[];
  pageNumber?: number;
  pageSize?: number;
  query?: VoicemailSearchCriteria[];
  sort?: SearchSort[];
  sortBy?: string;
  sortOrder?: "ASC" | "DESC" | "SCORE";
}

export interface VoicemailUserPolicy {
  alertTimeoutSeconds?: number;
  enabled?: boolean;
  modifiedDate?: string;
  pin?: string;
  sendEmailNotifications?: boolean;
}

export interface VoicemailsSearchResponse {
  currentPage?: string;
  nextPage?: string;
  pageCount: number;
  pageNumber: number;
  pageSize: number;
  previousPage?: string;
  results: VoicemailMessage[];
  total: number;
  types: string[];
}

export interface WorkPlanBidRanks {
  biddingTieBreaker?: string;
  id?: string;
  selfUri?: string;
  workPlanBiddingPerformance?: number;
}

export interface Wrapup {
  code?: string;
  durationSeconds?: number;
  endTime?: string;
  name?: string;
  notes?: string;
  provisional?: boolean;
  tags?: string[];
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

export interface deleteVoicemailMessageOptions {
  signal?: AbortSignal;
}
export declare function deleteVoicemailMessage(
  client: GenesysPKCEClient,
  messageId: string,
  options?: deleteVoicemailMessageOptions
): Promise<void>;

export interface deleteVoicemailMessagesOptions {
  signal?: AbortSignal;
}
export declare function deleteVoicemailMessages(
  client: GenesysPKCEClient,
  options?: deleteVoicemailMessagesOptions
): Promise<void>;

export interface getVoicemailGroupMailboxOptions {
  signal?: AbortSignal;
}
export declare function getVoicemailGroupMailbox(
  client: GenesysPKCEClient,
  groupId: string,
  options?: getVoicemailGroupMailboxOptions
): Promise<VoicemailMailboxInfo>;

export interface getVoicemailGroupMessagesOptions {
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function getVoicemailGroupMessages(
  client: GenesysPKCEClient,
  groupId: string,
  options?: getVoicemailGroupMessagesOptions
): Promise<VoicemailMessageEntityListing>;

export declare function getVoicemailGroupMessagesAllPages(
  client: GenesysPKCEClient,
  groupId: string,
  options?: getVoicemailGroupMessagesOptions
): Promise<VoicemailMessage[]>;

export interface getVoicemailGroupPolicyOptions {
  signal?: AbortSignal;
}
export declare function getVoicemailGroupPolicy(
  client: GenesysPKCEClient,
  groupId: string,
  options?: getVoicemailGroupPolicyOptions
): Promise<VoicemailGroupPolicy>;

export interface getVoicemailMailboxOptions {
  signal?: AbortSignal;
}
export declare function getVoicemailMailbox(
  client: GenesysPKCEClient,
  options?: getVoicemailMailboxOptions
): Promise<VoicemailMailboxInfo>;

export interface getVoicemailMeMailboxOptions {
  signal?: AbortSignal;
}
export declare function getVoicemailMeMailbox(
  client: GenesysPKCEClient,
  options?: getVoicemailMeMailboxOptions
): Promise<VoicemailMailboxInfo>;

export interface getVoicemailMeMessagesOptions {
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function getVoicemailMeMessages(
  client: GenesysPKCEClient,
  options?: getVoicemailMeMessagesOptions
): Promise<VoicemailMessageEntityListing>;

export declare function getVoicemailMeMessagesAllPages(
  client: GenesysPKCEClient,
  options?: getVoicemailMeMessagesOptions
): Promise<VoicemailMessage[]>;

export interface getVoicemailMePolicyOptions {
  signal?: AbortSignal;
}
export declare function getVoicemailMePolicy(
  client: GenesysPKCEClient,
  options?: getVoicemailMePolicyOptions
): Promise<VoicemailUserPolicy>;

export interface getVoicemailMessageOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getVoicemailMessage(
  client: GenesysPKCEClient,
  messageId: string,
  options?: getVoicemailMessageOptions
): Promise<VoicemailMessage>;

export interface getVoicemailMessageMediaOptions {
  formatId?: string;
  signal?: AbortSignal;
}
export declare function getVoicemailMessageMedia(
  client: GenesysPKCEClient,
  messageId: string,
  options?: getVoicemailMessageMediaOptions
): Promise<VoicemailMediaInfo>;

export interface getVoicemailMessagesOptions {
  ids?: string;
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getVoicemailMessages(
  client: GenesysPKCEClient,
  options?: getVoicemailMessagesOptions
): Promise<VoicemailMessageEntityListing>;

export interface getVoicemailPolicyOptions {
  signal?: AbortSignal;
}
export declare function getVoicemailPolicy(
  client: GenesysPKCEClient,
  options?: getVoicemailPolicyOptions
): Promise<VoicemailOrganizationPolicy>;

export interface getVoicemailQueueMessagesOptions {
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function getVoicemailQueueMessages(
  client: GenesysPKCEClient,
  queueId: string,
  options?: getVoicemailQueueMessagesOptions
): Promise<VoicemailMessageEntityListing>;

export declare function getVoicemailQueueMessagesAllPages(
  client: GenesysPKCEClient,
  queueId: string,
  options?: getVoicemailQueueMessagesOptions
): Promise<VoicemailMessage[]>;

export interface getVoicemailSearchOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getVoicemailSearch(
  client: GenesysPKCEClient,
  q64: string,
  options?: getVoicemailSearchOptions
): Promise<VoicemailsSearchResponse>;

export interface getVoicemailUserMailboxOptions {
  signal?: AbortSignal;
}
export declare function getVoicemailUserMailbox(
  client: GenesysPKCEClient,
  userId: string,
  options?: getVoicemailUserMailboxOptions
): Promise<VoicemailMailboxInfo>;

export interface getVoicemailUserMessagesOptions {
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function getVoicemailUserMessages(
  client: GenesysPKCEClient,
  userId: string,
  options?: getVoicemailUserMessagesOptions
): Promise<VoicemailMessageEntityListing>;

export declare function getVoicemailUserMessagesAllPages(
  client: GenesysPKCEClient,
  userId: string,
  options?: getVoicemailUserMessagesOptions
): Promise<VoicemailMessage[]>;

export interface getVoicemailUserpolicyOptions {
  signal?: AbortSignal;
}
export declare function getVoicemailUserpolicy(
  client: GenesysPKCEClient,
  userId: string,
  options?: getVoicemailUserpolicyOptions
): Promise<VoicemailUserPolicy>;

export interface patchVoicemailGroupPolicyOptions {
  signal?: AbortSignal;
}
export declare function patchVoicemailGroupPolicy(
  client: GenesysPKCEClient,
  groupId: string,
  body: VoicemailGroupPolicy,
  options?: patchVoicemailGroupPolicyOptions
): Promise<VoicemailGroupPolicy>;

export interface patchVoicemailMePolicyOptions {
  signal?: AbortSignal;
}
export declare function patchVoicemailMePolicy(
  client: GenesysPKCEClient,
  body: VoicemailUserPolicy,
  options?: patchVoicemailMePolicyOptions
): Promise<VoicemailUserPolicy>;

export interface patchVoicemailMessageOptions {
  signal?: AbortSignal;
}
export declare function patchVoicemailMessage(
  client: GenesysPKCEClient,
  messageId: string,
  body: VoicemailMessage,
  options?: patchVoicemailMessageOptions
): Promise<VoicemailMessage>;

export interface patchVoicemailUserpolicyOptions {
  signal?: AbortSignal;
}
export declare function patchVoicemailUserpolicy(
  client: GenesysPKCEClient,
  userId: string,
  body: VoicemailUserPolicy,
  options?: patchVoicemailUserpolicyOptions
): Promise<VoicemailUserPolicy>;

export interface postVoicemailMessagesOptions {
  signal?: AbortSignal;
}
export declare function postVoicemailMessages(
  client: GenesysPKCEClient,
  body: CopyVoicemailMessage,
  options?: postVoicemailMessagesOptions
): Promise<VoicemailMessage>;

export interface postVoicemailSearchOptions {
  signal?: AbortSignal;
}
export declare function postVoicemailSearch(
  client: GenesysPKCEClient,
  body: VoicemailSearchRequest,
  options?: postVoicemailSearchOptions
): Promise<VoicemailsSearchResponse>;

export interface putVoicemailMessageOptions {
  signal?: AbortSignal;
}
export declare function putVoicemailMessage(
  client: GenesysPKCEClient,
  messageId: string,
  body: VoicemailMessage,
  options?: putVoicemailMessageOptions
): Promise<VoicemailMessage>;

export interface putVoicemailPolicyOptions {
  signal?: AbortSignal;
}
export declare function putVoicemailPolicy(
  client: GenesysPKCEClient,
  body: VoicemailOrganizationPolicy,
  options?: putVoicemailPolicyOptions
): Promise<VoicemailOrganizationPolicy>;

export interface putVoicemailUserpolicyOptions {
  signal?: AbortSignal;
}
export declare function putVoicemailUserpolicy(
  client: GenesysPKCEClient,
  userId: string,
  body: VoicemailUserPolicy,
  options?: putVoicemailUserpolicyOptions
): Promise<VoicemailUserPolicy>;

