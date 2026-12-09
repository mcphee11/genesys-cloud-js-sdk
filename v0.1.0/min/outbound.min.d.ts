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

export interface Agent {
  stage?: string;
}

export interface AgentOwnedMappingPreview {
  agentOwnedColumn?: string;
  email?: string;
  exists?: boolean;
  isQueueMember?: boolean;
  recordCount?: number;
  userId?: string;
}

export interface AgentOwnedMappingPreviewListing {
  entities?: AgentOwnedMappingPreview[];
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

export interface Alteration {
  end?: string;
  start?: string;
  type?: "Exclusion" | "Inclusion";
}

export interface AnswerOption {
  assistanceConditions?: AssistanceCondition[];
  builtInType?: "Selected" | "Unselected";
  contextId?: string;
  id?: string;
  text?: string;
  value?: number;
}

export interface AppendToDncActionSettings {
  expirationDuration?: string;
  expire: boolean;
  listType?: "Rds" | "RdsCustom";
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

export interface AttemptLimits {
  dateCreated?: string;
  dateModified?: string;
  id?: string;
  maxAttemptsPerContact?: number;
  maxAttemptsPerNumber?: number;
  name?: string;
  phoneTypeRecallEntries?: Record<string, Record<string, RecallEntry>>;
  recallEntries?: Record<string, RecallEntry>;
  resetPeriod?: string;
  selfUri?: string;
  timeZoneId?: string;
  version?: number;
}

export interface AttemptLimitsEntityListing {
  entities?: AttemptLimits[];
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

export interface AtzmTimeSlot {
  earliestCallableTime?: string;
  latestCallableTime?: string;
}

export interface AtzmTimeSlotWithTimeZone {
  earliestCallableTime?: string;
  latestCallableTime?: string;
  timeZoneId?: string;
}

export interface AutomatedAnswer {
  answerId?: string;
  type?: "HighestScoring" | "NotApplicable" | "AiScoring" | "EvaluationAssistance" | "LowestScoring" | "UserDefined";
}

export interface AutomaticTimeZoneMappingSettings {
  callableWindows?: CallableWindow[];
  supportedCountries?: string[];
}

export interface Biography {
  biography?: string;
  education?: Education[];
  hobbies?: string[];
  interests?: string[];
  spouse?: string;
}

export interface BulkEntityErrorContactList {
  code?: string;
  details?: BulkErrorDetail[];
  entity?: ContactList;
  message?: string;
  retryable?: boolean;
  status?: number;
}

export interface BulkErrorDetail {
  fieldName?: string;
  message?: string;
  value?: string;
}

export interface BulkResponseResultContactListContactListBulkEntityErrorContactList {
  entity?: ContactList;
  error?: BulkEntityErrorContactList;
  id?: string;
  status?: number;
  success?: boolean;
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

export interface CallBasic {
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

export interface CallRecord {
  lastAttempt?: string;
  lastResult?: string;
}

export interface CallableContactsDiagnostic {
  attemptLimits?: DomainEntityRef;
  callableTimeSet?: DomainEntityRef;
  dncLists?: DomainEntityRef[];
  ruleSets?: DomainEntityRef[];
}

export interface CallableTime {
  name?: string;
  timeSlots: CampaignTimeSlot[];
  timeZoneId: string;
}

export interface CallableTimeSet {
  callableTimes: CallableTime[];
  dateCreated?: string;
  dateModified?: string;
  id?: string;
  name: string;
  selfUri?: string;
  version?: number;
}

export interface CallableTimeSetEntityListing {
  entities?: CallableTimeSet[];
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

export interface CallableWindow {
  mapped?: AtzmTimeSlot;
  unmapped?: AtzmTimeSlotWithTimeZone;
}

export interface CallbackBasic {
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

export interface CampaignBusinessCategoryMetrics {
  failureCount?: number;
  neutralCount?: number;
  successCount?: number;
}

export interface CampaignDiagnosticCampaignHealthState {
  dateEnd?: string;
  dateStart?: string;
  state?: "healthy" | "WaitingForAgents" | "WaitingForContacts" | "WaitingForLines" | "WarnThresholdCPS" | "WarnMaxCPAalarm";
}

export interface CampaignDiagnosticCampaignState {
  dateEnd?: string;
  dateStart?: string;
  dialingMode?: "agentless" | "preview" | "power" | "predictive" | "progressive" | "external";
  state?: "on" | "stopping" | "off" | "complete" | "invalid" | "forced_off" | "forced_stopping";
}

export interface CampaignDiagnosticConfigChange {
  action?: "Update" | "Create" | "Delete";
  date?: string;
  field?: string;
  value?: string;
}

export interface CampaignDiagnosticCurrentState {
  alwaysRunning?: boolean;
  campaign?: AddressableEntityRef;
  campaignStatus?: "on" | "stopping" | "off" | "complete" | "invalid" | "forced_off" | "forced_stopping";
  configurationAlert?: boolean;
  configuredAbandonRate?: number;
  configuredCallsPerAgent?: number;
  date?: string;
  dialingMode?: "agentless" | "preview" | "power" | "predictive" | "progressive" | "external";
  division?: AddressableEntityRef;
  inSchedule?: boolean;
  inSequence?: boolean;
  operationalAlert?: boolean;
  outboundLineCount?: number;
  relativeWeight?: number;
  sharedList?: boolean;
  validationReport?: CampaignDiagnosticValidationReport;
  waitingForAgents?: boolean;
  waitingForContacts?: boolean;
  waitingForLines?: boolean;
  warnMaxCallsPerAgentAlarm?: boolean;
  warnThresholdCPS?: boolean;
}

export interface CampaignDiagnosticCurrentStateBulkRetrieveBody {
  campaignIds: string[];
  divisionIds?: string[];
}

export interface CampaignDiagnosticCurrentStateEntityListing {
  entities?: CampaignDiagnosticCurrentState[];
  total?: number;
}

export interface CampaignDiagnosticSummary {
  campaignHealthStates?: CampaignDiagnosticCampaignHealthState[];
  campaignId?: string;
  campaignInfo?: CampaignDiagnosticWindow[];
  campaignStates?: CampaignDiagnosticCampaignState[];
  configChanges?: CampaignDiagnosticConfigChange[];
  dateEnd?: string;
  dateStart?: string;
}

export interface CampaignDiagnosticUserParam {
  key?: string;
  value?: string;
}

export interface CampaignDiagnosticValidationReport {
  configurationAlertItems?: CampaignDiagnosticValidationReportItem[];
  infoMessageItems?: CampaignDiagnosticValidationReportItem[];
  operationalAlertItems?: CampaignDiagnosticValidationReportItem[];
}

export interface CampaignDiagnosticValidationReportItem {
  errorCode?: string;
  userParams?: CampaignDiagnosticUserParam[];
}

export interface CampaignDiagnosticWindow {
  dateEnd?: string;
  dateStart?: string;
  state?: "WarnMaxCPAalarm";
}

export interface CampaignDiagnostics {
  callableContacts?: CallableContactsDiagnostic;
  campaignErrors?: RestErrorDetail[];
  campaignSkillStatistics?: CampaignSkillStatistics;
  effectiveIdleAgents?: number;
  filteredOutContactsCount?: number;
  idleAgents?: number;
  linesUtilization?: CampaignLinesUtilization;
  numberOfContactsCalled?: number;
  outstandingInteractionsCount?: number;
  queueUtilizationDiagnostic?: QueueUtilizationDiagnostic;
  ruleSetDiagnostics?: RuleSetDiagnostic[];
  scheduledInteractionsCount?: number;
  timeZoneRescheduledCallsCount?: number;
  totalNumberOfContacts?: number;
}

export interface CampaignDivisionView {
  division?: Division;
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface CampaignDivisionViewListing {
  entities?: CampaignDivisionView[];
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

export interface CampaignEntityListing {
  entities?: Campaign[];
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

export interface CampaignInteraction {
  activePreviewCall?: boolean;
  agent?: DomainEntityRef;
  callPlacedTime?: string;
  callRoutedTime?: string;
  callerAddress?: string;
  callerName?: string;
  campaign?: DomainEntityRef;
  contact?: DomainEntityRef;
  conversation?: ConversationBasic;
  creationTime?: string;
  destinationAddress?: string;
  dialerSystemParticipantId?: string;
  dialingMode?: string;
  disposition?: "DISCONNECT" | "LIVE_VOICE" | "BUSY" | "MACHINE" | "NO_ANSWER" | "SIT_CALLABLE" | "SIT_UNCALLABLE" | "FAX";
  id?: string;
  lastActivePreviewWrapupTime?: string;
  previewConnectedTime?: string;
  previewPopDeliveredTime?: string;
  queue?: DomainEntityRef;
  script?: DomainEntityRef;
  skills?: DomainEntityRef[];
}

export interface CampaignInteractions {
  campaign?: DomainEntityRef;
  interactingInteractions?: CampaignInteraction[];
  pendingInteractions?: CampaignInteraction[];
  previewingInteractions?: CampaignInteraction[];
  proceedingInteractions?: CampaignInteraction[];
  scheduledInteractions?: CampaignInteraction[];
}

export interface CampaignLinesUtilization {
  assignedOutboundLines?: number;
  totalAvailableOutboundLines?: number;
}

export interface CampaignOutboundLinesAllocation {
  campaign?: DomainEntityRef;
  campaignWeight?: number;
  legacyWeight?: boolean;
  linesAssigned?: number;
}

export interface CampaignOutboundLinesDistribution {
  availableOutboundLines?: number;
  campaign?: AddressableEntityRef;
  campaignsWithDynamicallyAllocatedLines?: CampaignOutboundLinesAllocation[];
  campaignsWithReservedLines?: CampaignOutboundLinesReservation[];
  maxLineUtilization?: number;
  maxOutboundLineCount?: number;
  reservedLines?: number;
}

export interface CampaignOutboundLinesReservation {
  campaign?: DomainEntityRef;
  linesReserved?: number;
}

export interface CampaignPatchRequest {
  abandonRate?: number;
  dynamicLineBalancingSettings?: DynamicLineBalancingSettingsPatchRequest;
  maxCallsPerAgent?: number;
  outboundLineCount?: number;
  queue?: AddressableEntityRef;
}

export interface CampaignPerformanceData {
  adjustedCallsPerAgent?: number;
  businessCategoryMetrics?: CampaignBusinessCategoryMetrics;
  campaign: DomainEntityRef;
  campaignStatus?: "on" | "stopping" | "off" | "complete" | "invalid" | "forced_off" | "forced_stopping";
  contactRate?: CampaignPerformanceDataContactRate;
  dialingMode?: "agentless" | "preview" | "power" | "predictive" | "progressive" | "external";
  division?: AddressableEntityRef;
  effectiveIdleAgents?: number;
  idleAgents?: number;
  linesUtilization?: CampaignLinesUtilization;
  outstandingCalls?: number;
  progress?: CampaignPerformanceDataProgress;
  rightPartyContactsCount?: number;
  scheduledCalls?: number;
}

export interface CampaignPerformanceDataContactRate {
  connectRatio?: number;
}

export interface CampaignPerformanceDataListing {
  entities?: CampaignPerformanceData[];
}

export interface CampaignPerformanceDataProgress {
  percentage?: number;
}

export interface CampaignProgress {
  campaign: DomainEntityRef;
  contactList: DomainEntityRef;
  numberOfContactsCalled?: number;
  numberOfContactsMessaged?: number;
  numberOfContactsSkipped?: Record<string, number>;
  percentage?: number;
  totalNumberOfContacts?: number;
}

export interface CampaignRule {
  campaignRuleActions: CampaignRuleAction[];
  campaignRuleConditions: CampaignRuleCondition[];
  campaignRuleEntities: CampaignRuleEntities;
  campaignRuleProcessing?: "v2";
  conditionGroups?: CampaignRuleConditionGroup[];
  dateCreated?: string;
  dateModified?: string;
  enabled?: boolean;
  executionSettings?: CampaignRuleExecutionSettings;
  id?: string;
  matchAnyConditions?: boolean;
  name: string;
  selfUri?: string;
  timeZoneId?: string;
  version?: number;
  warnings?: CampaignRuleWarning[];
}

export interface CampaignRuleAction {
  actionType: string;
  campaignRuleActionEntities: CampaignRuleActionEntities;
  id?: string;
  parameters?: CampaignRuleParameters;
}

export interface CampaignRuleActionEntities {
  campaigns?: DomainEntityRef[];
  emailCampaigns?: DomainEntityRef[];
  sequences?: DomainEntityRef[];
  smsCampaigns?: DomainEntityRef[];
  useTriggeringEntity?: boolean;
}

export interface CampaignRuleCampaignRunTimeSettings {
  includeWaitingTime?: boolean;
}

export interface CampaignRuleCampaignWaitTimeSettings {
  waitType: "WaitingForAgents" | "WaitingForContacts" | "WaitingForLines";
}

export interface CampaignRuleCondition {
  campaignRunTimeSettings?: CampaignRuleCampaignRunTimeSettings;
  campaignWaitTimeSettings?: CampaignRuleCampaignWaitTimeSettings;
  conditionType: string;
  dateTimeParameters?: CampaignRuleDateTimeConditionParameters;
  id?: string;
  parameters: CampaignRuleParameters;
}

export interface CampaignRuleConditionGroup {
  conditions: CampaignRuleCondition[];
  matchAnyConditions: boolean;
}

export interface CampaignRuleDateTimeConditionParameters {
  dayOfMonth?: CampaignRuleDayOfMonthParameters;
  dayOfWeek?: CampaignRuleDayOfWeekParameters;
  inverted?: boolean;
  specificDate?: CampaignRuleSpecificDateParameters;
  timeOfDay?: CampaignRuleTimeOfDayParameters;
  weekDayOfMonth?: CampaignRuleWeekDayOfMonthParameters;
}

export interface CampaignRuleDayOfMonthInterval {
  max?: string;
  min?: string;
}

export interface CampaignRuleDayOfMonthParameters {
  inSet?: string[];
  interval?: CampaignRuleDayOfMonthInterval;
  thresholdValue?: string;
}

export interface CampaignRuleDayOfWeekInterval {
  max?: number;
  min?: number;
}

export interface CampaignRuleDayOfWeekParameters {
  inSet?: number[];
  interval?: CampaignRuleDayOfWeekInterval;
}

export interface CampaignRuleEntities {
  campaigns?: DomainEntityRef[];
  emailCampaigns?: DomainEntityRef[];
  sequences?: DomainEntityRef[];
  smsCampaigns?: DomainEntityRef[];
}

export interface CampaignRuleEntityListing {
  entities?: CampaignRule[];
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

export interface CampaignRuleExecutionSettings {
  frequency: "onEachTrigger" | "oncePerDay";
  timeZoneId?: string;
}

export interface CampaignRuleParameters {
  abandonRate?: number;
  dialingMode?: "agentless" | "preview" | "power" | "predictive" | "progressive" | "external";
  emailContentTemplate?: DomainEntityRef;
  emailMessagesPerMinute?: number;
  forDuration?: Duration;
  maxCallsPerAgent?: number;
  messagesPerMinute?: number;
  operator?: "equals" | "greaterThan" | "greaterThanEqualTo" | "lessThan" | "lessThanEqualTo" | "before" | "after" | "between" | "in";
  outboundLineCount?: number;
  priority?: "1" | "2" | "3" | "4" | "5";
  queue?: DomainEntityRef;
  relativeWeight?: number;
  smsContentTemplate?: DomainEntityRef;
  smsMessagesPerMinute?: number;
  value?: string;
}

export interface CampaignRuleSpecificDateInterval {
  max?: string;
  min?: string;
}

export interface CampaignRuleSpecificDateParameters {
  includeYear?: boolean;
  interval?: CampaignRuleSpecificDateInterval;
  thresholdValue?: string;
}

export interface CampaignRuleTimeOfDayInterval {
  max?: string;
  min?: string;
}

export interface CampaignRuleTimeOfDayParameters {
  interval?: CampaignRuleTimeOfDayInterval;
  thresholdValue?: string;
}

export interface CampaignRuleWarning {
  code: string;
  message: string;
  params?: CampaignRuleWarningParameters;
}

export interface CampaignRuleWarningParameters {
  actionId?: string;
  actionType?: string;
  conditionId?: string;
  conditionType?: string;
}

export interface CampaignRuleWeekDayOfMonth {
  dayOfWeek: number;
  month?: number;
  occurrence?: number;
}

export interface CampaignRuleWeekDayOfMonthInterval {
  max: CampaignRuleWeekDayOfMonth;
  min: CampaignRuleWeekDayOfMonth;
}

export interface CampaignRuleWeekDayOfMonthParameters {
  interval?: CampaignRuleWeekDayOfMonthInterval;
  thresholdValue?: CampaignRuleWeekDayOfMonth;
}

export interface CampaignSchedule {
  campaign: DivisionedDomainEntityRef;
  dateCreated?: string;
  dateModified?: string;
  id?: string;
  intervals: ScheduleInterval[];
  name?: string;
  recurrences?: Reoccurrence[];
  selfUri?: string;
  timeZone?: string;
  version?: number;
}

export interface CampaignSequence {
  campaigns: DomainEntityRef[];
  currentCampaign: number;
  dateCreated?: string;
  dateModified?: string;
  id?: string;
  name?: string;
  repeat?: boolean;
  selfUri?: string;
  status: "on" | "off" | "complete";
  stopMessage?: string;
  version?: number;
}

export interface CampaignSequenceEntityListing {
  entities?: CampaignSequence[];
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

export interface CampaignSkillStatistics {
  eligibleSkilledAgents?: number;
  skillCombinations?: number;
}

export interface CampaignStats {
  adjustedCallsPerAgent?: number;
  businessCategoryMetrics?: CampaignBusinessCategoryMetrics;
  contactRate?: ConnectRate;
  effectiveIdleAgents?: number;
  filteredOutContactsCount?: number;
  idleAgents?: number;
  linesUtilization?: CampaignLinesUtilization;
  outstandingCalls?: number;
  rightPartyContactsCount?: number;
  scheduledCalls?: number;
  timeZoneRescheduledCalls?: number;
  validAttempts?: number;
}

export interface CampaignTimeSlot {
  day: number;
  startTime: string;
  stopTime: string;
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

export interface Column {
  columnName?: string;
  columnNumber?: number;
  length?: number;
  startPosition?: number;
}

export interface ColumnDataTypeSpecification {
  columnDataType?: "NUMERIC" | "TEXT" | "TIMESTAMP" | "DATETIME";
  columnName?: string;
  max?: number;
  maxLength?: number;
  min?: number;
}

export interface ColumnStatus {
  contactable?: boolean;
}

export interface CommonCampaign {
  division?: Division;
  id?: string;
  mediaType?: "email" | "sms" | "voice" | "whatsapp";
  name?: string;
  selfUri?: string;
}

export interface CommonCampaignDivisionView {
  division?: Division;
  id?: string;
  mediaType?: "email" | "sms" | "voice" | "whatsapp";
  name?: string;
  selfUri?: string;
}

export interface CommonCampaignDivisionViewEntityListing {
  entities?: CommonCampaignDivisionView[];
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

export interface CommonCampaignEntityListing {
  entities?: CommonCampaign[];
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

export interface Condition {
  agentWrapupField?: string;
  attributeName?: string;
  callAnalysisResultField?: string;
  codes?: string[];
  contactColumnToDataActionFieldMappings?: ContactColumnToDataActionFieldMapping[];
  contactIdField?: string;
  dataAction?: DomainEntityRef;
  dataNotFoundResolution?: boolean;
  inverted?: boolean;
  matchAnyConditions?: boolean;
  operator?: "EQUALS" | "LESS_THAN" | "LESS_THAN_EQUALS" | "GREATER_THAN" | "GREATER_THAN_EQUALS" | "CONTAINS" | "BEGINS_WITH" | "ENDS_WITH" | "BEFORE" | "AFTER" | "IN" | "BETWEEN";
  predicates?: DataActionConditionPredicate[];
  property?: string;
  propertyType?: "LAST_ATTEMPT_BY_COLUMN" | "LAST_ATTEMPT_OVERALL" | "LAST_WRAPUP_BY_COLUMN" | "LAST_WRAPUP_OVERALL";
  subConditions?: TimeAndDateSubCondition[];
  timeZoneId?: string;
  type?: "wrapupCondition" | "systemDispositionCondition" | "contactAttributeCondition" | "phoneNumberCondition" | "phoneNumberTypeCondition" | "callAnalysisCondition" | "contactPropertyCondition" | "dataActionCondition" | "timeAndDateCondition";
  value?: string;
  valueType?: "STRING" | "NUMERIC" | "DATETIME" | "PERIOD";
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

export interface ConfigurationOverrides {
  priority?: boolean;
}

export interface ConnectRate {
  attempts?: number;
  connectRatio?: number;
  connects?: number;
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

export interface ContactAddressConditionSettings {
  operator: "Equals" | "Contains" | "BeginsWith" | "EndsWith";
  value: string;
}

export interface ContactAddressTypeConditionSettings {
  operator: "Equals" | "Contains" | "BeginsWith" | "EndsWith";
  value: string;
}

export interface ContactBulkEditRequest {
  contact?: DialerContact;
  contactIds?: string[];
  contactListFilterId?: string;
  criteria?: ContactBulkSearchCriteria;
  generateDownloadURI?: boolean;
}

export interface ContactBulkSearchCriteria {
  clauses?: ContactListFilterClause[];
  filterType?: "AND" | "OR";
}

export interface ContactBulkSearchParameters {
  contactListFilterId?: string;
  criteria?: ContactBulkSearchCriteria;
  generateDownloadURI?: boolean;
}

export interface ContactCallbackRequest {
  campaignId: string;
  contactId: string;
  contactListId: string;
  phoneColumn: string;
  schedule: string;
}

export interface ContactColumnConditionSettings {
  columnName: string;
  operator: "Equals" | "LessThan" | "LessThanEquals" | "GreaterThan" | "GreaterThanEquals" | "Contains" | "BeginsWith" | "EndsWith" | "Before" | "After";
  value: string;
  valueType: "DateTime" | "Numeric" | "Period" | "String";
}

export interface ContactColumnTimeZone {
  columnType?: "PHONE" | "ZIP";
  timeZone?: string;
}

export interface ContactColumnToDataActionFieldMapping {
  contactColumnName: string;
  dataActionField: string;
}

export interface ContactList {
  attemptLimits?: DomainEntityRef;
  automaticTimeZoneMapping?: boolean;
  columnDataTypeSpecifications?: ColumnDataTypeSpecification[];
  columnNames: string[];
  dateCreated?: string;
  dateExpiration?: string;
  dateModified?: string;
  division?: DomainEntityRef;
  emailColumns?: EmailColumn[];
  id?: string;
  importStatus?: ImportStatus;
  name?: string;
  phoneColumns?: ContactPhoneNumberColumn[];
  previewModeAcceptedValues?: string[];
  previewModeColumnName?: string;
  retentionDays?: number;
  retentionType?: "Never" | "Today" | "RetentionDays";
  selfUri?: string;
  size?: number;
  timeZone?: string;
  trimWhitespace?: boolean;
  version?: number;
  whatsAppColumns?: WhatsAppColumn[];
  zipCodeColumnName?: string;
}

export interface ContactListDivisionView {
  columnNames: string[];
  division?: Division;
  emailColumns?: EmailColumn[];
  id?: string;
  importStatus?: ImportStatus;
  name?: string;
  phoneColumns?: ContactPhoneNumberColumn[];
  selfUri?: string;
  size?: number;
  whatsAppColumns?: WhatsAppColumn[];
}

export interface ContactListDivisionViewListing {
  entities?: ContactListDivisionView[];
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

export interface ContactListEntityListing {
  entities?: ContactList[];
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

export interface ContactListFilter {
  clauses?: ContactListFilterClause[];
  contactList?: DomainEntityRef;
  contactListTemplate?: DomainEntityRef;
  dateCreated?: string;
  dateModified?: string;
  filterType?: "AND" | "OR";
  id?: string;
  name: string;
  selfUri?: string;
  sourceType?: "ContactList" | "ContactListTemplate";
  version?: number;
}

export interface ContactListFilterBulkRetrieveBody {
  ids: string[];
}

export interface ContactListFilterClause {
  filterType?: "AND" | "OR";
  predicates?: ContactListFilterPredicate[];
}

export interface ContactListFilterEntityListing {
  entities?: ContactListFilter[];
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

export interface ContactListFilterPredicate {
  column?: string;
  columnType?: "numeric" | "alphabetic";
  inverted?: boolean;
  operator?: "EQUALS" | "LESS_THAN" | "LESS_THAN_EQUALS" | "GREATER_THAN" | "GREATER_THAN_EQUALS" | "CONTAINS" | "BEGINS_WITH" | "ENDS_WITH" | "BEFORE" | "AFTER" | "BETWEEN" | "IN";
  range?: ContactListFilterRange;
  value?: string;
}

export interface ContactListFilterRange {
  inSet?: string[];
  max?: string;
  maxInclusive?: boolean;
  min?: string;
  minInclusive?: boolean;
}

export interface ContactListTemplate {
  attemptLimits?: DomainEntityRef;
  automaticTimeZoneMapping?: boolean;
  columnDataTypeSpecifications?: ColumnDataTypeSpecification[];
  columnNames: string[];
  dateCreated?: string;
  dateModified?: string;
  emailColumns?: EmailColumn[];
  id?: string;
  name?: string;
  phoneColumns?: ContactPhoneNumberColumn[];
  previewModeAcceptedValues?: string[];
  previewModeColumnName?: string;
  retentionDays?: number;
  retentionType?: "Never" | "Today" | "RetentionDays";
  selfUri?: string;
  timeZone?: string;
  trimWhitespace?: boolean;
  version?: number;
  whatsAppColumns?: WhatsAppColumn[];
  zipCodeColumnName?: string;
}

export interface ContactListTemplateBulkRetrieveBody {
  ids: string[];
}

export interface ContactListTemplateEntityListing {
  entities?: ContactListTemplate[];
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

export interface ContactListUploadUrlRequest {
  clearSystemData?: boolean;
  contactIdName?: string;
  contentType: string;
  divisionIdForTargetContactLists?: string;
  fileSpecificationTemplateId?: string;
  id?: string;
  importTemplateId?: string;
  listNamePrefix?: string;
  retentionDateExpirationColumn?: string;
  retentionDaysColumn?: string;
  retentionTypeColumn?: string;
  signedUrlTimeoutSeconds?: number;
}

export interface ContactListingRequest {
  contactListFilterId?: string;
  contactSorts?: ContactSort[];
  criteria?: ContactBulkSearchCriteria;
  pageNumber: number;
  pageSize: number;
}

export interface ContactListingResponse {
  contactsCount?: number;
  entities?: DialerContact[];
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

export interface ContactListsBulkEditRequest {
  contactList?: ContactList;
  contactListIds?: string[];
}

export interface ContactListsBulkEditResponse {
  errorCount?: number;
  errorIndexes?: number[];
  results?: BulkResponseResultContactListContactListBulkEntityErrorContactList[];
}

export interface ContactPhoneNumberColumn {
  callableTimeColumn?: string;
  callableTimeColumnName?: string;
  columnName: string;
  type: string;
}

export interface ContactSearchCountRequest {
  contactListFilterId?: string;
  criteria?: ContactBulkSearchCriteria;
}

export interface ContactSearchCountResponse {
  filteredContacts?: number;
}

export interface ContactSort {
  direction?: "ASC" | "DESC";
  fieldName?: string;
  numeric?: boolean;
}

export interface ContactableStatus {
  columnStatus?: Record<string, ColumnStatus>;
  contactable?: boolean;
}

export interface ContactsBulkOperationJob {
  completedRecords?: number;
  downloadURI?: string;
  failureReason?: ErrorInfo;
  id?: string;
  percentComplete?: number;
  selfUri?: string;
  state?: "InProgress" | "Complete" | "Failed";
  totalRecords?: number;
  type?: "BulkDelete" | "BulkEdit";
}

export interface ContactsBulkOperationJobListing {
  entities?: ContactsBulkOperationJob[];
  selfUri?: string;
  total?: number;
}

export interface ContactsExportRequest {
  contactIds?: string[];
  contactListFilterId?: string;
  criteria?: ContactBulkSearchCriteria;
}

export interface ConversationBasic {
  divisions?: ConversationDivisionMembership[];
  endTime?: string;
  externalTag?: string;
  id?: string;
  inactivityTimeout?: string;
  name?: string;
  participants?: ParticipantBasic[];
  securePause?: boolean;
  selfUri?: string;
  startTime: string;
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

export interface DNCListUploadUrlRequest {
  contentType: string;
  customExclusionColumns?: string;
  emailColumns?: string;
  expirationDateTimeColumn?: string;
  id: string;
  phoneColumns?: string;
  signedUrlTimeoutSeconds?: number;
  whatsAppColumns?: string;
}

export interface DataActionConditionPredicate {
  comparisonValue: string;
  inverted: boolean;
  outputField: string;
  outputFieldMissingResolution: boolean;
  outputOperator: "EQUALS" | "LESS_THAN" | "LESS_THAN_EQUALS" | "GREATER_THAN" | "GREATER_THAN_EQUALS" | "CONTAINS" | "BEGINS_WITH" | "ENDS_WITH" | "BEFORE" | "AFTER";
}

export interface DataActionConditionSettings {
  contactColumnToDataActionFieldMappings?: DataActionContactColumnFieldMapping[];
  contactIdField?: string;
  dataActionId: string;
  dataNotFoundResolution: boolean;
  predicates?: DigitalDataActionConditionPredicate[];
}

export interface DataActionContactColumnFieldMapping {
  contactColumnName: string;
  dataActionField: string;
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

export interface DiagnosticsSettings {
  reportLowMaxCallsPerAgentAlert?: boolean;
}

export interface DialerAction {
  actionTypeName: "DO_NOT_DIAL" | "MODIFY_CONTACT_ATTRIBUTE" | "SWITCH_TO_PREVIEW" | "APPEND_NUMBER_TO_DNC_LIST" | "APPEND_CUSTOM_ENTRY_TO_DNC_LIST" | "SCHEDULE_CALLBACK" | "CONTACT_UNCALLABLE" | "NUMBER_UNCALLABLE" | "SET_CALLER_ID" | "SET_SKILLS" | "DATA_ACTION";
  agentWrapupField?: string;
  callAnalysisResultField?: string;
  contactColumnToDataActionFieldMappings?: ContactColumnToDataActionFieldMapping[];
  contactIdField?: string;
  dataAction?: DomainEntityRef;
  properties?: Record<string, string>;
  type: "Action" | "modifyContactAttribute" | "dataActionBehavior";
  updateOption?: "SET" | "INCREMENT" | "DECREMENT" | "CURRENT_TIME";
}

export interface DialerContact {
  callRecords?: Record<string, CallRecord>;
  callable?: boolean;
  configurationOverrides?: ConfigurationOverrides;
  contactColumnTimeZones?: Record<string, ContactColumnTimeZone>;
  contactListId: string;
  contactableStatus?: Record<string, ContactableStatus>;
  data: Record<string, string>;
  dateCreated?: string;
  dateExpiration?: string;
  id?: string;
  latestEmailEvaluations?: Record<string, MessageEvaluation>;
  latestSmsEvaluations?: Record<string, MessageEvaluation>;
  latestWhatsAppEvaluations?: Record<string, MessageEvaluation>;
  name?: string;
  phoneNumberStatus?: Record<string, PhoneNumberStatus>;
  retentionDays?: number;
  retentionType?: "Never" | "Today" | "RetentionDays" | "DateExpiration";
  selfUri?: string;
}

export interface DialerEventEntityListing {
  entities?: EventLog[];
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

export interface DialerPreview {
  callbackAutoAnswer?: boolean;
  campaignId?: string;
  contactId?: string;
  contactListId?: string;
  id?: string;
  phoneNumberColumns?: PhoneNumberColumn[];
}

export interface DialerRule {
  actions?: DialerAction[];
  category: "DIALER_PRECALL" | "DIALER_WRAPUP";
  conditions: Condition[];
  id?: string;
  name: string;
  order?: number;
}

export interface DigitalAction {
  appendToDncActionSettings?: AppendToDncActionSettings;
  doNotSendActionSettings?: DoNotSendActionSettings;
  markContactAddressUncontactableActionSettings?: MarkContactAddressUncontactableActionSettings;
  markContactUncontactableActionSettings?: MarkContactUncontactableActionSettings;
  setContentTemplateActionSettings?: SetContentTemplateActionSettings;
  setSmsPhoneNumberActionSettings?: SetSmsPhoneNumberActionSettings;
  setWhatsAppIntegrationActionSettings?: SetWhatsAppIntegrationActionSettings;
  updateContactColumnActionSettings?: UpdateContactColumnActionSettings;
}

export interface DigitalCondition {
  contactAddressConditionSettings?: ContactAddressConditionSettings;
  contactAddressTypeConditionSettings?: ContactAddressTypeConditionSettings;
  contactColumnConditionSettings?: ContactColumnConditionSettings;
  dataActionConditionSettings?: DataActionConditionSettings;
  inverted?: boolean;
  lastAttemptByColumnConditionSettings?: LastAttemptByColumnConditionSettings;
  lastAttemptOverallConditionSettings?: LastAttemptOverallConditionSettings;
  lastResultByColumnConditionSettings?: LastResultByColumnConditionSettings;
  lastResultOverallConditionSettings?: LastResultOverallConditionSettings;
}

export interface DigitalDataActionConditionPredicate {
  comparisonValue: string;
  inverted: boolean;
  outputField: string;
  outputFieldMissingResolution: boolean;
  outputOperator: "Equals" | "LessThan" | "LessThanEquals" | "GreaterThan" | "GreaterThanEquals" | "Contains" | "BeginsWith" | "EndsWith" | "Before" | "After";
}

export interface DigitalRule {
  actions: DigitalAction[];
  category: "PreContact" | "PostContact";
  conditions: DigitalCondition[];
  id?: string;
  name: string;
  order: number;
}

export interface DigitalRuleSet {
  contactList?: DomainEntityRef;
  dateCreated?: string;
  dateModified?: string;
  id?: string;
  name?: string;
  rules: DigitalRule[];
  selfUri?: string;
  version?: number;
}

export interface DigitalRuleSetEntityListing {
  entities?: DigitalRuleSet[];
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

export interface DivisionReference {
  id?: string;
  selfUri?: string;
}

export interface DivisionedDomainEntityRef {
  division?: DivisionReference;
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface DncList {
  campaignId?: string;
  contactMethod?: "Email" | "Phone" | "Any" | "WhatsApp";
  customExclusionColumn?: string;
  dateCreated?: string;
  dateModified?: string;
  division?: DomainEntityRef;
  dncCodes?: string[];
  dncSourceType: "rds" | "rds_custom" | "dnc.com" | "gryphon";
  id?: string;
  importStatus?: ImportStatus;
  licenseId?: string;
  loginId?: string;
  name: string;
  selfUri?: string;
  size?: number;
  version?: number;
}

export interface DncListCreate {
  campaignId?: string;
  contactMethod?: "Email" | "Phone" | "Any" | "WhatsApp";
  customExclusionColumn?: string;
  dateCreated?: string;
  dateModified?: string;
  division?: DomainEntityRef;
  dncCodes?: string[];
  dncSourceType: "rds" | "rds_custom" | "dnc.com" | "gryphon";
  id?: string;
  importStatus?: ImportStatus;
  licenseId?: string;
  loginId?: string;
  name: string;
  selfUri?: string;
  size?: number;
  version?: number;
}

export interface DncListDivisionView {
  contactMethod?: "Email" | "Phone" | "Any" | "WhatsApp";
  division?: Division;
  dncSourceType?: "rds" | "rds_custom" | "dnc.com" | "gryphon";
  id?: string;
  importStatus?: ImportStatus;
  name?: string;
  selfUri?: string;
  size?: number;
}

export interface DncListDivisionViewListing {
  entities?: DncListDivisionView[];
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

export interface DncListEntityListing {
  entities?: DncList[];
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

export interface DncPatchCustomExclusionColumnsRequest {
  action?: "Add" | "Remove";
  customExclusionColumnEntries?: string[];
  expirationDateTime?: string;
}

export interface DncPatchEmailsRequest {
  action?: "Add" | "Remove";
  emailAddresses?: string[];
  expirationDateTime?: string;
}

export interface DncPatchPhoneNumbersRequest {
  action?: "Add" | "Remove";
  expirationDateTime?: string;
  phoneNumbers?: string[];
}

export interface DncPatchWhatsAppNumbersRequest {
  action?: "Add" | "Remove";
  expirationDateTime?: string;
  whatsAppNumbers?: string[];
}

export interface DoNotSendActionSettings {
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

export interface Duration {
  nano?: number;
  negative?: boolean;
  positive?: boolean;
  seconds?: number;
  units?: TemporalUnit[];
  zero?: boolean;
}

export interface DynamicContactQueueingSettings {
  filter?: boolean;
  sort?: boolean;
}

export interface DynamicLineBalancingSettings {
  enabled?: boolean;
  relativeWeight?: number;
}

export interface DynamicLineBalancingSettingsPatchRequest {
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

export interface EmailCampaignSchedule {
  dateCreated?: string;
  dateModified?: string;
  emailCampaign: DivisionedDomainEntityRef;
  id?: string;
  intervals: ScheduleInterval[];
  name?: string;
  recurrences?: Reoccurrence[];
  selfUri?: string;
  timeZone?: string;
  version?: number;
}

export interface EmailCampaignScheduleEntityListing {
  entities?: EmailCampaignSchedule[];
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

export interface EmailColumn {
  columnName: string;
  contactableTimeColumn?: string;
  contactableTimeColumnName?: string;
  type: string;
}

export interface EmailConfig {
  contentTemplate?: DomainEntityRef;
  emailColumns: string[];
  fromAddress: FromEmailAddress;
  replyToAddress?: ReplyToEmailAddress;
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

export interface EventLog {
  category?: string;
  correlationId?: string;
  errorEntity?: DomainEntityRef;
  eventMessage?: EventMessage;
  id?: string;
  level?: "INFO" | "WARNING" | "ERROR";
  name?: string;
  relatedEntity?: DomainEntityRef;
  selfUri?: string;
  timestamp?: string;
}

export interface EventMessage {
  code?: string;
  documentationUri?: string;
  message?: string;
  messageParams?: Record<string, Record<string, unknown>>;
  messageWithParams?: string;
  resourceURIs?: string[];
}

export interface ExpansionCriterium {
  threshold?: number;
  type?: "TIMEOUT_SECONDS";
}

export interface ExportUri {
  exportTimestamp?: string;
  uri?: string;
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

export interface FileSpecificationTemplate {
  columnInformation?: Column[];
  dateCreated?: string;
  dateModified?: string;
  delimiter?: "Comma" | "Pipe" | "Colon" | "Tab" | "Semicolon" | "Custom";
  delimiterValue?: string;
  description?: string;
  format: "FixedLength" | "Delimited";
  header?: boolean;
  id?: string;
  name: string;
  numberOfHeadingLinesSkipped?: number;
  numberOfTrailingLinesSkipped?: number;
  preprocessingRules?: PreprocessingRule[];
  selfUri?: string;
  version?: number;
}

export interface FileSpecificationTemplateEntityListing {
  entities?: FileSpecificationTemplate[];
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

export interface FilterPreviewResponse {
  filteredContacts?: number;
  preview?: DialerContact[];
  totalContacts?: number;
}

export interface FromEmailAddress {
  domain: DomainEntityRef;
  friendlyName?: string;
  localPart?: string;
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

export interface ImportStatus {
  completedRecords: number;
  failureReason?: string;
  listNamePrefix?: string;
  percentComplete: number;
  state: "IN_PROGRESS" | "FAILED";
  targetContactListIds?: string[];
  totalRecords: number;
}

export interface ImportTemplate {
  contactListFilter?: DomainEntityRef;
  contactListTemplate: DomainEntityRef;
  customListNameFormatValue?: string;
  dateCreated?: string;
  dateModified?: string;
  id?: string;
  importStatus?: ImportStatus;
  listNameFormat?: "ListNamePrefix" | "ListNamePrefixMonthDayYear" | "ListNamePrefixMonthDayYearHourMinuteSecond" | "ListNamePrefixPart" | "ListNamePrefixMonthDayYearPart" | "ListNamePrefixMonthDayYearHourMinuteSecondPart" | "Custom";
  name?: string;
  selfUri?: string;
  splittingInformation?: SplittingInformation;
  useSplittingCriteria?: boolean;
  version?: number;
}

export interface ImportTemplateEntityListing {
  entities?: ImportTemplate[];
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

export interface LastAttemptByColumnConditionSettings {
  emailColumnName?: string;
  operator: "Before" | "After";
  smsColumnName?: string;
  value: string;
  whatsAppColumnName?: string;
}

export interface LastAttemptOverallConditionSettings {
  mediaTypes: string[];
  operator: "Before" | "After";
  value: string;
}

export interface LastResultByColumnConditionSettings {
  emailColumnName?: string;
  emailWrapupCodes?: string[];
  smsColumnName?: string;
  smsWrapupCodes?: string[];
  whatsAppColumnName?: string;
  whatsAppWrapupCodes?: string[];
}

export interface LastResultOverallConditionSettings {
  emailWrapupCodes?: string[];
  smsWrapupCodes?: string[];
  whatsAppWrapupCodes?: string[];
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

export interface MarkContactAddressUncontactableActionSettings {
}

export interface MarkContactUncontactableActionSettings {
  mediaTypes: string[];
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

export interface MessageEvaluation {
  contactAddress?: string;
  contactColumn?: string;
  messageType?: "Sms" | "Email" | "WhatsApp";
  timestamp?: string;
  wrapupCodeId?: string;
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

export interface MessagingCampaign {
  alwaysRunning?: boolean;
  callableTimeSet?: DomainEntityRef;
  campaignStatus?: "on" | "stopping" | "off" | "complete" | "invalid" | "forced_off" | "forced_stopping";
  contactList: DomainEntityRef;
  contactListFilters?: DomainEntityRef[];
  contactSorts?: ContactSort[];
  dateCreated?: string;
  dateModified?: string;
  division?: DomainEntityRef;
  dncLists?: DomainEntityRef[];
  dynamicContactQueueingSettings?: DynamicContactQueueingSettings;
  emailConfig?: EmailConfig;
  errors?: RestErrorDetail[];
  id?: string;
  messagesPerMinute: number;
  name?: string;
  ruleSets?: DomainEntityRef[];
  selfUri?: string;
  smsConfig?: SmsConfig;
  version?: number;
  whatsAppConfig?: WhatsAppConfig;
}

export interface MessagingCampaignDiagnostics {
  filteredOutContactsCount?: number;
  timeZoneRescheduledContactsCount?: number;
}

export interface MessagingCampaignDivisionView {
  division?: Division;
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface MessagingCampaignDivisionViewEntityListing {
  entities?: MessagingCampaignDivisionView[];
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

export interface MessagingCampaignEntityListing {
  entities?: MessagingCampaign[];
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

export interface MessagingCampaignSchedule {
  dateCreated?: string;
  dateModified?: string;
  id?: string;
  intervals: ScheduleInterval[];
  messagingCampaign: DivisionedDomainEntityRef;
  name?: string;
  recurrences?: Reoccurrence[];
  selfUri?: string;
  timeZone?: string;
  version?: number;
}

export interface MessagingCampaignScheduleEntityListing {
  entities?: MessagingCampaignSchedule[];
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

export interface NextOccurrenceDetails {
  endOccurrenceDetails?: OccurrenceDetails;
  startOccurrenceDetails?: OccurrenceDetails;
}

export interface OAuthLastTokenIssued {
  dateIssued?: string;
}

export interface OccurrenceDetails {
  dateOfNextOccurrence?: string;
  numberOfOccurrences?: number;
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

export interface OutboundSettings {
  abandonSeconds?: number;
  automaticTimeZoneMapping?: AutomaticTimeZoneMappingSettings;
  complianceAbandonRateDenominator?: "ALL_CALLS" | "CALLS_THAT_REACHED_QUEUE";
  contactListDefaultRetentionDays?: number;
  contactListDefaultRetentionType?: "Never" | "Today" | "RetentionDays";
  dateCreated?: string;
  dateModified?: string;
  id?: string;
  maxCallsPerAgent?: number;
  maxCallsPerAgentDecimal?: number;
  maxConfigurableCallsPerAgent?: number;
  maxLineUtilization?: number;
  name?: string;
  rescheduleTimeZoneSkippedContacts?: boolean;
  selfUri?: string;
  timeZone?: string;
  version?: number;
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

export interface PagedSkillCombinationListing {
  entities?: SkillCombinationInfo[];
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  total?: number;
}

export interface PagelessDomainEntityListingEvaluationVersion {
  entities?: EvaluationVersion[];
  selfUri?: string;
  total?: number;
}

export interface ParticipantBasic {
  address?: string;
  alertingTimeoutMs?: number;
  ani?: string;
  aniName?: string;
  attributes?: Record<string, string>;
  bargedParticipantId?: string;
  callbacks?: CallbackBasic[];
  calls?: CallBasic[];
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

export interface Pattern {
  daysOfWeek?: string[];
  interval: number;
  type: "Daily" | "Weekly";
}

export interface PhoneColumn {
  columnName: string;
  type: string;
}

export interface PhoneNumberColumn {
  callableTimeColumnName?: string;
  columnName?: string;
  type?: string;
}

export interface PhoneNumberStatus {
  callable?: boolean;
}

export interface PreprocessingRule {
  find?: string;
  global?: boolean;
  ignoreCase?: boolean;
  replaceWith?: string;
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

export interface QueueUtilizationDiagnostic {
  activeUsersInQueue?: number;
  queue?: DomainEntityRef;
  usersInQueue?: number;
  usersNotUtilized?: number;
  usersOnACampaignCall?: number;
  usersOnANonCampaignCall?: number;
  usersOnDifferentEdgeGroup?: number;
  usersOnQueue?: number;
  usersOnQueueWithStation?: number;
}

export interface Range {
  end?: string;
  numberOfOccurrences?: number;
  type: "NoEnd" | "EndDate" | "Numbered";
}

export interface Reaction {
  data?: string;
  name?: string;
  reactionType: "hangup" | "transfer" | "transfer_flow" | "play_file";
}

export interface RecallEntry {
  minutesBetweenAttempts?: number;
  nbrAttempts?: number;
}

export interface RecordersState {
  adhocState?: "ACTIVE" | "PAUSED" | "NONE";
  agentExperienceState?: "ACTIVE" | "PAUSED" | "NONE";
  customerExperienceState?: "ACTIVE" | "PAUSED" | "NONE";
  snippetState?: "ACTIVE" | "PAUSED" | "NONE";
}

export interface Reoccurrence {
  alterations?: Alteration[];
  end: string;
  id?: string;
  nextOccurrenceDetails?: NextOccurrenceDetails;
  pattern: Pattern;
  range: Range;
  start: string;
  timeZone?: string;
}

export interface ReplyToEmailAddress {
  domain: DomainEntityRef;
  route: DomainEntityRef;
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

export interface ResponseSet {
  amdSpeechDistinguishEnabled?: boolean;
  beepDetectionEnabled?: boolean;
  dateCreated?: string;
  dateModified?: string;
  id?: string;
  liveSpeakerDetectionMode?: "Disabled" | "Low" | "Medium" | "High";
  name: string;
  responses: Record<string, Reaction>;
  selfUri?: string;
  version?: number;
}

export interface ResponseSetEntityListing {
  entities?: ResponseSet[];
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

export interface RuleSet {
  contactList?: DomainEntityRef;
  dateCreated?: string;
  dateModified?: string;
  id?: string;
  name: string;
  queue?: DomainEntityRef;
  rules: DialerRule[];
  selfUri?: string;
  version?: number;
}

export interface RuleSetDiagnostic {
  ruleSet?: DomainEntityRef;
  warnings?: string[];
}

export interface RuleSetEntityListing {
  entities?: RuleSet[];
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

export interface ScheduleInterval {
  end: string;
  start: string;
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

export interface Segment {
  disconnectType?: string;
  endTime: string;
  howEnded?: string;
  startTime: string;
  type?: string;
}

export interface SequenceSchedule {
  dateCreated?: string;
  dateModified?: string;
  id?: string;
  intervals: ScheduleInterval[];
  name?: string;
  recurrences?: Reoccurrence[];
  selfUri?: string;
  sequence: DomainEntityRef;
  timeZone?: string;
  version?: number;
}

export interface ServiceLevel {
  durationMs?: number;
  percentage?: number;
}

export interface SetContentTemplateActionSettings {
  emailContentTemplateId: string;
  smsContentTemplateId: string;
  whatsAppContentTemplateId: string;
}

export interface SetSmsPhoneNumberActionSettings {
  senderSmsPhoneNumber: string;
}

export interface SetWhatsAppIntegrationActionSettings {
  whatsAppIntegrationId: string;
}

export interface Signature {
  alwaysIncluded?: boolean;
  cannedResponseId?: string;
  enabled?: boolean;
  inclusionType?: "Draft" | "Send" | "SendOnce";
}

export interface SkillCombinationInfo {
  remainingCount?: number;
  skillCombination?: string[];
  totalCount?: number;
}

export interface SkillsToRemove {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface SmsConfig {
  contentTemplate?: DomainEntityRef;
  messageColumn: string;
  phoneColumn: string;
  senderSmsPhoneNumber: SmsPhoneNumberRef;
}

export interface SmsPhoneNumberRef {
  phoneNumber: string;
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

export interface SplittingInformation {
  createRemainderContactList?: boolean;
  criteria?: "Percentage" | "Quantity" | "Column" | "Custom";
  criteriaValue?: string;
  useWaterfallRule?: boolean;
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

export interface TemporalUnit {
  dateBased?: boolean;
  duration?: Duration;
  durationEstimated?: boolean;
  timeBased?: boolean;
}

export interface TimeAndDateSubCondition {
  includeYear?: boolean;
  inverted?: boolean;
  operator?: "EQUALS" | "LESS_THAN" | "LESS_THAN_EQUALS" | "GREATER_THAN" | "GREATER_THAN_EQUALS" | "CONTAINS" | "BEGINS_WITH" | "ENDS_WITH" | "BEFORE" | "AFTER" | "IN" | "BETWEEN";
  range?: TimeAndDateSubConditionRange;
  thresholdValue?: string;
  type?: "timeOfDay" | "dayOfWeek" | "dayOfMonth" | "specificDate";
}

export interface TimeAndDateSubConditionRange {
  inSet?: string[];
  max?: string;
  min?: string;
}

export interface TimeZoneMappingPreview {
  contactList?: DomainEntityRef;
  contactListSize?: number;
  contactsInDefaultWindow?: number;
  contactsMappedToASingleZone?: number;
  contactsMappedToASingleZoneUsingZipCode?: number;
  contactsMappedToMultipleZones?: number;
  contactsMappedToMultipleZonesUsingZipCode?: number;
  contactsMappedUsingZipCode?: Record<string, number>;
  contactsPerTimeZone?: Record<string, number>;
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

export interface UpdateContactColumnActionSettings {
  properties: Record<string, string>;
  updateOption: "Set" | "Increment" | "Decrement" | "CurrentTime";
}

export interface UploadUrlResponse {
  headers?: Record<string, string>;
  uploadKey?: string;
  url?: string;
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

export interface WhatsAppCampaignSchedule {
  dateCreated?: string;
  dateModified?: string;
  id?: string;
  intervals: ScheduleInterval[];
  name?: string;
  recurrences?: Reoccurrence[];
  selfUri?: string;
  timeZone?: string;
  version?: number;
  whatsAppCampaign: DivisionedDomainEntityRef;
}

export interface WhatsAppCampaignScheduleEntityListing {
  entities?: WhatsAppCampaignSchedule[];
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

export interface WhatsAppColumn {
  columnName: string;
  contactableTimeColumn?: string;
  contactableTimeColumnName?: string;
  type: string;
}

export interface WhatsAppConfig {
  contentTemplate: DomainEntityRef;
  whatsAppColumns: string[];
  whatsAppIntegration: AddressableEntityRef;
}

export interface WorkPlanBidRanks {
  biddingTieBreaker?: string;
  id?: string;
  selfUri?: string;
  workPlanBiddingPerformance?: number;
}

export interface WrapUpCodeMapping {
  dateCreated?: string;
  dateModified?: string;
  defaultSet?: string[];
  id?: string;
  mapping?: Record<string, string[]>;
  name?: string;
  selfUri?: string;
  version?: number;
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

export interface WritableDialerContact {
  callable?: boolean;
  contactListId: string;
  contactableStatus?: Record<string, ContactableStatus>;
  data: Record<string, string>;
  dateCreated?: string;
  dateExpiration?: string;
  id?: string;
  latestEmailEvaluations?: Record<string, MessageEvaluation>;
  latestSmsEvaluations?: Record<string, MessageEvaluation>;
  latestWhatsAppEvaluations?: Record<string, MessageEvaluation>;
  phoneNumberStatus?: Record<string, PhoneNumberStatus>;
  retentionDays?: number;
  retentionType?: "Never" | "Today" | "RetentionDays" | "DateExpiration";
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

export interface deleteOutboundAttemptlimitOptions {
  signal?: AbortSignal;
}
export declare function deleteOutboundAttemptlimit(
  client: GenesysPKCEClient,
  attemptLimitsId: string,
  options?: deleteOutboundAttemptlimitOptions
): Promise<void>;

export interface deleteOutboundCallabletimesetOptions {
  signal?: AbortSignal;
}
export declare function deleteOutboundCallabletimeset(
  client: GenesysPKCEClient,
  callableTimeSetId: string,
  options?: deleteOutboundCallabletimesetOptions
): Promise<void>;

export interface deleteOutboundCallanalysisresponsesetOptions {
  signal?: AbortSignal;
}
export declare function deleteOutboundCallanalysisresponseset(
  client: GenesysPKCEClient,
  callAnalysisSetId: string,
  options?: deleteOutboundCallanalysisresponsesetOptions
): Promise<void>;

export interface deleteOutboundCampaignOptions {
  signal?: AbortSignal;
}
export declare function deleteOutboundCampaign(
  client: GenesysPKCEClient,
  campaignId: string,
  options?: deleteOutboundCampaignOptions
): Promise<Campaign>;

export interface deleteOutboundCampaignProgressOptions {
  signal?: AbortSignal;
}
export declare function deleteOutboundCampaignProgress(
  client: GenesysPKCEClient,
  campaignId: string,
  options?: deleteOutboundCampaignProgressOptions
): Promise<void>;

export interface deleteOutboundCampaignruleOptions {
  signal?: AbortSignal;
}
export declare function deleteOutboundCampaignrule(
  client: GenesysPKCEClient,
  campaignRuleId: string,
  options?: deleteOutboundCampaignruleOptions
): Promise<void>;

export interface deleteOutboundContactlistOptions {
  signal?: AbortSignal;
}
export declare function deleteOutboundContactlist(
  client: GenesysPKCEClient,
  contactListId: string,
  options?: deleteOutboundContactlistOptions
): Promise<void>;

export interface deleteOutboundContactlistContactOptions {
  signal?: AbortSignal;
}
export declare function deleteOutboundContactlistContact(
  client: GenesysPKCEClient,
  contactListId: string,
  contactId: string,
  options?: deleteOutboundContactlistContactOptions
): Promise<void>;

export interface deleteOutboundContactlistContactsOptions {
  signal?: AbortSignal;
}
export declare function deleteOutboundContactlistContacts(
  client: GenesysPKCEClient,
  contactListId: string,
  contactIds: string[],
  options?: deleteOutboundContactlistContactsOptions
): Promise<void>;

export interface deleteOutboundContactlistfilterOptions {
  signal?: AbortSignal;
}
export declare function deleteOutboundContactlistfilter(
  client: GenesysPKCEClient,
  contactListFilterId: string,
  options?: deleteOutboundContactlistfilterOptions
): Promise<void>;

export interface deleteOutboundContactlistsOptions {
  signal?: AbortSignal;
}
export declare function deleteOutboundContactlists(
  client: GenesysPKCEClient,
  id: string[],
  options?: deleteOutboundContactlistsOptions
): Promise<void>;

export interface deleteOutboundContactlisttemplateOptions {
  signal?: AbortSignal;
}
export declare function deleteOutboundContactlisttemplate(
  client: GenesysPKCEClient,
  contactListTemplateId: string,
  options?: deleteOutboundContactlisttemplateOptions
): Promise<void>;

export interface deleteOutboundContactlisttemplatesOptions {
  signal?: AbortSignal;
}
export declare function deleteOutboundContactlisttemplates(
  client: GenesysPKCEClient,
  id: string[],
  options?: deleteOutboundContactlisttemplatesOptions
): Promise<void>;

export interface deleteOutboundDigitalrulesetOptions {
  signal?: AbortSignal;
}
export declare function deleteOutboundDigitalruleset(
  client: GenesysPKCEClient,
  digitalRuleSetId: string,
  options?: deleteOutboundDigitalrulesetOptions
): Promise<void>;

export interface deleteOutboundDnclistOptions {
  signal?: AbortSignal;
}
export declare function deleteOutboundDnclist(
  client: GenesysPKCEClient,
  dncListId: string,
  options?: deleteOutboundDnclistOptions
): Promise<void>;

export interface deleteOutboundDnclistCustomexclusioncolumnsOptions {
  expiredOnly?: boolean;
  signal?: AbortSignal;
}
export declare function deleteOutboundDnclistCustomexclusioncolumns(
  client: GenesysPKCEClient,
  dncListId: string,
  options?: deleteOutboundDnclistCustomexclusioncolumnsOptions
): Promise<void>;

export interface deleteOutboundDnclistEmailaddressesOptions {
  expiredOnly?: boolean;
  signal?: AbortSignal;
}
export declare function deleteOutboundDnclistEmailaddresses(
  client: GenesysPKCEClient,
  dncListId: string,
  options?: deleteOutboundDnclistEmailaddressesOptions
): Promise<void>;

export interface deleteOutboundDnclistPhonenumbersOptions {
  expiredOnly?: boolean;
  signal?: AbortSignal;
}
export declare function deleteOutboundDnclistPhonenumbers(
  client: GenesysPKCEClient,
  dncListId: string,
  options?: deleteOutboundDnclistPhonenumbersOptions
): Promise<void>;

export interface deleteOutboundDnclistWhatsappnumbersOptions {
  expiredOnly?: boolean;
  signal?: AbortSignal;
}
export declare function deleteOutboundDnclistWhatsappnumbers(
  client: GenesysPKCEClient,
  dncListId: string,
  options?: deleteOutboundDnclistWhatsappnumbersOptions
): Promise<void>;

export interface deleteOutboundFilespecificationtemplateOptions {
  signal?: AbortSignal;
}
export declare function deleteOutboundFilespecificationtemplate(
  client: GenesysPKCEClient,
  fileSpecificationTemplateId: string,
  options?: deleteOutboundFilespecificationtemplateOptions
): Promise<void>;

export interface deleteOutboundFilespecificationtemplatesBulkOptions {
  signal?: AbortSignal;
}
export declare function deleteOutboundFilespecificationtemplatesBulk(
  client: GenesysPKCEClient,
  id: string[],
  options?: deleteOutboundFilespecificationtemplatesBulkOptions
): Promise<void>;

export interface deleteOutboundImporttemplateOptions {
  signal?: AbortSignal;
}
export declare function deleteOutboundImporttemplate(
  client: GenesysPKCEClient,
  importTemplateId: string,
  options?: deleteOutboundImporttemplateOptions
): Promise<void>;

export interface deleteOutboundImporttemplatesOptions {
  signal?: AbortSignal;
}
export declare function deleteOutboundImporttemplates(
  client: GenesysPKCEClient,
  id: string[],
  options?: deleteOutboundImporttemplatesOptions
): Promise<void>;

export interface deleteOutboundMessagingcampaignOptions {
  signal?: AbortSignal;
}
export declare function deleteOutboundMessagingcampaign(
  client: GenesysPKCEClient,
  messagingCampaignId: string,
  options?: deleteOutboundMessagingcampaignOptions
): Promise<MessagingCampaign>;

export interface deleteOutboundMessagingcampaignProgressOptions {
  signal?: AbortSignal;
}
export declare function deleteOutboundMessagingcampaignProgress(
  client: GenesysPKCEClient,
  messagingCampaignId: string,
  options?: deleteOutboundMessagingcampaignProgressOptions
): Promise<void>;

export interface deleteOutboundRulesetOptions {
  signal?: AbortSignal;
}
export declare function deleteOutboundRuleset(
  client: GenesysPKCEClient,
  ruleSetId: string,
  options?: deleteOutboundRulesetOptions
): Promise<void>;

export interface deleteOutboundSchedulesCampaignOptions {
  signal?: AbortSignal;
}
export declare function deleteOutboundSchedulesCampaign(
  client: GenesysPKCEClient,
  campaignId: string,
  options?: deleteOutboundSchedulesCampaignOptions
): Promise<void>;

export interface deleteOutboundSchedulesEmailcampaignOptions {
  signal?: AbortSignal;
}
export declare function deleteOutboundSchedulesEmailcampaign(
  client: GenesysPKCEClient,
  emailCampaignId: string,
  options?: deleteOutboundSchedulesEmailcampaignOptions
): Promise<void>;

export interface deleteOutboundSchedulesMessagingcampaignOptions {
  signal?: AbortSignal;
}
export declare function deleteOutboundSchedulesMessagingcampaign(
  client: GenesysPKCEClient,
  messagingCampaignId: string,
  options?: deleteOutboundSchedulesMessagingcampaignOptions
): Promise<void>;

export interface deleteOutboundSchedulesSequenceOptions {
  signal?: AbortSignal;
}
export declare function deleteOutboundSchedulesSequence(
  client: GenesysPKCEClient,
  sequenceId: string,
  options?: deleteOutboundSchedulesSequenceOptions
): Promise<void>;

export interface deleteOutboundSchedulesWhatsappcampaignOptions {
  signal?: AbortSignal;
}
export declare function deleteOutboundSchedulesWhatsappcampaign(
  client: GenesysPKCEClient,
  whatsAppCampaignId: string,
  options?: deleteOutboundSchedulesWhatsappcampaignOptions
): Promise<void>;

export interface deleteOutboundSequenceOptions {
  signal?: AbortSignal;
}
export declare function deleteOutboundSequence(
  client: GenesysPKCEClient,
  sequenceId: string,
  options?: deleteOutboundSequenceOptions
): Promise<void>;

export interface getOutboundAttemptlimitOptions {
  signal?: AbortSignal;
}
export declare function getOutboundAttemptlimit(
  client: GenesysPKCEClient,
  attemptLimitsId: string,
  options?: getOutboundAttemptlimitOptions
): Promise<AttemptLimits>;

export interface getOutboundAttemptlimitsOptions {
  pageSize?: number;
  pageNumber?: number;
  allowEmptyResult?: boolean;
  filterType?: string;
  name?: string;
  sortBy?: string;
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getOutboundAttemptlimits(
  client: GenesysPKCEClient,
  options?: getOutboundAttemptlimitsOptions
): Promise<AttemptLimitsEntityListing>;

export declare function getOutboundAttemptlimitsAllPages(
  client: GenesysPKCEClient,
  options?: getOutboundAttemptlimitsOptions
): Promise<AttemptLimits[]>;

export interface getOutboundCallabletimesetOptions {
  signal?: AbortSignal;
}
export declare function getOutboundCallabletimeset(
  client: GenesysPKCEClient,
  callableTimeSetId: string,
  options?: getOutboundCallabletimesetOptions
): Promise<CallableTimeSet>;

export interface getOutboundCallabletimesetsOptions {
  pageSize?: number;
  pageNumber?: number;
  allowEmptyResult?: boolean;
  filterType?: string;
  name?: string;
  sortBy?: string;
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getOutboundCallabletimesets(
  client: GenesysPKCEClient,
  options?: getOutboundCallabletimesetsOptions
): Promise<CallableTimeSetEntityListing>;

export declare function getOutboundCallabletimesetsAllPages(
  client: GenesysPKCEClient,
  options?: getOutboundCallabletimesetsOptions
): Promise<CallableTimeSet[]>;

export interface getOutboundCallanalysisresponsesetOptions {
  signal?: AbortSignal;
}
export declare function getOutboundCallanalysisresponseset(
  client: GenesysPKCEClient,
  callAnalysisSetId: string,
  options?: getOutboundCallanalysisresponsesetOptions
): Promise<ResponseSet>;

export interface getOutboundCallanalysisresponsesetsOptions {
  pageSize?: number;
  pageNumber?: number;
  allowEmptyResult?: boolean;
  filterType?: string;
  name?: string;
  sortBy?: string;
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getOutboundCallanalysisresponsesets(
  client: GenesysPKCEClient,
  options?: getOutboundCallanalysisresponsesetsOptions
): Promise<ResponseSetEntityListing>;

export declare function getOutboundCallanalysisresponsesetsAllPages(
  client: GenesysPKCEClient,
  options?: getOutboundCallanalysisresponsesetsOptions
): Promise<ResponseSet[]>;

export interface getOutboundCampaignOptions {
  signal?: AbortSignal;
}
export declare function getOutboundCampaign(
  client: GenesysPKCEClient,
  campaignId: string,
  options?: getOutboundCampaignOptions
): Promise<Campaign>;

export interface getOutboundCampaignAgentownedmappingpreviewResultsOptions {
  signal?: AbortSignal;
}
export declare function getOutboundCampaignAgentownedmappingpreviewResults(
  client: GenesysPKCEClient,
  campaignId: string,
  options?: getOutboundCampaignAgentownedmappingpreviewResultsOptions
): Promise<AgentOwnedMappingPreviewListing>;

export interface getOutboundCampaignDiagnosticsOptions {
  signal?: AbortSignal;
}
export declare function getOutboundCampaignDiagnostics(
  client: GenesysPKCEClient,
  campaignId: string,
  options?: getOutboundCampaignDiagnosticsOptions
): Promise<CampaignDiagnostics>;

export interface getOutboundCampaignInteractionsOptions {
  signal?: AbortSignal;
}
export declare function getOutboundCampaignInteractions(
  client: GenesysPKCEClient,
  campaignId: string,
  options?: getOutboundCampaignInteractionsOptions
): Promise<CampaignInteractions>;

export interface getOutboundCampaignLinedistributionOptions {
  includeOnlyActiveCampaigns?: boolean;
  edgeGroupId?: string;
  siteId?: string;
  useWeight?: boolean;
  relativeWeight?: number;
  outboundLineCount?: number;
  signal?: AbortSignal;
}
export declare function getOutboundCampaignLinedistribution(
  client: GenesysPKCEClient,
  campaignId: string,
  options?: getOutboundCampaignLinedistributionOptions
): Promise<CampaignOutboundLinesDistribution>;

export interface getOutboundCampaignProgressOptions {
  signal?: AbortSignal;
}
export declare function getOutboundCampaignProgress(
  client: GenesysPKCEClient,
  campaignId: string,
  options?: getOutboundCampaignProgressOptions
): Promise<CampaignProgress>;

export interface getOutboundCampaignSkillcombinationsOptions {
  pageNumber?: number;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getOutboundCampaignSkillcombinations(
  client: GenesysPKCEClient,
  campaignId: string,
  options?: getOutboundCampaignSkillcombinationsOptions
): Promise<PagedSkillCombinationListing>;

export declare function getOutboundCampaignSkillcombinationsAllPages(
  client: GenesysPKCEClient,
  campaignId: string,
  options?: getOutboundCampaignSkillcombinationsOptions
): Promise<SkillCombinationInfo[]>;

export interface getOutboundCampaignStatsOptions {
  signal?: AbortSignal;
}
export declare function getOutboundCampaignStats(
  client: GenesysPKCEClient,
  campaignId: string,
  options?: getOutboundCampaignStatsOptions
): Promise<CampaignStats>;

export interface getOutboundCampaignruleOptions {
  signal?: AbortSignal;
}
export declare function getOutboundCampaignrule(
  client: GenesysPKCEClient,
  campaignRuleId: string,
  options?: getOutboundCampaignruleOptions
): Promise<CampaignRule>;

export interface getOutboundCampaignrulesOptions {
  pageSize?: number;
  pageNumber?: number;
  allowEmptyResult?: boolean;
  filterType?: string;
  name?: string;
  sortBy?: string;
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getOutboundCampaignrules(
  client: GenesysPKCEClient,
  options?: getOutboundCampaignrulesOptions
): Promise<CampaignRuleEntityListing>;

export declare function getOutboundCampaignrulesAllPages(
  client: GenesysPKCEClient,
  options?: getOutboundCampaignrulesOptions
): Promise<CampaignRule[]>;

export interface getOutboundCampaignsOptions {
  pageSize?: number;
  pageNumber?: number;
  filterType?: string;
  name?: string;
  id?: string[];
  contactListId?: string;
  dncListIds?: string;
  distributionQueueId?: string;
  edgeGroupId?: string;
  callAnalysisResponseSetId?: string;
  divisionId?: string[];
  sortBy?: string;
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getOutboundCampaigns(
  client: GenesysPKCEClient,
  options?: getOutboundCampaignsOptions
): Promise<CampaignEntityListing>;

export declare function getOutboundCampaignsAllPages(
  client: GenesysPKCEClient,
  options?: getOutboundCampaignsOptions
): Promise<Campaign[]>;

export interface getOutboundCampaignsAllOptions {
  pageSize?: number;
  pageNumber?: number;
  id?: string[];
  name?: string;
  divisionId?: string[];
  mediaType?: string[];
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getOutboundCampaignsAll(
  client: GenesysPKCEClient,
  options?: getOutboundCampaignsAllOptions
): Promise<CommonCampaignEntityListing>;

export declare function getOutboundCampaignsAllAllPages(
  client: GenesysPKCEClient,
  options?: getOutboundCampaignsAllOptions
): Promise<CommonCampaign[]>;

export interface getOutboundCampaignsAllDivisionviewsOptions {
  pageSize?: number;
  pageNumber?: number;
  id?: string[];
  name?: string;
  divisionId?: string[];
  mediaType?: string[];
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getOutboundCampaignsAllDivisionviews(
  client: GenesysPKCEClient,
  options?: getOutboundCampaignsAllDivisionviewsOptions
): Promise<CommonCampaignDivisionViewEntityListing>;

export declare function getOutboundCampaignsAllDivisionviewsAllPages(
  client: GenesysPKCEClient,
  options?: getOutboundCampaignsAllDivisionviewsOptions
): Promise<CommonCampaignDivisionView[]>;

export interface getOutboundCampaignsDivisionviewOptions {
  signal?: AbortSignal;
}
export declare function getOutboundCampaignsDivisionview(
  client: GenesysPKCEClient,
  campaignId: string,
  options?: getOutboundCampaignsDivisionviewOptions
): Promise<CampaignDivisionView>;

export interface getOutboundCampaignsDivisionviewsOptions {
  pageSize?: number;
  pageNumber?: number;
  filterType?: string;
  name?: string;
  id?: string[];
  sortBy?: string;
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getOutboundCampaignsDivisionviews(
  client: GenesysPKCEClient,
  options?: getOutboundCampaignsDivisionviewsOptions
): Promise<CampaignDivisionViewListing>;

export declare function getOutboundCampaignsDivisionviewsAllPages(
  client: GenesysPKCEClient,
  options?: getOutboundCampaignsDivisionviewsOptions
): Promise<CampaignDivisionView[]>;

export interface getOutboundContactlistOptions {
  includeImportStatus?: boolean;
  includeSize?: boolean;
  signal?: AbortSignal;
}
export declare function getOutboundContactlist(
  client: GenesysPKCEClient,
  contactListId: string,
  options?: getOutboundContactlistOptions
): Promise<ContactList>;

export interface getOutboundContactlistContactOptions {
  signal?: AbortSignal;
}
export declare function getOutboundContactlistContact(
  client: GenesysPKCEClient,
  contactListId: string,
  contactId: string,
  options?: getOutboundContactlistContactOptions
): Promise<DialerContact>;

export interface getOutboundContactlistContactsBulkJobOptions {
  signal?: AbortSignal;
}
export declare function getOutboundContactlistContactsBulkJob(
  client: GenesysPKCEClient,
  contactListId: string,
  jobId: string,
  options?: getOutboundContactlistContactsBulkJobOptions
): Promise<ContactsBulkOperationJob>;

export interface getOutboundContactlistContactsBulkJobsOptions {
  signal?: AbortSignal;
}
export declare function getOutboundContactlistContactsBulkJobs(
  client: GenesysPKCEClient,
  contactListId: string,
  options?: getOutboundContactlistContactsBulkJobsOptions
): Promise<ContactsBulkOperationJobListing>;

export interface getOutboundContactlistExportOptions {
  download?: string;
  signal?: AbortSignal;
}
export declare function getOutboundContactlistExport(
  client: GenesysPKCEClient,
  contactListId: string,
  options?: getOutboundContactlistExportOptions
): Promise<ExportUri>;

export interface getOutboundContactlistImportstatusOptions {
  signal?: AbortSignal;
}
export declare function getOutboundContactlistImportstatus(
  client: GenesysPKCEClient,
  contactListId: string,
  options?: getOutboundContactlistImportstatusOptions
): Promise<ImportStatus>;

export interface getOutboundContactlistTimezonemappingpreviewOptions {
  signal?: AbortSignal;
}
export declare function getOutboundContactlistTimezonemappingpreview(
  client: GenesysPKCEClient,
  contactListId: string,
  options?: getOutboundContactlistTimezonemappingpreviewOptions
): Promise<TimeZoneMappingPreview>;

export interface getOutboundContactlistfilterOptions {
  signal?: AbortSignal;
}
export declare function getOutboundContactlistfilter(
  client: GenesysPKCEClient,
  contactListFilterId: string,
  options?: getOutboundContactlistfilterOptions
): Promise<ContactListFilter>;

export interface getOutboundContactlistfiltersOptions {
  pageSize?: number;
  pageNumber?: number;
  allowEmptyResult?: boolean;
  filterType?: string;
  name?: string;
  sortBy?: string;
  sortOrder?: string;
  contactListId?: string;
  signal?: AbortSignal;
}
export declare function getOutboundContactlistfilters(
  client: GenesysPKCEClient,
  options?: getOutboundContactlistfiltersOptions
): Promise<ContactListFilterEntityListing>;

export declare function getOutboundContactlistfiltersAllPages(
  client: GenesysPKCEClient,
  options?: getOutboundContactlistfiltersOptions
): Promise<ContactListFilter[]>;

export interface getOutboundContactlistsOptions {
  includeImportStatus?: boolean;
  includeSize?: boolean;
  pageSize?: number;
  pageNumber?: number;
  allowEmptyResult?: boolean;
  filterType?: string;
  name?: string;
  id?: string[];
  divisionId?: string[];
  timeZone?: string;
  dateExpiration?: string[];
  sortBy?: string;
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getOutboundContactlists(
  client: GenesysPKCEClient,
  options?: getOutboundContactlistsOptions
): Promise<ContactListEntityListing>;

export declare function getOutboundContactlistsAllPages(
  client: GenesysPKCEClient,
  options?: getOutboundContactlistsOptions
): Promise<ContactList[]>;

export interface getOutboundContactlistsDivisionviewOptions {
  includeImportStatus?: boolean;
  includeSize?: boolean;
  signal?: AbortSignal;
}
export declare function getOutboundContactlistsDivisionview(
  client: GenesysPKCEClient,
  contactListId: string,
  options?: getOutboundContactlistsDivisionviewOptions
): Promise<ContactListDivisionView>;

export interface getOutboundContactlistsDivisionviewsOptions {
  includeImportStatus?: boolean;
  includeSize?: boolean;
  pageSize?: number;
  pageNumber?: number;
  filterType?: string;
  name?: string;
  id?: string[];
  sortBy?: string;
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getOutboundContactlistsDivisionviews(
  client: GenesysPKCEClient,
  options?: getOutboundContactlistsDivisionviewsOptions
): Promise<ContactListDivisionViewListing>;

export declare function getOutboundContactlistsDivisionviewsAllPages(
  client: GenesysPKCEClient,
  options?: getOutboundContactlistsDivisionviewsOptions
): Promise<ContactListDivisionView[]>;

export interface getOutboundContactlisttemplateOptions {
  signal?: AbortSignal;
}
export declare function getOutboundContactlisttemplate(
  client: GenesysPKCEClient,
  contactListTemplateId: string,
  options?: getOutboundContactlisttemplateOptions
): Promise<ContactListTemplate>;

export interface getOutboundContactlisttemplatesOptions {
  pageSize?: number;
  pageNumber?: number;
  allowEmptyResult?: boolean;
  filterType?: string;
  name?: string;
  timeZone?: string;
  sortBy?: string;
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getOutboundContactlisttemplates(
  client: GenesysPKCEClient,
  options?: getOutboundContactlisttemplatesOptions
): Promise<ContactListTemplateEntityListing>;

export declare function getOutboundContactlisttemplatesAllPages(
  client: GenesysPKCEClient,
  options?: getOutboundContactlisttemplatesOptions
): Promise<ContactListTemplate[]>;

export interface getOutboundDiagnosticsCampaignCurrentstateOptions {
  signal?: AbortSignal;
}
export declare function getOutboundDiagnosticsCampaignCurrentstate(
  client: GenesysPKCEClient,
  campaignId: string,
  options?: getOutboundDiagnosticsCampaignCurrentstateOptions
): Promise<CampaignDiagnosticCurrentState>;

export interface getOutboundDiagnosticsCampaignSummaryOptions {
  signal?: AbortSignal;
}
export declare function getOutboundDiagnosticsCampaignSummary(
  client: GenesysPKCEClient,
  campaignId: string,
  start: string,
  end: string,
  options?: getOutboundDiagnosticsCampaignSummaryOptions
): Promise<CampaignDiagnosticSummary>;

export interface getOutboundDigitalrulesetOptions {
  signal?: AbortSignal;
}
export declare function getOutboundDigitalruleset(
  client: GenesysPKCEClient,
  digitalRuleSetId: string,
  options?: getOutboundDigitalrulesetOptions
): Promise<DigitalRuleSet>;

export interface getOutboundDigitalrulesetsOptions {
  pageSize?: number;
  pageNumber?: number;
  sortBy?: string;
  sortOrder?: string;
  name?: string;
  id?: string[];
  signal?: AbortSignal;
}
export declare function getOutboundDigitalrulesets(
  client: GenesysPKCEClient,
  options?: getOutboundDigitalrulesetsOptions
): Promise<DigitalRuleSetEntityListing>;

export declare function getOutboundDigitalrulesetsAllPages(
  client: GenesysPKCEClient,
  options?: getOutboundDigitalrulesetsOptions
): Promise<DigitalRuleSet[]>;

export interface getOutboundDnclistOptions {
  includeImportStatus?: boolean;
  includeSize?: boolean;
  signal?: AbortSignal;
}
export declare function getOutboundDnclist(
  client: GenesysPKCEClient,
  dncListId: string,
  options?: getOutboundDnclistOptions
): Promise<DncList>;

export interface getOutboundDnclistExportOptions {
  download?: string;
  signal?: AbortSignal;
}
export declare function getOutboundDnclistExport(
  client: GenesysPKCEClient,
  dncListId: string,
  options?: getOutboundDnclistExportOptions
): Promise<ExportUri>;

export interface getOutboundDnclistImportstatusOptions {
  signal?: AbortSignal;
}
export declare function getOutboundDnclistImportstatus(
  client: GenesysPKCEClient,
  dncListId: string,
  options?: getOutboundDnclistImportstatusOptions
): Promise<ImportStatus>;

export interface getOutboundDnclistsOptions {
  includeImportStatus?: boolean;
  includeSize?: boolean;
  pageSize?: number;
  pageNumber?: number;
  allowEmptyResult?: boolean;
  filterType?: string;
  name?: string;
  dncSourceType?: string;
  divisionId?: string[];
  sortBy?: string;
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getOutboundDnclists(
  client: GenesysPKCEClient,
  options?: getOutboundDnclistsOptions
): Promise<DncListEntityListing>;

export declare function getOutboundDnclistsAllPages(
  client: GenesysPKCEClient,
  options?: getOutboundDnclistsOptions
): Promise<DncList[]>;

export interface getOutboundDnclistsDivisionviewOptions {
  includeImportStatus?: boolean;
  includeSize?: boolean;
  signal?: AbortSignal;
}
export declare function getOutboundDnclistsDivisionview(
  client: GenesysPKCEClient,
  dncListId: string,
  options?: getOutboundDnclistsDivisionviewOptions
): Promise<DncListDivisionView>;

export interface getOutboundDnclistsDivisionviewsOptions {
  includeImportStatus?: boolean;
  includeSize?: boolean;
  pageSize?: number;
  pageNumber?: number;
  filterType?: string;
  name?: string;
  dncSourceType?: string;
  id?: string[];
  sortBy?: string;
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getOutboundDnclistsDivisionviews(
  client: GenesysPKCEClient,
  options?: getOutboundDnclistsDivisionviewsOptions
): Promise<DncListDivisionViewListing>;

export declare function getOutboundDnclistsDivisionviewsAllPages(
  client: GenesysPKCEClient,
  options?: getOutboundDnclistsDivisionviewsOptions
): Promise<DncListDivisionView[]>;

export interface getOutboundEventOptions {
  signal?: AbortSignal;
}
export declare function getOutboundEvent(
  client: GenesysPKCEClient,
  eventId: string,
  options?: getOutboundEventOptions
): Promise<EventLog>;

export interface getOutboundEventsOptions {
  pageSize?: number;
  pageNumber?: number;
  filterType?: string;
  category?: string;
  level?: string;
  sortBy?: string;
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getOutboundEvents(
  client: GenesysPKCEClient,
  options?: getOutboundEventsOptions
): Promise<DialerEventEntityListing>;

export declare function getOutboundEventsAllPages(
  client: GenesysPKCEClient,
  options?: getOutboundEventsOptions
): Promise<EventLog[]>;

export interface getOutboundFilespecificationtemplateOptions {
  signal?: AbortSignal;
}
export declare function getOutboundFilespecificationtemplate(
  client: GenesysPKCEClient,
  fileSpecificationTemplateId: string,
  options?: getOutboundFilespecificationtemplateOptions
): Promise<FileSpecificationTemplate>;

export interface getOutboundFilespecificationtemplatesOptions {
  pageSize?: number;
  pageNumber?: number;
  allowEmptyResult?: boolean;
  filterType?: string;
  name?: string;
  sortBy?: string;
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getOutboundFilespecificationtemplates(
  client: GenesysPKCEClient,
  options?: getOutboundFilespecificationtemplatesOptions
): Promise<FileSpecificationTemplateEntityListing>;

export declare function getOutboundFilespecificationtemplatesAllPages(
  client: GenesysPKCEClient,
  options?: getOutboundFilespecificationtemplatesOptions
): Promise<FileSpecificationTemplate[]>;

export interface getOutboundImporttemplateOptions {
  includeImportStatus?: boolean;
  signal?: AbortSignal;
}
export declare function getOutboundImporttemplate(
  client: GenesysPKCEClient,
  importTemplateId: string,
  options?: getOutboundImporttemplateOptions
): Promise<ImportTemplate>;

export interface getOutboundImporttemplateImportstatusOptions {
  listNamePrefix?: string;
  signal?: AbortSignal;
}
export declare function getOutboundImporttemplateImportstatus(
  client: GenesysPKCEClient,
  importTemplateId: string,
  options?: getOutboundImporttemplateImportstatusOptions
): Promise<ImportStatus>;

export interface getOutboundImporttemplatesOptions {
  includeImportStatus?: boolean;
  pageSize?: number;
  pageNumber?: number;
  allowEmptyResult?: boolean;
  filterType?: string;
  name?: string;
  sortBy?: string;
  sortOrder?: string;
  contactListTemplateId?: string;
  signal?: AbortSignal;
}
export declare function getOutboundImporttemplates(
  client: GenesysPKCEClient,
  options?: getOutboundImporttemplatesOptions
): Promise<ImportTemplateEntityListing>;

export declare function getOutboundImporttemplatesAllPages(
  client: GenesysPKCEClient,
  options?: getOutboundImporttemplatesOptions
): Promise<ImportTemplate[]>;

export interface getOutboundMessagingcampaignOptions {
  signal?: AbortSignal;
}
export declare function getOutboundMessagingcampaign(
  client: GenesysPKCEClient,
  messagingCampaignId: string,
  options?: getOutboundMessagingcampaignOptions
): Promise<MessagingCampaign>;

export interface getOutboundMessagingcampaignDiagnosticsOptions {
  signal?: AbortSignal;
}
export declare function getOutboundMessagingcampaignDiagnostics(
  client: GenesysPKCEClient,
  messagingCampaignId: string,
  options?: getOutboundMessagingcampaignDiagnosticsOptions
): Promise<MessagingCampaignDiagnostics>;

export interface getOutboundMessagingcampaignProgressOptions {
  signal?: AbortSignal;
}
export declare function getOutboundMessagingcampaignProgress(
  client: GenesysPKCEClient,
  messagingCampaignId: string,
  options?: getOutboundMessagingcampaignProgressOptions
): Promise<CampaignProgress>;

export interface getOutboundMessagingcampaignsOptions {
  pageSize?: number;
  pageNumber?: number;
  sortBy?: string;
  sortOrder?: string;
  name?: string;
  contactListId?: string;
  divisionId?: string[];
  type?: string;
  senderSmsPhoneNumber?: string;
  id?: string[];
  contentTemplateId?: string;
  campaignStatus?: string;
  ruleSetIds?: string[];
  signal?: AbortSignal;
}
export declare function getOutboundMessagingcampaigns(
  client: GenesysPKCEClient,
  options?: getOutboundMessagingcampaignsOptions
): Promise<MessagingCampaignEntityListing>;

export declare function getOutboundMessagingcampaignsAllPages(
  client: GenesysPKCEClient,
  options?: getOutboundMessagingcampaignsOptions
): Promise<MessagingCampaign[]>;

export interface getOutboundMessagingcampaignsDivisionviewOptions {
  signal?: AbortSignal;
}
export declare function getOutboundMessagingcampaignsDivisionview(
  client: GenesysPKCEClient,
  messagingCampaignId: string,
  options?: getOutboundMessagingcampaignsDivisionviewOptions
): Promise<MessagingCampaignDivisionView>;

export interface getOutboundMessagingcampaignsDivisionviewsOptions {
  pageSize?: number;
  pageNumber?: number;
  sortOrder?: string;
  name?: string;
  type?: string;
  id?: string[];
  senderSmsPhoneNumber?: string;
  contentTemplateId?: string;
  campaignStatus?: string;
  signal?: AbortSignal;
}
export declare function getOutboundMessagingcampaignsDivisionviews(
  client: GenesysPKCEClient,
  options?: getOutboundMessagingcampaignsDivisionviewsOptions
): Promise<MessagingCampaignDivisionViewEntityListing>;

export declare function getOutboundMessagingcampaignsDivisionviewsAllPages(
  client: GenesysPKCEClient,
  options?: getOutboundMessagingcampaignsDivisionviewsOptions
): Promise<MessagingCampaignDivisionView[]>;

export interface getOutboundRulesetOptions {
  signal?: AbortSignal;
}
export declare function getOutboundRuleset(
  client: GenesysPKCEClient,
  ruleSetId: string,
  options?: getOutboundRulesetOptions
): Promise<RuleSet>;

export interface getOutboundRulesetsOptions {
  pageSize?: number;
  pageNumber?: number;
  allowEmptyResult?: boolean;
  filterType?: string;
  name?: string;
  sortBy?: string;
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getOutboundRulesets(
  client: GenesysPKCEClient,
  options?: getOutboundRulesetsOptions
): Promise<RuleSetEntityListing>;

export declare function getOutboundRulesetsAllPages(
  client: GenesysPKCEClient,
  options?: getOutboundRulesetsOptions
): Promise<RuleSet[]>;

export interface getOutboundSchedulesCampaignOptions {
  signal?: AbortSignal;
}
export declare function getOutboundSchedulesCampaign(
  client: GenesysPKCEClient,
  campaignId: string,
  options?: getOutboundSchedulesCampaignOptions
): Promise<CampaignSchedule>;

export interface getOutboundSchedulesCampaignsOptions {
  signal?: AbortSignal;
}
export declare function getOutboundSchedulesCampaigns(
  client: GenesysPKCEClient,
  options?: getOutboundSchedulesCampaignsOptions
): Promise<CampaignSchedule[]>;

export interface getOutboundSchedulesEmailcampaignOptions {
  signal?: AbortSignal;
}
export declare function getOutboundSchedulesEmailcampaign(
  client: GenesysPKCEClient,
  emailCampaignId: string,
  options?: getOutboundSchedulesEmailcampaignOptions
): Promise<EmailCampaignSchedule>;

export interface getOutboundSchedulesEmailcampaignsOptions {
  signal?: AbortSignal;
}
export declare function getOutboundSchedulesEmailcampaigns(
  client: GenesysPKCEClient,
  options?: getOutboundSchedulesEmailcampaignsOptions
): Promise<EmailCampaignScheduleEntityListing>;

export interface getOutboundSchedulesMessagingcampaignOptions {
  signal?: AbortSignal;
}
export declare function getOutboundSchedulesMessagingcampaign(
  client: GenesysPKCEClient,
  messagingCampaignId: string,
  options?: getOutboundSchedulesMessagingcampaignOptions
): Promise<MessagingCampaignSchedule>;

export interface getOutboundSchedulesMessagingcampaignsOptions {
  signal?: AbortSignal;
}
export declare function getOutboundSchedulesMessagingcampaigns(
  client: GenesysPKCEClient,
  options?: getOutboundSchedulesMessagingcampaignsOptions
): Promise<MessagingCampaignScheduleEntityListing>;

export interface getOutboundSchedulesSequenceOptions {
  signal?: AbortSignal;
}
export declare function getOutboundSchedulesSequence(
  client: GenesysPKCEClient,
  sequenceId: string,
  options?: getOutboundSchedulesSequenceOptions
): Promise<SequenceSchedule>;

export interface getOutboundSchedulesSequencesOptions {
  signal?: AbortSignal;
}
export declare function getOutboundSchedulesSequences(
  client: GenesysPKCEClient,
  options?: getOutboundSchedulesSequencesOptions
): Promise<SequenceSchedule[]>;

export interface getOutboundSchedulesWhatsappcampaignOptions {
  signal?: AbortSignal;
}
export declare function getOutboundSchedulesWhatsappcampaign(
  client: GenesysPKCEClient,
  whatsAppCampaignId: string,
  options?: getOutboundSchedulesWhatsappcampaignOptions
): Promise<WhatsAppCampaignSchedule>;

export interface getOutboundSchedulesWhatsappcampaignsOptions {
  signal?: AbortSignal;
}
export declare function getOutboundSchedulesWhatsappcampaigns(
  client: GenesysPKCEClient,
  options?: getOutboundSchedulesWhatsappcampaignsOptions
): Promise<WhatsAppCampaignScheduleEntityListing>;

export interface getOutboundSequenceOptions {
  signal?: AbortSignal;
}
export declare function getOutboundSequence(
  client: GenesysPKCEClient,
  sequenceId: string,
  options?: getOutboundSequenceOptions
): Promise<CampaignSequence>;

export interface getOutboundSequencesOptions {
  pageSize?: number;
  pageNumber?: number;
  allowEmptyResult?: boolean;
  filterType?: string;
  name?: string;
  sortBy?: string;
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getOutboundSequences(
  client: GenesysPKCEClient,
  options?: getOutboundSequencesOptions
): Promise<CampaignSequenceEntityListing>;

export declare function getOutboundSequencesAllPages(
  client: GenesysPKCEClient,
  options?: getOutboundSequencesOptions
): Promise<CampaignSequence[]>;

export interface getOutboundSettingsOptions {
  signal?: AbortSignal;
}
export declare function getOutboundSettings(
  client: GenesysPKCEClient,
  options?: getOutboundSettingsOptions
): Promise<OutboundSettings>;

export interface getOutboundWrapupcodemappingsOptions {
  signal?: AbortSignal;
}
export declare function getOutboundWrapupcodemappings(
  client: GenesysPKCEClient,
  options?: getOutboundWrapupcodemappingsOptions
): Promise<WrapUpCodeMapping>;

export interface patchOutboundCampaignOptions {
  signal?: AbortSignal;
}
export declare function patchOutboundCampaign(
  client: GenesysPKCEClient,
  campaignId: string,
  body: CampaignPatchRequest,
  options?: patchOutboundCampaignOptions
): Promise<void>;

export interface patchOutboundDnclistCustomexclusioncolumnsOptions {
  signal?: AbortSignal;
}
export declare function patchOutboundDnclistCustomexclusioncolumns(
  client: GenesysPKCEClient,
  dncListId: string,
  body: DncPatchCustomExclusionColumnsRequest,
  options?: patchOutboundDnclistCustomexclusioncolumnsOptions
): Promise<void>;

export interface patchOutboundDnclistEmailaddressesOptions {
  signal?: AbortSignal;
}
export declare function patchOutboundDnclistEmailaddresses(
  client: GenesysPKCEClient,
  dncListId: string,
  body: DncPatchEmailsRequest,
  options?: patchOutboundDnclistEmailaddressesOptions
): Promise<void>;

export interface patchOutboundDnclistPhonenumbersOptions {
  signal?: AbortSignal;
}
export declare function patchOutboundDnclistPhonenumbers(
  client: GenesysPKCEClient,
  dncListId: string,
  body: DncPatchPhoneNumbersRequest,
  options?: patchOutboundDnclistPhonenumbersOptions
): Promise<void>;

export interface patchOutboundDnclistWhatsappnumbersOptions {
  signal?: AbortSignal;
}
export declare function patchOutboundDnclistWhatsappnumbers(
  client: GenesysPKCEClient,
  dncListId: string,
  body: DncPatchWhatsAppNumbersRequest,
  options?: patchOutboundDnclistWhatsappnumbersOptions
): Promise<void>;

export interface patchOutboundSettingsOptions {
  useMaxCallsPerAgentDecimal?: boolean;
  signal?: AbortSignal;
}
export declare function patchOutboundSettings(
  client: GenesysPKCEClient,
  body: OutboundSettings,
  options?: patchOutboundSettingsOptions
): Promise<void>;

export interface postOutboundAttemptlimitsOptions {
  signal?: AbortSignal;
}
export declare function postOutboundAttemptlimits(
  client: GenesysPKCEClient,
  body: AttemptLimits,
  options?: postOutboundAttemptlimitsOptions
): Promise<AttemptLimits>;

export interface postOutboundCallabletimesetsOptions {
  signal?: AbortSignal;
}
export declare function postOutboundCallabletimesets(
  client: GenesysPKCEClient,
  body: CallableTimeSet,
  options?: postOutboundCallabletimesetsOptions
): Promise<CallableTimeSet>;

export interface postOutboundCallanalysisresponsesetsOptions {
  signal?: AbortSignal;
}
export declare function postOutboundCallanalysisresponsesets(
  client: GenesysPKCEClient,
  body: ResponseSet,
  options?: postOutboundCallanalysisresponsesetsOptions
): Promise<ResponseSet>;

export interface postOutboundCampaignAgentownedmappingpreviewOptions {
  signal?: AbortSignal;
}
export declare function postOutboundCampaignAgentownedmappingpreview(
  client: GenesysPKCEClient,
  campaignId: string,
  options?: postOutboundCampaignAgentownedmappingpreviewOptions
): Promise<Empty>;

export interface postOutboundCampaignCallbackScheduleOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function postOutboundCampaignCallbackSchedule(
  client: GenesysPKCEClient,
  campaignId: string,
  body: ContactCallbackRequest,
  options?: postOutboundCampaignCallbackScheduleOptions
): Promise<ContactCallbackRequest>;

export interface postOutboundCampaignStartOptions {
  signal?: AbortSignal;
}
export declare function postOutboundCampaignStart(
  client: GenesysPKCEClient,
  campaignId: string,
  options?: postOutboundCampaignStartOptions
): Promise<void>;

export interface postOutboundCampaignStopOptions {
  signal?: AbortSignal;
}
export declare function postOutboundCampaignStop(
  client: GenesysPKCEClient,
  campaignId: string,
  options?: postOutboundCampaignStopOptions
): Promise<void>;

export interface postOutboundCampaignrulesOptions {
  signal?: AbortSignal;
}
export declare function postOutboundCampaignrules(
  client: GenesysPKCEClient,
  body: CampaignRule,
  options?: postOutboundCampaignrulesOptions
): Promise<CampaignRule>;

export interface postOutboundCampaignsOptions {
  useMaxCallsPerAgentDecimal?: boolean;
  signal?: AbortSignal;
}
export declare function postOutboundCampaigns(
  client: GenesysPKCEClient,
  body: Campaign,
  options?: postOutboundCampaignsOptions
): Promise<Campaign>;

export interface postOutboundCampaignsPerformanceQueryOptions {
  signal?: AbortSignal;
}
export declare function postOutboundCampaignsPerformanceQuery(
  client: GenesysPKCEClient,
  body: string[],
  options?: postOutboundCampaignsPerformanceQueryOptions
): Promise<CampaignPerformanceDataListing>;

export interface postOutboundCampaignsProgressOptions {
  signal?: AbortSignal;
}
export declare function postOutboundCampaignsProgress(
  client: GenesysPKCEClient,
  body: string[],
  options?: postOutboundCampaignsProgressOptions
): Promise<CampaignProgress[]>;

export interface postOutboundContactlistClearOptions {
  signal?: AbortSignal;
}
export declare function postOutboundContactlistClear(
  client: GenesysPKCEClient,
  contactListId: string,
  options?: postOutboundContactlistClearOptions
): Promise<void>;

export interface postOutboundContactlistContactsOptions {
  priority?: boolean;
  clearSystemData?: boolean;
  doNotQueue?: boolean;
  signal?: AbortSignal;
}
export declare function postOutboundContactlistContacts(
  client: GenesysPKCEClient,
  contactListId: string,
  body: WritableDialerContact[],
  options?: postOutboundContactlistContactsOptions
): Promise<DialerContact[]>;

export interface postOutboundContactlistContactsBulkOptions {
  signal?: AbortSignal;
}
export declare function postOutboundContactlistContactsBulk(
  client: GenesysPKCEClient,
  contactListId: string,
  body: string[],
  options?: postOutboundContactlistContactsBulkOptions
): Promise<DialerContact[]>;

export interface postOutboundContactlistContactsBulkRemoveOptions {
  signal?: AbortSignal;
}
export declare function postOutboundContactlistContactsBulkRemove(
  client: GenesysPKCEClient,
  contactListId: string,
  body: ContactBulkSearchParameters,
  options?: postOutboundContactlistContactsBulkRemoveOptions
): Promise<ContactsBulkOperationJob>;

export interface postOutboundContactlistContactsBulkUpdateOptions {
  signal?: AbortSignal;
}
export declare function postOutboundContactlistContactsBulkUpdate(
  client: GenesysPKCEClient,
  contactListId: string,
  body: ContactBulkEditRequest,
  options?: postOutboundContactlistContactsBulkUpdateOptions
): Promise<ContactsBulkOperationJob>;

export interface postOutboundContactlistContactsSearchOptions {
  signal?: AbortSignal;
}
export declare function postOutboundContactlistContactsSearch(
  client: GenesysPKCEClient,
  contactListId: string,
  body: ContactListingRequest,
  options?: postOutboundContactlistContactsSearchOptions
): Promise<ContactListingResponse>;

export interface postOutboundContactlistContactsSearchCountsOptions {
  signal?: AbortSignal;
}
export declare function postOutboundContactlistContactsSearchCounts(
  client: GenesysPKCEClient,
  contactListId: string,
  body: ContactSearchCountRequest,
  options?: postOutboundContactlistContactsSearchCountsOptions
): Promise<ContactSearchCountResponse>;

export interface postOutboundContactlistExportOptions {
  signal?: AbortSignal;
}
export declare function postOutboundContactlistExport(
  client: GenesysPKCEClient,
  contactListId: string,
  body: ContactsExportRequest,
  options?: postOutboundContactlistExportOptions
): Promise<DomainEntityRef>;

export interface postOutboundContactlistfiltersOptions {
  signal?: AbortSignal;
}
export declare function postOutboundContactlistfilters(
  client: GenesysPKCEClient,
  body: ContactListFilter,
  options?: postOutboundContactlistfiltersOptions
): Promise<ContactListFilter>;

export interface postOutboundContactlistfiltersBulkRetrieveOptions {
  signal?: AbortSignal;
}
export declare function postOutboundContactlistfiltersBulkRetrieve(
  client: GenesysPKCEClient,
  body: ContactListFilterBulkRetrieveBody,
  options?: postOutboundContactlistfiltersBulkRetrieveOptions
): Promise<ContactListFilterEntityListing>;

export interface postOutboundContactlistfiltersPreviewOptions {
  signal?: AbortSignal;
}
export declare function postOutboundContactlistfiltersPreview(
  client: GenesysPKCEClient,
  body: ContactListFilter,
  options?: postOutboundContactlistfiltersPreviewOptions
): Promise<FilterPreviewResponse>;

export interface postOutboundContactlistsOptions {
  signal?: AbortSignal;
}
export declare function postOutboundContactlists(
  client: GenesysPKCEClient,
  body: ContactList,
  options?: postOutboundContactlistsOptions
): Promise<ContactList>;

export interface postOutboundContactlistsBulkUpdateOptions {
  signal?: AbortSignal;
}
export declare function postOutboundContactlistsBulkUpdate(
  client: GenesysPKCEClient,
  body: ContactListsBulkEditRequest,
  options?: postOutboundContactlistsBulkUpdateOptions
): Promise<ContactListsBulkEditResponse>;

export interface postOutboundContactlistsUploadsOptions {
  signal?: AbortSignal;
}
export declare function postOutboundContactlistsUploads(
  client: GenesysPKCEClient,
  body: ContactListUploadUrlRequest,
  options?: postOutboundContactlistsUploadsOptions
): Promise<UploadUrlResponse>;

export interface postOutboundContactlisttemplatesOptions {
  signal?: AbortSignal;
}
export declare function postOutboundContactlisttemplates(
  client: GenesysPKCEClient,
  body: ContactListTemplate,
  options?: postOutboundContactlisttemplatesOptions
): Promise<ContactListTemplate>;

export interface postOutboundContactlisttemplatesBulkAddOptions {
  signal?: AbortSignal;
}
export declare function postOutboundContactlisttemplatesBulkAdd(
  client: GenesysPKCEClient,
  body: ContactListTemplate[],
  options?: postOutboundContactlisttemplatesBulkAddOptions
): Promise<ContactListTemplateEntityListing>;

export interface postOutboundContactlisttemplatesBulkRetrieveOptions {
  signal?: AbortSignal;
}
export declare function postOutboundContactlisttemplatesBulkRetrieve(
  client: GenesysPKCEClient,
  body: ContactListTemplateBulkRetrieveBody,
  options?: postOutboundContactlisttemplatesBulkRetrieveOptions
): Promise<ContactListTemplateEntityListing>;

export interface postOutboundConversationDncOptions {
  signal?: AbortSignal;
}
export declare function postOutboundConversationDnc(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: postOutboundConversationDncOptions
): Promise<void>;

export interface postOutboundDiagnosticsCampaignsCurrentstateBulkOptions {
  signal?: AbortSignal;
}
export declare function postOutboundDiagnosticsCampaignsCurrentstateBulk(
  client: GenesysPKCEClient,
  body: CampaignDiagnosticCurrentStateBulkRetrieveBody,
  options?: postOutboundDiagnosticsCampaignsCurrentstateBulkOptions
): Promise<CampaignDiagnosticCurrentStateEntityListing>;

export interface postOutboundDigitalrulesetsOptions {
  signal?: AbortSignal;
}
export declare function postOutboundDigitalrulesets(
  client: GenesysPKCEClient,
  body: DigitalRuleSet,
  options?: postOutboundDigitalrulesetsOptions
): Promise<DigitalRuleSet>;

export interface postOutboundDnclistEmailaddressesOptions {
  signal?: AbortSignal;
}
export declare function postOutboundDnclistEmailaddresses(
  client: GenesysPKCEClient,
  dncListId: string,
  body: string[],
  options?: postOutboundDnclistEmailaddressesOptions
): Promise<void>;

export interface postOutboundDnclistExportOptions {
  signal?: AbortSignal;
}
export declare function postOutboundDnclistExport(
  client: GenesysPKCEClient,
  dncListId: string,
  options?: postOutboundDnclistExportOptions
): Promise<DomainEntityRef>;

export interface postOutboundDnclistPhonenumbersOptions {
  expirationDateTime?: string;
  signal?: AbortSignal;
}
export declare function postOutboundDnclistPhonenumbers(
  client: GenesysPKCEClient,
  dncListId: string,
  body: string[],
  options?: postOutboundDnclistPhonenumbersOptions
): Promise<void>;

export interface postOutboundDnclistsOptions {
  signal?: AbortSignal;
}
export declare function postOutboundDnclists(
  client: GenesysPKCEClient,
  body: DncListCreate,
  options?: postOutboundDnclistsOptions
): Promise<DncList>;

export interface postOutboundDnclistsUploadsOptions {
  signal?: AbortSignal;
}
export declare function postOutboundDnclistsUploads(
  client: GenesysPKCEClient,
  body: DNCListUploadUrlRequest,
  options?: postOutboundDnclistsUploadsOptions
): Promise<UploadUrlResponse>;

export interface postOutboundFilespecificationtemplatesOptions {
  signal?: AbortSignal;
}
export declare function postOutboundFilespecificationtemplates(
  client: GenesysPKCEClient,
  body: FileSpecificationTemplate,
  options?: postOutboundFilespecificationtemplatesOptions
): Promise<FileSpecificationTemplate>;

export interface postOutboundImporttemplatesOptions {
  signal?: AbortSignal;
}
export declare function postOutboundImporttemplates(
  client: GenesysPKCEClient,
  body: ImportTemplate,
  options?: postOutboundImporttemplatesOptions
): Promise<ImportTemplate>;

export interface postOutboundImporttemplatesBulkAddOptions {
  signal?: AbortSignal;
}
export declare function postOutboundImporttemplatesBulkAdd(
  client: GenesysPKCEClient,
  body: ImportTemplate[],
  options?: postOutboundImporttemplatesBulkAddOptions
): Promise<ImportTemplateEntityListing>;

export interface postOutboundMessagingcampaignStartOptions {
  signal?: AbortSignal;
}
export declare function postOutboundMessagingcampaignStart(
  client: GenesysPKCEClient,
  messagingCampaignId: string,
  options?: postOutboundMessagingcampaignStartOptions
): Promise<void>;

export interface postOutboundMessagingcampaignStopOptions {
  signal?: AbortSignal;
}
export declare function postOutboundMessagingcampaignStop(
  client: GenesysPKCEClient,
  messagingCampaignId: string,
  options?: postOutboundMessagingcampaignStopOptions
): Promise<void>;

export interface postOutboundMessagingcampaignsOptions {
  signal?: AbortSignal;
}
export declare function postOutboundMessagingcampaigns(
  client: GenesysPKCEClient,
  body: MessagingCampaign,
  options?: postOutboundMessagingcampaignsOptions
): Promise<MessagingCampaign>;

export interface postOutboundMessagingcampaignsProgressOptions {
  signal?: AbortSignal;
}
export declare function postOutboundMessagingcampaignsProgress(
  client: GenesysPKCEClient,
  body: string[],
  options?: postOutboundMessagingcampaignsProgressOptions
): Promise<CampaignProgress[]>;

export interface postOutboundRulesetsOptions {
  signal?: AbortSignal;
}
export declare function postOutboundRulesets(
  client: GenesysPKCEClient,
  body: RuleSet,
  options?: postOutboundRulesetsOptions
): Promise<RuleSet>;

export interface postOutboundSequencesOptions {
  signal?: AbortSignal;
}
export declare function postOutboundSequences(
  client: GenesysPKCEClient,
  body: CampaignSequence,
  options?: postOutboundSequencesOptions
): Promise<CampaignSequence>;

export interface putOutboundAttemptlimitOptions {
  signal?: AbortSignal;
}
export declare function putOutboundAttemptlimit(
  client: GenesysPKCEClient,
  attemptLimitsId: string,
  body: AttemptLimits,
  options?: putOutboundAttemptlimitOptions
): Promise<AttemptLimits>;

export interface putOutboundCallabletimesetOptions {
  signal?: AbortSignal;
}
export declare function putOutboundCallabletimeset(
  client: GenesysPKCEClient,
  callableTimeSetId: string,
  body: CallableTimeSet,
  options?: putOutboundCallabletimesetOptions
): Promise<CallableTimeSet>;

export interface putOutboundCallanalysisresponsesetOptions {
  signal?: AbortSignal;
}
export declare function putOutboundCallanalysisresponseset(
  client: GenesysPKCEClient,
  callAnalysisSetId: string,
  body: ResponseSet,
  options?: putOutboundCallanalysisresponsesetOptions
): Promise<ResponseSet>;

export interface putOutboundCampaignOptions {
  useMaxCallsPerAgentDecimal?: boolean;
  signal?: AbortSignal;
}
export declare function putOutboundCampaign(
  client: GenesysPKCEClient,
  campaignId: string,
  body: Campaign,
  options?: putOutboundCampaignOptions
): Promise<Campaign>;

export interface putOutboundCampaignAgentOptions {
  signal?: AbortSignal;
}
export declare function putOutboundCampaignAgent(
  client: GenesysPKCEClient,
  campaignId: string,
  userId: string,
  body: Agent,
  options?: putOutboundCampaignAgentOptions
): Promise<string>;

export interface putOutboundCampaignruleOptions {
  signal?: AbortSignal;
}
export declare function putOutboundCampaignrule(
  client: GenesysPKCEClient,
  campaignRuleId: string,
  body: CampaignRule,
  options?: putOutboundCampaignruleOptions
): Promise<CampaignRule>;

export interface putOutboundContactlistOptions {
  signal?: AbortSignal;
}
export declare function putOutboundContactlist(
  client: GenesysPKCEClient,
  contactListId: string,
  body: ContactList,
  options?: putOutboundContactlistOptions
): Promise<ContactList>;

export interface putOutboundContactlistContactOptions {
  signal?: AbortSignal;
}
export declare function putOutboundContactlistContact(
  client: GenesysPKCEClient,
  contactListId: string,
  contactId: string,
  body: DialerContact,
  options?: putOutboundContactlistContactOptions
): Promise<DialerContact>;

export interface putOutboundContactlistfilterOptions {
  signal?: AbortSignal;
}
export declare function putOutboundContactlistfilter(
  client: GenesysPKCEClient,
  contactListFilterId: string,
  body: ContactListFilter,
  options?: putOutboundContactlistfilterOptions
): Promise<ContactListFilter>;

export interface putOutboundContactlisttemplateOptions {
  signal?: AbortSignal;
}
export declare function putOutboundContactlisttemplate(
  client: GenesysPKCEClient,
  contactListTemplateId: string,
  body: ContactListTemplate,
  options?: putOutboundContactlisttemplateOptions
): Promise<ContactListTemplate>;

export interface putOutboundDigitalrulesetOptions {
  signal?: AbortSignal;
}
export declare function putOutboundDigitalruleset(
  client: GenesysPKCEClient,
  digitalRuleSetId: string,
  body: DigitalRuleSet,
  options?: putOutboundDigitalrulesetOptions
): Promise<DigitalRuleSet>;

export interface putOutboundDnclistOptions {
  signal?: AbortSignal;
}
export declare function putOutboundDnclist(
  client: GenesysPKCEClient,
  dncListId: string,
  body: DncList,
  options?: putOutboundDnclistOptions
): Promise<DncList>;

export interface putOutboundFilespecificationtemplateOptions {
  signal?: AbortSignal;
}
export declare function putOutboundFilespecificationtemplate(
  client: GenesysPKCEClient,
  fileSpecificationTemplateId: string,
  body: FileSpecificationTemplate,
  options?: putOutboundFilespecificationtemplateOptions
): Promise<FileSpecificationTemplate>;

export interface putOutboundImporttemplateOptions {
  signal?: AbortSignal;
}
export declare function putOutboundImporttemplate(
  client: GenesysPKCEClient,
  importTemplateId: string,
  body: ImportTemplate,
  options?: putOutboundImporttemplateOptions
): Promise<ImportTemplate>;

export interface putOutboundMessagingcampaignOptions {
  signal?: AbortSignal;
}
export declare function putOutboundMessagingcampaign(
  client: GenesysPKCEClient,
  messagingCampaignId: string,
  body: MessagingCampaign,
  options?: putOutboundMessagingcampaignOptions
): Promise<MessagingCampaign>;

export interface putOutboundRulesetOptions {
  signal?: AbortSignal;
}
export declare function putOutboundRuleset(
  client: GenesysPKCEClient,
  ruleSetId: string,
  body: RuleSet,
  options?: putOutboundRulesetOptions
): Promise<RuleSet>;

export interface putOutboundSchedulesCampaignOptions {
  signal?: AbortSignal;
}
export declare function putOutboundSchedulesCampaign(
  client: GenesysPKCEClient,
  campaignId: string,
  body: CampaignSchedule,
  options?: putOutboundSchedulesCampaignOptions
): Promise<CampaignSchedule>;

export interface putOutboundSchedulesEmailcampaignOptions {
  signal?: AbortSignal;
}
export declare function putOutboundSchedulesEmailcampaign(
  client: GenesysPKCEClient,
  emailCampaignId: string,
  body: EmailCampaignSchedule,
  options?: putOutboundSchedulesEmailcampaignOptions
): Promise<EmailCampaignSchedule>;

export interface putOutboundSchedulesMessagingcampaignOptions {
  signal?: AbortSignal;
}
export declare function putOutboundSchedulesMessagingcampaign(
  client: GenesysPKCEClient,
  messagingCampaignId: string,
  body: MessagingCampaignSchedule,
  options?: putOutboundSchedulesMessagingcampaignOptions
): Promise<MessagingCampaignSchedule>;

export interface putOutboundSchedulesSequenceOptions {
  signal?: AbortSignal;
}
export declare function putOutboundSchedulesSequence(
  client: GenesysPKCEClient,
  sequenceId: string,
  body: SequenceSchedule,
  options?: putOutboundSchedulesSequenceOptions
): Promise<SequenceSchedule>;

export interface putOutboundSchedulesWhatsappcampaignOptions {
  signal?: AbortSignal;
}
export declare function putOutboundSchedulesWhatsappcampaign(
  client: GenesysPKCEClient,
  whatsAppCampaignId: string,
  body: WhatsAppCampaignSchedule,
  options?: putOutboundSchedulesWhatsappcampaignOptions
): Promise<WhatsAppCampaignSchedule>;

export interface putOutboundSequenceOptions {
  signal?: AbortSignal;
}
export declare function putOutboundSequence(
  client: GenesysPKCEClient,
  sequenceId: string,
  body: CampaignSequence,
  options?: putOutboundSequenceOptions
): Promise<CampaignSequence>;

export interface putOutboundWrapupcodemappingsOptions {
  signal?: AbortSignal;
}
export declare function putOutboundWrapupcodemappings(
  client: GenesysPKCEClient,
  body: WrapUpCodeMapping,
  options?: putOutboundWrapupcodemappingsOptions
): Promise<WrapUpCodeMapping>;

