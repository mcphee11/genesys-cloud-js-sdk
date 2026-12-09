import type { GenesysPKCEClient } from './client.min.js';

export interface Actions {
  skillsToRemove?: SkillsToRemove[];
}

export interface ActivationTrigger {
  intentId?: string;
  intentName?: string;
  triggerDate?: string;
  triggerType?: "Intent" | "ConversationStart" | "Sentiment" | "ConversationTransfer" | "ConsultJoin";
}

export interface AcwSettings {
  timeoutMs?: number;
  wrapupPrompt?: "MANDATORY" | "OPTIONAL" | "MANDATORY_TIMEOUT" | "MANDATORY_FORCED_TIMEOUT" | "AGENT_REQUESTED";
}

export interface AdditionalMessage {
  mediaIds?: string[];
  messagingTemplate?: SendMessagingTemplateRequest;
  textBody: string;
}

export interface AdditionalSocialMediaMessage {
  inReplyToMessageId: string;
  mediaIds?: string[];
  textBody?: string;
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

export interface AfterCallWorkUpdate {
  afterCallWorkRequired: boolean;
}

export interface AgentAction {
  agentAction: "Ticked" | "Unticked";
  id: string;
  name: string;
  selfUri?: string;
}

export interface AgentActionPayload {
  afterCallWork?: boolean;
  checklistItems: AgentAction[];
}

export interface AgentChecklistInfo {
  checklistItems: ChecklistItem[];
  id: string;
  name: string;
  selfUri?: string;
}

export interface AgentChecklistResponse {
  activationTriggers?: ActivationTrigger[];
  agentId?: string;
  assistantId?: string;
  checklistItems: ChecklistItem[];
  direction?: "Inbound" | "Outbound";
  errorCode?: string;
  errorMessage?: string;
  evaluationFinalizedDate?: string;
  evaluationFinalizedWithAcwDate?: string;
  evaluationLastModifiedDate?: string;
  evaluationStartDate?: string;
  exitReason?: string;
  id: string;
  language: string;
  mediaType?: "Voice" | "Message" | "Email";
  name: string;
  participantId?: string;
  preview?: boolean;
  queueId?: string;
  selfUri?: string;
  status: "EvaluationStarted" | "EvaluationInProgress" | "EvaluationFinalized" | "EvaluationFinalizedWithAcw";
  success?: boolean;
}

export interface AgentChecklistResponseList {
  entities?: AgentChecklistResponse[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface AgentOwnedRouting {
  enableAgentOwnedCallbacks?: boolean;
  maxOwnedCallbackDelayHours?: number;
  maxOwnedCallbackHours?: number;
}

export interface AgentlessEmailSendRequestDto {
  conversationId?: string;
  fromAddress: EmailAddress;
  htmlBody?: string;
  replyToAddress?: EmailAddress;
  senderType: "Outbound";
  subject?: string;
  textBody?: string;
  toAddresses: EmailAddress[];
}

export interface AgentlessEmailSendResponseDto {
  conversationId: string;
  dateCreated: string;
  fromAddress: EmailAddress;
  id?: string;
  replyToAddress?: EmailAddress;
  selfUri?: string;
  senderType: "Outbound";
  subject?: string;
  toAddresses: EmailAddress[];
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

export interface AppleAuthentication {
  oauthClientId?: string;
  oauthClientSecret?: string;
  oauthScope?: string;
  oauthTokenUrl?: string;
}

export interface AppleIMessageApp {
  applicationId: string;
  applicationName: string;
  bundleId: string;
}

export interface AppleIdentityResolutionConfig {
  division?: WritableStarrableDivision;
  resolveIdentities: boolean;
  selfUri?: string;
}

export interface AppleIntegration {
  appleAuthentication?: AppleAuthentication;
  appleIMessageApp?: AppleIMessageApp;
  applePay?: ApplePay;
  businessName?: string;
  createError?: ErrorBody;
  createStatus?: "Initiated" | "Completed" | "Error";
  createdBy?: DomainEntityRef;
  dateCreated?: string;
  dateModified?: string;
  id: string;
  identityResolution?: AppleIdentityResolutionConfig;
  logoUrl?: string;
  messagesForBusinessId: string;
  messagingSetting?: MessagingSettingReference;
  modifiedBy?: DomainEntityRef;
  name: string;
  recipient?: DomainEntityRef;
  selfUri?: string;
  status?: string;
  supportedContent?: SupportedContentReference;
}

export interface AppleIntegrationEntityListing {
  entities?: AppleIntegration[];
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

export interface AppleIntegrationRequest {
  appleAuthentication?: AppleAuthentication;
  appleIMessageApp?: AppleIMessageApp;
  applePay?: ApplePay;
  businessName?: string;
  id?: string;
  logoUrl?: string;
  messagesForBusinessId: string;
  messagingSetting?: MessagingSettingRequestReference;
  name: string;
  selfUri?: string;
  supportedContent?: SupportedContentReference;
}

export interface AppleIntegrationUpdateRequest {
  appleAuthentication?: AppleAuthentication;
  appleIMessageApp?: AppleIMessageApp;
  applePay?: ApplePay;
  businessName?: string;
  id?: string;
  logoUrl?: string;
  messagingSetting?: MessagingSettingRequestReference;
  name?: string;
  selfUri?: string;
  supportedContent?: SupportedContentReference;
}

export interface AppleOpaqueId {
  value?: string;
}

export interface ApplePay {
  domainName: string;
  fallbackUrl?: string;
  merchantId: string;
  orderTrackingUrl?: string;
  paymentCapabilities: string[];
  paymentCertificateCredentialId: string;
  paymentGatewayUrl: string;
  paymentMethodUpdateUrl?: string;
  shippingContactUpdateUrl?: string;
  shippingMethodUpdateUrl?: string;
  storeName: string;
  supportedPaymentNetworks: string[];
}

export interface ArrayNode {
}

export interface Article {
  confidence?: number;
  metadata?: Record<string, MetadataAttribute>;
  snippets?: string[];
  title?: string;
  uri?: string;
  variations?: AddressableEntityRef[];
  version?: AddressableEntityRef;
}

export interface AssignedWrapupCode {
  code?: string;
  durationSeconds?: number;
  endTime?: string;
  notes?: string;
  tags?: string[];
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

export interface BulkCallbackDisconnectRequest {
  callbackDisconnectIdentifiers: CallbackDisconnectIdentifier[];
}

export interface BulkCallbackPatchRequest {
  patchCallbackRequests: PatchCallbackRequest[];
}

export interface BulkCallbackPatchResponse {
  errorCount?: number;
  errorIndexes?: number[];
  results?: BulkResult[];
}

export interface BulkError {
  code?: string;
  message?: string;
}

export interface BulkResult {
  entity?: Record<string, unknown>;
  error?: BulkError;
}

export interface Bullseye {
  rings?: Ring[];
}

export interface CachedMediaItem {
  contentLengthBytes?: number;
  dateCreated?: string;
  dateExpires?: string;
  downloadUrl?: string;
  id?: string;
  mediaType?: string;
  selfUri?: string;
  url?: string;
}

export interface CachedMediaItemEntityListing {
  entities?: CachedMediaItem[];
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

export interface CallCommand {
  callNumber: string;
  phoneColumn?: string;
}

export interface CallConversation {
  divisions?: ConversationDivisionMembership[];
  id?: string;
  inactivityTimeout?: string;
  maxParticipants?: number;
  name?: string;
  otherMediaUris?: string[];
  participants?: CallMediaParticipant[];
  recentTransfers?: TransferResponse[];
  recordingState?: "none" | "active" | "paused";
  securePause?: boolean;
  selfUri?: string;
  utilizationLabelId?: string;
}

export interface CallConversationEntityListing {
  entities?: CallConversation[];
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

export interface CallHistoryConversation {
  direction?: "inbound" | "outbound";
  hadCobrowse?: boolean;
  hadScreenShare?: boolean;
  id?: string;
  missedCall?: boolean;
  name?: string;
  participants?: CallHistoryParticipant[];
  selfUri?: string;
  startTime?: string;
  wasCallback?: boolean;
  wasConference?: boolean;
  wasOutboundCampaign?: boolean;
  wentToVoicemail?: boolean;
}

export interface CallHistoryConversationEntityListing {
  entities?: CallHistoryConversation[];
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

export interface CallHistoryParticipant {
  address?: string;
  ani?: string;
  didInteract?: boolean;
  direction?: "inbound" | "outbound";
  disconnectType?: string;
  dnis?: string;
  endTime?: string;
  externalContact?: ExternalContact;
  externalOrganization?: ExternalOrganization;
  flaggedReason?: "general";
  group?: Group;
  id?: string;
  name?: string;
  outboundCampaign?: Campaign;
  purpose?: string;
  queue?: Queue;
  sipResponseCodes?: number[];
  startTime?: string;
  user?: User;
}

export interface CallMediaParticipant {
  address?: string;
  alertingTimeoutMs?: number;
  ani?: string;
  attributes?: Record<string, string>;
  bargedParticipantId?: string;
  bargedTime?: string;
  clientIpAddress?: string;
  coachedParticipantId?: string;
  confined?: boolean;
  connectedTime?: string;
  consultParticipantId?: string;
  conversationRoutingData?: ConversationRoutingData;
  direction?: "inbound" | "outbound";
  disconnectType?: string;
  disposition?: Disposition;
  dnis?: string;
  documentId?: string;
  endAcwTime?: string;
  endTime?: string;
  errorInfo?: ErrorInfo;
  externalContact?: DomainEntityRef;
  externalContactInitialDivisionId?: string;
  externalOrganization?: DomainEntityRef;
  faxStatus?: FaxStatus;
  flaggedReason?: "general";
  group?: DomainEntityRef;
  held?: boolean;
  id?: string;
  journeyContext?: JourneyContext;
  mediaRoles?: string[];
  monitoredParticipantId?: string;
  muted?: boolean;
  name?: string;
  parkTime?: string;
  peer?: string;
  provider?: string;
  purpose?: string;
  queue?: DomainEntityRef;
  recordersState?: RecordersState;
  recording?: boolean;
  recordingState?: "none" | "active" | "paused";
  resumeTime?: string;
  script?: DomainEntityRef;
  securePause?: boolean;
  startAcwTime?: string;
  startAlertingTime?: string;
  startHoldTime?: string;
  startTime?: string;
  state?: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "converting" | "uploading" | "transmitting" | "parked" | "none";
  team?: DomainEntityRef;
  transferSource?: string;
  user?: DomainEntityRef;
  uuiData?: string;
  wrapup?: Wrapup;
  wrapupPrompt?: string;
  wrapupRequired?: boolean;
  wrapupSkipped?: boolean;
  wrapupTimeoutMs?: number;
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

export interface CallbackConversation {
  divisions?: ConversationDivisionMembership[];
  id?: string;
  inactivityTimeout?: string;
  name?: string;
  otherMediaUris?: string[];
  participants?: CallbackMediaParticipant[];
  recentTransfers?: TransferResponse[];
  selfUri?: string;
  utilizationLabelId?: string;
}

export interface CallbackConversationEntityListing {
  entities?: CallbackConversation[];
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

export interface CallbackDisconnectIdentifier {
  callbackId: string;
  conversationId: string;
}

export interface CallbackIdentifier {
  id: string;
  type: "ACD" | "EXTERNAL" | "DIALER";
}

export interface CallbackMediaParticipant {
  address?: string;
  alertingTimeoutMs?: number;
  attributes?: Record<string, string>;
  automatedCallbackConfigId?: string;
  callbackNumbers?: string[];
  callbackScheduledTime?: string;
  callbackUserName?: string;
  clientIpAddress?: string;
  connectedTime?: string;
  conversationRoutingData?: ConversationRoutingData;
  direction?: "inbound" | "outbound";
  disconnectType?: string;
  endAcwTime?: string;
  endTime?: string;
  errorInfo?: ErrorInfo;
  externalCampaign?: boolean;
  externalContact?: DomainEntityRef;
  externalContactInitialDivisionId?: string;
  externalOrganization?: DomainEntityRef;
  flaggedReason?: "general";
  held?: boolean;
  id?: string;
  journeyContext?: JourneyContext;
  mediaRoles?: string[];
  name?: string;
  outboundPreview?: DialerPreview;
  parkTime?: string;
  peer?: string;
  provider?: string;
  purpose?: string;
  queue?: DomainEntityRef;
  resumeTime?: string;
  script?: DomainEntityRef;
  skipEnabled?: boolean;
  startAcwTime?: string;
  startAlertingTime?: string;
  startHoldTime?: string;
  startTime?: string;
  state?: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "converting" | "uploading" | "transmitting" | "parked" | "none";
  team?: DomainEntityRef;
  timeoutSeconds?: number;
  user?: DomainEntityRef;
  voicemail?: Voicemail;
  wrapup?: Wrapup;
  wrapupPrompt?: string;
  wrapupRequired?: boolean;
  wrapupSkipped?: boolean;
  wrapupTimeoutMs?: number;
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

export interface Campaign {
  abandonRate?: number;
  agentOwnedColumn?: string;
  alwaysRunning?: boolean;
  callAnalysisLanguage?: string;
  callAnalysisResponseSet?: DomainEntityRef;
  callableTimeSet?: DomainEntityRef;
  callbackAutoAnswer?: boolean;
  callerAddress: string;
  callerName: string;
  campaignStatus?: "on" | "stopping" | "off" | "complete" | "invalid" | "forced_off" | "forced_stopping";
  contactList: DomainEntityRef;
  contactListFilters?: DomainEntityRef[];
  contactSort?: ContactSort;
  contactSorts?: ContactSort[];
  dateCreated?: string;
  dateModified?: string;
  diagnosticsSettings?: DiagnosticsSettings;
  dialingMode: "agentless" | "preview" | "power" | "predictive" | "progressive" | "external";
  division?: DomainEntityRef;
  dncLists?: DomainEntityRef[];
  dynamicContactQueueingSettings?: DynamicContactQueueingSettings;
  dynamicLineBalancingSettings?: DynamicLineBalancingSettings;
  edgeGroup?: DomainEntityRef;
  errors?: RestErrorDetail[];
  id?: string;
  maxCallsPerAgent?: number;
  maxCallsPerAgentDecimal?: number;
  name: string;
  noAnswerTimeout?: number;
  outboundLineCount?: number;
  phoneColumns: PhoneColumn[];
  preciseDialingEnabled?: boolean;
  previewAutoEnd?: boolean;
  previewTimeOutSeconds?: number;
  priority?: number;
  queue?: DomainEntityRef;
  ruleSets?: DomainEntityRef[];
  script?: DomainEntityRef;
  selfUri?: string;
  site?: DomainEntityRef;
  skillColumns?: string[];
  skipPreviewDisabled?: boolean;
  version?: number;
}

export interface CannedResponseLibraries {
  libraryIds?: string[];
  mode?: "All" | "SelectedOnly" | "None";
}

export interface CardParameters {
  bodyParameters?: TemplateParameter[];
  buttonUrlParameters?: TemplateParameter[];
  index?: number;
}

export interface CarouselParameters {
  cardParameters?: CardParameters[];
}

export interface Chat {
  jabberId?: string;
}

export interface ChecklistActivationPayload {
  activationTriggerType: "Intent" | "ConversationStart" | "Sentiment" | "ConversationTransfer" | "ConsultJoin";
  agentId?: string;
  assistantId?: string;
  direction?: "Inbound" | "Outbound";
  intentId?: string;
  intentName?: string;
  language: string;
  mediaType?: "Voice" | "Message" | "Email";
  participantId?: string;
  preview?: boolean;
  queueId?: string;
}

export interface ChecklistFinalizePayload {
  exitReason: string;
  preview?: boolean;
}

export interface ChecklistInferenceJobCreationResponse {
  jobId?: string;
  message?: string;
}

export interface ChecklistInferenceJobPayload {
  conversationContext: ConversationContext[];
  preview?: boolean;
}

export interface ChecklistInferenceJobResponse {
  agentChecklistInfo?: AgentChecklistInfo;
  agentId?: string;
  assistantId?: string;
  direction?: "Inbound" | "Outbound";
  error?: ErrorInfo;
  id: string;
  jobEndTime?: string;
  jobStartTime?: string;
  language?: string;
  mediaType?: "Voice" | "Message" | "Email";
  participantId?: string;
  preview?: boolean;
  queueId?: string;
  selfUri?: string;
  status: "Processing" | "Error" | "Complete";
}

export interface ChecklistItem {
  automatedCheckEnabled?: boolean;
  dateLastModifiedByAgent?: string;
  dateLastModifiedByModel?: string;
  description?: string;
  exactPhraseMatch?: boolean;
  id: string;
  important?: boolean;
  lastModifiedInAcw?: boolean;
  name: string;
  selfUri?: string;
  stateFromAgent?: "Ticked" | "Unticked";
  stateFromModel?: "Ticked" | "Unticked";
}

export interface CobrowseConversation {
  divisions?: ConversationDivisionMembership[];
  id?: string;
  inactivityTimeout?: string;
  name?: string;
  otherMediaUris?: string[];
  participants?: CobrowseMediaParticipant[];
  recentTransfers?: TransferResponse[];
  selfUri?: string;
  utilizationLabelId?: string;
}

export interface CobrowseConversationEntityListing {
  entities?: CobrowseConversation[];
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

export interface CobrowseMediaParticipant {
  address?: string;
  alertingTimeoutMs?: number;
  attributes?: Record<string, string>;
  cobrowseRole?: string;
  cobrowseSessionId?: string;
  connectedTime?: string;
  controlling?: string[];
  conversationRoutingData?: ConversationRoutingData;
  direction?: "inbound" | "outbound";
  disconnectType?: string;
  endAcwTime?: string;
  endTime?: string;
  errorInfo?: ErrorInfo;
  externalContact?: DomainEntityRef;
  externalContactInitialDivisionId?: string;
  externalOrganization?: DomainEntityRef;
  flaggedReason?: "general";
  held?: boolean;
  id?: string;
  journeyContext?: JourneyContext;
  mediaRoles?: string[];
  name?: string;
  parkTime?: string;
  peer?: string;
  provider?: string;
  providerEventTime?: string;
  purpose?: string;
  queue?: DomainEntityRef;
  resumeTime?: string;
  script?: DomainEntityRef;
  startAcwTime?: string;
  startAlertingTime?: string;
  startHoldTime?: string;
  startTime?: string;
  state?: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "converting" | "uploading" | "transmitting" | "parked" | "none";
  team?: DomainEntityRef;
  user?: DomainEntityRef;
  viewerUrl?: string;
  wrapup?: Wrapup;
  wrapupPrompt?: string;
  wrapupRequired?: boolean;
  wrapupSkipped?: boolean;
  wrapupTimeoutMs?: number;
}

export interface CobrowseWebMessagingSession {
  communicationType?: "Call" | "Message" | "Unknown";
  dateOfferEnds?: string;
  id?: string;
  joinCode?: string;
  name?: string;
  selfUri?: string;
  websocketUrl?: string;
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

export interface ConsultTransfer {
  agentIndicatedAddress?: string;
  consultingUserId?: string;
  destination: Destination;
  speakTo: "DESTINATION" | "OBJECT" | "BOTH" | "CONFERENCE";
}

export interface ConsultTransferResponse {
  destinationParticipantId: string;
}

export interface ConsultTransferToAddress {
  address?: string;
  agentIndicatedAddress?: string;
  consultingUserId?: string;
  speakTo: "DESTINATION" | "OBJECT" | "BOTH" | "CONFERENCE";
}

export interface ConsultTransferToAgent {
  agentIndicatedAddress?: string;
  consultingUserId?: string;
  speakTo: "DESTINATION" | "OBJECT" | "BOTH" | "CONFERENCE";
  userDisplayName?: string;
  userId?: string;
}

export interface ConsultTransferToExternal {
  address?: string;
  agentIndicatedAddress?: string;
  consultingUserId?: string;
  speakTo: "DESTINATION" | "OBJECT" | "BOTH" | "CONFERENCE";
}

export interface ConsultTransferToExternalContact {
  agentIndicatedAddress?: string;
  consultingUserId?: string;
  contactId: string;
  phoneType: "WorkPhone" | "CellPhone" | "HomePhone" | "OtherPhone";
  speakTo: "DESTINATION" | "OBJECT" | "BOTH" | "CONFERENCE";
}

export interface ConsultTransferToQueue {
  consultingUserId?: string;
  queueId?: string;
  queueName?: string;
  speakTo: "DESTINATION" | "OBJECT" | "BOTH" | "CONFERENCE";
}

export interface ConsultTransferUpdate {
  consultingUserId?: string;
  speakTo: "DESTINATION" | "OBJECT" | "BOTH" | "CONFERENCE";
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

export interface ContactSort {
  direction?: "ASC" | "DESC";
  fieldName?: string;
  numeric?: boolean;
}

export interface ContentButtonResponse {
  id?: string;
  payload: string;
  text: string;
  type: "Button" | "QuickReply" | "DatePicker";
}

export interface ContentSetting {
  story?: StorySetting;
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

export interface ConversationAccessAttributesResponse {
  accessAttributes?: string[];
}

export interface ConversationAccessAttributesUpdate {
  accessAttributes?: string[];
}

export interface ConversationChannelMetadata {
  subType?: "None" | "GoogleBusinessProfile" | "RoadsideAssistance" | "YouTube";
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

export interface ConversationContentAttachment {
  contentSizeBytes?: number;
  filename?: string;
  id?: string;
  mediaType: "Image" | "Video" | "Audio" | "File" | "Link";
  mime?: string;
  sha256?: string;
  text?: string;
  url?: string;
}

export interface ConversationContentButtonResponse {
  originatingMessageId?: string;
  payload: string;
  text: string;
  type?: "Button" | "QuickReply" | "DatePicker" | "ListPicker" | "Form";
}

export interface ConversationContentCard {
  actions: ConversationContentCardAction[];
  defaultAction?: ConversationContentCardAction;
  description?: string;
  image?: string;
  title: string;
  video?: string;
}

export interface ConversationContentCardAction {
  payload?: string;
  text?: string;
  type?: "Link" | "Postback" | "Unknown";
  url?: string;
}

export interface ConversationContentCarousel {
  cards: ConversationContentCard[];
}

export interface ConversationContentDatePicker {
  availableTimes?: ConversationContentDatePickerAvailableTime[];
  dateDisplayFormat?: "dayMonthYear" | "monthDayYear" | "yearMonthDay";
  dateMaximum?: string;
  dateMinimum?: string;
  id?: string;
  imageUrl?: string;
  location?: ConversationContentLocation;
  subtitle?: string;
  title?: string;
}

export interface ConversationContentDatePickerAvailableTime {
  dateTime?: string;
  duration?: number;
}

export interface ConversationContentForm {
  cannedResponseId: string;
  formPages?: ConversationFormPage[];
  introduction?: ConversationContentIntroduction;
  originatingMessageId?: string;
  receivedMessage?: ConversationContentReceivedReplyMessage;
  replyMessage?: ConversationContentReceivedReplyMessage;
  response?: ConversationFormResponseComponent[];
  showSummary?: boolean;
}

export interface ConversationContentInput {
  autoCompleteType?: string;
  id?: string;
  isMultipleLine: boolean;
  isRequired: boolean;
  keyboardType?: "Default" | "NumberPunctuation" | "Number" | "Phone" | "Email" | "Decimal" | "Websearch" | "URL";
  placeholderText?: string;
  subtitle?: string;
  title?: string;
}

export interface ConversationContentInteractiveApplication {
  name?: string;
  receivedMessage?: ConversationContentReceivedReplyMessage;
  replyMessage?: ConversationContentReceivedReplyMessage;
  url?: string;
}

export interface ConversationContentIntroduction {
  buttonText: string;
  imageUrl?: string;
  subtitle?: string;
  title: string;
}

export interface ConversationContentLineItem {
  description?: string;
  identifier?: string;
  name: string;
  price: number;
}

export interface ConversationContentListPicker {
  id?: string;
  receivedMessage?: ConversationContentReceivedReplyMessage;
  replyMessage?: ConversationContentReceivedReplyMessage;
  sections?: ConversationContentListPickerSection[];
}

export interface ConversationContentListPickerItem {
  id?: string;
  imageUrl?: string;
  subtitle?: string;
  title?: string;
}

export interface ConversationContentListPickerSection {
  items?: ConversationContentListPickerItem[];
  multipleSelection?: boolean;
  title?: string;
}

export interface ConversationContentLocation {
  address?: string;
  latitude?: number;
  longitude?: number;
  text?: string;
  url?: string;
}

export interface ConversationContentNotificationResponse {
  notificationStatus: "Accepted" | "Declined";
  notificationText?: string;
  originatingMessageId: string;
  referenceId?: string;
}

export interface ConversationContentNotificationTemplate {
  body: ConversationNotificationTemplateBody;
  buttons?: ConversationNotificationTemplateButton[];
  footer?: ConversationNotificationTemplateFooter;
  header?: ConversationNotificationTemplateHeader;
  id?: string;
  language?: string;
}

export interface ConversationContentPaymentRequest {
  countryCode: string;
  currencyCode: string;
  lineItems?: ConversationContentLineItem[];
  orderTotal: number;
  paymentPlatform: "ApplePay";
  receivedMessage?: ConversationContentReceivedReplyMessage;
  replyMessage?: ConversationContentReceivedReplyMessage;
  requiredContactFields?: ConversationContentRequiredContactField[];
  shippingOptions?: ConversationContentLineItem[];
}

export interface ConversationContentPaymentResponse {
  failureReason?: string;
  originatingMessageId: string;
  paymentStatus: "Completed" | "Failed";
}

export interface ConversationContentPush {
  deviceToken: string;
  deviceTokenId: string;
  deviceType: "Android" | "IOS";
  expiration: number;
  failedMessages: ConversationPushFailedMessageReferences[];
  notificationMessage: ConversationPushNotificationMessageLabel;
  pushProviderIntegration: ConversationPushProviderIntegration;
}

export interface ConversationContentQuickReply {
  action?: "Message";
  image?: string;
  payload: string;
  summaryText?: string;
  text: string;
}

export interface ConversationContentQuickReplyV2 {
  actions: ConversationContentQuickReply[];
  title: string;
}

export interface ConversationContentReaction {
  count: number;
  reactionType?: string;
}

export interface ConversationContentReceivedReplyMessage {
  buttonLabel?: string;
  header?: string;
  imageUrl?: string;
  subtitle?: string;
  title?: string;
}

export interface ConversationContentRequiredContactField {
  contactField: "Address" | "Name" | "Phone" | "Email";
}

export interface ConversationContentStory {
  replyToId?: string;
  type?: "Mention" | "Reply";
  url?: string;
}

export interface ConversationContentText {
  body: string;
  type?: "Text";
}

export interface ConversationContentWheelPicker {
  id?: string;
  items: ConversationContentWheelPickerItem[];
}

export interface ConversationContentWheelPickerItem {
  id: string;
  title: string;
  value?: string;
}

export interface ConversationContext {
  id: string;
  participant: "Internal" | "External";
  text: string;
}

export interface ConversationCustomAttributesSearchCriteria {
  dateFormat?: string;
  endValue?: string;
  fields?: string[];
  group?: ConversationCustomAttributesSearchCriteria[];
  operator?: "AND" | "OR" | "NOT";
  startValue?: string;
  type: "EXACT" | "REQUIRED_FIELDS" | "RANGE" | "DATE_RANGE" | "SIMPLE";
  value?: string;
  values?: string[];
}

export interface ConversationCustomAttributesSearchRequest {
  expand?: string[];
  pageNumber?: number;
  pageSize?: number;
  queryCustomAttributes?: ConversationCustomAttributesSearchCriteria[];
  queryReservedFields?: ConversationCustomAttributesSearchCriteria[];
  sort?: SearchSort[];
  sortBy?: string;
  sortOrder?: "ASC" | "DESC" | "SCORE";
}

export interface ConversationDataSchema {
  createdBy?: DomainEntityRef;
  dateCreated?: string;
  enabled?: boolean;
  id?: string;
  jsonSchema?: ConversationJsonSchemaDocument;
  selfUri?: string;
  version?: number;
}

export interface ConversationDataSchemaListing {
  entities?: ConversationDataSchema[];
  selfUri?: string;
  total?: number;
}

export interface ConversationDivisionMembership {
  division?: DomainEntityRef;
  entities?: DivisionEntityRef[];
}

export interface ConversationEditedInput {
  dateModified?: string;
  text?: string;
}

export interface ConversationEncryptionConfiguration {
  id?: string;
  keyConfigurationType: "KmsSymmetric" | "LocalKeyManager" | "Native" | "None";
  lastError?: ErrorBody;
  selfUri?: string;
  url: string;
}

export interface ConversationEncryptionConfigurationListing {
  entities?: ConversationEncryptionConfiguration[];
  selfUri?: string;
  total?: number;
}

export interface ConversationEnrichment {
  language?: ConversationEnrichmentLanguage;
  sentimentV2?: ConversationEnrichmentSentimentV2;
}

export interface ConversationEnrichmentLanguage {
  language: string;
}

export interface ConversationEnrichmentSentimentV2 {
  tag: "Unknown" | "Positive" | "Negative" | "Neutral";
}

export interface ConversationEntityListing {
  entities?: Conversation[];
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

export interface ConversationFormPage {
  pageComponents?: ConversationFormPageComponent[];
  subtitle: string;
  title: string;
}

export interface ConversationFormPageComponent {
  datePicker?: ConversationContentDatePicker;
  formComponentType?: "ListPicker" | "DatePicker" | "WheelPicker" | "Input";
  input?: ConversationContentInput;
  listPicker?: ConversationContentListPicker;
  wheelPicker?: ConversationContentWheelPicker;
}

export interface ConversationFormResponseComponent {
  component: ConversationFormResponseContent;
  id: string;
}

export interface ConversationFormResponseContent {
  buttonResponse?: ConversationContentButtonResponse;
  contentType?: "ButtonResponse";
}

export interface ConversationJsonSchemaDocument {
  $schema?: string;
  description?: string;
  properties?: Record<string, Record<string, unknown>>;
  required?: string[];
  title?: string;
}

export interface ConversationJsonSchemaRequest {
  $schema: string;
  description?: string;
  properties: Record<string, Record<string, unknown>>;
  required?: string[];
  title: string;
}

export interface ConversationMessageContent {
  attachment?: ConversationContentAttachment;
  buttonResponse?: ConversationContentButtonResponse;
  card?: ConversationContentCard;
  carousel?: ConversationContentCarousel;
  contentType: string;
  datePicker?: ConversationContentDatePicker;
  form?: ConversationContentForm;
  interactiveApplication?: ConversationContentInteractiveApplication;
  listPicker?: ConversationContentListPicker;
  location?: ConversationContentLocation;
  notificationResponse?: ConversationContentNotificationResponse;
  paymentRequest?: ConversationContentPaymentRequest;
  paymentResponse?: ConversationContentPaymentResponse;
  push?: ConversationContentPush;
  quickReply?: ConversationContentQuickReply;
  quickReplyV2?: ConversationContentQuickReplyV2;
  reactions?: ConversationContentReaction[];
  story?: ConversationContentStory;
  template?: ConversationContentNotificationTemplate;
  text?: ConversationContentText;
}

export interface ConversationMessageEvent {
  coBrowse?: ConversationEventCoBrowse;
  eventType: "CoBrowse" | "Typing" | "Presence" | "Video" | "Unknown";
  presence?: ConversationEventPresence;
  typing?: ConversationEventTyping;
  video?: ConversationEventVideo;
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

export interface ConversationMessagingChannel {
  dateDeleted?: string;
  dateModified?: string;
  from?: ConversationMessagingFromRecipient;
  id?: string;
  messageId?: string;
  platform?: "Twitter" | "Facebook" | "Instagram" | "Line" | "Whatsapp" | "WebMessaging" | "Open" | "Apple" | "Sms" | "LinkedIn";
  publicMetadata?: ConversationPublicMetadata;
  time?: string;
  to?: ConversationMessagingToRecipient;
  type?: "Public" | "Private";
}

export interface ConversationMessagingFromRecipient {
  additionalIds?: ConversationRecipientAdditionalIdentifier[];
  email?: string;
  externalContactDivisionId?: string;
  externalContactId?: string;
  firstName?: string;
  id: string;
  idType?: "Email" | "Phone" | "Opaque";
  image?: string;
  lastName?: string;
  nickname?: string;
}

export interface ConversationMessagingToRecipient {
  additionalIds?: ConversationRecipientAdditionalIdentifier[];
  email?: string;
  externalContactDivisionId?: string;
  externalContactId?: string;
  firstName?: string;
  id: string;
  idType?: "Email" | "Phone" | "Opaque" | "Topic";
  image?: string;
  lastName?: string;
  nickname?: string;
}

export interface ConversationNormalizedMessage {
  byoSmsIntegrationId?: string;
  channel?: ConversationMessagingChannel;
  content?: ConversationMessageContent[];
  direction?: "Inbound" | "Outbound";
  enrichment?: ConversationEnrichment;
  events?: ConversationMessageEvent[];
  id?: string;
  isFinalReceipt?: boolean;
  metadata?: Record<string, string>;
  originatingEntity?: "Human" | "Bot";
  reasons?: ConversationReason[];
  relatedMessages?: ConversationNormalizedMessage[];
  status?: "Sent" | "Delivered" | "Read" | "Failed" | "Published" | "Removed" | "Modified";
  text?: string;
  type: "Text" | "Structured" | "Receipt" | "Event" | "Message" | "Unknown";
}

export interface ConversationNotificationTemplateBody {
  parameters: ConversationNotificationTemplateParameter[];
  text?: string;
}

export interface ConversationNotificationTemplateButton {
  index: number;
  parameters?: ConversationNotificationTemplateParameter[];
  payload?: string;
  phoneNumber?: string;
  text?: string;
  type: "QuickReply" | "PhoneNumber" | "Url";
  url?: string;
}

export interface ConversationNotificationTemplateFooter {
  text?: string;
}

export interface ConversationNotificationTemplateHeader {
  media?: ConversationContentAttachment;
  parameters?: ConversationNotificationTemplateParameter[];
  text?: string;
  type: "Text" | "Media";
}

export interface ConversationNotificationTemplateParameter {
  name?: string;
  text: string;
}

export interface ConversationParticipantSearchCriteria {
  dateFormat?: string;
  endValue?: string;
  fields?: string[];
  group?: ConversationParticipantSearchCriteria[];
  operator?: "AND" | "OR" | "NOT";
  startValue?: string;
  type: "EXACT" | "DATE_RANGE";
  value?: string;
  values?: string[];
}

export interface ConversationParticipantSearchRequest {
  cursor?: string;
  query?: ConversationParticipantSearchCriteria[];
  returnFields?: string[];
  sort?: SearchSort[];
  sortBy?: string;
  sortOrder?: "ASC" | "DESC" | "SCORE";
}

export interface ConversationPublicMetadata {
  replyToId?: string;
  rootId?: string;
  url?: string;
}

export interface ConversationPushFailedMessageReferences {
  id: string;
}

export interface ConversationPushNotificationMessageLabel {
  body: string;
  title: string;
}

export interface ConversationPushProviderIntegration {
  id: string;
  provider: "FCM" | "APNS";
}

export interface ConversationQueueMediaSettings {
  alertingTimeoutSeconds?: number;
  autoAnswerAlertToneSeconds?: number;
  enableAutoAnswer?: boolean;
  manualAnswerAlertToneSeconds?: number;
}

export interface ConversationReason {
  code?: string;
  message: string;
}

export interface ConversationRecipientAdditionalIdentifier {
  type: "Deployment" | "Subject" | "Unknown" | "Topic" | "IngestionRule" | "IngestionRuleVersion" | "PhoneNumber" | "Bsuid" | "ParentBsuid" | "Username";
  value: string;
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

export interface ConversationSchemaUpdateRequest {
  enabled: boolean;
  jsonSchema: ConversationJsonSchemaRequest;
  version: number;
}

export interface ConversationSecureAttributes {
  attributes?: Record<string, string>;
  version?: number;
}

export interface ConversationSessionSummary {
  communication?: Entity;
  confidence?: number;
  dateCreated?: string;
  editedSummary?: ConversationEditedInput;
  followup?: ConversationSummaryFollowup;
  id?: string;
  labels?: ConversationSummaryLabel[];
  language?: string;
  lastEditedBy?: ConversationSummaryEditedBy;
  latestCommunication?: Entity;
  mediaType?: "Email" | "Call" | "Chat" | "Message" | "Webmessaging" | "Unknown";
  participants?: AddressableEntityRef[];
  predictedWrapupCodes?: ConversationSummaryWrapupCode[];
  queue?: AddressableEntityRef;
  reason?: ConversationSummaryReason;
  resolution?: ConversationSummaryResolution;
  status?: "Pending" | "Queued" | "Started" | "Completed" | "Error" | "Processing";
  summarySourceType?: "GenesysNativeService" | "ExternalService";
  text?: string;
  triggerSource?: ConversationSummaryTriggerSource;
  triggerType?: "OnDemand" | "AfterDisconnect";
}

export interface ConversationSummariesGetResponse {
  conversation?: AddressableEntityRef;
  sessionSummaries?: ConversationSessionSummary[];
  summary?: ConversationSummary;
}

export interface ConversationSummary {
  confidence?: number;
  dateCreated?: string;
  editedSummary?: ConversationEditedInput;
  followup?: ConversationSummaryFollowup;
  id?: string;
  labels?: ConversationSummaryLabel[];
  language?: string;
  lastEditedBy?: ConversationSummaryEditedBy;
  latestCommunication?: Entity;
  mediaType?: "Email" | "Call" | "Chat" | "Message" | "Webmessaging" | "Unknown";
  participants?: AddressableEntityRef[];
  predictedWrapupCodes?: ConversationSummaryWrapupCode[];
  queue?: AddressableEntityRef;
  reason?: ConversationSummaryReason;
  resolution?: ConversationSummaryResolution;
  status?: "Pending" | "Queued" | "Started" | "Completed" | "Error" | "Processing";
  summarySourceType?: "GenesysNativeService" | "ExternalService";
  text?: string;
  triggerSource?: ConversationSummaryTriggerSource;
  triggerType?: "OnDemand" | "AfterDisconnect";
}

export interface ConversationSummaryEditedBy {
  purpose?: "Unknown" | "Acd" | "Agent" | "Customer" | "Workflow";
  user?: AddressableEntityRef;
}

export interface ConversationSummaryFollowup {
  confidence?: number;
  description?: string;
  text?: string;
}

export interface ConversationSummaryLabel {
  description?: string;
  name?: string;
  type?: "Unknown" | "CustomerSetting";
}

export interface ConversationSummaryReason {
  confidence?: number;
  description?: string;
  text?: string;
}

export interface ConversationSummaryResolution {
  confidence?: number;
  description?: string;
  outcome?: string;
  text?: string;
}

export interface ConversationSummaryTriggerSource {
  sourceId?: string;
  sourceOutcome?: "Unknown" | "Contained" | "Transfer";
  sourceType?: "Unknown" | "AgentAssistant" | "Program" | "Flow" | "Copilot";
}

export interface ConversationSummaryWrapupCode {
  confidence?: number;
  description?: string;
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface ConversationTagsUpdate {
  externalTag: string;
}

export interface ConversationThreadingWindow {
  defaultTimeoutMinutes?: number;
  id?: string;
  settings: ConversationThreadingWindowSetting[];
}

export interface ConversationThreadingWindowSetting {
  messengerType: "sms" | "facebook" | "twitter" | "whatsapp" | "webmessaging" | "instagram" | "open" | "apple" | "linkedin";
  timeoutInMinutes: number;
}

export interface ConversationUser {
  id: string;
}

export interface ConversationUtilizationLabelUpdate {
  utilizationLabelId?: string;
}

export interface CopyAttachmentsRequest {
  attachments: Attachment[];
  sourceMessage: DomainEntityRef;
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

export interface CoverSheet {
  locale?: string;
  notes?: string;
}

export interface CreateCallRequest {
  agentIndicatedAddress?: string;
  attributes?: Record<string, string>;
  callFromQueueId?: string;
  callQueueId?: string;
  callUserId?: string;
  callerId?: string;
  callerIdName?: string;
  conversationIds?: string[];
  externalContactId?: string;
  label?: string;
  languageId?: string;
  participants?: Destination[];
  phoneNumber?: string;
  priority?: number;
  routingSkillExpression?: string;
  routingSkillsIds?: string[];
  uuiData?: string;
}

export interface CreateCallResponse {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface CreateCallbackCommand {
  callbackNumbers: string[];
  callbackScheduledTime?: string;
  callbackUserName?: string;
  callerId?: string;
  callerIdName?: string;
  countryCode?: string;
  customerFirstCallbackDeliveryMode?: "UseQueueSetting" | "UseAgentReservation" | "NoAgentReservation";
  data?: Record<string, string>;
  queueId?: string;
  routingData?: RoutingData;
  scriptId?: string;
  validateCallbackNumbers?: boolean;
}

export interface CreateCallbackOnConversationCommand {
  callbackNumbers: string[];
  callbackScheduledTime?: string;
  callbackUserName?: string;
  callerId?: string;
  callerIdName?: string;
  countryCode?: string;
  customerFirstCallbackDeliveryMode?: "UseQueueSetting" | "UseAgentReservation" | "NoAgentReservation";
  data?: Record<string, string>;
  queueId?: string;
  routingData?: RoutingData;
  scriptId?: string;
  validateCallbackNumbers?: boolean;
}

export interface CreateCallbackResponse {
  callbackIdentifiers: CallbackIdentifier[];
  conversation: DomainEntityRef;
  scheduleEvaluationResult?: "EvaluatedOpen" | "NotApplicable" | "NotFound" | "InvalidConfiguration" | "RateLimited" | "Unavailable" | "Timeout";
}

export interface CreateDraftRequest {
  draftType?: "Reply" | "ReplyAll" | "Forward";
  translation?: HistoryHeadersTranslation;
}

export interface CreateEmailRequest {
  attributes?: Record<string, string>;
  direction?: "OUTBOUND" | "INBOUND";
  externalContactId?: string;
  flowId?: string;
  fromAddress?: string;
  fromName?: string;
  htmlBody?: string;
  languageId?: string;
  priority?: number;
  provider: string;
  queueId?: string;
  skillExpression?: string;
  skillIds?: string[];
  subject?: string;
  textBody?: string;
  toAddress?: string;
  toName?: string;
  utilizationLabel?: string;
}

export interface CreateOutboundMessagingConversationRequest {
  externalContactId?: string;
  queueId: string;
  toAddress: string;
  toAddressMessengerType: "sms" | "open" | "whatsapp";
  useExistingConversation?: boolean;
  useUserFromAddress?: boolean;
}

export interface CreateOutboundMessagingConversationResponse {
  id?: string;
  selfUri?: string;
}

export interface CreateSecureSession {
  disconnect?: boolean;
  flowId: string;
  sourceParticipantId?: string;
  userData: string;
}

export interface CustomAttributes {
  conversationId?: string;
  customAttributes?: Record<string, Record<string, unknown>>;
  customAttributesTimestamps?: Record<string, string>;
  dateCreated?: string;
  dateModified?: string;
  divisions?: string[];
  id?: string;
  name?: string;
  schema?: ConversationDataSchema;
  selfUri?: string;
  version?: number;
}

export interface CustomAttributesBulkUpdateResponse {
  attributes?: CustomAttributes;
  errorMessage?: string;
  statusCode?: number;
}

export interface CustomAttributesBulkUpdateResponseMap {
  results?: Record<string, CustomAttributesBulkUpdateResponse>;
}

export interface CustomAttributesIdResponse {
  id?: string;
}

export interface CustomAttributesListing {
  results?: CustomAttributes[];
}

export interface CustomAttributesPatchRequest {
  customAttributes: Record<string, Record<string, unknown>>;
  divisions?: string[];
  id: string;
  version?: number;
}

export interface CustomAttributesUpdateRequest {
  customAttributes: Record<string, Record<string, unknown>>;
  divisions?: string[];
  id: string;
  schemaId?: string;
  version?: number;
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

export interface Destination {
  address?: string;
  name?: string;
  queueId?: string;
  userId?: string;
}

export interface Detail {
  entityId?: string;
  entityName?: string;
  errorCode?: string;
  fieldName?: string;
}

export interface DiagnosticsSettings {
  reportLowMaxCallsPerAgentAlert?: boolean;
}

export interface DialerPreview {
  callbackAutoAnswer?: boolean;
  campaignId?: string;
  contactId?: string;
  contactListId?: string;
  id?: string;
  phoneNumberColumns?: PhoneNumberColumn[];
}

export interface Digits {
  digits?: string;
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

export interface DraftManipulationRequest {
  draftType?: "Reply" | "ReplyAll" | "Forward";
  translate?: HistoryHeadersTranslation;
}

export interface DynamicContactQueueingSettings {
  filter?: boolean;
  sort?: boolean;
}

export interface DynamicLineBalancingSettings {
  enabled?: boolean;
  relativeWeight?: number;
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

export interface EmailConversation {
  divisions?: ConversationDivisionMembership[];
  id?: string;
  inactivityTimeout?: string;
  name?: string;
  otherMediaUris?: string[];
  participants?: EmailMediaParticipant[];
  recentTransfers?: TransferResponse[];
  selfUri?: string;
  utilizationLabelId?: string;
}

export interface EmailConversationEntityListing {
  entities?: EmailConversation[];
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

export interface EmailMediaParticipant {
  address?: string;
  alertingTimeoutMs?: number;
  attributes?: Record<string, string>;
  autoGenerated?: boolean;
  connectedTime?: string;
  conversationRoutingData?: ConversationRoutingData;
  direction?: "inbound" | "outbound";
  disconnectType?: string;
  draftAttachments?: Attachment[];
  endAcwTime?: string;
  endTime?: string;
  errorInfo?: ErrorInfo;
  externalContact?: DomainEntityRef;
  externalContactInitialDivisionId?: string;
  externalOrganization?: DomainEntityRef;
  flaggedReason?: "general";
  held?: boolean;
  id?: string;
  journeyContext?: JourneyContext;
  mediaRoles?: string[];
  messageId?: string;
  messagesSent?: number;
  name?: string;
  parkTime?: string;
  peer?: string;
  provider?: string;
  purpose?: string;
  queue?: DomainEntityRef;
  resumeTime?: string;
  script?: DomainEntityRef;
  spam?: boolean;
  startAcwTime?: string;
  startAlertingTime?: string;
  startHoldTime?: string;
  startTime?: string;
  state?: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "converting" | "uploading" | "transmitting" | "parked" | "none";
  subject?: string;
  team?: DomainEntityRef;
  user?: DomainEntityRef;
  wrapup?: Wrapup;
  wrapupPrompt?: string;
  wrapupRequired?: boolean;
  wrapupSkipped?: boolean;
  wrapupTimeoutMs?: number;
}

export interface EmailMediaSettings {
  alertingTimeoutSeconds?: number;
  allOutboundEmailAddresses?: QueueEmailAddress[];
  autoAnswerAlertToneSeconds?: number;
  enableAutoAnswer?: boolean;
  manualAnswerAlertToneSeconds?: number;
  serviceLevel?: ServiceLevel;
}

export interface EmailMessage {
  attachments?: Attachment[];
  bcc?: EmailAddress[];
  cc?: EmailAddress[];
  draftType?: "Reply" | "ReplyAll" | "Forward";
  emailSizeBytes?: number;
  from: EmailAddress;
  historyIncluded?: boolean;
  htmlBody?: string;
  id?: string;
  maxEmailSizeBytes?: number;
  name?: string;
  overrideHeaders?: HeaderEntry[];
  recipientWarnings?: RecipientWarning[];
  replyTo?: EmailAddress;
  selfUri?: string;
  state?: "Created" | "Ready" | "Edited";
  subject?: string;
  textBody: string;
  time?: string;
  to: EmailAddress[];
}

export interface EmailMessagePreview {
  attachments?: Attachment[];
  bcc?: EmailAddress[];
  cc?: EmailAddress[];
  draftType?: "Reply" | "ReplyAll" | "Forward";
  emailSizeBytes?: number;
  from: EmailAddress;
  historyIncluded?: boolean;
  id?: string;
  maxEmailSizeBytes?: number;
  name?: string;
  recipientWarnings?: RecipientWarning[];
  replyTo?: EmailAddress;
  selfUri?: string;
  state?: "Created" | "Ready" | "Edited";
  subject?: string;
  textBodyPreview?: string;
  time?: string;
  to: EmailAddress[];
}

export interface EmailMessagePreviewListing {
  entities?: EmailMessagePreview[];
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

export interface EmailMessageReply {
  attachments?: Attachment[];
  bcc?: EmailAddress[];
  cc?: EmailAddress[];
  emailSizeBytes?: number;
  from: EmailAddress;
  historyIncluded?: boolean;
  htmlBody?: string;
  maxEmailSizeBytes?: number;
  recipientWarnings?: RecipientWarning[];
  replyTo?: EmailAddress;
  subject?: string;
  textBody: string;
  time?: string;
  to: EmailAddress[];
}

export interface EmailsSettings {
  sendingSizeLimit?: number;
}

export interface EmployerInfo {
  dateHire?: string;
  employeeId?: string;
  employeeType?: string;
  officialName?: string;
}

export interface Empty {
}

export interface EngagementRequest {
  status?: "Copied" | "NotCopied" | "Unknown";
  visibility?: "Presented" | "NotPresented" | "Unknown";
}

export interface Entity {
  id?: string;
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

export interface EventSetting {
  typing?: TypingSetting;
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

export interface FacebookAppCredentials {
  configurationId?: string;
  id: string;
}

export interface FacebookId {
  displayName?: string;
  ids: FacebookScopedId[];
}

export interface FacebookIdentityResolutionConfig {
  division?: WritableStarrableDivision;
  resolveIdentities: boolean;
  selfUri?: string;
}

export interface FacebookIntegration {
  appId: string;
  createError?: ErrorBody;
  createStatus?: "Initiated" | "Completed" | "Error";
  createdBy?: DomainEntityRef;
  dateCreated?: string;
  dateModified?: string;
  id: string;
  messagingSetting?: MessagingSettingReference;
  modifiedBy?: DomainEntityRef;
  name: string;
  pageId?: string;
  pageName?: string;
  pageProfileImageUrl?: string;
  recipient?: DomainEntityRef;
  selfUri?: string;
  status?: string;
  supportedContent?: SupportedContentReference;
  version: number;
}

export interface FacebookIntegrationEntityListing {
  entities?: FacebookIntegration[];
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

export interface FacebookIntegrationRequest {
  appId?: string;
  appSecret?: string;
  id?: string;
  messagingSetting?: MessagingSettingRequestReference;
  name: string;
  pageAccessToken?: string;
  pageId?: string;
  selfUri?: string;
  supportedContent?: SupportedContentReference;
  userAccessToken?: string;
}

export interface FacebookIntegrationUpdateRequest {
  id?: string;
  messagingSetting?: MessagingSettingRequestReference;
  name?: string;
  pageAccessToken?: string;
  selfUri?: string;
  supportedContent?: SupportedContentReference;
  userAccessToken?: string;
}

export interface FacebookPermission {
  name?: string;
  type?: "FacebookPrivate" | "FacebookPublic" | "InstagramPrivate" | "InstagramPublic" | "WhatsAppPrivate";
}

export interface FacebookPermissionEntityListing {
  entities?: FacebookPermission[];
}

export interface FacebookScopedId {
  scopedId: string;
}

export interface Faq {
  answer?: string;
  confidence?: number;
  documentDisplayName?: string;
  documentUrl?: string;
  question?: string;
  sourceUri?: string;
}

export interface FaxSendRequest {
  addresses: string[];
  contentType?: "application/pdf" | "image/tiff" | "application/msword" | "application/vnd.oasis.opendocument.text" | "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
  coverSheet?: CoverSheet;
  documentId?: string;
  id?: string;
  name?: string;
  selfUri?: string;
  timeZoneOffsetMinutes?: number;
  workspace?: Workspace;
}

export interface FaxSendResponse {
  headers?: Record<string, string>;
  id?: string;
  name?: string;
  selfUri?: string;
  uploadDestinationUri?: string;
  uploadMethodType?: "SINGLE_PUT" | "MULTIPART_POST";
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

export interface Feedback {
  relevance: "Unknown" | "Relevant" | "Irrelevant";
  suggestionId: string;
  userProvided?: boolean;
}

export interface FeedbackAddRequest {
  rating?: "Positive" | "Negative" | "Unknown";
  summary: string;
}

export interface FeedbackUpdateRequest {
  rating?: "Positive" | "Negative" | "Unknown";
  summary?: string;
}

export interface GenerateMeetingIdRequest {
  conferenceId?: string;
  ephemeral: boolean;
  expireTimeDays?: number;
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

export interface HeaderEntry {
  key?: string;
  value?: string;
}

export interface HistoryHeadersTranslation {
  cc: string;
  forwardPrefix: string;
  from: string;
  language: string;
  replyPrefix: string;
  sent: string;
  subject: string;
  timeZone?: string;
  to: string;
}

export interface IdentityResolutionExternalSource {
  id?: string;
  selfUri?: string;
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

export interface InboundMessageRequest {
  attributes?: Record<string, string>;
  flowId?: string;
  fromAddress?: string;
  fromName?: string;
  languageId?: string;
  priority?: number;
  provider: string;
  queueId?: string;
  skillIds?: string[];
  subject?: string;
  toAddress?: string;
  toName?: string;
}

export interface InboundOnlySetting {
  inbound?: "Enabled" | "Disabled";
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

export interface InstagramId {
  displayName?: string;
  handle?: string;
  ids: InstagramScopedId[];
}

export interface InstagramIdentityResolutionConfig {
  division?: WritableStarrableDivision;
  resolveIdentities: boolean;
  selfUri?: string;
}

export interface InstagramIntegration {
  appId: string;
  createError?: ErrorBody;
  createStatus?: "Initiated" | "Completed" | "Error";
  createdBy?: DomainEntityRef;
  dateCreated?: string;
  dateModified?: string;
  id: string;
  instagramId?: string;
  instagramName?: string;
  instagramProfileImageUrl?: string;
  instagramUsername?: string;
  messagingSetting?: MessagingSettingReference;
  modifiedBy?: DomainEntityRef;
  name: string;
  pageId?: string;
  recipient?: DomainEntityRef;
  selfUri?: string;
  status?: string;
  supportedContent?: SupportedContentReference;
  version: number;
}

export interface InstagramIntegrationEntityListing {
  entities?: InstagramIntegration[];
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

export interface InstagramIntegrationRequest {
  appId?: string;
  appSecret?: string;
  id?: string;
  messagingSetting?: MessagingSettingRequestReference;
  name: string;
  pageAccessToken?: string;
  pageId?: string;
  selfUri?: string;
  supportedContent?: SupportedContentReference;
  userAccessToken?: string;
}

export interface InstagramIntegrationUpdateRequest {
  id?: string;
  messagingSetting?: MessagingSettingRequestReference;
  name?: string;
  pageAccessToken?: string;
  selfUri?: string;
  supportedContent?: SupportedContentReference;
  userAccessToken?: string;
}

export interface InstagramScopedId {
  scopedId: string;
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

export interface InternalMessageConversation {
  divisions?: ConversationDivisionMembership[];
  id?: string;
  inactivityTimeout?: string;
  name?: string;
  otherMediaUris?: string[];
  participants?: InternalMessageMediaParticipant[];
  recentTransfers?: TransferResponse[];
  selfUri?: string;
  utilizationLabelId?: string;
}

export interface InternalMessageConversationEntityListing {
  entities?: InternalMessageConversation[];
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

export interface InternalMessageData {
  communicationId?: string;
  conversation?: AddressableEntityRef;
  id?: string;
  name?: string;
  normalizedMessage?: ConversationNormalizedMessage;
  recipient?: UserReference;
  selfUri?: string;
  sender?: UserReference;
  timestamp: string;
}

export interface InternalMessageDataEntityListing {
  entities?: InternalMessageData[];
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

export interface InternalMessageDetails {
  messageId?: string;
  messageTime?: string;
}

export interface InternalMessageMediaParticipant {
  address?: string;
  alertingTimeoutMs?: number;
  attributes?: Record<string, string>;
  connectedTime?: string;
  conversationRoutingData?: ConversationRoutingData;
  direction?: "inbound" | "outbound";
  disconnectType?: string;
  endAcwTime?: string;
  endTime?: string;
  errorInfo?: ErrorInfo;
  externalContact?: DomainEntityRef;
  externalContactInitialDivisionId?: string;
  externalOrganization?: DomainEntityRef;
  flaggedReason?: "general";
  fromAddress?: Address;
  held?: boolean;
  id?: string;
  internalMessageId?: string;
  journeyContext?: JourneyContext;
  mediaRoles?: string[];
  messages?: InternalMessageDetails[];
  name?: string;
  parkTime?: string;
  peer?: string;
  provider?: string;
  purpose?: string;
  queue?: DomainEntityRef;
  resumeTime?: string;
  script?: DomainEntityRef;
  sourceUser?: AddressableEntityRef;
  startAcwTime?: string;
  startAlertingTime?: string;
  startHoldTime?: string;
  startTime?: string;
  state?: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "converting" | "uploading" | "transmitting" | "parked" | "none";
  targetUser?: AddressableEntityRef;
  team?: DomainEntityRef;
  toAddress?: Address;
  user?: DomainEntityRef;
  wrapup?: Wrapup;
  wrapupPrompt?: string;
  wrapupRequired?: boolean;
  wrapupSkipped?: boolean;
  wrapupTimeoutMs?: number;
}

export interface InternalMessageRequest {
  text: string;
}

export interface ItemValidationLimits {
  maxLength: MaxLength;
  minLength: MinLength;
}

export interface Items {
  pattern?: string;
  type?: string;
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

export interface JsonCursorSearchResponse {
  aggregations?: ArrayNode;
  cursor?: string;
  results: ArrayNode;
  types: string[];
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

export interface JsonSearchResponse {
  aggregations?: ArrayNode;
  pageCount: number;
  pageNumber: number;
  pageSize: number;
  results: ArrayNode;
  total: number;
  types: string[];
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

export interface MandatoryPostCallActionInput {
  destination?: string;
  invocationData?: string;
}

export interface MaxLength {
  max: number;
  min: number;
}

export interface MaxParticipants {
  maxParticipants?: number;
}

export interface MediaParticipantRequest {
  confined?: boolean;
  held?: boolean;
  muted?: boolean;
  recording?: boolean;
  resumeTime?: string;
  state?: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "converting" | "uploading" | "transmitting" | "parked" | "none";
  wrapup?: WrapupInput;
  wrapupSkipped?: boolean;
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

export interface MeetingIdRecord {
  conferenceId?: string;
  dateExpired?: string;
  ephemeral: boolean;
  id?: string;
  selfUri?: string;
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

export interface MessageConversation {
  divisions?: ConversationDivisionMembership[];
  id?: string;
  inactivityTimeout?: string;
  name?: string;
  otherMediaUris?: string[];
  participants?: MessageMediaParticipant[];
  recentTransfers?: TransferResponse[];
  selfUri?: string;
  utilizationLabelId?: string;
}

export interface MessageConversationEntityListing {
  entities?: MessageConversation[];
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

export interface MessageData {
  conversationId?: string;
  createdBy?: User;
  direction?: "inbound" | "outbound";
  fromAddress?: string;
  id?: string;
  messengerType?: "sms" | "facebook" | "twitter" | "whatsapp" | "webmessaging" | "instagram" | "open" | "apple" | "linkedin";
  name?: string;
  normalizedMessage?: ConversationNormalizedMessage;
  normalizedReceipts?: ConversationNormalizedMessage[];
  providerMessageId?: string;
  selfUri?: string;
  status: "queued" | "sent" | "failed" | "received" | "delivery-success" | "delivery-failed" | "read" | "removed" | "published";
  timestamp: string;
  toAddress?: string;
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

export interface MessageMediaData {
  communicationId?: string;
  contentLengthBytes?: number;
  conversationId?: string;
  id?: string;
  mediaType?: string;
  name?: string;
  selfUri?: string;
  status?: "uploading" | "valid" | "invalid";
  uploadUrl?: string;
  url?: string;
}

export interface MessageMediaListing {
  entities?: MessageMediaData[];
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

export interface MessageMediaParticipant {
  address?: string;
  alertingTimeoutMs?: number;
  attributes?: Record<string, string>;
  authenticated?: boolean;
  connectedTime?: string;
  conversationRoutingData?: ConversationRoutingData;
  direction?: "inbound" | "outbound";
  disconnectType?: string;
  endAcwTime?: string;
  endTime?: string;
  errorInfo?: ErrorInfo;
  externalContact?: DomainEntityRef;
  externalContactInitialDivisionId?: string;
  externalOrganization?: DomainEntityRef;
  flaggedReason?: "general";
  fromAddress?: Address;
  held?: boolean;
  id?: string;
  journeyContext?: JourneyContext;
  mediaRoles?: string[];
  messages?: MessageDetails[];
  monitoredParticipant?: AddressableEntityRef;
  monitoredParticipantId?: string;
  name?: string;
  parkTime?: string;
  peer?: string;
  provider?: string;
  purpose?: string;
  queue?: DomainEntityRef;
  recipientCountry?: string;
  recipientType?: string;
  resumeTime?: string;
  script?: DomainEntityRef;
  startAcwTime?: string;
  startAlertingTime?: string;
  startHoldTime?: string;
  startTime?: string;
  state?: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "converting" | "uploading" | "transmitting" | "parked" | "none";
  team?: DomainEntityRef;
  toAddress?: Address;
  type?: string;
  user?: DomainEntityRef;
  wrapup?: Wrapup;
  wrapupPrompt?: string;
  wrapupRequired?: boolean;
  wrapupSkipped?: boolean;
  wrapupTimeoutMs?: number;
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

export interface MessageMediaUploadData {
  id?: string;
  name?: string;
  selfUri?: string;
  uploadHeaders?: Record<string, string>;
  uploadUrl?: string;
}

export interface MessageSticker {
  id?: string;
  url?: string;
}

export interface MessageSubtypeSettings {
  enableAutoAnswer?: boolean;
  enableInactivityTimeout?: boolean;
}

export interface MessageTypingEventRequest {
  dateSent?: string;
  typing: ConversationEventTyping;
}

export interface MessagingConferResponse {
  commandId: string;
  communicationId: string;
  conversation: AddressableEntityRef;
  peerCommunicationId: string;
}

export interface MessagingConferWithUserRequest {
  targetUserId: string;
}

export interface MessagingConfigListing {
  entities?: MessagingSetting[];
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

export interface MessagingIntegration {
  createdBy?: DomainEntityRef;
  dateCreated?: string;
  dateModified?: string;
  id: string;
  messagingSetting?: MessagingSettingReference;
  messengerType: "sms" | "facebook" | "twitter" | "whatsapp" | "webmessaging" | "instagram" | "open" | "apple" | "linkedin";
  modifiedBy?: DomainEntityRef;
  name: string;
  openExtensionType?: "None" | "GoogleBusinessProfile" | "YouTube";
  recipient?: DomainEntityRef;
  selfUri?: string;
  status?: "Active" | "Inactive" | "Error" | "Starting" | "Incomplete" | "Deleting" | "DeletionFailed" | "Failed";
  supportedContent?: SupportedContentReference;
  version: number;
}

export interface MessagingIntegrationEntityListing {
  entities?: MessagingIntegration[];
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

export interface MessagingSetting {
  content?: ContentSetting;
  createdBy?: DomainEntityRef;
  dateCreated?: string;
  dateModified?: string;
  event?: EventSetting;
  id: string;
  name?: string;
  selfUri?: string;
  updatedBy?: DomainEntityRef;
  version?: string;
}

export interface MessagingSettingDefaultRequest {
  settingId: string;
}

export interface MessagingSettingPatchRequest {
  content?: ContentSetting;
  event?: EventSetting;
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface MessagingSettingReference {
  content?: ContentSetting;
  createdBy?: DomainEntityRef;
  dateCreated?: string;
  dateModified?: string;
  event?: EventSetting;
  id: string;
  name?: string;
  selfUri?: string;
  updatedBy?: DomainEntityRef;
  version?: string;
}

export interface MessagingSettingRequest {
  content?: ContentSetting;
  event?: EventSetting;
  id?: string;
  name: string;
  selfUri?: string;
}

export interface MessagingSettingRequestReference {
  id: string;
}

export interface MetadataAttribute {
  value?: string;
}

export interface MinLength {
  max: number;
  min: number;
}

export interface OAuthAppleAuthorizationResponse {
  error?: OAuthAppleAuthorizationResponseError;
  redirectUrl: string;
}

export interface OAuthAppleAuthorizationResponseError {
  code: string;
  details?: Record<string, unknown>;
  message: string;
}

export interface OAuthLastTokenIssued {
  dateIssued?: string;
}

export interface OnDemandConversationSummaryRequest {
  locale?: string;
}

export interface OnDemandEmailSummaryAcceptedResponse {
  id?: string;
  selfUri?: string;
  status: "Pending" | "Queued" | "Started" | "Completed" | "Error" | "Processing";
}

export interface OnDemandSummaryAcceptedResponse {
  id?: string;
  selfUri?: string;
  status: "Pending" | "Queued" | "Started" | "Completed" | "Error" | "Processing";
}

export interface OpenContentAttachment {
  filename?: string;
  id?: string;
  mediaType: "Image" | "Video" | "Audio" | "File" | "Link";
  mime: string;
  sha256?: string;
  text?: string;
  thumbnail?: OpenContentThumbnail;
  url: string;
}

export interface OpenContentThumbnail {
  contentSizeBytes?: number;
  mime?: string;
  sha256?: string;
  url: string;
}

export interface OpenEvent {
  eventType: "Typing";
}

export interface OpenEventNormalizedMessage {
  channel: OpenMessagingChannel;
  events?: OpenMessageEvent[];
  id?: string;
  type: "Event";
}

export interface OpenInboundMessageContent {
  attachment?: OpenContentAttachment;
}

export interface OpenInboundMessageMessagingChannel {
  from: OpenMessagingFromRecipient;
  messageId?: string;
  metadata?: ConversationChannelMetadata;
  time: string;
}

export interface OpenInboundMessagingChannel {
  from: OpenMessagingFromRecipient;
  time: string;
}

export interface OpenInboundMessagingReceiptChannel {
  time: string;
  to: OpenMessagingToRecipient;
}

export interface OpenInboundNormalizedEvent {
  channel: OpenInboundMessagingChannel;
  events: OpenEvent[];
}

export interface OpenInboundNormalizedMessage {
  channel: OpenInboundMessageMessagingChannel;
  content?: OpenInboundMessageContent[];
  metadata?: Record<string, string>;
  text?: string;
}

export interface OpenInboundNormalizedReceipt {
  channel: OpenInboundMessagingReceiptChannel;
  id: string;
  isFinalReceipt?: boolean;
  reasons?: ConversationReason[];
  status: "Sent" | "Delivered" | "Failed" | "Published" | "Removed";
}

export interface OpenInboundStructuredResponseMessage {
  buttonResponse: ContentButtonResponse;
  channel: OpenInboundMessageMessagingChannel;
  originatingMessageId: string;
}

export interface OpenInboundStructuredResponseNormalizedMessageContent {
  buttonResponse?: ContentButtonResponse;
  contentType: "ButtonResponse";
}

export interface OpenIntegration {
  createError?: ErrorBody;
  createStatus?: "Initiated" | "Completed" | "Error";
  createdBy?: DomainEntityRef;
  dateCreated?: string;
  dateModified?: string;
  id: string;
  messagingSetting?: MessagingSettingReference;
  modifiedBy?: DomainEntityRef;
  name: string;
  outboundNotificationWebhookSignatureSecretToken: string;
  outboundNotificationWebhookUrl: string;
  recipient?: DomainEntityRef;
  selfUri?: string;
  status?: string;
  supportedContent?: SupportedContentReference;
  webhookHeaders?: Record<string, string>;
}

export interface OpenIntegrationEntityListing {
  entities?: OpenIntegration[];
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

export interface OpenIntegrationRequest {
  id?: string;
  messagingSetting?: MessagingSettingRequestReference;
  name: string;
  outboundNotificationWebhookSignatureSecretToken: string;
  outboundNotificationWebhookUrl: string;
  selfUri?: string;
  supportedContent?: SupportedContentReference;
  webhookHeaders?: Record<string, string>;
}

export interface OpenIntegrationUpdateRequest {
  id?: string;
  messagingSetting?: MessagingSettingRequestReference;
  name: string;
  outboundNotificationWebhookSignatureSecretToken?: string;
  outboundNotificationWebhookUrl?: string;
  selfUri?: string;
  supportedContent?: SupportedContentReference;
  webhookHeaders?: Record<string, string>;
}

export interface OpenMessageContent {
  attachment?: ConversationContentAttachment;
  contentType: "Attachment";
}

export interface OpenMessageEvent {
  eventType: "Typing";
  typing?: ConversationEventTyping;
}

export interface OpenMessageNormalizedMessage {
  channel: OpenMessagingChannel;
  content?: OpenMessageContent[];
  conversationId?: string;
  id?: string;
  metadata?: Record<string, string>;
  text?: string;
  type: "Text";
}

export interface OpenMessagingChannel {
  from: OpenMessagingFromRecipient;
  id?: string;
  messageId?: string;
  metadata?: ConversationChannelMetadata;
  platform?: "Open";
  time: string;
  to: OpenMessagingToRecipient;
  type?: "Private";
}

export interface OpenMessagingFromRecipient {
  email?: string;
  firstName?: string;
  id: string;
  idType: "Email" | "Phone" | "Opaque";
  image?: string;
  lastName?: string;
  nickname?: string;
}

export interface OpenMessagingIdentityResolutionConfig {
  division?: WritableStarrableDivision;
  externalSource?: IdentityResolutionExternalSource;
  resolveIdentities: boolean;
  selfUri?: string;
}

export interface OpenMessagingToRecipient {
  email?: string;
  firstName?: string;
  id: string;
  idType?: "Email" | "Phone" | "Opaque";
  image?: string;
  lastName?: string;
  nickname?: string;
}

export interface OpenNormalizedMessage {
  channel: OpenMessagingChannel;
  content?: OpenMessageContent[];
  direction?: "Inbound" | "Outbound";
  id?: string;
  isFinalReceipt?: boolean;
  metadata?: Record<string, string>;
  reasons?: ConversationReason[];
  status?: "Sent" | "Delivered" | "Read" | "Failed" | "Published" | "Removed" | "Modified";
  text?: string;
  type: "Text" | "Receipt";
}

export interface OpenReceiptNormalizedMessage {
  channel: OpenMessagingChannel;
  direction: "Inbound" | "Outbound";
  id: string;
  isFinalReceipt?: boolean;
  reasons?: ConversationReason[];
  status: "Sent" | "Delivered" | "Failed" | "Published" | "Removed";
  type: "Receipt";
}

export interface OpenStructuredResponseNormalizedMessage {
  channel: OpenMessagingChannel;
  content?: OpenInboundStructuredResponseNormalizedMessageContent[];
  direction?: "Inbound";
  id?: string;
  metadata?: Record<string, string>;
  type: "Structured";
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

export interface ParkingStateRequest {
  resumeTime?: string;
  state: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "converting" | "uploading" | "transmitting" | "parked" | "none";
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

export interface ParticipantAttributes {
  attributes?: Record<string, string>;
}

export interface PatchCallbackRequest {
  agentId: string;
  callbackNumbers?: string[];
  callbackScheduledTime?: string;
  conversationId: string;
  countryCode?: string;
  customerFirstCallbackDeliveryMode?: "UseQueueSetting" | "UseAgentReservation" | "NoAgentReservation";
  queueId?: string;
  validateCallbackNumbers?: boolean;
}

export interface PatchCallbackResponse {
  callbackIdentifiers: CallbackIdentifier[];
  conversation: DomainEntityRef;
  scheduleEvaluationResult?: "EvaluatedOpen" | "NotApplicable" | "NotFound" | "InvalidConfiguration" | "RateLimited" | "Unavailable" | "Timeout";
}

export interface PatchDraftRequest {
  bcc?: EmailAddress[];
  cc?: EmailAddress[];
  historyIncluded?: boolean;
  overrideHeaders?: HeaderEntry[];
  subject?: string;
  to?: EmailAddress[];
  translation?: HistoryHeadersTranslation;
}

export interface PhoneColumn {
  columnName: string;
  type: string;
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

export interface RecipientWarning {
  email?: string;
  fieldName?: string;
  reason?: "InvalidEmail" | "DomainNotPermitted";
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

export interface RestErrorDetail {
  details?: string;
  error: string;
  userParams?: UserParam[];
}

export interface Ring {
  actions?: Actions;
  expansionCriteria?: ExpansionCriterium[];
  memberGroups?: MemberGroup[];
}

export interface RoutingData {
  label?: string;
  languageId?: string;
  preferredAgentIds?: string[];
  priority?: number;
  queueId: string;
  routingFlags?: string[];
  scoredAgents?: ScoredAgent[];
  skillExpression?: string;
  skillIds?: string[];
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

export interface ScreenMonitoringConversation {
  divisions?: ConversationDivisionMembership[];
  id?: string;
  inactivityTimeout?: string;
  name?: string;
  otherMediaUris?: string[];
  participants?: ScreenMonitoringParticipant[];
  recentTransfers?: TransferResponse[];
  selfUri?: string;
  utilizationLabelId?: string;
}

export interface ScreenMonitoringConversationEntityListing {
  entities?: ScreenMonitoringConversation[];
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

export interface ScreenMonitoringParticipant {
  address?: string;
  alertingTimeoutMs?: number;
  attributes?: Record<string, string>;
  connectedTime?: string;
  conversationRoutingData?: ConversationRoutingData;
  count?: number;
  direction?: "inbound" | "outbound";
  disconnectType?: string;
  endAcwTime?: string;
  endTime?: string;
  errorInfo?: ErrorInfo;
  externalContact?: DomainEntityRef;
  externalContactInitialDivisionId?: string;
  externalOrganization?: DomainEntityRef;
  flaggedReason?: "general";
  held?: boolean;
  id?: string;
  journeyContext?: JourneyContext;
  mediaRoles?: string[];
  monitoringType?: "Unknown" | "AgentLevel" | "ConversationLevel";
  name?: string;
  parkTime?: string;
  peer?: string;
  provider?: string;
  purpose?: string;
  queue?: DomainEntityRef;
  resumeTime?: string;
  screenMonitoring?: AddressableEntityRef;
  screenMonitoringCommunicationId?: string;
  script?: DomainEntityRef;
  startAcwTime?: string;
  startAlertingTime?: string;
  startHoldTime?: string;
  startTime?: string;
  state?: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "converting" | "uploading" | "transmitting" | "parked" | "none";
  targetUser?: AddressableEntityRef;
  team?: DomainEntityRef;
  user?: DomainEntityRef;
  wrapup?: Wrapup;
  wrapupPrompt?: string;
  wrapupRequired?: boolean;
  wrapupSkipped?: boolean;
  wrapupTimeoutMs?: number;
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

export interface SecureSession {
  disconnect?: boolean;
  flow: DomainEntityRef;
  id?: string;
  selfUri?: string;
  sourceParticipantId?: string;
  state: "PENDING" | "COMPLETED" | "FAILED";
  userData?: string;
}

export interface SecureSessionEntityListing {
  entities?: SecureSession[];
}

export interface Segment {
  disconnectType?: string;
  endTime: string;
  howEnded?: string;
  startTime: string;
  type?: string;
}

export interface SendAgentlessOutboundMessageRequest {
  externalContactId?: string;
  fromAddress: string;
  messagingTemplate?: SendMessagingTemplateRequest;
  textBody?: string;
  toAddress?: string;
  toAddressMessengerType: "sms" | "whatsapp" | "open" | "webmessaging" | "apple";
  useExistingActiveConversation?: boolean;
}

export interface SendAgentlessOutboundMessageResponse {
  conversationId?: string;
  fromAddress?: string;
  id?: string;
  message?: MessageData;
  messengerType?: "sms" | "whatsapp" | "open" | "webmessaging" | "apple";
  selfUri?: string;
  timestamp?: string;
  toAddress?: string;
  useExistingActiveConversation?: boolean;
  user?: AddressableEntityRef;
}

export interface SendMessagingTemplateRequest {
  bodyParameters?: TemplateParameter[];
  buttonUrlParameters?: TemplateParameter[];
  carouselParameters?: CarouselParameters;
  headerParameters?: TemplateParameter[];
  parameters?: TemplateParameter[];
  responseId?: string;
}

export interface ServiceLevel {
  durationMs?: number;
  percentage?: number;
}

export interface SetRecordingState {
  recordingState?: "ACTIVE" | "PAUSED" | "NONE";
}

export interface SetUuiDataRequest {
  uuiData?: string;
}

export interface SettingDirection {
  inbound?: "Enabled" | "Disabled";
  outbound?: "Enabled" | "Disabled";
}

export interface Settings {
  allowCallbackQueueSelection?: boolean;
  callbacksInheritRoutingFromInboundCall?: boolean;
  communicationBasedACW?: boolean;
  completeAcwWhenAgentTransitionsOffline?: boolean;
  includeNonAgentConversationSummary?: boolean;
  totalActiveCallback?: boolean;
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

export interface SnippetRecordingRequest {
  record?: boolean;
  type: "snippet" | "adhoc";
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

export interface SocialMediaMessageData {
  conversationId?: string;
  createdBy?: User;
  direction?: "inbound" | "outbound";
  fromAddress?: string;
  id?: string;
  messengerType?: "sms" | "facebook" | "twitter" | "whatsapp" | "webmessaging" | "instagram" | "open" | "apple" | "linkedin";
  name?: string;
  normalizedMessage?: ConversationNormalizedMessage;
  normalizedReceipts?: ConversationNormalizedMessage[];
  providerMessageId?: string;
  selfUri?: string;
  status: "queued" | "sent" | "failed" | "received" | "delivery-success" | "delivery-failed" | "read" | "removed" | "published";
  timestamp: string;
  toAddress?: string;
}

export interface StarrableDivision {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface StorySetting {
  mention?: InboundOnlySetting;
  reply?: InboundOnlySetting;
}

export interface SuggestedSearchChunk {
  chunkId?: string;
  confidence?: number;
  document?: AddressableEntityRef;
  text?: string;
  title?: string;
  uri?: string;
}

export interface Suggestion {
  answerRecordId?: string;
  article?: Article;
  assistant?: AddressableEntityRef;
  cannedResponse?: SuggestionCannedResponse;
  context?: SuggestionContext;
  conversation?: AddressableEntityRef;
  dateCreated?: string;
  faq?: Faq;
  id?: string;
  knowledgeArticle?: SuggestionKnowledgeArticle;
  knowledgeSearch?: SuggestionKnowledgeSearch;
  script?: SuggestionScript;
  selfUri?: string;
  state?: "Suggested" | "Accepted" | "Dismissed" | "Failed" | "Rated";
  suggestedKnowledgeAnswer?: SuggestionGeneratedKnowledgeAnswer;
  thirdPartySuggestion?: ThirdPartySuggestion;
  triggerType?: "Unknown" | "Fallback" | "ConversationStart" | "ConversationTransfer" | "ConsultJoin" | "ConversationEnd" | "Intent" | "Sentiment";
  type?: "Faq" | "Article" | "KnowledgeArticle" | "KnowledgeSearch" | "CannedResponse" | "Script" | "SuggestedKnowledgeAnswer" | "ThirdPartySuggestion";
}

export interface SuggestionCannedResponse {
  library?: AddressableEntityRef;
  response?: AddressableEntityRef;
}

export interface SuggestionContext {
  externalContact?: AddressableEntityRef;
  language?: string;
  mediaType?: "Message" | "Voice" | "Unknown";
  message?: AddressableEntityRef;
  participantType?: "Unknown" | "Agent" | "Customer";
  queryStatement?: string;
  queue?: AddressableEntityRef;
  user?: UserReference;
  utterance?: Entity;
}

export interface SuggestionEngagement {
  engagementType: "Dismissed" | "Copied" | "Opened" | "Feedback";
  feedback?: SuggestionFeedback;
}

export interface SuggestionFeedback {
  rating: "Negative" | "Positive";
}

export interface SuggestionGeneratedKnowledgeAnswer {
  knowledgeAnswerGenerated?: string;
  searchId?: string;
  suggestedSearchChunks?: SuggestedSearchChunk[];
}

export interface SuggestionKnowledgeAnswer {
  answer?: string;
  endIndex?: number;
  startIndex?: number;
}

export interface SuggestionKnowledgeArticle {
  document?: AddressableEntityRef;
  knowledgeAnswer?: SuggestionKnowledgeAnswer;
  snippets?: string[];
  title?: string;
  variations?: AddressableEntityRef[];
  version?: AddressableEntityRef;
}

export interface SuggestionKnowledgeSearch {
  confidence?: number;
  document?: AddressableEntityRef;
  knowledgeAnswer?: SuggestionKnowledgeAnswer;
  searchId?: string;
  snippets?: string[];
  title?: string;
  variations?: AddressableEntityRef[];
  version?: AddressableEntityRef;
}

export interface SuggestionListing {
  entities?: Suggestion[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface SuggestionPatchRequest {
  thirdPartySuggestion?: ThirdPartySuggestion;
}

export interface SuggestionScript {
  data?: Record<string, string>;
  page?: AddressableEntityRef;
  script?: AddressableEntityRef;
}

export interface SupportedContent {
  createdBy?: DomainEntityRef;
  dateCreated?: string;
  dateModified?: string;
  id: string;
  mediaTypes?: MediaTypes;
  modifiedBy?: DomainEntityRef;
  name: string;
  selfUri?: string;
  version?: number;
}

export interface SupportedContentListing {
  entities?: SupportedContent[];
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

export interface SupportedContentReference {
  id: string;
  mediaTypes?: MediaTypes;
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

export interface TemplateParameter {
  id?: string;
  value?: string;
}

export interface TextMessageListing {
  entities?: MessageData[];
}

export interface ThirdPartySuggestion {
  sources?: ThirdPartySuggestionSource[];
  text?: string;
  title?: string;
}

export interface ThirdPartySuggestionSource {
  name?: string;
  url?: string;
}

export interface Ticker {
  exchange: string;
  symbol: string;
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

export interface TransferRequest {
  address?: string;
  agentIndicatedAddress?: string;
  keepInternalMessageAlive?: boolean;
  queueId?: string;
  transferType?: "Attended" | "Unattended";
  userId?: string;
  userName?: string;
  voicemail?: boolean;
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

export interface TransferToAddressRequest {
  address?: string;
  agentIndicatedAddress?: string;
  keepInternalMessageAlive?: boolean;
  transferType?: "Attended" | "Unattended";
}

export interface TransferToAgentRequest {
  agentIndicatedAddress?: string;
  keepInternalMessageAlive?: boolean;
  transferType?: "Attended" | "Unattended";
  userDisplayName?: string;
  userId?: string;
  userName?: string;
  voicemail?: boolean;
}

export interface TransferToExternalContactRequest {
  agentIndicatedAddress?: string;
  contactId: string;
  keepInternalMessageAlive?: boolean;
  phoneType: "WorkPhone" | "CellPhone" | "HomePhone" | "OtherPhone";
  transferType?: "Attended" | "Unattended";
}

export interface TransferToExternalRequest {
  address?: string;
  agentIndicatedAddress?: string;
  keepInternalMessageAlive?: boolean;
  transferType?: "Attended" | "Unattended";
}

export interface TransferToQueueRequest {
  keepInternalMessageAlive?: boolean;
  queueId?: string;
  queueName?: string;
  transferType?: "Attended" | "Unattended";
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

export interface TwitterIdentityResolutionConfig {
  division?: WritableStarrableDivision;
  resolveIdentities: boolean;
  selfUri?: string;
}

export interface TwitterIntegration {
  createError?: ErrorBody;
  createStatus?: "Initiated" | "Completed" | "Error";
  createdBy?: DomainEntityRef;
  dateCreated?: string;
  dateModified?: string;
  id: string;
  messagingSetting?: MessagingSettingReference;
  modifiedBy?: DomainEntityRef;
  name: string;
  recipient?: DomainEntityRef;
  selfUri?: string;
  status?: string;
  supportedContent?: SupportedContentReference;
  version: number;
}

export interface TwitterIntegrationEntityListing {
  entities?: TwitterIntegration[];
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

export interface TwitterIntegrationRequest {
  appId: string;
  codeChallenge: string;
  id?: string;
  messagingSetting?: MessagingSettingRequestReference;
  name: string;
  redirectUri: string;
  selfUri?: string;
  signupCode: string;
  supportedContent?: SupportedContentReference;
}

export interface TwitterIntegrationUpdateRequest {
  codeChallenge?: string;
  id?: string;
  messagingSetting?: MessagingSettingRequestReference;
  name?: string;
  redirectUri?: string;
  selfUri?: string;
  signupCode?: string;
  supportedContent?: SupportedContentReference;
}

export interface TwitterOAuthSettings {
  clientId?: string;
  scopes?: string[];
}

export interface TwitterSignupOAuthSettings {
  appId?: string;
  clientId?: string;
  scopes?: string[];
}

export interface TypingSetting {
  on?: SettingDirection;
}

export interface UpdateConferenceRequest {
  conversationIds?: string[];
}

export interface UploadAttachmentRequest {
  contentLengthBytes: number;
  contentMd5?: string;
  inlineImage?: boolean;
  name: string;
}

export interface UploadAttachmentResponse {
  attachmentId?: string;
  conversationId?: string;
  headers?: Record<string, string>;
  name?: string;
  url?: string;
}

export interface UploadMediaRequest {
  contentLengthBytes: number;
  contentMd5?: string;
  fileName: string;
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

export interface ValidationLimits {
  maxItems?: MaxLength;
  maxLength?: MaxLength;
  maximum?: MaxLength;
  minItems?: MinLength;
  minLength?: MinLength;
  minimum?: MinLength;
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

export interface WhatsAppAvailablePhoneNumberDetails {
  name: string;
  phoneNumber?: string;
  status: string;
}

export interface WhatsAppAvailablePhoneNumberDetailsListing {
  entities?: WhatsAppAvailablePhoneNumberDetails[];
}

export interface WhatsAppBusinessScopedId {
  bsuid: string;
  parent?: boolean;
  portfolioId?: string;
}

export interface WhatsAppEmbeddedSignupIntegrationActivationRequest {
  id?: string;
  name?: string;
  phoneNumber?: string;
  pin: string;
  selfUri?: string;
}

export interface WhatsAppEmbeddedSignupIntegrationRequest {
  businessPortfolioId?: string;
  embeddedSignupAccessToken?: string;
  embeddedSignupTokenCode?: string;
  id?: string;
  messagingSetting?: MessagingSettingRequestReference;
  name?: string;
  phoneNumberId?: string;
  selfUri?: string;
  supportedContent?: SupportedContentReference;
  whatsAppBusinessAccountId?: string;
}

export interface WhatsAppId {
  displayName?: string;
  phoneNumber: PhoneNumber;
  username?: string;
  whatsAppBusinessScopedIds?: WhatsAppBusinessScopedId[];
}

export interface WhatsAppIdentityResolutionConfig {
  division?: WritableStarrableDivision;
  resolveIdentities: boolean;
  selfUri?: string;
}

export interface WhatsAppIntegration {
  activationErrorInfo?: ErrorBody;
  activationStatusCode?: "CodeSent" | "WaitRequired" | "ActivationFailed" | "CodeConfirmed" | "ConfirmationFailed" | "ResendCode";
  availablePhoneNumbers?: WhatsAppAvailablePhoneNumberDetailsListing;
  businessPortfolioId?: string;
  createError?: ErrorBody;
  createStatus?: "Initiated" | "Completed" | "Error";
  createdBy?: DomainEntityRef;
  dateCreated?: string;
  dateModified?: string;
  id: string;
  messagingSetting?: MessagingSettingReference;
  modifiedBy?: DomainEntityRef;
  name: string;
  phoneNumber: string;
  phoneNumberId?: string;
  recipient?: DomainEntityRef;
  selfUri?: string;
  status?: "Active" | "Inactive" | "Error" | "Starting" | "Incomplete" | "Deleting" | "DeletionFailed" | "Failed";
  supportedContent?: SupportedContentReference;
  version: number;
  whatsAppBusinessAccountId?: string;
}

export interface WhatsAppIntegrationEntityListing {
  entities?: WhatsAppIntegration[];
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

export interface WhatsAppIntegrationRequest {
  id?: string;
  messagingSetting?: MessagingSettingRequestReference;
  name: string;
  phoneNumber: string;
  selfUri?: string;
  supportedContent?: SupportedContentReference;
  wabaCertificate: string;
}

export interface WhatsAppIntegrationUpdateRequest {
  id?: string;
  messagingSetting?: MessagingSettingRequestReference;
  name?: string;
  selfUri?: string;
  supportedContent?: SupportedContentReference;
}

export interface WorkPlanBidRanks {
  biddingTieBreaker?: string;
  id?: string;
  selfUri?: string;
  workPlanBiddingPerformance?: number;
}

export interface Workspace {
  acl?: string[];
  bucket?: string;
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  id?: string;
  isCurrentUserWorkspace?: boolean;
  name: string;
  selfUri?: string;
  summary?: WorkspaceSummary;
  type?: "USER" | "GROUP";
  user?: DomainEntityRef;
}

export interface WorkspaceSummary {
  totalDocumentByteCount?: number;
  totalDocumentCount?: number;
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

export interface WrapupInput {
  code?: string;
  disableEndTimeUpdates?: boolean;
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

export interface deleteConversationOptions {
  signal?: AbortSignal;
}
export declare function deleteConversation(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: deleteConversationOptions
): Promise<void>;

export interface deleteConversationCustomattributeOptions {
  signal?: AbortSignal;
}
export declare function deleteConversationCustomattribute(
  client: GenesysPKCEClient,
  conversationId: string,
  attributesId: string,
  options?: deleteConversationCustomattributeOptions
): Promise<void>;

export interface deleteConversationParticipantCodeOptions {
  signal?: AbortSignal;
}
export declare function deleteConversationParticipantCode(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  addCommunicationCode: string,
  options?: deleteConversationParticipantCodeOptions
): Promise<void>;

export interface deleteConversationParticipantFlaggedreasonOptions {
  signal?: AbortSignal;
}
export declare function deleteConversationParticipantFlaggedreason(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  options?: deleteConversationParticipantFlaggedreasonOptions
): Promise<void>;

export interface deleteConversationsCallParticipantCommunicationPostflowactionOptions {
  signal?: AbortSignal;
}
export declare function deleteConversationsCallParticipantCommunicationPostflowaction(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  options?: deleteConversationsCallParticipantCommunicationPostflowactionOptions
): Promise<void>;

export interface deleteConversationsCallParticipantConsultOptions {
  signal?: AbortSignal;
}
export declare function deleteConversationsCallParticipantConsult(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  options?: deleteConversationsCallParticipantConsultOptions
): Promise<void>;

export interface deleteConversationsEmailDraftOptions {
  signal?: AbortSignal;
}
export declare function deleteConversationsEmailDraft(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: deleteConversationsEmailDraftOptions
): Promise<void>;

export interface deleteConversationsEmailMessagesDraftAttachmentOptions {
  signal?: AbortSignal;
}
export declare function deleteConversationsEmailMessagesDraftAttachment(
  client: GenesysPKCEClient,
  conversationId: string,
  attachmentId: string,
  options?: deleteConversationsEmailMessagesDraftAttachmentOptions
): Promise<void>;

export interface deleteConversationsMessagesCachedmediaCachedMediaItemIdOptions {
  signal?: AbortSignal;
}
export declare function deleteConversationsMessagesCachedmediaCachedMediaItemId(
  client: GenesysPKCEClient,
  cachedMediaItemId: string,
  options?: deleteConversationsMessagesCachedmediaCachedMediaItemIdOptions
): Promise<void>;

export interface deleteConversationsMessagingIntegrationsAppleIntegrationIdOptions {
  signal?: AbortSignal;
}
export declare function deleteConversationsMessagingIntegrationsAppleIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: deleteConversationsMessagingIntegrationsAppleIntegrationIdOptions
): Promise<void>;

export interface deleteConversationsMessagingIntegrationsFacebookIntegrationIdOptions {
  signal?: AbortSignal;
}
export declare function deleteConversationsMessagingIntegrationsFacebookIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: deleteConversationsMessagingIntegrationsFacebookIntegrationIdOptions
): Promise<void>;

export interface deleteConversationsMessagingIntegrationsInstagramIntegrationIdOptions {
  signal?: AbortSignal;
}
export declare function deleteConversationsMessagingIntegrationsInstagramIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: deleteConversationsMessagingIntegrationsInstagramIntegrationIdOptions
): Promise<void>;

export interface deleteConversationsMessagingIntegrationsOpenIntegrationIdOptions {
  signal?: AbortSignal;
}
export declare function deleteConversationsMessagingIntegrationsOpenIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: deleteConversationsMessagingIntegrationsOpenIntegrationIdOptions
): Promise<void>;

export interface deleteConversationsMessagingIntegrationsTwitterIntegrationIdOptions {
  signal?: AbortSignal;
}
export declare function deleteConversationsMessagingIntegrationsTwitterIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: deleteConversationsMessagingIntegrationsTwitterIntegrationIdOptions
): Promise<void>;

export interface deleteConversationsMessagingIntegrationsWhatsappIntegrationIdOptions {
  signal?: AbortSignal;
}
export declare function deleteConversationsMessagingIntegrationsWhatsappIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: deleteConversationsMessagingIntegrationsWhatsappIntegrationIdOptions
): Promise<WhatsAppIntegration>;

export interface deleteConversationsMessagingSettingOptions {
  signal?: AbortSignal;
}
export declare function deleteConversationsMessagingSetting(
  client: GenesysPKCEClient,
  messageSettingId: string,
  options?: deleteConversationsMessagingSettingOptions
): Promise<void>;

export interface deleteConversationsMessagingSettingsDefaultOptions {
  signal?: AbortSignal;
}
export declare function deleteConversationsMessagingSettingsDefault(
  client: GenesysPKCEClient,
  options?: deleteConversationsMessagingSettingsDefaultOptions
): Promise<void>;

export interface deleteConversationsMessagingSupportedcontentSupportedContentIdOptions {
  signal?: AbortSignal;
}
export declare function deleteConversationsMessagingSupportedcontentSupportedContentId(
  client: GenesysPKCEClient,
  supportedContentId: string,
  options?: deleteConversationsMessagingSupportedcontentSupportedContentIdOptions
): Promise<void>;

export interface getConversationOptions {
  signal?: AbortSignal;
}
export declare function getConversation(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getConversationOptions
): Promise<Conversation>;

export interface getConversationAccessattributesOptions {
  signal?: AbortSignal;
}
export declare function getConversationAccessattributes(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getConversationAccessattributesOptions
): Promise<ConversationAccessAttributesResponse>;

export interface getConversationCommunicationAgentchecklistOptions {
  signal?: AbortSignal;
}
export declare function getConversationCommunicationAgentchecklist(
  client: GenesysPKCEClient,
  conversationId: string,
  communicationId: string,
  agentChecklistId: string,
  options?: getConversationCommunicationAgentchecklistOptions
): Promise<AgentChecklistResponse>;

export interface getConversationCommunicationAgentchecklistJobOptions {
  signal?: AbortSignal;
}
export declare function getConversationCommunicationAgentchecklistJob(
  client: GenesysPKCEClient,
  conversationId: string,
  communicationId: string,
  agentChecklistId: string,
  jobId: string,
  options?: getConversationCommunicationAgentchecklistJobOptions
): Promise<ChecklistInferenceJobResponse>;

export interface getConversationCommunicationAgentchecklistsOptions {
  signal?: AbortSignal;
}
export declare function getConversationCommunicationAgentchecklists(
  client: GenesysPKCEClient,
  conversationId: string,
  communicationId: string,
  options?: getConversationCommunicationAgentchecklistsOptions
): Promise<AgentChecklistResponseList>;

export interface getConversationCommunicationInternalmessageOptions {
  signal?: AbortSignal;
}
export declare function getConversationCommunicationInternalmessage(
  client: GenesysPKCEClient,
  conversationId: string,
  communicationId: string,
  messageId: string,
  options?: getConversationCommunicationInternalmessageOptions
): Promise<InternalMessageData>;

export interface getConversationCommunicationInternalmessagesOptions {
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function getConversationCommunicationInternalmessages(
  client: GenesysPKCEClient,
  conversationId: string,
  communicationId: string,
  options?: getConversationCommunicationInternalmessagesOptions
): Promise<InternalMessageDataEntityListing>;

export declare function getConversationCommunicationInternalmessagesAllPages(
  client: GenesysPKCEClient,
  conversationId: string,
  communicationId: string,
  options?: getConversationCommunicationInternalmessagesOptions
): Promise<InternalMessageData[]>;

export interface getConversationCustomattributeOptions {
  signal?: AbortSignal;
}
export declare function getConversationCustomattribute(
  client: GenesysPKCEClient,
  conversationId: string,
  attributesId: string,
  options?: getConversationCustomattributeOptions
): Promise<CustomAttributes>;

export interface getConversationCustomattributesOptions {
  signal?: AbortSignal;
}
export declare function getConversationCustomattributes(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getConversationCustomattributesOptions
): Promise<CustomAttributesListing>;

export interface getConversationParticipantSecureivrsessionOptions {
  signal?: AbortSignal;
}
export declare function getConversationParticipantSecureivrsession(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  secureSessionId: string,
  options?: getConversationParticipantSecureivrsessionOptions
): Promise<SecureSession>;

export interface getConversationParticipantSecureivrsessionsOptions {
  signal?: AbortSignal;
}
export declare function getConversationParticipantSecureivrsessions(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  options?: getConversationParticipantSecureivrsessionsOptions
): Promise<SecureSessionEntityListing>;

export interface getConversationParticipantWrapupOptions {
  provisional?: boolean;
  signal?: AbortSignal;
}
export declare function getConversationParticipantWrapup(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  options?: getConversationParticipantWrapupOptions
): Promise<AssignedWrapupCode>;

export interface getConversationParticipantWrapupcodesOptions {
  signal?: AbortSignal;
}
export declare function getConversationParticipantWrapupcodes(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  options?: getConversationParticipantWrapupcodesOptions
): Promise<WrapupCode[]>;

export interface getConversationSecureattributesOptions {
  signal?: AbortSignal;
}
export declare function getConversationSecureattributes(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getConversationSecureattributesOptions
): Promise<ConversationSecureAttributes>;

export interface getConversationSuggestionOptions {
  signal?: AbortSignal;
}
export declare function getConversationSuggestion(
  client: GenesysPKCEClient,
  conversationId: string,
  suggestionId: string,
  options?: getConversationSuggestionOptions
): Promise<Suggestion>;

export interface getConversationSuggestionsOptions {
  before?: string;
  after?: string;
  pageSize?: string;
  type?: string;
  state?: string;
  signal?: AbortSignal;
}
export declare function getConversationSuggestions(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getConversationSuggestionsOptions
): Promise<SuggestionListing>;

export interface getConversationSummariesOptions {
  signal?: AbortSignal;
}
export declare function getConversationSummaries(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getConversationSummariesOptions
): Promise<ConversationSummariesGetResponse>;

export interface getConversationSummaryOptions {
  signal?: AbortSignal;
}
export declare function getConversationSummary(
  client: GenesysPKCEClient,
  conversationId: string,
  summaryId: string,
  options?: getConversationSummaryOptions
): Promise<ConversationSummary>;

export interface getConversationsOptions {
  communicationType?: string;
  signal?: AbortSignal;
}
export declare function getConversations(
  client: GenesysPKCEClient,
  options?: getConversationsOptions
): Promise<ConversationEntityListing>;

export interface getConversationsCallOptions {
  signal?: AbortSignal;
}
export declare function getConversationsCall(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getConversationsCallOptions
): Promise<CallConversation>;

export interface getConversationsCallParticipantCommunicationWrapupOptions {
  provisional?: boolean;
  signal?: AbortSignal;
}
export declare function getConversationsCallParticipantCommunicationWrapup(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  options?: getConversationsCallParticipantCommunicationWrapupOptions
): Promise<AssignedWrapupCode>;

export interface getConversationsCallParticipantWrapupOptions {
  provisional?: boolean;
  signal?: AbortSignal;
}
export declare function getConversationsCallParticipantWrapup(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  options?: getConversationsCallParticipantWrapupOptions
): Promise<AssignedWrapupCode>;

export interface getConversationsCallParticipantWrapupcodesOptions {
  signal?: AbortSignal;
}
export declare function getConversationsCallParticipantWrapupcodes(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  options?: getConversationsCallParticipantWrapupcodesOptions
): Promise<WrapupCode[]>;

export interface getConversationsCallbackOptions {
  signal?: AbortSignal;
}
export declare function getConversationsCallback(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getConversationsCallbackOptions
): Promise<CallbackConversation>;

export interface getConversationsCallbackParticipantCommunicationWrapupOptions {
  provisional?: boolean;
  signal?: AbortSignal;
}
export declare function getConversationsCallbackParticipantCommunicationWrapup(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  options?: getConversationsCallbackParticipantCommunicationWrapupOptions
): Promise<AssignedWrapupCode>;

export interface getConversationsCallbackParticipantWrapupOptions {
  provisional?: boolean;
  signal?: AbortSignal;
}
export declare function getConversationsCallbackParticipantWrapup(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  options?: getConversationsCallbackParticipantWrapupOptions
): Promise<AssignedWrapupCode>;

export interface getConversationsCallbackParticipantWrapupcodesOptions {
  signal?: AbortSignal;
}
export declare function getConversationsCallbackParticipantWrapupcodes(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  options?: getConversationsCallbackParticipantWrapupcodesOptions
): Promise<WrapupCode[]>;

export interface getConversationsCallbacksOptions {
  signal?: AbortSignal;
}
export declare function getConversationsCallbacks(
  client: GenesysPKCEClient,
  options?: getConversationsCallbacksOptions
): Promise<CallbackConversationEntityListing>;

export interface getConversationsCallsOptions {
  signal?: AbortSignal;
}
export declare function getConversationsCalls(
  client: GenesysPKCEClient,
  options?: getConversationsCallsOptions
): Promise<CallConversationEntityListing>;

export interface getConversationsCallsHistoryOptions {
  pageSize?: number;
  pageNumber?: number;
  interval?: string;
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getConversationsCallsHistory(
  client: GenesysPKCEClient,
  options?: getConversationsCallsHistoryOptions
): Promise<CallHistoryConversationEntityListing>;

export declare function getConversationsCallsHistoryAllPages(
  client: GenesysPKCEClient,
  options?: getConversationsCallsHistoryOptions
): Promise<CallHistoryConversation[]>;

export interface getConversationsCallsMaximumconferencepartiesOptions {
  signal?: AbortSignal;
}
export declare function getConversationsCallsMaximumconferenceparties(
  client: GenesysPKCEClient,
  options?: getConversationsCallsMaximumconferencepartiesOptions
): Promise<MaxParticipants>;

export interface getConversationsCobrowsesessionOptions {
  signal?: AbortSignal;
}
export declare function getConversationsCobrowsesession(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getConversationsCobrowsesessionOptions
): Promise<CobrowseConversation>;

export interface getConversationsCobrowsesessionParticipantCommunicationWrapupOptions {
  provisional?: boolean;
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getConversationsCobrowsesessionParticipantCommunicationWrapup(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  options?: getConversationsCobrowsesessionParticipantCommunicationWrapupOptions
): Promise<AssignedWrapupCode>;

export interface getConversationsCobrowsesessionParticipantWrapupOptions {
  provisional?: boolean;
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getConversationsCobrowsesessionParticipantWrapup(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  options?: getConversationsCobrowsesessionParticipantWrapupOptions
): Promise<AssignedWrapupCode>;

export interface getConversationsCobrowsesessionParticipantWrapupcodesOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getConversationsCobrowsesessionParticipantWrapupcodes(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  options?: getConversationsCobrowsesessionParticipantWrapupcodesOptions
): Promise<WrapupCode[]>;

export interface getConversationsCobrowsesessionsOptions {
  signal?: AbortSignal;
}
export declare function getConversationsCobrowsesessions(
  client: GenesysPKCEClient,
  options?: getConversationsCobrowsesessionsOptions
): Promise<CobrowseConversationEntityListing>;

export interface getConversationsCustomattributesSchemaOptions {
  signal?: AbortSignal;
}
export declare function getConversationsCustomattributesSchema(
  client: GenesysPKCEClient,
  schemaId: string,
  options?: getConversationsCustomattributesSchemaOptions
): Promise<ConversationDataSchema>;

export interface getConversationsCustomattributesSchemaVersionOptions {
  signal?: AbortSignal;
}
export declare function getConversationsCustomattributesSchemaVersion(
  client: GenesysPKCEClient,
  schemaId: string,
  versionId: string,
  options?: getConversationsCustomattributesSchemaVersionOptions
): Promise<ConversationDataSchema>;

export interface getConversationsCustomattributesSchemaVersionsOptions {
  signal?: AbortSignal;
}
export declare function getConversationsCustomattributesSchemaVersions(
  client: GenesysPKCEClient,
  schemaId: string,
  options?: getConversationsCustomattributesSchemaVersionsOptions
): Promise<ConversationDataSchemaListing>;

export interface getConversationsCustomattributesSchemasOptions {
  signal?: AbortSignal;
}
export declare function getConversationsCustomattributesSchemas(
  client: GenesysPKCEClient,
  options?: getConversationsCustomattributesSchemasOptions
): Promise<ConversationDataSchemaListing>;

export interface getConversationsCustomattributesSchemasCoretypeOptions {
  signal?: AbortSignal;
}
export declare function getConversationsCustomattributesSchemasCoretype(
  client: GenesysPKCEClient,
  coreTypeName: string,
  options?: getConversationsCustomattributesSchemasCoretypeOptions
): Promise<Coretype>;

export interface getConversationsCustomattributesSchemasCoretypesOptions {
  signal?: AbortSignal;
}
export declare function getConversationsCustomattributesSchemasCoretypes(
  client: GenesysPKCEClient,
  options?: getConversationsCustomattributesSchemasCoretypesOptions
): Promise<CoretypeListing>;

export interface getConversationsCustomattributesSchemasLimitsOptions {
  signal?: AbortSignal;
}
export declare function getConversationsCustomattributesSchemasLimits(
  client: GenesysPKCEClient,
  options?: getConversationsCustomattributesSchemasLimitsOptions
): Promise<SchemaQuantityLimits>;

export interface getConversationsEmailOptions {
  signal?: AbortSignal;
}
export declare function getConversationsEmail(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getConversationsEmailOptions
): Promise<EmailConversation>;

export interface getConversationsEmailMessageOptions {
  signal?: AbortSignal;
}
export declare function getConversationsEmailMessage(
  client: GenesysPKCEClient,
  conversationId: string,
  messageId: string,
  options?: getConversationsEmailMessageOptions
): Promise<EmailMessage>;

export interface getConversationsEmailMessagesOptions {
  includeAgentlessStitchedMessages?: boolean;
  signal?: AbortSignal;
}
export declare function getConversationsEmailMessages(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getConversationsEmailMessagesOptions
): Promise<EmailMessagePreviewListing>;

export interface getConversationsEmailMessagesDraftOptions {
  signal?: AbortSignal;
}
export declare function getConversationsEmailMessagesDraft(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getConversationsEmailMessagesDraftOptions
): Promise<EmailMessage>;

export interface getConversationsEmailParticipantCommunicationWrapupOptions {
  provisional?: boolean;
  signal?: AbortSignal;
}
export declare function getConversationsEmailParticipantCommunicationWrapup(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  options?: getConversationsEmailParticipantCommunicationWrapupOptions
): Promise<AssignedWrapupCode>;

export interface getConversationsEmailParticipantWrapupOptions {
  provisional?: boolean;
  signal?: AbortSignal;
}
export declare function getConversationsEmailParticipantWrapup(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  options?: getConversationsEmailParticipantWrapupOptions
): Promise<AssignedWrapupCode>;

export interface getConversationsEmailParticipantWrapupcodesOptions {
  signal?: AbortSignal;
}
export declare function getConversationsEmailParticipantWrapupcodes(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  options?: getConversationsEmailParticipantWrapupcodesOptions
): Promise<WrapupCode[]>;

export interface getConversationsEmailSettingsOptions {
  signal?: AbortSignal;
}
export declare function getConversationsEmailSettings(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getConversationsEmailSettingsOptions
): Promise<EmailsSettings>;

export interface getConversationsEmailsOptions {
  signal?: AbortSignal;
}
export declare function getConversationsEmails(
  client: GenesysPKCEClient,
  options?: getConversationsEmailsOptions
): Promise<EmailConversationEntityListing>;

export interface getConversationsInternalmessageOptions {
  signal?: AbortSignal;
}
export declare function getConversationsInternalmessage(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getConversationsInternalmessageOptions
): Promise<InternalMessageConversation>;

export interface getConversationsInternalmessagesOptions {
  signal?: AbortSignal;
}
export declare function getConversationsInternalmessages(
  client: GenesysPKCEClient,
  options?: getConversationsInternalmessagesOptions
): Promise<InternalMessageConversationEntityListing>;

export interface getConversationsKeyconfigurationOptions {
  signal?: AbortSignal;
}
export declare function getConversationsKeyconfiguration(
  client: GenesysPKCEClient,
  keyconfigurationsId: string,
  options?: getConversationsKeyconfigurationOptions
): Promise<ConversationEncryptionConfiguration>;

export interface getConversationsKeyconfigurationsOptions {
  signal?: AbortSignal;
}
export declare function getConversationsKeyconfigurations(
  client: GenesysPKCEClient,
  options?: getConversationsKeyconfigurationsOptions
): Promise<ConversationEncryptionConfigurationListing>;

export interface getConversationsMessageOptions {
  signal?: AbortSignal;
}
export declare function getConversationsMessage(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getConversationsMessageOptions
): Promise<MessageConversation>;

export interface getConversationsMessageCommunicationMessagesMediaOptions {
  status?: string;
  pageNumber?: number;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getConversationsMessageCommunicationMessagesMedia(
  client: GenesysPKCEClient,
  conversationId: string,
  communicationId: string,
  options?: getConversationsMessageCommunicationMessagesMediaOptions
): Promise<MessageMediaListing>;

export declare function getConversationsMessageCommunicationMessagesMediaAllPages(
  client: GenesysPKCEClient,
  conversationId: string,
  communicationId: string,
  options?: getConversationsMessageCommunicationMessagesMediaOptions
): Promise<MessageMediaData[]>;

export interface getConversationsMessageCommunicationMessagesMediaMediaIdOptions {
  signal?: AbortSignal;
}
export declare function getConversationsMessageCommunicationMessagesMediaMediaId(
  client: GenesysPKCEClient,
  conversationId: string,
  communicationId: string,
  mediaId: string,
  options?: getConversationsMessageCommunicationMessagesMediaMediaIdOptions
): Promise<MessageMediaData>;

export interface getConversationsMessageDetailsOptions {
  signal?: AbortSignal;
}
export declare function getConversationsMessageDetails(
  client: GenesysPKCEClient,
  messageId: string,
  options?: getConversationsMessageDetailsOptions
): Promise<MessageData>;

export interface getConversationsMessageMessageOptions {
  signal?: AbortSignal;
}
export declare function getConversationsMessageMessage(
  client: GenesysPKCEClient,
  conversationId: string,
  messageId: string,
  options?: getConversationsMessageMessageOptions
): Promise<MessageData>;

export interface getConversationsMessageParticipantCommunicationWrapupOptions {
  provisional?: boolean;
  signal?: AbortSignal;
}
export declare function getConversationsMessageParticipantCommunicationWrapup(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  options?: getConversationsMessageParticipantCommunicationWrapupOptions
): Promise<AssignedWrapupCode>;

export interface getConversationsMessageParticipantWrapupOptions {
  provisional?: boolean;
  signal?: AbortSignal;
}
export declare function getConversationsMessageParticipantWrapup(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  options?: getConversationsMessageParticipantWrapupOptions
): Promise<AssignedWrapupCode>;

export interface getConversationsMessageParticipantWrapupcodesOptions {
  signal?: AbortSignal;
}
export declare function getConversationsMessageParticipantWrapupcodes(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  options?: getConversationsMessageParticipantWrapupcodesOptions
): Promise<WrapupCode[]>;

export interface getConversationsMessagesOptions {
  signal?: AbortSignal;
}
export declare function getConversationsMessages(
  client: GenesysPKCEClient,
  options?: getConversationsMessagesOptions
): Promise<MessageConversationEntityListing>;

export interface getConversationsMessagesCachedmediaOptions {
  pageSize?: number;
  pageNumber?: number;
  url?: string;
  signal?: AbortSignal;
}
export declare function getConversationsMessagesCachedmedia(
  client: GenesysPKCEClient,
  options?: getConversationsMessagesCachedmediaOptions
): Promise<CachedMediaItemEntityListing>;

export declare function getConversationsMessagesCachedmediaAllPages(
  client: GenesysPKCEClient,
  options?: getConversationsMessagesCachedmediaOptions
): Promise<CachedMediaItem[]>;

export interface getConversationsMessagesCachedmediaCachedMediaItemIdOptions {
  signal?: AbortSignal;
}
export declare function getConversationsMessagesCachedmediaCachedMediaItemId(
  client: GenesysPKCEClient,
  cachedMediaItemId: string,
  options?: getConversationsMessagesCachedmediaCachedMediaItemIdOptions
): Promise<CachedMediaItem>;

export interface getConversationsMessagingFacebookAppOptions {
  signal?: AbortSignal;
}
export declare function getConversationsMessagingFacebookApp(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingFacebookAppOptions
): Promise<FacebookAppCredentials>;

export interface getConversationsMessagingFacebookPermissionsOptions {
  signal?: AbortSignal;
}
export declare function getConversationsMessagingFacebookPermissions(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingFacebookPermissionsOptions
): Promise<FacebookPermissionEntityListing>;

export interface getConversationsMessagingIdentityresolutionIntegrationsAppleIntegrationIdOptions {
  signal?: AbortSignal;
}
export declare function getConversationsMessagingIdentityresolutionIntegrationsAppleIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: getConversationsMessagingIdentityresolutionIntegrationsAppleIntegrationIdOptions
): Promise<AppleIdentityResolutionConfig>;

export interface getConversationsMessagingIdentityresolutionIntegrationsFacebookIntegrationIdOptions {
  signal?: AbortSignal;
}
export declare function getConversationsMessagingIdentityresolutionIntegrationsFacebookIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: getConversationsMessagingIdentityresolutionIntegrationsFacebookIntegrationIdOptions
): Promise<FacebookIdentityResolutionConfig>;

export interface getConversationsMessagingIdentityresolutionIntegrationsInstagramIntegrationIdOptions {
  signal?: AbortSignal;
}
export declare function getConversationsMessagingIdentityresolutionIntegrationsInstagramIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: getConversationsMessagingIdentityresolutionIntegrationsInstagramIntegrationIdOptions
): Promise<InstagramIdentityResolutionConfig>;

export interface getConversationsMessagingIdentityresolutionIntegrationsOpenIntegrationIdOptions {
  signal?: AbortSignal;
}
export declare function getConversationsMessagingIdentityresolutionIntegrationsOpenIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: getConversationsMessagingIdentityresolutionIntegrationsOpenIntegrationIdOptions
): Promise<OpenMessagingIdentityResolutionConfig>;

export interface getConversationsMessagingIdentityresolutionIntegrationsTwitterIntegrationIdOptions {
  signal?: AbortSignal;
}
export declare function getConversationsMessagingIdentityresolutionIntegrationsTwitterIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: getConversationsMessagingIdentityresolutionIntegrationsTwitterIntegrationIdOptions
): Promise<TwitterIdentityResolutionConfig>;

export interface getConversationsMessagingIdentityresolutionIntegrationsWhatsappIntegrationIdOptions {
  signal?: AbortSignal;
}
export declare function getConversationsMessagingIdentityresolutionIntegrationsWhatsappIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: getConversationsMessagingIdentityresolutionIntegrationsWhatsappIntegrationIdOptions
): Promise<WhatsAppIdentityResolutionConfig>;

export interface getConversationsMessagingIntegrationTwitterOauthSettingsOptions {
  signal?: AbortSignal;
}
export declare function getConversationsMessagingIntegrationTwitterOauthSettings(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: getConversationsMessagingIntegrationTwitterOauthSettingsOptions
): Promise<TwitterOAuthSettings>;

export interface getConversationsMessagingIntegrationsOptions {
  pageSize?: number;
  pageNumber?: number;
  expand?: string[];
  supportedContentId?: string;
  messagingSettingId?: string;
  signal?: AbortSignal;
}
export declare function getConversationsMessagingIntegrations(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingIntegrationsOptions
): Promise<MessagingIntegrationEntityListing>;

export declare function getConversationsMessagingIntegrationsAllPages(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingIntegrationsOptions
): Promise<MessagingIntegration[]>;

export interface getConversationsMessagingIntegrationsAppleOptions {
  pageSize?: number;
  pageNumber?: number;
  expand?: string;
  supportedContentId?: string;
  messagingSettingId?: string;
  signal?: AbortSignal;
}
export declare function getConversationsMessagingIntegrationsApple(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingIntegrationsAppleOptions
): Promise<AppleIntegrationEntityListing>;

export declare function getConversationsMessagingIntegrationsAppleAllPages(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingIntegrationsAppleOptions
): Promise<AppleIntegration[]>;

export interface getConversationsMessagingIntegrationsAppleIntegrationIdOptions {
  expand?: string;
  signal?: AbortSignal;
}
export declare function getConversationsMessagingIntegrationsAppleIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: getConversationsMessagingIntegrationsAppleIntegrationIdOptions
): Promise<AppleIntegration>;

export interface getConversationsMessagingIntegrationsFacebookOptions {
  pageSize?: number;
  pageNumber?: number;
  expand?: string;
  supportedContentId?: string;
  messagingSettingId?: string;
  signal?: AbortSignal;
}
export declare function getConversationsMessagingIntegrationsFacebook(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingIntegrationsFacebookOptions
): Promise<FacebookIntegrationEntityListing>;

export declare function getConversationsMessagingIntegrationsFacebookAllPages(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingIntegrationsFacebookOptions
): Promise<FacebookIntegration[]>;

export interface getConversationsMessagingIntegrationsFacebookIntegrationIdOptions {
  expand?: string;
  signal?: AbortSignal;
}
export declare function getConversationsMessagingIntegrationsFacebookIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: getConversationsMessagingIntegrationsFacebookIntegrationIdOptions
): Promise<FacebookIntegration>;

export interface getConversationsMessagingIntegrationsInstagramOptions {
  pageSize?: number;
  pageNumber?: number;
  expand?: string;
  supportedContentId?: string;
  messagingSettingId?: string;
  signal?: AbortSignal;
}
export declare function getConversationsMessagingIntegrationsInstagram(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingIntegrationsInstagramOptions
): Promise<InstagramIntegrationEntityListing>;

export declare function getConversationsMessagingIntegrationsInstagramAllPages(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingIntegrationsInstagramOptions
): Promise<InstagramIntegration[]>;

export interface getConversationsMessagingIntegrationsInstagramIntegrationIdOptions {
  expand?: string;
  signal?: AbortSignal;
}
export declare function getConversationsMessagingIntegrationsInstagramIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: getConversationsMessagingIntegrationsInstagramIntegrationIdOptions
): Promise<InstagramIntegration>;

export interface getConversationsMessagingIntegrationsOpenOptions {
  pageSize?: number;
  pageNumber?: number;
  expand?: string;
  supportedContentId?: string;
  messagingSettingId?: string;
  signal?: AbortSignal;
}
export declare function getConversationsMessagingIntegrationsOpen(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingIntegrationsOpenOptions
): Promise<OpenIntegrationEntityListing>;

export declare function getConversationsMessagingIntegrationsOpenAllPages(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingIntegrationsOpenOptions
): Promise<OpenIntegration[]>;

export interface getConversationsMessagingIntegrationsOpenIntegrationIdOptions {
  expand?: string;
  signal?: AbortSignal;
}
export declare function getConversationsMessagingIntegrationsOpenIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: getConversationsMessagingIntegrationsOpenIntegrationIdOptions
): Promise<OpenIntegration>;

export interface getConversationsMessagingIntegrationsTwitterOptions {
  pageSize?: number;
  pageNumber?: number;
  expand?: string;
  supportedContentId?: string;
  messagingSettingId?: string;
  signal?: AbortSignal;
}
export declare function getConversationsMessagingIntegrationsTwitter(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingIntegrationsTwitterOptions
): Promise<TwitterIntegrationEntityListing>;

export declare function getConversationsMessagingIntegrationsTwitterAllPages(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingIntegrationsTwitterOptions
): Promise<TwitterIntegration[]>;

export interface getConversationsMessagingIntegrationsTwitterIntegrationIdOptions {
  expand?: string;
  signal?: AbortSignal;
}
export declare function getConversationsMessagingIntegrationsTwitterIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: getConversationsMessagingIntegrationsTwitterIntegrationIdOptions
): Promise<TwitterIntegration>;

export interface getConversationsMessagingIntegrationsTwitterOauthSettingsOptions {
  signal?: AbortSignal;
}
export declare function getConversationsMessagingIntegrationsTwitterOauthSettings(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingIntegrationsTwitterOauthSettingsOptions
): Promise<TwitterSignupOAuthSettings>;

export interface getConversationsMessagingIntegrationsWhatsappOptions {
  pageSize?: number;
  pageNumber?: number;
  expand?: string;
  supportedContentId?: string;
  messagingSettingId?: string;
  signal?: AbortSignal;
}
export declare function getConversationsMessagingIntegrationsWhatsapp(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingIntegrationsWhatsappOptions
): Promise<WhatsAppIntegrationEntityListing>;

export declare function getConversationsMessagingIntegrationsWhatsappAllPages(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingIntegrationsWhatsappOptions
): Promise<WhatsAppIntegration[]>;

export interface getConversationsMessagingIntegrationsWhatsappIntegrationIdOptions {
  expand?: string;
  signal?: AbortSignal;
}
export declare function getConversationsMessagingIntegrationsWhatsappIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: getConversationsMessagingIntegrationsWhatsappIntegrationIdOptions
): Promise<WhatsAppIntegration>;

export interface getConversationsMessagingOauthAppleCallbackOptions {
  error?: string;
  signal?: AbortSignal;
}
export declare function getConversationsMessagingOauthAppleCallback(
  client: GenesysPKCEClient,
  code: string,
  state: string,
  options?: getConversationsMessagingOauthAppleCallbackOptions
): Promise<OAuthAppleAuthorizationResponse>;

export interface getConversationsMessagingSettingOptions {
  signal?: AbortSignal;
}
export declare function getConversationsMessagingSetting(
  client: GenesysPKCEClient,
  messageSettingId: string,
  options?: getConversationsMessagingSettingOptions
): Promise<MessagingSetting>;

export interface getConversationsMessagingSettingsOptions {
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function getConversationsMessagingSettings(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingSettingsOptions
): Promise<MessagingConfigListing>;

export declare function getConversationsMessagingSettingsAllPages(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingSettingsOptions
): Promise<MessagingSetting[]>;

export interface getConversationsMessagingSettingsDefaultOptions {
  signal?: AbortSignal;
}
export declare function getConversationsMessagingSettingsDefault(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingSettingsDefaultOptions
): Promise<MessagingSetting>;

export interface getConversationsMessagingSupportedcontentOptions {
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function getConversationsMessagingSupportedcontent(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingSupportedcontentOptions
): Promise<SupportedContentListing>;

export declare function getConversationsMessagingSupportedcontentAllPages(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingSupportedcontentOptions
): Promise<SupportedContent[]>;

export interface getConversationsMessagingSupportedcontentDefaultOptions {
  signal?: AbortSignal;
}
export declare function getConversationsMessagingSupportedcontentDefault(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingSupportedcontentDefaultOptions
): Promise<SupportedContent>;

export interface getConversationsMessagingSupportedcontentSupportedContentIdOptions {
  signal?: AbortSignal;
}
export declare function getConversationsMessagingSupportedcontentSupportedContentId(
  client: GenesysPKCEClient,
  supportedContentId: string,
  options?: getConversationsMessagingSupportedcontentSupportedContentIdOptions
): Promise<SupportedContent>;

export interface getConversationsMessagingThreadingtimelineOptions {
  signal?: AbortSignal;
}
export declare function getConversationsMessagingThreadingtimeline(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingThreadingtimelineOptions
): Promise<ConversationThreadingWindow>;

export interface getConversationsScreenmonitorOptions {
  signal?: AbortSignal;
}
export declare function getConversationsScreenmonitor(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getConversationsScreenmonitorOptions
): Promise<ScreenMonitoringConversation>;

export interface getConversationsScreenmonitorsOptions {
  signal?: AbortSignal;
}
export declare function getConversationsScreenmonitors(
  client: GenesysPKCEClient,
  options?: getConversationsScreenmonitorsOptions
): Promise<ScreenMonitoringConversationEntityListing>;

export interface getConversationsScreenshareParticipantCommunicationWrapupOptions {
  provisional?: boolean;
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getConversationsScreenshareParticipantCommunicationWrapup(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  options?: getConversationsScreenshareParticipantCommunicationWrapupOptions
): Promise<AssignedWrapupCode>;

export interface getConversationsSettingsOptions {
  signal?: AbortSignal;
}
export declare function getConversationsSettings(
  client: GenesysPKCEClient,
  options?: getConversationsSettingsOptions
): Promise<Settings>;

export interface getConversationsSocialParticipantCommunicationWrapupOptions {
  provisional?: boolean;
  signal?: AbortSignal;
}
export declare function getConversationsSocialParticipantCommunicationWrapup(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  options?: getConversationsSocialParticipantCommunicationWrapupOptions
): Promise<AssignedWrapupCode>;

export interface getConversationsVideoParticipantCommunicationWrapupOptions {
  provisional?: boolean;
  signal?: AbortSignal;
}
export declare function getConversationsVideoParticipantCommunicationWrapup(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  options?: getConversationsVideoParticipantCommunicationWrapupOptions
): Promise<AssignedWrapupCode>;

export interface getConversationsVideosMeetingOptions {
  signal?: AbortSignal;
}
export declare function getConversationsVideosMeeting(
  client: GenesysPKCEClient,
  meetingId: string,
  options?: getConversationsVideosMeetingOptions
): Promise<MeetingIdRecord>;

export interface patchConversationCustomattributesOptions {
  signal?: AbortSignal;
}
export declare function patchConversationCustomattributes(
  client: GenesysPKCEClient,
  conversationId: string,
  body: CustomAttributesPatchRequest,
  options?: patchConversationCustomattributesOptions
): Promise<void>;

export interface patchConversationCustomattributesBulkOptions {
  signal?: AbortSignal;
}
export declare function patchConversationCustomattributesBulk(
  client: GenesysPKCEClient,
  conversationId: string,
  body: CustomAttributesPatchRequest[],
  options?: patchConversationCustomattributesBulkOptions
): Promise<CustomAttributesBulkUpdateResponseMap>;

export interface patchConversationParticipantOptions {
  signal?: AbortSignal;
}
export declare function patchConversationParticipant(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: MediaParticipantRequest,
  options?: patchConversationParticipantOptions
): Promise<void>;

export interface patchConversationParticipantAttributesOptions {
  signal?: AbortSignal;
}
export declare function patchConversationParticipantAttributes(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: ParticipantAttributes,
  options?: patchConversationParticipantAttributesOptions
): Promise<void>;

export interface patchConversationRecordingstateOptions {
  signal?: AbortSignal;
}
export declare function patchConversationRecordingstate(
  client: GenesysPKCEClient,
  conversationId: string,
  body: SetRecordingState,
  options?: patchConversationRecordingstateOptions
): Promise<void>;

export interface patchConversationSecureattributesOptions {
  signal?: AbortSignal;
}
export declare function patchConversationSecureattributes(
  client: GenesysPKCEClient,
  conversationId: string,
  body: ConversationSecureAttributes,
  options?: patchConversationSecureattributesOptions
): Promise<string>;

export interface patchConversationSuggestionOptions {
  signal?: AbortSignal;
}
export declare function patchConversationSuggestion(
  client: GenesysPKCEClient,
  conversationId: string,
  suggestionId: string,
  body: SuggestionPatchRequest,
  options?: patchConversationSuggestionOptions
): Promise<Suggestion>;

export interface patchConversationSummaryEngagementsOptions {
  signal?: AbortSignal;
}
export declare function patchConversationSummaryEngagements(
  client: GenesysPKCEClient,
  conversationId: string,
  summaryId: string,
  body: EngagementRequest,
  options?: patchConversationSummaryEngagementsOptions
): Promise<void>;

export interface patchConversationSummaryFeedbackOptions {
  signal?: AbortSignal;
}
export declare function patchConversationSummaryFeedback(
  client: GenesysPKCEClient,
  conversationId: string,
  summaryId: string,
  body: FeedbackUpdateRequest,
  options?: patchConversationSummaryFeedbackOptions
): Promise<void>;

export interface patchConversationUtilizationlabelOptions {
  signal?: AbortSignal;
}
export declare function patchConversationUtilizationlabel(
  client: GenesysPKCEClient,
  conversationId: string,
  body: ConversationUtilizationLabelUpdate,
  options?: patchConversationUtilizationlabelOptions
): Promise<string>;

export interface patchConversationsAftercallworkConversationIdParticipantCommunicationOptions {
  signal?: AbortSignal;
}
export declare function patchConversationsAftercallworkConversationIdParticipantCommunication(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  body: AfterCallWorkUpdate,
  options?: patchConversationsAftercallworkConversationIdParticipantCommunicationOptions
): Promise<AfterCallWorkUpdate>;

export interface patchConversationsCallOptions {
  signal?: AbortSignal;
}
export declare function patchConversationsCall(
  client: GenesysPKCEClient,
  conversationId: string,
  body: Conversation,
  options?: patchConversationsCallOptions
): Promise<Conversation>;

export interface patchConversationsCallConferenceOptions {
  signal?: AbortSignal;
}
export declare function patchConversationsCallConference(
  client: GenesysPKCEClient,
  conversationId: string,
  body: UpdateConferenceRequest,
  options?: patchConversationsCallConferenceOptions
): Promise<void>;

export interface patchConversationsCallParticipantOptions {
  signal?: AbortSignal;
}
export declare function patchConversationsCallParticipant(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: MediaParticipantRequest,
  options?: patchConversationsCallParticipantOptions
): Promise<void>;

export interface patchConversationsCallParticipantAttributesOptions {
  signal?: AbortSignal;
}
export declare function patchConversationsCallParticipantAttributes(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: ParticipantAttributes,
  options?: patchConversationsCallParticipantAttributesOptions
): Promise<ParticipantAttributes>;

export interface patchConversationsCallParticipantCommunicationOptions {
  signal?: AbortSignal;
}
export declare function patchConversationsCallParticipantCommunication(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  body: MediaParticipantRequest,
  options?: patchConversationsCallParticipantCommunicationOptions
): Promise<Empty>;

export interface patchConversationsCallParticipantCommunicationPostflowactionOptions {
  signal?: AbortSignal;
}
export declare function patchConversationsCallParticipantCommunicationPostflowaction(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  body: MandatoryPostCallActionInput,
  options?: patchConversationsCallParticipantCommunicationPostflowactionOptions
): Promise<void>;

export interface patchConversationsCallParticipantConsultOptions {
  signal?: AbortSignal;
}
export declare function patchConversationsCallParticipantConsult(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: ConsultTransferUpdate,
  options?: patchConversationsCallParticipantConsultOptions
): Promise<ConsultTransferResponse>;

export interface patchConversationsCallParticipantUserUserIdOptions {
  signal?: AbortSignal;
}
export declare function patchConversationsCallParticipantUserUserId(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  userId: string,
  body: MediaParticipantRequest,
  options?: patchConversationsCallParticipantUserUserIdOptions
): Promise<void>;

export interface patchConversationsCallbackOptions {
  signal?: AbortSignal;
}
export declare function patchConversationsCallback(
  client: GenesysPKCEClient,
  conversationId: string,
  body: Conversation,
  options?: patchConversationsCallbackOptions
): Promise<Conversation>;

export interface patchConversationsCallbackParticipantOptions {
  signal?: AbortSignal;
}
export declare function patchConversationsCallbackParticipant(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: MediaParticipantRequest,
  options?: patchConversationsCallbackParticipantOptions
): Promise<void>;

export interface patchConversationsCallbackParticipantAttributesOptions {
  signal?: AbortSignal;
}
export declare function patchConversationsCallbackParticipantAttributes(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: ParticipantAttributes,
  options?: patchConversationsCallbackParticipantAttributesOptions
): Promise<ParticipantAttributes>;

export interface patchConversationsCallbackParticipantCommunicationOptions {
  signal?: AbortSignal;
}
export declare function patchConversationsCallbackParticipantCommunication(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  body: MediaParticipantRequest,
  options?: patchConversationsCallbackParticipantCommunicationOptions
): Promise<Empty>;

export interface patchConversationsCallbacksOptions {
  signal?: AbortSignal;
}
export declare function patchConversationsCallbacks(
  client: GenesysPKCEClient,
  body: PatchCallbackRequest,
  options?: patchConversationsCallbacksOptions
): Promise<PatchCallbackResponse>;

export interface patchConversationsCobrowsesessionOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function patchConversationsCobrowsesession(
  client: GenesysPKCEClient,
  conversationId: string,
  body: Conversation,
  options?: patchConversationsCobrowsesessionOptions
): Promise<Conversation>;

export interface patchConversationsCobrowsesessionParticipantOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function patchConversationsCobrowsesessionParticipant(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: MediaParticipantRequest,
  options?: patchConversationsCobrowsesessionParticipantOptions
): Promise<void>;

export interface patchConversationsCobrowsesessionParticipantAttributesOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function patchConversationsCobrowsesessionParticipantAttributes(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: ParticipantAttributes,
  options?: patchConversationsCobrowsesessionParticipantAttributesOptions
): Promise<ParticipantAttributes>;

export interface patchConversationsCobrowsesessionParticipantCommunicationOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function patchConversationsCobrowsesessionParticipantCommunication(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  body: MediaParticipantRequest,
  options?: patchConversationsCobrowsesessionParticipantCommunicationOptions
): Promise<Empty>;

export interface patchConversationsEmailOptions {
  signal?: AbortSignal;
}
export declare function patchConversationsEmail(
  client: GenesysPKCEClient,
  conversationId: string,
  body: Conversation,
  options?: patchConversationsEmailOptions
): Promise<Conversation>;

export interface patchConversationsEmailDraftOptions {
  signal?: AbortSignal;
}
export declare function patchConversationsEmailDraft(
  client: GenesysPKCEClient,
  conversationId: string,
  body: PatchDraftRequest,
  options?: patchConversationsEmailDraftOptions
): Promise<EmailMessage>;

export interface patchConversationsEmailMessagesDraftOptions {
  autoFill?: boolean;
  discard?: boolean;
  signal?: AbortSignal;
}
export declare function patchConversationsEmailMessagesDraft(
  client: GenesysPKCEClient,
  conversationId: string,
  body: DraftManipulationRequest,
  options?: patchConversationsEmailMessagesDraftOptions
): Promise<EmailMessage>;

export interface patchConversationsEmailParticipantOptions {
  signal?: AbortSignal;
}
export declare function patchConversationsEmailParticipant(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: MediaParticipantRequest,
  options?: patchConversationsEmailParticipantOptions
): Promise<void>;

export interface patchConversationsEmailParticipantAttributesOptions {
  signal?: AbortSignal;
}
export declare function patchConversationsEmailParticipantAttributes(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: ParticipantAttributes,
  options?: patchConversationsEmailParticipantAttributesOptions
): Promise<ParticipantAttributes>;

export interface patchConversationsEmailParticipantCommunicationOptions {
  signal?: AbortSignal;
}
export declare function patchConversationsEmailParticipantCommunication(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  body: MediaParticipantRequest,
  options?: patchConversationsEmailParticipantCommunicationOptions
): Promise<Empty>;

export interface patchConversationsEmailParticipantParkingstateOptions {
  signal?: AbortSignal;
}
export declare function patchConversationsEmailParticipantParkingstate(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: ParkingStateRequest,
  options?: patchConversationsEmailParticipantParkingstateOptions
): Promise<void>;

export interface patchConversationsMessageOptions {
  signal?: AbortSignal;
}
export declare function patchConversationsMessage(
  client: GenesysPKCEClient,
  conversationId: string,
  body: Conversation,
  options?: patchConversationsMessageOptions
): Promise<Conversation>;

export interface patchConversationsMessageParticipantOptions {
  signal?: AbortSignal;
}
export declare function patchConversationsMessageParticipant(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: MediaParticipantRequest,
  options?: patchConversationsMessageParticipantOptions
): Promise<void>;

export interface patchConversationsMessageParticipantAttributesOptions {
  signal?: AbortSignal;
}
export declare function patchConversationsMessageParticipantAttributes(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: ParticipantAttributes,
  options?: patchConversationsMessageParticipantAttributesOptions
): Promise<ParticipantAttributes>;

export interface patchConversationsMessageParticipantCommunicationOptions {
  signal?: AbortSignal;
}
export declare function patchConversationsMessageParticipantCommunication(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  body: MediaParticipantRequest,
  options?: patchConversationsMessageParticipantCommunicationOptions
): Promise<Empty>;

export interface patchConversationsMessageParticipantParkingstateOptions {
  signal?: AbortSignal;
}
export declare function patchConversationsMessageParticipantParkingstate(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: ParkingStateRequest,
  options?: patchConversationsMessageParticipantParkingstateOptions
): Promise<void>;

export interface patchConversationsMessagingIntegrationsAppleIntegrationIdOptions {
  signal?: AbortSignal;
}
export declare function patchConversationsMessagingIntegrationsAppleIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  body: AppleIntegrationUpdateRequest,
  options?: patchConversationsMessagingIntegrationsAppleIntegrationIdOptions
): Promise<AppleIntegration>;

export interface patchConversationsMessagingIntegrationsFacebookIntegrationIdOptions {
  signal?: AbortSignal;
}
export declare function patchConversationsMessagingIntegrationsFacebookIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  body: FacebookIntegrationUpdateRequest,
  options?: patchConversationsMessagingIntegrationsFacebookIntegrationIdOptions
): Promise<FacebookIntegration>;

export interface patchConversationsMessagingIntegrationsInstagramIntegrationIdOptions {
  signal?: AbortSignal;
}
export declare function patchConversationsMessagingIntegrationsInstagramIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  body: InstagramIntegrationUpdateRequest,
  options?: patchConversationsMessagingIntegrationsInstagramIntegrationIdOptions
): Promise<InstagramIntegration>;

export interface patchConversationsMessagingIntegrationsOpenIntegrationIdOptions {
  signal?: AbortSignal;
}
export declare function patchConversationsMessagingIntegrationsOpenIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  body: OpenIntegrationUpdateRequest,
  options?: patchConversationsMessagingIntegrationsOpenIntegrationIdOptions
): Promise<OpenIntegration>;

export interface patchConversationsMessagingIntegrationsTwitterIntegrationIdOptions {
  signal?: AbortSignal;
}
export declare function patchConversationsMessagingIntegrationsTwitterIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  body: TwitterIntegrationUpdateRequest,
  options?: patchConversationsMessagingIntegrationsTwitterIntegrationIdOptions
): Promise<TwitterIntegration>;

export interface patchConversationsMessagingIntegrationsWhatsappEmbeddedsignupIntegrationIdOptions {
  signal?: AbortSignal;
}
export declare function patchConversationsMessagingIntegrationsWhatsappEmbeddedsignupIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  body: WhatsAppEmbeddedSignupIntegrationActivationRequest,
  options?: patchConversationsMessagingIntegrationsWhatsappEmbeddedsignupIntegrationIdOptions
): Promise<WhatsAppIntegration>;

export interface patchConversationsMessagingIntegrationsWhatsappIntegrationIdOptions {
  signal?: AbortSignal;
}
export declare function patchConversationsMessagingIntegrationsWhatsappIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  body: WhatsAppIntegrationUpdateRequest,
  options?: patchConversationsMessagingIntegrationsWhatsappIntegrationIdOptions
): Promise<WhatsAppIntegration>;

export interface patchConversationsMessagingSettingOptions {
  signal?: AbortSignal;
}
export declare function patchConversationsMessagingSetting(
  client: GenesysPKCEClient,
  messageSettingId: string,
  body: MessagingSettingPatchRequest,
  options?: patchConversationsMessagingSettingOptions
): Promise<MessagingSetting>;

export interface patchConversationsMessagingSupportedcontentSupportedContentIdOptions {
  signal?: AbortSignal;
}
export declare function patchConversationsMessagingSupportedcontentSupportedContentId(
  client: GenesysPKCEClient,
  supportedContentId: string,
  body: SupportedContent,
  options?: patchConversationsMessagingSupportedcontentSupportedContentIdOptions
): Promise<SupportedContent>;

export interface patchConversationsSettingsOptions {
  signal?: AbortSignal;
}
export declare function patchConversationsSettings(
  client: GenesysPKCEClient,
  body: Settings,
  options?: patchConversationsSettingsOptions
): Promise<void>;

export interface postConversationAssignOptions {
  signal?: AbortSignal;
}
export declare function postConversationAssign(
  client: GenesysPKCEClient,
  conversationId: string,
  body: ConversationUser,
  options?: postConversationAssignOptions
): Promise<string>;

export interface postConversationBargeOptions {
  signal?: AbortSignal;
}
export declare function postConversationBarge(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: postConversationBargeOptions
): Promise<void>;

export interface postConversationCobrowseOptions {
  signal?: AbortSignal;
}
export declare function postConversationCobrowse(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: postConversationCobrowseOptions
): Promise<CobrowseWebMessagingSession>;

export interface postConversationCommunicationAgentchecklistOptions {
  signal?: AbortSignal;
}
export declare function postConversationCommunicationAgentchecklist(
  client: GenesysPKCEClient,
  conversationId: string,
  communicationId: string,
  agentChecklistId: string,
  body: ChecklistActivationPayload,
  options?: postConversationCommunicationAgentchecklistOptions
): Promise<AgentChecklistResponse>;

export interface postConversationCommunicationAgentchecklistAgentactionOptions {
  signal?: AbortSignal;
}
export declare function postConversationCommunicationAgentchecklistAgentaction(
  client: GenesysPKCEClient,
  conversationId: string,
  communicationId: string,
  agentChecklistId: string,
  body: AgentActionPayload,
  options?: postConversationCommunicationAgentchecklistAgentactionOptions
): Promise<AgentChecklistResponse>;

export interface postConversationCommunicationAgentchecklistJobsOptions {
  signal?: AbortSignal;
}
export declare function postConversationCommunicationAgentchecklistJobs(
  client: GenesysPKCEClient,
  conversationId: string,
  communicationId: string,
  agentChecklistId: string,
  body: ChecklistInferenceJobPayload,
  options?: postConversationCommunicationAgentchecklistJobsOptions
): Promise<ChecklistInferenceJobCreationResponse>;

export interface postConversationCommunicationAgentchecklistsFinalizeOptions {
  signal?: AbortSignal;
}
export declare function postConversationCommunicationAgentchecklistsFinalize(
  client: GenesysPKCEClient,
  conversationId: string,
  communicationId: string,
  body: ChecklistFinalizePayload,
  options?: postConversationCommunicationAgentchecklistsFinalizeOptions
): Promise<AgentChecklistResponseList>;

export interface postConversationCommunicationInternalmessagesOptions {
  signal?: AbortSignal;
}
export declare function postConversationCommunicationInternalmessages(
  client: GenesysPKCEClient,
  conversationId: string,
  communicationId: string,
  body: InternalMessageRequest,
  options?: postConversationCommunicationInternalmessagesOptions
): Promise<InternalMessageData>;

export interface postConversationDisconnectOptions {
  signal?: AbortSignal;
}
export declare function postConversationDisconnect(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: postConversationDisconnectOptions
): Promise<string>;

export interface postConversationParticipantCallbacksOptions {
  signal?: AbortSignal;
}
export declare function postConversationParticipantCallbacks(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: CreateCallbackOnConversationCommand,
  options?: postConversationParticipantCallbacksOptions
): Promise<void>;

export interface postConversationParticipantDigitsOptions {
  signal?: AbortSignal;
}
export declare function postConversationParticipantDigits(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: Digits,
  options?: postConversationParticipantDigitsOptions
): Promise<void>;

export interface postConversationParticipantInternalmessagesUsersCommunicationsOptions {
  signal?: AbortSignal;
}
export declare function postConversationParticipantInternalmessagesUsersCommunications(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: MessagingConferWithUserRequest,
  options?: postConversationParticipantInternalmessagesUsersCommunicationsOptions
): Promise<MessagingConferResponse>;

export interface postConversationParticipantReplaceOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function postConversationParticipantReplace(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: TransferRequest,
  options?: postConversationParticipantReplaceOptions
): Promise<void>;

export interface postConversationParticipantReplaceAgentOptions {
  signal?: AbortSignal;
}
export declare function postConversationParticipantReplaceAgent(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: TransferToAgentRequest,
  options?: postConversationParticipantReplaceAgentOptions
): Promise<void>;

export interface postConversationParticipantReplaceContactExternalOptions {
  signal?: AbortSignal;
}
export declare function postConversationParticipantReplaceContactExternal(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: TransferToExternalContactRequest,
  options?: postConversationParticipantReplaceContactExternalOptions
): Promise<void>;

export interface postConversationParticipantReplaceExternalOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function postConversationParticipantReplaceExternal(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: TransferToExternalRequest,
  options?: postConversationParticipantReplaceExternalOptions
): Promise<void>;

export interface postConversationParticipantReplaceQueueOptions {
  signal?: AbortSignal;
}
export declare function postConversationParticipantReplaceQueue(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: TransferToQueueRequest,
  options?: postConversationParticipantReplaceQueueOptions
): Promise<void>;

export interface postConversationParticipantSecureivrsessionsOptions {
  signal?: AbortSignal;
}
export declare function postConversationParticipantSecureivrsessions(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: CreateSecureSession,
  options?: postConversationParticipantSecureivrsessionsOptions
): Promise<SecureSession>;

export interface postConversationParticipantTransferOptions {
  signal?: AbortSignal;
}
export declare function postConversationParticipantTransfer(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: TransferToAddressRequest,
  options?: postConversationParticipantTransferOptions
): Promise<void>;

export interface postConversationSuggestionEngagementOptions {
  signal?: AbortSignal;
}
export declare function postConversationSuggestionEngagement(
  client: GenesysPKCEClient,
  conversationId: string,
  suggestionId: string,
  body: SuggestionEngagement,
  options?: postConversationSuggestionEngagementOptions
): Promise<SuggestionEngagement>;

export interface postConversationSuggestionsFeedbackOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function postConversationSuggestionsFeedback(
  client: GenesysPKCEClient,
  conversationId: string,
  body: Feedback,
  options?: postConversationSuggestionsFeedbackOptions
): Promise<void>;

export interface postConversationSummaryFeedbackOptions {
  signal?: AbortSignal;
}
export declare function postConversationSummaryFeedback(
  client: GenesysPKCEClient,
  conversationId: string,
  summaryId: string,
  body: FeedbackAddRequest,
  options?: postConversationSummaryFeedbackOptions
): Promise<void>;

export interface postConversationsCallOptions {
  signal?: AbortSignal;
}
export declare function postConversationsCall(
  client: GenesysPKCEClient,
  conversationId: string,
  body: CallCommand,
  options?: postConversationsCallOptions
): Promise<Conversation>;

export interface postConversationsCallParticipantBargeOptions {
  signal?: AbortSignal;
}
export declare function postConversationsCallParticipantBarge(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  options?: postConversationsCallParticipantBargeOptions
): Promise<void>;

export interface postConversationsCallParticipantCoachOptions {
  signal?: AbortSignal;
}
export declare function postConversationsCallParticipantCoach(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  options?: postConversationsCallParticipantCoachOptions
): Promise<void>;

export interface postConversationsCallParticipantCommunicationSummariesOptions {
  signal?: AbortSignal;
}
export declare function postConversationsCallParticipantCommunicationSummaries(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  body: OnDemandConversationSummaryRequest,
  options?: postConversationsCallParticipantCommunicationSummariesOptions
): Promise<OnDemandSummaryAcceptedResponse>;

export interface postConversationsCallParticipantCommunicationWrapupOptions {
  signal?: AbortSignal;
}
export declare function postConversationsCallParticipantCommunicationWrapup(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  body: WrapupInput,
  options?: postConversationsCallParticipantCommunicationWrapupOptions
): Promise<void>;

export interface postConversationsCallParticipantConsultOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function postConversationsCallParticipantConsult(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: ConsultTransfer,
  options?: postConversationsCallParticipantConsultOptions
): Promise<ConsultTransferResponse>;

export interface postConversationsCallParticipantConsultAgentOptions {
  signal?: AbortSignal;
}
export declare function postConversationsCallParticipantConsultAgent(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: ConsultTransferToAgent,
  options?: postConversationsCallParticipantConsultAgentOptions
): Promise<ConsultTransferResponse>;

export interface postConversationsCallParticipantConsultContactExternalOptions {
  signal?: AbortSignal;
}
export declare function postConversationsCallParticipantConsultContactExternal(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: ConsultTransferToExternalContact,
  options?: postConversationsCallParticipantConsultContactExternalOptions
): Promise<ConsultTransferResponse>;

export interface postConversationsCallParticipantConsultExternalOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function postConversationsCallParticipantConsultExternal(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: ConsultTransferToExternal,
  options?: postConversationsCallParticipantConsultExternalOptions
): Promise<ConsultTransferResponse>;

export interface postConversationsCallParticipantConsultQueueOptions {
  signal?: AbortSignal;
}
export declare function postConversationsCallParticipantConsultQueue(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: ConsultTransferToQueue,
  options?: postConversationsCallParticipantConsultQueueOptions
): Promise<ConsultTransferResponse>;

export interface postConversationsCallParticipantMonitorOptions {
  signal?: AbortSignal;
}
export declare function postConversationsCallParticipantMonitor(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  options?: postConversationsCallParticipantMonitorOptions
): Promise<void>;

export interface postConversationsCallParticipantReplaceOptions {
  signal?: AbortSignal;
}
export declare function postConversationsCallParticipantReplace(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: TransferRequest,
  options?: postConversationsCallParticipantReplaceOptions
): Promise<void>;

export interface postConversationsCallParticipantSnippetRecordOptions {
  signal?: AbortSignal;
}
export declare function postConversationsCallParticipantSnippetRecord(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: SnippetRecordingRequest,
  options?: postConversationsCallParticipantSnippetRecordOptions
): Promise<string>;

export interface postConversationsCallParticipantVoiceConsultOptions {
  signal?: AbortSignal;
}
export declare function postConversationsCallParticipantVoiceConsult(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: ConsultTransferToAddress,
  options?: postConversationsCallParticipantVoiceConsultOptions
): Promise<ConsultTransferResponse>;

export interface postConversationsCallParticipantsOptions {
  signal?: AbortSignal;
}
export declare function postConversationsCallParticipants(
  client: GenesysPKCEClient,
  conversationId: string,
  body: Conversation,
  options?: postConversationsCallParticipantsOptions
): Promise<Conversation>;

export interface postConversationsCallParticipantsUserUserIdOptions {
  signal?: AbortSignal;
}
export declare function postConversationsCallParticipantsUserUserId(
  client: GenesysPKCEClient,
  conversationId: string,
  userId: string,
  body: Conversation,
  options?: postConversationsCallParticipantsUserUserIdOptions
): Promise<Conversation>;

export interface postConversationsCallbackParticipantCommunicationWrapupOptions {
  signal?: AbortSignal;
}
export declare function postConversationsCallbackParticipantCommunicationWrapup(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  body: WrapupInput,
  options?: postConversationsCallbackParticipantCommunicationWrapupOptions
): Promise<void>;

export interface postConversationsCallbackParticipantReplaceOptions {
  signal?: AbortSignal;
}
export declare function postConversationsCallbackParticipantReplace(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: TransferRequest,
  options?: postConversationsCallbackParticipantReplaceOptions
): Promise<void>;

export interface postConversationsCallbacksOptions {
  signal?: AbortSignal;
}
export declare function postConversationsCallbacks(
  client: GenesysPKCEClient,
  body: CreateCallbackCommand,
  options?: postConversationsCallbacksOptions
): Promise<CreateCallbackResponse>;

export interface postConversationsCallbacksBulkDisconnectOptions {
  signal?: AbortSignal;
}
export declare function postConversationsCallbacksBulkDisconnect(
  client: GenesysPKCEClient,
  body: BulkCallbackDisconnectRequest,
  options?: postConversationsCallbacksBulkDisconnectOptions
): Promise<void>;

export interface postConversationsCallbacksBulkUpdateOptions {
  signal?: AbortSignal;
}
export declare function postConversationsCallbacksBulkUpdate(
  client: GenesysPKCEClient,
  body: BulkCallbackPatchRequest,
  options?: postConversationsCallbacksBulkUpdateOptions
): Promise<BulkCallbackPatchResponse>;

export interface postConversationsCallsOptions {
  signal?: AbortSignal;
}
export declare function postConversationsCalls(
  client: GenesysPKCEClient,
  body: CreateCallRequest,
  options?: postConversationsCallsOptions
): Promise<CreateCallResponse>;

export interface postConversationsCallsUserUserIdOptions {
  signal?: AbortSignal;
}
export declare function postConversationsCallsUserUserId(
  client: GenesysPKCEClient,
  userId: string,
  body: CreateCallRequest,
  options?: postConversationsCallsUserUserIdOptions
): Promise<CreateCallResponse>;

export interface postConversationsCobrowsesessionParticipantCommunicationWrapupOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function postConversationsCobrowsesessionParticipantCommunicationWrapup(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  body: WrapupInput,
  options?: postConversationsCobrowsesessionParticipantCommunicationWrapupOptions
): Promise<void>;

export interface postConversationsCobrowsesessionParticipantReplaceOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function postConversationsCobrowsesessionParticipantReplace(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: TransferRequest,
  options?: postConversationsCobrowsesessionParticipantReplaceOptions
): Promise<void>;

export interface postConversationsCustomattributesSchemasOptions {
  signal?: AbortSignal;
}
export declare function postConversationsCustomattributesSchemas(
  client: GenesysPKCEClient,
  body: ConversationJsonSchemaRequest,
  options?: postConversationsCustomattributesSchemasOptions
): Promise<ConversationDataSchema>;

export interface postConversationsCustomattributesSearchOptions {
  signal?: AbortSignal;
}
export declare function postConversationsCustomattributesSearch(
  client: GenesysPKCEClient,
  body: ConversationCustomAttributesSearchRequest,
  options?: postConversationsCustomattributesSearchOptions
): Promise<JsonSearchResponse>;

export interface postConversationsEmailDraftOptions {
  signal?: AbortSignal;
}
export declare function postConversationsEmailDraft(
  client: GenesysPKCEClient,
  conversationId: string,
  body: CreateDraftRequest,
  options?: postConversationsEmailDraftOptions
): Promise<EmailMessage>;

export interface postConversationsEmailInboundmessagesOptions {
  signal?: AbortSignal;
}
export declare function postConversationsEmailInboundmessages(
  client: GenesysPKCEClient,
  conversationId: string,
  body: InboundMessageRequest,
  options?: postConversationsEmailInboundmessagesOptions
): Promise<EmailConversation>;

export interface postConversationsEmailMessagesOptions {
  signal?: AbortSignal;
}
export declare function postConversationsEmailMessages(
  client: GenesysPKCEClient,
  conversationId: string,
  body: EmailMessage,
  options?: postConversationsEmailMessagesOptions
): Promise<EmailMessageReply>;

export interface postConversationsEmailMessagesDraftAttachmentsCopyOptions {
  signal?: AbortSignal;
}
export declare function postConversationsEmailMessagesDraftAttachmentsCopy(
  client: GenesysPKCEClient,
  conversationId: string,
  body: CopyAttachmentsRequest,
  options?: postConversationsEmailMessagesDraftAttachmentsCopyOptions
): Promise<EmailMessage>;

export interface postConversationsEmailMessagesDraftAttachmentsUploadsOptions {
  signal?: AbortSignal;
}
export declare function postConversationsEmailMessagesDraftAttachmentsUploads(
  client: GenesysPKCEClient,
  conversationId: string,
  body: UploadAttachmentRequest,
  options?: postConversationsEmailMessagesDraftAttachmentsUploadsOptions
): Promise<UploadAttachmentResponse>;

export interface postConversationsEmailParticipantCommunicationWrapupOptions {
  signal?: AbortSignal;
}
export declare function postConversationsEmailParticipantCommunicationWrapup(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  body: WrapupInput,
  options?: postConversationsEmailParticipantCommunicationWrapupOptions
): Promise<void>;

export interface postConversationsEmailParticipantReplaceOptions {
  signal?: AbortSignal;
}
export declare function postConversationsEmailParticipantReplace(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: TransferRequest,
  options?: postConversationsEmailParticipantReplaceOptions
): Promise<void>;

export interface postConversationsEmailReconnectOptions {
  signal?: AbortSignal;
}
export declare function postConversationsEmailReconnect(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: postConversationsEmailReconnectOptions
): Promise<void>;

export interface postConversationsEmailSummariesOptions {
  signal?: AbortSignal;
}
export declare function postConversationsEmailSummaries(
  client: GenesysPKCEClient,
  conversationId: string,
  body: OnDemandConversationSummaryRequest,
  options?: postConversationsEmailSummariesOptions
): Promise<OnDemandEmailSummaryAcceptedResponse>;

export interface postConversationsEmailsOptions {
  signal?: AbortSignal;
}
export declare function postConversationsEmails(
  client: GenesysPKCEClient,
  body: CreateEmailRequest,
  options?: postConversationsEmailsOptions
): Promise<EmailConversation>;

export interface postConversationsEmailsAgentlessOptions {
  signal?: AbortSignal;
}
export declare function postConversationsEmailsAgentless(
  client: GenesysPKCEClient,
  body: AgentlessEmailSendRequestDto,
  options?: postConversationsEmailsAgentlessOptions
): Promise<AgentlessEmailSendResponseDto>;

export interface postConversationsFaxesOptions {
  signal?: AbortSignal;
}
export declare function postConversationsFaxes(
  client: GenesysPKCEClient,
  body: FaxSendRequest,
  options?: postConversationsFaxesOptions
): Promise<FaxSendResponse>;

export interface postConversationsKeyconfigurationsOptions {
  signal?: AbortSignal;
}
export declare function postConversationsKeyconfigurations(
  client: GenesysPKCEClient,
  body: ConversationEncryptionConfiguration,
  options?: postConversationsKeyconfigurationsOptions
): Promise<ConversationEncryptionConfiguration>;

export interface postConversationsKeyconfigurationsValidateOptions {
  signal?: AbortSignal;
}
export declare function postConversationsKeyconfigurationsValidate(
  client: GenesysPKCEClient,
  body: ConversationEncryptionConfiguration,
  options?: postConversationsKeyconfigurationsValidateOptions
): Promise<ConversationEncryptionConfiguration>;

export interface postConversationsMessageCommunicationMessagesOptions {
  signal?: AbortSignal;
}
export declare function postConversationsMessageCommunicationMessages(
  client: GenesysPKCEClient,
  conversationId: string,
  communicationId: string,
  body: AdditionalMessage,
  options?: postConversationsMessageCommunicationMessagesOptions
): Promise<MessageData>;

export interface postConversationsMessageCommunicationMessagesMediaUploadsOptions {
  signal?: AbortSignal;
}
export declare function postConversationsMessageCommunicationMessagesMediaUploads(
  client: GenesysPKCEClient,
  conversationId: string,
  communicationId: string,
  body: UploadMediaRequest,
  options?: postConversationsMessageCommunicationMessagesMediaUploadsOptions
): Promise<MessageMediaUploadData>;

export interface postConversationsMessageCommunicationSocialmediaMessagesOptions {
  signal?: AbortSignal;
}
export declare function postConversationsMessageCommunicationSocialmediaMessages(
  client: GenesysPKCEClient,
  conversationId: string,
  communicationId: string,
  body: AdditionalSocialMediaMessage,
  options?: postConversationsMessageCommunicationSocialmediaMessagesOptions
): Promise<SocialMediaMessageData>;

export interface postConversationsMessageCommunicationTypingOptions {
  signal?: AbortSignal;
}
export declare function postConversationsMessageCommunicationTyping(
  client: GenesysPKCEClient,
  conversationId: string,
  communicationId: string,
  body: MessageTypingEventRequest,
  options?: postConversationsMessageCommunicationTypingOptions
): Promise<void>;

export interface postConversationsMessageInboundOpenEventOptions {
  signal?: AbortSignal;
}
export declare function postConversationsMessageInboundOpenEvent(
  client: GenesysPKCEClient,
  integrationId: string,
  body: OpenInboundNormalizedEvent,
  options?: postConversationsMessageInboundOpenEventOptions
): Promise<OpenEventNormalizedMessage>;

export interface postConversationsMessageInboundOpenMessageOptions {
  prefetchConversationId?: boolean;
  signal?: AbortSignal;
}
export declare function postConversationsMessageInboundOpenMessage(
  client: GenesysPKCEClient,
  integrationId: string,
  body: OpenInboundNormalizedMessage,
  options?: postConversationsMessageInboundOpenMessageOptions
): Promise<OpenMessageNormalizedMessage>;

export interface postConversationsMessageInboundOpenReceiptOptions {
  signal?: AbortSignal;
}
export declare function postConversationsMessageInboundOpenReceipt(
  client: GenesysPKCEClient,
  integrationId: string,
  body: OpenInboundNormalizedReceipt,
  options?: postConversationsMessageInboundOpenReceiptOptions
): Promise<OpenReceiptNormalizedMessage>;

export interface postConversationsMessageInboundOpenStructuredResponseOptions {
  signal?: AbortSignal;
}
export declare function postConversationsMessageInboundOpenStructuredResponse(
  client: GenesysPKCEClient,
  integrationId: string,
  body: OpenInboundStructuredResponseMessage,
  options?: postConversationsMessageInboundOpenStructuredResponseOptions
): Promise<OpenStructuredResponseNormalizedMessage>;

export interface postConversationsMessageMessagesBulkOptions {
  signal?: AbortSignal;
}
export declare function postConversationsMessageMessagesBulk(
  client: GenesysPKCEClient,
  conversationId: string,
  body: string[],
  options?: postConversationsMessageMessagesBulkOptions
): Promise<TextMessageListing>;

export interface postConversationsMessageParticipantCommunicationSummariesOptions {
  signal?: AbortSignal;
}
export declare function postConversationsMessageParticipantCommunicationSummaries(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  body: OnDemandConversationSummaryRequest,
  options?: postConversationsMessageParticipantCommunicationSummariesOptions
): Promise<OnDemandSummaryAcceptedResponse>;

export interface postConversationsMessageParticipantCommunicationWrapupOptions {
  signal?: AbortSignal;
}
export declare function postConversationsMessageParticipantCommunicationWrapup(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  body: WrapupInput,
  options?: postConversationsMessageParticipantCommunicationWrapupOptions
): Promise<void>;

export interface postConversationsMessageParticipantMonitorOptions {
  signal?: AbortSignal;
}
export declare function postConversationsMessageParticipantMonitor(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  options?: postConversationsMessageParticipantMonitorOptions
): Promise<void>;

export interface postConversationsMessageParticipantReplaceOptions {
  signal?: AbortSignal;
}
export declare function postConversationsMessageParticipantReplace(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: TransferRequest,
  options?: postConversationsMessageParticipantReplaceOptions
): Promise<void>;

export interface postConversationsMessageParticipantTakeoverOptions {
  signal?: AbortSignal;
}
export declare function postConversationsMessageParticipantTakeover(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  options?: postConversationsMessageParticipantTakeoverOptions
): Promise<void>;

export interface postConversationsMessagesOptions {
  signal?: AbortSignal;
}
export declare function postConversationsMessages(
  client: GenesysPKCEClient,
  body: CreateOutboundMessagingConversationRequest,
  options?: postConversationsMessagesOptions
): Promise<CreateOutboundMessagingConversationResponse>;

export interface postConversationsMessagesAgentlessOptions {
  signal?: AbortSignal;
}
export declare function postConversationsMessagesAgentless(
  client: GenesysPKCEClient,
  body: SendAgentlessOutboundMessageRequest,
  options?: postConversationsMessagesAgentlessOptions
): Promise<SendAgentlessOutboundMessageResponse>;

export interface postConversationsMessagesInboundOpenOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function postConversationsMessagesInboundOpen(
  client: GenesysPKCEClient,
  body: OpenNormalizedMessage,
  options?: postConversationsMessagesInboundOpenOptions
): Promise<OpenNormalizedMessage>;

export interface postConversationsMessagingIntegrationsAppleOptions {
  signal?: AbortSignal;
}
export declare function postConversationsMessagingIntegrationsApple(
  client: GenesysPKCEClient,
  body: AppleIntegrationRequest,
  options?: postConversationsMessagingIntegrationsAppleOptions
): Promise<AppleIntegration>;

export interface postConversationsMessagingIntegrationsFacebookOptions {
  signal?: AbortSignal;
}
export declare function postConversationsMessagingIntegrationsFacebook(
  client: GenesysPKCEClient,
  body: FacebookIntegrationRequest,
  options?: postConversationsMessagingIntegrationsFacebookOptions
): Promise<FacebookIntegration>;

export interface postConversationsMessagingIntegrationsInstagramOptions {
  signal?: AbortSignal;
}
export declare function postConversationsMessagingIntegrationsInstagram(
  client: GenesysPKCEClient,
  body: InstagramIntegrationRequest,
  options?: postConversationsMessagingIntegrationsInstagramOptions
): Promise<InstagramIntegration>;

export interface postConversationsMessagingIntegrationsOpenOptions {
  signal?: AbortSignal;
}
export declare function postConversationsMessagingIntegrationsOpen(
  client: GenesysPKCEClient,
  body: OpenIntegrationRequest,
  options?: postConversationsMessagingIntegrationsOpenOptions
): Promise<OpenIntegration>;

export interface postConversationsMessagingIntegrationsTwitterOptions {
  signal?: AbortSignal;
}
export declare function postConversationsMessagingIntegrationsTwitter(
  client: GenesysPKCEClient,
  body: TwitterIntegrationRequest,
  options?: postConversationsMessagingIntegrationsTwitterOptions
): Promise<TwitterIntegration>;

export interface postConversationsMessagingIntegrationsWhatsappOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function postConversationsMessagingIntegrationsWhatsapp(
  client: GenesysPKCEClient,
  body: WhatsAppIntegrationRequest,
  options?: postConversationsMessagingIntegrationsWhatsappOptions
): Promise<WhatsAppIntegration>;

export interface postConversationsMessagingIntegrationsWhatsappEmbeddedsignupOptions {
  signal?: AbortSignal;
}
export declare function postConversationsMessagingIntegrationsWhatsappEmbeddedsignup(
  client: GenesysPKCEClient,
  body: WhatsAppEmbeddedSignupIntegrationRequest,
  options?: postConversationsMessagingIntegrationsWhatsappEmbeddedsignupOptions
): Promise<WhatsAppIntegration>;

export interface postConversationsMessagingSettingsOptions {
  signal?: AbortSignal;
}
export declare function postConversationsMessagingSettings(
  client: GenesysPKCEClient,
  body: MessagingSettingRequest,
  options?: postConversationsMessagingSettingsOptions
): Promise<MessagingSetting>;

export interface postConversationsMessagingSupportedcontentOptions {
  signal?: AbortSignal;
}
export declare function postConversationsMessagingSupportedcontent(
  client: GenesysPKCEClient,
  body: SupportedContent,
  options?: postConversationsMessagingSupportedcontentOptions
): Promise<SupportedContent>;

export interface postConversationsParticipantsAttributesSearchOptions {
  signal?: AbortSignal;
}
export declare function postConversationsParticipantsAttributesSearch(
  client: GenesysPKCEClient,
  body: ConversationParticipantSearchRequest,
  options?: postConversationsParticipantsAttributesSearchOptions
): Promise<JsonCursorSearchResponse>;

export interface postConversationsScreenshareParticipantCommunicationWrapupOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function postConversationsScreenshareParticipantCommunicationWrapup(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  body: WrapupInput,
  options?: postConversationsScreenshareParticipantCommunicationWrapupOptions
): Promise<void>;

export interface postConversationsSocialParticipantCommunicationWrapupOptions {
  signal?: AbortSignal;
}
export declare function postConversationsSocialParticipantCommunicationWrapup(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  body: WrapupInput,
  options?: postConversationsSocialParticipantCommunicationWrapupOptions
): Promise<void>;

export interface postConversationsVideoParticipantCommunicationWrapupOptions {
  signal?: AbortSignal;
}
export declare function postConversationsVideoParticipantCommunicationWrapup(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  body: WrapupInput,
  options?: postConversationsVideoParticipantCommunicationWrapupOptions
): Promise<void>;

export interface postConversationsVideosMeetingsOptions {
  signal?: AbortSignal;
}
export declare function postConversationsVideosMeetings(
  client: GenesysPKCEClient,
  body: GenerateMeetingIdRequest,
  options?: postConversationsVideosMeetingsOptions
): Promise<MeetingIdRecord>;

export interface putConversationAccessattributesOptions {
  signal?: AbortSignal;
}
export declare function putConversationAccessattributes(
  client: GenesysPKCEClient,
  conversationId: string,
  body: ConversationAccessAttributesUpdate,
  options?: putConversationAccessattributesOptions
): Promise<string>;

export interface putConversationCustomattributesOptions {
  signal?: AbortSignal;
}
export declare function putConversationCustomattributes(
  client: GenesysPKCEClient,
  conversationId: string,
  body: CustomAttributesUpdateRequest,
  options?: putConversationCustomattributesOptions
): Promise<CustomAttributesIdResponse>;

export interface putConversationCustomattributesBulkOptions {
  signal?: AbortSignal;
}
export declare function putConversationCustomattributesBulk(
  client: GenesysPKCEClient,
  conversationId: string,
  body: CustomAttributesUpdateRequest[],
  options?: putConversationCustomattributesBulkOptions
): Promise<CustomAttributesBulkUpdateResponseMap>;

export interface putConversationParticipantFlaggedreasonOptions {
  signal?: AbortSignal;
}
export declare function putConversationParticipantFlaggedreason(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  options?: putConversationParticipantFlaggedreasonOptions
): Promise<void>;

export interface putConversationSecureattributesOptions {
  signal?: AbortSignal;
}
export declare function putConversationSecureattributes(
  client: GenesysPKCEClient,
  conversationId: string,
  body: ConversationSecureAttributes,
  options?: putConversationSecureattributesOptions
): Promise<string>;

export interface putConversationTagsOptions {
  signal?: AbortSignal;
}
export declare function putConversationTags(
  client: GenesysPKCEClient,
  conversationId: string,
  body: ConversationTagsUpdate,
  options?: putConversationTagsOptions
): Promise<string>;

export interface putConversationsCallParticipantCommunicationUuidataOptions {
  signal?: AbortSignal;
}
export declare function putConversationsCallParticipantCommunicationUuidata(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  body: SetUuiDataRequest,
  options?: putConversationsCallParticipantCommunicationUuidataOptions
): Promise<Empty>;

export interface putConversationsCallRecordingstateOptions {
  signal?: AbortSignal;
}
export declare function putConversationsCallRecordingstate(
  client: GenesysPKCEClient,
  conversationId: string,
  body: SetRecordingState,
  options?: putConversationsCallRecordingstateOptions
): Promise<string>;

export interface putConversationsCallbackRecordingstateOptions {
  signal?: AbortSignal;
}
export declare function putConversationsCallbackRecordingstate(
  client: GenesysPKCEClient,
  conversationId: string,
  body: SetRecordingState,
  options?: putConversationsCallbackRecordingstateOptions
): Promise<string>;

export interface putConversationsCobrowsesessionRecordingstateOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function putConversationsCobrowsesessionRecordingstate(
  client: GenesysPKCEClient,
  conversationId: string,
  body: SetRecordingState,
  options?: putConversationsCobrowsesessionRecordingstateOptions
): Promise<string>;

export interface putConversationsCustomattributesSchemaOptions {
  signal?: AbortSignal;
}
export declare function putConversationsCustomattributesSchema(
  client: GenesysPKCEClient,
  schemaId: string,
  body: ConversationSchemaUpdateRequest,
  options?: putConversationsCustomattributesSchemaOptions
): Promise<ConversationDataSchema>;

export interface putConversationsEmailMessagesDraftOptions {
  signal?: AbortSignal;
}
export declare function putConversationsEmailMessagesDraft(
  client: GenesysPKCEClient,
  conversationId: string,
  body: EmailMessage,
  options?: putConversationsEmailMessagesDraftOptions
): Promise<EmailMessage>;

export interface putConversationsEmailRecordingstateOptions {
  signal?: AbortSignal;
}
export declare function putConversationsEmailRecordingstate(
  client: GenesysPKCEClient,
  conversationId: string,
  body: SetRecordingState,
  options?: putConversationsEmailRecordingstateOptions
): Promise<string>;

export interface putConversationsKeyconfigurationOptions {
  signal?: AbortSignal;
}
export declare function putConversationsKeyconfiguration(
  client: GenesysPKCEClient,
  keyconfigurationsId: string,
  body: ConversationEncryptionConfiguration,
  options?: putConversationsKeyconfigurationOptions
): Promise<ConversationEncryptionConfiguration>;

export interface putConversationsMessageRecordingstateOptions {
  signal?: AbortSignal;
}
export declare function putConversationsMessageRecordingstate(
  client: GenesysPKCEClient,
  conversationId: string,
  body: SetRecordingState,
  options?: putConversationsMessageRecordingstateOptions
): Promise<string>;

export interface putConversationsMessagingIdentityresolutionIntegrationsAppleIntegrationIdOptions {
  signal?: AbortSignal;
}
export declare function putConversationsMessagingIdentityresolutionIntegrationsAppleIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  body: AppleIdentityResolutionConfig,
  options?: putConversationsMessagingIdentityresolutionIntegrationsAppleIntegrationIdOptions
): Promise<AppleIdentityResolutionConfig>;

export interface putConversationsMessagingIdentityresolutionIntegrationsFacebookIntegrationIdOptions {
  signal?: AbortSignal;
}
export declare function putConversationsMessagingIdentityresolutionIntegrationsFacebookIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  body: FacebookIdentityResolutionConfig,
  options?: putConversationsMessagingIdentityresolutionIntegrationsFacebookIntegrationIdOptions
): Promise<FacebookIdentityResolutionConfig>;

export interface putConversationsMessagingIdentityresolutionIntegrationsInstagramIntegrationIdOptions {
  signal?: AbortSignal;
}
export declare function putConversationsMessagingIdentityresolutionIntegrationsInstagramIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  body: InstagramIdentityResolutionConfig,
  options?: putConversationsMessagingIdentityresolutionIntegrationsInstagramIntegrationIdOptions
): Promise<InstagramIdentityResolutionConfig>;

export interface putConversationsMessagingIdentityresolutionIntegrationsOpenIntegrationIdOptions {
  signal?: AbortSignal;
}
export declare function putConversationsMessagingIdentityresolutionIntegrationsOpenIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  body: OpenMessagingIdentityResolutionConfig,
  options?: putConversationsMessagingIdentityresolutionIntegrationsOpenIntegrationIdOptions
): Promise<OpenMessagingIdentityResolutionConfig>;

export interface putConversationsMessagingIdentityresolutionIntegrationsTwitterIntegrationIdOptions {
  signal?: AbortSignal;
}
export declare function putConversationsMessagingIdentityresolutionIntegrationsTwitterIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  body: TwitterIdentityResolutionConfig,
  options?: putConversationsMessagingIdentityresolutionIntegrationsTwitterIntegrationIdOptions
): Promise<TwitterIdentityResolutionConfig>;

export interface putConversationsMessagingIdentityresolutionIntegrationsWhatsappIntegrationIdOptions {
  signal?: AbortSignal;
}
export declare function putConversationsMessagingIdentityresolutionIntegrationsWhatsappIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  body: WhatsAppIdentityResolutionConfig,
  options?: putConversationsMessagingIdentityresolutionIntegrationsWhatsappIntegrationIdOptions
): Promise<WhatsAppIdentityResolutionConfig>;

export interface putConversationsMessagingSettingsDefaultOptions {
  signal?: AbortSignal;
}
export declare function putConversationsMessagingSettingsDefault(
  client: GenesysPKCEClient,
  body: MessagingSettingDefaultRequest,
  options?: putConversationsMessagingSettingsDefaultOptions
): Promise<MessagingSetting>;

export interface putConversationsMessagingSupportedcontentDefaultOptions {
  signal?: AbortSignal;
}
export declare function putConversationsMessagingSupportedcontentDefault(
  client: GenesysPKCEClient,
  body: SupportedContentReference,
  options?: putConversationsMessagingSupportedcontentDefaultOptions
): Promise<SupportedContent>;

export interface putConversationsMessagingThreadingtimelineOptions {
  signal?: AbortSignal;
}
export declare function putConversationsMessagingThreadingtimeline(
  client: GenesysPKCEClient,
  body: ConversationThreadingWindow,
  options?: putConversationsMessagingThreadingtimelineOptions
): Promise<ConversationThreadingWindow>;

export interface putConversationsScreenshareRecordingstateOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function putConversationsScreenshareRecordingstate(
  client: GenesysPKCEClient,
  conversationId: string,
  body: SetRecordingState,
  options?: putConversationsScreenshareRecordingstateOptions
): Promise<string>;

export interface putConversationsSocialRecordingstateOptions {
  signal?: AbortSignal;
}
export declare function putConversationsSocialRecordingstate(
  client: GenesysPKCEClient,
  conversationId: string,
  body: SetRecordingState,
  options?: putConversationsSocialRecordingstateOptions
): Promise<string>;

export interface putConversationsVideoRecordingstateOptions {
  signal?: AbortSignal;
}
export declare function putConversationsVideoRecordingstate(
  client: GenesysPKCEClient,
  conversationId: string,
  body: SetRecordingState,
  options?: putConversationsVideoRecordingstateOptions
): Promise<string>;

