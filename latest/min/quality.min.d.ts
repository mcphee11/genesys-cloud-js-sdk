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

export interface AgentActivity {
  agent?: User;
  agentEvaluatorActivityList?: AgentEvaluatorActivity[];
  averageCriticalScore?: number;
  averageEvaluationScore?: number;
  highestCriticalScore?: number;
  highestEvaluationScore?: number;
  id?: string;
  lowestCriticalScore?: number;
  lowestEvaluationScore?: number;
  name?: string;
  numCriticalEvaluations?: number;
  numEvaluations?: number;
  numEvaluationsWithoutViewPermission?: number;
  selfUri?: string;
}

export interface AgentActivityEntityListing {
  entities?: AgentActivity[];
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

export interface AgentEvaluatorActivity {
  agent?: User;
  averageEvaluationScore?: number;
  evaluator?: User;
  id?: string;
  name?: string;
  numEvaluations?: number;
  numEvaluationsWithoutViewPermission?: number;
  selfUri?: string;
}

export interface AgentOwnedRouting {
  enableAgentOwnedCallbacks?: boolean;
  maxOwnedCallbackDelayHours?: number;
  maxOwnedCallbackHours?: number;
}

export interface AgentScoringRule {
  agentToScore?: "First" | "Last" | "Each";
  dateCreated?: string;
  dateModified?: string;
  enabled: boolean;
  evaluationFormContextId: string;
  evaluator?: AddressableEntityRef;
  id?: string;
  programId?: string;
  published?: boolean;
  samplingPercentage?: number;
  samplingType: "All" | "Percentage";
  selfUri?: string;
  submissionType: "Automated" | "Manual";
}

export interface AgentScoringRuleEntityListing {
  entities?: AgentScoringRule[];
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

export interface AggregateMetricData {
  metric?: string;
  qualifier?: string;
  stats?: StatisticalSummary;
}

export interface AggregateViewData {
  name?: string;
  stats?: StatisticalSummary;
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

export interface AuditQuerySort {
  name: "Timestamp";
  sortOrder: "ascending" | "descending";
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

export interface CalibrationCreate {
  agent?: User;
  averageScore?: number;
  calibrator?: User;
  contextId?: string;
  conversation: ConversationReference;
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

export interface CalibrationEntityListing {
  entities?: Calibration[];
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

export interface ConversationReference {
  id?: string;
  selfUri?: string;
}

export interface CreateSurveyRequest {
  agentId?: string;
  conversationId: string;
  queueId?: string;
  surveyFormContextId: string;
}

export interface CreateSurveyResponse {
  agent?: DomainEntityRef;
  agentTeam?: Team;
  answers?: SurveyScoringSet;
  completedDate?: string;
  conversation?: ConversationReference;
  customerSurveyUrl?: string;
  flow?: AddressableEntityRef;
  id?: string;
  missingRequiredAnswer?: boolean;
  name?: string;
  queue?: QueueReference;
  selfUri?: string;
  status?: "Pending" | "Sent" | "InProgress" | "Finished" | "OptOut" | "Error" | "Expired";
  surveyErrorDetails?: SurveyErrorDetails;
  surveyForm?: SurveyForm;
  surveyType?: "Web" | "Voice" | "Message";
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

export interface DomainEntityListingSurveyForm {
  entities?: SurveyForm[];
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

export interface EvaluationAggregateDataContainer {
  data?: StatisticalResponse[];
  group?: Record<string, string>;
}

export interface EvaluationAggregateQueryResponse {
  results?: EvaluationAggregateDataContainer[];
}

export interface EvaluationAggregationQueryMe {
  alternateTimeDimension?: "conversationStart" | "evaluationCreatedDate" | "evaluationReleaseDate" | "eventTime";
  contextId?: string;
  groupBy?: string[];
  interval: string;
  metrics: string[];
  timeZone?: string;
}

export interface EvaluationCreateBody {
  agent?: EvaluationCreateUser;
  agentHasRead?: boolean;
  answers?: EvaluationScoringSet;
  assignee?: EvaluationCreateUser;
  calibration?: EvaluationCreateCalibration;
  conversation?: EvaluationCreateConversation;
  dateAssigneeChanged?: string;
  evaluationContextId?: string;
  evaluationForm?: EvaluationCreateEvalForm;
  evaluationSource?: EvaluationSource;
  evaluator?: EvaluationCreateUser;
  id?: string;
  neverRelease?: boolean;
  queue?: EvaluationCreateQueue;
  releaseDate?: string;
  rescore?: boolean;
  resourceType?: "EMAIL";
  selfUri?: string;
  status?: "PENDING" | "INPROGRESS" | "FINISHED" | "INREVIEW" | "RETRACTED";
}

export interface EvaluationCreateCalibration {
  id?: string;
  selfUri?: string;
}

export interface EvaluationCreateConversation {
  id?: string;
  selfUri?: string;
}

export interface EvaluationCreateEvalForm {
  id?: string;
  selfUri?: string;
}

export interface EvaluationCreateQueue {
  id?: string;
  selfUri?: string;
}

export interface EvaluationCreateUser {
  id: string;
  selfUri?: string;
}

export interface EvaluationEntityListing {
  entities?: Evaluation[];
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

export interface EvaluationFormAndScoringSet {
  answers?: EvaluationScoringSet;
  evaluationForm?: EvaluationForm;
}

export interface EvaluationFormDivisionView {
  contextId: string;
  dialect?: string;
  division?: WritableStarrableDivision;
  id?: string;
  modifiedDate?: string;
  name?: string;
  selfUri?: string;
}

export interface EvaluationFormDivisionViewListing {
  entities?: EvaluationFormDivisionView[];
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

export interface EvaluationFormResponse {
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
  questionGroups?: EvaluationQuestionGroup[];
  selfUri?: string;
  weightMode?: "SCALED" | "OFF";
}

export interface EvaluationFormResponseEntityListing {
  entities?: EvaluationFormResponse[];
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

export interface EvaluationFormSearchResponse {
  aiScoring?: AiScoringSettings;
  contextId?: string;
  dialect?: string;
  division?: WritableStarrableDivision;
  evaluationFormType?: "Traditional" | "Automated";
  evaluationSettings?: EvaluationSettings;
  id?: string;
  latestVersionFormName?: string;
  modifiedDate?: string;
  published?: boolean;
  publishedVersions?: DomainEntityListingEvaluationForm;
  questionGroups?: EvaluationQuestionGroup[];
  selfUri?: string;
  weightMode?: "SCALED" | "OFF";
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

export interface EvaluationResponse {
  agent?: User;
  agentHasRead?: boolean;
  aiScoring?: AiScoring;
  answers?: EvaluationScoringSet;
  assigned?: boolean;
  assignedDate?: string;
  assignee?: User;
  assigneeApplicable?: boolean;
  authorizedActions?: string[];
  calibration?: AddressableEntityRef;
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
  evaluationForm?: EvaluationFormResponse;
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

export interface EvaluationSearchAggregationBucket {
  average?: number;
  count?: number;
  documentCount?: number;
  from?: number;
  key?: string;
  keyAsString?: string;
  keyValue?: number;
  maximum?: number;
  minimum?: number;
  subAggregations?: Record<string, EvaluationSearchAggregationResponse>;
  sum?: number;
  to?: number;
  value?: number;
}

export interface EvaluationSearchAggregationDTO {
  calendarInterval?: string;
  field: string;
  format?: string;
  name: string;
  ranges?: QueryApiSearchAggregationRange[];
  size?: number;
  subAggregations?: EvaluationSearchSubAggregationDTO[];
  type: "TERM" | "STATS" | "SUM" | "COUNT" | "AVERAGE" | "RANGE" | "DATE_HISTOGRAM";
}

export interface EvaluationSearchAggregationResponse {
  average?: number;
  buckets?: EvaluationSearchAggregationBucket[];
  count?: number;
  documentCountErrorUpperBound?: number;
  maximum?: number;
  minimum?: number;
  sum?: number;
  sumOtherDocumentCount?: number;
  value?: number;
}

export interface EvaluationSearchCriteriaDTO {
  endValue?: string;
  field: string;
  operator?: "AND" | "NOT";
  startValue?: string;
  type: "EXACT" | "DATE_RANGE" | "GREATER_THAN" | "GREATER_THAN_EQUAL_TO" | "LESS_THAN" | "LESS_THAN_EQUAL_TO" | "RANGE" | "REQUIRED_FIELDS";
  value?: string;
  values?: string[];
}

export interface EvaluationSearchItemResponse {
  agent?: User;
  agentHasRead?: boolean;
  aiScoring?: AiScoring;
  answers?: EvaluationScoringSet;
  assigned?: boolean;
  assignedDate?: string;
  assignee?: User;
  assigneeApplicable?: boolean;
  authorizedActions?: string[];
  calibration?: AddressableEntityRef;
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
  evaluationForm?: EvaluationFormSearchResponse;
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

export interface EvaluationSearchRequestDTO {
  aggregations?: EvaluationSearchAggregationDTO[];
  pageNumber: number;
  pageSize?: number;
  query: EvaluationSearchCriteriaDTO[];
  sortBy?: "conversationDate" | "createdDate" | "submittedDate" | "releaseDate";
  sortOrder?: "ASC" | "DESC";
  systemSubmitted?: boolean;
}

export interface EvaluationSearchResponse {
  aggregations?: Record<string, EvaluationSearchAggregationResponse>;
  pageNumber?: number;
  pageSize?: number;
  results?: EvaluationSearchItemResponse[];
}

export interface EvaluationSearchSubAggregationDTO {
  calendarInterval?: string;
  field: string;
  format?: string;
  name: string;
  ranges?: QueryApiSearchAggregationRange[];
  size?: number;
  subAggregations?: EvaluationSearchSubAggregationDTO[];
  type: "TERM" | "STATS" | "SUM" | "COUNT" | "AVERAGE" | "RANGE" | "DATE_HISTOGRAM";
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

export interface EvaluatorActivity {
  evaluator?: User;
  id?: string;
  name?: string;
  numCalibrationsAssigned?: number;
  numCalibrationsCompleted?: number;
  numCalibrationsStarted?: number;
  numEvaluationsAssigned?: number;
  numEvaluationsCompleted?: number;
  numEvaluationsStarted?: number;
  numEvaluationsWithoutViewPermission?: number;
  selfUri?: string;
}

export interface EvaluatorActivityEntityListing {
  entities?: EvaluatorActivity[];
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

export interface ExpansionCriterium {
  threshold?: number;
  type?: "TIMEOUT_SECONDS";
}

export interface FlowDiagnosticInfo {
  lastActionId?: number;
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

export interface MessageInfo {
  localizableMessageCode?: string;
  message?: string;
  messageParams?: Record<string, string>;
  messageWithParams?: string;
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

export interface PresenceDefinition {
  id?: string;
  selfUri?: string;
  systemPresence?: string;
}

export interface PropertyChange {
  newValues?: string[];
  oldValues?: string[];
  property?: string;
}

export interface PublishForm {
  id: string;
  published: boolean;
}

export interface QMAuditQueryRequest {
  filters: QualityAuditQueryFilter[];
  interval: string;
  sort?: AuditQuerySort[];
}

export interface QualityAuditLogMessage {
  action?: string;
  client?: AddressableEntityRef;
  context?: Record<string, string>;
  entity?: DomainEntityRef;
  entityType?: "Recording" | "Evaluation" | "Calibration" | "Annotation" | "ScreenRecording" | "Survey" | "SnippetRecording" | "ScreenMonitoring";
  eventDate?: string;
  id?: string;
  level?: "User" | "System" | "GENESYS_INTERNAL";
  messageInfo?: MessageInfo;
  propertyChanges?: PropertyChange[];
  remoteIps?: string[];
  serviceName?: "RecordingService" | "RecordingPlaybackService" | "QualityService" | "HorusService";
  status?: "Success" | "Failure" | "Warning";
  user?: DomainEntityRef;
  userHomeOrgId?: string;
  userTrusteeOrgId?: string;
}

export interface QualityAuditQueryExecutionResultsResponse {
  cursor?: string;
  entities?: QualityAuditLogMessage[];
  id?: string;
  pageSize?: number;
}

export interface QualityAuditQueryExecutionStatusResponse {
  dateStart?: string;
  filters?: QualityAuditQueryFilter[];
  id?: string;
  interval?: string;
  sort?: AuditQuerySort[];
  state?: "Queued" | "Running" | "Succeeded" | "Failed" | "Cancelled";
}

export interface QualityAuditQueryFilter {
  property: "UserId" | "TrusteeOrganizationId" | "TrusteeOnlyAudits" | "ClientId" | "Action" | "EntityType" | "EntityId" | "ConversationId" | "ServiceName";
  value: string;
}

export interface QueryApiSearchAggregationRange {
  from?: number;
  to?: number;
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

export interface QueueReference {
  id?: string;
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

export interface ScorableSurvey {
  answers?: SurveyScoringSet;
  id?: string;
  name?: string;
  selfUri?: string;
  status?: "Pending" | "Sent" | "InProgress" | "Finished" | "OptOut" | "Error" | "Expired";
  surveyForm?: SurveyForm;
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

export interface StatisticalResponse {
  interval?: string;
  metrics?: AggregateMetricData[];
  views?: AggregateViewData[];
}

export interface StatisticalSummary {
  calculatedMetricValue?: number;
  count?: number;
  countNegative?: number;
  countPositive?: number;
  current?: number;
  denominator?: number;
  max?: number;
  min?: number;
  numerator?: number;
  p95?: number;
  p99?: number;
  ratio?: number;
  sum?: number;
  target?: number;
}

export interface Survey {
  agent?: DomainEntityRef;
  agentTeam?: Team;
  answers?: SurveyScoringSet;
  completedDate?: string;
  conversation?: ConversationReference;
  flow?: AddressableEntityRef;
  id?: string;
  missingRequiredAnswer?: boolean;
  name?: string;
  queue?: QueueReference;
  selfUri?: string;
  status?: "Pending" | "Sent" | "InProgress" | "Finished" | "OptOut" | "Error" | "Expired";
  surveyErrorDetails?: SurveyErrorDetails;
  surveyForm?: SurveyForm;
  surveyType?: "Web" | "Voice" | "Message";
}

export interface SurveyErrorDetails {
  flowDiagnosticInfo?: FlowDiagnosticInfo;
  surveyErrorReason?: string;
}

export interface SurveyForm {
  contextId: string;
  disabled?: boolean;
  division?: WritableStarrableDivision;
  footer?: string;
  header?: string;
  id?: string;
  language: string;
  modifiedDate?: string;
  name: string;
  published?: boolean;
  publishedVersions?: DomainEntityListingSurveyForm;
  questionGroups?: SurveyQuestionGroup[];
  redacted?: boolean;
  selfUri?: string;
}

export interface SurveyFormAndScoringSet {
  answers?: SurveyScoringSet;
  surveyForm?: SurveyForm;
}

export interface SurveyFormDivisionView {
  contextId: string;
  division?: WritableStarrableDivision;
  id?: string;
  language: string;
  modifiedDate?: string;
  name?: string;
  selfUri?: string;
}

export interface SurveyFormDivisionViewListing {
  entities?: SurveyFormDivisionView[];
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

export interface SurveyFormEntityListing {
  entities?: SurveyForm[];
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

export interface SurveyQuestion {
  answerOptions?: AnswerOption[];
  contextId?: string;
  explanationPrompt?: string;
  helpText?: string;
  id?: string;
  maxResponseCharacters?: number;
  naEnabled?: boolean;
  text?: string;
  type?: "multipleChoiceQuestion" | "multipleSelectQuestion" | "freeTextQuestion" | "npsQuestion" | "readOnlyTextBlockQuestion";
  visibilityCondition?: VisibilityCondition;
}

export interface SurveyQuestionGroup {
  contextId?: string;
  id?: string;
  naEnabled?: boolean;
  name?: string;
  questions?: SurveyQuestion[];
  type?: string;
  visibilityCondition?: VisibilityCondition;
}

export interface SurveyQuestionGroupScore {
  markedNA?: boolean;
  maxTotalScore?: number;
  questionGroupId?: string;
  questionScores?: SurveyQuestionScore[];
  systemMarkedNA?: boolean;
  totalScore?: number;
}

export interface SurveyQuestionScore {
  answerId?: string;
  assistedAnswerId?: string;
  freeTextAnswer?: string;
  markedNA?: boolean;
  npsScore?: number;
  npsTextAnswer?: string;
  questionId?: string;
  score?: number;
  systemMarkedNA?: boolean;
}

export interface SurveyScoringSet {
  npsScore?: number;
  questionGroupScores?: SurveyQuestionGroupScore[];
  totalScore?: number;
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

export interface VisibilityCondition {
  combiningOperation?: "AND" | "OR";
  predicates?: Record<string, unknown>[];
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

export interface deleteQualityCalibrationOptions {
  signal?: AbortSignal;
}
export declare function deleteQualityCalibration(
  client: GenesysPKCEClient,
  calibrationId: string,
  calibratorId: string,
  options?: deleteQualityCalibrationOptions
): Promise<Calibration>;

export interface deleteQualityConversationEvaluationOptions {
  expand?: string;
  signal?: AbortSignal;
}
export declare function deleteQualityConversationEvaluation(
  client: GenesysPKCEClient,
  conversationId: string,
  evaluationId: string,
  options?: deleteQualityConversationEvaluationOptions
): Promise<EvaluationResponse>;

export interface deleteQualityFormOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function deleteQualityForm(
  client: GenesysPKCEClient,
  formId: string,
  options?: deleteQualityFormOptions
): Promise<void>;

export interface deleteQualityFormsEvaluationOptions {
  signal?: AbortSignal;
}
export declare function deleteQualityFormsEvaluation(
  client: GenesysPKCEClient,
  formId: string,
  options?: deleteQualityFormsEvaluationOptions
): Promise<void>;

export interface deleteQualityFormsSurveyOptions {
  signal?: AbortSignal;
}
export declare function deleteQualityFormsSurvey(
  client: GenesysPKCEClient,
  formId: string,
  options?: deleteQualityFormsSurveyOptions
): Promise<void>;

export interface deleteQualityProgramAgentscoringruleOptions {
  signal?: AbortSignal;
}
export declare function deleteQualityProgramAgentscoringrule(
  client: GenesysPKCEClient,
  programId: string,
  ruleId: string,
  options?: deleteQualityProgramAgentscoringruleOptions
): Promise<void>;

export interface getQualityAgentsActivityOptions {
  pageSize?: number;
  pageNumber?: number;
  sortBy?: string;
  expand?: string[];
  nextPage?: string;
  previousPage?: string;
  startTime?: string;
  endTime?: string;
  agentUserId?: string[];
  evaluatorUserId?: string;
  name?: string;
  group?: string;
  agentTeamId?: string;
  formContextId?: string;
  userState?: string;
  signal?: AbortSignal;
}
export declare function getQualityAgentsActivity(
  client: GenesysPKCEClient,
  options?: getQualityAgentsActivityOptions
): Promise<AgentActivityEntityListing>;

export declare function getQualityAgentsActivityAllPages(
  client: GenesysPKCEClient,
  options?: getQualityAgentsActivityOptions
): Promise<AgentActivity[]>;

export interface getQualityCalibrationOptions {
  calibratorId?: string;
  conversationId?: string;
  signal?: AbortSignal;
}
export declare function getQualityCalibration(
  client: GenesysPKCEClient,
  calibrationId: string,
  options?: getQualityCalibrationOptions
): Promise<Calibration>;

export interface getQualityCalibrationsOptions {
  pageSize?: number;
  pageNumber?: number;
  sortBy?: string;
  expand?: string[];
  nextPage?: string;
  previousPage?: string;
  conversationId?: string;
  startTime?: string;
  endTime?: string;
  signal?: AbortSignal;
}
export declare function getQualityCalibrations(
  client: GenesysPKCEClient,
  calibratorId: string,
  options?: getQualityCalibrationsOptions
): Promise<CalibrationEntityListing>;

export declare function getQualityCalibrationsAllPages(
  client: GenesysPKCEClient,
  calibratorId: string,
  options?: getQualityCalibrationsOptions
): Promise<Calibration[]>;

export interface getQualityConversationEvaluationOptions {
  expand?: string;
  signal?: AbortSignal;
}
export declare function getQualityConversationEvaluation(
  client: GenesysPKCEClient,
  conversationId: string,
  evaluationId: string,
  options?: getQualityConversationEvaluationOptions
): Promise<EvaluationResponse>;

export interface getQualityConversationSurveysOptions {
  signal?: AbortSignal;
}
export declare function getQualityConversationSurveys(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getQualityConversationSurveysOptions
): Promise<Survey[]>;

export interface getQualityConversationsAuditsQueryTransactionIdOptions {
  signal?: AbortSignal;
}
export declare function getQualityConversationsAuditsQueryTransactionId(
  client: GenesysPKCEClient,
  transactionId: string,
  options?: getQualityConversationsAuditsQueryTransactionIdOptions
): Promise<QualityAuditQueryExecutionStatusResponse>;

export interface getQualityConversationsAuditsQueryTransactionIdResultsOptions {
  cursor?: string;
  pageSize?: number;
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getQualityConversationsAuditsQueryTransactionIdResults(
  client: GenesysPKCEClient,
  transactionId: string,
  options?: getQualityConversationsAuditsQueryTransactionIdResultsOptions
): Promise<QualityAuditQueryExecutionResultsResponse>;

export interface getQualityEvaluationsQueryOptions {
  pageSize?: number;
  pageNumber?: number;
  expand?: string[];
  previousPage?: string;
  conversationId?: string;
  agentUserId?: string;
  agentTeamId?: string;
  evaluatorUserId?: string;
  assigneeUserId?: string;
  queueId?: string;
  startTime?: string;
  endTime?: string;
  formContextId?: string;
  evaluationState?: string[];
  isReleased?: boolean;
  agentHasRead?: boolean;
  expandAnswerTotalScores?: boolean;
  maximum?: number;
  sortOrder?: string;
  includeDeletedUsers?: boolean;
  signal?: AbortSignal;
}
export declare function getQualityEvaluationsQuery(
  client: GenesysPKCEClient,
  options?: getQualityEvaluationsQueryOptions
): Promise<EvaluationEntityListing>;

export declare function getQualityEvaluationsQueryAllPages(
  client: GenesysPKCEClient,
  options?: getQualityEvaluationsQueryOptions
): Promise<Evaluation[]>;

export interface getQualityEvaluatorsActivityOptions {
  pageSize?: number;
  pageNumber?: number;
  sortBy?: string;
  expand?: string[];
  nextPage?: string;
  previousPage?: string;
  startTime?: string;
  endTime?: string;
  name?: string;
  permission?: string[];
  group?: string;
  agentTeamId?: string;
  signal?: AbortSignal;
}
export declare function getQualityEvaluatorsActivity(
  client: GenesysPKCEClient,
  options?: getQualityEvaluatorsActivityOptions
): Promise<EvaluatorActivityEntityListing>;

export declare function getQualityEvaluatorsActivityAllPages(
  client: GenesysPKCEClient,
  options?: getQualityEvaluatorsActivityOptions
): Promise<EvaluatorActivity[]>;

export interface getQualityFormOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getQualityForm(
  client: GenesysPKCEClient,
  formId: string,
  options?: getQualityFormOptions
): Promise<EvaluationFormResponse>;

export interface getQualityFormVersionsOptions {
  pageSize?: number;
  pageNumber?: number;
  sortOrder?: string;
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getQualityFormVersions(
  client: GenesysPKCEClient,
  formId: string,
  options?: getQualityFormVersionsOptions
): Promise<EvaluationFormResponseEntityListing>;

/** @deprecated */
export declare function getQualityFormVersionsAllPages(
  client: GenesysPKCEClient,
  formId: string,
  options?: getQualityFormVersionsOptions
): Promise<EvaluationFormResponse[]>;

export interface getQualityFormsOptions {
  pageSize?: number;
  pageNumber?: number;
  sortBy?: string;
  nextPage?: string;
  previousPage?: string;
  expand?: string;
  name?: string;
  sortOrder?: string;
  evaluationFormType?: string;
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getQualityForms(
  client: GenesysPKCEClient,
  options?: getQualityFormsOptions
): Promise<EvaluationFormResponseEntityListing>;

/** @deprecated */
export declare function getQualityFormsAllPages(
  client: GenesysPKCEClient,
  options?: getQualityFormsOptions
): Promise<EvaluationFormResponse[]>;

export interface getQualityFormsEvaluationOptions {
  signal?: AbortSignal;
}
export declare function getQualityFormsEvaluation(
  client: GenesysPKCEClient,
  formId: string,
  options?: getQualityFormsEvaluationOptions
): Promise<EvaluationFormResponse>;

export interface getQualityFormsEvaluationVersionsOptions {
  pageSize?: number;
  pageNumber?: number;
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getQualityFormsEvaluationVersions(
  client: GenesysPKCEClient,
  formId: string,
  options?: getQualityFormsEvaluationVersionsOptions
): Promise<EvaluationFormResponseEntityListing>;

export declare function getQualityFormsEvaluationVersionsAllPages(
  client: GenesysPKCEClient,
  formId: string,
  options?: getQualityFormsEvaluationVersionsOptions
): Promise<EvaluationFormResponse[]>;

export interface getQualityFormsEvaluationsOptions {
  pageSize?: number;
  pageNumber?: number;
  sortBy?: string;
  nextPage?: string;
  previousPage?: string;
  expand?: string;
  name?: string;
  sortOrder?: string;
  evaluationFormType?: string;
  signal?: AbortSignal;
}
export declare function getQualityFormsEvaluations(
  client: GenesysPKCEClient,
  options?: getQualityFormsEvaluationsOptions
): Promise<EvaluationFormResponseEntityListing>;

export declare function getQualityFormsEvaluationsAllPages(
  client: GenesysPKCEClient,
  options?: getQualityFormsEvaluationsOptions
): Promise<EvaluationFormResponse[]>;

export interface getQualityFormsEvaluationsBulkOptions {
  includeLatestVersionFormName?: boolean;
  signal?: AbortSignal;
}
export declare function getQualityFormsEvaluationsBulk(
  client: GenesysPKCEClient,
  id: string[],
  options?: getQualityFormsEvaluationsBulkOptions
): Promise<EvaluationFormResponseEntityListing>;

export interface getQualityFormsEvaluationsBulkContextsOptions {
  signal?: AbortSignal;
}
export declare function getQualityFormsEvaluationsBulkContexts(
  client: GenesysPKCEClient,
  contextId: string[],
  options?: getQualityFormsEvaluationsBulkContextsOptions
): Promise<EvaluationFormResponse[]>;

export interface getQualityFormsSurveyOptions {
  signal?: AbortSignal;
}
export declare function getQualityFormsSurvey(
  client: GenesysPKCEClient,
  formId: string,
  options?: getQualityFormsSurveyOptions
): Promise<SurveyForm>;

export interface getQualityFormsSurveyVersionsOptions {
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function getQualityFormsSurveyVersions(
  client: GenesysPKCEClient,
  formId: string,
  options?: getQualityFormsSurveyVersionsOptions
): Promise<SurveyFormEntityListing>;

export declare function getQualityFormsSurveyVersionsAllPages(
  client: GenesysPKCEClient,
  formId: string,
  options?: getQualityFormsSurveyVersionsOptions
): Promise<SurveyForm[]>;

export interface getQualityFormsSurveysOptions {
  pageSize?: number;
  pageNumber?: number;
  sortBy?: string;
  nextPage?: string;
  previousPage?: string;
  expand?: string;
  name?: string;
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getQualityFormsSurveys(
  client: GenesysPKCEClient,
  options?: getQualityFormsSurveysOptions
): Promise<SurveyFormEntityListing>;

export declare function getQualityFormsSurveysAllPages(
  client: GenesysPKCEClient,
  options?: getQualityFormsSurveysOptions
): Promise<SurveyForm[]>;

export interface getQualityFormsSurveysBulkOptions {
  signal?: AbortSignal;
}
export declare function getQualityFormsSurveysBulk(
  client: GenesysPKCEClient,
  id: string[],
  options?: getQualityFormsSurveysBulkOptions
): Promise<SurveyFormEntityListing>;

export interface getQualityFormsSurveysBulkContextsOptions {
  published?: boolean;
  signal?: AbortSignal;
}
export declare function getQualityFormsSurveysBulkContexts(
  client: GenesysPKCEClient,
  contextId: string[],
  options?: getQualityFormsSurveysBulkContextsOptions
): Promise<SurveyForm[]>;

export interface getQualityProgramAgentscoringruleOptions {
  signal?: AbortSignal;
}
export declare function getQualityProgramAgentscoringrule(
  client: GenesysPKCEClient,
  programId: string,
  ruleId: string,
  options?: getQualityProgramAgentscoringruleOptions
): Promise<AgentScoringRule>;

export interface getQualityProgramAgentscoringrulesOptions {
  signal?: AbortSignal;
}
export declare function getQualityProgramAgentscoringrules(
  client: GenesysPKCEClient,
  programId: string,
  options?: getQualityProgramAgentscoringrulesOptions
): Promise<AgentScoringRuleEntityListing>;

export interface getQualityPublishedformOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getQualityPublishedform(
  client: GenesysPKCEClient,
  formId: string,
  options?: getQualityPublishedformOptions
): Promise<EvaluationFormResponse>;

export interface getQualityPublishedformsOptions {
  pageSize?: number;
  pageNumber?: number;
  name?: string;
  onlyLatestPerContext?: boolean;
  evaluationFormType?: string;
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getQualityPublishedforms(
  client: GenesysPKCEClient,
  options?: getQualityPublishedformsOptions
): Promise<EvaluationFormResponseEntityListing>;

/** @deprecated */
export declare function getQualityPublishedformsAllPages(
  client: GenesysPKCEClient,
  options?: getQualityPublishedformsOptions
): Promise<EvaluationFormResponse[]>;

export interface getQualityPublishedformsEvaluationOptions {
  signal?: AbortSignal;
}
export declare function getQualityPublishedformsEvaluation(
  client: GenesysPKCEClient,
  formId: string,
  options?: getQualityPublishedformsEvaluationOptions
): Promise<EvaluationFormResponse>;

export interface getQualityPublishedformsEvaluationsOptions {
  pageSize?: number;
  pageNumber?: number;
  name?: string;
  onlyLatestPerContext?: boolean;
  evaluationFormType?: string;
  signal?: AbortSignal;
}
export declare function getQualityPublishedformsEvaluations(
  client: GenesysPKCEClient,
  options?: getQualityPublishedformsEvaluationsOptions
): Promise<EvaluationFormResponseEntityListing>;

export declare function getQualityPublishedformsEvaluationsAllPages(
  client: GenesysPKCEClient,
  options?: getQualityPublishedformsEvaluationsOptions
): Promise<EvaluationFormResponse[]>;

export interface getQualityPublishedformsEvaluationsDivisionviewOptions {
  signal?: AbortSignal;
}
export declare function getQualityPublishedformsEvaluationsDivisionview(
  client: GenesysPKCEClient,
  evaluationFormId: string,
  options?: getQualityPublishedformsEvaluationsDivisionviewOptions
): Promise<EvaluationFormDivisionView>;

export interface getQualityPublishedformsEvaluationsDivisionviewsOptions {
  pageSize?: number;
  pageNumber?: number;
  name?: string;
  evaluationFormType?: string;
  divisionId?: string;
  signal?: AbortSignal;
}
export declare function getQualityPublishedformsEvaluationsDivisionviews(
  client: GenesysPKCEClient,
  id: string[],
  options?: getQualityPublishedformsEvaluationsDivisionviewsOptions
): Promise<EvaluationFormDivisionViewListing>;

export declare function getQualityPublishedformsEvaluationsDivisionviewsAllPages(
  client: GenesysPKCEClient,
  id: string[],
  options?: getQualityPublishedformsEvaluationsDivisionviewsOptions
): Promise<EvaluationFormDivisionView[]>;

export interface getQualityPublishedformsSurveyOptions {
  signal?: AbortSignal;
}
export declare function getQualityPublishedformsSurvey(
  client: GenesysPKCEClient,
  formId: string,
  options?: getQualityPublishedformsSurveyOptions
): Promise<SurveyForm>;

export interface getQualityPublishedformsSurveysOptions {
  pageSize?: number;
  pageNumber?: number;
  name?: string;
  onlyLatestEnabledPerContext?: boolean;
  signal?: AbortSignal;
}
export declare function getQualityPublishedformsSurveys(
  client: GenesysPKCEClient,
  options?: getQualityPublishedformsSurveysOptions
): Promise<SurveyFormEntityListing>;

export declare function getQualityPublishedformsSurveysAllPages(
  client: GenesysPKCEClient,
  options?: getQualityPublishedformsSurveysOptions
): Promise<SurveyForm[]>;

export interface getQualityPublishedformsSurveysDivisionviewOptions {
  signal?: AbortSignal;
}
export declare function getQualityPublishedformsSurveysDivisionview(
  client: GenesysPKCEClient,
  surveyFormId: string,
  options?: getQualityPublishedformsSurveysDivisionviewOptions
): Promise<SurveyFormDivisionView>;

export interface getQualityPublishedformsSurveysDivisionviewsOptions {
  pageSize?: number;
  pageNumber?: number;
  name?: string;
  divisionId?: string;
  signal?: AbortSignal;
}
export declare function getQualityPublishedformsSurveysDivisionviews(
  client: GenesysPKCEClient,
  id: string[],
  options?: getQualityPublishedformsSurveysDivisionviewsOptions
): Promise<SurveyFormDivisionViewListing>;

export declare function getQualityPublishedformsSurveysDivisionviewsAllPages(
  client: GenesysPKCEClient,
  id: string[],
  options?: getQualityPublishedformsSurveysDivisionviewsOptions
): Promise<SurveyFormDivisionView[]>;

export interface getQualitySurveyOptions {
  signal?: AbortSignal;
}
export declare function getQualitySurvey(
  client: GenesysPKCEClient,
  surveyId: string,
  options?: getQualitySurveyOptions
): Promise<Survey>;

export interface getQualitySurveysScorableOptions {
  signal?: AbortSignal;
}
export declare function getQualitySurveysScorable(
  client: GenesysPKCEClient,
  customerSurveyUrl: string,
  options?: getQualitySurveysScorableOptions
): Promise<ScorableSurvey>;

export interface patchQualityFormsSurveyOptions {
  signal?: AbortSignal;
}
export declare function patchQualityFormsSurvey(
  client: GenesysPKCEClient,
  formId: string,
  body: SurveyForm,
  options?: patchQualityFormsSurveyOptions
): Promise<SurveyForm>;

export interface postQualityCalibrationsOptions {
  expand?: string;
  signal?: AbortSignal;
}
export declare function postQualityCalibrations(
  client: GenesysPKCEClient,
  body: CalibrationCreate,
  options?: postQualityCalibrationsOptions
): Promise<Calibration>;

export interface postQualityConversationEvaluationsOptions {
  idempotencyKey?: string;
  expand?: string;
  signal?: AbortSignal;
}
export declare function postQualityConversationEvaluations(
  client: GenesysPKCEClient,
  conversationId: string,
  body: EvaluationCreateBody,
  options?: postQualityConversationEvaluationsOptions
): Promise<Evaluation>;

export interface postQualityConversationsAuditsQueryOptions {
  signal?: AbortSignal;
}
export declare function postQualityConversationsAuditsQuery(
  client: GenesysPKCEClient,
  body: QMAuditQueryRequest,
  options?: postQualityConversationsAuditsQueryOptions
): Promise<QualityAuditQueryExecutionStatusResponse>;

export interface postQualityEvaluationsAggregatesQueryMeOptions {
  signal?: AbortSignal;
}
export declare function postQualityEvaluationsAggregatesQueryMe(
  client: GenesysPKCEClient,
  body: EvaluationAggregationQueryMe,
  options?: postQualityEvaluationsAggregatesQueryMeOptions
): Promise<EvaluationAggregateQueryResponse>;

export interface postQualityEvaluationsScoringOptions {
  signal?: AbortSignal;
}
export declare function postQualityEvaluationsScoring(
  client: GenesysPKCEClient,
  body: EvaluationFormAndScoringSet,
  options?: postQualityEvaluationsScoringOptions
): Promise<EvaluationScoringSet>;

export interface postQualityEvaluationsSearchOptions {
  signal?: AbortSignal;
}
export declare function postQualityEvaluationsSearch(
  client: GenesysPKCEClient,
  body: EvaluationSearchRequestDTO,
  options?: postQualityEvaluationsSearchOptions
): Promise<EvaluationSearchResponse>;

export interface postQualityFormsOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function postQualityForms(
  client: GenesysPKCEClient,
  body: EvaluationForm,
  options?: postQualityFormsOptions
): Promise<EvaluationFormResponse>;

export interface postQualityFormsEvaluationsOptions {
  signal?: AbortSignal;
}
export declare function postQualityFormsEvaluations(
  client: GenesysPKCEClient,
  body: EvaluationForm,
  options?: postQualityFormsEvaluationsOptions
): Promise<EvaluationFormResponse>;

export interface postQualityFormsSurveysOptions {
  signal?: AbortSignal;
}
export declare function postQualityFormsSurveys(
  client: GenesysPKCEClient,
  body: SurveyForm,
  options?: postQualityFormsSurveysOptions
): Promise<SurveyForm>;

export interface postQualityProgramAgentscoringrulesOptions {
  signal?: AbortSignal;
}
export declare function postQualityProgramAgentscoringrules(
  client: GenesysPKCEClient,
  programId: string,
  body: AgentScoringRule,
  options?: postQualityProgramAgentscoringrulesOptions
): Promise<AgentScoringRule>;

export interface postQualityPublishedformsOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function postQualityPublishedforms(
  client: GenesysPKCEClient,
  body: PublishForm,
  options?: postQualityPublishedformsOptions
): Promise<EvaluationFormResponse>;

export interface postQualityPublishedformsEvaluationsOptions {
  signal?: AbortSignal;
}
export declare function postQualityPublishedformsEvaluations(
  client: GenesysPKCEClient,
  body: PublishForm,
  options?: postQualityPublishedformsEvaluationsOptions
): Promise<EvaluationFormResponse>;

export interface postQualityPublishedformsSurveysOptions {
  signal?: AbortSignal;
}
export declare function postQualityPublishedformsSurveys(
  client: GenesysPKCEClient,
  body: PublishForm,
  options?: postQualityPublishedformsSurveysOptions
): Promise<SurveyForm>;

export interface postQualitySurveysOptions {
  signal?: AbortSignal;
}
export declare function postQualitySurveys(
  client: GenesysPKCEClient,
  body: CreateSurveyRequest,
  options?: postQualitySurveysOptions
): Promise<CreateSurveyResponse>;

export interface postQualitySurveysScoringOptions {
  signal?: AbortSignal;
}
export declare function postQualitySurveysScoring(
  client: GenesysPKCEClient,
  body: SurveyFormAndScoringSet,
  options?: postQualitySurveysScoringOptions
): Promise<SurveyScoringSet>;

export interface putQualityCalibrationOptions {
  signal?: AbortSignal;
}
export declare function putQualityCalibration(
  client: GenesysPKCEClient,
  calibrationId: string,
  body: Calibration,
  options?: putQualityCalibrationOptions
): Promise<Calibration>;

export interface putQualityConversationEvaluationOptions {
  expand?: string;
  signal?: AbortSignal;
}
export declare function putQualityConversationEvaluation(
  client: GenesysPKCEClient,
  conversationId: string,
  evaluationId: string,
  body: Evaluation,
  options?: putQualityConversationEvaluationOptions
): Promise<EvaluationResponse>;

export interface putQualityFormOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function putQualityForm(
  client: GenesysPKCEClient,
  formId: string,
  body: EvaluationForm,
  options?: putQualityFormOptions
): Promise<EvaluationFormResponse>;

export interface putQualityFormsEvaluationOptions {
  signal?: AbortSignal;
}
export declare function putQualityFormsEvaluation(
  client: GenesysPKCEClient,
  formId: string,
  body: EvaluationForm,
  options?: putQualityFormsEvaluationOptions
): Promise<EvaluationFormResponse>;

export interface putQualityFormsEvaluationAiscoringSettingsOptions {
  signal?: AbortSignal;
}
export declare function putQualityFormsEvaluationAiscoringSettings(
  client: GenesysPKCEClient,
  formId: string,
  body: AiScoringSettings,
  options?: putQualityFormsEvaluationAiscoringSettingsOptions
): Promise<AiScoringSettings>;

export interface putQualityFormsSurveyOptions {
  signal?: AbortSignal;
}
export declare function putQualityFormsSurvey(
  client: GenesysPKCEClient,
  formId: string,
  body: SurveyForm,
  options?: putQualityFormsSurveyOptions
): Promise<SurveyForm>;

export interface putQualityProgramAgentscoringruleOptions {
  signal?: AbortSignal;
}
export declare function putQualityProgramAgentscoringrule(
  client: GenesysPKCEClient,
  programId: string,
  ruleId: string,
  body: AgentScoringRule,
  options?: putQualityProgramAgentscoringruleOptions
): Promise<AgentScoringRule>;

export interface putQualitySurveysScorableOptions {
  signal?: AbortSignal;
}
export declare function putQualitySurveysScorable(
  client: GenesysPKCEClient,
  customerSurveyUrl: string,
  body: ScorableSurvey,
  options?: putQualitySurveysScorableOptions
): Promise<ScorableSurvey>;

