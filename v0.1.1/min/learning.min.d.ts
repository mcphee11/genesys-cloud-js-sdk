import type { GenesysPKCEClient } from './client.min.js';

export interface AnswerOption {
  /**
   * List of assistance conditions which are combined together with a logical AND operator. Eg ( assistanceCondtion1 && assistanceCondition2 ) wherein assistanceCondition could be ( EXISTS topic1 || topic2 || ... ) or (NOTEXISTS topic3 || topic4 || ...).
   */
  assistanceConditions?: AssistanceCondition[];
  /**
   * The built-in type of this answer option. Only used for built-in answer options such as selection states for Multiple Select answer options. Possible values include: Selected, Unselected
   * Allowed values: Selected, Unselected
   */
  builtInType?: "Selected" | "Unselected";
  /**
   * An identifier for this answer that stays the same across versions of the form.
   * @readonly
   */
  contextId?: string;
  id?: string;
  text?: string;
  value?: number;
}

export interface AssessmentForm {
  /**
   * The unique Id for all versions of this assessment form
   * @readonly
   */
  contextId?: string;
  /**
   * Last modified date of the assessment form. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The pass percent for the assessment form
   */
  passPercent: number;
  /**
   * If true, assessment form is published
   * @readonly
   */
  published?: boolean;
  /**
   * A list of question groups
   */
  questionGroups: AssessmentFormQuestionGroup[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface AssessmentFormQuestion {
  /**
   * Options from which to choose an answer for this question. Only used by Multiple Choice type questions.
   */
  answerOptions?: AnswerOption[];
  commentsRequired?: boolean;
  /**
   * An identifier for this question that stays the same across versions of the form.
   * @readonly
   */
  contextId?: string;
  helpText?: string;
  id?: string;
  /**
   * Does this question contribute to the critical score. Only used by Multiple Choice type questions.
   */
  isCritical?: boolean;
  /**
   * Does an incorrect answer to this question mark the form as having a failed kill question. Only used by Multiple Choice type questions.
   */
  isKill?: boolean;
  /**
   * How many characters are allowed in the text response to this question. Used by Free Text question types.
   */
  maxResponseCharacters?: number;
  naEnabled?: boolean;
  /**
   * The question text
   */
  text: string;
  /**
   * Allowed values: multipleChoiceQuestion, freeTextQuestion, npsQuestion, readOnlyTextBlockQuestion
   */
  type?: "multipleChoiceQuestion" | "freeTextQuestion" | "npsQuestion" | "readOnlyTextBlockQuestion";
  visibilityCondition?: VisibilityCondition;
}

export interface AssessmentFormQuestionGroup {
  /**
   * An identifier for this question group that stays the same across versions of the form.
   * @readonly
   */
  contextId?: string;
  defaultAnswersToHighest?: boolean;
  defaultAnswersToNA?: boolean;
  /**
   * The ID of the question group,
   */
  id?: string;
  manualWeight?: boolean;
  naEnabled?: boolean;
  /**
   * The question group name
   */
  name: string;
  /**
   * The list of questions for this question group
   */
  questions: AssessmentFormQuestion[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The question group type
   */
  type: string;
  visibilityCondition?: VisibilityCondition;
  weight?: number;
}

export interface AssessmentQuestionGroupScore {
  /**
   * True if this question group is marked NA
   */
  markedNA?: boolean;
  /**
   * The maximum total score for the critical questions
   * @readonly
   */
  maxTotalCriticalScore?: number;
  /**
   * The maximum unweighted total score for the critical questions
   * @readonly
   */
  maxTotalCriticalScoreUnweighted?: number;
  /**
   * The maximum total score for the non-critical questions
   * @readonly
   */
  maxTotalNonCriticalScore?: number;
  /**
   * The maximum unweighted total score for the non-critical questions
   * @readonly
   */
  maxTotalNonCriticalScoreUnweighted?: number;
  /**
   * The maximum total score for the questions
   * @readonly
   */
  maxTotalScore?: number;
  /**
   * The maximum unweighted total score for this question group
   * @readonly
   */
  maxTotalScoreUnweighted?: number;
  /**
   * The ID of the question group
   */
  questionGroupId: string;
  /**
   * The individual question scores
   */
  questionScores?: AssessmentQuestionScore[];
  /**
   * If markedNA is true, systemMarkedNA indicates whether it was marked by a user or by the system due to visibility conditions. Always false if markedNA is false.
   */
  systemMarkedNA?: boolean;
  /**
   * The total score for the critical questions
   * @readonly
   */
  totalCriticalScore?: number;
  /**
   * The unweighted total score for the critical questions
   * @readonly
   */
  totalCriticalScoreUnweighted?: number;
  /**
   * The total score for the non-critical questions
   * @readonly
   */
  totalNonCriticalScore?: number;
  /**
   * The total unweighted score for the non-critical questions
   * @readonly
   */
  totalNonCriticalScoreUnweighted?: number;
  /**
   * The total score for the questions
   * @readonly
   */
  totalScore?: number;
  /**
   * The unweighted total score for this question group
   * @readonly
   */
  totalScoreUnweighted?: number;
}

export interface AssessmentQuestionScore {
  /**
   * The ID of the selected answer
   */
  answerId?: string;
  /**
   * Comments provided for the answer
   */
  comments?: string;
  /**
   * True if this was a failed Kill question
   * @readonly
   */
  failedKillQuestion?: boolean;
  /**
   * Answer for free text answer type
   */
  freeTextAnswer?: string;
  /**
   * True if this question was marked as NA
   */
  markedNA?: boolean;
  /**
   * The ID of the question
   */
  questionId: string;
  /**
   * The score received for this question
   * @readonly
   */
  score?: number;
  /**
   * If markedNA is true, systemMarkedNA indicates whether it was marked by a user or by the system due to visibility conditions. Always false if markedNA is false.
   */
  systemMarkedNA?: boolean;
}

export interface AssessmentScoringSet {
  /**
   * Comments provided by agent.
   */
  agentComments?: string;
  /**
   * Comments provided for these answers.
   */
  comments?: string;
  /**
   * If the assessment was not passed, the reasons for failure.
   * @readonly
   */
  failureReasons?: string[];
  /**
   * True if the assessment was passed
   * @readonly
   */
  isPassed?: boolean;
  /**
   * The individual scores for each question group
   */
  questionGroupScores: AssessmentQuestionGroupScore[];
  /**
   * The total score for the critical questions
   * @readonly
   */
  totalCriticalScore?: number;
  /**
   * The total score for the non-critical questions
   * @readonly
   */
  totalNonCriticalScore?: number;
  /**
   * The total score of the answers
   * @readonly
   */
  totalScore?: number;
}

/**
 * Learning module response
 */
export interface AssignedLearningModule {
  /**
   * The mode of archival for learning module
   * Allowed values: Graceful, Immediate
   */
  archivalMode?: "Graceful" | "Immediate";
  /**
   * The assessment form for learning module
   */
  assessmentForm?: AssessmentForm;
  /**
   * The auto assignment settings for this module
   */
  autoAssign?: LearningModuleAutoAssignResponse;
  /**
   * The completion time of learning module in days
   */
  completionTimeInDays: number;
  /**
   * The cover art for the learning module
   */
  coverArt?: LearningModuleCoverArtResponse;
  /**
   * The user who created learning module
   * @readonly
   */
  createdBy?: UserReference;
  /**
   * The current assignments for the requested users
   */
  currentAssignments?: LearningAssignment[];
  /**
   * The date/time learning module was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The date/time learning module was modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The description of learning module
   */
  description?: string;
  /**
   * If true, learning module content should be viewed one by one in order
   */
  enforceContentOrder?: boolean;
  /**
   * If true, learning module is excluded when retrieving modules for manual assignment
   */
  excludedFromCatalog?: boolean;
  /**
   * The external ID of the learning module
   * @readonly
   */
  externalId?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The list of inform steps in a learning module
   */
  informSteps?: LearningModuleInformStep[];
  /**
   * If true, learning module is archived
   * @readonly
   */
  isArchived?: boolean;
  /**
   * If true, learning module is published
   * @readonly
   */
  isPublished?: boolean;
  /**
   * The recommended time in minutes to complete the module
   */
  lengthInMinutes?: number;
  /**
   * The user who modified learning module
   * @readonly
   */
  modifiedBy?: UserReference;
  /**
   * The name of learning module
   */
  name: string;
  /**
   * The learning module reassign summary data
   */
  reassignSummaryData?: LearningModuleReassignSummary;
  /**
   * Allows to view Assessment results in detail
   */
  reviewAssessmentResults?: ReviewAssessmentResults;
  /**
   * The rule for learning module; read-only, and only populated when requested via expand param.
   * @readonly
   */
  rule?: LearningModuleRule;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The source of the learning module
   * Allowed values: UserCreated, GenesysBeyond
   * @readonly
   */
  source?: "UserCreated" | "GenesysBeyond";
  /**
   * The learning module summary data
   */
  summaryData?: LearningModuleSummary;
  /**
   * The type for the learning module
   * Allowed values: Informational, AssessedContent, Assessment, External, Native
   */
  type?: "Informational" | "AssessedContent" | "Assessment" | "External" | "Native";
  /**
   * The version of published learning module
   * @readonly
   */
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
  /**
   * The operator for the assistance condition. The operator defines whether the listed topicIds should EXIST or NOTEXIST for the condition to be evaluated as true.
   * Allowed values: EXISTS, NOTEXISTS
   */
  operator?: "EXISTS" | "NOTEXISTS";
  /**
   * List of topicIds within the assistance condition which would be combined together using logical OR operator. Eg ( topicId_1 || topicId_2 ) .
   */
  topicIds?: string[];
}

export interface DisallowedEntityLearningAssignmentItem {
  /**
   * The entity that was disallowed
   */
  entity?: LearningAssignmentItem;
  /**
   * The error code associated with this disallowed entity
   */
  errorCode?: string;
}

export interface DisallowedEntityLearningAssignmentReference {
  /**
   * The entity that was disallowed
   */
  entity?: LearningAssignmentReference;
  /**
   * The error code associated with this disallowed entity
   */
  errorCode?: string;
}

export interface LearningAssessment {
  /**
   * Answers for the assessment
   */
  answers?: AssessmentScoringSet;
  /**
   * The Id of the related assessment form
   * @readonly
   */
  assessmentFormId?: string;
  /**
   * The Id of the assessment
   * @readonly
   */
  assessmentId?: string;
  /**
   * The context Id of the related assessment form
   * @readonly
   */
  contextId?: string;
  /**
   * Date the assessment was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Date the assessment was last updated. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * Date the assessment was submitted. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateSubmitted?: string;
  /**
   * Status of the assessment
   * Allowed values: Pending, InProgress, Finished
   * @readonly
   */
  status?: "Pending" | "InProgress" | "Finished";
}

export interface LearningAssessmentScoringRequest {
  /**
   * The answers to score
   */
  answers: AssessmentScoringSet;
  /**
   * The assessment form to score against
   */
  assessmentForm: AssessmentForm;
}

/**
 * Learning module assignment with user information
 */
export interface LearningAssignment {
  /**
   * The assessment associated with this assignment
   */
  assessment?: LearningAssessment;
  /**
   * The assessment completion percentage of assignment
   * @readonly
   */
  assessmentCompletionPercentage?: number;
  /**
   * The assessment form associated with this assignment
   */
  assessmentForm?: AssessmentForm;
  /**
   * The user's percentage score for this assignment's assessment
   * @readonly
   */
  assessmentPercentageScore?: number;
  /**
   * The overall completion percentage of assignment
   * @readonly
   */
  completionPercentage?: number;
  /**
   * The user who created the assignment
   * @readonly
   */
  createdBy?: UserReference;
  /**
   * The date the assignment was completed. If not yet completed, this will be null. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCompleted?: string;
  /**
   * The date when the assignment was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The date when the assignment was last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The recommended completion date of the assignment. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateRecommendedForCompletion?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * True if the assignment is based on latest module
   * @readonly
   */
  isLatest?: boolean;
  /**
   * True if this assignment was created manually
   * @readonly
   */
  isManual?: boolean;
  /**
   * True if the assignment is overdue
   * @readonly
   */
  isOverdue?: boolean;
  /**
   * True if the assessment was passed
   * @readonly
   */
  isPassed?: boolean;
  /**
   * True if this assignment was created by a Rule
   * @readonly
   */
  isRule?: boolean;
  /**
   * The length in minutes of the assignment
   */
  lengthInMinutes?: number;
  /**
   * The user who modified the assignment
   * @readonly
   */
  modifiedBy?: UserReference;
  /**
   * The Learning module object associated with this assignment
   */
  module?: LearningModule;
  /**
   * The next assignment step
   * @readonly
   */
  nextStep?: LearningAssignmentStep;
  /**
   * The user's percentage score for this assignment
   * @readonly
   */
  percentageScore?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The Learning Assignment state
   * Allowed values: Assigned, InProgress, Completed, Deleted, NotCompleted, InvalidSchedule
   */
  state?: "Assigned" | "InProgress" | "Completed" | "Deleted" | "NotCompleted" | "InvalidSchedule";
  /**
   * List of assignment steps
   * @readonly
   */
  steps?: LearningAssignmentStep[];
  /**
   * The user to whom the assignment is assigned
   */
  user?: UserReference;
  /**
   * The version of Learning module assigned
   */
  version?: number;
}

export interface LearningAssignmentAggregateParam {
  /**
   * The filter applied to the data.  This is ANDed with the interval parameter.
   */
  filter: LearningAssignmentAggregateQueryRequestFilter;
  /**
   * Specifies if the aggregated data is combined into a single set of metrics (groupBy is empty or not specified), or contains an element per attendeeId (groupBy is "attendeeId")
   */
  groupBy?: string[];
  /**
   * Specifies the range of due dates to be used for filtering. Milliseconds will be truncated. A maximum of 1 year can be specified in the range. End date is not inclusive. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * The list of metrics to be returned. If omitted, all metrics are returned.
   */
  metrics?: string[];
}

export interface LearningAssignmentAggregateQueryRequestClause {
  /**
   * The list of predicates used to filter the data
   */
  predicates: LearningAssignmentAggregateQueryRequestPredicate[];
  /**
   * The logic used to combine the predicates
   * Allowed values: And, Or
   */
  type: "And" | "Or";
}

export interface LearningAssignmentAggregateQueryRequestFilter {
  /**
   * The list of clauses used to filter the data. Note that clauses must filter by attendeeId and a maximum of 100 user IDs are allowed
   */
  clauses: LearningAssignmentAggregateQueryRequestClause[];
  /**
   * The logic used to combine the clauses
   * Allowed values: And, Or
   */
  type: "And" | "Or";
}

export interface LearningAssignmentAggregateQueryRequestPredicate {
  /**
   * Each predicates specifies a dimension.
   * Allowed values: attendeeId, type, moduleId, isPassed
   */
  dimension: "attendeeId" | "type" | "moduleId" | "isPassed";
  /**
   * Corresponding value for dimensions in predicates. If the dimension is type, Valid Values: Informational (deprecated), AssessedContent (deprecated), Assessment (deprecated), External, Native
   */
  value: string;
}

export interface LearningAssignmentAggregateQueryResponseData {
  /**
   * Specifies the range of due dates to be used for filtering. A maximum of 1 year can be specified in the range. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval?: string;
  /**
   * The list of aggregated metrics
   */
  metrics?: LearningAssignmentAggregateQueryResponseMetric[];
}

export interface LearningAssignmentAggregateQueryResponseGroupedData {
  /**
   * The metrics in this group
   */
  data?: LearningAssignmentAggregateQueryResponseData[];
  /**
   * The group values for this data
   */
  group?: Record<string, string>;
}

export interface LearningAssignmentAggregateQueryResponseMetric {
  /**
   * The metric this applies to
   * Allowed values: nActivities, nPlannedActivities, nInProgressActivities, nCompleteActivities, nOverdueActivities, nInvalidScheduleActivities, nPassedActivities, nFailedActivities, oActivityScore, nNotCompletedActivities
   */
  metric?: "nActivities" | "nPlannedActivities" | "nInProgressActivities" | "nCompleteActivities" | "nOverdueActivities" | "nInvalidScheduleActivities" | "nPassedActivities" | "nFailedActivities" | "oActivityScore" | "nNotCompletedActivities";
  /**
   * The aggregated values for this metric
   */
  stats?: LearningAssignmentAggregateQueryResponseStats;
}

export interface LearningAssignmentAggregateQueryResponseStats {
  /**
   * The count for this metric
   */
  count?: number;
  /**
   * The maximum value in this metric
   */
  max?: number;
  /**
   * The minimum value in this metric
   */
  min?: number;
  /**
   * The total of the values for this metric
   */
  sum?: number;
}

export interface LearningAssignmentAggregateResponse {
  /**
   * The results of the query
   */
  results?: LearningAssignmentAggregateQueryResponseGroupedData[];
}

export interface LearningAssignmentBulkAddResponse {
  /**
   * The items that were not allowed to be assigned
   */
  disallowedEntities?: DisallowedEntityLearningAssignmentItem[];
  /**
   * The learning assignments that were assigned correctly
   */
  entities?: LearningAssignment[];
}

export interface LearningAssignmentBulkRemoveResponse {
  /**
   * The learning assignments that were not removed due to missing permissions
   */
  disallowedEntities?: DisallowedEntityLearningAssignmentReference[];
  /**
   * The learning assignments that were removed successfully
   */
  entities?: LearningAssignmentEntity[];
}

export interface LearningAssignmentCreate {
  /**
   * If True, adds the assignment to their schedule
   */
  addToSchedule?: boolean;
  /**
   * The length in minutes of assignment
   */
  lengthInMinutes?: number;
  /**
   * The Learning module Id associated with this assignment
   */
  moduleId: string;
  /**
   * The recommended completion date of assignment. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  recommendedCompletionDate?: string;
  /**
   * The User for whom the assignment is assigned
   */
  userId: string;
}

export interface LearningAssignmentEntity {
  assignmentId?: string;
}

export interface LearningAssignmentExternalUpdate {
  /**
   * Was the assignment marked as passed
   */
  isPassed?: boolean;
  /**
   * The score
   */
  percentageScore?: number;
  /**
   * The Learning Assignment state
   * Allowed values: Assigned, InProgress, Completed, Deleted, NotCompleted, InvalidSchedule
   */
  state?: "Assigned" | "InProgress" | "Completed" | "Deleted" | "NotCompleted" | "InvalidSchedule";
}

export interface LearningAssignmentItem {
  /**
   * The Learning Module ID associated with this assignment
   */
  moduleId: string;
  /**
   * The User ID associated with this assignment
   */
  userId: string;
}

export interface LearningAssignmentReference {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface LearningAssignmentReschedule {
  /**
   * If True, adds the assignment to their schedule
   */
  addToSchedule?: boolean;
  /**
   * The recommended completion date of the assignment. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateRecommendedForCompletion: string;
  /**
   * The length in minutes of the assignment
   */
  lengthInMinutes?: number;
}

/**
 * Learning assignment step
 */
export interface LearningAssignmentStep {
  /**
   * The completion percentage for this step
   */
  completionPercentage?: number;
  /**
   * The completion status of the assignment step
   * Allowed values: Completed, Incomplete, NotAttempted, Unknown
   * @readonly
   */
  completionStatus?: "Completed" | "Incomplete" | "NotAttempted" | "Unknown";
  /**
   * The ID of the learning assignment step
   * @readonly
   */
  id?: string;
  /**
   * The module step data for this step
   * @readonly
   */
  moduleStep?: LearningModuleInformStep;
  /**
   * The percentage score for this step
   * @readonly
   */
  percentageScore?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The SCO (Shareable Content Object) data
   */
  shareableContentObject?: LearningShareableContentObject;
  /**
   * The signed cookie information needed to access the content of this step (if required)
   * @readonly
   */
  signedCookie?: LearningAssignmentStepSignedCookie;
  /**
   * The structure for any SCO associated with this step
   * @readonly
   */
  structure?: LearningAssignmentStepScoStructure[];
  /**
   * The success status of this step
   * Allowed values: Passed, Failed, Unknown
   * @readonly
   */
  successStatus?: "Passed" | "Failed" | "Unknown";
}

export interface LearningAssignmentStepScoStructure {
  /**
   * Child items belonging to this SCO in the course manifest
   * @readonly
   */
  children?: LearningAssignmentStepScoStructure[];
  /**
   * The completion status of this SCO
   * Allowed values: Completed, Incomplete, NotAttempted, Unknown
   * @readonly
   */
  completionStatus?: "Completed" | "Incomplete" | "NotAttempted" | "Unknown";
  /**
   * The id of this SCO in the course manifest
   * @readonly
   */
  id?: string;
  /**
   * The name of this SCO in the course manifest
   * @readonly
   */
  name?: string;
  /**
   * The success status of this SCO
   * Allowed values: Passed, Failed, Unknown
   * @readonly
   */
  successStatus?: "Passed" | "Failed" | "Unknown";
}

export interface LearningAssignmentStepSignedCookie {
  /**
   * The cookie values required to access content from the base URL
   * @readonly
   */
  cookieValues?: Record<string, string>;
  /**
   * The base URL for the signed cookie
   * @readonly
   */
  url?: string;
}

export interface LearningAssignmentUpdate {
  /**
   * An updated Assessment
   */
  assessment?: LearningAssessment;
  /**
   * The Learning Assignment state
   * Allowed values: Assigned, InProgress, Completed, Deleted, NotCompleted, InvalidSchedule
   */
  state?: "Assigned" | "InProgress" | "Completed" | "Deleted" | "NotCompleted" | "InvalidSchedule";
}

export interface LearningAssignmentUser {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

/**
 * List of users matching the learning module rule
 */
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
  /**
   * The number of users matching search term
   */
  total?: number;
  /**
   * The total number of users
   */
  unfilteredTotal?: number;
}

/**
 * Learning module users query request model
 */
export interface LearningAssignmentUserQuery {
  /**
   * Learning module rule object
   */
  rule: LearningModuleRule;
  /**
   * The user name to be searched for
   */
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
  /**
   * Resolution of thumbnail
   */
  resolution?: string;
  /**
   * The URL for the thumbnail
   */
  url?: string;
}

/**
 * Learning module response
 */
export interface LearningModule {
  /**
   * The mode of archival for learning module
   * Allowed values: Graceful, Immediate
   */
  archivalMode?: "Graceful" | "Immediate";
  /**
   * The assessment form for learning module
   */
  assessmentForm?: AssessmentForm;
  /**
   * The auto assignment settings for this module
   */
  autoAssign?: LearningModuleAutoAssignResponse;
  /**
   * The completion time of learning module in days
   */
  completionTimeInDays: number;
  /**
   * The cover art for the learning module
   */
  coverArt?: LearningModuleCoverArtResponse;
  /**
   * The user who created learning module
   * @readonly
   */
  createdBy?: UserReference;
  /**
   * The date/time learning module was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The date/time learning module was modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The description of learning module
   */
  description?: string;
  /**
   * If true, learning module content should be viewed one by one in order
   */
  enforceContentOrder?: boolean;
  /**
   * If true, learning module is excluded when retrieving modules for manual assignment
   */
  excludedFromCatalog?: boolean;
  /**
   * The external ID of the learning module
   * @readonly
   */
  externalId?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The list of inform steps in a learning module
   */
  informSteps?: LearningModuleInformStep[];
  /**
   * If true, learning module is archived
   * @readonly
   */
  isArchived?: boolean;
  /**
   * If true, learning module is published
   * @readonly
   */
  isPublished?: boolean;
  /**
   * The recommended time in minutes to complete the module
   */
  lengthInMinutes?: number;
  /**
   * The user who modified learning module
   * @readonly
   */
  modifiedBy?: UserReference;
  /**
   * The name of learning module
   */
  name: string;
  /**
   * The learning module reassign summary data
   */
  reassignSummaryData?: LearningModuleReassignSummary;
  /**
   * Allows to view Assessment results in detail
   */
  reviewAssessmentResults?: ReviewAssessmentResults;
  /**
   * The rule for learning module; read-only, and only populated when requested via expand param.
   * @readonly
   */
  rule?: LearningModuleRule;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The source of the learning module
   * Allowed values: UserCreated, GenesysBeyond
   * @readonly
   */
  source?: "UserCreated" | "GenesysBeyond";
  /**
   * The learning module summary data
   */
  summaryData?: LearningModuleSummary;
  /**
   * The type for the learning module
   * Allowed values: Informational, AssessedContent, Assessment, External, Native
   */
  type?: "Informational" | "AssessedContent" | "Assessment" | "External" | "Native";
  /**
   * The version of published learning module
   * @readonly
   */
  version?: number;
}

/**
 * Auto assign request
 */
export interface LearningModuleAutoAssignRequest {
  /**
   * Whether the rule is enabled for the module
   */
  enabled: boolean;
  /**
   * The id of the rule
   */
  ruleId: string;
}

/**
 * Auto assign response
 */
export interface LearningModuleAutoAssignResponse {
  /**
   * Whether the rule is enabled for the module
   */
  enabled: boolean;
  /**
   * The rule reference
   */
  rule: UsersRulesRuleReference;
}

export interface LearningModuleCoverArtRequest {
  /**
   * The key identifier for the cover art
   */
  id: string;
}

/**
 * Learning module cover art response
 */
export interface LearningModuleCoverArtResponse {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Thumbnails for the cover art
   */
  thumbnails?: LearningCoverArtThumbnail[];
  /**
   * The URL for the cover art
   */
  url?: string;
}

export interface LearningModuleInformStep {
  /**
   * The document type for Content type Inform step
   */
  contentType?: string;
  /**
   * The description for the inform step
   */
  description?: string;
  /**
   * The display name for the inform step
   */
  displayName?: string;
  /**
   * The name of the inform step or content
   */
  name?: string;
  /**
   * The order of inform step in a learning module
   */
  order: number;
  /**
   * The sharing uri for Content type inform step
   */
  sharingUri?: string;
  /**
   * The learning module inform step type
   * Allowed values: Url, Content, GenesysBuiltInCourse, RichText, Scorm
   */
  type: "Url" | "Content" | "GenesysBuiltInCourse" | "RichText" | "Scorm";
  /**
   * The value for inform step
   */
  value: string;
}

/**
 * Learning module inform steps request
 */
export interface LearningModuleInformStepRequest {
  /**
   * The document type for Content type Inform step
   */
  contentType?: string;
  /**
   * The description for the inform step
   */
  description?: string;
  /**
   * The display name for the inform step
   */
  displayName?: string;
  /**
   * The name of the inform step or content
   */
  name?: string;
  /**
   * The order of inform step in a learning module
   */
  order: number;
  /**
   * The sharing uri for Content type inform step
   */
  sharingUri?: string;
  /**
   * The learning module inform step type
   * Allowed values: Url, Content, GenesysBuiltInCourse, RichText, Scorm
   */
  type: "Url" | "Content" | "GenesysBuiltInCourse" | "RichText" | "Scorm";
  /**
   * The value for inform step
   */
  value: string;
}

/**
 * Learning module job request
 */
export interface LearningModuleJobRequest {
  /**
   * The type for the learning module job
   * Allowed values: Reassign, GracefulArchive, ImmediateArchive, Unarchive, Assign
   */
  action: "Reassign" | "GracefulArchive" | "ImmediateArchive" | "Unarchive" | "Assign";
}

/**
 * Learning module job response
 */
export interface LearningModuleJobResponse {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of learning module job
   * Allowed values: Accepted, Running, Completed, Failed
   */
  status?: "Accepted" | "Running" | "Completed" | "Failed";
}

/**
 * Learning module list
 */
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
  /**
   * The total number of unmigrated rules
   */
  totalLegacyRules?: number;
}

/**
 * Learning module preview get response
 */
export interface LearningModulePreviewGetResponse {
  /**
   * The assessment form for learning module
   */
  assessmentForm?: AssessmentForm;
  /**
   * the assignment preview
   */
  assignment?: LearningModulePreviewGetResponseAssignment;
  /**
   * The cover art for the learning module
   */
  coverArt?: LearningModuleCoverArtResponse;
  /**
   * The description of learning module
   */
  description?: string;
  /**
   * If true, learning module content should be viewed one by one in order
   */
  enforceContentOrder?: boolean;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The name of learning module
   */
  name: string;
  /**
   * Allows to view Assessment results in detail
   */
  reviewAssessmentResults?: ReviewAssessmentResults;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

/**
 * Learning module preview get response assignment
 */
export interface LearningModulePreviewGetResponseAssignment {
  /**
   * The assessment completion percentage of assignment
   * @readonly
   */
  assessmentCompletionPercentage?: number;
  /**
   * The user's percentage score for this assignment's assessment
   * @readonly
   */
  assessmentPercentageScore?: number;
  /**
   * The overall completion percentage of assignment
   * @readonly
   */
  completionPercentage?: number;
  /**
   * True if the assessment was passed
   * @readonly
   */
  isPassed?: boolean;
  /**
   * The user's percentage score for this assignment
   * @readonly
   */
  percentageScore?: number;
  /**
   * The Learning Assignment state
   * Allowed values: Assigned, InProgress, Completed, Deleted, NotCompleted, InvalidSchedule
   */
  state?: "Assigned" | "InProgress" | "Completed" | "Deleted" | "NotCompleted" | "InvalidSchedule";
  /**
   * List of assignment steps
   * @readonly
   */
  steps?: LearningModulePreviewGetResponseStep[];
}

/**
 * Learning module preview get response assignment step
 */
export interface LearningModulePreviewGetResponseStep {
  /**
   * The completion percentage for this step
   */
  completionPercentage?: number;
  /**
   * The completion status of the assignment step
   * Allowed values: Completed, Incomplete, NotAttempted, Unknown
   * @readonly
   */
  completionStatus?: "Completed" | "Incomplete" | "NotAttempted" | "Unknown";
  /**
   * The id of the step
   * @readonly
   */
  id?: string;
  /**
   * The module step data for this step
   * @readonly
   */
  moduleStep?: LearningModuleInformStep;
  /**
   * The percentage score for this step
   * @readonly
   */
  percentageScore?: number;
  /**
   * The signed cookie information needed to access the content of this step (if required)
   * @readonly
   */
  signedCookie?: LearningAssignmentStepSignedCookie;
  /**
   * The structure for any SCO associated with this step
   * @readonly
   */
  structure?: LearningModulePreviewGetScoStructure[];
  /**
   * The success status of this step
   * Allowed values: Passed, Failed, Unknown
   * @readonly
   */
  successStatus?: "Passed" | "Failed" | "Unknown";
}

/**
 * Learning module preview get SCO structure
 */
export interface LearningModulePreviewGetScoStructure {
  /**
   * Child items belonging to this SCO in the course manifest
   * @readonly
   */
  children?: LearningModulePreviewGetScoStructure[];
  /**
   * The completion status of this SCO
   * Allowed values: Completed, Incomplete, NotAttempted, Unknown
   * @readonly
   */
  completionStatus?: "Completed" | "Incomplete" | "NotAttempted" | "Unknown";
  /**
   * The id of this SCO in the course manifest
   * @readonly
   */
  id?: string;
  /**
   * The name of this SCO in the course manifest
   * @readonly
   */
  name?: string;
  /**
   * Percentage Score
   * @readonly
   */
  percentageScore?: number;
  /**
   * The SCO (Shareable Content Object) data
   */
  shareableContentObject?: LearningShareableContentObject;
  /**
   * The success status of this SCO
   * Allowed values: Passed, Failed, Unknown
   * @readonly
   */
  successStatus?: "Passed" | "Failed" | "Unknown";
}

/**
 * Learning module preview update request
 */
export interface LearningModulePreviewUpdateRequest {
  /**
   * The assessment for learning module
   */
  assessment?: LearningAssessment;
  /**
   * The assessment form for learning module
   */
  assessmentForm?: AssessmentForm;
  /**
   * The assignment current step
   */
  currentStep?: LearningModulePreviewUpdateRequestCurrentStep;
  /**
   * The assignment State
   * Allowed values: Assigned, InProgress, Completed, Deleted, NotCompleted, InvalidSchedule
   */
  state?: "Assigned" | "InProgress" | "Completed" | "Deleted" | "NotCompleted" | "InvalidSchedule";
  /**
   * The assignment Steps
   */
  steps?: LearningModulePreviewUpdateStep[];
}

/**
 * Learning module preview update request current step
 */
export interface LearningModulePreviewUpdateRequestCurrentStep {
  /**
   * The completion percentage for this step
   */
  completionPercentage?: number;
  /**
   * The id of this step
   */
  id?: string;
  /**
   * The SCO (Shareable Content Object) data
   */
  shareableContentObject?: LearningShareableContentObject;
}

/**
 * Learning module preview update response
 */
export interface LearningModulePreviewUpdateResponse {
  /**
   * The Assignment Preview
   */
  assignment?: LearningModulePreviewUpdateResponseAssignment;
  /**
   * The Learning Module id
   */
  id?: string;
}

/**
 * Learning module preview update response assignment
 */
export interface LearningModulePreviewUpdateResponseAssignment {
  /**
   * The assessment completion percentage of assignment
   * @readonly
   */
  assessmentCompletionPercentage?: number;
  /**
   * The user's percentage score for this assignment's assessment
   * @readonly
   */
  assessmentPercentageScore?: number;
  /**
   * The overall completion percentage of assignment
   * @readonly
   */
  completionPercentage?: number;
  /**
   * The next assignment step
   * @readonly
   */
  currentStep?: LearningModulePreviewUpdateResponseCurrentStep;
  /**
   * True if the assessment was passed
   * @readonly
   */
  isPassed?: boolean;
  /**
   * The user's percentage score for this assignment
   * @readonly
   */
  percentageScore?: number;
  /**
   * The Learning Assignment state
   * Allowed values: Assigned, InProgress, Completed, Deleted, NotCompleted, InvalidSchedule
   */
  state?: "Assigned" | "InProgress" | "Completed" | "Deleted" | "NotCompleted" | "InvalidSchedule";
  /**
   * List of assignment steps
   * @readonly
   */
  steps?: LearningModulePreviewUpdateStep[];
}

/**
 * Learning module preview update response current step
 */
export interface LearningModulePreviewUpdateResponseCurrentStep {
  /**
   * The SCO (Shareable Content Object) data
   */
  shareableContentObject?: LearningShareableContentObject;
}

/**
 * Learning module preview update SCO structure
 */
export interface LearningModulePreviewUpdateScoStructure {
  /**
   * Child items belonging to this SCO in the course manifest
   */
  children?: LearningModulePreviewUpdateScoStructure[];
  /**
   * The completion status of this SCO
   * Allowed values: Completed, Incomplete, NotAttempted, Unknown
   */
  completionStatus?: "Completed" | "Incomplete" | "NotAttempted" | "Unknown";
  /**
   * The id of this SCO in the course manifest
   */
  id?: string;
  /**
   * The name of this SCO in the course manifest
   */
  name?: string;
  /**
   * Percentage Score
   */
  percentageScore?: number;
  /**
   * The success status of this SCO
   * Allowed values: Passed, Failed, Unknown
   */
  successStatus?: "Passed" | "Failed" | "Unknown";
}

/**
 * Learning module preview update assignment step
 */
export interface LearningModulePreviewUpdateStep {
  /**
   * The completion percentage of the step
   */
  completionPercentage?: number;
  /**
   * The completion status of the step
   * Allowed values: Completed, Incomplete, NotAttempted, Unknown
   */
  completionStatus?: "Completed" | "Incomplete" | "NotAttempted" | "Unknown";
  /**
   * The id of the step
   */
  id?: string;
  /**
   * Percentage Score
   */
  percentageScore?: number;
  /**
   * The structure for any SCO associated with this step
   */
  structure?: LearningModulePreviewUpdateScoStructure[];
  /**
   * The success status of the step
   * Allowed values: Passed, Failed, Unknown
   */
  successStatus?: "Passed" | "Failed" | "Unknown";
}

/**
 * Learning module publish request
 */
export interface LearningModulePublishRequest {
  /**
   * Whether the terms and conditions were accepted
   */
  termsAndConditionsAccepted?: boolean;
}

/**
 * Learning module publish response
 */
export interface LearningModulePublishResponse {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The version of published learning module
   */
  version?: number;
}

/**
 * Learning module reassign summary data
 */
export interface LearningModuleReassignSummary {
  /**
   * The total number of users who have the assignment in Assigned state
   */
  assignedCount?: number;
  /**
   * The total number of users who have the assignment in Completed state
   */
  completedCount?: number;
  /**
   * The total number of users who have the assignment in InProgress state
   */
  inProgressCount?: number;
  /**
   * The total number of users who have their assignment overdue
   */
  notCompletedCount?: number;
  /**
   * The total number of users for whom assignment is reassigned
   */
  totalReassigned?: number;
}

/**
 * Learning module request
 */
export interface LearningModuleRequest {
  /**
   * The assessment form for learning module
   */
  assessmentForm?: AssessmentForm;
  /**
   * The configuration for linking a module to a rule
   */
  autoAssign?: LearningModuleAutoAssignRequest;
  /**
   * The completion time of learning module in days
   */
  completionTimeInDays: number;
  /**
   * The cover art for the learning module
   */
  coverArt?: LearningModuleCoverArtRequest;
  /**
   * The description of learning module
   */
  description?: string;
  /**
   * If true, learning module content should be viewed one by one in order
   */
  enforceContentOrder?: boolean;
  /**
   * If true, learning module is excluded when retrieving modules for manual assignment
   */
  excludedFromCatalog?: boolean;
  /**
   * The external ID of the learning module. Maximum length: 50 characters.
   */
  externalId?: string;
  /**
   * The list of inform steps in a learning module
   */
  informSteps?: LearningModuleInformStepRequest[];
  /**
   * The recommended time in minutes to complete the module
   */
  lengthInMinutes?: number;
  /**
   * The name of learning module
   */
  name: string;
  /**
   * Allows to view Assessment results in detail
   */
  reviewAssessmentResults?: ReviewAssessmentResults;
  /**
   * The type for the learning module. Informational, AssessedContent and Assessment are deprecated
   * Allowed values: Informational, AssessedContent, Assessment, External, Native
   */
  type?: "Informational" | "AssessedContent" | "Assessment" | "External" | "Native";
}

export interface LearningModuleRule {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * If true, rule is active
   */
  isActive: boolean;
  /**
   * The parts of a learning module rule
   */
  parts: LearningModuleRuleParts[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface LearningModuleRuleParts {
  /**
   * The learning module rule operation
   * Allowed values: Include, Exclude
   */
  operation: "Include" | "Exclude";
  /**
   * The order of rules in learning module rule
   */
  order: number;
  /**
   * The learning module rule selector
   * Allowed values: AcdSkills, AgentName, Division, Group, Location, Queue, Role, Team, User
   */
  selector: "AcdSkills" | "AgentName" | "Division" | "Group" | "Location" | "Queue" | "Role" | "Team" | "User";
  /**
   * The value of rules
   */
  value: string[];
}

/**
 * Learning module summary data
 */
export interface LearningModuleSummary {
  /**
   * The total number of assignments assigned for a learning module
   */
  assignedCount?: number;
  /**
   * The number of assignments completed for a learning module
   */
  completedCount?: number;
  /**
   * The sum of assignment scores for a learning module
   */
  completedSum?: number;
  /**
   * The number of assignments passed for a learning module
   */
  passedCount?: number;
}

export interface LearningScheduleSlotsJobRequest {
  /**
   * The Activity Code Id of the slots.
   */
  activityCodeId: string;
  /**
   * The intervals to fetch the slots for. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  intervals: string[];
  /**
   * The length in minutes of the slots, in 15 minutes granularity.
   */
  lengthInMinutes: number;
  /**
   * The type of slots to fetch in the job.
   * Allowed values: BestTime
   */
  slotsType: "BestTime";
  /**
   * The user IDs to fetch the slots for.
   */
  userIds: string[];
}

export interface LearningScheduleSlotsJobResponse {
  /**
   * The Activity Code Id of the slots.
   */
  activityCodeId?: string;
  /**
   * The Business Unit Id of the users.
   */
  businessUnitId?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The length in minutes of the slots.
   */
  lengthInMinutes?: number;
  /**
   * The results of the job.
   */
  results?: LearningScheduleSlotsJobResult[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The type of slots fetched in the job.
   * Allowed values: BestTime
   */
  slotsType?: "BestTime";
  /**
   * The user IDs to fetch the slots for.
   */
  userIds?: string[];
}

export interface LearningScheduleSlotsJobResult {
  /**
   * The interval of the job. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval?: string;
  /**
   * The slot found from the job
   */
  slot?: LearningScheduleSlotsJobSlot;
  /**
   * The status of the job
   * Allowed values: InProgress, Complete, Error
   */
  status?: "InProgress" | "Complete" | "Error";
}

export interface LearningScheduleSlotsJobSchedule {
  id?: string;
  selfUri?: string;
  /**
   * The number of weeks in this schedule
   */
  weekCount?: number;
  /**
   * The start week date for this schedule. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  weekDate?: string;
}

export interface LearningScheduleSlotsJobSlot {
  /**
   * Start date and time of the slot. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateStart?: string;
  /**
   * The schedule information of the slot
   */
  schedule?: LearningScheduleSlotsJobSchedule;
}

export interface LearningScheduleSlotsQueryRequest {
  /**
   * Assignment ID to exclude from consideration when determining blocked slots
   */
  interruptibleAssignmentId?: string;
  /**
   * Range of time to get slots for scheduling learning activities. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * The duration of Learning Assignment to schedule in 15 minutes granularity
   */
  lengthInMinutes: number;
  /**
   * The user IDs for which to fetch schedules. Must be only 1.
   */
  userIds: string[];
}

export interface LearningScheduleSlotsQueryResponse {
  /**
   * List of slots where Learning activity can be scheduled
   */
  suggestedSlots?: LearningSlot[];
  /**
   * Detailed data for WFM scheduled activities
   */
  wfmScheduleActivities?: LearningSlotWfmScheduleActivity[];
}

/**
 * Learning SCORM package
 */
export interface LearningScormResponse {
  /**
   * The error code of the SCORM package (on failure)
   */
  errorCode?: string;
  /**
   * The error message associated with the error code
   */
  errorMessage?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The percentage of the SCORM package that has been unpacked
   */
  percentageUnpacked?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the SCORM package
   * Allowed values: UploadPending, Unpacking, Error, Ready
   */
  status?: "UploadPending" | "Unpacking" | "Error" | "Ready";
}

/**
 * Learning SCORM upload request
 */
export interface LearningScormUploadRequest {
  /**
   * The MD5 content of the SCORM package
   */
  contentMd5: string;
}

/**
 * Learning SCORM upload response
 */
export interface LearningScormUploadResponse {
  /**
   * The additional headers that need to be included in the upload request
   */
  headers?: Record<string, string>;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the SCORM package
   * Allowed values: UploadPending, Unpacking, Error, Ready
   */
  status?: "UploadPending" | "Unpacking" | "Error" | "Ready";
  /**
   * The pre-signed URL. Use it with headers below to upload file to S3
   */
  uploadUrl?: string;
}

/**
 * Learning assignment SCO (Shareable Content Object)
 */
export interface LearningShareableContentObject {
  /**
   * Whether completing this course counts towards the overall assignment. Maps to the SCORM 1.2 cmi.core.credit property.
   * Allowed values: Credit, NoCredit
   * @readonly
   */
  credit?: "Credit" | "NoCredit";
  /**
   * Whether the learner has previously accessed this SCO. Maps to the SCORM 1.2 cmi.core.entry property.
   * Allowed values: AbInitio, Resume, Empty
   * @readonly
   */
  entry?: "AbInitio" | "Resume" | "Empty";
  /**
   * Indicates how or why the learner left the SCO. Maps to the SCORM 1.2 cmi.core.exit property.
   * Allowed values: Timeout, Suspend, Logout, Empty
   */
  exit?: "Timeout" | "Suspend" | "Logout" | "Empty";
  /**
   * The href from the course manifest for this SCO.
   * @readonly
   */
  href?: string;
  /**
   * The ID of the SCO from the course manifest.
   */
  id: string;
  /**
   * The launch data from the course manifest for this SCO.
   * @readonly
   */
  launchData?: string;
  /**
   * The status of the SCO. Maps to the SCORM 1.2 cmi.core.lesson_status property.
   * Allowed values: Passed, Completed, Failed, Incomplete, Browsed, NotAttempted
   */
  lessonStatus?: "Passed" | "Completed" | "Failed" | "Incomplete" | "Browsed" | "NotAttempted";
  /**
   * The learner’s current location in the SCO. Maps to the SCORM 1.2 cmi.core.lesson_location property.
   */
  location?: string;
  /**
   * Identifies the mode in which the SCO should be presented to the learner. Maps to the SCORM 1.2 cmi.core.lesson_mode property.
   * Allowed values: Browse, Normal, Review
   * @readonly
   */
  mode?: "Browse" | "Normal" | "Review";
  /**
   * The parameters from the course manifest for this SCO.
   * @readonly
   */
  parameters?: string;
  /**
   * The maximum score that could be achieved on the SCO. Maps to the SCORM 1.2 cmi.core.score.max property.
   */
  scoreMax?: number;
  /**
   * The minimum score that could be achieved on the SCO. Maps to the SCORM 1.2 cmi.core.score.min property.
   */
  scoreMin?: number;
  /**
   * The score of the most recent attempt on the SCO. Maps to the SCORM 1.2 cmi.core.score.raw property.
   */
  scoreRaw?: number;
  /**
   * The amount of time spent in the SCO in this session expressed as an ISO-8601 Duration, for example PT2H10M3.5S. Maps to the SCORM 1.2 cmi.core.session_time property.
   */
  sessionTime?: string;
  /**
   * The unique information generated by the SCO from previous uses. Maps to the SCORM 1.2 cmi.suspend_data property.
   */
  suspendData?: string;
  /**
   * The total amount of time the learner has spent in the SCO expressed as an ISO 8601 Duration, for example PT2H10M3.5S. Maps to the SCORM 1.2 cmi.core.total_time property.
   * @readonly
   */
  totalTime?: string;
}

export interface LearningSlot {
  /**
   * Start date and time of scheduled Learning activity slot. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateStart?: string;
  /**
   * Rating based on the staffing difference for scheduled slot
   * Allowed values: Poor, Neutral, Good
   */
  differenceRating?: "Poor" | "Neutral" | "Good";
  /**
   * Length of Learning activity slot in minutes
   */
  lengthInMinutes?: number;
  /**
   * Difference between scheduled and forecast headcount for this slot after scheduling the Learning activity
   */
  staffingDifference?: number;
}

export interface LearningSlotFullDayTimeOffMarker {
  /**
   * The ID of the activity code associated with the time off marker
   */
  activityCodeId?: string;
  /**
   * The date of the time off marker, interpreted in the business unit's time zone. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  businessUnitDate?: string;
  /**
   * The description of the time off marker
   */
  description?: string;
  /**
   * The length of the time off marker in minutes
   */
  lengthMinutes?: number;
  /**
   * Whether the time off marker is paid
   */
  paid?: boolean;
  /**
   * The ID of the time off request
   */
  timeOffRequestId?: string;
}

export interface LearningSlotScheduleActivity {
  /**
   * The ID of the activity code associated with this activity
   */
  activityCodeId?: string;
  /**
   * The start date/time of this activity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateStart?: string;
  /**
   * The description of this activity
   */
  description?: string;
  /**
   * The ID of the external activity associated with this activity, if applicable
   */
  externalActivityId?: string;
  /**
   * The type of the external activity associated with this activity, if applicable
   * Allowed values: ActivityPlan, Coaching, Learning, Opportunity
   */
  externalActivityType?: "ActivityPlan" | "Coaching" | "Learning" | "Opportunity";
  /**
   * The length of this activity in minutes
   */
  lengthMinutes?: number;
  /**
   * Whether this activity is paid
   */
  paid?: boolean;
  /**
   * The ID of the time off request associated with this activity, if applicable
   */
  timeOffRequestId?: string;
}

export interface LearningSlotWfmScheduleActivity {
  /**
   * List of user's scheduled activities
   */
  activities?: LearningSlotScheduleActivity[];
  /**
   * List of user's days off
   */
  fullDayTimeOffMarkers?: LearningSlotFullDayTimeOffMarker[];
  /**
   * User that the schedule is for
   */
  user?: UserReference;
}

export interface ReviewAssessmentResults {
  /**
   * If true, learning assignment results can be seen in detail by assignees
   */
  byAssignees?: boolean;
  /**
   * If true, learning assignment results can be seen in detail by people who are eligible to view
   */
  byViewers?: boolean;
}

export interface UserReference {
  /**
   * The globally unique identifier for the object.
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface UsersRulesRuleReference {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface VisibilityCondition {
  /**
   * Allowed values: AND, OR
   */
  combiningOperation?: "AND" | "OR";
  /**
   * A list of strings, each representing the location in the form of the Answer Option to depend on. In the format of "/form/questionGroup/{questionGroupIndex}/question/{questionIndex}/answer/{answerIndex}" or, to assume the current question group, "../question/{questionIndex}/answer/{answerIndex}". Note: Indexes are zero-based
   */
  predicates?: Record<string, unknown>[];
}

/** Options for {@link deleteLearningAssignment}. */
export interface deleteLearningAssignmentOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteLearningAssignment calls the DELETE /api/v2/learning/assignments/{assignmentId} endpoint. Delete a learning assignment
 */
export declare function deleteLearningAssignment(
  client: GenesysPKCEClient,
  assignmentId: string,
  options?: deleteLearningAssignmentOptions
): Promise<void>;

/** Options for {@link deleteLearningModule}. */
export interface deleteLearningModuleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteLearningModule calls the DELETE /api/v2/learning/modules/{moduleId} endpoint. Delete a learning module
 * 
 * This will delete a learning module if it is unpublished or it will delete a published and archived learning module
 */
export declare function deleteLearningModule(
  client: GenesysPKCEClient,
  moduleId: string,
  options?: deleteLearningModuleOptions
): Promise<void>;

/** Options for {@link getLearningAssignment}. */
export interface getLearningAssignmentOptions {
  /**
   * Fields to expand in response
   * Allowed values: module, assessment, assessmentForm, module.coverArt, step, step.moduleStep
   */
  expand?: ("module" | "assessment" | "assessmentForm" | "module.coverArt" | "step" | "step.moduleStep")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLearningAssignment calls the GET /api/v2/learning/assignments/{assignmentId} endpoint. Get Learning Assignment
 * 
 * Permission not required if you are the assigned user of the learning assignment
 */
export declare function getLearningAssignment(
  client: GenesysPKCEClient,
  assignmentId: string,
  options?: getLearningAssignmentOptions
): Promise<LearningAssignment>;

/** Options for {@link getLearningAssignmentStep}. */
export interface getLearningAssignmentStepOptions {
  /**
   * The ID of SCO to load
   */
  shareableContentObjectId?: string;
  /**
   * The default SCO to retrieve
   * Allowed values: First, Last, Next
   */
  defaultShareableContentObject?: "First" | "Last" | "Next";
  /**
   * Fields to expand in response
   * Allowed values: moduleStep
   */
  expand?: ("moduleStep")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLearningAssignmentStep calls the GET /api/v2/learning/assignments/{assignmentId}/steps/{stepId} endpoint. Get Learning Assignment Step
 * 
 * Permission not required if you are the assigned user of the learning assignment
 */
export declare function getLearningAssignmentStep(
  client: GenesysPKCEClient,
  assignmentId: string,
  stepId: string,
  options?: getLearningAssignmentStepOptions
): Promise<LearningAssignmentStep>;

/** Options for {@link getLearningAssignments}. */
export interface getLearningAssignmentsOptions {
  /**
   * Specifies the ID of the learning module. Fetch assignments for learning module ID
   */
  moduleId?: string;
  /**
   * Specifies the range of dueDates to be queried. Milliseconds will be truncated. A maximum of 1 year can be specified in the range. End date is not inclusive. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval?: string;
  /**
   * Specifies the range of completion dates to be used for filtering. A maximum of 1 year can be specified in the range. End date is not inclusive. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  completionInterval?: string;
  /**
   * Specifies if only the non-overdue (overdue is "False") or overdue (overdue is "True") assignments are returned. If overdue is "Any" or if the overdue parameter is not supplied, all assignments are returned
   * Allowed values: True, False, Any
   * Default: Any
   */
  overdue?: "True" | "False" | "Any";
  /**
   * Page size
   * Default: 25
   */
  pageSize?: number;
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Specifies if only the failed (pass is "False") or passed (pass is "True") assignments (completed with assessment)are returned. If pass is "Any" or if the pass parameter is not supplied, all assignments are returned
   * Allowed values: True, False, Any
   * Default: Any
   */
  pass?: "True" | "False" | "Any";
  /**
   * The minimum assessment score for an assignment (completed with assessment) to be included in the results (inclusive)
   */
  minPercentageScore?: number;
  /**
   * The maximum assessment score for an assignment (completed with assessment) to be included in the results (inclusive)
   */
  maxPercentageScore?: number;
  /**
   * Specifies result set sort order; if not specified, default sort order is descending (Desc)
   * Allowed values: Asc, Desc
   * Default: Desc
   */
  sortOrder?: "Asc" | "Desc";
  /**
   * Specifies which field to sort the results by, default sort is by recommendedCompletionDate
   * Allowed values: RecommendedCompletionDate, DateModified
   */
  sortBy?: "RecommendedCompletionDate" | "DateModified";
  /**
   * Specifies the list of user IDs to be queried, up to 100 user IDs.
   */
  userId?: string[];
  /**
   * Specifies the module types to filter by. Informational, AssessedContent and Assessment are deprecated
   * Allowed values: Informational, AssessedContent, Assessment, External, Native
   */
  types?: ("Informational" | "AssessedContent" | "Assessment" | "External" | "Native")[];
  /**
   * Specifies the assignment states to filter by
   * Allowed values: Assigned, InProgress, Completed, NotCompleted, InvalidSchedule
   */
  states?: ("Assigned" | "InProgress" | "Completed" | "NotCompleted" | "InvalidSchedule")[];
  /**
   * Specifies the expand option for returning additional information
   * Allowed values: ModuleSummary
   */
  expand?: ("ModuleSummary")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLearningAssignments calls the GET /api/v2/learning/assignments endpoint. List of Learning module Assignments
 * 
 * Either moduleId or user value is required
 */
export declare function getLearningAssignments(
  client: GenesysPKCEClient,
  options?: getLearningAssignmentsOptions
): Promise<LearningAssignmentsDomainEntity>;

/**
 * getLearningAssignmentsAllPages calls the GET /api/v2/learning/assignments endpoint for every page and returns all entities. List of Learning module Assignments
 * 
 * Either moduleId or user value is required
 */
export declare function getLearningAssignmentsAllPages(
  client: GenesysPKCEClient,
  options?: getLearningAssignmentsOptions
): Promise<LearningAssignment[]>;

/** Options for {@link getLearningAssignmentsMe}. */
export interface getLearningAssignmentsMeOptions {
  /**
   * Specifies the ID of the learning module. Fetch assignments for learning module ID
   */
  moduleId?: string;
  /**
   * Specifies the range of dueDates to be queried. Milliseconds will be truncated. A maximum of 1 year can be specified in the range. End date is not inclusive. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval?: string;
  /**
   * Specifies the range of completion dates to be used for filtering. A maximum of 1 year can be specified in the range. End date is not inclusive. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  completionInterval?: string;
  /**
   * Specifies if only the non-overdue (overdue is "False") or overdue (overdue is "True") assignments are returned. If overdue is "Any" or if the overdue parameter is not supplied, all assignments are returned
   * Allowed values: True, False, Any
   * Default: Any
   */
  overdue?: "True" | "False" | "Any";
  /**
   * Page size
   * Default: 25
   */
  pageSize?: number;
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Specifies if only the failed (pass is "False") or passed (pass is "True") assignments (completed with assessment)are returned. If pass is "Any" or if the pass parameter is not supplied, all assignments are returned
   * Allowed values: True, False, Any
   * Default: Any
   */
  pass?: "True" | "False" | "Any";
  /**
   * The minimum assessment score for an assignment (completed with assessment) to be included in the results (inclusive)
   */
  minPercentageScore?: number;
  /**
   * The maximum assessment score for an assignment (completed with assessment) to be included in the results (inclusive)
   */
  maxPercentageScore?: number;
  /**
   * Specifies result set sort order; if not specified, default sort order is descending (Desc)
   * Allowed values: Asc, Desc
   * Default: Desc
   */
  sortOrder?: "Asc" | "Desc";
  /**
   * Specifies which field to sort the results by, default sort is by recommendedCompletionDate
   * Allowed values: RecommendedCompletionDate, DateModified
   */
  sortBy?: "RecommendedCompletionDate" | "DateModified";
  /**
   * Specifies the module types to filter by. Informational, AssessedContent and Assessment are deprecated
   * Allowed values: Informational, AssessedContent, Assessment, External, Native
   */
  types?: ("Informational" | "AssessedContent" | "Assessment" | "External" | "Native")[];
  /**
   * Specifies the assignment states to filter by
   * Allowed values: Assigned, InProgress, Completed, NotCompleted, InvalidSchedule
   */
  states?: ("Assigned" | "InProgress" | "Completed" | "NotCompleted" | "InvalidSchedule")[];
  /**
   * Specifies the expand option for returning additional information
   * Allowed values: ModuleSummary
   */
  expand?: ("ModuleSummary")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLearningAssignmentsMe calls the GET /api/v2/learning/assignments/me endpoint. List of Learning Assignments assigned to current user
 */
export declare function getLearningAssignmentsMe(
  client: GenesysPKCEClient,
  options?: getLearningAssignmentsMeOptions
): Promise<LearningAssignmentsDomainEntity>;

/**
 * getLearningAssignmentsMeAllPages calls the GET /api/v2/learning/assignments/me endpoint for every page and returns all entities. List of Learning Assignments assigned to current user
 */
export declare function getLearningAssignmentsMeAllPages(
  client: GenesysPKCEClient,
  options?: getLearningAssignmentsMeOptions
): Promise<LearningAssignment[]>;

/** Options for {@link getLearningModule}. */
export interface getLearningModuleOptions {
  /**
   * Fields to expand in response(case insensitive)
   * Allowed values: assessmentForm, coverArt
   */
  expand?: ("assessmentForm" | "coverArt")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLearningModule calls the GET /api/v2/learning/modules/{moduleId} endpoint. Get a learning module
 */
export declare function getLearningModule(
  client: GenesysPKCEClient,
  moduleId: string,
  options?: getLearningModuleOptions
): Promise<LearningModule>;

/** Options for {@link getLearningModuleJob}. */
export interface getLearningModuleJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLearningModuleJob calls the GET /api/v2/learning/modules/{moduleId}/jobs/{jobId} endpoint. Get a specific Learning Module job status
 */
export declare function getLearningModuleJob(
  client: GenesysPKCEClient,
  moduleId: string,
  jobId: string,
  options?: getLearningModuleJobOptions
): Promise<LearningModuleJobResponse>;

/** Options for {@link getLearningModulePreview}. */
export interface getLearningModulePreviewOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLearningModulePreview calls the GET /api/v2/learning/modules/{moduleId}/preview endpoint. Get a learning module preview
 */
export declare function getLearningModulePreview(
  client: GenesysPKCEClient,
  moduleId: string,
  options?: getLearningModulePreviewOptions
): Promise<LearningModulePreviewGetResponse>;

/** Options for {@link getLearningModuleRule}. */
export interface getLearningModuleRuleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLearningModuleRule calls the GET /api/v2/learning/modules/{moduleId}/rule endpoint. Get a learning module rule
 */
export declare function getLearningModuleRule(
  client: GenesysPKCEClient,
  moduleId: string,
  options?: getLearningModuleRuleOptions
): Promise<LearningModuleRule>;

/** Options for {@link getLearningModuleVersion}. */
export interface getLearningModuleVersionOptions {
  /**
   * Fields to expand in response(case insensitive)
   * Allowed values: assessmentForm, coverArt
   */
  expand?: ("assessmentForm" | "coverArt")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLearningModuleVersion calls the GET /api/v2/learning/modules/{moduleId}/versions/{versionId} endpoint. Get specific version of a published module
 */
export declare function getLearningModuleVersion(
  client: GenesysPKCEClient,
  moduleId: string,
  versionId: string,
  options?: getLearningModuleVersionOptions
): Promise<LearningModule>;

/** Options for {@link getLearningModules}. */
export interface getLearningModulesOptions {
  /**
   * Specifies the module types. Informational, AssessedContent and Assessment are deprecated
   * Allowed values: Informational, AssessedContent, Assessment, External, Native
   */
  types?: ("Informational" | "AssessedContent" | "Assessment" | "External" | "Native")[];
  /**
   * Page size
   * Default: 25
   */
  pageSize?: number;
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Sort order
   * Allowed values: ascending, descending
   * Default: ascending
   */
  sortOrder?: "ascending" | "descending";
  /**
   * Sort by
   * Allowed values: name, createddate, percentpassed, averagescore
   * Default: name
   */
  sortBy?: "name" | "createddate" | "percentpassed" | "averagescore";
  /**
   * Search Term (searchable by name)
   */
  searchTerm?: string;
  /**
   * Fields to expand in response(case insensitive)
   * Allowed values: rule, summaryData
   */
  expand?: ("rule" | "summaryData")[];
  /**
   * Specifies the module statuses to filter by
   * Allowed values: Unpublished, Published, Archived
   */
  statuses?: ("Unpublished" | "Published" | "Archived")[];
  /**
   * Specifies the module external IDs to filter by. Only one ID is allowed
   */
  externalIds?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLearningModules calls the GET /api/v2/learning/modules endpoint. Get all learning modules of an organization
 */
export declare function getLearningModules(
  client: GenesysPKCEClient,
  options?: getLearningModulesOptions
): Promise<LearningModuleList>;

/**
 * getLearningModulesAllPages calls the GET /api/v2/learning/modules endpoint for every page and returns all entities. Get all learning modules of an organization
 */
export declare function getLearningModulesAllPages(
  client: GenesysPKCEClient,
  options?: getLearningModulesOptions
): Promise<LearningModule[]>;

/** Options for {@link getLearningModulesAssignments}. */
export interface getLearningModulesAssignmentsOptions {
  /**
   * Page size
   * Default: 25
   */
  pageSize?: number;
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Search Term (searches by name and description)
   */
  searchTerm?: string;
  /**
   * Specifies if only modules with overdue/not overdue (overdue is "True" or "False") assignments are returned. If overdue is "Any" or omitted, both are returned and can including modules that are unassigned.
   * Allowed values: True, False, Any
   * Default: Any
   */
  overdue?: "True" | "False" | "Any";
  /**
   * Specifies the assignment states to return.
   * Allowed values: NotAssigned, Assigned, InProgress, Completed, InvalidSchedule
   */
  assignmentStates?: ("NotAssigned" | "Assigned" | "InProgress" | "Completed" | "InvalidSchedule")[];
  /**
   * Fields to expand in response(case insensitive)
   * Allowed values: coverArt
   */
  expand?: ("coverArt")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLearningModulesAssignments calls the GET /api/v2/learning/modules/assignments endpoint. Get all learning modules of an organization including assignments for a specific user
 */
export declare function getLearningModulesAssignments(
  client: GenesysPKCEClient,
  userIds: string[],
  options?: getLearningModulesAssignmentsOptions
): Promise<AssignedLearningModuleDomainEntityListing>;

/**
 * getLearningModulesAssignmentsAllPages calls the GET /api/v2/learning/modules/assignments endpoint for every page and returns all entities. Get all learning modules of an organization including assignments for a specific user
 */
export declare function getLearningModulesAssignmentsAllPages(
  client: GenesysPKCEClient,
  userIds: string[],
  options?: getLearningModulesAssignmentsOptions
): Promise<AssignedLearningModule[]>;

/** Options for {@link getLearningModulesCoverartCoverArtId}. */
export interface getLearningModulesCoverartCoverArtIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLearningModulesCoverartCoverArtId calls the GET /api/v2/learning/modules/coverart/{coverArtId} endpoint. Get a specific Learning Module cover art using ID
 */
export declare function getLearningModulesCoverartCoverArtId(
  client: GenesysPKCEClient,
  coverArtId: string,
  options?: getLearningModulesCoverartCoverArtIdOptions
): Promise<LearningModuleCoverArtResponse>;

/** Options for {@link getLearningScheduleslotsJob}. */
export interface getLearningScheduleslotsJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLearningScheduleslotsJob calls the GET /api/v2/learning/scheduleslots/jobs/{jobId} endpoint. Retrieve the status of the job for the slots where a learning activity can be scheduled.
 */
export declare function getLearningScheduleslotsJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getLearningScheduleslotsJobOptions
): Promise<LearningScheduleSlotsJobResponse>;

/** Options for {@link getLearningScormScormId}. */
export interface getLearningScormScormIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLearningScormScormId calls the GET /api/v2/learning/scorm/{scormId} endpoint. Get Learning SCORM Result
 */
export declare function getLearningScormScormId(
  client: GenesysPKCEClient,
  scormId: string,
  options?: getLearningScormScormIdOptions
): Promise<LearningScormResponse>;

/** Options for {@link patchLearningAssignment}. */
export interface patchLearningAssignmentOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchLearningAssignment calls the PATCH /api/v2/learning/assignments/{assignmentId} endpoint. Update Learning Assignment
 */
export declare function patchLearningAssignment(
  client: GenesysPKCEClient,
  assignmentId: string,
  body: LearningAssignmentUpdate,
  options?: patchLearningAssignmentOptions
): Promise<LearningAssignment>;

/** Options for {@link patchLearningAssignmentReschedule}. */
export interface patchLearningAssignmentRescheduleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchLearningAssignmentReschedule calls the PATCH /api/v2/learning/assignments/{assignmentId}/reschedule endpoint. Reschedule Learning Assignment
 */
export declare function patchLearningAssignmentReschedule(
  client: GenesysPKCEClient,
  assignmentId: string,
  body: LearningAssignmentReschedule,
  options?: patchLearningAssignmentRescheduleOptions
): Promise<LearningAssignment>;

/** Options for {@link patchLearningAssignmentStep}. */
export interface patchLearningAssignmentStepOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchLearningAssignmentStep calls the PATCH /api/v2/learning/assignments/{assignmentId}/steps/{stepId} endpoint. Update Learning Assignment Step
 * 
 * Permission not required if you are the assigned user of the learning assignment
 */
export declare function patchLearningAssignmentStep(
  client: GenesysPKCEClient,
  assignmentId: string,
  stepId: string,
  body: LearningAssignmentStep,
  options?: patchLearningAssignmentStepOptions
): Promise<LearningAssignmentStep>;

/** Options for {@link patchLearningModuleUserAssignments}. */
export interface patchLearningModuleUserAssignmentsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchLearningModuleUserAssignments calls the PATCH /api/v2/learning/modules/{moduleId}/users/{userId}/assignments endpoint. Update an external assignment for a specific user
 */
export declare function patchLearningModuleUserAssignments(
  client: GenesysPKCEClient,
  moduleId: string,
  userId: string,
  body: LearningAssignmentExternalUpdate,
  options?: patchLearningModuleUserAssignmentsOptions
): Promise<LearningAssignment>;

/** Options for {@link postLearningAssessmentsScoring}. */
export interface postLearningAssessmentsScoringOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postLearningAssessmentsScoring calls the POST /api/v2/learning/assessments/scoring endpoint. Score learning assessment for preview
 */
export declare function postLearningAssessmentsScoring(
  client: GenesysPKCEClient,
  body: LearningAssessmentScoringRequest,
  options?: postLearningAssessmentsScoringOptions
): Promise<AssessmentScoringSet>;

/** Options for {@link postLearningAssignmentReassign}. */
export interface postLearningAssignmentReassignOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postLearningAssignmentReassign calls the POST /api/v2/learning/assignments/{assignmentId}/reassign endpoint. Reassign Learning Assignment
 * 
 * This will reassign the state of the assignment to 'Assigned' and update the assignment to the latest version of the module
 */
export declare function postLearningAssignmentReassign(
  client: GenesysPKCEClient,
  assignmentId: string,
  options?: postLearningAssignmentReassignOptions
): Promise<LearningAssignment>;

/** Options for {@link postLearningAssignmentReset}. */
export interface postLearningAssignmentResetOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postLearningAssignmentReset calls the POST /api/v2/learning/assignments/{assignmentId}/reset endpoint. Reset Learning Assignment
 * 
 * This will reset the state of the assignment to 'Assigned' and remove the version of Learning module associated with the assignment
 */
export declare function postLearningAssignmentReset(
  client: GenesysPKCEClient,
  assignmentId: string,
  options?: postLearningAssignmentResetOptions
): Promise<LearningAssignment>;

/** Options for {@link postLearningAssignments}. */
export interface postLearningAssignmentsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postLearningAssignments calls the POST /api/v2/learning/assignments endpoint. Create Learning Assignment
 */
export declare function postLearningAssignments(
  client: GenesysPKCEClient,
  body: LearningAssignmentCreate,
  options?: postLearningAssignmentsOptions
): Promise<LearningAssignment>;

/** Options for {@link postLearningAssignmentsAggregatesQuery}. */
export interface postLearningAssignmentsAggregatesQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postLearningAssignmentsAggregatesQuery calls the POST /api/v2/learning/assignments/aggregates/query endpoint. Retrieve aggregated assignment data
 */
export declare function postLearningAssignmentsAggregatesQuery(
  client: GenesysPKCEClient,
  body: LearningAssignmentAggregateParam,
  options?: postLearningAssignmentsAggregatesQueryOptions
): Promise<LearningAssignmentAggregateResponse>;

/** Options for {@link postLearningAssignmentsBulkadd}. */
export interface postLearningAssignmentsBulkaddOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postLearningAssignmentsBulkadd calls the POST /api/v2/learning/assignments/bulkadd endpoint. Add multiple learning assignments
 */
export declare function postLearningAssignmentsBulkadd(
  client: GenesysPKCEClient,
  body: LearningAssignmentItem[],
  options?: postLearningAssignmentsBulkaddOptions
): Promise<LearningAssignmentBulkAddResponse>;

/** Options for {@link postLearningAssignmentsBulkremove}. */
export interface postLearningAssignmentsBulkremoveOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postLearningAssignmentsBulkremove calls the POST /api/v2/learning/assignments/bulkremove endpoint. Remove multiple Learning Assignments
 */
export declare function postLearningAssignmentsBulkremove(
  client: GenesysPKCEClient,
  body: string[],
  options?: postLearningAssignmentsBulkremoveOptions
): Promise<LearningAssignmentBulkRemoveResponse>;

/** Options for {@link postLearningModuleJobs}. */
export interface postLearningModuleJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postLearningModuleJobs calls the POST /api/v2/learning/modules/{moduleId}/jobs endpoint. Starts a specified operation on learning module
 * 
 * This will initiate operation specified in the request body for a learning module
 */
export declare function postLearningModuleJobs(
  client: GenesysPKCEClient,
  moduleId: string,
  body: LearningModuleJobRequest,
  options?: postLearningModuleJobsOptions
): Promise<LearningModuleJobResponse>;

/** Options for {@link postLearningModulePublish}. */
export interface postLearningModulePublishOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postLearningModulePublish calls the POST /api/v2/learning/modules/{moduleId}/publish endpoint. Publish a Learning module
 */
export declare function postLearningModulePublish(
  client: GenesysPKCEClient,
  moduleId: string,
  body: LearningModulePublishRequest,
  options?: postLearningModulePublishOptions
): Promise<LearningModulePublishResponse>;

/** Options for {@link postLearningModules}. */
export interface postLearningModulesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postLearningModules calls the POST /api/v2/learning/modules endpoint. Create a new learning module
 * 
 * This will create a new unpublished learning module with the specified fields.
 */
export declare function postLearningModules(
  client: GenesysPKCEClient,
  body: LearningModuleRequest,
  options?: postLearningModulesOptions
): Promise<LearningModule>;

/** Options for {@link postLearningRulesQuery}. */
export interface postLearningRulesQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postLearningRulesQuery calls the POST /api/v2/learning/rules/query endpoint. Get users for learning module rule
 * 
 * This will get the users who matches the given rule.
 */
export declare function postLearningRulesQuery(
  client: GenesysPKCEClient,
  pageSize: number,
  pageNumber: number,
  body: LearningAssignmentUserQuery,
  options?: postLearningRulesQueryOptions
): Promise<LearningAssignmentUserListing>;

/** Options for {@link postLearningScheduleslotsJobs}. */
export interface postLearningScheduleslotsJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postLearningScheduleslotsJobs calls the POST /api/v2/learning/scheduleslots/jobs endpoint. Start job to retrieve slots where a learning activity can be scheduled.
 */
export declare function postLearningScheduleslotsJobs(
  client: GenesysPKCEClient,
  body: LearningScheduleSlotsJobRequest,
  options?: postLearningScheduleslotsJobsOptions
): Promise<LearningScheduleSlotsJobResponse>;

/** Options for {@link postLearningScheduleslotsQuery}. */
export interface postLearningScheduleslotsQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postLearningScheduleslotsQuery calls the POST /api/v2/learning/scheduleslots/query endpoint. Get list of possible slots where a learning activity can be scheduled.
 */
export declare function postLearningScheduleslotsQuery(
  client: GenesysPKCEClient,
  body: LearningScheduleSlotsQueryRequest,
  options?: postLearningScheduleslotsQueryOptions
): Promise<LearningScheduleSlotsQueryResponse>;

/** Options for {@link postLearningScorm}. */
export interface postLearningScormOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postLearningScorm calls the POST /api/v2/learning/scorm endpoint. Create a SCORM package upload request
 */
export declare function postLearningScorm(
  client: GenesysPKCEClient,
  body: LearningScormUploadRequest,
  options?: postLearningScormOptions
): Promise<LearningScormUploadResponse>;

/** Options for {@link putLearningModule}. */
export interface putLearningModuleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putLearningModule calls the PUT /api/v2/learning/modules/{moduleId} endpoint. Update a learning module
 * 
 * This will update the name, description, completion time in days and inform steps for a learning module
 */
export declare function putLearningModule(
  client: GenesysPKCEClient,
  moduleId: string,
  body: LearningModuleRequest,
  options?: putLearningModuleOptions
): Promise<LearningModule>;

/** Options for {@link putLearningModulePreview}. */
export interface putLearningModulePreviewOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putLearningModulePreview calls the PUT /api/v2/learning/modules/{moduleId}/preview endpoint. Update a learning module preview
 * 
 * This will update a learning module preview
 */
export declare function putLearningModulePreview(
  client: GenesysPKCEClient,
  moduleId: string,
  body: LearningModulePreviewUpdateRequest,
  options?: putLearningModulePreviewOptions
): Promise<LearningModulePreviewUpdateResponse>;

/** Options for {@link putLearningModuleRule}. */
export interface putLearningModuleRuleOptions {
  /**
   * Whether to assign the module to users or not
   * Default: true
   */
  assign?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putLearningModuleRule calls the PUT /api/v2/learning/modules/{moduleId}/rule endpoint. Update a learning module rule
 * 
 * This will update a learning module rule with the specified fields.
 */
export declare function putLearningModuleRule(
  client: GenesysPKCEClient,
  moduleId: string,
  body: LearningModuleRule,
  options?: putLearningModuleRuleOptions
): Promise<LearningModuleRule>;

