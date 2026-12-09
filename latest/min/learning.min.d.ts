import type { GenesysPKCEClient } from './client.min.js';

export interface AnswerOption {
  assistanceConditions?: AssistanceCondition[];
  builtInType?: "Selected" | "Unselected";
  contextId?: string;
  id?: string;
  text?: string;
  value?: number;
}

export interface AssessmentForm {
  contextId?: string;
  dateModified?: string;
  id?: string;
  passPercent: number;
  published?: boolean;
  questionGroups: AssessmentFormQuestionGroup[];
  selfUri?: string;
}

export interface AssessmentFormQuestion {
  answerOptions?: AnswerOption[];
  commentsRequired?: boolean;
  contextId?: string;
  helpText?: string;
  id?: string;
  isCritical?: boolean;
  isKill?: boolean;
  maxResponseCharacters?: number;
  naEnabled?: boolean;
  text: string;
  type?: "multipleChoiceQuestion" | "freeTextQuestion" | "npsQuestion" | "readOnlyTextBlockQuestion";
  visibilityCondition?: VisibilityCondition;
}

export interface AssessmentFormQuestionGroup {
  contextId?: string;
  defaultAnswersToHighest?: boolean;
  defaultAnswersToNA?: boolean;
  id?: string;
  manualWeight?: boolean;
  naEnabled?: boolean;
  name: string;
  questions: AssessmentFormQuestion[];
  selfUri?: string;
  type: string;
  visibilityCondition?: VisibilityCondition;
  weight?: number;
}

export interface AssessmentQuestionGroupScore {
  markedNA?: boolean;
  maxTotalCriticalScore?: number;
  maxTotalCriticalScoreUnweighted?: number;
  maxTotalNonCriticalScore?: number;
  maxTotalNonCriticalScoreUnweighted?: number;
  maxTotalScore?: number;
  maxTotalScoreUnweighted?: number;
  questionGroupId: string;
  questionScores?: AssessmentQuestionScore[];
  systemMarkedNA?: boolean;
  totalCriticalScore?: number;
  totalCriticalScoreUnweighted?: number;
  totalNonCriticalScore?: number;
  totalNonCriticalScoreUnweighted?: number;
  totalScore?: number;
  totalScoreUnweighted?: number;
}

export interface AssessmentQuestionScore {
  answerId?: string;
  comments?: string;
  failedKillQuestion?: boolean;
  freeTextAnswer?: string;
  markedNA?: boolean;
  questionId: string;
  score?: number;
  systemMarkedNA?: boolean;
}

export interface AssessmentScoringSet {
  agentComments?: string;
  comments?: string;
  failureReasons?: string[];
  isPassed?: boolean;
  questionGroupScores: AssessmentQuestionGroupScore[];
  totalCriticalScore?: number;
  totalNonCriticalScore?: number;
  totalScore?: number;
}

export interface AssignedLearningModule {
  archivalMode?: "Graceful" | "Immediate";
  assessmentForm?: AssessmentForm;
  autoAssign?: LearningModuleAutoAssignResponse;
  completionTimeInDays: number;
  coverArt?: LearningModuleCoverArtResponse;
  createdBy?: UserReference;
  currentAssignments?: LearningAssignment[];
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  enforceContentOrder?: boolean;
  excludedFromCatalog?: boolean;
  externalId?: string;
  id?: string;
  informSteps?: LearningModuleInformStep[];
  isArchived?: boolean;
  isPublished?: boolean;
  lengthInMinutes?: number;
  modifiedBy?: UserReference;
  name: string;
  reassignSummaryData?: LearningModuleReassignSummary;
  reviewAssessmentResults?: ReviewAssessmentResults;
  rule?: LearningModuleRule;
  selfUri?: string;
  source?: "UserCreated" | "GenesysBeyond";
  summaryData?: LearningModuleSummary;
  type?: "Informational" | "AssessedContent" | "Assessment" | "External" | "Native";
  version?: number;
}

