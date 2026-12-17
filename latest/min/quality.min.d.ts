import type { GenesysPKCEClient } from './client.min.js';

export interface Actions {
  skillsToRemove?: SkillsToRemove[];
}

export interface AcwSettings {
  /**
   * The amount of time the agent can stay in ACW (Min: 1 sec, Max: 60 min).  Can only be used when ACW is AGENT_REQUESTED, MANDATORY_TIMEOUT or MANDATORY_FORCED_TIMEOUT.
   */
  timeoutMs?: number;
  /**
   * This field controls how the UI prompts the agent for a wrapup.
   * Allowed values: MANDATORY, OPTIONAL, MANDATORY_TIMEOUT, MANDATORY_FORCED_TIMEOUT, AGENT_REQUESTED
   */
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
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  lowestCriticalScore?: number;
  lowestEvaluationScore?: number;
  name?: string;
  numCriticalEvaluations?: number;
  numEvaluations?: number;
  numEvaluationsWithoutViewPermission?: number;
  /**
   * The URI for this object
   * @readonly
   */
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
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  numEvaluations?: number;
  numEvaluationsWithoutViewPermission?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface AgentOwnedRouting {
  /**
   * Indicates if Agent Owned Callbacks are enabled for the queue
   */
  enableAgentOwnedCallbacks?: boolean;
  /**
   * The max amount of time a callback can be scheduled out into the future (in hours); Allowable range 1 - 720 hour(s) (inclusive)
   */
  maxOwnedCallbackDelayHours?: number;
  /**
   * The max amount of time a callback can be owned (in hours); Allowable range 1 - 168 hour(s) (inclusive)
   */
  maxOwnedCallbackHours?: number;
}

export interface AgentScoringRule {
  /**
   * Which agent(s) to score. Valid values: First, Last, Each.
   * Allowed values: First, Last, Each
   */
  agentToScore?: "First" | "Last" | "Each";
  /**
   * Date when the rule was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Date when the rule was last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * Whether the rule is enabled.
   */
  enabled: boolean;
  /**
   * The evaluation form contextID to use for scoring.
   */
  evaluationFormContextId: string;
  /**
   * The evaluator for evaluations created by this rule.
   */
  evaluator?: AddressableEntityRef;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The program ID that this rule belongs to. When provided in request body, this value is ignored in favor of the path parameter.
   * @readonly
   */
  programId?: string;
  /**
   * Whether the rule is published.
   * @readonly
   */
  published?: boolean;
  /**
   * Percentage of interactions to evaluate (0.01-100.00). Required when samplingType is Percentage, null when All.
   * Minimum: 0.01
   * Maximum: 100
   */
  samplingPercentage?: number;
  /**
   * Sampling type setting. Valid values: All, Percentage
   * Allowed values: All, Percentage
   */
  samplingType: "All" | "Percentage";
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Submission type for evaluations. Valid values: Automated, Manual
   * Allowed values: Automated, Manual
   */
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
  /**
   * The unique identifier of the suggested AI answer.
   */
  answerId?: string;
  /**
   * An explanation providing the reasoning behind the suggested answer.
   */
  explanation?: string;
  /**
   * Describes the type of error associated with the AI answer.
   * Allowed values: LowConfidenceError, ParsingError, ServiceError, LowHistoricalAccuracyError
   */
  failureType?: "LowConfidenceError" | "ParsingError" | "ServiceError" | "LowHistoricalAccuracyError";
  /**
   * Indicates whether the AI answer is marked as not applicable.
   */
  markedNotApplicable?: boolean;
}

export interface AiScoring {
  /**
   * The date when the AI scores were last updated. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateLastChanged?: string;
  /**
   * The type of error that occurred while processing AI scores. It is null where there is no error.
   * Allowed values: QuotaReached, ParsingError, ServiceError, InvalidRequest, DuplicateFormSameAgent, Unauthorized, DuplicateAutomatedFormWithCopiedScore
   * @readonly
   */
  failureType?: "QuotaReached" | "ParsingError" | "ServiceError" | "InvalidRequest" | "DuplicateFormSameAgent" | "Unauthorized" | "DuplicateAutomatedFormWithCopiedScore";
  /**
   * Indicates whether AI scoring is currently processing the evaluation.
   * @readonly
   */
  pending?: boolean;
}

export interface AiScoringSetting {
  /**
   * True if AI Scoring feature is configured.
   */
  enabled?: boolean;
}

export interface AiScoringSettings {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  questionGroupSettings?: QuestionGroupSettings[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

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

export interface AuditQuerySort {
  /**
   * Name of the property to sort.
   * Allowed values: Timestamp
   */
  name: "Timestamp";
  /**
   * Sort Order
   * Allowed values: ascending, descending
   */
  sortOrder: "ascending" | "descending";
}

export interface AutomatedAnswer {
  /**
   * Answer ID automatically selected by the system
   * @readonly
   */
  answerId?: string;
  /**
   * Answer type automatically selected by the system
   * Allowed values: HighestScoring, NotApplicable, AiScoring, EvaluationAssistance, LowestScoring, UserDefined
   * @readonly
   */
  type?: "HighestScoring" | "NotApplicable" | "AiScoring" | "EvaluationAssistance" | "LowestScoring" | "UserDefined";
}

export interface Biography {
  /**
   * Personal detailed description
   */
  biography?: string;
  /**
   * User education details
   */
  education?: Education[];
  hobbies?: string[];
  interests?: string[];
  spouse?: string;
}

export interface Bullseye {
  /**
   * The bullseye rings configured for this queue.
   */
  rings?: Ring[];
}

export interface Calibration {
  agent?: User;
  averageScore?: number;
  calibrator?: User;
  contextId?: string;
  conversation?: ConversationReference;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  createdDate?: string;
  evaluationForm?: EvaluationForm;
  evaluations?: Evaluation[];
  evaluators?: User[];
  expertEvaluator?: User;
  highScore?: number;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  lowScore?: number;
  name?: string;
  scoringIndex?: Evaluation;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface CalibrationCreate {
  agent?: User;
  averageScore?: number;
  calibrator?: User;
  contextId?: string;
  /**
   * The conversation to use for the calibration.
   */
  conversation: ConversationReference;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  createdDate?: string;
  evaluationForm?: EvaluationForm;
  evaluations?: Evaluation[];
  evaluators?: User[];
  expertEvaluator?: User;
  highScore?: number;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  lowScore?: number;
  name?: string;
  scoringIndex?: Evaluation;
  /**
   * The URI for this object
   * @readonly
   */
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
  /**
   * The alerting timeout for the media type, in seconds
   */
  alertingTimeoutSeconds?: number;
  /**
   * The inbound flow to transfer to if an answering machine is detected during the outbound call of a customer first callback when answeringMachineReactionType is set to TransferToFlow.
   */
  answeringMachineFlow?: DomainEntityRef;
  /**
   * The action to take if an answering machine is detected during the outbound call of a customer first callback.
   * Allowed values: HangUp, TransferToQueue, TransferToFlow
   */
  answeringMachineReactionType?: "HangUp" | "TransferToQueue" | "TransferToFlow";
  /**
   * How long to play the alerting tone for an auto-answer interaction
   */
  autoAnswerAlertToneSeconds?: number;
  /**
   * Time in seconds after agent connects to callback before outgoing call is auto-dialed. Allowable values in range 0 - 1200 seconds. Defaults to 300 seconds.
   */
  autoDialDelaySeconds?: number;
  /**
   * Time in seconds after agent disconnects from the outgoing call before the encasing callback is auto-ended. Allowable values in range 0 - 1200 seconds. Defaults to 300 seconds.
   */
  autoEndDelaySeconds?: number;
  /**
   * The identifier of the edge group that will place the calls. Can be set to specify custom edge group instead of default one.
   */
  edgeGroup?: DomainEntityRef;
  /**
   * The property to enable pre-dial agent reservation
   */
  enableAgentReservation?: boolean;
  /**
   * Indicates if auto-answer is enabled for the given media type or subtype (default is false).  Subtype settings take precedence over media type settings.
   */
  enableAutoAnswer?: boolean;
  /**
   * Flag to enable Auto-Dial and Auto-End automation for callbacks on this queue.
   */
  enableAutoDialAndEnd?: boolean;
  /**
   * The inbound flow to transfer to if a live voice is detected during the outbound call of a customer first callback.
   */
  liveVoiceFlow?: DomainEntityRef;
  /**
   * The action to take if a live voice is detected during the outbound call of a customer first callback.
   * Allowed values: HangUp, TransferToQueue, TransferToFlow
   */
  liveVoiceReactionType?: "HangUp" | "TransferToQueue" | "TransferToFlow";
  /**
   * How long to play the alerting tone for a manual-answer interaction
   */
  manualAnswerAlertToneSeconds?: number;
  /**
   * The max amount of time a callback can be scheduled out into the future (in hours); Allowable range 1 - 720 hour(s) (inclusive)
   */
  maxCallbackDelayHours?: number;
  /**
   * Maximum number of retries that should be attempted to try and connect a customer first callback to a customer when the initial callback attempt did not connect.
   */
  maxRetryCount?: number;
  /**
   * The mode callbacks will use on this queue.
   * Allowed values: AgentFirst, CustomerFirst
   */
  mode?: "AgentFirst" | "CustomerFirst";
  /**
   * Controls the maximum number of outbound calls at one time when mode is CustomerFirst.
   */
  pacingModifier?: number;
  /**
   * Delay in seconds between each retry of a customer first callback.
   */
  retryDelaySeconds?: number;
  /**
   * The targeted service level for the media type
   */
  serviceLevel?: ServiceLevel;
  /**
   * The identifier of the site to be used for dialing; can be set in place of an edge group.
   */
  site?: DomainEntityRef;
}

export interface CannedResponseLibraries {
  /**
   * Set of canned response library IDs associated with the queue only when mode is SelectedOnly.
   */
  libraryIds?: string[];
  /**
   * The association mode of canned response libraries to queue
   * Allowed values: All, SelectedOnly, None
   */
  mode?: "All" | "SelectedOnly" | "None";
}

export interface Chat {
  jabberId?: string;
}

export interface ConditionalGroupActivation {
  /**
   * The pilot rule for this queue, which executes periodically to determine queue health
   */
  pilotRule?: ConditionalGroupActivationPilotRule;
  /**
   * The set of rules to be periodically executed on the queue (if the pilot rule evaluates as true or there is no pilot rule)
   */
  rules?: ConditionalGroupActivationRule[];
}

export interface ConditionalGroupActivationCondition {
  /**
   * The operator used to compare the actual value against the threshold value
   * Allowed values: GreaterThan, GreaterThanOrEqualTo, LessThan, LessThanOrEqualTo, EqualTo, NotEqualTo
   */
  operator?: "GreaterThan" | "GreaterThanOrEqualTo" | "LessThan" | "LessThanOrEqualTo" | "EqualTo" | "NotEqualTo";
  /**
   * Instructs this condition to evaluate a simple queue-level metric
   */
  simpleMetric?: ConditionalGroupActivationSimpleMetric;
  /**
   * The threshold value, beyond which a rule evaluates as true
   */
  value?: number;
}

export interface ConditionalGroupActivationPilotRule {
  /**
   * A string expression that defines the relationships of conditions in this rule
   */
  conditionExpression?: string;
  /**
   * The list of conditions used in this rule
   */
  conditions?: ConditionalGroupActivationCondition[];
}

export interface ConditionalGroupActivationRule {
  /**
   * A string expression that defines the relationships of conditions in this rule
   */
  conditionExpression?: string;
  /**
   * The list of conditions used in this rule
   */
  conditions?: ConditionalGroupActivationCondition[];
  /**
   * The group(s) that this rule activates (if rule evaluates as true) or deactivates (if rule evaluates as false)
   */
  groups?: MemberGroup[];
}

export interface ConditionalGroupActivationSimpleMetric {
  /**
   * The queue metric being evaluated
   * Allowed values: EstimatedWaitTime, IdleAgentCount, ServiceLevel
   */
  metric?: "EstimatedWaitTime" | "IdleAgentCount" | "ServiceLevel";
  /**
   * The queue being evaluated for this rule.  If null, the current queue will be used.
   */
  queue?: DomainEntityRef;
}

export interface ConditionalGroupRouting {
  /**
   * The set of rules to be executed for each conversation
   */
  rules?: ConditionalGroupRoutingRule[];
}

export interface ConditionalGroupRoutingRule {
  /**
   * The limit value, beyond which a rule evaluates as true
   */
  conditionValue?: number;
  /**
   * The group(s) to activate if the rule evaluates as true
   */
  groups?: MemberGroup[];
  /**
   * The queue metric being evaluated
   * Allowed values: EstimatedWaitTime, ServiceLevel
   */
  metric?: "EstimatedWaitTime" | "ServiceLevel";
  /**
   * The operator that compares the actual value against the condition value
   * Allowed values: GreaterThan, GreaterThanOrEqualTo, LessThan, LessThanOrEqualTo
   */
  operator?: "GreaterThan" | "GreaterThanOrEqualTo" | "LessThan" | "LessThanOrEqualTo";
  /**
   * The queue being evaluated for this rule.  If null, the current queue will be used.
   */
  queue?: DomainEntityRef;
  /**
   * The number of seconds to wait in this rule, if it evaluates as true, before evaluating the next rule.  For the final rule, this is ignored, so need not be specified.
   */
  waitSeconds?: number;
}

export interface Contact {
  /**
   * Email address or phone number for this contact type
   */
  address?: string;
  countryCode?: string;
  /**
   * Formatted version of the address property
   * @readonly
   */
  display?: string;
  /**
   * Use internal extension instead of address. Mutually exclusive with the address field.
   */
  extension?: string;
  /**
   * Integration tag value if this number is associated with an external integration.
   */
  integration?: string;
  /**
   * Allowed values: PHONE, EMAIL, SMS
   */
  mediaType?: "PHONE" | "EMAIL" | "SMS";
  /**
   * The type of this contact entry. Note: the PRIMARY email address cannot be changed via PATCH /api/v2/users/{userId}; submitting a modified value for the PRIMARY entry returns a 400 error.
   * Allowed values: PRIMARY, WORK, WORK2, WORK3, WORK4, HOME, MOBILE, MAIN, OTHER
   */
  type?: "PRIMARY" | "WORK" | "WORK2" | "WORK3" | "WORK4" | "HOME" | "MOBILE" | "MAIN" | "OTHER";
}

export interface ConversationReference {
  id?: string;
  selfUri?: string;
}

export interface CreateSurveyRequest {
  /**
   * The agent to associate with the survey. If not specified, the last agent on the conversation will be selected.
   */
  agentId?: string;
  /**
   * The conversation to create the survey for.
   */
  conversationId: string;
  /**
   * The queue to associate with the survey. If not specified, the queue associated with the selected agent will be used.
   */
  queueId?: string;
  /**
   * The survey form context to use for the survey.
   */
  surveyFormContextId: string;
}

export interface CreateSurveyResponse {
  agent?: DomainEntityRef;
  /**
   * The team that the agent belongs to
   */
  agentTeam?: Team;
  answers?: SurveyScoringSet;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  completedDate?: string;
  conversation?: ConversationReference;
  /**
   * The URL for the customer survey.
   */
  customerSurveyUrl?: string;
  /**
   * An Architect flow that executed in order to collect the answers for this survey.
   */
  flow?: AddressableEntityRef;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * True if any of the required questions for the survey form have not been answered. Null if survey is not finished.
   */
  missingRequiredAnswer?: boolean;
  name?: string;
  queue?: QueueReference;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Allowed values: Pending, Sent, InProgress, Finished, OptOut, Error, Expired
   */
  status?: "Pending" | "Sent" | "InProgress" | "Finished" | "OptOut" | "Error" | "Expired";
  /**
   * Additional information about what happened when the survey is in Error status.
   */
  surveyErrorDetails?: SurveyErrorDetails;
  /**
   * Survey form used for this survey.
   */
  surveyForm?: SurveyForm;
  /**
   * Type of the survey
   * Allowed values: Web, Voice, Message
   */
  surveyType?: "Web" | "Voice" | "Message";
}

export interface DefaultAnswer {
  /**
   * Selected default answer id for the question.
   */
  id?: string;
  /**
   * Is true if the selected default answer for the question is N/A
   * @readonly
   */
  notApplicable?: boolean;
}

export interface DefaultAnswersTo {
  /**
   * True, when answer should default to highest score
   */
  highestScore?: boolean;
  /**
   * True, when answer should default to lowest score
   */
  lowestScore?: boolean;
  /**
   * True, when answer should default to N/A
   */
  notApplicable?: boolean;
  /**
   * True, when answer should default to user defined answer
   */
  userDefined?: boolean;
}

export interface DirectRouting {
  /**
   * Time (in seconds) that a Direct Routing interaction will wait for Direct Routing agent before going to selected backup. Valid range [60, 864000].
   */
  agentWaitSeconds?: number;
  /**
   * ID of another queue to be used as the default backup if an agent does not have their Backup Settings configured. If not set, the current queue will be used as backup, but with Direct Routing criteria removed from the conversation.
   */
  backupQueueId?: string;
  /**
   * Direct Routing Settings specific to Call media.
   */
  callMediaSettings?: DirectRoutingMediaSettings;
  /**
   * Direct Routing Settings specific to Email media.
   */
  emailMediaSettings?: DirectRoutingMediaSettings;
  /**
   * Direct Routing Settings specific to Message media.
   */
  messageMediaSettings?: DirectRoutingMediaSettings;
  /**
   * Flag indicating if Direct Routing interactions should wait for Direct Routing agent or go immediately to selected backup.
   */
  waitForAgent?: boolean;
}

export interface DirectRoutingMediaSettings {
  /**
   * Toggle that enables using an agent's Direct Routing address outbound on behalf of queue for this media type.
   */
  useAgentAddressOutbound?: boolean;
}

export interface Division {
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
  /**
   * The ID of the role
   */
  id?: string;
  /**
   * The name of the role
   */
  name?: string;
}

export interface Education {
  /**
   * Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateEnd?: string;
  /**
   * Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateStart?: string;
  fieldOfStudy?: string;
  /**
   * Notes about education has a 2000 character limit
   */
  notes?: string;
  school?: string;
}

export interface EmailAddress {
  email?: string;
  name?: string;
}

export interface EmailMediaSettings {
  /**
   * The alerting timeout for the media type, in seconds
   */
  alertingTimeoutSeconds?: number;
  /**
   * The list of email addresses that are assigned to the queue and can be used by agents as an outbound email address.
   */
  allOutboundEmailAddresses?: QueueEmailAddress[];
  /**
   * How long to play the alerting tone for an auto-answer interaction
   */
  autoAnswerAlertToneSeconds?: number;
  /**
   * Indicates if auto-answer is enabled for the given media type or subtype (default is false).  Subtype settings take precedence over media type settings.
   */
  enableAutoAnswer?: boolean;
  /**
   * How long to play the alerting tone for a manual-answer interaction
   */
  manualAnswerAlertToneSeconds?: number;
  /**
   * The targeted service level for the media type
   */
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
  /**
   * Team of the evaluation agent
   */
  agentTeam?: Team;
  /**
   * AI scoring details for the evaluation.
   * @readonly
   */
  aiScoring?: AiScoring;
  answers?: EvaluationScoringSet;
  /**
   * Set to false to unassign the evaluation. This cannot be set to false when assignee is also set.
   */
  assigned?: boolean;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  assignedDate?: string;
  assignee?: User;
  /**
   * Indicates whether an assignee is applicable for the evaluation. Set to false when assignee is not applicable.
   */
  assigneeApplicable?: boolean;
  /**
   * List of user authorized actions on evaluation. Possible values: assign, edit, editScore, editAgentSignoff, delete, release, viewAudit
   */
  authorizedActions?: string[];
  calibration?: Calibration;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  changedDate?: string;
  conversation?: ConversationReference;
  /**
   * Creation date of the conversation. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  conversationDate?: string;
  /**
   * End date of conversation if it had completed before evaluation creation. Null if created before the conversation ended. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  conversationEndDate?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  createdDate?: string;
  /**
   * Date when the assignee was last changed. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateAssigneeChanged?: string;
  /**
   * Is true when the evaluation review was declined
   */
  declinedReview?: boolean;
  /**
   * The number of times this evaluation has been disputed
   * @readonly
   */
  disputeCount?: number;
  /**
   * Evaluation is assigned in the following division(s).
   */
  divisionIds?: string[];
  /**
   * The shared id for different versions of an evaluation
   */
  evaluationContextId?: string;
  /**
   * Evaluation form used for evaluation.
   */
  evaluationForm?: EvaluationForm;
  /**
   * The source that created the evaluation.
   * @readonly
   */
  evaluationSource?: EvaluationSource;
  evaluator?: User;
  /**
   * Is true when evaluation assistance didn't execute successfully
   */
  hasAssistanceFailed?: boolean;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  isScoringIndex?: boolean;
  /**
   * List of different communication types used in conversation.
   */
  mediaType?: string[];
  name?: string;
  /**
   * Signifies if the evaluation is never to be released. This cannot be set true if release date is also set.
   */
  neverRelease?: boolean;
  queue?: Queue;
  /**
   * Is only true when the user making the request does not have sufficient permissions to see evaluation
   */
  redacted?: boolean;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  releaseDate?: string;
  /**
   * Is only true when evaluation is re-scored.
   */
  rescore?: boolean;
  /**
   * Only used for email evaluations. Will be null for all other evaluations.
   */
  resourceId?: string;
  /**
   * The type of resource. Only used for email evaluations. Will be null for evaluations on all other resources.
   * Allowed values: EMAIL
   */
  resourceType?: "EMAIL";
  /**
   * The previous evaluation version
   */
  retractedEvaluation?: EvaluationReference;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  revisionCreatedDate?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Allowed values: PENDING, INPROGRESS, FINISHED, INREVIEW, RETRACTED
   */
  status?: "PENDING" | "INPROGRESS" | "FINISHED" | "INREVIEW" | "RETRACTED";
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  submittedDate?: string;
  /**
   * Indicates whether the evaluation was submitted by a system
   * @readonly
   */
  systemSubmitted?: boolean;
  /**
   * The evaluation version number
   * @readonly
   */
  version?: number;
  /**
   * List of all versions of the evaluation
   * @readonly
   */
  versionHistory?: PagelessDomainEntityListingEvaluationVersion;
}

export interface EvaluationAggregateDataContainer {
  data?: StatisticalResponse[];
  /**
   * A mapping from dimension to value
   */
  group?: Record<string, string>;
}

export interface EvaluationAggregateQueryResponse {
  results?: EvaluationAggregateDataContainer[];
}

export interface EvaluationAggregationQueryMe {
  /**
   * Dimension to use as the alternative timestamp for data in the aggregate.  Choosing "eventTime" uses the actual time of the data event.
   * Allowed values: conversationStart, evaluationCreatedDate, evaluationReleaseDate, eventTime
   */
  alternateTimeDimension?: "conversationStart" | "evaluationCreatedDate" | "evaluationReleaseDate" | "eventTime";
  /**
   * Evaluation context Id
   */
  contextId?: string;
  /**
   * Behaves like a SQL GROUPBY. Allows for multiple levels of grouping as a list of dimensions. Partitions resulting aggregate computations into distinct named subgroups rather than across the entire result set as if it were one group.
   */
  groupBy?: string[];
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * Behaves like a SQL SELECT clause. Only named metrics will be retrieved.
   */
  metrics: string[];
  /**
   * Time zone context used to calculate response intervals (this allows resolving DST changes). The interval offset is used even when timeZone is specified. Default is UTC. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
}

export interface EvaluationCreateBody {
  /**
   * User ID of the agent (must be included for a successful request)
   */
  agent?: EvaluationCreateUser;
  agentHasRead?: boolean;
  answers?: EvaluationScoringSet;
  assignee?: EvaluationCreateUser;
  calibration?: EvaluationCreateCalibration;
  conversation?: EvaluationCreateConversation;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateAssigneeChanged?: string;
  evaluationContextId?: string;
  /**
   * Evaluation form used for evaluation (must be included for a successful request)
   */
  evaluationForm?: EvaluationCreateEvalForm;
  evaluationSource?: EvaluationSource;
  /**
   * User ID of the evaluator (must be included for a successful request)
   */
  evaluator?: EvaluationCreateUser;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  neverRelease?: boolean;
  queue?: EvaluationCreateQueue;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  releaseDate?: string;
  rescore?: boolean;
  /**
   * Allowed values: EMAIL
   */
  resourceType?: "EMAIL";
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Allowed values: PENDING, INPROGRESS, FINISHED, INREVIEW, RETRACTED
   */
  status?: "PENDING" | "INPROGRESS" | "FINISHED" | "INREVIEW" | "RETRACTED";
}

export interface EvaluationCreateCalibration {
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

export interface EvaluationCreateConversation {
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

export interface EvaluationCreateEvalForm {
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

export interface EvaluationCreateQueue {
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

export interface EvaluationCreateUser {
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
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
  /**
   * AI scoring settings for the evaluation form.
   * @readonly
   */
  aiScoring?: AiScoringSettings;
  contextId?: string;
  /**
   * The language dialect for this evaluation form. Supported dialects: ar, cs, da, de, en-US, es, fi, fr, fr-CA, he, hi, it, ja, ko, nl, no, pl, pt-BR, pt-PT, ru, sv, th, tr, uk, zh-CN, zh-TW
   */
  dialect?: string;
  /**
   * The division to which this entity belongs.
   */
  division?: WritableStarrableDivision;
  /**
   * The type of the evaluation form. Automated forms cannot have disputesEnabled or revisionsEnabled set to true in evaluationSettings.
   * Allowed values: Traditional, Automated
   */
  evaluationFormType?: "Traditional" | "Automated";
  /**
   * Settings for evaluations associated with this form
   */
  evaluationSettings?: EvaluationSettings;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The name of the form's most recently published version
   */
  latestVersionFormName?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  modifiedDate?: string;
  /**
   * The evaluation form name
   */
  name: string;
  published?: boolean;
  /**
   * A list of the published versions of this form. Not populated by default, its availability depends on the endpoint. Use the 'expand=publishHistory' query parameter to retrieve this data where applicable (refer to the endpoint description to see if it is applicable).
   */
  publishedVersions?: DomainEntityListingEvaluationForm;
  /**
   * A list of question groups
   */
  questionGroups: EvaluationQuestionGroup[];
  /**
   * Is this form redacted
   */
  redacted?: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface EvaluationFormAndScoringSet {
  answers?: EvaluationScoringSet;
  evaluationForm?: EvaluationForm;
}

export interface EvaluationFormDivisionView {
  /**
   * Unique Id for all versions of this form
   * @readonly
   */
  contextId: string;
  /**
   * The language dialect for this evaluation form. Supported dialects: ar, cs, da, de, en-US, es, fi, fr, fr-CA, he, hi, it, ja, ko, nl, no, pl, pt-BR, pt-PT, ru, sv, th, tr, uk, zh-CN, zh-TW
   */
  dialect?: string;
  /**
   * The division to which this entity belongs.
   */
  division?: WritableStarrableDivision;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Last modified date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  modifiedDate?: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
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
  /**
   * AI scoring settings for the evaluation form.
   * @readonly
   */
  aiScoring?: AiScoringSettings;
  contextId?: string;
  /**
   * The language dialect for this evaluation form. Supported dialects: ar, cs, da, de, en-US, es, fi, fr, fr-CA, he, hi, it, ja, ko, nl, no, pl, pt-BR, pt-PT, ru, sv, th, tr, uk, zh-CN, zh-TW
   */
  dialect?: string;
  /**
   * The division to which this entity belongs.
   */
  division?: WritableStarrableDivision;
  /**
   * The type of the evaluation form.
   * Allowed values: Traditional, Automated
   */
  evaluationFormType?: "Traditional" | "Automated";
  /**
   * Settings for evaluations associated with this form
   */
  evaluationSettings?: EvaluationSettings;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The name of the form's most recently published version
   */
  latestVersionFormName?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  modifiedDate?: string;
  /**
   * The evaluation form name
   */
  name: string;
  published?: boolean;
  /**
   * A list of the published versions of this form. Not populated by default, its availability depends on the endpoint. Use the 'expand=publishHistory' query parameter to retrieve this data where applicable (refer to the endpoint description to see if it is applicable).
   */
  publishedVersions?: DomainEntityListingEvaluationForm;
  /**
   * A list of question groups
   */
  questionGroups?: EvaluationQuestionGroup[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Mode for evaluation form weight
   * Allowed values: SCALED, OFF
   */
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
  /**
   * AI scoring settings for the evaluation form.
   * @readonly
   */
  aiScoring?: AiScoringSettings;
  contextId?: string;
  /**
   * The language dialect for this evaluation form. Supported dialects: ar, cs, da, de, en-US, es, fi, fr, fr-CA, he, hi, it, ja, ko, nl, no, pl, pt-BR, pt-PT, ru, sv, th, tr, uk, zh-CN, zh-TW
   */
  dialect?: string;
  /**
   * The division to which this entity belongs.
   */
  division?: WritableStarrableDivision;
  /**
   * The type of the evaluation form.
   * Allowed values: Traditional, Automated
   */
  evaluationFormType?: "Traditional" | "Automated";
  /**
   * Settings for evaluations associated with this form
   */
  evaluationSettings?: EvaluationSettings;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The name of the form's most recently published version
   */
  latestVersionFormName?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  modifiedDate?: string;
  published?: boolean;
  /**
   * A list of the published versions of this form. Not populated by default, its availability depends on the endpoint. Use the 'expand=publishHistory' query parameter to retrieve this data where applicable (refer to the endpoint description to see if it is applicable).
   */
  publishedVersions?: DomainEntityListingEvaluationForm;
  /**
   * A list of question groups
   */
  questionGroups?: EvaluationQuestionGroup[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Mode for evaluation form weight
   * Allowed values: SCALED, OFF
   */
  weightMode?: "SCALED" | "OFF";
}

export interface EvaluationQuestion {
  /**
   * Options from which to choose an answer for this question. Only used by Multiple Choice type questions.
   */
  answerOptions?: AnswerOption[];
  /**
   * Focus setting for automated scoring
   * Allowed values: FullInteraction, EvaluatedAgent
   */
  automatedScoringFocus?: "FullInteraction" | "EvaluatedAgent";
  commentsRequired?: boolean;
  /**
   * An identifier for this question that stays the same across versions of the form.
   * @readonly
   */
  contextId?: string;
  /**
   * The default selected answer for the question
   */
  defaultAnswer?: DefaultAnswer;
  helpText?: string;
  id?: string;
  isCritical?: boolean;
  isKill?: boolean;
  /**
   * Only used by Multiple Select type questions. A list of multiple choice questions representing selectable options.
   */
  multipleSelectOptionQuestions?: EvaluationQuestion[];
  naEnabled?: boolean;
  text?: string;
  /**
   * Allowed values: multipleChoiceQuestion, multipleSelectQuestion, freeTextQuestion, npsQuestion, readOnlyTextBlockQuestion
   */
  type?: "multipleChoiceQuestion" | "multipleSelectQuestion" | "freeTextQuestion" | "npsQuestion" | "readOnlyTextBlockQuestion";
  visibilityCondition?: VisibilityCondition;
}

export interface EvaluationQuestionGroup {
  /**
   * An identifier for this question group that stays the same across versions of the form.
   * @readonly
   */
  contextId?: string;
  /**
   * Default scoring settings for the questions within this question group.
   */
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
  /**
   * True when the evaluation is submitted with a question group that does not have any answers. Only allowed when naEnabled is true or if set by the system
   */
  markedNA?: boolean;
  /**
   * Maximum possible score of only the critical questions in the group
   */
  maxTotalCriticalScore?: number;
  /**
   * Maximum possible unweighted score of only the critical questions in the group
   */
  maxTotalCriticalScoreUnweighted?: number;
  /**
   * Maximum possible score of only the non critical questions in the group
   */
  maxTotalNonCriticalScore?: number;
  /**
   * Maximum possible unweighted score of only the non critical questions in the group
   */
  maxTotalNonCriticalScoreUnweighted?: number;
  /**
   * Maximum possible score of all questions in the group
   */
  maxTotalScore?: number;
  /**
   * Maximum possible unweighted score of all questions in the group
   */
  maxTotalScoreUnweighted?: number;
  questionGroupId?: string;
  questionScores?: EvaluationQuestionScore[];
  /**
   * If markedNA is true, systemMarkedNA indicates whether it was marked by a user or by the system due to visibility conditions. Always false if markedNA is false.
   */
  systemMarkedNA?: boolean;
  /**
   * Score of only the critical questions in the group
   */
  totalCriticalScore?: number;
  /**
   * Unweighted score of only the critical questions in the group
   */
  totalCriticalScoreUnweighted?: number;
  /**
   * Score of only the non critical questions in the group
   */
  totalNonCriticalScore?: number;
  /**
   * Unweighted score of only the non critical questions in the group
   */
  totalNonCriticalScoreUnweighted?: number;
  /**
   * Score of all questions in the group
   */
  totalScore?: number;
  /**
   * Unweighted score of all questions in the group
   */
  totalScoreUnweighted?: number;
}

export interface EvaluationQuestionScore {
  /**
   * Suggested AI answer
   * @readonly
   */
  aiAnswer?: AiAnswer;
  answerId?: string;
  /**
   * AnswerId found with evaluation assistance conditions
   */
  assistedAnswerId?: string;
  /**
   * Automated answer selected by the system
   * @readonly
   */
  automatedAnswer?: AutomatedAnswer;
  /**
   * Comments from the evaluator specific to this question
   */
  comments?: string;
  /**
   * Applicable only on fatal questions. Indicates that the answer selected was not the highest score available for the question
   */
  failedKillQuestion?: boolean;
  /**
   * True when the evaluation is submitted with a question that does not have an answer. Only allowed when naEnabled is true or if set by the system
   */
  markedNA?: boolean;
  /**
   * Only applicable to Multiple Select questions. Scores corresponding to the options of Multiple Select questions.
   */
  multipleSelectQuestionOptionScores?: EvaluationQuestionScore[];
  questionId?: string;
  /**
   * Unweighted score of the question
   */
  score?: number;
  /**
   * If markedNA is true, systemMarkedNA indicates whether it was marked by a user or by the system due to visibility conditions. Always false if markedNA is false.
   */
  systemMarkedNA?: boolean;
}

export interface EvaluationReference {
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

export interface EvaluationResponse {
  agent?: User;
  agentHasRead?: boolean;
  /**
   * AI scoring details for the evaluation.
   * @readonly
   */
  aiScoring?: AiScoring;
  answers?: EvaluationScoringSet;
  /**
   * Set to false to unassign the evaluation. This cannot be set to false when assignee is also set.
   */
  assigned?: boolean;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  assignedDate?: string;
  assignee?: User;
  /**
   * Indicates whether an assignee is applicable for the evaluation. Set to false when assignee is not applicable.
   */
  assigneeApplicable?: boolean;
  /**
   * List of user authorized actions on evaluation. Possible values: assign, edit, editScore, editAgentSignoff, delete, release, viewAudit
   */
  authorizedActions?: string[];
  calibration?: AddressableEntityRef;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  changedDate?: string;
  conversation?: ConversationReference;
  /**
   * Date of conversation. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  conversationDate?: string;
  /**
   * End date of conversation if it had completed before evaluation creation. Null if created before the conversation ended. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  conversationEndDate?: string;
  /**
   * Date the first version of this evaluation was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  createdDate?: string;
  /**
   * Date when the assignee was last changed. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateAssigneeChanged?: string;
  /**
   * Is true when the evaluation review was declined
   */
  declinedReview?: boolean;
  /**
   * The number of times this evaluation has been disputed
   * @readonly
   */
  disputeCount?: number;
  /**
   * Evaluation is assigned in the following division(s).
   * @readonly
   */
  divisionIds?: string[];
  /**
   * The shared id for different versions of an evaluation
   */
  evaluationContextId?: string;
  /**
   * Evaluation form used for evaluation.
   */
  evaluationForm?: EvaluationFormResponse;
  /**
   * The source that created the evaluation.
   * @readonly
   */
  evaluationSource?: EvaluationSource;
  evaluator?: User;
  /**
   * Is true when evaluation assistance didn't execute successfully
   */
  hasAssistanceFailed?: boolean;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  isScoringIndex?: boolean;
  /**
   * List of different communication types used in conversation.
   */
  mediaType?: string[];
  name?: string;
  /**
   * Signifies if the evaluation is never to be released. This cannot be set true if release date is also set.
   */
  neverRelease?: boolean;
  queue?: Queue;
  /**
   * Is only true when the user making the request does not have sufficient permissions to see evaluation
   */
  redacted?: boolean;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  releaseDate?: string;
  /**
   * Is only true when evaluation is re-scored.
   */
  rescore?: boolean;
  /**
   * Only used for email evaluations. Will be null for all other evaluations.
   */
  resourceId?: string;
  /**
   * The type of resource. Only used for email evaluations. Will be null for evaluations on all other resources.
   * Allowed values: EMAIL
   */
  resourceType?: "EMAIL";
  /**
   * The previous evaluation version
   */
  retractedEvaluation?: EvaluationReference;
  /**
   * Date of when evaluation revision is created. Null if there is no revision. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  revisionCreatedDate?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Allowed values: PENDING, INPROGRESS, FINISHED, INREVIEW, RETRACTED
   */
  status?: "PENDING" | "INPROGRESS" | "FINISHED" | "INREVIEW" | "RETRACTED";
  /**
   * Date the evaluation was last submitted. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  submittedDate?: string;
  /**
   * Indicates whether the evaluation was submitted by a system
   * @readonly
   */
  systemSubmitted?: boolean;
  /**
   * The evaluation version number
   * @readonly
   */
  version?: number;
  /**
   * List of all versions of the evaluation
   * @readonly
   */
  versionHistory?: PagelessDomainEntityListingEvaluationVersion;
}

export interface EvaluationScoringSet {
  /**
   * Comments from the agent while reviewing evaluation results
   */
  agentComments?: string;
  /**
   * Indicates that at least one fatal question was answered without having the highest score available for the question
   */
  anyFailedKillQuestions?: boolean;
  /**
   * Overall comments from the evaluator
   */
  comments?: string;
  /**
   * Maximum total raw score for the critical questions. Raw score is the actual point values before applying weights or percentages.
   */
  maxTotalRawCriticalScore?: number;
  /**
   * Maximum total raw score for all questions. Raw score is the actual point values before applying weights or percentages.
   */
  maxTotalRawScore?: number;
  /**
   * Overall private comments from the evaluator
   */
  privateComments?: string;
  questionGroupScores?: EvaluationQuestionGroupScore[];
  /**
   * Score of only the critical questions
   */
  totalCriticalScore?: number;
  /**
   * Score of only the non-critical questions
   */
  totalNonCriticalScore?: number;
  /**
   * Score of all questions
   */
  totalScore?: number;
  /**
   * List of topics found within the conversation's transcripts
   */
  transcriptTopics?: TranscriptTopic[];
}

export interface EvaluationSearchAggregationBucket {
  /**
   * Average value in the aggregation
   */
  average?: number;
  /**
   * Count of documents
   */
  count?: number;
  /**
   * Number of documents in this bucket
   */
  documentCount?: number;
  /**
   * Lower bound for range buckets
   */
  from?: number;
  /**
   * The key for this bucket
   */
  key?: string;
  /**
   * The key as a string representation
   */
  keyAsString?: string;
  /**
   * Numeric key value for date histograms
   */
  keyValue?: number;
  /**
   * Maximum value in the aggregation
   */
  maximum?: number;
  /**
   * Minimum value in the aggregation
   */
  minimum?: number;
  /**
   * Nested sub-aggregations
   */
  subAggregations?: Record<string, EvaluationSearchAggregationResponse>;
  /**
   * Sum of values in the aggregation
   */
  sum?: number;
  /**
   * Upper bound for range buckets
   */
  to?: number;
  /**
   * Simple aggregation value
   */
  value?: number;
}

export interface EvaluationSearchAggregationDTO {
  /**
   * The calendar interval for date histogram aggregations
   */
  calendarInterval?: string;
  /**
   * The field to aggregate on.ALLOWED FIELDS BY AGGREGATION TYPE:TERM/COUNT: evaluationStatus, aiScoringFailureType, questionAiAnswerFailureType,TERM: formId, formIdReleased, contextId, questionGroupId, questionId, questionAnswerId, released, questionGroupMarkedNA, questionMarkedNA, questionAiScored, questionEaScored, agentId, evaluatorId,SUM/AVERAGE/STATS/RANGE: totalScore, totalCriticalScore, questionGroupScorePercentage,criticalQuestionGroupScorePercentage, questionScore,SUM: disputeCount, rescoreCount, eaSuggestionCount, eaAcceptedSuggestionCount,aiSuggestionCount, aiAcceptedSuggestionCount,DATE_HISTOGRAM: conversationDate, createdDate, submittedDate, releaseDate
   * Allowed values: formId, formIdReleased, agentId, evaluatorId, contextId, questionGroupId, questionId, questionAnswerId, evaluationStatus, aiScoringFailureType, questionAiAnswerFailureType, released, questionGroupMarkedNA, questionMarkedNA, questionAiScored, questionEaScored, totalScore, totalCriticalScore, questionGroupScorePercentage, criticalQuestionGroupScorePercentage, questionGroupScore, criticalQuestionGroupScore, questionScore, disputeCount, rescoreCount, eaSuggestionCount, eaAcceptedSuggestionCount, aiSuggestionCount, aiAcceptedSuggestionCount, conversationDate, createdDate, submittedDate, releaseDate
   */
  field: string;
  /**
   * The format for date histogram aggregations
   */
  format?: string;
  /**
   * The name of the aggregation
   */
  name: string;
  /**
   * The ranges for range aggregations
   */
  ranges?: QueryApiSearchAggregationRange[];
  /**
   * The size limit for term aggregations, 100 size limit for all fields
   */
  size?: number;
  /**
   * Sub-aggregations to be computed within this aggregation
   */
  subAggregations?: EvaluationSearchSubAggregationDTO[];
  /**
   * The Type of Aggregation to Perform
   * Allowed values: TERM, STATS, SUM, COUNT, AVERAGE, RANGE, DATE_HISTOGRAM
   */
  type: "TERM" | "STATS" | "SUM" | "COUNT" | "AVERAGE" | "RANGE" | "DATE_HISTOGRAM";
}

export interface EvaluationSearchAggregationResponse {
  /**
   * Average value
   */
  average?: number;
  /**
   * List of aggregation buckets
   */
  buckets?: EvaluationSearchAggregationBucket[];
  /**
   * Count of documents
   */
  count?: number;
  /**
   * Upper bound estimate of the error in document count for this aggregation
   */
  documentCountErrorUpperBound?: number;
  /**
   * Maximum value
   */
  maximum?: number;
  /**
   * Minimum value
   */
  minimum?: number;
  /**
   * Total Sum
   */
  sum?: number;
  /**
   * Total document count for buckets not included in the response due to size limits
   */
  sumOtherDocumentCount?: number;
  /**
   * Simple aggregation value (for SUM, COUNT, AVERAGE, etc.)
   */
  value?: number;
}

export interface EvaluationSearchCriteriaDTO {
  /**
   * The end value of the range. This field is used for range search types. Date values must be in the format yyyy-MM-dd'T'HH:mm:ss.SSS'Z'.
   */
  endValue?: string;
  /**
   * Field name to search against
   * Allowed values: evaluationId, conversationId, contextId, formId, evaluationStatus, queueId, agentTeamId, divisionId, agentId, evaluatorId, assigneeId, totalScore, totalCriticalScore, conversationDate, createdDate, submittedDate, releaseDate, released, mediaType, questionGroupId, questionGroupMarkedNA, questionGroupScore, criticalQuestionGroupScore, questionGroupScorePercentage, criticalQuestionGroupScorePercentage, questionId, questionAnswerId, questionScore, questionMarkedNA, failedKillQuestion
   */
  field: string;
  /**
   * How to apply this search criteria against other criteria
   * Allowed values: AND, NOT
   */
  operator?: "AND" | "NOT";
  /**
   * The start value of the range. This field is used for range search types. Date values must be in the format yyyy-MM-dd'T'HH:mm:ss.SSS'Z'.
   */
  startValue?: string;
  /**
   * The type of query Operation to Perform
   * Allowed values: EXACT, DATE_RANGE, GREATER_THAN, GREATER_THAN_EQUAL_TO, LESS_THAN, LESS_THAN_EQUAL_TO, RANGE, REQUIRED_FIELDS
   */
  type: "EXACT" | "DATE_RANGE" | "GREATER_THAN" | "GREATER_THAN_EQUAL_TO" | "LESS_THAN" | "LESS_THAN_EQUAL_TO" | "RANGE" | "REQUIRED_FIELDS";
  /**
   * A value for the search to match against
   */
  value?: string;
  /**
   * A list of values for the search to match against. Only for Type: EXACT
   */
  values?: string[];
}

export interface EvaluationSearchItemResponse {
  agent?: User;
  agentHasRead?: boolean;
  /**
   * AI scoring details for the evaluation.
   * @readonly
   */
  aiScoring?: AiScoring;
  answers?: EvaluationScoringSet;
  /**
   * Set to false to unassign the evaluation. This cannot be set to false when assignee is also set.
   */
  assigned?: boolean;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  assignedDate?: string;
  assignee?: User;
  /**
   * Indicates whether an assignee is applicable for the evaluation. Set to false when assignee is not applicable.
   */
  assigneeApplicable?: boolean;
  /**
   * List of user authorized actions on evaluation. Possible values: assign, edit, editScore, editAgentSignoff, delete, release, viewAudit
   */
  authorizedActions?: string[];
  calibration?: AddressableEntityRef;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  changedDate?: string;
  conversation?: ConversationReference;
  /**
   * Date of conversation. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  conversationDate?: string;
  /**
   * End date of conversation if it had completed before evaluation creation. Null if created before the conversation ended. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  conversationEndDate?: string;
  /**
   * Date the first version of this evaluation was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  createdDate?: string;
  /**
   * Date when the assignee was last changed. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateAssigneeChanged?: string;
  /**
   * Is true when the evaluation review was declined
   */
  declinedReview?: boolean;
  /**
   * The number of times this evaluation has been disputed
   * @readonly
   */
  disputeCount?: number;
  /**
   * Evaluation is assigned in the following division(s).
   * @readonly
   */
  divisionIds?: string[];
  /**
   * The shared id for different versions of an evaluation
   */
  evaluationContextId?: string;
  /**
   * Evaluation form used for evaluation.
   */
  evaluationForm?: EvaluationFormSearchResponse;
  /**
   * The source that created the evaluation.
   * @readonly
   */
  evaluationSource?: EvaluationSource;
  evaluator?: User;
  /**
   * Is true when evaluation assistance didn't execute successfully
   */
  hasAssistanceFailed?: boolean;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  isScoringIndex?: boolean;
  /**
   * List of different communication types used in conversation.
   */
  mediaType?: string[];
  name?: string;
  /**
   * Signifies if the evaluation is never to be released. This cannot be set true if release date is also set.
   */
  neverRelease?: boolean;
  queue?: Queue;
  /**
   * Is only true when the user making the request does not have sufficient permissions to see evaluation
   */
  redacted?: boolean;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  releaseDate?: string;
  /**
   * Is only true when evaluation is re-scored.
   */
  rescore?: boolean;
  /**
   * Only used for email evaluations. Will be null for all other evaluations.
   */
  resourceId?: string;
  /**
   * The type of resource. Only used for email evaluations. Will be null for evaluations on all other resources.
   * Allowed values: EMAIL
   */
  resourceType?: "EMAIL";
  /**
   * The previous evaluation version
   */
  retractedEvaluation?: EvaluationReference;
  /**
   * Date of when evaluation revision is created. Null if there is no revision. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  revisionCreatedDate?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Allowed values: PENDING, INPROGRESS, FINISHED, INREVIEW, RETRACTED
   */
  status?: "PENDING" | "INPROGRESS" | "FINISHED" | "INREVIEW" | "RETRACTED";
  /**
   * Date the evaluation was last submitted. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  submittedDate?: string;
  /**
   * Indicates whether the evaluation was submitted by a system
   * @readonly
   */
  systemSubmitted?: boolean;
  /**
   * The evaluation version number
   * @readonly
   */
  version?: number;
  /**
   * List of all versions of the evaluation
   * @readonly
   */
  versionHistory?: PagelessDomainEntityListingEvaluationVersion;
}

export interface EvaluationSearchRequestDTO {
  /**
   * Aggregations to compute on the search results
   */
  aggregations?: EvaluationSearchAggregationDTO[];
  /**
   * The page of resources you want to retrieve
   * Minimum: 1
   */
  pageNumber: number;
  /**
   * The number of results per page. For aggregation requests, must be omitted or 0.
   * Minimum: 0
   * Maximum: 100
   */
  pageSize?: number;
  query: EvaluationSearchCriteriaDTO[];
  /**
   * The field in the resource that you want to sort the results by. Include with sortOrder.
   * Allowed values: conversationDate, createdDate, submittedDate, releaseDate
   */
  sortBy?: "conversationDate" | "createdDate" | "submittedDate" | "releaseDate";
  /**
   * The sort order for results. Include with sortBy.
   * Allowed values: ASC, DESC
   */
  sortOrder?: "ASC" | "DESC";
  /**
   * Filter for automated evaluations submitted by virtual supervisor. Defaults to false.
   */
  systemSubmitted?: boolean;
}

export interface EvaluationSearchResponse {
  /**
   * Aggregation results
   * @readonly
   */
  aggregations?: Record<string, EvaluationSearchAggregationResponse>;
  /**
   * Current page number for the returned records
   * @readonly
   */
  pageNumber?: number;
  /**
   * Number of records according to the page size
   * @readonly
   */
  pageSize?: number;
  /**
   * Results associated to the search response
   * @readonly
   */
  results?: EvaluationSearchItemResponse[];
}

export interface EvaluationSearchSubAggregationDTO {
  /**
   * The calendar interval for date histogram aggregations
   */
  calendarInterval?: string;
  /**
   * The field to aggregate on.ALLOWED FIELDS BY AGGREGATION TYPE:TERM/COUNT: evaluationStatus, aiScoringFailureType, questionAiAnswerFailureType,TERM: formId, formIdReleased, contextId, questionGroupId, questionId, questionAnswerId, released, questionGroupMarkedNA, questionMarkedNA, questionAiScored, questionEaScored, agentId, evaluatorId,SUM/AVERAGE/STATS/RANGE: totalScore, totalCriticalScore, questionGroupScorePercentage,criticalQuestionGroupScorePercentage, questionScore,SUM: disputeCount, rescoreCount, eaSuggestionCount, eaAcceptedSuggestionCount,aiSuggestionCount, aiAcceptedSuggestionCount,DATE_HISTOGRAM: conversationDate, createdDate, submittedDate, releaseDate
   * Allowed values: formId, formIdReleased, agentId, evaluatorId, contextId, questionGroupId, questionId, questionAnswerId, evaluationStatus, aiScoringFailureType, questionAiAnswerFailureType, released, questionGroupMarkedNA, questionMarkedNA, questionAiScored, questionEaScored, totalScore, totalCriticalScore, questionGroupScorePercentage, criticalQuestionGroupScorePercentage, questionGroupScore, criticalQuestionGroupScore, questionScore, disputeCount, rescoreCount, eaSuggestionCount, eaAcceptedSuggestionCount, aiSuggestionCount, aiAcceptedSuggestionCount, conversationDate, createdDate, submittedDate, releaseDate
   */
  field: string;
  /**
   * The format for date histogram aggregations
   */
  format?: string;
  /**
   * The name of the aggregation
   */
  name: string;
  /**
   * The ranges for range aggregations
   */
  ranges?: QueryApiSearchAggregationRange[];
  /**
   * The size limit for term aggregations, 100 size limit for all fields
   */
  size?: number;
  /**
   * Sub-aggregations to be computed within this aggregation
   */
  subAggregations?: EvaluationSearchSubAggregationDTO[];
  /**
   * The Type of Aggregation to Perform
   * Allowed values: TERM, STATS, SUM, COUNT, AVERAGE, RANGE, DATE_HISTOGRAM
   */
  type: "TERM" | "STATS" | "SUM" | "COUNT" | "AVERAGE" | "RANGE" | "DATE_HISTOGRAM";
}

export interface EvaluationSettings {
  /**
   * The maximum number of disputes allowed for an evaluation.
   */
  disputesAllowedPerEvaluation?: number;
  /**
   * A list of assignees responsible for handling each dispute. This list size needs to be equal to disputesAllowedPerEvaluation.
   */
  disputesAssignees?: EvaluationSettingsAssignee[];
  /**
   * Whether disputes are allowed for evaluations. Does not apply for calibration evaluations.
   */
  disputesEnabled?: boolean;
  /**
   * Whether revisions are allowed for evaluations. When enabled, rescoring creates a new version of the evaluation and retracts the existing evaluation version. Does not apply for calibration evaluations.
   */
  revisionsEnabled?: boolean;
}

export interface EvaluationSettingsAssignee {
  /**
   * The assignee type. Valid values: Original, Individual, None
   * Allowed values: Original, Individual, None
   */
  type?: "Original" | "Individual" | "None";
  /**
   * The user the dispute should be assigned to
   */
  user?: UserReferenceWithName;
}

export interface EvaluationSource {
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
  /**
   * Type of the evaluation source.
   * Allowed values: Policy, User, Unknown, Program
   */
  type?: "Policy" | "User" | "Unknown" | "Program";
}

export interface EvaluationVersion {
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

export interface EvaluatorActivity {
  evaluator?: User;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  numCalibrationsAssigned?: number;
  numCalibrationsCompleted?: number;
  numCalibrationsStarted?: number;
  numEvaluationsAssigned?: number;
  numEvaluationsCompleted?: number;
  numEvaluationsStarted?: number;
  numEvaluationsWithoutViewPermission?: number;
  /**
   * The URI for this object
   * @readonly
   */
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
  /**
   * Allowed values: TIMEOUT_SECONDS
   */
  type?: "TIMEOUT_SECONDS";
}

export interface FlowDiagnosticInfo {
  /**
   * The step number of the survey invite flow where the error occurred.
   */
  lastActionId?: number;
}

export interface Geolocation {
  city?: string;
  country?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  latitude?: number;
  locations?: LocationDefinition[];
  longitude?: number;
  name?: string;
  /**
   * A boolean used to tell whether or not to set this geolocation client as the primary on a PATCH
   */
  primary?: boolean;
  region?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * A string used to describe the type of client the geolocation is being updated from e.g. ios, android, web, etc.
   */
  type?: string;
}

export interface Group {
  addresses?: GroupContact[];
  /**
   * Allow calls to be placed to this group.
   */
  callsEnabled?: boolean;
  /**
   * Last modified date/time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  description?: string;
  /**
   * Email address for the group.
   */
  email?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  images?: Image[];
  /**
   * Allow owners to be included as members of the group
   */
  includeOwners?: boolean;
  /**
   * Number of members.
   * @readonly
   */
  memberCount?: number;
  /**
   * The group name.
   */
  name: string;
  /**
   * Owners of the group
   */
  owners?: User[];
  /**
   * Allow roles to be assigned to this group
   */
  rolesEnabled?: boolean;
  /**
   * Are membership rules visible to the person requesting to view the group
   */
  rulesVisible: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Active, inactive, or deleted state.
   * Allowed values: active, inactive, deleted
   * @readonly
   */
  state?: "active" | "inactive" | "deleted";
  /**
   * Type of group.
   * Allowed values: official, social
   */
  type: "official" | "social";
  /**
   * Current version for this resource.
   * @readonly
   */
  version?: number;
  /**
   * Who can view this group
   * Allowed values: public, owners, members
   */
  visibility: "public" | "owners" | "members";
}

export interface GroupContact {
  /**
   * Phone number for this contact type
   */
  address: string;
  /**
   * Formatted version of the address property
   * @readonly
   */
  display?: string;
  /**
   * Extension is set if the number is e164 valid
   */
  extension?: string;
  /**
   * Media type of the address
   * Allowed values: PHONE
   */
  mediaType: "PHONE";
  /**
   * Contact type of the address
   * Allowed values: GROUPRING, GROUPPHONE
   */
  type: "GROUPRING" | "GROUPPHONE";
}

export interface Image {
  imageUri?: string;
  /**
   * Height and/or width of image. ex: 640x480 or x128
   */
  resolution?: string;
}

export interface InactivityTimeoutSettings {
  /**
   * Action to take when timeout occurs
   * Allowed values: DISCONNECT, SEND_TO_ARCHITECT_FLOW
   */
  actionType?: "DISCONNECT" | "SEND_TO_ARCHITECT_FLOW";
  /**
   * Flow ID for architect flow action
   */
  flowId?: DomainEntityRef;
  /**
   * Timeout in seconds for inactivity on the interaction
   */
  timeoutSeconds?: number;
}

export interface InboundRoute {
  /**
   * Control if multiple actions are allowed on this route. When true the disconnect has to be done manually. When false a conversation will be disconnected by the system after every action
   */
  allowMultipleActions?: boolean;
  /**
   * The recipients that should be automatically blind copied on outbound emails associated with this InboundRoute.
   */
  autoBcc?: EmailAddress[];
  /**
   * The flow to use for processing the email.
   */
  flow?: DomainEntityRef;
  /**
   * The sender email to use for outgoing replies.
   */
  fromEmail?: string;
  /**
   * The sender name to use for outgoing replies.
   */
  fromName: string;
  /**
   * The configuration to indicate how the history of a conversation has to be included in a draft
   * Allowed values: Include, Exclude, Optional
   */
  historyInclusion?: "Include" | "Exclude" | "Optional";
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The language to use for routing.
   */
  language?: DomainEntityRef;
  /**
   * Integration Folder routed to this route
   */
  mailboxFolders?: string[];
  name?: string;
  /**
   * The search pattern that the mailbox name should match.
   */
  pattern: string;
  /**
   * The priority to use for routing.
   */
  priority?: number;
  /**
   * The queue to route the emails to.
   */
  queue?: DomainEntityRef;
  /**
   * The route to use for email replies.
   */
  replyEmailAddress?: QueueEmailAddress;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The configuration for the canned response signature that will be appended to outbound emails sent via this route
   */
  signature?: Signature;
  /**
   * The skills to use for routing.
   */
  skills?: DomainEntityRef[];
  /**
   * The flow to use for processing inbound emails that have been marked as spam.
   */
  spamFlow?: DomainEntityRef;
  /**
   * The status of the route.
   * Allowed values: Pending, Active, Removing, Error
   * @readonly
   */
  status?: "Pending" | "Active" | "Removing" | "Error";
}

export interface Location {
  /**
   * Users coordinates on the floorplan. Only used when floorplanImage is set
   */
  coordinates?: Record<string, number>;
  /**
   * Unique identifier for the location floorplan image
   * @readonly
   */
  floorplanId?: string;
  /**
   * Unique identifier for the location
   */
  id?: string;
  locationDefinition?: LocationDefinition;
  /**
   * Optional description on the users location
   */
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
  /**
   * Finished time of address verification process. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateFinished?: string;
  /**
   * Time started of address verification process. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateStarted?: string;
  /**
   * Third party service used for address verification
   */
  service?: string;
  /**
   * Status of address verification process
   * Allowed values: Pending, InProgress, Retry, Complete, Failed
   */
  status?: "Pending" | "InProgress" | "Retry" | "Complete" | "Failed";
}

export interface LocationDefinition {
  address?: LocationAddress;
  /**
   * Boolean field which states if the address has been stored for E911
   * @readonly
   */
  addressStored?: boolean;
  /**
   * Address verification information, retrieve dwith the ?expand=addressVerificationDetails query parameter
   * @readonly
   */
  addressVerificationDetails?: LocationAddressVerificationDetails;
  /**
   * Boolean field which states if the address has been verified as an actual address
   * @readonly
   */
  addressVerified?: boolean;
  /**
   * Site contact for the location entity
   */
  contactUser?: AddressableEntityRef;
  /**
   * Emergency number for the location entity
   */
  emergencyNumber?: LocationEmergencyNumber;
  /**
   * Floorplan images of the location entity, retrieved with ?expand=images query parameter
   * @readonly
   */
  floorplanImage?: LocationImage[];
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  images?: string;
  name?: string;
  /**
   * Notes for the location entity
   */
  notes?: string;
  /**
   * A list of ancestor IDs in order
   * @readonly
   */
  path?: string[];
  /**
   * Profile image of the location entity, retrieved with ?expand=images query parameter
   * @readonly
   */
  profileImage?: LocationImage[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Current state of the location entity
   * Allowed values: active, deleted
   */
  state?: "active" | "deleted";
  /**
   * Current version of the location entity, value to be supplied should be retrieved by a GET or on create/update response
   */
  version?: number;
}

export interface LocationEmergencyNumber {
  e164?: string;
  number?: string;
  /**
   * The type of emergency number.
   * Allowed values: default, elin
   */
  type?: "default" | "elin";
}

export interface LocationImage {
  imageUri?: string;
  /**
   * Height and/or width of image. ex: 640x480 or x128
   */
  resolution?: string;
}

export interface MediaSettings {
  /**
   * The alerting timeout for the media type, in seconds
   */
  alertingTimeoutSeconds?: number;
  /**
   * How long to play the alerting tone for an auto-answer interaction
   */
  autoAnswerAlertToneSeconds?: number;
  /**
   * Indicates if auto-answer is enabled for the given media type or subtype (default is false).  Subtype settings take precedence over media type settings.
   */
  enableAutoAnswer?: boolean;
  /**
   * How long to play the alerting tone for a manual-answer interaction
   */
  manualAnswerAlertToneSeconds?: number;
  /**
   * The targeted service level for the media type
   */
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
  /**
   * The division to which this entity belongs.
   */
  division?: WritableDivision;
  /**
   * The globally unique identifier for the object.
   */
  id?: string;
  /**
   * The number of members in this group
   * @readonly
   */
  memberCount?: number;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The group type
   * Allowed values: TEAM, GROUP, SKILLGROUP
   */
  type?: "TEAM" | "GROUP" | "SKILLGROUP";
}

export interface MessageInfo {
  /**
   * Key that can be used to localize the message.
   */
  localizableMessageCode?: string;
  /**
   * Description of the message.
   */
  message?: string;
  /**
   * Map with fields for variable replacement.
   */
  messageParams?: Record<string, string>;
  /**
   * Message with template fields for variable replacement.
   */
  messageWithParams?: string;
}

export interface MessageMediaSettings {
  /**
   * The alerting timeout for the media type, in seconds
   */
  alertingTimeoutSeconds?: number;
  /**
   * How long to play the alerting tone for an auto-answer interaction
   */
  autoAnswerAlertToneSeconds?: number;
  /**
   * Indicates if auto-answer is enabled for the given media type or subtype (default is false).  Subtype settings take precedence over media type settings.
   */
  enableAutoAnswer?: boolean;
  /**
   * Indicates if inactivity timeout is enabled for all subtypes.
   */
  enableInactivityTimeout?: boolean;
  /**
   * Inactivity timeout settings for messages
   */
  inactivityTimeoutSettings?: InactivityTimeoutSettings;
  /**
   * How long to play the alerting tone for a manual-answer interaction
   */
  manualAnswerAlertToneSeconds?: number;
  /**
   * The targeted service level for the media type
   */
  serviceLevel?: ServiceLevel;
  /**
   * Map of media subtype to media subtype specific settings.
   */
  subTypeSettings?: Record<string, MessageSubtypeSettings>;
}

export interface MessageSubtypeSettings {
  /**
   * Indicates if auto-answer is enabled for the given media type or subtype (default is false).  Subtype settings take precedence over media type settings.
   */
  enableAutoAnswer?: boolean;
  /**
   * Indicates if inactivity timeout is enabled for the given subtype.
   */
  enableInactivityTimeout?: boolean;
}

export interface OAuthLastTokenIssued {
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateIssued?: string;
}

export interface OutOfOffice {
  active?: boolean;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endDate?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  indefinite?: boolean;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startDate?: string;
  user?: User;
}

export interface Page {
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  createdDate?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  modifiedDate?: string;
  name?: string;
  properties?: Record<string, Record<string, unknown>>;
  rootContainer?: Record<string, Record<string, unknown>>;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  versionId?: string;
}

export interface PagelessDomainEntityListingEvaluationVersion {
  entities?: EvaluationVersion[];
  selfUri?: string;
  total?: number;
}

export interface PresenceDefinition {
  /**
   * description
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  systemPresence?: string;
}

export interface PropertyChange {
  /**
   * New values for the property.
   */
  newValues?: string[];
  /**
   * Previous values for the property.
   */
  oldValues?: string[];
  /**
   * The property that was changed
   */
  property?: string;
}

export interface PublishForm {
  /**
   * Unique Id for this version of this form
   */
  id: string;
  /**
   * Is this form published
   */
  published: boolean;
}

export interface QMAuditQueryRequest {
  /**
   * List of filters for the query.
   */
  filters: QualityAuditQueryFilter[];
  /**
   * Date and time range of data to query. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * Sort parameter for the query.
   */
  sort?: AuditQuerySort[];
}

export interface QualityAuditLogMessage {
  /**
   * Action that took place.
   * Allowed values: Read, Create, Update, Delete, Abandon, Archive, Export, Download, RestoreRequest, RestoreComplete, ApplyProtection, RevokeProtection, UpdateRetention, Start, Stop, VideoConsentGranted, VideoConsentDenied, VideoConsentNotCollected
   */
  action?: string;
  /**
   * Client associated with this audit message.
   */
  client?: AddressableEntityRef;
  /**
   * Additional context for this message.
   */
  context?: Record<string, string>;
  /**
   * Entity that was impacted.
   */
  entity?: DomainEntityRef;
  /**
   * Type of the entity that was impacted.
   * Allowed values: Recording, Evaluation, Calibration, Annotation, ScreenRecording, Survey, SnippetRecording, ScreenMonitoring
   */
  entityType?: "Recording" | "Evaluation" | "Calibration" | "Annotation" | "ScreenRecording" | "Survey" | "SnippetRecording" | "ScreenMonitoring";
  /**
   * Date and time of when the audit message was logged. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  eventDate?: string;
  /**
   * Id of the audit message.
   */
  id?: string;
  /**
   * The level of this audit message.
   * Allowed values: User, System, GENESYS_INTERNAL
   */
  level?: "User" | "System" | "GENESYS_INTERNAL";
  /**
   * Message describing the event being audited.
   */
  messageInfo?: MessageInfo;
  /**
   * List of properties that were changed and changes made to those properties.
   */
  propertyChanges?: PropertyChange[];
  /**
   * List of IP addresses of systems that originated or handled the request.
   */
  remoteIps?: string[];
  /**
   * Name of the service that logged this audit message.
   * Allowed values: RecordingService, RecordingPlaybackService, QualityService, HorusService
   */
  serviceName?: "RecordingService" | "RecordingPlaybackService" | "QualityService" | "HorusService";
  /**
   * The status of the action of this audit message.
   * Allowed values: Success, Failure, Warning
   */
  status?: "Success" | "Failure" | "Warning";
  /**
   * User associated with this audit message.
   */
  user?: DomainEntityRef;
  /**
   * Home Organization Id associated with this audit message.
   */
  userHomeOrgId?: string;
  /**
   * Trustee Organization Id if this audit message is from trustee access.
   */
  userTrusteeOrgId?: string;
}

export interface QualityAuditQueryExecutionResultsResponse {
  /**
   * Optional cursor to indicate where to resume the results.
   */
  cursor?: string;
  /**
   * List of audit messages.
   */
  entities?: QualityAuditLogMessage[];
  /**
   * Id of the audit query execution request.
   */
  id?: string;
  /**
   * Number of results in a page.
   */
  pageSize?: number;
}

export interface QualityAuditQueryExecutionStatusResponse {
  /**
   * Start date and time of the audit query execution. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateStart?: string;
  /**
   * Filters for the audit query.
   */
  filters?: QualityAuditQueryFilter[];
  /**
   * Id of the audit query execution request.
   */
  id?: string;
  /**
   * Interval for the audit query. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval?: string;
  /**
   * Sort parameter for the audit query.
   */
  sort?: AuditQuerySort[];
  /**
   * Status of the audit query execution request.
   * Allowed values: Queued, Running, Succeeded, Failed, Cancelled
   */
  state?: "Queued" | "Running" | "Succeeded" | "Failed" | "Cancelled";
}

export interface QualityAuditQueryFilter {
  /**
   * Name of the property to filter.
   * Allowed values: UserId, TrusteeOrganizationId, TrusteeOnlyAudits, ClientId, Action, EntityType, EntityId, ConversationId, ServiceName
   */
  property: "UserId" | "TrusteeOrganizationId" | "TrusteeOnlyAudits" | "ClientId" | "Action" | "EntityType" | "EntityId" | "ConversationId" | "ServiceName";
  /**
   * Value of the property to filter.
   */
  value: string;
}

export interface QueryApiSearchAggregationRange {
  from?: number;
  to?: number;
}

export interface QuestionGroupSettings {
  /**
   * The context id of the question group in the form.
   */
  questionGroupContextId?: string;
  questionSettings?: QuestionSettings[];
}

export interface QuestionSettings {
  /**
   * The context id of the question in the group
   */
  questionContextId?: string;
  settings?: AiScoringSetting;
}

export interface Queue {
  /**
   * The ACW settings for the queue.
   */
  acwSettings?: AcwSettings;
  /**
   * The Agent Owned Routing settings for the queue
   */
  agentOwnedRouting?: AgentOwnedRouting;
  /**
   * Specifies whether the configured whisper should play for all ACD calls, or only for those which are auto-answered.
   */
  autoAnswerOnly?: boolean;
  /**
   * The bullseye settings for the queue.
   */
  bullseye?: Bullseye;
  /**
   * The name to use for caller identification for outbound calls from this queue.
   */
  callingPartyName?: string;
  /**
   * The phone number to use for caller identification for outbound calls from this queue.
   */
  callingPartyNumber?: string;
  /**
   * Canned response library IDs and mode with which they are associated with the queue
   */
  cannedResponseLibraries?: CannedResponseLibraries;
  /**
   * The Conditional Group Activation settings for the queue.
   */
  conditionalGroupActivation?: ConditionalGroupActivation;
  /**
   * The Conditional Group Routing settings for the queue.
   */
  conditionalGroupRouting?: ConditionalGroupRouting;
  /**
   * The ID of the user that created the queue.
   */
  createdBy?: string;
  /**
   * The date the queue was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * The date of the last modification to the queue. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The canonical language code (e.g. en-US) used for the default media language on the queue.
   */
  defaultMediaLanguage?: string;
  /**
   * The default script Ids for the communication types.
   */
  defaultScripts?: Record<string, Script>;
  /**
   * The queue description.
   */
  description?: string;
  /**
   * The Direct Routing settings for the queue
   */
  directRouting?: DirectRouting;
  /**
   * The division to which this entity belongs.
   */
  division?: Division;
  /**
   * The in-queue flow to use for email conversations waiting in queue.
   */
  emailInQueueFlow?: DomainEntityRef;
  /**
   * Indicates whether audio monitoring is enabled for this queue.
   */
  enableAudioMonitoring?: boolean;
  /**
   * Indicates whether manual assignment is enabled for this queue.
   */
  enableManualAssignment?: boolean;
  /**
   * Indicates whether voice transcription is enabled for this queue.
   */
  enableTranscription?: boolean;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The number of joined members in the queue.
   * @readonly
   */
  joinedMemberCount?: number;
  /**
   * The Last Agent Routing Mode for the queue.
   * Allowed values: Disabled, QueueMembersOnly, AnyAgent
   */
  lastAgentRoutingMode?: "Disabled" | "QueueMembersOnly" | "AnyAgent";
  /**
   * The media settings for the queue.
   */
  mediaSettings?: QueueMediaSettings;
  /**
   * The total number of members in the queue.
   * @readonly
   */
  memberCount?: number;
  /**
   * The groups of agents associated with the queue, if any.  Queue membership will update to match group membership changes.
   */
  memberGroups?: MemberGroup[];
  /**
   * The in-queue flow to use for message conversations waiting in queue.
   */
  messageInQueueFlow?: DomainEntityRef;
  /**
   * The ID of the user that last modified the queue.
   */
  modifiedBy?: string;
  name?: string;
  /**
   * The audio to be played when calls on this queue are on hold. If not configured, the default on-hold music will play.
   */
  onHoldPrompt?: DomainEntityRef;
  /**
   * The default email address to use for outbound email from this queue.
   */
  outboundEmailAddress?: QueueEmailAddress;
  /**
   * The messaging addresses for the queue.
   */
  outboundMessagingAddresses?: QueueMessagingAddresses;
  /**
   * The ID of an associated external queue.
   */
  peerId?: string;
  /**
   * The in-queue flow to use for call conversations waiting in queue.
   */
  queueFlow?: DomainEntityRef;
  /**
   * The routing rules for the queue, used for Preferred Agent Routing.
   */
  routingRules?: RoutingRule[];
  /**
   * The Scoring Method for the queue.
   * Allowed values: TimestampAndPriority, PriorityOnly
   */
  scoringMethod?: "TimestampAndPriority" | "PriorityOnly";
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The skill evaluation method to use when routing conversations.
   * Allowed values: NONE, BEST, ALL
   */
  skillEvaluationMethod?: "NONE" | "BEST" | "ALL";
  /**
   * Indicates whether recording in-queue calls is suppressed for this queue.
   */
  suppressInQueueCallRecording?: boolean;
  /**
   * The number of user members (i.e., non-group members) in the queue.
   * @readonly
   */
  userMemberCount?: number;
  /**
   * The prompt used for whisper on the queue, if configured.
   */
  whisperPrompt?: DomainEntityRef;
}

export interface QueueEmailAddress {
  domain?: DomainEntityRef;
  route?: InboundRoute;
}

export interface QueueMediaSettings {
  /**
   * The queue media settings for call interactions.
   */
  call?: MediaSettings;
  /**
   * The queue media settings for callback interactions.
   */
  callback?: CallbackMediaSettings;
  /**
   * The queue media settings for chat interactions.
   */
  chat?: MediaSettings;
  /**
   * The queue media settings for email interactions.
   */
  email?: EmailMediaSettings;
  /**
   * The queue media settings for message interactions.
   */
  message?: MessageMediaSettings;
}

export interface QueueMessagingAddresses {
  openMessagingRecipient?: DomainEntityRef;
  smsAddress?: DomainEntityRef;
  whatsAppRecipient?: DomainEntityRef;
}

export interface QueueReference {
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

export interface ResourceConditionNode {
  /**
   * Allowed values: AND, OR
   */
  conjunction?: "AND" | "OR";
  operands?: ResourceConditionValue[];
  /**
   * Allowed values: EQ, IN, GE, GT, LE, LT
   */
  operator?: "EQ" | "IN" | "GE" | "GT" | "LE" | "LT";
  terms?: ResourceConditionNode[];
  variableName?: string;
}

export interface ResourceConditionValue {
  /**
   * Allowed values: SCALAR, VARIABLE, USER, QUEUE, TEAM
   */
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
  /**
   * The actions that will be performed just before moving conversations to the next bullseye ring.
   */
  actions?: Actions;
  /**
   * The conditions that will trigger conversations to move to the next bullseye ring.
   */
  expansionCriteria?: ExpansionCriterium[];
  /**
   * The groups of agents associated with the ring, if any.  Ring membership will update to match group membership changes.
   */
  memberGroups?: MemberGroup[];
}

export interface RoutingRule {
  /**
   * matching operator.  MEETS_THRESHOLD matches any agent with a score at or above the rule's threshold.  ANY matches all specified agents, regardless of score.
   * Allowed values: MEETS_THRESHOLD, ANY
   */
  operator?: "MEETS_THRESHOLD" | "ANY";
  /**
   * threshold required for routing attempt (generally an agent score).  may be null for operator ANY.
   */
  threshold?: number;
  /**
   * seconds to wait in this rule before moving to the next
   */
  waitSeconds?: number;
}

export interface RoutingStatus {
  /**
   * The timestamp when the agent went into this state. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startTime?: string;
  /**
   * Indicates the Routing State of the agent.  A value of OFF_QUEUE will be returned if the specified user does not exist.
   * Allowed values: OFF_QUEUE, IDLE, INTERACTING, NOT_RESPONDING, COMMUNICATING
   */
  status?: "OFF_QUEUE" | "IDLE" | "INTERACTING" | "NOT_RESPONDING" | "COMMUNICATING";
  /**
   * The userId of the agent
   */
  userId?: string;
}

export interface ScorableSurvey {
  answers?: SurveyScoringSet;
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
  /**
   * Allowed values: Pending, Sent, InProgress, Finished, OptOut, Error, Expired
   */
  status?: "Pending" | "Sent" | "InProgress" | "Finished" | "OptOut" | "Error" | "Expired";
  /**
   * Survey form used for this survey.
   */
  surveyForm?: SurveyForm;
}

export interface Script {
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  createdDate?: string;
  customActions?: Record<string, unknown>;
  /**
   * The division to which this entity belongs.
   */
  division?: Division;
  features?: Record<string, unknown>;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  modifiedDate?: string;
  name?: string;
  pages?: Page[];
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  publishedDate?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  startPageId?: string;
  startPageName?: string;
  variables?: Record<string, unknown>;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  versionDate?: string;
  versionId?: string;
}

export interface ServiceLevel {
  /**
   * Service Level target in milliseconds.
   */
  durationMs?: number;
  /**
   * The desired Service Level. A value between 0 and 1.
   */
  percentage?: number;
}

export interface Signature {
  /**
   * A toggle that defines if a signature is always included or only set on the first email in an email chain.
   */
  alwaysIncluded?: boolean;
  /**
   * The identifier referring to an email signature canned response.
   */
  cannedResponseId?: string;
  /**
   * A toggle to enable the signature on email send.
   */
  enabled?: boolean;
  /**
   * The configuration to indicate when the signature of a conversation has to be included
   * Allowed values: Draft, Send, SendOnce
   */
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
  /**
   * The team that the agent belongs to
   */
  agentTeam?: Team;
  answers?: SurveyScoringSet;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  completedDate?: string;
  conversation?: ConversationReference;
  /**
   * An Architect flow that executed in order to collect the answers for this survey.
   */
  flow?: AddressableEntityRef;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * True if any of the required questions for the survey form have not been answered. Null if survey is not finished.
   */
  missingRequiredAnswer?: boolean;
  name?: string;
  queue?: QueueReference;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Allowed values: Pending, Sent, InProgress, Finished, OptOut, Error, Expired
   */
  status?: "Pending" | "Sent" | "InProgress" | "Finished" | "OptOut" | "Error" | "Expired";
  /**
   * Additional information about what happened when the survey is in Error status.
   */
  surveyErrorDetails?: SurveyErrorDetails;
  /**
   * Survey form used for this survey.
   */
  surveyForm?: SurveyForm;
  /**
   * Type of the survey
   * Allowed values: Web, Voice, Message
   */
  surveyType?: "Web" | "Voice" | "Message";
}

export interface SurveyErrorDetails {
  /**
   * Additional information about any errors that occurred in the survey invite flow.
   */
  flowDiagnosticInfo?: FlowDiagnosticInfo;
  /**
   * An error code indicating the reason for the survey failure.
   */
  surveyErrorReason?: string;
}

export interface SurveyForm {
  /**
   * Unique Id for all versions of this form
   * @readonly
   */
  contextId: string;
  /**
   * Is this form disabled
   */
  disabled?: boolean;
  /**
   * The division to which this entity belongs.
   */
  division?: WritableStarrableDivision;
  /**
   * Markdown text for the bottom of the form.
   */
  footer?: string;
  /**
   * Markdown text for the top of the form.
   */
  header?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Language for survey viewer localization. Currently localized languages: da, de, en-US, es, fi, fr, it, ja, ko, nl, no, pl, pt-BR, sv, th, tr, zh-CH, zh-TW
   */
  language: string;
  /**
   * Last modified date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  modifiedDate?: string;
  /**
   * The survey form name
   */
  name: string;
  /**
   * Is this form published
   */
  published?: boolean;
  /**
   * List of published version of this form
   * @readonly
   */
  publishedVersions?: DomainEntityListingSurveyForm;
  /**
   * A list of question groups
   */
  questionGroups?: SurveyQuestionGroup[];
  /**
   * Is this form redacted
   */
  redacted?: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface SurveyFormAndScoringSet {
  answers?: SurveyScoringSet;
  surveyForm?: SurveyForm;
}

export interface SurveyFormDivisionView {
  /**
   * Unique Id for all versions of this form
   * @readonly
   */
  contextId: string;
  /**
   * The division to which this entity belongs.
   */
  division?: WritableStarrableDivision;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Language for survey viewer localization. Currently localized languages: da, de, en-US, es, fi, fr, it, ja, ko, nl, no, pl, pt-BR, sv, th, tr, zh-CH, zh-TW
   */
  language: string;
  /**
   * Last modified date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  modifiedDate?: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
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
  /**
   * Options from which to choose an answer for this question. Only used by Multiple Choice type questions.
   */
  answerOptions?: AnswerOption[];
  /**
   * An identifier for this question that stays the same across versions of the form.
   * @readonly
   */
  contextId?: string;
  /**
   * Prompt for details explaining the chosen NPS score. Used by NPS questions.
   */
  explanationPrompt?: string;
  helpText?: string;
  id?: string;
  /**
   * How many characters are allowed in the text response to this question. Used by NPS and Free Text question types.
   */
  maxResponseCharacters?: number;
  naEnabled?: boolean;
  text?: string;
  /**
   * Allowed values: multipleChoiceQuestion, multipleSelectQuestion, freeTextQuestion, npsQuestion, readOnlyTextBlockQuestion
   */
  type?: "multipleChoiceQuestion" | "multipleSelectQuestion" | "freeTextQuestion" | "npsQuestion" | "readOnlyTextBlockQuestion";
  visibilityCondition?: VisibilityCondition;
}

export interface SurveyQuestionGroup {
  /**
   * An identifier for this question group that stays the same across versions of the form.
   * @readonly
   */
  contextId?: string;
  id?: string;
  naEnabled?: boolean;
  name?: string;
  questions?: SurveyQuestion[];
  type?: string;
  visibilityCondition?: VisibilityCondition;
}

export interface SurveyQuestionGroupScore {
  /**
   * True when the evaluation is submitted with a question group that does not have any answers. Only allowed when naEnabled is true or if set by the system
   */
  markedNA?: boolean;
  /**
   * Maximum possible score of all questions in the group
   */
  maxTotalScore?: number;
  questionGroupId?: string;
  questionScores?: SurveyQuestionScore[];
  /**
   * If markedNA is true, systemMarkedNA indicates whether it was marked by a user or by the system due to visibility conditions. Always false if markedNA is false.
   */
  systemMarkedNA?: boolean;
  /**
   * Score of all questions in the group
   */
  totalScore?: number;
}

export interface SurveyQuestionScore {
  answerId?: string;
  /**
   * AnswerId found with evaluation assistance conditions
   */
  assistedAnswerId?: string;
  freeTextAnswer?: string;
  /**
   * True when the evaluation is submitted with a question that does not have an answer. Only allowed when naEnabled is true or if set by the system
   */
  markedNA?: boolean;
  npsScore?: number;
  npsTextAnswer?: string;
  questionId?: string;
  /**
   * Unweighted score of the question
   */
  score?: number;
  /**
   * If markedNA is true, systemMarkedNA indicates whether it was marked by a user or by the system due to visibility conditions. Always false if markedNA is false.
   */
  systemMarkedNA?: boolean;
}

export interface SurveyScoringSet {
  npsScore?: number;
  questionGroupScores?: SurveyQuestionGroupScore[];
  totalScore?: number;
}

export interface Team {
  /**
   * Last modified datetime. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Last modified datetime. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * Team information.
   */
  description?: string;
  /**
   * The division to which this entity belongs.
   */
  division?: WritableDivision;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Number of members in a team
   * @readonly
   */
  memberCount?: number;
  /**
   * The team name
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface TopicDuration {
  /**
   * The total duration of the topic phrase within the conversation
   * @readonly
   */
  totalMilliseconds?: number;
}

export interface TopicOffset {
  /**
   * Count of characters before the topic
   * @readonly
   */
  characterCount?: number;
  /**
   * Count of words before the topic
   * @readonly
   */
  wordCount?: number;
}

export interface TranscriptTopic {
  /**
   * The detection confidence of the topic.
   * @readonly
   */
  confidence?: number;
  duration?: TopicDuration;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The name of the object.
   * @readonly
   */
  name?: string;
  /**
   * Location of the phrase
   * @readonly
   */
  offset?: TopicOffset;
  /**
   * Location of the phrase in the recording in milliseconds
   * @readonly
   */
  recordingLocation?: number;
  /**
   * The start time of the topic phrase.
   * @readonly
   */
  startTimeMilliseconds?: number;
  /**
   * The phrase which detected the topic.
   * @readonly
   */
  topicPhrase?: string;
  /**
   * The transcript phrase which detected the topic.
   * @readonly
   */
  transcriptPhrase?: string;
}

export interface User {
  /**
   * acd auto answer
   */
  acdAutoAnswer?: boolean;
  /**
   * Email addresses and phone numbers for this user
   */
  addresses?: Contact[];
  /**
   * Roles and permissions assigned to the user
   * @readonly
   */
  authorization?: UserAuthorization;
  biography?: Biography;
  certifications?: string[];
  chat?: Chat;
  /**
   * Summary of conversion statistics for conversation types.
   * @readonly
   */
  conversationSummary?: UserConversationSummary;
  /**
   * The last time the user logged in using username and password. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateLastLogin?: string;
  /**
   * The date & time the user was sent their welcome email. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateWelcomeSent?: string;
  department?: string;
  /**
   * The division to which this entity belongs.
   */
  division?: Division;
  email?: string;
  employerInfo?: EmployerInfo;
  /**
   * Current geolocation position
   * @readonly
   */
  geolocation?: Geolocation;
  /**
   * The groups the user is a member of
   * @readonly
   */
  groups?: Group[];
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  images?: Image[];
  /**
   * Integration presence
   * @readonly
   */
  integrationPresence?: UserPresence;
  /**
   * preferred language by the user
   * @readonly
   */
  languagePreference?: string;
  /**
   * Routing (ACD) languages possessed by the user
   * @readonly
   */
  languages?: UserRoutingLanguage[];
  lastTokenIssued?: OAuthLastTokenIssued;
  /**
   * The user placement at each site location.
   * @readonly
   */
  locations?: Location[];
  manager?: User;
  name?: string;
  /**
   * Determine if out of office is enabled
   * @readonly
   */
  outOfOffice?: OutOfOffice;
  /**
   * Preferred full name of the agent
   */
  preferredName?: string;
  /**
   * Active presence
   * @readonly
   */
  presence?: UserPresence;
  /**
   * Auto populated from addresses.
   * @readonly
   */
  primaryContactInfo?: Contact[];
  /**
   * Profile skills possessed by the user
   * @readonly
   */
  profileSkills?: string[];
  /**
   * ACD routing status
   * @readonly
   */
  routingStatus?: RoutingStatus;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Routing (ACD) skills possessed by the user
   * @readonly
   */
  skills?: UserRoutingSkill[];
  /**
   * The current state for this user.
   * Allowed values: active, inactive, deleted
   * @readonly
   */
  state?: "active" | "inactive" | "deleted";
  /**
   * Effective, default, and last station information
   * @readonly
   */
  station?: UserStations;
  /**
   * The team the user is a member of
   * @readonly
   */
  team?: Team;
  title?: string;
  username?: string;
  /**
   * Required when updating a user, this value should be the current version of the user.  The current version can be obtained with a GET on the user before doing a PATCH.
   */
  version: number;
  /**
   * The WFM work plan bid rank settings for the user
   * @readonly
   */
  workPlanBidRanks?: WorkPlanBidRanks;
}

export interface UserAuthorization {
  /**
   * The policies configured for assigned permissions.
   * @readonly
   */
  permissionPolicies?: ResourcePermissionPolicy[];
  /**
   * A collection of the permissions granted by all assigned roles
   * @readonly
   */
  permissions?: string[];
  roles?: DomainRole[];
  /**
   * A collection of the roles the user is not using
   * @readonly
   */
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
  /**
   * The definition of the user's desired future presence
   * @readonly
   */
  futurePresenceDefinition?: PresenceDefinition;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  message?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  modifiedDate?: string;
  name?: string;
  presenceDefinition?: PresenceDefinition;
  /**
   * A boolean used to tell whether or not to set this presence source as the primary on a PATCH
   */
  primary?: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Deprecated - The sourceID field should be used as a replacement.
   */
  source?: string;
  /**
   * Represents the ID of a registered source
   */
  sourceId?: string;
}

export interface UserReferenceWithName {
  /**
   * The globally unique identifier for the object.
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
 * Represents an organization language assigned to a user. When assigning to a user specify the organization language id as the id.
 */
export interface UserRoutingLanguage {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * URI to the organization language used by this user language.
   * @readonly
   */
  languageUri?: string;
  name?: string;
  /**
   * A rating from 0.0 to 5.0 that indicates how fluent an agent is in a particular language. ACD interactions are routed to agents with higher proficiency ratings.
   */
  proficiency?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Activate or deactivate this routing language.
   * Allowed values: active, inactive, deleted
   */
  state?: "active" | "inactive" | "deleted";
}

/**
 * Represents an organization skill assigned to a user. When assigning to a user specify the organization skill id as the id.
 */
export interface UserRoutingSkill {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * A rating from 0.0 to 5.0 that indicates how adept an agent is at a particular skill. When "Best available skills" is enabled for a queue in Genesys Cloud, ACD interactions in that queue are routed to agents with higher proficiency ratings.
   */
  proficiency?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * URI to the organization skill used by this user skill.
   * @readonly
   */
  skillUri?: string;
  /**
   * Activate or deactivate this routing skill.
   * Allowed values: active, inactive, deleted
   */
  state?: "active" | "inactive" | "deleted";
}

export interface UserStation {
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  associatedDate?: string;
  associatedUser?: User;
  defaultUser?: User;
  /**
   * A globally unique identifier for this station
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * Provider-specific info for this station, e.g. { "edgeGroupId": "ffe7b15c-a9cc-4f4c-88f5-781327819a49" }
   */
  providerInfo?: Record<string, string>;
  type?: string;
  /**
   * The number of call appearances on the station.
   * @readonly
   */
  webRtcCallAppearances?: number;
}

export interface UserStations {
  /**
   * Current associated station for this user.
   * @readonly
   */
  associatedStation?: UserStation;
  /**
   * Default station to be used if not associated with a station.
   * @readonly
   */
  defaultStation?: UserStation;
  /**
   * The station where the user can be reached based on their default and associated station.
   * @readonly
   */
  effectiveStation?: UserStation;
  /**
   * Last associated station for this user.
   * @readonly
   */
  lastAssociatedStation?: UserStation;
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

export interface WorkPlanBidRanks {
  /**
   * Custom agent ranking metric that some customers can use.
   */
  biddingTieBreaker?: string;
  /**
   * The globally unique identifier for the user.
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Work plan bidding agent performance ranking. The range of values is between 0 and 9999.
   */
  workPlanBiddingPerformance?: number;
}

export interface WritableDivision {
  /**
   * The globally unique identifier for the object.
   */
  id?: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface WritableStarrableDivision {
  /**
   * The globally unique identifier for the object.
   */
  id?: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

/** Options for {@link deleteQualityCalibration}. */
export interface deleteQualityCalibrationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteQualityCalibration calls the DELETE /api/v2/quality/calibrations/{calibrationId} endpoint. Delete a calibration by id.
 */
export declare function deleteQualityCalibration(
  client: GenesysPKCEClient,
  calibrationId: string,
  calibratorId: string,
  options?: deleteQualityCalibrationOptions
): Promise<Calibration>;

/** Options for {@link deleteQualityConversationEvaluation}. */
export interface deleteQualityConversationEvaluationOptions {
  /**
   * evaluatorId, evaluationForm
   */
  expand?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteQualityConversationEvaluation calls the DELETE /api/v2/quality/conversations/{conversationId}/evaluations/{evaluationId} endpoint. Delete an evaluation
 */
export declare function deleteQualityConversationEvaluation(
  client: GenesysPKCEClient,
  conversationId: string,
  evaluationId: string,
  options?: deleteQualityConversationEvaluationOptions
): Promise<EvaluationResponse>;

/** Options for {@link deleteQualityForm}. */
export interface deleteQualityFormOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteQualityForm calls the DELETE /api/v2/quality/forms/{formId} endpoint. Delete an evaluation form.
 * @deprecated
 */
export declare function deleteQualityForm(
  client: GenesysPKCEClient,
  formId: string,
  options?: deleteQualityFormOptions
): Promise<void>;

/** Options for {@link deleteQualityFormsEvaluation}. */
export interface deleteQualityFormsEvaluationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteQualityFormsEvaluation calls the DELETE /api/v2/quality/forms/evaluations/{formId} endpoint. Delete an evaluation form.
 */
export declare function deleteQualityFormsEvaluation(
  client: GenesysPKCEClient,
  formId: string,
  options?: deleteQualityFormsEvaluationOptions
): Promise<void>;

/** Options for {@link deleteQualityFormsSurvey}. */
export interface deleteQualityFormsSurveyOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteQualityFormsSurvey calls the DELETE /api/v2/quality/forms/surveys/{formId} endpoint. Delete a survey form.
 */
export declare function deleteQualityFormsSurvey(
  client: GenesysPKCEClient,
  formId: string,
  options?: deleteQualityFormsSurveyOptions
): Promise<void>;

/** Options for {@link deleteQualityProgramAgentscoringrule}. */
export interface deleteQualityProgramAgentscoringruleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteQualityProgramAgentscoringrule calls the DELETE /api/v2/quality/programs/{programId}/agentscoringrules/{ruleId} endpoint. Delete an Agent Scoring Rule
 */
export declare function deleteQualityProgramAgentscoringrule(
  client: GenesysPKCEClient,
  programId: string,
  ruleId: string,
  options?: deleteQualityProgramAgentscoringruleOptions
): Promise<void>;

/** Options for {@link getQualityAgentsActivity}. */
export interface getQualityAgentsActivityOptions {
  /**
   * The total page size requested
   * Default: 25
   */
  pageSize?: number;
  /**
   * The page number requested
   * Default: 1
   */
  pageNumber?: number;
  /**
   * variable name requested to sort by
   */
  sortBy?: string;
  /**
   * variable name requested by expand list
   */
  expand?: string[];
  /**
   * next page token
   */
  nextPage?: string;
  /**
   * Previous page token
   */
  previousPage?: string;
  /**
   * Start time of agent activity based on assigned date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startTime?: string;
  /**
   * End time of agent activity based on assigned date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endTime?: string;
  /**
   * user id of agent requested
   */
  agentUserId?: string[];
  /**
   * user id of the evaluator
   */
  evaluatorUserId?: string;
  /**
   * name
   */
  name?: string;
  /**
   * group id
   */
  group?: string;
  /**
   * team id of agents requested
   */
  agentTeamId?: string;
  /**
   * shared id between form versions
   */
  formContextId?: string;
  /**
   * 'Legacy' fetches active and inactive users when evaluatorUserId or no user filters are supplied; otherwise fetches active users.
   * 'Any' fetches users of 'active', 'inactive' and 'deleted' states.
   * Allowed values: Any, Legacy
   * Default: Legacy
   */
  userState?: "Any" | "Legacy";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getQualityAgentsActivity calls the GET /api/v2/quality/agents/activity endpoint. Gets a list of Agent Activities
 * 
 * Each item on the list shows one agent's evaluation activity comprised of the number of evaluations and the highest, average, and lowest standard and critical scores, as well as a sub list showing the number and average score of evaluations for each evaluator for that agent.  evaluatorUserId, startTime, and endTime are all filtering criteria. If specified, the only evaluations used to compile the agent activity response will be ones that match the filtering criteria. agentUserId, name, group, and agentTeamId are all agent selection criteria. criteria.  If one or more agent selection criteria are specified, then the returned activity will include users that match the criteria even if those users did not have any agent activity or evaluations that do not match any filtering criteria.  If no agent selection criteria are specified but an evaluatorUserId is, then the returned activity will be only for those agents that had evaluations where the evaluator is the evaluatorUserId.  If no agent selection criteria are specified and no evaluatorUserId is specified, then the returned activity will be for all users
 */
export declare function getQualityAgentsActivity(
  client: GenesysPKCEClient,
  options?: getQualityAgentsActivityOptions
): Promise<AgentActivityEntityListing>;

/**
 * getQualityAgentsActivityAllPages calls the GET /api/v2/quality/agents/activity endpoint for every page and returns all entities. Gets a list of Agent Activities
 * 
 * Each item on the list shows one agent's evaluation activity comprised of the number of evaluations and the highest, average, and lowest standard and critical scores, as well as a sub list showing the number and average score of evaluations for each evaluator for that agent.  evaluatorUserId, startTime, and endTime are all filtering criteria. If specified, the only evaluations used to compile the agent activity response will be ones that match the filtering criteria. agentUserId, name, group, and agentTeamId are all agent selection criteria. criteria.  If one or more agent selection criteria are specified, then the returned activity will include users that match the criteria even if those users did not have any agent activity or evaluations that do not match any filtering criteria.  If no agent selection criteria are specified but an evaluatorUserId is, then the returned activity will be only for those agents that had evaluations where the evaluator is the evaluatorUserId.  If no agent selection criteria are specified and no evaluatorUserId is specified, then the returned activity will be for all users
 */
export declare function getQualityAgentsActivityAllPages(
  client: GenesysPKCEClient,
  options?: getQualityAgentsActivityOptions
): Promise<AgentActivity[]>;

/** Options for {@link getQualityCalibration}. */
export interface getQualityCalibrationOptions {
  /**
   * calibratorId
   */
  calibratorId?: string;
  /**
   * conversationId
   */
  conversationId?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getQualityCalibration calls the GET /api/v2/quality/calibrations/{calibrationId} endpoint. Get a calibration by id.  Requires either calibrator id or conversation id
 */
export declare function getQualityCalibration(
  client: GenesysPKCEClient,
  calibrationId: string,
  options?: getQualityCalibrationOptions
): Promise<Calibration>;

/** Options for {@link getQualityCalibrations}. */
export interface getQualityCalibrationsOptions {
  /**
   * The total page size requested
   * Default: 25
   */
  pageSize?: number;
  /**
   * The page number requested
   * Default: 1
   */
  pageNumber?: number;
  /**
   * variable name requested to sort by
   */
  sortBy?: string;
  /**
   * variable name requested by expand list
   */
  expand?: string[];
  /**
   * next page token
   */
  nextPage?: string;
  /**
   * Previous page token
   */
  previousPage?: string;
  /**
   * conversation id
   */
  conversationId?: string;
  /**
   * Beginning of the calibration query. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startTime?: string;
  /**
   * end of the calibration query. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endTime?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getQualityCalibrations calls the GET /api/v2/quality/calibrations endpoint. Get the list of calibrations
 * 
 * NOTE: The count for total and pageCount might not be accurate when querying for a large number of calibrations. nextUri, if present, will indicate that there are more calibrations to fetch.
 */
export declare function getQualityCalibrations(
  client: GenesysPKCEClient,
  calibratorId: string,
  options?: getQualityCalibrationsOptions
): Promise<CalibrationEntityListing>;

/**
 * getQualityCalibrationsAllPages calls the GET /api/v2/quality/calibrations endpoint for every page and returns all entities. Get the list of calibrations
 * 
 * NOTE: The count for total and pageCount might not be accurate when querying for a large number of calibrations. nextUri, if present, will indicate that there are more calibrations to fetch.
 */
export declare function getQualityCalibrationsAllPages(
  client: GenesysPKCEClient,
  calibratorId: string,
  options?: getQualityCalibrationsOptions
): Promise<Calibration[]>;

/** Options for {@link getQualityConversationEvaluation}. */
export interface getQualityConversationEvaluationOptions {
  /**
   * agent, assignee, evaluator, evaluationForm
   */
  expand?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getQualityConversationEvaluation calls the GET /api/v2/quality/conversations/{conversationId}/evaluations/{evaluationId} endpoint. Get an evaluation
 */
export declare function getQualityConversationEvaluation(
  client: GenesysPKCEClient,
  conversationId: string,
  evaluationId: string,
  options?: getQualityConversationEvaluationOptions
): Promise<EvaluationResponse>;

/** Options for {@link getQualityConversationSurveys}. */
export interface getQualityConversationSurveysOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getQualityConversationSurveys calls the GET /api/v2/quality/conversations/{conversationId}/surveys endpoint. Get the surveys for a conversation
 */
export declare function getQualityConversationSurveys(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getQualityConversationSurveysOptions
): Promise<Survey[]>;

/** Options for {@link getQualityConversationsAuditsQueryTransactionId}. */
export interface getQualityConversationsAuditsQueryTransactionIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getQualityConversationsAuditsQueryTransactionId calls the GET /api/v2/quality/conversations/audits/query/{transactionId} endpoint. Get status of audit query execution
 */
export declare function getQualityConversationsAuditsQueryTransactionId(
  client: GenesysPKCEClient,
  transactionId: string,
  options?: getQualityConversationsAuditsQueryTransactionIdOptions
): Promise<QualityAuditQueryExecutionStatusResponse>;

/** Options for {@link getQualityConversationsAuditsQueryTransactionIdResults}. */
export interface getQualityConversationsAuditsQueryTransactionIdResultsOptions {
  /**
   * Indicates where to resume query results (not required for first page)
   */
  cursor?: string;
  /**
   * Page size
   * Default: 25
   */
  pageSize?: number;
  /**
   * Which fields, if any, to expand
   * Allowed values: user
   */
  expand?: ("user")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getQualityConversationsAuditsQueryTransactionIdResults calls the GET /api/v2/quality/conversations/audits/query/{transactionId}/results endpoint. Get results of audit query
 */
export declare function getQualityConversationsAuditsQueryTransactionIdResults(
  client: GenesysPKCEClient,
  transactionId: string,
  options?: getQualityConversationsAuditsQueryTransactionIdResultsOptions
): Promise<QualityAuditQueryExecutionResultsResponse>;

/** Options for {@link getQualityEvaluationsQuery}. */
export interface getQualityEvaluationsQueryOptions {
  /**
   * The total page size requested
   * Default: 25
   */
  pageSize?: number;
  /**
   * The page number requested
   * Default: 1
   */
  pageNumber?: number;
  /**
   * variable name requested by expand list
   */
  expand?: string[];
  /**
   * Previous page token
   */
  previousPage?: string;
  /**
   * conversationId specified
   */
  conversationId?: string;
  /**
   * user id of the agent
   */
  agentUserId?: string;
  /**
   * team id of the agent
   */
  agentTeamId?: string;
  /**
   * evaluator user id
   */
  evaluatorUserId?: string;
  /**
   * assignee user id
   */
  assigneeUserId?: string;
  /**
   * queue id
   */
  queueId?: string;
  /**
   * start time of the evaluation query
   */
  startTime?: string;
  /**
   * end time of the evaluation query
   */
  endTime?: string;
  /**
   * shared id between form versions
   */
  formContextId?: string;
  evaluationState?: string[];
  /**
   * the evaluation has been released
   */
  isReleased?: boolean;
  /**
   * agent has the evaluation
   */
  agentHasRead?: boolean;
  /**
   * get the total scores for evaluations. NOTE: The answers will only be populated if this parameter is set to true in the request.
   */
  expandAnswerTotalScores?: boolean;
  /**
   * the maximum number of results to return
   */
  maximum?: number;
  /**
   * NOTE: Does not work when conversationId is supplied.
   */
  sortOrder?: string;
  /**
   * Allow returning an agent or evaluator user with a 'delete' status. Defaults to false.
   * Default: false
   */
  includeDeletedUsers?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getQualityEvaluationsQuery calls the GET /api/v2/quality/evaluations/query endpoint. Queries Evaluations and returns a paged list
 * 
 * Query params must include one of conversationId, evaluatorUserId, agentUserId or assigneeUserId. When querying by agentUserId (and not conversationId or evaluatorUserId), the results are sorted by release date. Evaluations set to 'Never Release' are omitted in this case. When querying by evaluatorUserId or conversationId (including when combined with agentUserId), the results are sorted by assigned date. NOTE: The count for total and pageCount might not be accurate when querying for a large number of evaluations. nextUri, if present, will indicate that there are more evaluations to fetch. The evaluation entities contained in the response might only contain a subset of all the properties listed below. It is often because a given property's value has not yet been populated or is not applicable in the current state of the evaluation. It might also be because the missing property in the response was not requested by the user.
 */
export declare function getQualityEvaluationsQuery(
  client: GenesysPKCEClient,
  options?: getQualityEvaluationsQueryOptions
): Promise<EvaluationEntityListing>;

/**
 * getQualityEvaluationsQueryAllPages calls the GET /api/v2/quality/evaluations/query endpoint for every page and returns all entities. Queries Evaluations and returns a paged list
 * 
 * Query params must include one of conversationId, evaluatorUserId, agentUserId or assigneeUserId. When querying by agentUserId (and not conversationId or evaluatorUserId), the results are sorted by release date. Evaluations set to 'Never Release' are omitted in this case. When querying by evaluatorUserId or conversationId (including when combined with agentUserId), the results are sorted by assigned date. NOTE: The count for total and pageCount might not be accurate when querying for a large number of evaluations. nextUri, if present, will indicate that there are more evaluations to fetch. The evaluation entities contained in the response might only contain a subset of all the properties listed below. It is often because a given property's value has not yet been populated or is not applicable in the current state of the evaluation. It might also be because the missing property in the response was not requested by the user.
 */
export declare function getQualityEvaluationsQueryAllPages(
  client: GenesysPKCEClient,
  options?: getQualityEvaluationsQueryOptions
): Promise<Evaluation[]>;

/** Options for {@link getQualityEvaluatorsActivity}. */
export interface getQualityEvaluatorsActivityOptions {
  /**
   * The total page size requested
   * Default: 25
   */
  pageSize?: number;
  /**
   * The page number requested
   * Default: 1
   */
  pageNumber?: number;
  /**
   * variable name requested to sort by
   */
  sortBy?: string;
  /**
   * variable name requested by expand list
   */
  expand?: string[];
  /**
   * next page token
   */
  nextPage?: string;
  /**
   * Previous page token
   */
  previousPage?: string;
  /**
   * The start time specified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startTime?: string;
  /**
   * The end time specified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endTime?: string;
  /**
   * Evaluator name
   */
  name?: string;
  /**
   * permission strings
   */
  permission?: string[];
  /**
   * group id
   */
  group?: string;
  /**
   * team id of agents to be considered
   */
  agentTeamId?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getQualityEvaluatorsActivity calls the GET /api/v2/quality/evaluators/activity endpoint. Get an evaluator activity. To ensure optimal performance and prevent timeouts when processing large datasets, startTime and endTime fields are highly recommended for all requests.
 */
export declare function getQualityEvaluatorsActivity(
  client: GenesysPKCEClient,
  options?: getQualityEvaluatorsActivityOptions
): Promise<EvaluatorActivityEntityListing>;

/**
 * getQualityEvaluatorsActivityAllPages calls the GET /api/v2/quality/evaluators/activity endpoint for every page and returns all entities. Get an evaluator activity. To ensure optimal performance and prevent timeouts when processing large datasets, startTime and endTime fields are highly recommended for all requests.
 */
export declare function getQualityEvaluatorsActivityAllPages(
  client: GenesysPKCEClient,
  options?: getQualityEvaluatorsActivityOptions
): Promise<EvaluatorActivity[]>;

/** Options for {@link getQualityForm}. */
export interface getQualityFormOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getQualityForm calls the GET /api/v2/quality/forms/{formId} endpoint. Get an evaluation form
 * @deprecated
 */
export declare function getQualityForm(
  client: GenesysPKCEClient,
  formId: string,
  options?: getQualityFormOptions
): Promise<EvaluationFormResponse>;

/** Options for {@link getQualityFormVersions}. */
export interface getQualityFormVersionsOptions {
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
   * Default: asc
   */
  sortOrder?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getQualityFormVersions calls the GET /api/v2/quality/forms/{formId}/versions endpoint. Gets all the revisions for a specific evaluation.
 * @deprecated
 */
export declare function getQualityFormVersions(
  client: GenesysPKCEClient,
  formId: string,
  options?: getQualityFormVersionsOptions
): Promise<EvaluationFormResponseEntityListing>;

/**
 * getQualityFormVersionsAllPages calls the GET /api/v2/quality/forms/{formId}/versions endpoint for every page and returns all entities. Gets all the revisions for a specific evaluation.
 * @deprecated
 */
export declare function getQualityFormVersionsAllPages(
  client: GenesysPKCEClient,
  formId: string,
  options?: getQualityFormVersionsOptions
): Promise<EvaluationFormResponse[]>;

/** Options for {@link getQualityForms}. */
export interface getQualityFormsOptions {
  /**
   * The total page size requested
   * Default: 25
   */
  pageSize?: number;
  /**
   * The page number requested
   * Default: 1
   */
  pageNumber?: number;
  /**
   * variable name requested to sort by
   */
  sortBy?: string;
  /**
   * next page token
   */
  nextPage?: string;
  /**
   * Previous page token
   */
  previousPage?: string;
  /**
   * If 'expand=publishHistory', then each unpublished evaluation form includes a listing of its published versions
   * Allowed values: publishHistory
   */
  expand?: "publishHistory";
  /**
   * Name
   */
  name?: string;
  /**
   * Order to sort results, either asc or desc
   */
  sortOrder?: string;
  /**
   * Return only forms of this type.
   * Allowed values: Traditional, Automated
   */
  evaluationFormType?: "Traditional" | "Automated";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getQualityForms calls the GET /api/v2/quality/forms endpoint. Get the list of evaluation forms. If you set "expand=publishHistory", then you will be able to get published versions for each corresponding evaluation form.
 * @deprecated
 */
export declare function getQualityForms(
  client: GenesysPKCEClient,
  options?: getQualityFormsOptions
): Promise<EvaluationFormResponseEntityListing>;

/**
 * getQualityFormsAllPages calls the GET /api/v2/quality/forms endpoint for every page and returns all entities. Get the list of evaluation forms. If you set "expand=publishHistory", then you will be able to get published versions for each corresponding evaluation form.
 * @deprecated
 */
export declare function getQualityFormsAllPages(
  client: GenesysPKCEClient,
  options?: getQualityFormsOptions
): Promise<EvaluationFormResponse[]>;

/** Options for {@link getQualityFormsEvaluation}. */
export interface getQualityFormsEvaluationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getQualityFormsEvaluation calls the GET /api/v2/quality/forms/evaluations/{formId} endpoint. Get an evaluation form
 */
export declare function getQualityFormsEvaluation(
  client: GenesysPKCEClient,
  formId: string,
  options?: getQualityFormsEvaluationOptions
): Promise<EvaluationFormResponse>;

/** Options for {@link getQualityFormsEvaluationVersions}. */
export interface getQualityFormsEvaluationVersionsOptions {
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
   * Default: asc
   */
  sortOrder?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getQualityFormsEvaluationVersions calls the GET /api/v2/quality/forms/evaluations/{formId}/versions endpoint. Gets all the revisions for a specific evaluation.
 */
export declare function getQualityFormsEvaluationVersions(
  client: GenesysPKCEClient,
  formId: string,
  options?: getQualityFormsEvaluationVersionsOptions
): Promise<EvaluationFormResponseEntityListing>;

/**
 * getQualityFormsEvaluationVersionsAllPages calls the GET /api/v2/quality/forms/evaluations/{formId}/versions endpoint for every page and returns all entities. Gets all the revisions for a specific evaluation.
 */
export declare function getQualityFormsEvaluationVersionsAllPages(
  client: GenesysPKCEClient,
  formId: string,
  options?: getQualityFormsEvaluationVersionsOptions
): Promise<EvaluationFormResponse[]>;

/** Options for {@link getQualityFormsEvaluations}. */
export interface getQualityFormsEvaluationsOptions {
  /**
   * The total page size requested
   * Default: 25
   */
  pageSize?: number;
  /**
   * The page number requested
   * Default: 1
   */
  pageNumber?: number;
  /**
   * variable name requested to sort by
   */
  sortBy?: string;
  /**
   * next page token
   */
  nextPage?: string;
  /**
   * Previous page token
   */
  previousPage?: string;
  /**
   * If 'expand=publishHistory', then each unpublished evaluation form includes a listing of its published versions
   * Allowed values: publishHistory
   */
  expand?: "publishHistory";
  /**
   * Name
   */
  name?: string;
  /**
   * Order to sort results, either asc or desc
   */
  sortOrder?: string;
  /**
   * Return only forms of this type.
   * Allowed values: Traditional, Automated
   */
  evaluationFormType?: "Traditional" | "Automated";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getQualityFormsEvaluations calls the GET /api/v2/quality/forms/evaluations endpoint. Get the list of evaluation forms
 * 
 * By default, "published" field is always returned as false for all evaluation forms. If you set "expand=publishHistory", then you will be able to get published versions for each corresponding evaluation form.
 * In addition, "questionGroups", the detailed information about evaluation form, is not returned. We will enhance this field in a future release.
 */
export declare function getQualityFormsEvaluations(
  client: GenesysPKCEClient,
  options?: getQualityFormsEvaluationsOptions
): Promise<EvaluationFormResponseEntityListing>;

/**
 * getQualityFormsEvaluationsAllPages calls the GET /api/v2/quality/forms/evaluations endpoint for every page and returns all entities. Get the list of evaluation forms
 * 
 * By default, "published" field is always returned as false for all evaluation forms. If you set "expand=publishHistory", then you will be able to get published versions for each corresponding evaluation form.
 * In addition, "questionGroups", the detailed information about evaluation form, is not returned. We will enhance this field in a future release.
 */
export declare function getQualityFormsEvaluationsAllPages(
  client: GenesysPKCEClient,
  options?: getQualityFormsEvaluationsOptions
): Promise<EvaluationFormResponse[]>;

/** Options for {@link getQualityFormsEvaluationsBulk}. */
export interface getQualityFormsEvaluationsBulkOptions {
  /**
   * Whether to include the name of the form's most recently published version
   * Default: false
   */
  includeLatestVersionFormName?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getQualityFormsEvaluationsBulk calls the GET /api/v2/quality/forms/evaluations/bulk endpoint. Retrieve a list of evaluation forms by their ids
 */
export declare function getQualityFormsEvaluationsBulk(
  client: GenesysPKCEClient,
  id: string[],
  options?: getQualityFormsEvaluationsBulkOptions
): Promise<EvaluationFormResponseEntityListing>;

/** Options for {@link getQualityFormsEvaluationsBulkContexts}. */
export interface getQualityFormsEvaluationsBulkContextsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getQualityFormsEvaluationsBulkContexts calls the GET /api/v2/quality/forms/evaluations/bulk/contexts endpoint. Retrieve a list of the latest published evaluation form versions by context ids
 */
export declare function getQualityFormsEvaluationsBulkContexts(
  client: GenesysPKCEClient,
  contextId: string[],
  options?: getQualityFormsEvaluationsBulkContextsOptions
): Promise<EvaluationFormResponse[]>;

/** Options for {@link getQualityFormsSurvey}. */
export interface getQualityFormsSurveyOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getQualityFormsSurvey calls the GET /api/v2/quality/forms/surveys/{formId} endpoint. Get a survey form
 */
export declare function getQualityFormsSurvey(
  client: GenesysPKCEClient,
  formId: string,
  options?: getQualityFormsSurveyOptions
): Promise<SurveyForm>;

/** Options for {@link getQualityFormsSurveyVersions}. */
export interface getQualityFormsSurveyVersionsOptions {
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
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getQualityFormsSurveyVersions calls the GET /api/v2/quality/forms/surveys/{formId}/versions endpoint. Gets all the revisions for a specific survey.
 */
export declare function getQualityFormsSurveyVersions(
  client: GenesysPKCEClient,
  formId: string,
  options?: getQualityFormsSurveyVersionsOptions
): Promise<SurveyFormEntityListing>;

/**
 * getQualityFormsSurveyVersionsAllPages calls the GET /api/v2/quality/forms/surveys/{formId}/versions endpoint for every page and returns all entities. Gets all the revisions for a specific survey.
 */
export declare function getQualityFormsSurveyVersionsAllPages(
  client: GenesysPKCEClient,
  formId: string,
  options?: getQualityFormsSurveyVersionsOptions
): Promise<SurveyForm[]>;

/** Options for {@link getQualityFormsSurveys}. */
export interface getQualityFormsSurveysOptions {
  /**
   * The total page size requested
   * Default: 25
   */
  pageSize?: number;
  /**
   * The page number requested
   * Default: 1
   */
  pageNumber?: number;
  /**
   * variable name requested to sort by
   */
  sortBy?: string;
  /**
   * next page token
   */
  nextPage?: string;
  /**
   * Previous page token
   */
  previousPage?: string;
  /**
   * If 'expand=publishHistory', then each unpublished evaluation form includes a listing of its published versions
   * Allowed values: publishHistory
   */
  expand?: "publishHistory";
  /**
   * Name
   */
  name?: string;
  /**
   * Order to sort results, either asc or desc
   */
  sortOrder?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getQualityFormsSurveys calls the GET /api/v2/quality/forms/surveys endpoint. Get the list of survey forms. If you set "expand=publishHistory", then you will be able to get published versions for each corresponding survey form.
 */
export declare function getQualityFormsSurveys(
  client: GenesysPKCEClient,
  options?: getQualityFormsSurveysOptions
): Promise<SurveyFormEntityListing>;

/**
 * getQualityFormsSurveysAllPages calls the GET /api/v2/quality/forms/surveys endpoint for every page and returns all entities. Get the list of survey forms. If you set "expand=publishHistory", then you will be able to get published versions for each corresponding survey form.
 */
export declare function getQualityFormsSurveysAllPages(
  client: GenesysPKCEClient,
  options?: getQualityFormsSurveysOptions
): Promise<SurveyForm[]>;

/** Options for {@link getQualityFormsSurveysBulk}. */
export interface getQualityFormsSurveysBulkOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getQualityFormsSurveysBulk calls the GET /api/v2/quality/forms/surveys/bulk endpoint. Retrieve a list of survey forms by their ids
 */
export declare function getQualityFormsSurveysBulk(
  client: GenesysPKCEClient,
  id: string[],
  options?: getQualityFormsSurveysBulkOptions
): Promise<SurveyFormEntityListing>;

/** Options for {@link getQualityFormsSurveysBulkContexts}. */
export interface getQualityFormsSurveysBulkContextsOptions {
  /**
   * If true, the latest published version will be included. If false, only the unpublished version will be included.
   * Default: true
   */
  published?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getQualityFormsSurveysBulkContexts calls the GET /api/v2/quality/forms/surveys/bulk/contexts endpoint. Retrieve a list of the latest form versions by context ids
 */
export declare function getQualityFormsSurveysBulkContexts(
  client: GenesysPKCEClient,
  contextId: string[],
  options?: getQualityFormsSurveysBulkContextsOptions
): Promise<SurveyForm[]>;

/** Options for {@link getQualityProgramAgentscoringrule}. */
export interface getQualityProgramAgentscoringruleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getQualityProgramAgentscoringrule calls the GET /api/v2/quality/programs/{programId}/agentscoringrules/{ruleId} endpoint. Get an Agent Scoring Rule
 */
export declare function getQualityProgramAgentscoringrule(
  client: GenesysPKCEClient,
  programId: string,
  ruleId: string,
  options?: getQualityProgramAgentscoringruleOptions
): Promise<AgentScoringRule>;

/** Options for {@link getQualityProgramAgentscoringrules}. */
export interface getQualityProgramAgentscoringrulesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getQualityProgramAgentscoringrules calls the GET /api/v2/quality/programs/{programId}/agentscoringrules endpoint. Get Agent Scoring Rules for a program
 */
export declare function getQualityProgramAgentscoringrules(
  client: GenesysPKCEClient,
  programId: string,
  options?: getQualityProgramAgentscoringrulesOptions
): Promise<AgentScoringRuleEntityListing>;

/** Options for {@link getQualityPublishedform}. */
export interface getQualityPublishedformOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getQualityPublishedform calls the GET /api/v2/quality/publishedforms/{formId} endpoint. Get the published evaluation forms.
 * @deprecated
 */
export declare function getQualityPublishedform(
  client: GenesysPKCEClient,
  formId: string,
  options?: getQualityPublishedformOptions
): Promise<EvaluationFormResponse>;

/** Options for {@link getQualityPublishedforms}. */
export interface getQualityPublishedformsOptions {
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
   * Name
   */
  name?: string;
  /**
   * onlyLatestPerContext
   * Default: false
   */
  onlyLatestPerContext?: boolean;
  /**
   * Return only forms of this type.
   * Allowed values: Traditional, Automated
   */
  evaluationFormType?: "Traditional" | "Automated";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getQualityPublishedforms calls the GET /api/v2/quality/publishedforms endpoint. Get the published evaluation forms.
 * @deprecated
 */
export declare function getQualityPublishedforms(
  client: GenesysPKCEClient,
  options?: getQualityPublishedformsOptions
): Promise<EvaluationFormResponseEntityListing>;

/**
 * getQualityPublishedformsAllPages calls the GET /api/v2/quality/publishedforms endpoint for every page and returns all entities. Get the published evaluation forms.
 * @deprecated
 */
export declare function getQualityPublishedformsAllPages(
  client: GenesysPKCEClient,
  options?: getQualityPublishedformsOptions
): Promise<EvaluationFormResponse[]>;

/** Options for {@link getQualityPublishedformsEvaluation}. */
export interface getQualityPublishedformsEvaluationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getQualityPublishedformsEvaluation calls the GET /api/v2/quality/publishedforms/evaluations/{formId} endpoint. Get the most recent published version of an evaluation form.
 */
export declare function getQualityPublishedformsEvaluation(
  client: GenesysPKCEClient,
  formId: string,
  options?: getQualityPublishedformsEvaluationOptions
): Promise<EvaluationFormResponse>;

/** Options for {@link getQualityPublishedformsEvaluations}. */
export interface getQualityPublishedformsEvaluationsOptions {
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
   * Name
   */
  name?: string;
  /**
   * onlyLatestPerContext
   * Default: false
   */
  onlyLatestPerContext?: boolean;
  /**
   * Return only forms of this type.
   * Allowed values: Traditional, Automated
   */
  evaluationFormType?: "Traditional" | "Automated";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getQualityPublishedformsEvaluations calls the GET /api/v2/quality/publishedforms/evaluations endpoint. Get the published evaluation forms.
 */
export declare function getQualityPublishedformsEvaluations(
  client: GenesysPKCEClient,
  options?: getQualityPublishedformsEvaluationsOptions
): Promise<EvaluationFormResponseEntityListing>;

/**
 * getQualityPublishedformsEvaluationsAllPages calls the GET /api/v2/quality/publishedforms/evaluations endpoint for every page and returns all entities. Get the published evaluation forms.
 */
export declare function getQualityPublishedformsEvaluationsAllPages(
  client: GenesysPKCEClient,
  options?: getQualityPublishedformsEvaluationsOptions
): Promise<EvaluationFormResponse[]>;

/** Options for {@link getQualityPublishedformsEvaluationsDivisionview}. */
export interface getQualityPublishedformsEvaluationsDivisionviewOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getQualityPublishedformsEvaluationsDivisionview calls the GET /api/v2/quality/publishedforms/evaluations/divisionviews/{evaluationFormId} endpoint. Get the most recent published version of an evaluation form across any division.
 */
export declare function getQualityPublishedformsEvaluationsDivisionview(
  client: GenesysPKCEClient,
  evaluationFormId: string,
  options?: getQualityPublishedformsEvaluationsDivisionviewOptions
): Promise<EvaluationFormDivisionView>;

/** Options for {@link getQualityPublishedformsEvaluationsDivisionviews}. */
export interface getQualityPublishedformsEvaluationsDivisionviewsOptions {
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
   * Name
   */
  name?: string;
  /**
   * Return only forms of this type.
   * Allowed values: Traditional, Automated
   */
  evaluationFormType?: "Traditional" | "Automated";
  /**
   * divisionId
   */
  divisionId?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getQualityPublishedformsEvaluationsDivisionviews calls the GET /api/v2/quality/publishedforms/evaluations/divisionviews endpoint. Get the published evaluation forms across any division.
 */
export declare function getQualityPublishedformsEvaluationsDivisionviews(
  client: GenesysPKCEClient,
  id: string[],
  options?: getQualityPublishedformsEvaluationsDivisionviewsOptions
): Promise<EvaluationFormDivisionViewListing>;

/**
 * getQualityPublishedformsEvaluationsDivisionviewsAllPages calls the GET /api/v2/quality/publishedforms/evaluations/divisionviews endpoint for every page and returns all entities. Get the published evaluation forms across any division.
 */
export declare function getQualityPublishedformsEvaluationsDivisionviewsAllPages(
  client: GenesysPKCEClient,
  id: string[],
  options?: getQualityPublishedformsEvaluationsDivisionviewsOptions
): Promise<EvaluationFormDivisionView[]>;

/** Options for {@link getQualityPublishedformsSurvey}. */
export interface getQualityPublishedformsSurveyOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getQualityPublishedformsSurvey calls the GET /api/v2/quality/publishedforms/surveys/{formId} endpoint. Get the most recent published version of a survey form.
 */
export declare function getQualityPublishedformsSurvey(
  client: GenesysPKCEClient,
  formId: string,
  options?: getQualityPublishedformsSurveyOptions
): Promise<SurveyForm>;

/** Options for {@link getQualityPublishedformsSurveys}. */
export interface getQualityPublishedformsSurveysOptions {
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
   * Name
   */
  name?: string;
  /**
   * onlyLatestEnabledPerContext
   * Default: false
   */
  onlyLatestEnabledPerContext?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getQualityPublishedformsSurveys calls the GET /api/v2/quality/publishedforms/surveys endpoint. Get the published survey forms.
 */
export declare function getQualityPublishedformsSurveys(
  client: GenesysPKCEClient,
  options?: getQualityPublishedformsSurveysOptions
): Promise<SurveyFormEntityListing>;

/**
 * getQualityPublishedformsSurveysAllPages calls the GET /api/v2/quality/publishedforms/surveys endpoint for every page and returns all entities. Get the published survey forms.
 */
export declare function getQualityPublishedformsSurveysAllPages(
  client: GenesysPKCEClient,
  options?: getQualityPublishedformsSurveysOptions
): Promise<SurveyForm[]>;

/** Options for {@link getQualityPublishedformsSurveysDivisionview}. */
export interface getQualityPublishedformsSurveysDivisionviewOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getQualityPublishedformsSurveysDivisionview calls the GET /api/v2/quality/publishedforms/surveys/divisionviews/{surveyFormId} endpoint. Get the most recent published version of an enabled survey form across any division.
 */
export declare function getQualityPublishedformsSurveysDivisionview(
  client: GenesysPKCEClient,
  surveyFormId: string,
  options?: getQualityPublishedformsSurveysDivisionviewOptions
): Promise<SurveyFormDivisionView>;

/** Options for {@link getQualityPublishedformsSurveysDivisionviews}. */
export interface getQualityPublishedformsSurveysDivisionviewsOptions {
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
   * Name
   */
  name?: string;
  /**
   * divisionId
   */
  divisionId?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getQualityPublishedformsSurveysDivisionviews calls the GET /api/v2/quality/publishedforms/surveys/divisionviews endpoint. Get the published and enabled survey forms across any division.
 */
export declare function getQualityPublishedformsSurveysDivisionviews(
  client: GenesysPKCEClient,
  id: string[],
  options?: getQualityPublishedformsSurveysDivisionviewsOptions
): Promise<SurveyFormDivisionViewListing>;

/**
 * getQualityPublishedformsSurveysDivisionviewsAllPages calls the GET /api/v2/quality/publishedforms/surveys/divisionviews endpoint for every page and returns all entities. Get the published and enabled survey forms across any division.
 */
export declare function getQualityPublishedformsSurveysDivisionviewsAllPages(
  client: GenesysPKCEClient,
  id: string[],
  options?: getQualityPublishedformsSurveysDivisionviewsOptions
): Promise<SurveyFormDivisionView[]>;

/** Options for {@link getQualitySurvey}. */
export interface getQualitySurveyOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getQualitySurvey calls the GET /api/v2/quality/surveys/{surveyId} endpoint. Get a survey for a conversation
 */
export declare function getQualitySurvey(
  client: GenesysPKCEClient,
  surveyId: string,
  options?: getQualitySurveyOptions
): Promise<Survey>;

/** Options for {@link getQualitySurveysScorable}. */
export interface getQualitySurveysScorableOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getQualitySurveysScorable calls the GET /api/v2/quality/surveys/scorable endpoint. Get a survey as an end-customer, for the purposes of scoring it.
 */
export declare function getQualitySurveysScorable(
  client: GenesysPKCEClient,
  customerSurveyUrl: string,
  options?: getQualitySurveysScorableOptions
): Promise<ScorableSurvey>;

/** Options for {@link patchQualityFormsSurvey}. */
export interface patchQualityFormsSurveyOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchQualityFormsSurvey calls the PATCH /api/v2/quality/forms/surveys/{formId} endpoint. Disable a particular version of a survey form and invalidates any invitations that have already been sent to customers using this version of the form.
 */
export declare function patchQualityFormsSurvey(
  client: GenesysPKCEClient,
  formId: string,
  body: SurveyForm,
  options?: patchQualityFormsSurveyOptions
): Promise<SurveyForm>;

/** Options for {@link postQualityCalibrations}. */
export interface postQualityCalibrationsOptions {
  /**
   * calibratorId
   */
  expand?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postQualityCalibrations calls the POST /api/v2/quality/calibrations endpoint. Create a calibration
 */
export declare function postQualityCalibrations(
  client: GenesysPKCEClient,
  body: CalibrationCreate,
  options?: postQualityCalibrationsOptions
): Promise<Calibration>;

/** Options for {@link postQualityConversationEvaluations}. */
export interface postQualityConversationEvaluationsOptions {
  /**
   * Idempotency key for request deduplication
   */
  idempotencyKey?: string;
  /**
   * evaluatorId
   */
  expand?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postQualityConversationEvaluations calls the POST /api/v2/quality/conversations/{conversationId}/evaluations endpoint. Create an evaluation
 */
export declare function postQualityConversationEvaluations(
  client: GenesysPKCEClient,
  conversationId: string,
  body: EvaluationCreateBody,
  options?: postQualityConversationEvaluationsOptions
): Promise<Evaluation>;

/** Options for {@link postQualityConversationsAuditsQuery}. */
export interface postQualityConversationsAuditsQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postQualityConversationsAuditsQuery calls the POST /api/v2/quality/conversations/audits/query endpoint. Create audit query execution
 */
export declare function postQualityConversationsAuditsQuery(
  client: GenesysPKCEClient,
  body: QMAuditQueryRequest,
  options?: postQualityConversationsAuditsQueryOptions
): Promise<QualityAuditQueryExecutionStatusResponse>;

/** Options for {@link postQualityEvaluationsAggregatesQueryMe}. */
export interface postQualityEvaluationsAggregatesQueryMeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postQualityEvaluationsAggregatesQueryMe calls the POST /api/v2/quality/evaluations/aggregates/query/me endpoint. Query for evaluation aggregates for the current user
 */
export declare function postQualityEvaluationsAggregatesQueryMe(
  client: GenesysPKCEClient,
  body: EvaluationAggregationQueryMe,
  options?: postQualityEvaluationsAggregatesQueryMeOptions
): Promise<EvaluationAggregateQueryResponse>;

/** Options for {@link postQualityEvaluationsScoring}. */
export interface postQualityEvaluationsScoringOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postQualityEvaluationsScoring calls the POST /api/v2/quality/evaluations/scoring endpoint. Score evaluation
 */
export declare function postQualityEvaluationsScoring(
  client: GenesysPKCEClient,
  body: EvaluationFormAndScoringSet,
  options?: postQualityEvaluationsScoringOptions
): Promise<EvaluationScoringSet>;

/** Options for {@link postQualityEvaluationsSearch}. */
export interface postQualityEvaluationsSearchOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postQualityEvaluationsSearch calls the POST /api/v2/quality/evaluations/search endpoint. Search evaluations based along specified criteria
 * 
 * Search Rules:
 * 1. Time Range
 * - Time Range: Max 3 months (required)
 * 2. Question Group Level Query: Use at least one field containing 'questionGroup' in name + exactly one questionGroupId
 * 3. Question Level Query: Use at least one field containing 'question' in name + exactly one questionId
 * 4. Mixed Queries: questionId alone is sufficient
 * 5. Search Logic:
 * - Multiple criteria: AND operation
 * - Multiple values per criterion: OR operation
 * EXAMPLE: (agentId₁ OR agentId₂) AND (evaluatorId₁ OR evaluatorId₂)
 * 5. Aggregations:
 * - Omit or set pageSize = 0
 * - Choose: multiple aggregations OR single aggregation with multiple sub-aggregations
 * - To aggregate against question fields, one must query by either a questionId OR a single top level TERM questionId aggregation AND query by a single formID or questionGroupId, or list of questionIds
 * - To aggregate against question group fields, one must query either a questionId/questionGroupId OR a single top level TERM questionGroupId aggregation AND query by a single formID or list of questionGroupIds
 */
export declare function postQualityEvaluationsSearch(
  client: GenesysPKCEClient,
  body: EvaluationSearchRequestDTO,
  options?: postQualityEvaluationsSearchOptions
): Promise<EvaluationSearchResponse>;

/** Options for {@link postQualityForms}. */
export interface postQualityFormsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postQualityForms calls the POST /api/v2/quality/forms endpoint. Create an evaluation form.
 * @deprecated
 */
export declare function postQualityForms(
  client: GenesysPKCEClient,
  body: EvaluationForm,
  options?: postQualityFormsOptions
): Promise<EvaluationFormResponse>;

/** Options for {@link postQualityFormsEvaluations}. */
export interface postQualityFormsEvaluationsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postQualityFormsEvaluations calls the POST /api/v2/quality/forms/evaluations endpoint. Create an evaluation form.
 */
export declare function postQualityFormsEvaluations(
  client: GenesysPKCEClient,
  body: EvaluationForm,
  options?: postQualityFormsEvaluationsOptions
): Promise<EvaluationFormResponse>;

/** Options for {@link postQualityFormsSurveys}. */
export interface postQualityFormsSurveysOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postQualityFormsSurveys calls the POST /api/v2/quality/forms/surveys endpoint. Create a survey form.
 */
export declare function postQualityFormsSurveys(
  client: GenesysPKCEClient,
  body: SurveyForm,
  options?: postQualityFormsSurveysOptions
): Promise<SurveyForm>;

/** Options for {@link postQualityProgramAgentscoringrules}. */
export interface postQualityProgramAgentscoringrulesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postQualityProgramAgentscoringrules calls the POST /api/v2/quality/programs/{programId}/agentscoringrules endpoint. Create an Agent Scoring Rule
 * 
 * Creates a new Agent Scoring Rule for AI-powered automated evaluation of agent interactions. The rule defines how interactions should be selected and evaluated using the specified evaluation form.
 */
export declare function postQualityProgramAgentscoringrules(
  client: GenesysPKCEClient,
  programId: string,
  body: AgentScoringRule,
  options?: postQualityProgramAgentscoringrulesOptions
): Promise<AgentScoringRule>;

/** Options for {@link postQualityPublishedforms}. */
export interface postQualityPublishedformsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postQualityPublishedforms calls the POST /api/v2/quality/publishedforms endpoint. Publish an evaluation form.
 * @deprecated
 */
export declare function postQualityPublishedforms(
  client: GenesysPKCEClient,
  body: PublishForm,
  options?: postQualityPublishedformsOptions
): Promise<EvaluationFormResponse>;

/** Options for {@link postQualityPublishedformsEvaluations}. */
export interface postQualityPublishedformsEvaluationsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postQualityPublishedformsEvaluations calls the POST /api/v2/quality/publishedforms/evaluations endpoint. Publish an evaluation form.
 */
export declare function postQualityPublishedformsEvaluations(
  client: GenesysPKCEClient,
  body: PublishForm,
  options?: postQualityPublishedformsEvaluationsOptions
): Promise<EvaluationFormResponse>;

/** Options for {@link postQualityPublishedformsSurveys}. */
export interface postQualityPublishedformsSurveysOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postQualityPublishedformsSurveys calls the POST /api/v2/quality/publishedforms/surveys endpoint. Publish a survey form.
 */
export declare function postQualityPublishedformsSurveys(
  client: GenesysPKCEClient,
  body: PublishForm,
  options?: postQualityPublishedformsSurveysOptions
): Promise<SurveyForm>;

/** Options for {@link postQualitySurveys}. */
export interface postQualitySurveysOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postQualitySurveys calls the POST /api/v2/quality/surveys endpoint. Create a survey for a conversation
 */
export declare function postQualitySurveys(
  client: GenesysPKCEClient,
  body: CreateSurveyRequest,
  options?: postQualitySurveysOptions
): Promise<CreateSurveyResponse>;

/** Options for {@link postQualitySurveysScoring}. */
export interface postQualitySurveysScoringOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postQualitySurveysScoring calls the POST /api/v2/quality/surveys/scoring endpoint. Score survey
 */
export declare function postQualitySurveysScoring(
  client: GenesysPKCEClient,
  body: SurveyFormAndScoringSet,
  options?: postQualitySurveysScoringOptions
): Promise<SurveyScoringSet>;

/** Options for {@link putQualityCalibration}. */
export interface putQualityCalibrationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putQualityCalibration calls the PUT /api/v2/quality/calibrations/{calibrationId} endpoint. Update a calibration to the specified calibration via PUT.  Editable fields include: evaluators, expertEvaluator, and scoringIndex
 */
export declare function putQualityCalibration(
  client: GenesysPKCEClient,
  calibrationId: string,
  body: Calibration,
  options?: putQualityCalibrationOptions
): Promise<Calibration>;

/** Options for {@link putQualityConversationEvaluation}. */
export interface putQualityConversationEvaluationOptions {
  /**
   * evaluatorId, evaluationForm, assignee, evaluator
   */
  expand?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putQualityConversationEvaluation calls the PUT /api/v2/quality/conversations/{conversationId}/evaluations/{evaluationId} endpoint. Update an evaluation
 * 
 * The quality:evaluation:edit permission allows modification of most fields, while the quality:evaluation:editScore permission allows an evaluator to change just the question scores, and the quality:evaluation:editAgentSignoff permission allows an agent to change the agent comments and sign off on the evaluation. authorizedActions is not returned for this PUT request, and is only returned for GET requests to this endpoint.
 */
export declare function putQualityConversationEvaluation(
  client: GenesysPKCEClient,
  conversationId: string,
  evaluationId: string,
  body: Evaluation,
  options?: putQualityConversationEvaluationOptions
): Promise<EvaluationResponse>;

/** Options for {@link putQualityForm}. */
export interface putQualityFormOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putQualityForm calls the PUT /api/v2/quality/forms/{formId} endpoint. Update an evaluation form.
 * @deprecated
 */
export declare function putQualityForm(
  client: GenesysPKCEClient,
  formId: string,
  body: EvaluationForm,
  options?: putQualityFormOptions
): Promise<EvaluationFormResponse>;

/** Options for {@link putQualityFormsEvaluation}. */
export interface putQualityFormsEvaluationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putQualityFormsEvaluation calls the PUT /api/v2/quality/forms/evaluations/{formId} endpoint. Update an evaluation form.
 */
export declare function putQualityFormsEvaluation(
  client: GenesysPKCEClient,
  formId: string,
  body: EvaluationForm,
  options?: putQualityFormsEvaluationOptions
): Promise<EvaluationFormResponse>;

/** Options for {@link putQualityFormsEvaluationAiscoringSettings}. */
export interface putQualityFormsEvaluationAiscoringSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putQualityFormsEvaluationAiscoringSettings calls the PUT /api/v2/quality/forms/evaluations/{formId}/aiscoring/settings endpoint. Update the AI Scoring settings of an evaluation form.
 */
export declare function putQualityFormsEvaluationAiscoringSettings(
  client: GenesysPKCEClient,
  formId: string,
  body: AiScoringSettings,
  options?: putQualityFormsEvaluationAiscoringSettingsOptions
): Promise<AiScoringSettings>;

/** Options for {@link putQualityFormsSurvey}. */
export interface putQualityFormsSurveyOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putQualityFormsSurvey calls the PUT /api/v2/quality/forms/surveys/{formId} endpoint. Update a survey form.
 */
export declare function putQualityFormsSurvey(
  client: GenesysPKCEClient,
  formId: string,
  body: SurveyForm,
  options?: putQualityFormsSurveyOptions
): Promise<SurveyForm>;

/** Options for {@link putQualityProgramAgentscoringrule}. */
export interface putQualityProgramAgentscoringruleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putQualityProgramAgentscoringrule calls the PUT /api/v2/quality/programs/{programId}/agentscoringrules/{ruleId} endpoint. Update an Agent Scoring Rule
 */
export declare function putQualityProgramAgentscoringrule(
  client: GenesysPKCEClient,
  programId: string,
  ruleId: string,
  body: AgentScoringRule,
  options?: putQualityProgramAgentscoringruleOptions
): Promise<AgentScoringRule>;

/** Options for {@link putQualitySurveysScorable}. */
export interface putQualitySurveysScorableOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putQualitySurveysScorable calls the PUT /api/v2/quality/surveys/scorable endpoint. Update a survey as an end-customer, for the purposes of scoring it.
 */
export declare function putQualitySurveysScorable(
  client: GenesysPKCEClient,
  customerSurveyUrl: string,
  body: ScorableSurvey,
  options?: putQualitySurveysScorableOptions
): Promise<ScorableSurvey>;