export interface AssignedLearningModuleDomainEntityListing {
  entities?: AssignedLearningModule[];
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

export interface AssistanceCondition {
  operator?: "EXISTS" | "NOTEXISTS";
  topicIds?: string[];
}

export interface DisallowedEntityLearningAssignmentItem {
  entity?: LearningAssignmentItem;
  errorCode?: string;
}

export interface DisallowedEntityLearningAssignmentReference {
  entity?: LearningAssignmentReference;
  errorCode?: string;
}

export interface LearningAssessment {
  answers?: AssessmentScoringSet;
  assessmentFormId?: string;
  assessmentId?: string;
  contextId?: string;
  dateCreated?: string;
  dateModified?: string;
  dateSubmitted?: string;
  status?: "Pending" | "InProgress" | "Finished";
}

export interface LearningAssessmentScoringRequest {
  answers: AssessmentScoringSet;
  assessmentForm: AssessmentForm;
}

export interface LearningAssignment {
  assessment?: LearningAssessment;
  assessmentCompletionPercentage?: number;
  assessmentForm?: AssessmentForm;
  assessmentPercentageScore?: number;
  completionPercentage?: number;
  createdBy?: UserReference;
  dateCompleted?: string;
  dateCreated?: string;
  dateModified?: string;
  dateRecommendedForCompletion?: string;
  id?: string;
  isLatest?: boolean;
  isManual?: boolean;
  isOverdue?: boolean;
  isPassed?: boolean;
  isRule?: boolean;
  lengthInMinutes?: number;
  modifiedBy?: UserReference;
  module?: LearningModule;
  nextStep?: LearningAssignmentStep;
  percentageScore?: number;
  selfUri?: string;
  state?: "Assigned" | "InProgress" | "Completed" | "Deleted" | "NotCompleted" | "InvalidSchedule";
  steps?: LearningAssignmentStep[];
  user?: UserReference;
  version?: number;
}

export interface LearningAssignmentAggregateParam {
  filter: LearningAssignmentAggregateQueryRequestFilter;
  groupBy?: string[];
  interval: string;
  metrics?: string[];
}

export interface LearningAssignmentAggregateQueryRequestClause {
  predicates: LearningAssignmentAggregateQueryRequestPredicate[];
  type: "And" | "Or";
}

export interface LearningAssignmentAggregateQueryRequestFilter {
  clauses: LearningAssignmentAggregateQueryRequestClause[];
  type: "And" | "Or";
}

export interface LearningAssignmentAggregateQueryRequestPredicate {
  dimension: "attendeeId" | "type" | "moduleId" | "isPassed";
  value: string;
}

export interface LearningAssignmentAggregateQueryResponseData {
  interval?: string;
  metrics?: LearningAssignmentAggregateQueryResponseMetric[];
}

export interface LearningAssignmentAggregateQueryResponseGroupedData {
  data?: LearningAssignmentAggregateQueryResponseData[];
  group?: Record<string, string>;
}

export interface LearningAssignmentAggregateQueryResponseMetric {
  metric?: "nActivities" | "nPlannedActivities" | "nInProgressActivities" | "nCompleteActivities" | "nOverdueActivities" | "nInvalidScheduleActivities" | "nPassedActivities" | "nFailedActivities" | "oActivityScore" | "nNotCompletedActivities";
  stats?: LearningAssignmentAggregateQueryResponseStats;
}

export interface LearningAssignmentAggregateQueryResponseStats {
  count?: number;
  max?: number;
  min?: number;
  sum?: number;
}

export interface LearningAssignmentAggregateResponse {
  results?: LearningAssignmentAggregateQueryResponseGroupedData[];
}

export interface LearningAssignmentBulkAddResponse {
  disallowedEntities?: DisallowedEntityLearningAssignmentItem[];
  entities?: LearningAssignment[];
}

export interface LearningAssignmentBulkRemoveResponse {
  disallowedEntities?: DisallowedEntityLearningAssignmentReference[];
  entities?: LearningAssignmentEntity[];
}

export interface LearningAssignmentCreate {
  addToSchedule?: boolean;
  lengthInMinutes?: number;
  moduleId: string;
  recommendedCompletionDate?: string;
  userId: string;
}

export interface LearningAssignmentEntity {
  assignmentId?: string;
}

export interface LearningAssignmentExternalUpdate {
  isPassed?: boolean;
  percentageScore?: number;
  state?: "Assigned" | "InProgress" | "Completed" | "Deleted" | "NotCompleted" | "InvalidSchedule";
}

export interface LearningAssignmentItem {
  moduleId: string;
  userId: string;
}

export interface LearningAssignmentReference {
  id?: string;
  selfUri?: string;
}

export interface LearningAssignmentReschedule {
  addToSchedule?: boolean;
  dateRecommendedForCompletion: string;
  lengthInMinutes?: number;
}

export interface LearningAssignmentStep {
  completionPercentage?: number;
  completionStatus?: "Completed" | "Incomplete" | "NotAttempted" | "Unknown";
  id?: string;
  moduleStep?: LearningModuleInformStep;
  percentageScore?: number;
  selfUri?: string;
  shareableContentObject?: LearningShareableContentObject;
  signedCookie?: LearningAssignmentStepSignedCookie;
  structure?: LearningAssignmentStepScoStructure[];
  successStatus?: "Passed" | "Failed" | "Unknown";
}

export interface LearningAssignmentStepScoStructure {
  children?: LearningAssignmentStepScoStructure[];
  completionStatus?: "Completed" | "Incomplete" | "NotAttempted" | "Unknown";
  id?: string;
  name?: string;
  successStatus?: "Passed" | "Failed" | "Unknown";
}

export interface LearningAssignmentStepSignedCookie {
  cookieValues?: Record<string, string>;
  url?: string;
}

export interface LearningAssignmentUpdate {
  assessment?: LearningAssessment;
  state?: "Assigned" | "InProgress" | "Completed" | "Deleted" | "NotCompleted" | "InvalidSchedule";
}

export interface LearningAssignmentUser {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface LearningAssignmentUserListing {
  entities?: LearningAssignmentUser[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  selfUri?: string;
  total?: number;
  unfilteredTotal?: number;
}

export interface LearningAssignmentUserQuery {
  rule: LearningModuleRule;
  searchTerm?: string;
}

export interface LearningAssignmentsDomainEntity {
  entities?: LearningAssignment[];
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

export interface LearningCoverArtThumbnail {
  resolution?: string;
  url?: string;
}

export interface LearningModule {
  archivalMode?: "Graceful" | "Immediate";
  assessmentForm?: AssessmentForm;
  autoAssign?: LearningModuleAutoAssignResponse;
  completionTimeInDays: number;
  coverArt?: LearningModuleCoverArtResponse;
  createdBy?: UserReference;
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  enforceContentOrder?: boolean;
  excludedFromCatalog?: boolean;
  externalId?: string;
  id?: string;
  informSteps?: LearningModuleInformStep[];
  isArchived?: boolean;
  isPublished?: boolean;
  lengthInMinutes?: number;
  modifiedBy?: UserReference;
  name: string;
  reassignSummaryData?: LearningModuleReassignSummary;
  reviewAssessmentResults?: ReviewAssessmentResults;
  rule?: LearningModuleRule;
  selfUri?: string;
  source?: "UserCreated" | "GenesysBeyond";
  summaryData?: LearningModuleSummary;
  type?: "Informational" | "AssessedContent" | "Assessment" | "External" | "Native";
  version?: number;
}

export interface LearningModuleAutoAssignRequest {
  enabled: boolean;
  ruleId: string;
}

export interface LearningModuleAutoAssignResponse {
  enabled: boolean;
  rule: UsersRulesRuleReference;
}

export interface LearningModuleCoverArtRequest {
  id: string;
}

export interface LearningModuleCoverArtResponse {
  id?: string;
  selfUri?: string;
  thumbnails?: LearningCoverArtThumbnail[];
  url?: string;
}

export interface LearningModuleInformStep {
  contentType?: string;
  description?: string;
  displayName?: string;
  name?: string;
  order: number;
  sharingUri?: string;
  type: "Url" | "Content" | "GenesysBuiltInCourse" | "RichText" | "Scorm";
  value: string;
}

export interface LearningModuleInformStepRequest {
  contentType?: string;
  description?: string;
  displayName?: string;
  name?: string;
  order: number;
  sharingUri?: string;
  type: "Url" | "Content" | "GenesysBuiltInCourse" | "RichText" | "Scorm";
  value: string;
}

export interface LearningModuleJobRequest {
  action: "Reassign" | "GracefulArchive" | "ImmediateArchive" | "Unarchive" | "Assign";
}

export interface LearningModuleJobResponse {
  id?: string;
  selfUri?: string;
  status?: "Accepted" | "Running" | "Completed" | "Failed";
}

export interface LearningModuleList {
  entities?: LearningModule[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  selfUri?: string;
  total?: number;
  totalLegacyRules?: number;
}

export interface LearningModulePreviewGetResponse {
  assessmentForm?: AssessmentForm;
  assignment?: LearningModulePreviewGetResponseAssignment;
  coverArt?: LearningModuleCoverArtResponse;
  description?: string;
  enforceContentOrder?: boolean;
  id?: string;
  name: string;
  reviewAssessmentResults?: ReviewAssessmentResults;
  selfUri?: string;
}

export interface LearningModulePreviewGetResponseAssignment {
  assessmentCompletionPercentage?: number;
  assessmentPercentageScore?: number;
  completionPercentage?: number;
  isPassed?: boolean;
  percentageScore?: number;
  state?: "Assigned" | "InProgress" | "Completed" | "Deleted" | "NotCompleted" | "InvalidSchedule";
  steps?: LearningModulePreviewGetResponseStep[];
}

export interface LearningModulePreviewGetResponseStep {
  completionPercentage?: number;
  completionStatus?: "Completed" | "Incomplete" | "NotAttempted" | "Unknown";
  id?: string;
  moduleStep?: LearningModuleInformStep;
  percentageScore?: number;
  signedCookie?: LearningAssignmentStepSignedCookie;
  structure?: LearningModulePreviewGetScoStructure[];
  successStatus?: "Passed" | "Failed" | "Unknown";
}

export interface LearningModulePreviewGetScoStructure {
  children?: LearningModulePreviewGetScoStructure[];
  completionStatus?: "Completed" | "Incomplete" | "NotAttempted" | "Unknown";
  id?: string;
  name?: string;
  percentageScore?: number;
  shareableContentObject?: LearningShareableContentObject;
  successStatus?: "Passed" | "Failed" | "Unknown";
}

export interface LearningModulePreviewUpdateRequest {
  assessment?: LearningAssessment;
  assessmentForm?: AssessmentForm;
  currentStep?: LearningModulePreviewUpdateRequestCurrentStep;
  state?: "Assigned" | "InProgress" | "Completed" | "Deleted" | "NotCompleted" | "InvalidSchedule";
  steps?: LearningModulePreviewUpdateStep[];
}

export interface LearningModulePreviewUpdateRequestCurrentStep {
  completionPercentage?: number;
  id?: string;
  shareableContentObject?: LearningShareableContentObject;
}

export interface LearningModulePreviewUpdateResponse {
  assignment?: LearningModulePreviewUpdateResponseAssignment;
  id?: string;
}

export interface LearningModulePreviewUpdateResponseAssignment {
  assessmentCompletionPercentage?: number;
  assessmentPercentageScore?: number;
  completionPercentage?: number;
  currentStep?: LearningModulePreviewUpdateResponseCurrentStep;
  isPassed?: boolean;
  percentageScore?: number;
  state?: "Assigned" | "InProgress" | "Completed" | "Deleted" | "NotCompleted" | "InvalidSchedule";
  steps?: LearningModulePreviewUpdateStep[];
}

export interface LearningModulePreviewUpdateResponseCurrentStep {
  shareableContentObject?: LearningShareableContentObject;
}

export interface LearningModulePreviewUpdateScoStructure {
  children?: LearningModulePreviewUpdateScoStructure[];
  completionStatus?: "Completed" | "Incomplete" | "NotAttempted" | "Unknown";
  id?: string;
  name?: string;
  percentageScore?: number;
  successStatus?: "Passed" | "Failed" | "Unknown";
}

export interface LearningModulePreviewUpdateStep {
  completionPercentage?: number;
  completionStatus?: "Completed" | "Incomplete" | "NotAttempted" | "Unknown";
  id?: string;
  percentageScore?: number;
  structure?: LearningModulePreviewUpdateScoStructure[];
  successStatus?: "Passed" | "Failed" | "Unknown";
}

export interface LearningModulePublishRequest {
  termsAndConditionsAccepted?: boolean;
}

export interface LearningModulePublishResponse {
  id?: string;
  selfUri?: string;
  version?: number;
}

export interface LearningModuleReassignSummary {
  assignedCount?: number;
  completedCount?: number;
  inProgressCount?: number;
  notCompletedCount?: number;
  totalReassigned?: number;
}

export interface LearningModuleRequest {
  assessmentForm?: AssessmentForm;
  autoAssign?: LearningModuleAutoAssignRequest;
  completionTimeInDays: number;
  coverArt?: LearningModuleCoverArtRequest;
  description?: string;
  enforceContentOrder?: boolean;
  excludedFromCatalog?: boolean;
  externalId?: string;
  informSteps?: LearningModuleInformStepRequest[];
  lengthInMinutes?: number;
  name: string;
  reviewAssessmentResults?: ReviewAssessmentResults;
  type?: "Informational" | "AssessedContent" | "Assessment" | "External" | "Native";
}

export interface LearningModuleRule {
  id?: string;
  isActive: boolean;
  parts: LearningModuleRuleParts[];
  selfUri?: string;
}

export interface LearningModuleRuleParts {
  operation: "Include" | "Exclude";
  order: number;
  selector: "AcdSkills" | "AgentName" | "Division" | "Group" | "Location" | "Queue" | "Role" | "Team" | "User";
  value: string[];
}

export interface LearningModuleSummary {
  assignedCount?: number;
  completedCount?: number;
  completedSum?: number;
  passedCount?: number;
}

export interface LearningScheduleSlotsJobRequest {
  activityCodeId: string;
  intervals: string[];
  lengthInMinutes: number;
  slotsType: "BestTime";
  userIds: string[];
}

export interface LearningScheduleSlotsJobResponse {
  activityCodeId?: string;
  businessUnitId?: string;
  id?: string;
  lengthInMinutes?: number;
  results?: LearningScheduleSlotsJobResult[];
  selfUri?: string;
  slotsType?: "BestTime";
  userIds?: string[];
}

export interface LearningScheduleSlotsJobResult {
  interval?: string;
  slot?: LearningScheduleSlotsJobSlot;
  status?: "InProgress" | "Complete" | "Error";
}

export interface LearningScheduleSlotsJobSchedule {
  id?: string;
  selfUri?: string;
  weekCount?: number;
  weekDate?: string;
}

export interface LearningScheduleSlotsJobSlot {
  dateStart?: string;
  schedule?: LearningScheduleSlotsJobSchedule;
}

export interface LearningScheduleSlotsQueryRequest {
  interruptibleAssignmentId?: string;
  interval: string;
  lengthInMinutes: number;
  userIds: string[];
}

export interface LearningScheduleSlotsQueryResponse {
  suggestedSlots?: LearningSlot[];
  wfmScheduleActivities?: LearningSlotWfmScheduleActivity[];
}

export interface LearningScormResponse {
  errorCode?: string;
  errorMessage?: string;
  id?: string;
  percentageUnpacked?: number;
  selfUri?: string;
  status?: "UploadPending" | "Unpacking" | "Error" | "Ready";
}

export interface LearningScormUploadRequest {
  contentMd5: string;
}

export interface LearningScormUploadResponse {
  headers?: Record<string, string>;
  id?: string;
  selfUri?: string;
  status?: "UploadPending" | "Unpacking" | "Error" | "Ready";
  uploadUrl?: string;
}

export interface LearningShareableContentObject {
  credit?: "Credit" | "NoCredit";
  entry?: "AbInitio" | "Resume" | "Empty";
  exit?: "Timeout" | "Suspend" | "Logout" | "Empty";
  href?: string;
  id: string;
  launchData?: string;
  lessonStatus?: "Passed" | "Completed" | "Failed" | "Incomplete" | "Browsed" | "NotAttempted";
  location?: string;
  mode?: "Browse" | "Normal" | "Review";
  parameters?: string;
  scoreMax?: number;
  scoreMin?: number;
  scoreRaw?: number;
  sessionTime?: string;
  suspendData?: string;
  totalTime?: string;
}

export interface LearningSlot {
  dateStart?: string;
  differenceRating?: "Poor" | "Neutral" | "Good";
  lengthInMinutes?: number;
  staffingDifference?: number;
}

export interface LearningSlotFullDayTimeOffMarker {
  activityCodeId?: string;
  businessUnitDate?: string;
  description?: string;
  lengthMinutes?: number;
  paid?: boolean;
  timeOffRequestId?: string;
}

export interface LearningSlotScheduleActivity {
  activityCodeId?: string;
  dateStart?: string;
  description?: string;
  externalActivityId?: string;
  externalActivityType?: "ActivityPlan" | "Coaching" | "Learning" | "Opportunity";
  lengthMinutes?: number;
  paid?: boolean;
  timeOffRequestId?: string;
}

export interface LearningSlotWfmScheduleActivity {
  activities?: LearningSlotScheduleActivity[];
  fullDayTimeOffMarkers?: LearningSlotFullDayTimeOffMarker[];
  user?: UserReference;
}

export interface ReviewAssessmentResults {
  byAssignees?: boolean;
  byViewers?: boolean;
}

export interface UserReference {
  id?: string;
  selfUri?: string;
}

export interface UsersRulesRuleReference {
  id?: string;
  selfUri?: string;
}

export interface VisibilityCondition {
  combiningOperation?: "AND" | "OR";
  predicates?: Record<string, unknown>[];
}

export interface deleteLearningAssignmentOptions {
  signal?: AbortSignal;
}
export declare function deleteLearningAssignment(
  client: GenesysPKCEClient,
  assignmentId: string,
  options?: deleteLearningAssignmentOptions
): Promise<void>;

export interface deleteLearningModuleOptions {
  signal?: AbortSignal;
}
export declare function deleteLearningModule(
  client: GenesysPKCEClient,
  moduleId: string,
  options?: deleteLearningModuleOptions
): Promise<void>;

export interface getLearningAssignmentOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getLearningAssignment(
  client: GenesysPKCEClient,
  assignmentId: string,
  options?: getLearningAssignmentOptions
): Promise<LearningAssignment>;

export interface getLearningAssignmentStepOptions {
  shareableContentObjectId?: string;
  defaultShareableContentObject?: string;
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getLearningAssignmentStep(
  client: GenesysPKCEClient,
  assignmentId: string,
  stepId: string,
  options?: getLearningAssignmentStepOptions
): Promise<LearningAssignmentStep>;

export interface getLearningAssignmentsOptions {
  moduleId?: string;
  interval?: string;
  completionInterval?: string;
  overdue?: string;
  pageSize?: number;
  pageNumber?: number;
  pass?: string;
  minPercentageScore?: number;
  maxPercentageScore?: number;
  sortOrder?: string;
  sortBy?: string;
  userId?: string[];
  types?: string[];
  states?: string[];
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getLearningAssignments(
  client: GenesysPKCEClient,
  options?: getLearningAssignmentsOptions
): Promise<LearningAssignmentsDomainEntity>;

export declare function getLearningAssignmentsAllPages(
  client: GenesysPKCEClient,
  options?: getLearningAssignmentsOptions
): Promise<LearningAssignment[]>;

export interface getLearningAssignmentsMeOptions {
  moduleId?: string;
  interval?: string;
  completionInterval?: string;
  overdue?: string;
  pageSize?: number;
  pageNumber?: number;
  pass?: string;
  minPercentageScore?: number;
  maxPercentageScore?: number;
  sortOrder?: string;
  sortBy?: string;
  types?: string[];
  states?: string[];
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getLearningAssignmentsMe(
  client: GenesysPKCEClient,
  options?: getLearningAssignmentsMeOptions
): Promise<LearningAssignmentsDomainEntity>;

export declare function getLearningAssignmentsMeAllPages(
  client: GenesysPKCEClient,
  options?: getLearningAssignmentsMeOptions
): Promise<LearningAssignment[]>;

export interface getLearningModuleOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getLearningModule(
  client: GenesysPKCEClient,
  moduleId: string,
  options?: getLearningModuleOptions
): Promise<LearningModule>;

export interface getLearningModuleJobOptions {
  signal?: AbortSignal;
}
export declare function getLearningModuleJob(
  client: GenesysPKCEClient,
  moduleId: string,
  jobId: string,
  options?: getLearningModuleJobOptions
): Promise<LearningModuleJobResponse>;

export interface getLearningModulePreviewOptions {
  signal?: AbortSignal;
}
export declare function getLearningModulePreview(
  client: GenesysPKCEClient,
  moduleId: string,
  options?: getLearningModulePreviewOptions
): Promise<LearningModulePreviewGetResponse>;

export interface getLearningModuleRuleOptions {
  signal?: AbortSignal;
}
export declare function getLearningModuleRule(
  client: GenesysPKCEClient,
  moduleId: string,
  options?: getLearningModuleRuleOptions
): Promise<LearningModuleRule>;

export interface getLearningModuleVersionOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getLearningModuleVersion(
  client: GenesysPKCEClient,
  moduleId: string,
  versionId: string,
  options?: getLearningModuleVersionOptions
): Promise<LearningModule>;

export interface getLearningModulesOptions {
  types?: string[];
  pageSize?: number;
  pageNumber?: number;
  sortOrder?: string;
  sortBy?: string;
  searchTerm?: string;
  expand?: string[];
  statuses?: string[];
  externalIds?: string[];
  signal?: AbortSignal;
}
export declare function getLearningModules(
  client: GenesysPKCEClient,
  options?: getLearningModulesOptions
): Promise<LearningModuleList>;

export declare function getLearningModulesAllPages(
  client: GenesysPKCEClient,
  options?: getLearningModulesOptions
): Promise<LearningModule[]>;

export interface getLearningModulesAssignmentsOptions {
  pageSize?: number;
  pageNumber?: number;
  searchTerm?: string;
  overdue?: string;
  assignmentStates?: string[];
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getLearningModulesAssignments(
  client: GenesysPKCEClient,
  userIds: string[],
  options?: getLearningModulesAssignmentsOptions
): Promise<AssignedLearningModuleDomainEntityListing>;

export declare function getLearningModulesAssignmentsAllPages(
  client: GenesysPKCEClient,
  userIds: string[],
  options?: getLearningModulesAssignmentsOptions
): Promise<AssignedLearningModule[]>;

export interface getLearningModulesCoverartCoverArtIdOptions {
  signal?: AbortSignal;
}
export declare function getLearningModulesCoverartCoverArtId(
  client: GenesysPKCEClient,
  coverArtId: string,
  options?: getLearningModulesCoverartCoverArtIdOptions
): Promise<LearningModuleCoverArtResponse>;

export interface getLearningScheduleslotsJobOptions {
  signal?: AbortSignal;
}
export declare function getLearningScheduleslotsJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getLearningScheduleslotsJobOptions
): Promise<LearningScheduleSlotsJobResponse>;

export interface getLearningScormScormIdOptions {
  signal?: AbortSignal;
}
export declare function getLearningScormScormId(
  client: GenesysPKCEClient,
  scormId: string,
  options?: getLearningScormScormIdOptions
): Promise<LearningScormResponse>;

export interface patchLearningAssignmentOptions {
  signal?: AbortSignal;
}
export declare function patchLearningAssignment(
  client: GenesysPKCEClient,
  assignmentId: string,
  body: LearningAssignmentUpdate,
  options?: patchLearningAssignmentOptions
): Promise<LearningAssignment>;

export interface patchLearningAssignmentRescheduleOptions {
  signal?: AbortSignal;
}
export declare function patchLearningAssignmentReschedule(
  client: GenesysPKCEClient,
  assignmentId: string,
  body: LearningAssignmentReschedule,
  options?: patchLearningAssignmentRescheduleOptions
): Promise<LearningAssignment>;

export interface patchLearningAssignmentStepOptions {
  signal?: AbortSignal;
}
export declare function patchLearningAssignmentStep(
  client: GenesysPKCEClient,
  assignmentId: string,
  stepId: string,
  body: LearningAssignmentStep,
  options?: patchLearningAssignmentStepOptions
): Promise<LearningAssignmentStep>;

export interface patchLearningModuleUserAssignmentsOptions {
  signal?: AbortSignal;
}
export declare function patchLearningModuleUserAssignments(
  client: GenesysPKCEClient,
  moduleId: string,
  userId: string,
  body: LearningAssignmentExternalUpdate,
  options?: patchLearningModuleUserAssignmentsOptions
): Promise<LearningAssignment>;

export interface postLearningAssessmentsScoringOptions {
  signal?: AbortSignal;
}
export declare function postLearningAssessmentsScoring(
  client: GenesysPKCEClient,
  body: LearningAssessmentScoringRequest,
  options?: postLearningAssessmentsScoringOptions
): Promise<AssessmentScoringSet>;

export interface postLearningAssignmentReassignOptions {
  signal?: AbortSignal;
}
export declare function postLearningAssignmentReassign(
  client: GenesysPKCEClient,
  assignmentId: string,
  options?: postLearningAssignmentReassignOptions
): Promise<LearningAssignment>;

export interface postLearningAssignmentResetOptions {
  signal?: AbortSignal;
}
export declare function postLearningAssignmentReset(
  client: GenesysPKCEClient,
  assignmentId: string,
  options?: postLearningAssignmentResetOptions
): Promise<LearningAssignment>;

export interface postLearningAssignmentsOptions {
  signal?: AbortSignal;
}
export declare function postLearningAssignments(
  client: GenesysPKCEClient,
  body: LearningAssignmentCreate,
  options?: postLearningAssignmentsOptions
): Promise<LearningAssignment>;

export interface postLearningAssignmentsAggregatesQueryOptions {
  signal?: AbortSignal;
}
export declare function postLearningAssignmentsAggregatesQuery(
  client: GenesysPKCEClient,
  body: LearningAssignmentAggregateParam,
  options?: postLearningAssignmentsAggregatesQueryOptions
): Promise<LearningAssignmentAggregateResponse>;

export interface postLearningAssignmentsBulkaddOptions {
  signal?: AbortSignal;
}
export declare function postLearningAssignmentsBulkadd(
  client: GenesysPKCEClient,
  body: LearningAssignmentItem[],
  options?: postLearningAssignmentsBulkaddOptions
): Promise<LearningAssignmentBulkAddResponse>;

export interface postLearningAssignmentsBulkremoveOptions {
  signal?: AbortSignal;
}
export declare function postLearningAssignmentsBulkremove(
  client: GenesysPKCEClient,
  body: string[],
  options?: postLearningAssignmentsBulkremoveOptions
): Promise<LearningAssignmentBulkRemoveResponse>;

export interface postLearningModuleJobsOptions {
  signal?: AbortSignal;
}
export declare function postLearningModuleJobs(
  client: GenesysPKCEClient,
  moduleId: string,
  body: LearningModuleJobRequest,
  options?: postLearningModuleJobsOptions
): Promise<LearningModuleJobResponse>;

export interface postLearningModulePublishOptions {
  signal?: AbortSignal;
}
export declare function postLearningModulePublish(
  client: GenesysPKCEClient,
  moduleId: string,
  body: LearningModulePublishRequest,
  options?: postLearningModulePublishOptions
): Promise<LearningModulePublishResponse>;

export interface postLearningModulesOptions {
  signal?: AbortSignal;
}
export declare function postLearningModules(
  client: GenesysPKCEClient,
  body: LearningModuleRequest,
  options?: postLearningModulesOptions
): Promise<LearningModule>;

export interface postLearningRulesQueryOptions {
  signal?: AbortSignal;
}
export declare function postLearningRulesQuery(
  client: GenesysPKCEClient,
  pageSize: number,
  pageNumber: number,
  body: LearningAssignmentUserQuery,
  options?: postLearningRulesQueryOptions
): Promise<LearningAssignmentUserListing>;

export interface postLearningScheduleslotsJobsOptions {
  signal?: AbortSignal;
}
export declare function postLearningScheduleslotsJobs(
  client: GenesysPKCEClient,
  body: LearningScheduleSlotsJobRequest,
  options?: postLearningScheduleslotsJobsOptions
): Promise<LearningScheduleSlotsJobResponse>;

export interface postLearningScheduleslotsQueryOptions {
  signal?: AbortSignal;
}
export declare function postLearningScheduleslotsQuery(
  client: GenesysPKCEClient,
  body: LearningScheduleSlotsQueryRequest,
  options?: postLearningScheduleslotsQueryOptions
): Promise<LearningScheduleSlotsQueryResponse>;

export interface postLearningScormOptions {
  signal?: AbortSignal;
}
export declare function postLearningScorm(
  client: GenesysPKCEClient,
  body: LearningScormUploadRequest,
  options?: postLearningScormOptions
): Promise<LearningScormUploadResponse>;

export interface putLearningModuleOptions {
  signal?: AbortSignal;
}
export declare function putLearningModule(
  client: GenesysPKCEClient,
  moduleId: string,
  body: LearningModuleRequest,
  options?: putLearningModuleOptions
): Promise<LearningModule>;

export interface putLearningModulePreviewOptions {
  signal?: AbortSignal;
}
export declare function putLearningModulePreview(
  client: GenesysPKCEClient,
  moduleId: string,
  body: LearningModulePreviewUpdateRequest,
  options?: putLearningModulePreviewOptions
): Promise<LearningModulePreviewUpdateResponse>;

export interface putLearningModuleRuleOptions {
  assign?: boolean;
  signal?: AbortSignal;
}
export declare function putLearningModuleRule(
  client: GenesysPKCEClient,
  moduleId: string,
  body: LearningModuleRule,
  options?: putLearningModuleRuleOptions
): Promise<LearningModuleRule>;

