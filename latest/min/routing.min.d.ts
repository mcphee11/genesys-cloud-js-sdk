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

export interface AdditionalLanguagesIntent {
  /**
   * ID of the intent for respective additional language
   * @readonly
   */
  id?: string;
  /**
   * Utterances list for additional language
   */
  utterances?: NluUtterance[];
}

export interface AdditionalLanguagesSynonyms {
  /**
   * Synonyms for additional language
   * @readonly
   */
  synonyms?: string[];
}

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface AgentDirectRoutingBackupSettings {
  /**
   * Time (in seconds) that a Direct Routing interaction will wait for Direct Routing agent before going to selected backup. Valid range [60, 864000].
   */
  agentWaitSeconds?: number;
  /**
   * Set of users that this user is a backup for.
   * @readonly
   */
  backedUpUsers?: string[];
  /**
   * ID of queue to be used as backup. If queueId and userId are both specified, queue behaves as secondary backup.
   */
  queueId?: string;
  /**
   * ID of user to be used as backup. If queueId and userId are both specified, user behaves as primary backup.
   */
  userId?: string;
  /**
   * Flag indicating if Direct Routing interactions should wait for Direct Routing agent or go immediately to selected backup.
   */
  waitForAgent?: boolean;
}

export interface AgentMaxUtilizationResponse {
  /**
   * Map of label ids to utilization settings.
   */
  labelUtilizations?: Record<string, LabelUtilizationResponse>;
  /**
   * Allowed values: Agent, Organization
   */
  level?: "Agent" | "Organization";
  /**
   * Max number of inbound voice calls.
   */
  maxInboundCalls?: number;
  /**
   * Map of media type to utilization settings.
   */
  utilization?: Record<string, MediaUtilization>;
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

export interface AnswerGenerationConfig {
  /**
   * Answer generation is enabled.
   */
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
  /**
   * Agent copilot configuration.
   * @readonly
   */
  copilot?: Copilot;
  /**
   * The user who created the assistant.
   * @readonly
   */
  createdBy?: UserReference;
  /**
   * Date when the assistant was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Date when the assistant was last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * (Deprecated: use the 'knowledgeSuggestionConfig' for genesys knowledge suggestions) Configuration of Dialogflow used to assist the agent with transcriptions and knowledge suggestions.
   */
  googleDialogflowConfig?: GoogleDialogflowConfig;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Configuration that defines how to produce knowledge suggestions.
   */
  knowledgeSuggestionConfig?: KnowledgeSuggestionConfig;
  /**
   * The user who last modified the assistant.
   * @readonly
   */
  modifiedBy?: UserReference;
  /**
   * The name of the assistant that will assist the agent.
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * State of the assistant.
   * Allowed values: Active, Inactive
   * @readonly
   */
  state?: "Active" | "Inactive";
  /**
   * Configuration for speech transcription used to assist the agent.
   */
  transcriptionConfig: TranscriptionConfig;
  /**
   * The parent assistant if this assistant is a variation of an assistant
   * @readonly
   */
  variationParent?: AddressableEntityRef;
}

export interface AssistantQueue {
  /**
   * Assistant to which the queue is assigned.
   * @readonly
   */
  assistant?: Assistant;
  /**
   * Date when the assistant queue was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Date when the assistant queue was last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The globally unique identifier for the queue.
   */
  id: string;
  /**
   * List of media Types in which the assistant is activated for this queue.
   */
  mediaTypes: string[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

/**
 * Domains authorized for email processing.
 */
export interface AuthorizedDomains {
  /**
   * List of authorized domains for outbound send.
   */
  outbound?: string[];
}

export interface AutoSearchConfig {
  /**
   * Auto search configuration type.
   * Allowed values: ArticlesOnly, ArticlesWithAnswerHighlights, AnswerGeneration
   */
  type?: "ArticlesOnly" | "ArticlesWithAnswerHighlights" | "AnswerGeneration";
}

export interface AvailableMediaType {
  /**
   * List of available subtypes for this media type
   */
  availableSubTypes?: string[];
  /**
   * Name of the available media type
   */
  mediaType?: string;
}

export interface AvailableMediaTypeEntityListing {
  entities?: AvailableMediaType[];
}

export interface BenefitAssessment {
  /**
   * Creation Date of the benefit assessment. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Modified Date of the benefit assessment. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The unique identifier of job that created this benefit assessment.
   * @readonly
   */
  jobId?: string;
  /**
   * A set of key performance indicators applied on the queue to determine suitability of Predictive Routing.
   * @readonly
   */
  kpiAssessments?: KeyPerformanceIndicatorAssessment[];
  /**
   * The list of queues that are assessed for Predictive Routing benefit.
   * @readonly
   */
  queues?: AddressableEntityRef[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * State of the benefit assessment.
   * Allowed values: Created, Finished, Failed
   * @readonly
   */
  state?: "Created" | "Finished" | "Failed";
}

export interface BenefitAssessmentJob {
  /**
   * Creation Date of the benefit assessment job. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Modified Date of the benefit assessment job. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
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
   * State of the benefit assessment job.
   * Allowed values: Created, Finished
   * @readonly
   */
  state?: "Created" | "Finished";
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

export interface Check {
  /**
   * The result of a check executed. This indicates if the check was successful or not.
   * Allowed values: Passed, Failed, Unknown, Skipped, Error
   * @readonly
   */
  result?: "Passed" | "Failed" | "Unknown" | "Skipped" | "Error";
  /**
   * The type of check executed.
   * Allowed values: HandleTimeValue, TransferRateValue, SalesConversionRateValue, SalesAmountValue, RetentionRateValue, ChurnRateValue, NextContactAvoidanceRateValue, InteractionVolume, UserVariance, DataCoverage, ModelQuality
   * @readonly
   */
  type?: "HandleTimeValue" | "TransferRateValue" | "SalesConversionRateValue" | "SalesAmountValue" | "RetentionRateValue" | "ChurnRateValue" | "NextContactAvoidanceRateValue" | "InteractionVolume" | "UserVariance" | "DataCoverage" | "ModelQuality";
}

export interface ComparisonPeriod {
  /**
   * End date of the comparison period. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateEnded?: string;
  /**
   * Start date of the comparison period. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateStarted?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Key Performance Indicator optimised during the comparison period.
   * @readonly
   */
  kpi?: string;
  /**
   * KPI results for each metric
   * @readonly
   */
  kpiResults?: KpiResult[];
  /**
   * The percentage benefit on this queue for the duration of the comparison period
   * @readonly
   */
  percentageBenefit?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface ComparisonPeriodListing {
  entities?: ComparisonPeriod[];
  selfUri?: string;
  total?: number;
}

export interface Compliance {
  /**
   * List of configurations for 'HelpSettings' compliance
   */
  helpSettings: HelpSettings[];
  /**
   * List of configurations for 'OptInSettings' compliance
   */
  optInSettings: OptInSettings[];
  /**
   * List of configurations for 'StopSettings' compliance
   */
  stopSettings: StopSettings[];
}

export interface ComplianceResponse {
  /**
   * Message response
   */
  message: string;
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

export interface ContactCenterSettings {
  /**
   * Strip skills from transfer
   */
  removeSkillsFromBlindTransfer?: boolean;
}

export interface ConversationProfile {
  /**
   * The language code supported by the conversation profile belonging to a particular project for Dialogflow.
   * Allowed values: en, en-AU, en-CA, en-GB, en-IN, en-US
   */
  languageCode: "en" | "en-AU" | "en-CA" | "en-GB" | "en-IN" | "en-US";
  /**
   * The name of the conversation profile belonging to a particular project for Dialogflow
   */
  name: string;
}

export interface Copilot {
  /**
   * Deprecated: Please use AutoSearchConfig and ManualSearchConfig fields instead.
   */
  answerGenerationConfig?: AnswerGenerationConfig;
  /**
   * Auto search configuration.
   */
  autoSearchConfig?: AutoSearchConfig;
  /**
   * Copilot default language, e.g. [en-US, es-US, es-ES]. Once set, it can not be modified.
   */
  defaultLanguage: string;
  /**
   * Email summary configuration.
   */
  emailSummaryGenerationConfig?: EmailSummaryGenerationConfig;
  /**
   * Copilot is enabled.
   * @readonly
   */
  enabled?: boolean;
  /**
   * Deprecated: Please use AutoSearchConfig and ManualSearchConfig fields instead.
   */
  knowledgeAnswerConfig?: KnowledgeAnswerConfig;
  /**
   * Copilot is live on selected queue.
   */
  liveOnQueue: boolean;
  /**
   * Manual Search configuration.
   */
  manualSearchConfig?: ManualSearchConfig;
  /**
   * NLU configuration.
   */
  nluConfig?: NluConfig;
  /**
   * Language understanding engine type.
   * Allowed values: NluV3
   */
  nluEngineType?: "NluV3";
  /**
   * Rule engine configuration.
   */
  ruleEngineConfig?: RuleEngineConfig;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Copilot generated summary configuration.
   */
  summaryGenerationConfig?: SummaryGenerationConfig;
  /**
   * Copilot generated wrapup code prediction configuration.
   */
  wrapupCodePredictionConfig?: WrapupCodePredictionConfig;
}

export interface CopilotAction {
  /**
   * Type of action.
   * Allowed values: KnowledgeArticle, CannedResponse, Script, Checklist, ThirdPartyAction
   */
  actionType: "KnowledgeArticle" | "CannedResponse" | "Script" | "Checklist" | "ThirdPartyAction";
  /**
   * Action specific attributes, if any. Maximum 100 of string key-value pair allowed.
   */
  attributes?: Record<string, string>;
}

export interface CopilotCondition {
  /**
   * Type of condition.
   * Allowed values: Intent, ConversationStart, ConversationTransfer, ConsultJoin, ConversationEnd, Sentiment
   */
  conditionType: "Intent" | "ConversationStart" | "ConversationTransfer" | "ConsultJoin" | "ConversationEnd" | "Sentiment";
  /**
   * Condition values.
   */
  conditionValues: string[];
}

export interface CopilotFallbackAction {
  /**
   * Type of action.
   * Allowed values: KnowledgeArticle, CannedResponse, Script, KnowledgeSearch, ThirdPartyAction
   */
  actionType: "KnowledgeArticle" | "CannedResponse" | "Script" | "KnowledgeSearch" | "ThirdPartyAction";
  /**
   * Action specific attributes, if any. Maximum 100 of string key-value pair allowed.
   */
  attributes?: Record<string, string>;
}

export interface CopilotNluDomain {
  /**
   * Id of the NLU domain.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Use the latest version of the NLU domain. If false, version is required.
   */
  useLatestVersion: boolean;
  /**
   * NLU domain version.
   */
  version?: CopilotNluDomainVersion;
}

export interface CopilotNluDomainVersion {
  /**
   * Id of the NLU v3 domain version.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface CopilotRule {
  /**
   * List of actions to execute, must have at least 1 element and maximum 100 elements.
   */
  actions: CopilotAction[];
  /**
   * List of conditions to execute actions, must have at least 1 element and maximum 100 elements. Operator in case of multiple conditions: 'OR'.
   */
  conditions: CopilotCondition[];
}

export interface CreateBenefitAssessmentJobRequest {
  /**
   * The list of division ids for routing queues that are to be assessed for Predictive Routing benefit.
   */
  divisionIds?: string[];
}

export interface CreateBenefitAssessmentRequest {
  /**
   * The list of queue ids that are to be assessed for Predictive Routing benefit.
   */
  queueIds: string[];
}

export interface CreateKpiRequest {
  /**
   * The description of the Key Performance Indicator.
   */
  description?: string;
  /**
   * The type of the Key Performance Indicator.
   * Allowed values: SalesConversion, Churn, Retention, SalesValue
   */
  kpiType: "SalesConversion" | "Churn" | "Retention" | "SalesValue";
  /**
   * The name of the Key Performance Indicator.
   */
  name: string;
  /**
   * The source of the Key Performance Indicator.
   * Allowed values: WrapUpCode, Outcome, None
   */
  source: "WrapUpCode" | "Outcome" | "None";
  /**
   * Defines what wrap up codes are mapped to Key Performance Indicator.
   */
  wrapUpCodeConfig?: WrapUpCodeConfig;
}

export interface CreatePredictorRequest {
  /**
   * The KPI that the predictor attempts to maximize/minimize.
   */
  kpi: string;
  /**
   * The queue IDs associated with the predictor.
   */
  queueIds: string[];
  /**
   * Number of seconds allocated to predictive routing before attempting a different routing method. This is a value between 12 and 900 seconds.
   */
  routingTimeoutSeconds?: number;
  /**
   * The predictor schedule that determines when the predictor is used for routing interactions.
   */
  schedule?: PredictorSchedule;
  /**
   * The predictor balancing configuration to enable workload balancing
   */
  workloadBalancingConfig?: PredictorWorkloadBalancing;
}

export interface CreateQueueRequest {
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
  division?: WritableDivision;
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
  /**
   * The queue name
   */
  name: string;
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
   * The id of an existing queue to copy the settings (does not include GPR settings) from when creating a new queue.
   */
  sourceQueueId?: string;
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

export interface CreateRoutingSkill {
  /**
   * The division to which this skill will belong
   */
  divisionId?: string;
  /**
   * The name of the skill.
   */
  name: string;
}

export interface CreateUtilizationLabelRequest {
  /**
   * The utilization label name.
   */
  name: string;
  /**
   * Org level utilization settings for the new label. If not specified, default utilization settings will be applied.
   */
  utilization?: LabelUtilizationRequest;
}

export interface CustomSmtpServerRequest {
  /**
   * The ID of the integration that contains the SMTP configuration.
   */
  id?: string;
}

export interface Detail {
  entityId?: string;
  entityName?: string;
  errorCode?: string;
  fieldName?: string;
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

/**
 * Represents the DMARC verification result for an email domain
 */
export interface DmarcResult {
  /**
   * The date of the most recent check of the domain's DMARC DNS record. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateChecked: string;
  /**
   * The DMARC policy that was detected in the associated DNS record, if one is present
   * Allowed values: unknown, none, quarantine, reject
   * @readonly
   */
  detectedPolicy?: "unknown" | "none" | "quarantine" | "reject";
  /**
   * The minimum DMARC DNS record that Genesys Cloud recommends
   * @readonly
   */
  records: Record[];
  /**
   * The DMARC status of this domain
   * Allowed values: NotPresent, Invalid, Valid
   * @readonly
   */
  status: "NotPresent" | "Invalid" | "Valid";
}

export interface DnsRecordEntry {
  /**
   * the hostname of the DNS entry
   */
  host?: string;
  /**
   * the payload of the DNS entry
   */
  recordContents?: string;
  /**
   * the current status of the related verification process
   * Allowed values: Pending, Verified, Failed, Unknown
   */
  verificationStatus?: "Pending" | "Verified" | "Failed" | "Unknown";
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

/**
 * The domain list settings.
 */
export interface Domains {
  /**
   * Allow reply and forward to recipients included in the previous email, ignoring the authorized domains list
   */
  allowExistingEmailParticipants?: boolean;
  /**
   * Allow new outbound email (no existing conversation) to be sent to any domain, ignoring the authorized domains list.This setting applies only to new outbound emails sent on behalf of queue or agentless, NOT campaigns.This setting can only be true if allowExistingEmailParticipants is also true.
   */
  allowOutboundToAnyDomainAcd?: boolean;
  /**
   * The authorized domains settings for email processing.
   */
  authorizedDomains?: AuthorizedDomains;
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

export interface EmailErrorInfo {
  /**
   * Error Code
   * @readonly
   */
  code?: string;
  /**
   * Error Message
   * @readonly
   */
  message?: string;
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

export interface EmailOutboundDomainResult {
  /**
   * The DMARC verification status for this domain.
   * @readonly
   */
  dmarcVerificationResult?: DmarcResult;
  dnsCnameBounceRecord?: DnsRecordEntry;
  dnsTxtSendingRecord?: DnsRecordEntry;
  domainName?: string;
  /**
   * The email settings associated with this domain.
   */
  emailSetting?: EmailSetting;
  /**
   * Allowed values: RequestReceived, ProvisionRequestSentVendor, Provisioned, Error, Deprovisioned
   */
  senderStatus?: "RequestReceived" | "ProvisionRequestSentVendor" | "Provisioned" | "Error" | "Deprovisioned";
  /**
   * Allowed values: Unknown, EmailDomain, MockEmailDomain, EmailSmtpDomain
   */
  senderType?: "Unknown" | "EmailDomain" | "MockEmailDomain" | "EmailSmtpDomain";
}

/**
 * Email routing settings.
 */
export interface EmailSetting {
  /**
   * The domain list settings.
   */
  domains?: Domains;
  /**
   * The globally unique identifier for the settings.
   * @readonly
   */
  id: string;
  /**
   * The name of the email setting.
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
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

/**
 * Email Setting reference for email routing settings
 */
export interface EmailSettingReference {
  /**
   * The email setting unique identifier
   */
  id: string;
  name?: string;
  /**
   * The email setting URI
   * @readonly
   */
  selfUri?: string;
}

export interface EmailSetup {
  /**
   * The root PureCloud domain that all sub-domains are created from.
   */
  rootDomain?: string;
}

export interface EmailSummaryGenerationConfig {
  /**
   * Email summary is enabled.
   */
  enabled: boolean;
  /**
   * Configured summary setting object.
   */
  summarySetting?: EmailSummarySettingsEntity;
}

export interface EmailSummarySettingsEntity {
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
  /**
   * Returned upon a successful estimated wait time request.
   */
  results: PredictionResults[];
}

export interface ExpansionCriterium {
  threshold?: number;
  /**
   * Allowed values: TIMEOUT_SECONDS
   */
  type?: "TIMEOUT_SECONDS";
}

export interface Fallback {
  /**
   * Fallback actions.
   */
  actions?: CopilotFallbackAction[];
  /**
   * Fallback actions are enabled.
   */
  enabled?: boolean;
}

export interface Flow {
  active?: boolean;
  checkedInVersion?: FlowVersion;
  /**
   * Compatible flow types designate which flow types are allowed to embed a flow’s configuration within their own flow configuration.  Currently the only flows that can be embedded are Common Module flows and the embedding flow can invoke them using the Call Common Module action.
   * @readonly
   */
  compatibleFlowTypes?: string[];
  currentOperation?: Operation;
  debugVersion?: FlowVersion;
  deleted?: boolean;
  description?: string;
  /**
   * The division to which this entity belongs.
   */
  division?: WritableDivision;
  /**
   * The flow identifier
   */
  id?: string;
  /**
   * json schema describing the inputs for the flow
   */
  inputSchema?: Record<string, unknown>;
  /**
   * OAuth client that has the flow locked.
   */
  lockedClient?: DomainEntityRef;
  /**
   * User that has the flow locked.
   */
  lockedUser?: User;
  /**
   * The flow name
   */
  name: string;
  /**
   * Information about the natural language understanding configuration for the published version of the flow
   * @readonly
   */
  nluInfo?: NluInfo;
  /**
   * json schema describing the outputs for the flow
   */
  outputSchema?: Record<string, unknown>;
  publishedBy?: User;
  publishedVersion?: FlowVersion;
  savedVersion?: FlowVersion;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * List of supported languages for the published version of the flow.
   * @readonly
   */
  supportedLanguages?: SupportedLanguage[];
  system?: boolean;
  /**
   * Allowed values: BOT, BUSINESSPROCESS, COMMONMODULE, DIGITALBOT, EMAILSEND, INBOUNDCALL, INBOUNDCHAT, INBOUNDEMAIL, INBOUNDSHORTMESSAGE, INQUEUECALL, INQUEUEEMAIL, INQUEUESHORTMESSAGE, OUTBOUNDCALL, SECURECALL, SPEECH, SURVEYINVITE, VOICE, VOICEMAIL, VOICESURVEY, WORKFLOW, WORKITEM
   */
  type?: string;
  /**
   * Indicates whether virtual agent is enabled for this flow.
   */
  virtualAgentEnabled?: boolean;
  worktypeId?: string;
}

export interface FlowVersion {
  commitVersion?: string;
  /**
   * Compatible flow types designate which flow types are allowed to embed a flow’s configuration within their own flow configuration.  Currently the only flows that can be embedded are Common Module flows and the embedding flow can invoke them using the Call Common Module action.
   * @readonly
   */
  compatibleFlowTypes?: string[];
  configurationUri?: string;
  configurationVersion?: string;
  createdBy?: User;
  createdByClient?: DomainEntityRef;
  dateCheckedIn?: number;
  dateCreated?: number;
  /**
   * The date this version became the published version of the flow. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  datePublished?: string;
  /**
   * The date this version was no longer the published version of the flow. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  datePublishedEnd?: string;
  dateSaved?: number;
  debug?: boolean;
  generationId?: string;
  /**
   * The flow version identifier
   */
  id?: string;
  inputSchema?: JsonSchemaDocument;
  name?: string;
  /**
   * Information about the natural language understanding configuration for the flow version
   * @readonly
   */
  nluInfo?: NluInfo;
  outputSchema?: JsonSchemaDocument;
  publishResultUri?: string;
  secure?: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * List of supported languages for this version of the flow
   * @readonly
   */
  supportedLanguages?: SupportedLanguage[];
  /**
   * Allowed values: PUBLISH, CHECKIN, SAVE
   */
  type?: "PUBLISH" | "CHECKIN" | "SAVE";
  /**
   * Indicates whether virtual agent is enabled for this flow.
   */
  virtualAgentEnabled?: boolean;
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

export interface GoogleDialogflowConfig {
  /**
   * The conversation profiles for which the assistant will fetch transcription and knowledge suggestions.
   */
  conversationProfiles: ConversationProfile[];
  /**
   * The integration identifier with which the assistant will fetch transcriptions and knowledge suggestions.
   */
  integrationId?: string;
}

export interface GraphApiSettings {
  /**
   * Additional Graph API Server error information
   * @readonly
   */
  errorInfo?: EmailErrorInfo;
  /**
   * The Graph API server integration to use for emails.
   */
  integration?: DomainEntityRef;
  /**
   * Graph API Server Status
   * Allowed values: Active, Error, Inactive, IntegrationDeleted, Unknown
   * @readonly
   */
  status?: "Active" | "Error" | "Inactive" | "IntegrationDeleted" | "Unknown";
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

export interface HelpSettings {
  /**
   * List of keywords for compliance
   */
  keyword: string[];
  /**
   * The response configuration for the keywords
   */
  response: ComplianceResponse;
}

export interface IdentityResolutionQueueConfig {
  callOnBehalfOfQueue?: OutboundQueueIdentityResolutionConfig;
}

export interface Image {
  imageUri?: string;
  /**
   * Height and/or width of image. ex: 640x480 or x128
   */
  resolution?: string;
}

export interface ImapSettings {
  /**
   * Additional Imap Server error information
   * @readonly
   */
  errorInfo?: EmailErrorInfo;
  /**
   * The IMAP server integration to use for ingesting emails.
   */
  integration?: DomainEntityRef;
  /**
   * Imap Server Status
   * Allowed values: Active, AwaitingFolders, Error, Inactive, IntegrationDeleted, Unknown
   * @readonly
   */
  status?: "Active" | "AwaitingFolders" | "Error" | "Inactive" | "IntegrationDeleted" | "Unknown";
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

export interface InboundDomain {
  /**
   * The custom SMTP server integration to use when sending outbound emails from this domain.
   */
  customSMTPServer?: DomainEntityRef;
  /**
   * The DMARC verification status for this domain.
   * @readonly
   */
  dmarcVerificationResult?: DmarcResult;
  /**
   * The email settings associated with this domain.
   */
  emailSetting?: EmailSetting;
  /**
   * The GraphAPI server integration and settings to use for processing inbound and outbound emails.
   */
  graphApiSettings?: GraphApiSettings;
  /**
   * Unique Id of the domain such as: example.com
   */
  id?: string;
  /**
   * The IMAP server integration and settings to use for processing inbound emails.
   */
  imapSettings?: ImapSettings;
  /**
   * The DNS settings if the inbound domain is using a custom Mail From. These settings can only be used on InboundDomains where subDomain is false.
   */
  mailFromSettings?: MailFromResult;
  /**
   * Mx Record Status
   * Allowed values: VALID, INVALID, NOT_AVAILABLE
   */
  mxRecordStatus?: "VALID" | "INVALID" | "NOT_AVAILABLE";
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Indicates if this a PureCloud sub-domain.  If true, then the appropriate DNS records are created for sending/receiving email.
   */
  subDomain?: boolean;
}

export interface InboundDomainCreateRequest {
  /**
   * The custom SMTP server integration to use when sending outbound emails from this domain.
   */
  customSMTPServer?: DomainEntityRef;
  /**
   * The email settings to associate with this domain.
   */
  emailSetting?: EmailSettingReference;
  /**
   * The GraphAPI server integration and settings to use for processing inbound and outbound emails.
   */
  graphApiSettings?: GraphApiSettings;
  /**
   * Unique Id of the domain such as: example.com
   */
  id: string;
  /**
   * The IMAP server integration and settings to use for processing inbound emails.
   */
  imapSettings?: ImapSettings;
  /**
   * The DNS settings if the inbound domain is using a custom Mail From. These settings can only be used on InboundDomains where subDomain is false.
   */
  mailFromSettings?: MailFromResult;
  /**
   * Indicates if this a PureCloud sub-domain. If true, then the appropriate DNS records are created for sending/receiving email.
   */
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
  /**
   * The custom SMTP server integration to use when sending outbound emails from this domain.
   */
  customSMTPServer?: DomainEntityRef;
  /**
   * The email settings to associate with this domain.
   */
  emailSetting?: EmailSettingReference;
  /**
   * The GraphAPI server integration and settings to use for processing inbound and outbound emails.
   */
  graphApiSettings?: GraphApiSettings;
  /**
   * The IMAP server integration and settings to use for processing inbound emails.
   */
  imapSettings?: ImapSettings;
  /**
   * The DNS settings if the inbound domain is using a custom Mail From. These settings can only be used on InboundDomains where subDomain is false.
   */
  mailFromSettings?: MailFromResult;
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
  /**
   * Additional languages for intents
   */
  additionalLanguages?: Record<string, AdditionalLanguagesIntent>;
  /**
   * The description of the intent.
   */
  description?: string;
  /**
   * The references for the named entity used in this intent.This field is mutually exclusive with entityTypeBindings
   * @readonly
   */
  entityNameReferences?: string[];
  /**
   * The bindings for the named entity types used in this intent.This field is mutually exclusive with entityNameReferences and entities
   */
  entityTypeBindings?: NamedEntityTypeBinding[];
  /**
   * ID of the intent.
   * @readonly
   */
  id?: string;
  /**
   * The name of the intent.
   */
  name: string;
  /**
   * The utterances that act as training phrases for the intent.
   */
  utterances: NluUtterance[];
}

export interface IntentReference {
  /**
   * ID of the intent.
   * @readonly
   */
  id?: string;
  /**
   * The name of the intent.
   */
  name: string;
}

/**
 * A JSON Schema document.
 */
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
  /**
   * DateTime indicating when the Key Performance Indicator was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * DateTime indicating when the Key Performance Indicator was modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The description of the Key Performance Indicator.
   * @readonly
   */
  description?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The group the Key Performance Indicator belongs to.
   * Allowed values: Standard, Custom
   * @readonly
   */
  kpiGroup?: "Standard" | "Custom";
  /**
   * The type of Key Performance Indicator.
   * Allowed values: SalesConversion, Churn, Retention, SalesValue, HandleTime, NextContactAvoidance
   * @readonly
   */
  kpiType?: "SalesConversion" | "Churn" | "Retention" | "SalesValue" | "HandleTime" | "NextContactAvoidance";
  /**
   * The name of the Key Performance Indicator.
   * @readonly
   */
  name?: string;
  /**
   * The optimization type of the Key Performance Indicator.
   * Allowed values: Maximization, Minimization
   * @readonly
   */
  optimizationType?: "Maximization" | "Minimization";
  /**
   * Defines what outcome ids are mapped to Key Performance Indicator.
   * @readonly
   */
  outcomeConfig?: OutcomeConfig;
  /**
   * The problem type of the Key Performance Indicator.
   * Allowed values: Classification, Regression
   * @readonly
   */
  problemType?: "Classification" | "Regression";
  /**
   * Queue IDs on which KPI specification is used.
   * @readonly
   */
  queues?: string[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Source of values for Key Performance Indicator.
   * Allowed values: WrapUpCode, Outcome, None
   * @readonly
   */
  source?: "WrapUpCode" | "Outcome" | "None";
  /**
   * The status of the Key Performance Indicator.
   * Allowed values: Enabled, Disabled
   * @readonly
   */
  status?: "Enabled" | "Disabled";
  /**
   * Defines what wrap up codes are mapped to Key Performance Indicator.
   * @readonly
   */
  wrapUpCodeConfig?: WrapUpCodeConfig;
}

export interface KeyPerformanceIndicatorAssessment {
  /**
   * The overall result of the assessment for a key performance indicator.
   * Allowed values: Unknown, NotSupported, High, Low, Error
   * @readonly
   */
  assessmentResult?: "Unknown" | "NotSupported" | "High" | "Low" | "Error";
  /**
   * Set of checks executed as part of an assessment.
   * @readonly
   */
  checks?: Check[];
  /**
   * Name of the key performance indicator assessed.
   * @readonly
   */
  kpi?: string;
}

export interface KeyPerformanceIndicatorEntityListing {
  entities?: KeyPerformanceIndicator[];
}

export interface KeyPerformanceIndicatorType {
  /**
   * The id the Key Performance Indicator Type.
   * Allowed values: SalesConversion, Churn, Retention, SalesValue, HandleTime, NextContactAvoidance
   * @readonly
   */
  id?: "SalesConversion" | "Churn" | "Retention" | "SalesValue" | "HandleTime" | "NextContactAvoidance";
  /**
   * A set of kpi sources where values for a Key Performance Indicator are retrieved from.
   * @readonly
   */
  sources?: string[];
}

export interface KnowledgeAnswerConfig {
  /**
   * Knowledge answer is enabled.
   */
  enabled: boolean;
}

export interface KnowledgeBaseReference {
  /**
   * Flag that indicates the search on content is enabled for the knowledge base.
   */
  contentSearchEnabled?: boolean;
  /**
   * The globally unique identifier for the knowledge base.
   */
  id: string;
  /**
   * Language of the knowledge base
   * Allowed values: en-US, en-UK, en-AU, en-CA, en-HK, en-IN, en-IE, en-NZ, en-PH, en-SG, en-ZA, de-DE, de-AT, de-CH, es-AR, es-CO, es-MX, es-US, es-ES, fr-FR, fr-BE, fr-CA, fr-CH, pt-BR, pt-PT, nl-NL, nl-BE, it-IT, ca-ES, tr-TR, sv-SE, fi-FI, nb-NO, da-DK, ja-JP, ar-AE, zh-CN, zh-TW, zh-HK, ko-KR, pl-PL, hi-IN, th-TH, hu-HU, vi-VN, uk-UA, cs-CZ, fil-PH, ms-MY, he-IL, el-GR, ar-SA
   */
  languageCode?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface KnowledgeBaseWithDialectReference {
  /**
   * The globally unique identifier for the knowledge base.
   */
  id: string;
  /**
   * The dialect for the knowledge base.
   * Allowed values: en-ZA, en-AU, en-GB, en-IE, en-IN, en-US, es-US, es-ES, nl-NL, fr-CA, fr-FR, de-DE, it-IT, pt-PT, pt-BR, ar-AE, ja-JP, sv-SE, de-AT, de-CH, da-DK, fr-BE, fr-CH, es-MX, es-CO, ko-KR, hi-IN, tr-TR, es-AR, fi-FI, nb-NO, cs-CZ, hu-HU, th-TH, pl-PL, nl-BE, fil-PH, ms-MY, he-IL, el-GR, ca-ES, en-NZ, zh-HK, zh-TW, zh-CN, ar-SA
   */
  languageCode: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface KnowledgeSuggestionConfig {
  /**
   * The ID of knowledge base to query when Genesys is the knowledge suggestions provider.
   */
  knowledgeBase?: KnowledgeBaseReference;
  /**
   * The knowledge bases to query based on dialect, when Genesys is the knowledge suggestions provider.
   */
  knowledgeBases?: KnowledgeBaseWithDialectReference[];
  /**
   * Include segmented articles in knowledge suggestions.
   */
  receiveSegmentedArticles?: boolean;
  /**
   * The name of vendor used for knowledge suggestions.
   * Allowed values: GoogleDialogflow, GenesysKnowledge, GenesysKnowledgeV3, Unknown
   */
  vendorName: "GoogleDialogflow" | "GenesysKnowledge" | "GenesysKnowledgeV3" | "Unknown";
}

export interface KpiResult {
  /**
   * Total interactions not routed by predictive routing (GPR was off)
   * @readonly
   */
  interactionCountOff?: number;
  /**
   * Total interactions handled by predictive routing (GPR was on)
   * @readonly
   */
  interactionCountOn?: number;
  /**
   * Absolute metric (in which the KPI is based) total for the interactions not routed by predictive routing (GPR was off)
   * @readonly
   */
  kpiTotalOff?: number;
  /**
   * Absolute metric (in which the KPI is based) total for the interactions handled by predictive routing (GPR was on)
   * @readonly
   */
  kpiTotalOn?: number;
  /**
   * Media type used for the KPI
   * Allowed values: voice, email, message
   * @readonly
   */
  mediaType?: "voice" | "email" | "message";
  /**
   * The percentage benefit for this media type for the duration of the comparison period
   * @readonly
   */
  percentageBenefit?: number;
}

export interface LabelUtilizationRequest {
  /**
   * Defines other labels that can interrupt an interaction with this label.
   */
  interruptingLabelIds?: string[];
  /**
   * Defines the maximum number of interactions with this label that an agent can handle at one time.
   */
  maximumCapacity?: number;
}

export interface LabelUtilizationResponse {
  /**
   * Defines other labels that can interrupt an interaction with this label.
   */
  interruptingLabelIds?: string[];
  /**
   * Name of the label this utilization relates to.
   */
  labelName?: string;
  /**
   * Defines the maximum number of interactions with this label that an agent can handle at one time.
   */
  maximumCapacity?: number;
}

export interface Language {
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The language name.
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Allowed values: active, inactive, deleted
   */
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
  /**
   * Allowed values: agent.assistant, agentic.intent.classifier, agentic.virtual.agents, ai.inference, analytics.agents, analytics.alerting, analytics.data.extraction, analytics, analytics.realtime, analytics.reporting.settings, anomaly.detection, architect, audiohook, audiohook.monitor, audit, auth.api, authorization, automation.testing, bots, bots.voice, business.rules, callback, case.management, cobrowse, content.management, conversation, copilot, dataactions, datatables, directory, dsar, email, employee.engagement, event.orchestration, external.contacts, external.events.data.ingestion, gamification, gcv, gdpr, groups, guides, historical.adherence, infrastructureascode, integrations, intent.miner, internal.messaging, journey, knowledge, language.understanding, learning, limit.registry, marketplace, mcp.analytics.aggregates, mcp, media.communications, messaging, micro.frontend, multi.org, notifications, onboarding, organization.notice, outbound, platform.api, predictive.routing, presence, quality, recording, response.management, routing, scim, screen.monitoring, sda, search, secondary.automation.testing, skills, social.media, speech.and.text.analytics, speech.integration, supportability, task.management, telephony.configuration, usage, users, users.rules, video, voice.transcription, web.deployments, web.messaging, webchat, webhooks, workforce.management.adherence, workforce.management.agent.availability, workforce.management.forecast, workforce.management, workforce.management.scheduling.preferences, workforce.management.self.schedule, workforce.management.shift.trading, system
   */
  namespace?: string;
  value?: number;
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

export interface MailFromResult {
  /**
   * The custom MAIL FROM domain.
   */
  mailFromDomain: string;
  /**
   * The list of DNS records that pertain that need to exist for verification.
   */
  records?: Record[];
  /**
   * The verification status.
   * Allowed values: FAILED, PENDING, VERIFIED, UNKNOWN
   */
  status?: "FAILED" | "PENDING" | "VERIFIED" | "UNKNOWN";
}

export interface ManualSearchConfig {
  /**
   * Answer generation.
   */
  answerGeneration?: boolean;
  /**
   * Articles with answer highlights.
   */
  articlesWithAnswerHighlights?: boolean;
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

/**
 * Media type definition
 */
export interface MediaType {
  /**
   * The media type string as defined by RFC 2046. You can define specific types such as 'image/jpeg', 'video/mpeg', or specify wild cards for a range of types, 'image/*', or all types '* /*'. See https://www.iana.org/assignments/media-types/media-types.xhtml for a list of registered media types.
   */
  type?: string;
}

/**
 * Media type access definitions
 */
export interface MediaTypeAccess {
  /**
   * List of media types allowed for inbound messages from customers. If inbound messages from a customer contain media that is not in this list, the media will be dropped from the outbound message.
   */
  inbound?: MediaType[];
  /**
   * List of media types allowed for outbound messages to customers. If an outbound message is sent that contains media that is not in this list, the message will not be sent.
   */
  outbound?: MediaType[];
}

/**
 * Media types
 */
export interface MediaTypes {
  /**
   * Specify allowed media types for inbound and outbound messages. If this field is empty, all inbound and outbound media will be blocked.
   */
  allow?: MediaTypeAccess;
}

export interface MediaUtilization {
  /**
   * If true, then track non-ACD conversations against utilization
   */
  includeNonAcd?: boolean;
  /**
   * Defines the list of other media types that can interrupt a conversation of this media type.  Values include call, chat, email, callback, and message.
   */
  interruptableMediaTypes?: string[];
  /**
   * Defines the maximum number of conversations of this type that an agent can handle at one time.
   */
  maximumCapacity?: number;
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

export interface ModelConfig {
  /**
   * Use the latest model for summarization.
   */
  useLatestModel: boolean;
}

export interface NamedEntityAnnotation {
  /**
   * The name of the annotated named entity.
   */
  name: string;
}

export interface NamedEntityDefinition {
  /**
   * The name of the entity.
   */
  name: string;
  /**
   * The name of the entity type.
   */
  type: string;
}

export interface NamedEntityTypeBinding {
  /**
   * The name that this named entity type is bound to.
   */
  entityName: string;
  /**
   * The named entity type of the binding. It can be a built-in one such as builtin:number or a custom entity type such as BeverageType.
   */
  entityType: string;
}

export interface NamedEntityTypeDefinition {
  /**
   * Description of the of the named entity type.
   */
  description?: string;
  /**
   * The mechanism enabling detection of the named entity type.
   */
  mechanism: NamedEntityTypeMechanism;
  /**
   * The name of the entity type.
   */
  name: string;
}

export interface NamedEntityTypeItem {
  /**
   * Additional Language Synonyms for the given named entity value.
   */
  additionalLanguages?: Record<string, AdditionalLanguagesSynonyms>;
  /**
   * Synonyms for the given named entity value.
   */
  synonyms?: string[];
  /**
   * A value for an named entity type definition.
   */
  value: string;
}

export interface NamedEntityTypeMechanism {
  /**
   * Flag whether to allow for special characters during AI slot capture
   */
  allowSpecialChars?: boolean;
  /**
   * Examples for entity detection
   */
  examples?: NamedEntityTypeMechanismExample[];
  /**
   * The items that define the named entity type.
   */
  items: NamedEntityTypeItem[];
  /**
   * The maximum length of the entity resolved value
   */
  maxLength?: number;
  /**
   * The minimum length of the entity resolved value
   */
  minLength?: number;
  /**
   * Whether the named entity type is restricted to the items provided. Default: false
   */
  restricted?: boolean;
  /**
   * Subtype of detection mechanism
   * Allowed values: Alphanumeric, NumberSequence, FreeForm
   */
  subType?: "Alphanumeric" | "NumberSequence" | "FreeForm";
  /**
   * The type of the mechanism.
   * Allowed values: AI, DynamicDateTime, DynamicList, List, Regex, Unknown
   */
  type: "AI" | "DynamicDateTime" | "DynamicList" | "List" | "Regex" | "Unknown";
}

export interface NamedEntityTypeMechanismExample {
  /**
   * Resolved entity value
   */
  resolvedValue: string;
  /**
   * Example input text
   */
  text: string;
}

export interface NluConfig {
  /**
   * NLU domain.
   */
  domain: CopilotNluDomain;
  /**
   * Minimum confidence value of accepting NLU intents, must be greater than 0 and less than 1.
   */
  intentConfidenceThreshold: number;
}

export interface NluDomain {
  /**
   * The date when the NLU domain was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The date when the NLU domain was updated. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The draft version of that NLU domain.
   * @readonly
   */
  draftVersion?: NluDomainVersionReference;
  /**
   * The version of the NLU engine to use.
   */
  engineVersion?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The language culture of the NLU domain, e.g. `en-us`, `de-de`.
   */
  language?: string;
  /**
   * The last published version of that NLU domain.
   * @readonly
   */
  lastPublishedVersion?: NluDomainVersionReference;
  /**
   * The name of the NLU domain.
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface NluDomainVersion {
  /**
   * The date when the NLU domain version was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The date when the NLU domain version was updated. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The date when the NLU domain version was published. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  datePublished?: string;
  /**
   * The date when the NLU domain version was trained. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateTrained?: string;
  /**
   * The description of the NLU domain version.
   */
  description?: string;
  /**
   * The NLU domain of the version.
   * @readonly
   */
  domain?: NluDomain;
  /**
   * The entities defined for this NLU domain version.This field is mutually exclusive with entityTypeBindings
   */
  entities?: NamedEntityDefinition[];
  /**
   * The entity types defined for this NLU domain version.
   */
  entityTypes?: NamedEntityTypeDefinition[];
  /**
   * The evaluation status of the NLU domain version.
   * Allowed values: Unevaluated, Evaluating, Evaluated, Error
   * @readonly
   */
  evaluationStatus?: "Unevaluated" | "Evaluating" | "Evaluated" | "Error";
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The intents defined for this NLU domain version.
   */
  intents?: IntentDefinition[];
  /**
   * The language that the NLU domain version supports.
   */
  language: string;
  /**
   * Map of language code to NLU domain version UUID for multilingual domains.
   * @readonly
   */
  languageVersions?: Record<string, string>;
  /**
   * Whether this NLU domain version has been published.
   * @readonly
   */
  published?: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The training status of the NLU domain version.
   * Allowed values: Untrained, Training, Trained, Error, Unknown
   * @readonly
   */
  trainingStatus?: "Untrained" | "Training" | "Trained" | "Error" | "Unknown";
}

export interface NluDomainVersionReference {
  /**
   * The NLU domain of the version.
   * @readonly
   */
  domain?: NluDomain;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The intents defined for this NLU domain version.
   */
  intents?: IntentReference[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface NluInfo {
  /**
   * @readonly
   */
  domain?: AddressableEntityRef;
  engineVersion?: string;
  intents?: Intent[];
  nluData?: NluDomainVersion;
  /**
   * @readonly
   */
  version?: NluDomainVersion;
}

export interface NluUtterance {
  /**
   * ID of the utterance.
   * @readonly
   */
  id?: string;
  /**
   * The list of segments that that constitute this utterance for the given intent.
   */
  segments: NluUtteranceSegment[];
  /**
   * The source of the utterance.
   * Allowed values: Generated, User
   */
  source?: "Generated" | "User";
}

export interface NluUtteranceSegment {
  /**
   * The entity annotation of the segment.
   */
  entity?: NamedEntityAnnotation;
  /**
   * The text of the segment.
   */
  text: string;
}

export interface OAuthLastTokenIssued {
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateIssued?: string;
}

export interface OnDemandSummaryConfig {
  /**
   * On demand summary is enabled.
   */
  enabled: boolean;
}

export interface Operation {
  /**
   * Action name
   * Allowed values: CREATE, CHECKIN, CHECKOUT, DEBUG, DELETE, HISTORY, PUBLISH, REVERT, SAVE, STATE_CHANGE, UPDATE, VALIDATE
   */
  actionName?: "CREATE" | "CHECKIN" | "CHECKOUT" | "DEBUG" | "DELETE" | "HISTORY" | "PUBLISH" | "REVERT" | "SAVE" | "STATE_CHANGE" | "UPDATE" | "VALIDATE";
  /**
   * Action status
   * Allowed values: LOCKED, UNLOCKED, STARTED, PENDING_GENERATION, PENDING_BACKEND_NOTIFICATION, SUCCESS, FAILURE
   */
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
  /**
   * List of keywords for compliance
   */
  keyword: string[];
  /**
   * The response configuration for the keywords
   */
  response: ComplianceResponse;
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

export interface OutboundDomain {
  /**
   * CNAME registration Status
   */
  cnameVerificationResult?: VerificationResult;
  /**
   * DKIM registration Status
   */
  dkimVerificationResult?: VerificationResult;
  /**
   * The DMARC verification status for this domain.
   * @readonly
   */
  dmarcVerificationResult?: DmarcResult;
  /**
   * The email settings associated with this domain.
   */
  emailSetting?: EmailSetting;
  /**
   * Unique Id of the domain such as: example.com
   */
  id: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Sender Type
   * Allowed values: Unknown, EmailDomain, MockEmailDomain, EmailSmtpDomain
   */
  senderType?: "Unknown" | "EmailDomain" | "MockEmailDomain" | "EmailSmtpDomain";
}

export interface OutboundDomainCreateRequest {
  /**
   * The email settings to associate with this domain.
   */
  emailSetting?: EmailSettingReference;
  /**
   * Unique Id of the domain such as: example.com
   */
  id: string;
  /**
   * The domain such as: example.com
   */
  name: string;
  /**
   * Sender Type
   * Allowed values: Unknown, EmailDomain, MockEmailDomain, EmailSmtpDomain
   */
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
  /**
   * The custom SMTP server integration to use when sending outbound emails from this domain.
   */
  customSMTPServer?: CustomSmtpServerRequest;
  /**
   * The email settings to associate with this domain.
   */
  emailSetting?: EmailSettingReference;
  /**
   * Sender Type
   * Allowed values: Unknown, EmailDomain, MockEmailDomain, EmailSmtpDomain
   */
  senderType?: "Unknown" | "EmailDomain" | "MockEmailDomain" | "EmailSmtpDomain";
}

export interface OutboundQueueIdentityResolutionConfig {
  /**
   * The division to use when performing identity resolution.
   */
  division?: WritableStarrableDivision;
  /**
   * Whether the channel should resolve identities
   */
  resolveIdentities: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface OutcomeConfig {
  /**
   * A set of valid Outcome UUIDs used to optimize a KPI.
   */
  values?: string[];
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

export interface PatchPredictorRequest {
  /**
   * Number of seconds allocated to predictive routing before attempting a different routing method. This is a value between 12 and 900 seconds.
   */
  routingTimeoutSeconds?: number;
  /**
   * The predictor schedule that determines when the predictor is used for routing interactions.
   */
  schedule?: PredictorSchedule;
  /**
   * The predictor balancing configuration to enable workload balancing
   */
  workloadBalancingConfig?: PredictorWorkloadBalancing;
}

export interface PredictionResults {
  /**
   * Estimated wait time in seconds
   */
  estimatedWaitTimeSeconds: number;
  /**
   * Indicates the estimated wait time Formula
   * Allowed values: BEST, SIMPLE, ABANDON, PATIENCE_ABANDON, AI-ADJUSTED-AHT, POSITION-IN-QUEUE
   */
  formula: "BEST" | "SIMPLE" | "ABANDON" | "PATIENCE_ABANDON" | "AI-ADJUSTED-AHT" | "POSITION-IN-QUEUE";
  /**
   * Indicates the media type scope of this estimated wait time
   * Allowed values: ALL, CALL, CALLBACK, CHAT, EMAIL, SOCIALEXPRESSION, VIDEOCOMM, MESSAGE
   */
  intent?: "ALL" | "CALL" | "CALLBACK" | "CHAT" | "EMAIL" | "SOCIALEXPRESSION" | "VIDEOCOMM" | "MESSAGE";
  /**
   * This specifies the interaction label scoped to this estimated wait time calculation
   */
  label?: AddressableEntityRef;
}

export interface Predictor {
  /**
   * DateTime indicating when the predictor was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * DateTime indicating when the predictor was last updated. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * Predictor error code - optional details on why the predictor went into error state.
   * @readonly
   */
  errorCode?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The KPI that the predictor attempts to maximize/minimize.
   */
  kpi: string;
  /**
   * Predictor's models
   * @readonly
   */
  models?: PredictorModelBrief[];
  /**
   * The queue IDs associated with the predictor.
   */
  queues: AddressableEntityRef[];
  /**
   * Number of seconds allocated to predictive routing before attempting a different routing method. This is a value between 12 and 900 seconds.
   */
  routingTimeoutSeconds?: number;
  /**
   * The predictor schedule that determines when the predictor is used for routing interactions.
   */
  schedule?: PredictorSchedule;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The predictor state.
   * Allowed values: Created, Error, Active
   * @readonly
   */
  state?: "Created" | "Error" | "Active";
  /**
   * The predictor balancing configuration to enable workload balancing.
   */
  workloadBalancingConfig?: PredictorWorkloadBalancing;
}

export interface PredictorListing {
  entities?: Predictor[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface PredictorModel {
  /**
   * DateTime indicating when the model was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * DateTime indicating when the model was last trained. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateTrained?: string;
  features?: PredictorModelFeature[];
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The key performance indicator used in the model.
   * @readonly
   */
  kpi?: string;
  /**
   * The media type of the model.
   * Allowed values: voice, email, message
   * @readonly
   */
  mediaType?: "voice" | "email" | "message";
  /**
   * The List of Queues that are assessed for Predictive Routing.
   * @readonly
   */
  queues?: AddressableEntityRef[];
}

export interface PredictorModelBrief {
  /**
   * The date the model was modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The media type of the model.
   * Allowed values: voice, email, message
   * @readonly
   */
  mediaType?: "voice" | "email" | "message";
  /**
   * The model's retraining errors.
   * @readonly
   */
  retrainingErrors?: PredictorModelRetrainingError[];
  /**
   * The state of the model
   * Allowed values: Trained, Error, InvalidDataset, Inactive
   * @readonly
   */
  state?: "Trained" | "Error" | "InvalidDataset" | "Inactive";
}

export interface PredictorModelFeature {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The percentage of how important a feature is in the model.
   * @readonly
   */
  percentageImportance?: number;
  /**
   * The type of feature.
   * Allowed values: User, Customer, Other
   * @readonly
   */
  type?: "User" | "Customer" | "Other";
}

export interface PredictorModelFeatureListing {
  entities?: PredictorModelFeature[];
}

export interface PredictorModelRetrainingError {
  /**
   * Date when the first retraining failure happened. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateOfFirstOccurrence: string;
  /**
   * Error code describing model training failure.
   * Allowed values: NotEnoughData, ServiceError, UnknownError
   * @readonly
   */
  errorCode: "NotEnoughData" | "ServiceError" | "UnknownError";
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
}

export interface PredictorModels {
  entities?: PredictorModel[];
  predictorModels?: PredictorModel[];
}

export interface PredictorSchedule {
  /**
   * DateTime indicating when the predictor schedule was started. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateStarted?: string;
  /**
   * The predictor schedule type.
   * Allowed values: HourOnHourOff, OngoingValueMonitoring
   */
  scheduleType: "HourOnHourOff" | "OngoingValueMonitoring";
}

export interface PredictorWorkloadBalancing {
  /**
   * Flag to activate and deactivate workload balancing.
   */
  enabled: boolean;
  /**
   * Desired maximum occupancy threshold of agents. Must be between 0 and 100.
   */
  maximumOccupancy?: number;
  /**
   * Desired minimum occupancy threshold of agents. Must be between 0 and 100.
   */
  minimumOccupancy?: number;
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

export interface QueueMember {
  /**
   * The queue member's id.
   */
  id?: string;
  joined?: boolean;
  memberBy?: string;
  name?: string;
  ringNumber?: number;
  routingStatus?: RoutingStatus;
  /**
   * The URI for this object
   * @readonly
   */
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
  division?: WritableDivision;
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
  /**
   * The queue name
   */
  name: string;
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

export interface Recipient {
  /**
   * User that created this recipient
   */
  createdBy?: User;
  /**
   * Date this recipient was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Date this recipient was modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * An automate flow object which defines the set of actions to be taken, when a message is received by this recipient.
   */
  flow?: Flow;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The messenger type for this recipient
   * Allowed values: sms, facebook, twitter, whatsapp, webmessaging, instagram, open, apple, linkedin
   */
  messengerType?: "sms" | "facebook" | "twitter" | "whatsapp" | "webmessaging" | "instagram" | "open" | "apple" | "linkedin";
  /**
   * User that modified this recipient
   */
  modifiedBy?: User;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface RecipientFlow {
  /**
   * The flow identifier
   */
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
  /**
   * An automate flow object which defines the set of actions to be taken, when a message is received by this recipient.
   */
  flow?: RecipientFlow;
}

export interface Record {
  /**
   * The name of the record.
   */
  name: string;
  /**
   * The type of the record. (Example values:  MX, TXT, CNAME)
   */
  type: string;
  /**
   * The value of the record.
   */
  value: string;
}

export interface RequestScoredAgent {
  /**
   * Agent's user ID
   */
  id?: string;
  /**
   * Agent's score for the current conversation, from 0 - 100, higher being better
   */
  score?: number;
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

export interface RouteIdentityResolutionConfig {
  /**
   * The division to use when performing identity resolution.
   */
  division?: WritableStarrableDivision;
  /**
   * Whether the channel should resolve identities
   */
  resolveIdentities: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface RoutingConversationAttributesRequest {
  /**
   * Label requirement for the conversation.  To remove the label requirement (setting it to System Default Label), specify an empty string, i.e., "".
   */
  labelId?: string;
  /**
   * Language requirement for the conversation.  To remove the language requirement, specify an empty string, i.e., "".
   */
  languageId?: string;
  /**
   * Priority for the conversation.  Each point of priority is equivalent to one minute of time in queue.  Range:[-25000000, 25000000].  To reset, specify 0.
   * Minimum: -2.5e+07
   * Maximum: 2.5e+07
   */
  priority?: number;
  requestScoredAgents?: RequestScoredAgent[];
  /**
   * Skill requirements in form of expression for the conversation.  To remove the skill expression, specify an empty string, i.e., "".
   */
  skillExpression?: string;
  /**
   * Skill requirements for the conversation.  To remove all skill requirements, specify an empty list, i.e. [].
   */
  skillIds?: string[];
}

export interface RoutingConversationAttributesResponse {
  /**
   * Current label on in-queue conversation
   */
  label?: UtilizationLabel;
  /**
   * Current language on in-queue conversation
   */
  language?: Language;
  /**
   * Current priority value on in-queue conversation. Range:[-25000000, 25000000]
   */
  priority?: number;
  /**
   * Current scored agents on in-queue conversation
   */
  scoredAgents?: ScoredAgent[];
  /**
   * Current skill expression on in-queue conversation
   */
  skillExpression?: string;
  /**
   * Current skill expression ID on in-queue conversation
   */
  skillExpressionId?: string;
  /**
   * Current routing skills on in-queue conversation
   */
  skills?: RoutingSkill[];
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

export interface RoutingSettings {
  /**
   * Reset agent score when agent presence changes from off-queue to on-queue
   */
  resetAgentScoreOnPresenceChange?: boolean;
}

export interface RoutingSkill {
  /**
   * Date last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The id of the division this skill belongs to.
   */
  division?: Division;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The name of the skill.
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The current state for this skill.
   * Allowed values: active, inactive, deleted
   * @readonly
   */
  state?: "active" | "inactive" | "deleted";
  /**
   * Required when updating. Version must be the current version. Only the system can assign version.
   * @readonly
   */
  version?: string;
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

export interface RuleConfig {
  /**
   * Rule enabled.
   */
  enabled: boolean;
  /**
   * Rule ID.
   */
  id?: string;
  /**
   * Rule configuration.
   */
  rule: CopilotRule;
}

export interface RuleEngineConfig {
  /**
   * Fallback configuration.
   */
  fallback?: Fallback;
  /**
   * List of rules to evaluate by the engine.
   */
  rules: RuleConfig[];
}

export interface SMSAvailablePhoneNumberEntityListing {
  entities?: SmsAvailablePhoneNumber[];
}

export interface ScoredAgent {
  /**
   * The agent
   */
  agent?: DomainEntityRef;
  /**
   * Agent's score for the current conversation, from 0 - 100, higher being better
   */
  score?: number;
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

/**
 * A skill expression entity with ID, expression string (raw or normalized), and queue ID
 */
export interface SkillExpression {
  /**
   * The skill expression string (raw or normalized, as requested)
   */
  expression?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * The queue ID where the expression is used
   */
  queueId?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

/**
 * Request data for skill expression validation
 */
export interface SkillExpressionData {
  /**
   * The skill expression in raw format to validate
   */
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

/**
 * A validation error found in the expression
 */
export interface SkillExpressionValidationError {
  /**
   * Error code
   */
  code?: string;
  /**
   * Human-readable error message
   */
  message?: string;
  /**
   * Position in the expression where the error occurred (null if not applicable)
   */
  position?: number;
}

/**
 * Result of skill expression validation
 */
export interface SkillExpressionValidationResult {
  /**
   * List of validation errors (empty if valid)
   */
  errors?: SkillExpressionValidationError[];
  /**
   * Normalized SpEL expression (null if validation failed)
   */
  expression?: string;
  /**
   * Optional hint message (e.g., if expression is non-optimal or system is near capacity)
   */
  hint?: string;
  /**
   * List of skill references extracted from the expression (empty if no skills found and/or invalid expression)
   */
  skills?: SkillReference[];
  /**
   * Whether the expression is valid
   */
  valid?: boolean;
}

export interface SkillGroup {
  /**
   * Created date/time of the skill group. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Last modified date/time of the skill group. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * Group description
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
   * Estimated number of members in this group. It can take some time for the count to be updated after expressions are changed.
   * @readonly
   */
  memberCount?: number;
  /**
   * The group name.
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Conditions for this group
   */
  skillConditions: SkillGroupCondition[];
  /**
   * Group's filling status
   * Allowed values: InProgress, Complete
   * @readonly
   */
  status?: "InProgress" | "Complete";
}

export interface SkillGroupCondition {
  /**
   * Routing skill conditions that will be used for building the query
   */
  languageSkillConditions: SkillGroupLanguageCondition[];
  /**
   * Operator that will be applied to the conditions
   * Allowed values: And, Not, Or
   */
  operation: "And" | "Not" | "Or";
  /**
   * Routing skill conditions that will be used for building the query
   */
  routingSkillConditions: SkillGroupRoutingCondition[];
}

export interface SkillGroupDefinition {
  /**
   * Created date/time of the skill group. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Last modified date/time of the skill group. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * Group description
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
   * Estimated number of members in this group. It can take some time for the count to be updated after expressions are changed.
   * @readonly
   */
  memberCount?: number;
  /**
   * The group name.
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface SkillGroupEntityListing {
  entities?: SkillGroupDefinition[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface SkillGroupLanguageCondition {
  /**
   * Nested conditions to be applied to this skill condition
   */
  childConditions?: SkillGroupCondition[];
  /**
   * Comparator that will be applied to the proficiency
   * Allowed values: EqualTo, NotEqualTo, LessThan, GreaterThan, GreaterThanOrEqualTo, LessThanOrEqualTo
   */
  comparator: "EqualTo" | "NotEqualTo" | "LessThan" | "GreaterThan" | "GreaterThanOrEqualTo" | "LessThanOrEqualTo";
  /**
   * The language skill to be used in the skill condition query
   */
  languageSkill: string;
  /**
   * The skill proficiency that will be used for the language skill. Integer range 0-5
   */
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
  /**
   * Nested conditions to be applied to this skill condition
   */
  childConditions?: SkillGroupCondition[];
  /**
   * Comparator that will be applied to the proficiency
   * Allowed values: EqualTo, NotEqualTo, LessThan, GreaterThan, GreaterThanOrEqualTo, LessThanOrEqualTo
   */
  comparator: "EqualTo" | "NotEqualTo" | "LessThan" | "GreaterThan" | "GreaterThanOrEqualTo" | "LessThanOrEqualTo";
  /**
   * The skill proficiency that will be used for the routing skill. Integer range 0-5
   */
  proficiency: number;
  /**
   * The routing skill to be used in the skill condition query
   */
  routingSkill: string;
}

export interface SkillGroupWithMemberDivisions {
  /**
   * Created date/time of the skill group. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Last modified date/time of the skill group. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * Group description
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
   * Estimated number of members in this group. It can take some time for the count to be updated after expressions are changed.
   * @readonly
   */
  memberCount?: number;
  /**
   * Member divisions for this skill group
   */
  memberDivisions?: string[];
  /**
   * The group name.
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Conditions for this group
   */
  skillConditions: SkillGroupCondition[];
  /**
   * Group's filling status
   * Allowed values: InProgress, Complete
   * @readonly
   */
  status?: "InProgress" | "Complete";
}

/**
 * A skill reference extracted from the expression
 */
export interface SkillReference {
  /**
   * Skill UUID
   */
  id?: string;
  /**
   * Whether this is a language skill
   */
  isLanguageSkill?: boolean;
  /**
   * Skill name
   */
  name?: string;
}

export interface SkillsToRemove {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface SmsAddress {
  /**
   * The city in which this address is in
   */
  city?: string;
  /**
   * The ISO country code of this address
   */
  countryCode?: string;
  /**
   * The id of this address.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * The postal code this address is in
   */
  postalCode?: string;
  /**
   * The state or region this address is in
   */
  region?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The number and street address where this address is located.
   */
  street?: string;
  /**
   * In some countries, addresses are validated to comply with local regulation. In those countries, if the address you provide does not pass validation, it will not be accepted as an Address. This value will be true if the Address has been validated, or false for countries that don't require validation or if the Address is non-compliant.
   * @readonly
   */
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
  /**
   * This is used when the address is created. If the value is not set or true, then the system will, if necessary, auto-correct the address you provide. Set this value to false if the system should not auto-correct the address.
   */
  autoCorrectAddress?: boolean;
  /**
   * The city in which this address is in
   */
  city: string;
  /**
   * The ISO country code of this address
   */
  countryCode: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Name associated with this address
   */
  name: string;
  /**
   * The postal code this address is in
   */
  postalCode: string;
  /**
   * The state or region this address is in
   */
  region: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The number and street address where this address is located.
   */
  street: string;
}

export interface SmsAvailablePhoneNumber {
  /**
   * The address requirement needed for provisioning this number. If there is a requirement, the address must be the residence or place of business of the individual or entity using the phone number.
   * Allowed values: none, any, local, foreign
   */
  addressRequirement?: "none" | "any" | "local" | "foreign";
  /**
   * The capabilities of the phone number available for provisioning.
   */
  capabilities?: string[];
  /**
   * The city the phone number is associated with.
   */
  city?: string;
  /**
   * The ISO 3166-1 alpha-2 country code of the country this phone number is associated with.
   */
  countryCode?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * A phone number available for provisioning in E.164 format. E.g. +13175555555 or +34234234234
   */
  phoneNumber?: string;
  /**
   * The type of phone number available for provisioning.
   * Allowed values: local, mobile, tollfree, shortcode, alphanumeric
   */
  phoneNumberType?: "local" | "mobile" | "tollfree" | "shortcode" | "alphanumeric";
  /**
   * The region/province/state the phone number is associated with.
   */
  region?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface SmsIdentityResolutionConfig {
  /**
   * The division to use when performing identity resolution.
   */
  division?: WritableStarrableDivision;
  /**
   * Whether the channel should resolve identities
   */
  resolveIdentities: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface SmsPhoneNumber {
  /**
   * The id of an address attached to this phone number.
   */
  addressId?: SmsAddress;
  /**
   * Renewal time period of this phone number, if the phoneNumberType is shortcode.
   * Allowed values: Quarterly
   */
  autoRenewable?: "Quarterly";
  /**
   * Contract end date of this phone number, if the phoneNumberType is shortcode. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  cancellationDate?: string;
  /**
   * The capabilities of the phone number available for provisioning.
   * @readonly
   */
  capabilities?: string[];
  /**
   * Compliance configuration for short codes, including help, stop and opt in.
   */
  compliance?: Compliance;
  /**
   * Localized country name for the country code this phone number belongs too
   */
  country?: string;
  /**
   * The ISO 3166-1 alpha-2 country code of the country this phone number is associated with.
   */
  countryCode?: string;
  /**
   * User that provisioned this phone number
   */
  createdBy?: User;
  /**
   * Date this phone number was provisioned. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Date this phone number was modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The Genesys Cloud integration this phone number belongs to.
   */
  integration?: DomainEntityRef;
  /**
   * User that last modified this phone number
   */
  modifiedBy?: User;
  name?: string;
  /**
   * A phone number provisioned for SMS communications.
   */
  phoneNumber: string;
  /**
   * Status of the provisioned phone number.
   * Allowed values: INVALID, ACTIVE, PORTING, PENDING, PENDING_CANCELLATION, INITIATED
   */
  phoneNumberStatus?: "INVALID" | "ACTIVE" | "PORTING" | "PENDING" | "PENDING_CANCELLATION" | "INITIATED";
  /**
   * Type of the phone number provisioned.
   * Allowed values: local, mobile, tollfree, shortcode, alphanumeric
   * @readonly
   */
  phoneNumberType?: "local" | "mobile" | "tollfree" | "shortcode" | "alphanumeric";
  /**
   * Is set to false, if the phone number is provisioned through a SMS provider, outside of PureCloud
   */
  provisionedThroughPureCloud?: boolean;
  /**
   * Status of latest asynchronous provisioning action
   */
  provisioningStatus?: SmsProvisioningStatus;
  /**
   * Date this phone number was purchased, if the phoneNumberType is shortcode. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  purchaseDate?: string;
  /**
   * Contract renewal date of this phone number, if the phoneNumberType is shortcode. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  renewalDate?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * BillingType of this phone number, if the phoneNumberType is shortcode.
   * Allowed values: Basic, Vanity
   */
  shortCodeBillingType?: "Basic" | "Vanity";
  /**
   * Defines the media SupportedContent profile configured for an MMS capable phone number. If no custom profile is assigned, the phone number uses the system's "SMS Default" profile. The "SMS Default" profile allows all media types (* /*) for inbound messages and specific image types (image/gif, image/jpeg, image/png) for outbound messages. When the "SMS Default" profile is in use, this field will contain the profile name and media types, but will not have an 'id' or 'selfUri' field. To customize media filtering, assign a custom supported content profile using the PATCH endpoint.
   */
  supportedContent?: SupportedContentReference;
  /**
   * Set to true if this phone number has the capability to support MMS
   */
  supportsMms?: boolean;
  /**
   * Set to true if this phone number has the capability to support SMS
   */
  supportsSms?: boolean;
  /**
   * Set to true if this phone number has the capability to support voice
   */
  supportsVoice?: boolean;
  /**
   * Version number required for updates.
   */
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
  /**
   * Compliance configuration for short codes, including help, stop and opt in.
   */
  compliance?: Compliance;
  /**
   * The ISO 3166-1 alpha-2 country code of the country this phone number is associated with.
   */
  countryCode: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The id of the Genesys Cloud integration this phone number belongs to.
   */
  integrationId: string;
  /**
   * A phone number to be used for SMS communications. E.g. +13175555555 or +34234234234
   */
  phoneNumber: string;
  /**
   * Type of the phone number provisioned.
   * Allowed values: local, mobile, tollfree, shortcode
   */
  phoneNumberType: "local" | "mobile" | "tollfree" | "shortcode";
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Defines the media SupportedContent profile configured for an MMS capable phone number.
   */
  supportedContent?: SupportedContentReference;
}

export interface SmsPhoneNumberPatchRequest {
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
   * Defines the media SupportedContent profile configured for an MMS capable phone number.
   */
  supportedContent?: SupportedContentReference;
}

export interface SmsPhoneNumberProvision {
  /**
   * The id of an address added on your account. Due to regulatory requirements in some countries, an address may be required when provisioning a sms number. In those cases you should provide the provisioned sms address id here
   */
  addressId?: string;
  /**
   * The ISO 3166-1 alpha-2 country code of the country this phone number is associated with.
   */
  countryCode: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * A phone number to be used for SMS communications. E.g. +13175555555 or +34234234234
   */
  phoneNumber: string;
  /**
   * Type of the phone number provisioned.
   * Allowed values: local, mobile, tollfree, shortcode
   */
  phoneNumberType: "local" | "mobile" | "tollfree" | "shortcode";
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Defines the media SupportedContent profile configured for an MMS capable phone number.
   */
  supportedContent?: SupportedContentReference;
}

export interface SmsProvisioningStatus {
  /**
   * Provisioning action
   * Allowed values: Unknown, Create, Update, Delete
   */
  action?: "Unknown" | "Create" | "Update" | "Delete";
  /**
   * Any error associated with a Failed state
   */
  error?: ErrorBody;
  /**
   * Provisioning state
   * Allowed values: Running, Completed, Failed
   */
  state?: "Running" | "Completed" | "Failed";
  /**
   * The phone number version associated with the provisioning action
   */
  version?: number;
}

export interface StarrableDivision {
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

export interface StopSettings {
  /**
   * List of keywords for compliance
   */
  keyword: string[];
  /**
   * The response configuration for the keywords
   */
  response: ComplianceResponse;
}

export interface SummaryGenerationConfig {
  /**
   * Copilot generated summary is enabled.
   */
  enabled: boolean;
  /**
   * Model configuration for summarization.
   */
  modelConfig?: ModelConfig;
  /**
   * On-demand summary configuration.
   */
  onDemandSummaryConfig?: OnDemandSummaryConfig;
  /**
   * Summary retention time in seconds. Can only be modified on the parent assistant.
   * Minimum: 3600
   * Maximum: 864000
   */
  retentionSeconds?: number;
  /**
   * Configured summary setting object.
   */
  summarySetting?: SummarySettingEntity;
}

export interface SummarySettingEntity {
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

export interface SupportedContentReference {
  /**
   * The SupportedContent unique identifier associated with this integration or phone number
   */
  id: string;
  /**
   * Media types definition for the supported content
   * @readonly
   */
  mediaTypes?: MediaTypes;
  /**
   * The SupportedContent profile name
   * @readonly
   */
  name?: string;
  /**
   * The SupportedContent profile URI
   * @readonly
   */
  selfUri?: string;
}

export interface SupportedLanguage {
  /**
   * Whether or not this language is the default language
   * @readonly
   */
  isDefault?: boolean;
  /**
   * Architect supported language tag, e.g. en-us, es-us
   * @readonly
   */
  language?: string;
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

export interface TestMessage {
  /**
   * The sender of the email message.
   */
  from: EmailAddress;
  /**
   * The html body of the email message
   */
  htmlBody?: string;
  /**
   * After the message has been sent, this is the value of the Message-ID email header.
   * @readonly
   */
  id?: string;
  /**
   * The subject of the email message.
   */
  subject?: string;
  /**
   * The text body of the email message.
   */
  textBody: string;
  /**
   * The time when the message was sent. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  time?: string;
  /**
   * The recipients of the email message.
   */
  to: EmailAddress[];
}

export interface TranscriptionConfig {
  /**
   * The name of the vendor used for speech transcription.
   * Allowed values: GoogleDialogflow, Unknown, Genesys
   */
  vendorName: "GoogleDialogflow" | "Unknown" | "Genesys";
}

export interface TranscriptionSettings {
  /**
   * Setting to enable/disable content search
   */
  contentSearchEnabled?: boolean;
  /**
   * Boolean flag indicating whether low latency transcription via Notification API is enabled
   */
  lowLatencyTranscriptionEnabled?: boolean;
  /**
   * Setting to enable/disable PCI DSS Redaction
   */
  pciDssRedactionEnabled?: boolean;
  /**
   * Setting to enable/disable PII Redaction
   */
  piiRedactionEnabled?: boolean;
  /**
   * Setting to enable/disable transcription capability
   * Allowed values: Disabled, EnabledGlobally, EnabledQueueFlow
   */
  transcription: "Disabled" | "EnabledGlobally" | "EnabledQueueFlow";
  /**
   * Configure confidence threshold. The possible values are from 1 to 100.
   */
  transcriptionConfidenceThreshold: number;
}

export interface UpdateKpiRequest {
  /**
   * The description of the Key Performance Indicator.
   */
  description?: string;
  /**
   * The name of the Key Performance Indicator.
   */
  name?: string;
  /**
   * Key Performance Indicator status which can be Enabled or Disabled.
   * Allowed values: Enabled, Disabled
   */
  status?: "Enabled" | "Disabled";
}

export interface UpdateSkillDivisionRequest {
  /**
   * The division to which this skill will belong
   */
  divisionId?: string;
}

export interface UpdateUtilizationLabelRequest {
  /**
   * The utilization label name.
   */
  name: string;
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

export interface UserQueue {
  /**
   * The ACW settings for the queue.
   */
  acwSettings?: AcwSettings;
  /**
   * The Agent Owned Routing settings for the queue
   */
  agentOwnedRouting?: AgentOwnedRouting;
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
   */
  id?: string;
  joined?: boolean;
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

export interface UserSkillGroupEntityListing {
  entities?: SkillGroup[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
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

export interface UtilizationLabel {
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
  /**
   * Map of label ids to utilization settings.
   */
  labelUtilizations?: Record<string, LabelUtilizationRequest>;
  /**
   * Max number of inbound voice calls.
   */
  maxInboundCalls?: number;
  /**
   * Map of media type to utilization settings.
   */
  utilization?: Record<string, MediaUtilization>;
}

export interface UtilizationResponse {
  /**
   * Map of label ids to utilization settings.
   */
  labelUtilizations?: Record<string, LabelUtilizationResponse>;
  /**
   * Max number of inbound voice calls.
   */
  maxInboundCalls?: number;
  /**
   * Map of media type to utilization settings.
   */
  utilization?: Record<string, MediaUtilization>;
}

export interface VerificationResult {
  /**
   * The list of DNS records that pertain that need to exist for verification.
   */
  records?: Record[];
  /**
   * The verification status.
   * Allowed values: FAILED, PENDING, VERIFIED, UNKNOWN
   */
  status?: "FAILED" | "PENDING" | "VERIFIED" | "UNKNOWN";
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

export interface WrapUpCodeConfig {
  /**
   * A set of valid Wrap Up Code UUIDs used to optimize a KPI.
   */
  values: string[];
}

export interface WrapUpCodeReference {
  /**
   * The globally unique identifier for the object.
   */
  id?: string;
}

export interface WrapupCode {
  /**
   * The ID of the user that created the wrap-up code.
   */
  createdBy?: string;
  /**
   * Date when the wrap-up code was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Date when the wrap-up code was last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The wrap-up code description.
   */
  description?: string;
  /**
   * The division to which this entity belongs.
   */
  division?: StarrableDivision;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The ID of the user that modified the wrap-up code.
   */
  modifiedBy?: string;
  /**
   * The wrap-up code name.
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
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
  /**
   * Copilot generated wrapup code prediction is enabled.
   */
  enabled: boolean;
}

export interface WrapupCodeRequest {
  /**
   * The ID of the user that created the wrap-up code.
   */
  createdBy?: string;
  /**
   * Date when the wrap-up code was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Date when the wrap-up code was last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The wrap-up code description.
   */
  description?: string;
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
   * The ID of the user that modified the wrap-up code.
   */
  modifiedBy?: string;
  /**
   * The wrap-up code name.
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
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

export interface WritableEntity {
  /**
   * The globally unique identifier for the object.
   */
  id?: string;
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

/** Options for {@link deleteRoutingAssessment}. */
export interface deleteRoutingAssessmentOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteRoutingAssessment calls the DELETE /api/v2/routing/assessments/{assessmentId} endpoint. Delete single benefit assessment.
 */
export declare function deleteRoutingAssessment(
  client: GenesysPKCEClient,
  assessmentId: string,
  options?: deleteRoutingAssessmentOptions
): Promise<void>;

/** Options for {@link deleteRoutingDirectroutingbackupSettingsMe}. */
export interface deleteRoutingDirectroutingbackupSettingsMeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteRoutingDirectroutingbackupSettingsMe calls the DELETE /api/v2/routing/directroutingbackup/settings/me endpoint. Delete the user's Direct Routing Backup settings and revert to the Direct Routing Queue default.
 */
export declare function deleteRoutingDirectroutingbackupSettingsMe(
  client: GenesysPKCEClient,
  options?: deleteRoutingDirectroutingbackupSettingsMeOptions
): Promise<void>;

/** Options for {@link deleteRoutingEmailDomain}. */
export interface deleteRoutingEmailDomainOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteRoutingEmailDomain calls the DELETE /api/v2/routing/email/domains/{domainId} endpoint. Delete a domain
 */
export declare function deleteRoutingEmailDomain(
  client: GenesysPKCEClient,
  domainId: string,
  options?: deleteRoutingEmailDomainOptions
): Promise<void>;

/** Options for {@link deleteRoutingEmailDomainRoute}. */
export interface deleteRoutingEmailDomainRouteOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteRoutingEmailDomainRoute calls the DELETE /api/v2/routing/email/domains/{domainName}/routes/{routeId} endpoint. Delete a route
 */
export declare function deleteRoutingEmailDomainRoute(
  client: GenesysPKCEClient,
  domainName: string,
  routeId: string,
  options?: deleteRoutingEmailDomainRouteOptions
): Promise<InboundRoute>;

/** Options for {@link deleteRoutingEmailOutboundDomain}. */
export interface deleteRoutingEmailOutboundDomainOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteRoutingEmailOutboundDomain calls the DELETE /api/v2/routing/email/outbound/domains/{domainId} endpoint. Delete an outbound domain
 */
export declare function deleteRoutingEmailOutboundDomain(
  client: GenesysPKCEClient,
  domainId: string,
  options?: deleteRoutingEmailOutboundDomainOptions
): Promise<void>;

/** Options for {@link deleteRoutingEmailSettingEmailSettingId}. */
export interface deleteRoutingEmailSettingEmailSettingIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteRoutingEmailSettingEmailSettingId calls the DELETE /api/v2/routing/email/setting/{emailSettingId} endpoint. Delete an email setting. Removes the email setting and its associated settings
 */
export declare function deleteRoutingEmailSettingEmailSettingId(
  client: GenesysPKCEClient,
  emailSettingId: string,
  options?: deleteRoutingEmailSettingEmailSettingIdOptions
): Promise<void>;

/** Options for {@link deleteRoutingLanguage}. */
export interface deleteRoutingLanguageOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteRoutingLanguage calls the DELETE /api/v2/routing/languages/{languageId} endpoint. Delete a routing language
 */
export declare function deleteRoutingLanguage(
  client: GenesysPKCEClient,
  languageId: string,
  options?: deleteRoutingLanguageOptions
): Promise<void>;

/** Options for {@link deleteRoutingPredictor}. */
export interface deleteRoutingPredictorOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteRoutingPredictor calls the DELETE /api/v2/routing/predictors/{predictorId} endpoint. Delete single predictor.
 */
export declare function deleteRoutingPredictor(
  client: GenesysPKCEClient,
  predictorId: string,
  options?: deleteRoutingPredictorOptions
): Promise<void>;

/** Options for {@link deleteRoutingPredictorsKeyperformanceindicator}. */
export interface deleteRoutingPredictorsKeyperformanceindicatorOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteRoutingPredictorsKeyperformanceindicator calls the DELETE /api/v2/routing/predictors/keyperformanceindicators/{kpiId} endpoint. Delete a custom Key Performance Indicator.
 */
export declare function deleteRoutingPredictorsKeyperformanceindicator(
  client: GenesysPKCEClient,
  kpiId: string,
  options?: deleteRoutingPredictorsKeyperformanceindicatorOptions
): Promise<void>;

/** Options for {@link deleteRoutingQueue}. */
export interface deleteRoutingQueueOptions {
  /**
   * forceDelete
   */
  forceDelete?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteRoutingQueue calls the DELETE /api/v2/routing/queues/{queueId} endpoint. Delete a queue
 */
export declare function deleteRoutingQueue(
  client: GenesysPKCEClient,
  queueId: string,
  options?: deleteRoutingQueueOptions
): Promise<void>;

/** Options for {@link deleteRoutingQueueMember}. */
export interface deleteRoutingQueueMemberOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteRoutingQueueMember calls the DELETE /api/v2/routing/queues/{queueId}/members/{memberId} endpoint. Delete a queue member.
 */
export declare function deleteRoutingQueueMember(
  client: GenesysPKCEClient,
  queueId: string,
  memberId: string,
  options?: deleteRoutingQueueMemberOptions
): Promise<void>;

/** Options for {@link deleteRoutingQueueUser}. */
export interface deleteRoutingQueueUserOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteRoutingQueueUser calls the DELETE /api/v2/routing/queues/{queueId}/users/{memberId} endpoint. DEPRECATED: use DELETE /routing/queues/{queueId}/members/{memberId}.  Delete queue member.
 * @deprecated
 */
export declare function deleteRoutingQueueUser(
  client: GenesysPKCEClient,
  queueId: string,
  memberId: string,
  options?: deleteRoutingQueueUserOptions
): Promise<void>;

/** Options for {@link deleteRoutingQueueWrapupcode}. */
export interface deleteRoutingQueueWrapupcodeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteRoutingQueueWrapupcode calls the DELETE /api/v2/routing/queues/{queueId}/wrapupcodes/{codeId} endpoint. Delete a wrap-up code from a queue
 */
export declare function deleteRoutingQueueWrapupcode(
  client: GenesysPKCEClient,
  queueId: string,
  codeId: string,
  options?: deleteRoutingQueueWrapupcodeOptions
): Promise<void>;

/** Options for {@link deleteRoutingSettings}. */
export interface deleteRoutingSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteRoutingSettings calls the DELETE /api/v2/routing/settings endpoint. Delete an organization's routing settings
 */
export declare function deleteRoutingSettings(
  client: GenesysPKCEClient,
  options?: deleteRoutingSettingsOptions
): Promise<void>;

/** Options for {@link deleteRoutingSkill}. */
export interface deleteRoutingSkillOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteRoutingSkill calls the DELETE /api/v2/routing/skills/{skillId} endpoint. Delete Routing Skill
 */
export declare function deleteRoutingSkill(
  client: GenesysPKCEClient,
  skillId: string,
  options?: deleteRoutingSkillOptions
): Promise<void>;

/** Options for {@link deleteRoutingSkillexpression}. */
export interface deleteRoutingSkillexpressionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteRoutingSkillexpression calls the DELETE /api/v2/routing/skillexpressions/{expressionId} endpoint. Archive a skill expression to remove it from the set of active expressions
 */
export declare function deleteRoutingSkillexpression(
  client: GenesysPKCEClient,
  expressionId: string,
  options?: deleteRoutingSkillexpressionOptions
): Promise<void>;

/** Options for {@link deleteRoutingSkillexpressions}. */
export interface deleteRoutingSkillexpressionsOptions {
  /**
   * Expression ID(s) to filter. Repeat for multiple or use comma-separated list.
   */
  id?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteRoutingSkillexpressions calls the DELETE /api/v2/routing/skillexpressions endpoint. Archive a set of skill expressions to remove them from the set of active expressions
 */
export declare function deleteRoutingSkillexpressions(
  client: GenesysPKCEClient,
  options?: deleteRoutingSkillexpressionsOptions
): Promise<void>;

/** Options for {@link deleteRoutingSkillgroup}. */
export interface deleteRoutingSkillgroupOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteRoutingSkillgroup calls the DELETE /api/v2/routing/skillgroups/{skillGroupId} endpoint. Remove skill group definition
 */
export declare function deleteRoutingSkillgroup(
  client: GenesysPKCEClient,
  skillGroupId: string,
  options?: deleteRoutingSkillgroupOptions
): Promise<void>;

/** Options for {@link deleteRoutingSmsAddress}. */
export interface deleteRoutingSmsAddressOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteRoutingSmsAddress calls the DELETE /api/v2/routing/sms/addresses/{addressId} endpoint. Delete an Address by Id for SMS
 */
export declare function deleteRoutingSmsAddress(
  client: GenesysPKCEClient,
  addressId: string,
  options?: deleteRoutingSmsAddressOptions
): Promise<void>;

/** Options for {@link deleteRoutingSmsPhonenumber}. */
export interface deleteRoutingSmsPhonenumberOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteRoutingSmsPhonenumber calls the DELETE /api/v2/routing/sms/phonenumbers/{phoneNumberId} endpoint. Delete a phone number provisioned for SMS.
 */
export declare function deleteRoutingSmsPhonenumber(
  client: GenesysPKCEClient,
  phoneNumberId: string,
  options?: deleteRoutingSmsPhonenumberOptions
): Promise<void>;

/** Options for {@link deleteRoutingUserDirectroutingbackupSettings}. */
export interface deleteRoutingUserDirectroutingbackupSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteRoutingUserDirectroutingbackupSettings calls the DELETE /api/v2/routing/users/{userId}/directroutingbackup/settings endpoint. Delete the user's Direct Routing Backup settings and revert to the Direct Routing Queue default.
 */
export declare function deleteRoutingUserDirectroutingbackupSettings(
  client: GenesysPKCEClient,
  userId: string,
  options?: deleteRoutingUserDirectroutingbackupSettingsOptions
): Promise<void>;

/** Options for {@link deleteRoutingUserUtilization}. */
export interface deleteRoutingUserUtilizationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteRoutingUserUtilization calls the DELETE /api/v2/routing/users/{userId}/utilization endpoint. Delete the user's max utilization settings and revert to the organization-wide default.
 */
export declare function deleteRoutingUserUtilization(
  client: GenesysPKCEClient,
  userId: string,
  options?: deleteRoutingUserUtilizationOptions
): Promise<void>;

/** Options for {@link deleteRoutingUtilization}. */
export interface deleteRoutingUtilizationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteRoutingUtilization calls the DELETE /api/v2/routing/utilization endpoint. Delete the organization-wide max utilization settings and revert to the system default.
 */
export declare function deleteRoutingUtilization(
  client: GenesysPKCEClient,
  options?: deleteRoutingUtilizationOptions
): Promise<void>;

/** Options for {@link deleteRoutingUtilizationLabel}. */
export interface deleteRoutingUtilizationLabelOptions {
  /**
   * Remove all label usages (if found) without warning
   * Default: false
   */
  forceDelete?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteRoutingUtilizationLabel calls the DELETE /api/v2/routing/utilization/labels/{labelId} endpoint. Delete a utilization label
 */
export declare function deleteRoutingUtilizationLabel(
  client: GenesysPKCEClient,
  labelId: string,
  options?: deleteRoutingUtilizationLabelOptions
): Promise<void>;

/** Options for {@link deleteRoutingWrapupcode}. */
export interface deleteRoutingWrapupcodeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteRoutingWrapupcode calls the DELETE /api/v2/routing/wrapupcodes/{codeId} endpoint. Delete wrap-up code
 */
export declare function deleteRoutingWrapupcode(
  client: GenesysPKCEClient,
  codeId: string,
  options?: deleteRoutingWrapupcodeOptions
): Promise<void>;

/** Options for {@link getRoutingAssessment}. */
export interface getRoutingAssessmentOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingAssessment calls the GET /api/v2/routing/assessments/{assessmentId} endpoint. Retrieve a single benefit assessment.
 */
export declare function getRoutingAssessment(
  client: GenesysPKCEClient,
  assessmentId: string,
  options?: getRoutingAssessmentOptions
): Promise<BenefitAssessment>;

/** Options for {@link getRoutingAssessments}. */
export interface getRoutingAssessmentsOptions {
  /**
   * The cursor that points to the start of the set of entities that has been returned.
   */
  before?: string;
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /**
   * Number of entities to return. Maximum of 200. Deprecated in favour of pageSize
   */
  limit?: string;
  /**
   * Number of entities to return. Maximum of 200.
   */
  pageSize?: string;
  /**
   * Queue ID(s) to filter assessments by.
   */
  queueId?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingAssessments calls the GET /api/v2/routing/assessments endpoint. Retrieve all benefit assessments.
 */
export declare function getRoutingAssessments(
  client: GenesysPKCEClient,
  options?: getRoutingAssessmentsOptions
): Promise<AssessmentListing>;

/** Options for {@link getRoutingAssessmentsJob}. */
export interface getRoutingAssessmentsJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingAssessmentsJob calls the GET /api/v2/routing/assessments/jobs/{jobId} endpoint. Retrieve a single benefit assessments job.
 */
export declare function getRoutingAssessmentsJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getRoutingAssessmentsJobOptions
): Promise<BenefitAssessmentJob>;

/** Options for {@link getRoutingAssessmentsJobs}. */
export interface getRoutingAssessmentsJobsOptions {
  /**
   * Division ID(s) to filter assessment jobs by.
   */
  divisionId?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingAssessmentsJobs calls the GET /api/v2/routing/assessments/jobs endpoint. Retrieve all benefit assessment jobs.
 */
export declare function getRoutingAssessmentsJobs(
  client: GenesysPKCEClient,
  options?: getRoutingAssessmentsJobsOptions
): Promise<AssessmentJobListing>;

/** Options for {@link getRoutingAvailablemediatypes}. */
export interface getRoutingAvailablemediatypesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingAvailablemediatypes calls the GET /api/v2/routing/availablemediatypes endpoint. Get available media types
 */
export declare function getRoutingAvailablemediatypes(
  client: GenesysPKCEClient,
  options?: getRoutingAvailablemediatypesOptions
): Promise<AvailableMediaTypeEntityListing>;

/** Options for {@link getRoutingDirectroutingbackupSettingsMe}. */
export interface getRoutingDirectroutingbackupSettingsMeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingDirectroutingbackupSettingsMe calls the GET /api/v2/routing/directroutingbackup/settings/me endpoint. Get the user's Direct Routing Backup settings.
 */
export declare function getRoutingDirectroutingbackupSettingsMe(
  client: GenesysPKCEClient,
  options?: getRoutingDirectroutingbackupSettingsMeOptions
): Promise<AgentDirectRoutingBackupSettings>;

/** Options for {@link getRoutingEmailDomain}. */
export interface getRoutingEmailDomainOptions {
  /**
   * Expand options. Valid values: settings
   * Allowed values: settings
   */
  expand?: "settings";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingEmailDomain calls the GET /api/v2/routing/email/domains/{domainId} endpoint. Get domain
 */
export declare function getRoutingEmailDomain(
  client: GenesysPKCEClient,
  domainId: string,
  options?: getRoutingEmailDomainOptions
): Promise<InboundDomain>;

/** Options for {@link getRoutingEmailDomainDkim}. */
export interface getRoutingEmailDomainDkimOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingEmailDomainDkim calls the GET /api/v2/routing/email/domains/{domainId}/dkim endpoint. Get domain dkim settings
 */
export declare function getRoutingEmailDomainDkim(
  client: GenesysPKCEClient,
  domainId: string,
  options?: getRoutingEmailDomainDkimOptions
): Promise<VerificationResult>;

/** Options for {@link getRoutingEmailDomainMailfrom}. */
export interface getRoutingEmailDomainMailfromOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingEmailDomainMailfrom calls the GET /api/v2/routing/email/domains/{domainId}/mailfrom endpoint. Get domain mail from settings
 */
export declare function getRoutingEmailDomainMailfrom(
  client: GenesysPKCEClient,
  domainId: string,
  options?: getRoutingEmailDomainMailfromOptions
): Promise<MailFromResult>;

/** Options for {@link getRoutingEmailDomainRoute}. */
export interface getRoutingEmailDomainRouteOptions {
  /**
   * Which fields, if any, to expand
   * Allowed values: identityresolution
   */
  expand?: ("identityresolution")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingEmailDomainRoute calls the GET /api/v2/routing/email/domains/{domainName}/routes/{routeId} endpoint. Get a route
 */
export declare function getRoutingEmailDomainRoute(
  client: GenesysPKCEClient,
  domainName: string,
  routeId: string,
  options?: getRoutingEmailDomainRouteOptions
): Promise<InboundRoute>;

/** Options for {@link getRoutingEmailDomainRouteIdentityresolution}. */
export interface getRoutingEmailDomainRouteIdentityresolutionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingEmailDomainRouteIdentityresolution calls the GET /api/v2/routing/email/domains/{domainName}/routes/{routeId}/identityresolution endpoint. Get a route identity resolution setting.
 */
export declare function getRoutingEmailDomainRouteIdentityresolution(
  client: GenesysPKCEClient,
  domainName: string,
  routeId: string,
  options?: getRoutingEmailDomainRouteIdentityresolutionOptions
): Promise<RouteIdentityResolutionConfig>;

/** Options for {@link getRoutingEmailDomainRoutes}. */
export interface getRoutingEmailDomainRoutesOptions {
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
   * Filter routes by the route's pattern property
   */
  pattern?: string;
  /**
   * Which fields, if any, to expand
   * Allowed values: identityresolution
   */
  expand?: ("identityresolution")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingEmailDomainRoutes calls the GET /api/v2/routing/email/domains/{domainName}/routes endpoint. Get routes
 */
export declare function getRoutingEmailDomainRoutes(
  client: GenesysPKCEClient,
  domainName: string,
  options?: getRoutingEmailDomainRoutesOptions
): Promise<InboundRouteEntityListing>;

/**
 * getRoutingEmailDomainRoutesAllPages calls the GET /api/v2/routing/email/domains/{domainName}/routes endpoint for every page and returns all entities. Get routes
 */
export declare function getRoutingEmailDomainRoutesAllPages(
  client: GenesysPKCEClient,
  domainName: string,
  options?: getRoutingEmailDomainRoutesOptions
): Promise<InboundRoute[]>;

/** Options for {@link getRoutingEmailDomainVerification}. */
export interface getRoutingEmailDomainVerificationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingEmailDomainVerification calls the GET /api/v2/routing/email/domains/{domainId}/verification endpoint. Get domain verification settings
 */
export declare function getRoutingEmailDomainVerification(
  client: GenesysPKCEClient,
  domainId: string,
  options?: getRoutingEmailDomainVerificationOptions
): Promise<VerificationResult>;

/** Options for {@link getRoutingEmailDomains}. */
export interface getRoutingEmailDomainsOptions {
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
   * Exclude MX record data
   * Default: false
   */
  excludeStatus?: boolean;
  /**
   * Optional search filter that, if defined, use the **filter** syntax, eg: **mySearchedPattern**. Note that **** is considered no filter.
   */
  filter?: string;
  /**
   * Expand options. Valid values: settings
   * Allowed values: settings
   */
  expand?: "settings";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingEmailDomains calls the GET /api/v2/routing/email/domains endpoint. Get domains
 */
export declare function getRoutingEmailDomains(
  client: GenesysPKCEClient,
  options?: getRoutingEmailDomainsOptions
): Promise<InboundDomainEntityListing>;

/**
 * getRoutingEmailDomainsAllPages calls the GET /api/v2/routing/email/domains endpoint for every page and returns all entities. Get domains
 */
export declare function getRoutingEmailDomainsAllPages(
  client: GenesysPKCEClient,
  options?: getRoutingEmailDomainsOptions
): Promise<InboundDomain[]>;

/** Options for {@link getRoutingEmailOutboundDomain}. */
export interface getRoutingEmailOutboundDomainOptions {
  /**
   * Expand options. Valid values: settings
   * Allowed values: settings
   */
  expand?: "settings";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingEmailOutboundDomain calls the GET /api/v2/routing/email/outbound/domains/{domainId} endpoint. Get domain
 */
export declare function getRoutingEmailOutboundDomain(
  client: GenesysPKCEClient,
  domainId: string,
  options?: getRoutingEmailOutboundDomainOptions
): Promise<OutboundDomain>;

/** Options for {@link getRoutingEmailOutboundDomainActivation}. */
export interface getRoutingEmailOutboundDomainActivationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingEmailOutboundDomainActivation calls the GET /api/v2/routing/email/outbound/domains/{domainId}/activation endpoint. Get activation status (cname + dkim) of an outbound domain
 */
export declare function getRoutingEmailOutboundDomainActivation(
  client: GenesysPKCEClient,
  domainId: string,
  options?: getRoutingEmailOutboundDomainActivationOptions
): Promise<EmailOutboundDomainResult>;

/** Options for {@link getRoutingEmailOutboundDomains}. */
export interface getRoutingEmailOutboundDomainsOptions {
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
   * Optional search filter that, if defined, use the **filter** syntax, eg: **mySearchedPattern**. Note that **** is considered no filter.
   */
  filter?: string;
  /**
   * Expand options. Valid values: settings
   * Allowed values: settings
   */
  expand?: "settings";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingEmailOutboundDomains calls the GET /api/v2/routing/email/outbound/domains endpoint. Get outbound domains
 */
export declare function getRoutingEmailOutboundDomains(
  client: GenesysPKCEClient,
  options?: getRoutingEmailOutboundDomainsOptions
): Promise<OutboundDomainEntityListing>;

/**
 * getRoutingEmailOutboundDomainsAllPages calls the GET /api/v2/routing/email/outbound/domains endpoint for every page and returns all entities. Get outbound domains
 */
export declare function getRoutingEmailOutboundDomainsAllPages(
  client: GenesysPKCEClient,
  options?: getRoutingEmailOutboundDomainsOptions
): Promise<OutboundDomain[]>;

/** Options for {@link getRoutingEmailSetting}. */
export interface getRoutingEmailSettingOptions {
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
 * getRoutingEmailSetting calls the GET /api/v2/routing/email/setting endpoint. Get a paged list of email routing settings.
 */
export declare function getRoutingEmailSetting(
  client: GenesysPKCEClient,
  options?: getRoutingEmailSettingOptions
): Promise<EmailSettingEntityListing>;

/**
 * getRoutingEmailSettingAllPages calls the GET /api/v2/routing/email/setting endpoint for every page and returns all entities. Get a paged list of email routing settings.
 */
export declare function getRoutingEmailSettingAllPages(
  client: GenesysPKCEClient,
  options?: getRoutingEmailSettingOptions
): Promise<EmailSetting[]>;

/** Options for {@link getRoutingEmailSettingEmailSettingId}. */
export interface getRoutingEmailSettingEmailSettingIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingEmailSettingEmailSettingId calls the GET /api/v2/routing/email/setting/{emailSettingId} endpoint. Get email setting. Returns the specified email setting that defines settings for email
 */
export declare function getRoutingEmailSettingEmailSettingId(
  client: GenesysPKCEClient,
  emailSettingId: string,
  options?: getRoutingEmailSettingEmailSettingIdOptions
): Promise<EmailSetting>;

/** Options for {@link getRoutingEmailSetup}. */
export interface getRoutingEmailSetupOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingEmailSetup calls the GET /api/v2/routing/email/setup endpoint. Get email setup
 */
export declare function getRoutingEmailSetup(
  client: GenesysPKCEClient,
  options?: getRoutingEmailSetupOptions
): Promise<EmailSetup>;

/** Options for {@link getRoutingLanguage}. */
export interface getRoutingLanguageOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingLanguage calls the GET /api/v2/routing/languages/{languageId} endpoint. Get a routing language
 */
export declare function getRoutingLanguage(
  client: GenesysPKCEClient,
  languageId: string,
  options?: getRoutingLanguageOptions
): Promise<Language>;

/** Options for {@link getRoutingLanguages}. */
export interface getRoutingLanguagesOptions {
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
   * Ascending or descending sort order
   * Allowed values: ascending, descending
   * Default: ASC
   */
  sortOrder?: "ascending" | "descending";
  /**
   * Name
   */
  name?: string;
  /**
   * id
   */
  id?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingLanguages calls the GET /api/v2/routing/languages endpoint. Get the list of supported languages.
 */
export declare function getRoutingLanguages(
  client: GenesysPKCEClient,
  options?: getRoutingLanguagesOptions
): Promise<LanguageEntityListing>;

/**
 * getRoutingLanguagesAllPages calls the GET /api/v2/routing/languages endpoint for every page and returns all entities. Get the list of supported languages.
 */
export declare function getRoutingLanguagesAllPages(
  client: GenesysPKCEClient,
  options?: getRoutingLanguagesOptions
): Promise<Language[]>;

/** Options for {@link getRoutingMessageRecipient}. */
export interface getRoutingMessageRecipientOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingMessageRecipient calls the GET /api/v2/routing/message/recipients/{recipientId} endpoint. Get a recipient
 */
export declare function getRoutingMessageRecipient(
  client: GenesysPKCEClient,
  recipientId: string,
  options?: getRoutingMessageRecipientOptions
): Promise<Recipient>;

/** Options for {@link getRoutingMessageRecipients}. */
export interface getRoutingMessageRecipientsOptions {
  /**
   * Messenger Type
   * Allowed values: sms, facebook, twitter, whatsapp, open, instagram, apple, linkedin
   */
  messengerType?: "sms" | "facebook" | "twitter" | "whatsapp" | "open" | "instagram" | "apple" | "linkedin";
  /**
   * Recipient Name
   */
  name?: string;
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
 * getRoutingMessageRecipients calls the GET /api/v2/routing/message/recipients endpoint. Get recipients
 */
export declare function getRoutingMessageRecipients(
  client: GenesysPKCEClient,
  options?: getRoutingMessageRecipientsOptions
): Promise<RecipientListing>;

/**
 * getRoutingMessageRecipientsAllPages calls the GET /api/v2/routing/message/recipients endpoint for every page and returns all entities. Get recipients
 */
export declare function getRoutingMessageRecipientsAllPages(
  client: GenesysPKCEClient,
  options?: getRoutingMessageRecipientsOptions
): Promise<Recipient[]>;

/** Options for {@link getRoutingPredictor}. */
export interface getRoutingPredictorOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingPredictor calls the GET /api/v2/routing/predictors/{predictorId} endpoint. Retrieve a single predictor.
 */
export declare function getRoutingPredictor(
  client: GenesysPKCEClient,
  predictorId: string,
  options?: getRoutingPredictorOptions
): Promise<Predictor>;

/** Options for {@link getRoutingPredictorModelFeatures}. */
export interface getRoutingPredictorModelFeaturesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingPredictorModelFeatures calls the GET /api/v2/routing/predictors/{predictorId}/models/{modelId}/features endpoint. Retrieve Predictor Model Features.
 */
export declare function getRoutingPredictorModelFeatures(
  client: GenesysPKCEClient,
  predictorId: string,
  modelId: string,
  options?: getRoutingPredictorModelFeaturesOptions
): Promise<PredictorModelFeatureListing>;

/** Options for {@link getRoutingPredictorModels}. */
export interface getRoutingPredictorModelsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingPredictorModels calls the GET /api/v2/routing/predictors/{predictorId}/models endpoint. Retrieve Predictor Models and Top Features.
 */
export declare function getRoutingPredictorModels(
  client: GenesysPKCEClient,
  predictorId: string,
  options?: getRoutingPredictorModelsOptions
): Promise<PredictorModels>;

/** Options for {@link getRoutingPredictors}. */
export interface getRoutingPredictorsOptions {
  /**
   * The cursor that points to the start of the set of entities that has been returned.
   */
  before?: string;
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /**
   * Number of entities to return. Maximum of 200. Deprecated in favour of pageSize
   */
  limit?: string;
  /**
   * Number of entities to return. Maximum of 200.
   */
  pageSize?: string;
  /**
   * Comma-separated list of queue Ids to filter by.
   */
  queueId?: string[];
  /**
   * Standard or custom KPI id used to filter predictors.
   */
  kpiId?: string;
  /**
   * The state used to filter predictors.
   * Allowed values: Created, Error, Active
   */
  state?: "Created" | "Error" | "Active";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingPredictors calls the GET /api/v2/routing/predictors endpoint. Retrieve all predictors.
 */
export declare function getRoutingPredictors(
  client: GenesysPKCEClient,
  options?: getRoutingPredictorsOptions
): Promise<PredictorListing>;

/** Options for {@link getRoutingPredictorsKeyperformanceindicator}. */
export interface getRoutingPredictorsKeyperformanceindicatorOptions {
  /**
   * Parameter to request additional data to return in KPI payload
   * Allowed values: queues
   */
  expand?: ("queues")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingPredictorsKeyperformanceindicator calls the GET /api/v2/routing/predictors/keyperformanceindicators/{kpiId} endpoint. Retrieve a single Key Performance Indicator.
 */
export declare function getRoutingPredictorsKeyperformanceindicator(
  client: GenesysPKCEClient,
  kpiId: string,
  options?: getRoutingPredictorsKeyperformanceindicatorOptions
): Promise<KeyPerformanceIndicator>;

/** Options for {@link getRoutingPredictorsKeyperformanceindicators}. */
export interface getRoutingPredictorsKeyperformanceindicatorsOptions {
  /**
   * The Group of Key Performance Indicators to return
   * Allowed values: Standard, Custom
   */
  kpiGroup?: "Standard" | "Custom";
  /**
   * Parameter to request additional data to return in KPI payload
   * Allowed values: queues
   */
  expand?: ("queues")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingPredictorsKeyperformanceindicators calls the GET /api/v2/routing/predictors/keyperformanceindicators endpoint. Get a list of Key Performance Indicators
 */
export declare function getRoutingPredictorsKeyperformanceindicators(
  client: GenesysPKCEClient,
  options?: getRoutingPredictorsKeyperformanceindicatorsOptions
): Promise<KeyPerformanceIndicatorEntityListing>;

/** Options for {@link getRoutingPredictorsKeyperformanceindicatortypes}. */
export interface getRoutingPredictorsKeyperformanceindicatortypesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingPredictorsKeyperformanceindicatortypes calls the GET /api/v2/routing/predictors/keyperformanceindicatortypes endpoint. Get a list of Key Performance Indicators Types available.
 */
export declare function getRoutingPredictorsKeyperformanceindicatortypes(
  client: GenesysPKCEClient,
  options?: getRoutingPredictorsKeyperformanceindicatortypesOptions
): Promise<KeyPerformanceIndicatorType[]>;

/** Options for {@link getRoutingQueue}. */
export interface getRoutingQueueOptions {
  /**
   * Which fields, if any, to expand
   * Allowed values: identityresolution, outboundblendingstatus
   */
  expand?: ("identityresolution" | "outboundblendingstatus")[];
  /**
   * Force a recount of queue membership. This is an expensive, opt-in operation intended for repairing out-of-sync membership counters.
   * Default: false
   */
  forceMemberRecount?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingQueue calls the GET /api/v2/routing/queues/{queueId} endpoint. Get details about this queue.
 */
export declare function getRoutingQueue(
  client: GenesysPKCEClient,
  queueId: string,
  options?: getRoutingQueueOptions
): Promise<Queue>;

/** Options for {@link getRoutingQueueAssistant}. */
export interface getRoutingQueueAssistantOptions {
  /**
   * Which fields, if any, to expand.
   * Allowed values: assistant, copilot
   */
  expand?: ("assistant" | "copilot")[];
  /**
   * Language variation
   */
  languageVariation?: string;
  /**
   * Fall back to primary assistant if specified variation is not found
   */
  fallbackToPrimaryAssistant?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingQueueAssistant calls the GET /api/v2/routing/queues/{queueId}/assistant endpoint. Get an assistant associated with a queue.
 */
export declare function getRoutingQueueAssistant(
  client: GenesysPKCEClient,
  queueId: string,
  options?: getRoutingQueueAssistantOptions
): Promise<AssistantQueue>;

/** Options for {@link getRoutingQueueComparisonperiod}. */
export interface getRoutingQueueComparisonperiodOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingQueueComparisonperiod calls the GET /api/v2/routing/queues/{queueId}/comparisonperiods/{comparisonPeriodId} endpoint. Get a Comparison Period.
 */
export declare function getRoutingQueueComparisonperiod(
  client: GenesysPKCEClient,
  queueId: string,
  comparisonPeriodId: string,
  options?: getRoutingQueueComparisonperiodOptions
): Promise<ComparisonPeriod>;

/** Options for {@link getRoutingQueueComparisonperiods}. */
export interface getRoutingQueueComparisonperiodsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingQueueComparisonperiods calls the GET /api/v2/routing/queues/{queueId}/comparisonperiods endpoint. Get list of comparison periods
 */
export declare function getRoutingQueueComparisonperiods(
  client: GenesysPKCEClient,
  queueId: string,
  options?: getRoutingQueueComparisonperiodsOptions
): Promise<ComparisonPeriodListing>;

/** Options for {@link getRoutingQueueEstimatedwaittime}. */
export interface getRoutingQueueEstimatedwaittimeOptions {
  /**
   * conversationId
   */
  conversationId?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingQueueEstimatedwaittime calls the GET /api/v2/routing/queues/{queueId}/estimatedwaittime endpoint. Get Estimated Wait Time
 */
export declare function getRoutingQueueEstimatedwaittime(
  client: GenesysPKCEClient,
  queueId: string,
  options?: getRoutingQueueEstimatedwaittimeOptions
): Promise<EstimatedWaitTimePredictions>;

/** Options for {@link getRoutingQueueIdentityresolution}. */
export interface getRoutingQueueIdentityresolutionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingQueueIdentityresolution calls the GET /api/v2/routing/queues/{queueId}/identityresolution endpoint. Get Queue IdentityResolution Settings.
 */
export declare function getRoutingQueueIdentityresolution(
  client: GenesysPKCEClient,
  queueId: string,
  options?: getRoutingQueueIdentityresolutionOptions
): Promise<IdentityResolutionQueueConfig>;

/** Options for {@link getRoutingQueueMediatypeEstimatedwaittime}. */
export interface getRoutingQueueMediatypeEstimatedwaittimeOptions {
  /**
   * Unique id that represents the interaction label used with media type for EWT calculation
   */
  labelId?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingQueueMediatypeEstimatedwaittime calls the GET /api/v2/routing/queues/{queueId}/mediatypes/{mediaType}/estimatedwaittime endpoint. Get Estimated Wait Time
 */
export declare function getRoutingQueueMediatypeEstimatedwaittime(
  client: GenesysPKCEClient,
  queueId: string,
  mediaType: "all" | "call" | "chat" | "callback" | "email" | "videoComm" | "message",
  options?: getRoutingQueueMediatypeEstimatedwaittimeOptions
): Promise<EstimatedWaitTimePredictions>;

/** Options for {@link getRoutingQueueMembers}. */
export interface getRoutingQueueMembersOptions {
  /**
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Max value is 100
   * Default: 25
   */
  pageSize?: number;
  /**
   * Note: results are sorted by name.
   * Allowed values: asc, desc
   * Default: asc
   */
  sortOrder?: "asc" | "desc";
  /**
   * Which fields, if any, to expand.
   * Allowed values: routingStatus, presence, integrationPresence, conversationSummary, outOfOffice, geolocation, station, authorization, lasttokenissued, authorization.unusedRoles, team, workPlanBidRanks, externalContactsSettings, groups, customAttributes, profileSkills, certifications, locations, skills, languages, languagePreference, employerInfo, biography, dateLastLogin, dateWelcomeSent
   */
  expand?: string[];
  /**
   * Filter by queue member name (contains-style search)
   */
  name?: string;
  /**
   * Filter by profile skill (contains-style search)
   */
  profileSkills?: string[];
  /**
   * Filter by skill (contains-style search)
   */
  skills?: string[];
  /**
   * Filter by language (contains-style search)
   */
  languages?: string[];
  /**
   * Filter by routing status
   */
  routingStatus?: string[];
  /**
   * Filter by presence
   */
  presence?: string[];
  /**
   * Filter by member type
   * Allowed values: user, group
   */
  memberBy?: "user" | "group";
  /**
   * Filter by joined status
   * Allowed values: true, false
   */
  joined?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingQueueMembers calls the GET /api/v2/routing/queues/{queueId}/members endpoint. Get the members of this queue.
 */
export declare function getRoutingQueueMembers(
  client: GenesysPKCEClient,
  queueId: string,
  options?: getRoutingQueueMembersOptions
): Promise<QueueMemberEntityListing>;

/** Options for {@link getRoutingQueueUsers}. */
export interface getRoutingQueueUsersOptions {
  /**
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Max value is 100
   * Default: 25
   */
  pageSize?: number;
  /**
   * Note: results are sorted by name.
   * Allowed values: asc, desc
   * Default: asc
   */
  sortOrder?: "asc" | "desc";
  /**
   * Which fields, if any, to expand.
   * Allowed values: routingStatus, presence, integrationPresence, conversationSummary, outOfOffice, geolocation, station, authorization, lasttokenissued, authorization.unusedRoles, team, workPlanBidRanks, externalContactsSettings, groups, customAttributes, profileSkills, certifications, locations, skills, languages, languagePreference, employerInfo, biography, dateLastLogin, dateWelcomeSent
   */
  expand?: string[];
  /**
   * Filter by joined status
   */
  joined?: boolean;
  /**
   * Filter by queue member name
   */
  name?: string;
  /**
   * Filter by profile skill
   */
  profileSkills?: string[];
  /**
   * Filter by skill
   */
  skills?: string[];
  /**
   * Filter by language
   */
  languages?: string[];
  /**
   * Filter by routing status
   */
  routingStatus?: string[];
  /**
   * Filter by presence
   */
  presence?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingQueueUsers calls the GET /api/v2/routing/queues/{queueId}/users endpoint. DEPRECATED: use GET /routing/queues/{queueId}/members.  Get the members of this queue.
 * @deprecated
 */
export declare function getRoutingQueueUsers(
  client: GenesysPKCEClient,
  queueId: string,
  options?: getRoutingQueueUsersOptions
): Promise<QueueMemberEntityListingV1>;

/**
 * getRoutingQueueUsersAllPages calls the GET /api/v2/routing/queues/{queueId}/users endpoint for every page and returns all entities. DEPRECATED: use GET /routing/queues/{queueId}/members.  Get the members of this queue.
 * @deprecated
 */
export declare function getRoutingQueueUsersAllPages(
  client: GenesysPKCEClient,
  queueId: string,
  options?: getRoutingQueueUsersOptions
): Promise<QueueMember[]>;

/** Options for {@link getRoutingQueueWrapupcodes}. */
export interface getRoutingQueueWrapupcodesOptions {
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
   * Wrapup code's name (trailing asterisks allowed)
   */
  name?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingQueueWrapupcodes calls the GET /api/v2/routing/queues/{queueId}/wrapupcodes endpoint. Get the wrap-up codes for a queue
 */
export declare function getRoutingQueueWrapupcodes(
  client: GenesysPKCEClient,
  queueId: string,
  options?: getRoutingQueueWrapupcodesOptions
): Promise<WrapupCodeEntityListing>;

/**
 * getRoutingQueueWrapupcodesAllPages calls the GET /api/v2/routing/queues/{queueId}/wrapupcodes endpoint for every page and returns all entities. Get the wrap-up codes for a queue
 */
export declare function getRoutingQueueWrapupcodesAllPages(
  client: GenesysPKCEClient,
  queueId: string,
  options?: getRoutingQueueWrapupcodesOptions
): Promise<WrapupCode[]>;

/** Options for {@link getRoutingQueues}. */
export interface getRoutingQueuesOptions {
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Page size
   * Default: 25
   */
  pageSize?: number;
  /**
   * Note: results are sorted by name.
   * Allowed values: asc, desc
   * Default: asc
   */
  sortOrder?: "asc" | "desc";
  /**
   * Include only queues with the given name (leading and trailing asterisks allowed)
   */
  name?: string;
  /**
   * Include only queues with the specified ID(s)
   */
  id?: string[];
  /**
   * Include only queues in the specified division ID(s)
   */
  divisionId?: string[];
  /**
   * Include only queues with the specified peer ID(s)
   */
  peerId?: string[];
  /**
   * Include only queues explicitly associated with the specified canned response library ID
   */
  cannedResponseLibraryId?: string;
  /**
   * Include only queues with a peer ID
   */
  hasPeer?: boolean;
  /**
   * Which fields, if any, to expand
   * Allowed values: identityresolution
   */
  expand?: ("identityresolution")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingQueues calls the GET /api/v2/routing/queues endpoint. Get list of queues.
 */
export declare function getRoutingQueues(
  client: GenesysPKCEClient,
  options?: getRoutingQueuesOptions
): Promise<QueueEntityListing>;

/**
 * getRoutingQueuesAllPages calls the GET /api/v2/routing/queues endpoint for every page and returns all entities. Get list of queues.
 */
export declare function getRoutingQueuesAllPages(
  client: GenesysPKCEClient,
  options?: getRoutingQueuesOptions
): Promise<Queue[]>;

/** Options for {@link getRoutingQueuesDivisionviews}. */
export interface getRoutingQueuesDivisionviewsOptions {
  /**
   * Page size [max value is 100]
   * Default: 25
   */
  pageSize?: number;
  /**
   * Page number [max value is 5]
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Sort by
   * Allowed values: name, id, divisionId
   * Default: name
   */
  sortBy?: "name" | "id" | "divisionId";
  /**
   * Sort order
   * Allowed values: asc, desc
   * Default: asc
   */
  sortOrder?: "asc" | "desc";
  /**
   * Name
   */
  name?: string;
  /**
   * Queue ID(s)
   */
  id?: string[];
  /**
   * Division ID(s). Including '*' will query for all divisions
   */
  divisionId?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingQueuesDivisionviews calls the GET /api/v2/routing/queues/divisionviews endpoint. Get a paged listing of simplified queue objects, filterable by name, queue ID(s), or division ID(s).
 */
export declare function getRoutingQueuesDivisionviews(
  client: GenesysPKCEClient,
  options?: getRoutingQueuesDivisionviewsOptions
): Promise<QueueEntityListing>;

/**
 * getRoutingQueuesDivisionviewsAllPages calls the GET /api/v2/routing/queues/divisionviews endpoint for every page and returns all entities. Get a paged listing of simplified queue objects, filterable by name, queue ID(s), or division ID(s).
 */
export declare function getRoutingQueuesDivisionviewsAllPages(
  client: GenesysPKCEClient,
  options?: getRoutingQueuesDivisionviewsOptions
): Promise<Queue[]>;

/** Options for {@link getRoutingQueuesDivisionviewsAll}. */
export interface getRoutingQueuesDivisionviewsAllOptions {
  /**
   * Page size [max value is 500]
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
   * Allowed values: asc, desc
   * Default: asc
   */
  sortOrder?: "asc" | "desc";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingQueuesDivisionviewsAll calls the GET /api/v2/routing/queues/divisionviews/all endpoint. Get a paged listing of simplified queue objects, sorted by name.  Can be used to get a digest of all queues in an organization.
 */
export declare function getRoutingQueuesDivisionviewsAll(
  client: GenesysPKCEClient,
  options?: getRoutingQueuesDivisionviewsAllOptions
): Promise<QueueEntityListing>;

/**
 * getRoutingQueuesDivisionviewsAllAllPages calls the GET /api/v2/routing/queues/divisionviews/all endpoint for every page and returns all entities. Get a paged listing of simplified queue objects, sorted by name.  Can be used to get a digest of all queues in an organization.
 */
export declare function getRoutingQueuesDivisionviewsAllAllPages(
  client: GenesysPKCEClient,
  options?: getRoutingQueuesDivisionviewsAllOptions
): Promise<Queue[]>;

/** Options for {@link getRoutingQueuesMe}. */
export interface getRoutingQueuesMeOptions {
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Page size
   * Default: 25
   */
  pageSize?: number;
  /**
   * Filter by joined status.
   * Allowed values: true, false
   */
  joined?: boolean;
  /**
   * Note: results are sorted by name.
   * Allowed values: asc, desc
   * Default: asc
   */
  sortOrder?: "asc" | "desc";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingQueuesMe calls the GET /api/v2/routing/queues/me endpoint. Get a paged listing of queues the user is a member of.
 */
export declare function getRoutingQueuesMe(
  client: GenesysPKCEClient,
  options?: getRoutingQueuesMeOptions
): Promise<UserQueueEntityListing>;

/**
 * getRoutingQueuesMeAllPages calls the GET /api/v2/routing/queues/me endpoint for every page and returns all entities. Get a paged listing of queues the user is a member of.
 */
export declare function getRoutingQueuesMeAllPages(
  client: GenesysPKCEClient,
  options?: getRoutingQueuesMeOptions
): Promise<UserQueue[]>;

/** Options for {@link getRoutingSettings}. */
export interface getRoutingSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingSettings calls the GET /api/v2/routing/settings endpoint. Get an organization's routing settings
 */
export declare function getRoutingSettings(
  client: GenesysPKCEClient,
  options?: getRoutingSettingsOptions
): Promise<RoutingSettings>;

/** Options for {@link getRoutingSettingsContactcenter}. */
export interface getRoutingSettingsContactcenterOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingSettingsContactcenter calls the GET /api/v2/routing/settings/contactcenter endpoint. Get Contact Center Settings
 */
export declare function getRoutingSettingsContactcenter(
  client: GenesysPKCEClient,
  options?: getRoutingSettingsContactcenterOptions
): Promise<ContactCenterSettings>;

/** Options for {@link getRoutingSettingsTranscription}. */
export interface getRoutingSettingsTranscriptionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingSettingsTranscription calls the GET /api/v2/routing/settings/transcription endpoint. Get Transcription Settings
 */
export declare function getRoutingSettingsTranscription(
  client: GenesysPKCEClient,
  options?: getRoutingSettingsTranscriptionOptions
): Promise<TranscriptionSettings>;

/** Options for {@link getRoutingSkill}. */
export interface getRoutingSkillOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingSkill calls the GET /api/v2/routing/skills/{skillId} endpoint. Get Routing Skill
 */
export declare function getRoutingSkill(
  client: GenesysPKCEClient,
  skillId: string,
  options?: getRoutingSkillOptions
): Promise<RoutingSkill>;

/** Options for {@link getRoutingSkillexpression}. */
export interface getRoutingSkillexpressionOptions {
  /**
   * Include archived
   * Default: false
   */
  includeArchived?: boolean;
  /**
   * Response format: raw expression or normalized
   * Allowed values: Raw, Normalized
   * Default: Raw
   */
  format?: "Raw" | "Normalized";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingSkillexpression calls the GET /api/v2/routing/skillexpressions/{expressionId} endpoint. Get a skill expression by ID
 */
export declare function getRoutingSkillexpression(
  client: GenesysPKCEClient,
  expressionId: string,
  options?: getRoutingSkillexpressionOptions
): Promise<SkillExpression>;

/** Options for {@link getRoutingSkillexpressions}. */
export interface getRoutingSkillexpressionsOptions {
  /**
   * Response format: raw expression or normalized
   * Allowed values: Raw, Normalized
   * Default: Raw
   */
  format?: "Raw" | "Normalized";
  /**
   * Include archived
   * Default: false
   */
  includeArchived?: boolean;
  /**
   * Expression ID(s) to filter. Repeat for multiple or use comma-separated list.
   */
  id?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingSkillexpressions calls the GET /api/v2/routing/skillexpressions endpoint. Get skill expressions
 */
export declare function getRoutingSkillexpressions(
  client: GenesysPKCEClient,
  options?: getRoutingSkillexpressionsOptions
): Promise<SkillExpressionEntityListing>;

/** Options for {@link getRoutingSkillexpressionsQueueQueueId}. */
export interface getRoutingSkillexpressionsQueueQueueIdOptions {
  /**
   * Response format: raw expression or normalized
   * Allowed values: Raw, Normalized
   * Default: Raw
   */
  format?: "Raw" | "Normalized";
  /**
   * Include archived
   * Default: false
   */
  includeArchived?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingSkillexpressionsQueueQueueId calls the GET /api/v2/routing/skillexpressions/queue/{queueId} endpoint. Get skill expressions associated with a queue
 */
export declare function getRoutingSkillexpressionsQueueQueueId(
  client: GenesysPKCEClient,
  queueId: string,
  options?: getRoutingSkillexpressionsQueueQueueIdOptions
): Promise<SkillExpressionEntityListing>;

/** Options for {@link getRoutingSkillgroup}. */
export interface getRoutingSkillgroupOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingSkillgroup calls the GET /api/v2/routing/skillgroups/{skillGroupId} endpoint. Get skill group
 */
export declare function getRoutingSkillgroup(
  client: GenesysPKCEClient,
  skillGroupId: string,
  options?: getRoutingSkillgroupOptions
): Promise<SkillGroup>;

/** Options for {@link getRoutingSkillgroupMembers}. */
export interface getRoutingSkillgroupMembersOptions {
  /**
   * Page size
   * Default: 25
   */
  pageSize?: number;
  /**
   * The cursor that points to the next item
   */
  after?: string;
  /**
   * The cursor that points to the previous item
   */
  before?: string;
  /**
   * Expand the name on each user
   * Allowed values: entities
   */
  expand?: "entities";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingSkillgroupMembers calls the GET /api/v2/routing/skillgroups/{skillGroupId}/members endpoint. Get skill group members
 */
export declare function getRoutingSkillgroupMembers(
  client: GenesysPKCEClient,
  skillGroupId: string,
  options?: getRoutingSkillgroupMembersOptions
): Promise<SkillGroupMemberEntityListing>;

/** Options for {@link getRoutingSkillgroupMembersDivisions}. */
export interface getRoutingSkillgroupMembersDivisionsOptions {
  /**
   * Expand the name on each user
   * Allowed values: entities
   */
  expand?: "entities";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingSkillgroupMembersDivisions calls the GET /api/v2/routing/skillgroups/{skillGroupId}/members/divisions endpoint. Get list of member divisions for this skill group.
 */
export declare function getRoutingSkillgroupMembersDivisions(
  client: GenesysPKCEClient,
  skillGroupId: string,
  options?: getRoutingSkillgroupMembersDivisionsOptions
): Promise<SkillGroupMemberDivisionList>;

/** Options for {@link getRoutingSkillgroups}. */
export interface getRoutingSkillgroupsOptions {
  /**
   * Page size
   * Default: 25
   */
  pageSize?: number;
  /**
   * Return only skill group names whose names start with this value (case-insensitive matching)
   */
  name?: string;
  /**
   * The cursor that points to the next item
   */
  after?: string;
  /**
   * The cursor that points to the previous item
   */
  before?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingSkillgroups calls the GET /api/v2/routing/skillgroups endpoint. Get skill group listing
 */
export declare function getRoutingSkillgroups(
  client: GenesysPKCEClient,
  options?: getRoutingSkillgroupsOptions
): Promise<SkillGroupEntityListing>;

/** Options for {@link getRoutingSkills}. */
export interface getRoutingSkillsOptions {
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
   * Filter for results that start with this value
   */
  name?: string;
  /**
   * id
   */
  id?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingSkills calls the GET /api/v2/routing/skills endpoint. Get the list of routing skills. View permission enforcement only applies to skills assigned to a division.
 */
export declare function getRoutingSkills(
  client: GenesysPKCEClient,
  options?: getRoutingSkillsOptions
): Promise<SkillEntityListing>;

/**
 * getRoutingSkillsAllPages calls the GET /api/v2/routing/skills endpoint for every page and returns all entities. Get the list of routing skills. View permission enforcement only applies to skills assigned to a division.
 */
export declare function getRoutingSkillsAllPages(
  client: GenesysPKCEClient,
  options?: getRoutingSkillsOptions
): Promise<RoutingSkill[]>;

/** Options for {@link getRoutingSmsAddress}. */
export interface getRoutingSmsAddressOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingSmsAddress calls the GET /api/v2/routing/sms/addresses/{addressId} endpoint. Get an Address by Id for SMS
 */
export declare function getRoutingSmsAddress(
  client: GenesysPKCEClient,
  addressId: string,
  options?: getRoutingSmsAddressOptions
): Promise<SmsAddress>;

/** Options for {@link getRoutingSmsAddresses}. */
export interface getRoutingSmsAddressesOptions {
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
 * getRoutingSmsAddresses calls the GET /api/v2/routing/sms/addresses endpoint. Get a list of Addresses for SMS
 */
export declare function getRoutingSmsAddresses(
  client: GenesysPKCEClient,
  options?: getRoutingSmsAddressesOptions
): Promise<SmsAddressEntityListing>;

/**
 * getRoutingSmsAddressesAllPages calls the GET /api/v2/routing/sms/addresses endpoint for every page and returns all entities. Get a list of Addresses for SMS
 */
export declare function getRoutingSmsAddressesAllPages(
  client: GenesysPKCEClient,
  options?: getRoutingSmsAddressesOptions
): Promise<SmsAddress[]>;

/** Options for {@link getRoutingSmsAvailablephonenumbers}. */
export interface getRoutingSmsAvailablephonenumbersOptions {
  /**
   * Region/province/state that can be used to restrict the numbers returned
   */
  region?: string;
  /**
   * City that can be used to restrict the numbers returned
   */
  city?: string;
  /**
   * Area code that can be used to restrict the numbers returned
   */
  areaCode?: string;
  /**
   * A pattern to match phone numbers. Valid characters are '*' and [0-9a-zA-Z]. The '*' character will match any single digit.
   */
  pattern?: string;
  /**
   * This indicates whether the phone number requires to have an Address registered.
   * Allowed values: none, any, local, foreign
   */
  addressRequirement?: "none" | "any" | "local" | "foreign";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingSmsAvailablephonenumbers calls the GET /api/v2/routing/sms/availablephonenumbers endpoint. Get a list of available phone numbers for SMS provisioning.
 * 
 * This request will return up to 30 random phone numbers matching the criteria specified.  To get additional phone numbers repeat the request.
 */
export declare function getRoutingSmsAvailablephonenumbers(
  client: GenesysPKCEClient,
  countryCode: string,
  phoneNumberType: "local" | "mobile" | "tollfree",
  options?: getRoutingSmsAvailablephonenumbersOptions
): Promise<SMSAvailablePhoneNumberEntityListing>;

/** Options for {@link getRoutingSmsIdentityresolutionPhonenumber}. */
export interface getRoutingSmsIdentityresolutionPhonenumberOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingSmsIdentityresolutionPhonenumber calls the GET /api/v2/routing/sms/identityresolution/phonenumbers/{addressId} endpoint. Get a SMS identity resolution settings.
 */
export declare function getRoutingSmsIdentityresolutionPhonenumber(
  client: GenesysPKCEClient,
  addressId: string,
  options?: getRoutingSmsIdentityresolutionPhonenumberOptions
): Promise<SmsIdentityResolutionConfig>;

/** Options for {@link getRoutingSmsPhonenumber}. */
export interface getRoutingSmsPhonenumberOptions {
  /**
   * Expand response with additional information
   * Allowed values: compliance, supportedContent
   */
  expand?: "compliance" | "supportedContent";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingSmsPhonenumber calls the GET /api/v2/routing/sms/phonenumbers/{phoneNumberId} endpoint. Get a phone number provisioned for SMS.
 * 
 * When no supported content profile is explicitly set on an MMS-capable phone number, the system uses the "SMS Default" profile. This default profile allows all media types (* /*) for inbound messages and specific image types (image/gif, image/jpeg, image/png) for outbound messages. The "SMS Default" profile does not have an ID and cannot be modified. To customize media filtering, create and assign a custom supported content profile using the PATCH endpoint.
 */
export declare function getRoutingSmsPhonenumber(
  client: GenesysPKCEClient,
  phoneNumberId: string,
  options?: getRoutingSmsPhonenumberOptions
): Promise<SmsPhoneNumber>;

/** Options for {@link getRoutingSmsPhonenumbers}. */
export interface getRoutingSmsPhonenumbersOptions {
  /**
   * Filter on phone number address. Allowable characters are the digits '0-9' and the wild card character '\*'. If just digits are present, a contains search is done on the address pattern. For example, '317' could be matched anywhere in the address. An '\*' will match multiple digits. For example, to match a specific area code within the US a pattern like '1317*' could be used.
   */
  phoneNumber?: string;
  /**
   * Filter on phone number type
   * Allowed values: local, mobile, tollfree, shortcode, alphanumeric
   */
  phoneNumberType?: ("local" | "mobile" | "tollfree" | "shortcode" | "alphanumeric")[];
  /**
   * Filter on phone number status
   * Allowed values: active, invalid, initiated, porting, pending, pending-cancellation
   */
  phoneNumberStatus?: ("active" | "invalid" | "initiated" | "porting" | "pending" | "pending-cancellation")[];
  /**
   * Filter on country code
   */
  countryCode?: string[];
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
   * Optional field to sort results
   * Allowed values: phoneNumber, countryCode, country, dateCreated, dateModified, phoneNumberStatus, phoneNumberType, purchaseDate, supportsMms, supportsSms, supportsVoice
   */
  sortBy?: "phoneNumber" | "countryCode" | "country" | "dateCreated" | "dateModified" | "phoneNumberStatus" | "phoneNumberType" | "purchaseDate" | "supportsMms" | "supportsSms" | "supportsVoice";
  /**
   * Sort order
   * Allowed values: ascending, descending
   */
  sortOrder?: "ascending" | "descending";
  /**
   * A language tag (which is sometimes referred to as a "locale identifier") to use to localize country field and sort operations
   * Default: en-US
   */
  language?: string;
  /**
   * Filter on the Genesys Cloud integration id to which the phone number belongs to
   */
  integrationId?: string;
  /**
   * Filter based on the supported content ID
   */
  supportedContentId?: string;
  /**
   * Which fields, if any, to expand
   * Allowed values: identityresolution, supportedContent
   */
  expand?: ("identityresolution" | "supportedContent")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingSmsPhonenumbers calls the GET /api/v2/routing/sms/phonenumbers endpoint. Get a list of provisioned phone numbers.
 * 
 * When no supported content profile is explicitly set, the system uses the "SMS Default" profile. This default profile allows all media types (* /*) for inbound messages and specific image types (image/gif, image/jpeg, image/png) for outbound messages. The "SMS Default" profile does not have an ID and cannot be modified. To customize media filtering, create and assign a custom supported content profile.
 */
export declare function getRoutingSmsPhonenumbers(
  client: GenesysPKCEClient,
  options?: getRoutingSmsPhonenumbersOptions
): Promise<SmsPhoneNumberEntityListing>;

/**
 * getRoutingSmsPhonenumbersAllPages calls the GET /api/v2/routing/sms/phonenumbers endpoint for every page and returns all entities. Get a list of provisioned phone numbers.
 * 
 * When no supported content profile is explicitly set, the system uses the "SMS Default" profile. This default profile allows all media types (* /*) for inbound messages and specific image types (image/gif, image/jpeg, image/png) for outbound messages. The "SMS Default" profile does not have an ID and cannot be modified. To customize media filtering, create and assign a custom supported content profile.
 */
export declare function getRoutingSmsPhonenumbersAllPages(
  client: GenesysPKCEClient,
  options?: getRoutingSmsPhonenumbersOptions
): Promise<SmsPhoneNumber[]>;

/** Options for {@link getRoutingUserDirectroutingbackupSettings}. */
export interface getRoutingUserDirectroutingbackupSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingUserDirectroutingbackupSettings calls the GET /api/v2/routing/users/{userId}/directroutingbackup/settings endpoint. Get the user's Direct Routing Backup settings.
 */
export declare function getRoutingUserDirectroutingbackupSettings(
  client: GenesysPKCEClient,
  userId: string,
  options?: getRoutingUserDirectroutingbackupSettingsOptions
): Promise<AgentDirectRoutingBackupSettings>;

/** Options for {@link getRoutingUserUtilization}. */
export interface getRoutingUserUtilizationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingUserUtilization calls the GET /api/v2/routing/users/{userId}/utilization endpoint. Get the user's max utilization settings.  If not configured, the organization-wide default is returned.
 */
export declare function getRoutingUserUtilization(
  client: GenesysPKCEClient,
  userId: string,
  options?: getRoutingUserUtilizationOptions
): Promise<AgentMaxUtilizationResponse>;

/** Options for {@link getRoutingUtilization}. */
export interface getRoutingUtilizationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingUtilization calls the GET /api/v2/routing/utilization endpoint. Get the organization-wide max utilization settings.
 */
export declare function getRoutingUtilization(
  client: GenesysPKCEClient,
  options?: getRoutingUtilizationOptions
): Promise<UtilizationResponse>;

/** Options for {@link getRoutingUtilizationLabel}. */
export interface getRoutingUtilizationLabelOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingUtilizationLabel calls the GET /api/v2/routing/utilization/labels/{labelId} endpoint. Get details about this utilization label
 */
export declare function getRoutingUtilizationLabel(
  client: GenesysPKCEClient,
  labelId: string,
  options?: getRoutingUtilizationLabelOptions
): Promise<UtilizationLabel>;

/** Options for {@link getRoutingUtilizationLabelAgents}. */
export interface getRoutingUtilizationLabelAgentsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingUtilizationLabelAgents calls the GET /api/v2/routing/utilization/labels/{labelId}/agents endpoint. Get list of agent ids associated with a utilization label
 */
export declare function getRoutingUtilizationLabelAgents(
  client: GenesysPKCEClient,
  labelId: string,
  options?: getRoutingUtilizationLabelAgentsOptions
): Promise<Record<string, unknown>[]>;

/** Options for {@link getRoutingUtilizationLabels}. */
export interface getRoutingUtilizationLabelsOptions {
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
   * Sort order by name
   * Allowed values: ascending, descending
   * Default: ascending
   */
  sortOrder?: "ascending" | "descending";
  /**
   * Utilization label's name (Wildcard is supported, e.g., 'label1*', '*label*'
   */
  name?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingUtilizationLabels calls the GET /api/v2/routing/utilization/labels endpoint. Get list of utilization labels
 */
export declare function getRoutingUtilizationLabels(
  client: GenesysPKCEClient,
  options?: getRoutingUtilizationLabelsOptions
): Promise<UtilizationLabelEntityListing>;

/**
 * getRoutingUtilizationLabelsAllPages calls the GET /api/v2/routing/utilization/labels endpoint for every page and returns all entities. Get list of utilization labels
 */
export declare function getRoutingUtilizationLabelsAllPages(
  client: GenesysPKCEClient,
  options?: getRoutingUtilizationLabelsOptions
): Promise<UtilizationLabel[]>;

/** Options for {@link getRoutingWrapupcode}. */
export interface getRoutingWrapupcodeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingWrapupcode calls the GET /api/v2/routing/wrapupcodes/{codeId} endpoint. Get details about this wrap-up code.
 */
export declare function getRoutingWrapupcode(
  client: GenesysPKCEClient,
  codeId: string,
  options?: getRoutingWrapupcodeOptions
): Promise<WrapupCode>;

/** Options for {@link getRoutingWrapupcodes}. */
export interface getRoutingWrapupcodesOptions {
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
   * Sort by
   * Allowed values: name, id
   * Default: name
   */
  sortBy?: "name" | "id";
  /**
   * Sort order
   * Allowed values: ascending, descending
   * Default: ascending
   */
  sortOrder?: "ascending" | "descending";
  /**
   * Wrapup code's name ('Sort by' param is ignored unless this field is provided)
   */
  name?: string;
  /**
   * Filter by wrapup code ID(s)
   */
  id?: string[];
  /**
   * Filter by division ID(s)
   */
  divisionId?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingWrapupcodes calls the GET /api/v2/routing/wrapupcodes endpoint. Get list of wrapup codes.
 */
export declare function getRoutingWrapupcodes(
  client: GenesysPKCEClient,
  options?: getRoutingWrapupcodesOptions
): Promise<WrapupCodeEntityListing>;

/**
 * getRoutingWrapupcodesAllPages calls the GET /api/v2/routing/wrapupcodes endpoint for every page and returns all entities. Get list of wrapup codes.
 */
export declare function getRoutingWrapupcodesAllPages(
  client: GenesysPKCEClient,
  options?: getRoutingWrapupcodesOptions
): Promise<WrapupCode[]>;

/** Options for {@link getRoutingWrapupcodesDivisionview}. */
export interface getRoutingWrapupcodesDivisionviewOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingWrapupcodesDivisionview calls the GET /api/v2/routing/wrapupcodes/divisionviews/{codeId} endpoint. Get a simplified wrap-up code.
 */
export declare function getRoutingWrapupcodesDivisionview(
  client: GenesysPKCEClient,
  codeId: string,
  options?: getRoutingWrapupcodesDivisionviewOptions
): Promise<WrapupCode>;

/** Options for {@link getRoutingWrapupcodesDivisionviews}. */
export interface getRoutingWrapupcodesDivisionviewsOptions {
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
   * Name (trailing asterisks allowed)
   */
  name?: string;
  /**
   * Wrapup code ID(s)
   */
  id?: string[];
  /**
   * Division ID(s)
   */
  divisionId?: string[];
  /**
   * Wrapup code state(s) to include
   * Allowed values: Active, Deleted, ActiveAndDeleted
   */
  includeState?: "Active" | "Deleted" | "ActiveAndDeleted";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRoutingWrapupcodesDivisionviews calls the GET /api/v2/routing/wrapupcodes/divisionviews endpoint. Get a paged listing of simplified wrapup code objects, filterable by name, wrapup code ID(s), or division ID(s).
 * 
 * Specifying both name and ID parameters is not supported.
 */
export declare function getRoutingWrapupcodesDivisionviews(
  client: GenesysPKCEClient,
  options?: getRoutingWrapupcodesDivisionviewsOptions
): Promise<WrapupCodeEntityListing>;

/**
 * getRoutingWrapupcodesDivisionviewsAllPages calls the GET /api/v2/routing/wrapupcodes/divisionviews endpoint for every page and returns all entities. Get a paged listing of simplified wrapup code objects, filterable by name, wrapup code ID(s), or division ID(s).
 * 
 * Specifying both name and ID parameters is not supported.
 */
export declare function getRoutingWrapupcodesDivisionviewsAllPages(
  client: GenesysPKCEClient,
  options?: getRoutingWrapupcodesDivisionviewsOptions
): Promise<WrapupCode[]>;

/** Options for {@link getUserQueues}. */
export interface getUserQueuesOptions {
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
   * Is joined to the queue
   * Default: true
   */
  joined?: boolean;
  /**
   * Division ID(s)
   */
  divisionId?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUserQueues calls the GET /api/v2/users/{userId}/queues endpoint. Get queues for user
 */
export declare function getUserQueues(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserQueuesOptions
): Promise<UserQueueEntityListing>;

/**
 * getUserQueuesAllPages calls the GET /api/v2/users/{userId}/queues endpoint for every page and returns all entities. Get queues for user
 */
export declare function getUserQueuesAllPages(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserQueuesOptions
): Promise<UserQueue[]>;

/** Options for {@link getUserSkillgroups}. */
export interface getUserSkillgroupsOptions {
  /**
   * Page size
   * Default: 25
   */
  pageSize?: number;
  /**
   * The cursor that points to the next page
   */
  after?: string;
  /**
   * The cursor that points to the previous page
   */
  before?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUserSkillgroups calls the GET /api/v2/users/{userId}/skillgroups endpoint. Get skill groups for a user
 */
export declare function getUserSkillgroups(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserSkillgroupsOptions
): Promise<UserSkillGroupEntityListing>;

/** Options for {@link patchRoutingConversation}. */
export interface patchRoutingConversationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchRoutingConversation calls the PATCH /api/v2/routing/conversations/{conversationId} endpoint. Update attributes of an in-queue conversation
 * 
 * Returns an object indicating the updated values of all settable attributes. Supported attributes: skillIds, skillExpression, languageId, and priority.
 */
export declare function patchRoutingConversation(
  client: GenesysPKCEClient,
  conversationId: string,
  body: RoutingConversationAttributesRequest,
  options?: patchRoutingConversationOptions
): Promise<RoutingConversationAttributesResponse>;

/** Options for {@link patchRoutingEmailDomain}. */
export interface patchRoutingEmailDomainOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchRoutingEmailDomain calls the PATCH /api/v2/routing/email/domains/{domainId} endpoint. Update domain settings
 */
export declare function patchRoutingEmailDomain(
  client: GenesysPKCEClient,
  domainId: string,
  body: InboundDomainPatchRequest,
  options?: patchRoutingEmailDomainOptions
): Promise<InboundDomain>;

/** Options for {@link patchRoutingEmailDomainValidate}. */
export interface patchRoutingEmailDomainValidateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchRoutingEmailDomainValidate calls the PATCH /api/v2/routing/email/domains/{domainId}/validate endpoint. Validate domain settings
 */
export declare function patchRoutingEmailDomainValidate(
  client: GenesysPKCEClient,
  domainId: string,
  body: InboundDomainPatchRequest,
  options?: patchRoutingEmailDomainValidateOptions
): Promise<InboundDomain>;

/** Options for {@link patchRoutingEmailOutboundDomain}. */
export interface patchRoutingEmailOutboundDomainOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchRoutingEmailOutboundDomain calls the PATCH /api/v2/routing/email/outbound/domains/{domainId} endpoint. Update configurable settings for an email domain, such as changing the sending method (e.g., to or from SMTP).
 */
export declare function patchRoutingEmailOutboundDomain(
  client: GenesysPKCEClient,
  domainId: string,
  body: OutboundDomainPatchRequest,
  options?: patchRoutingEmailOutboundDomainOptions
): Promise<OutboundDomain>;

/** Options for {@link patchRoutingEmailSettingEmailSettingId}. */
export interface patchRoutingEmailSettingEmailSettingIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchRoutingEmailSettingEmailSettingId calls the PATCH /api/v2/routing/email/setting/{emailSettingId} endpoint. Update an email setting. Modifies the settings for email setting
 */
export declare function patchRoutingEmailSettingEmailSettingId(
  client: GenesysPKCEClient,
  emailSettingId: string,
  body: EmailSetting,
  options?: patchRoutingEmailSettingEmailSettingIdOptions
): Promise<EmailSetting>;

/** Options for {@link patchRoutingPredictor}. */
export interface patchRoutingPredictorOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchRoutingPredictor calls the PATCH /api/v2/routing/predictors/{predictorId} endpoint. Update single predictor.
 */
export declare function patchRoutingPredictor(
  client: GenesysPKCEClient,
  predictorId: string,
  body: PatchPredictorRequest,
  options?: patchRoutingPredictorOptions
): Promise<Predictor>;

/** Options for {@link patchRoutingPredictorsKeyperformanceindicator}. */
export interface patchRoutingPredictorsKeyperformanceindicatorOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchRoutingPredictorsKeyperformanceindicator calls the PATCH /api/v2/routing/predictors/keyperformanceindicators/{kpiId} endpoint. Update a custom Key Performance Indicator.
 */
export declare function patchRoutingPredictorsKeyperformanceindicator(
  client: GenesysPKCEClient,
  kpiId: string,
  body: UpdateKpiRequest,
  options?: patchRoutingPredictorsKeyperformanceindicatorOptions
): Promise<KeyPerformanceIndicator>;

/** Options for {@link patchRoutingQueueMember}. */
export interface patchRoutingQueueMemberOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchRoutingQueueMember calls the PATCH /api/v2/routing/queues/{queueId}/members/{memberId} endpoint. Update the ring number OR joined status for a queue member.
 */
export declare function patchRoutingQueueMember(
  client: GenesysPKCEClient,
  queueId: string,
  memberId: string,
  body: QueueMember,
  options?: patchRoutingQueueMemberOptions
): Promise<void>;

/** Options for {@link patchRoutingQueueMembers}. */
export interface patchRoutingQueueMembersOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchRoutingQueueMembers calls the PATCH /api/v2/routing/queues/{queueId}/members endpoint. Join or unjoin a set of up to 100 users for a queue
 * 
 * Users can only be joined to queues where they have membership. Non-member user-queue pairs in the request will be disregarded. Note: This operation is processed asynchronously and the response data may not reflect the final state. Changes may take time to propagate. Query the GET endpoint after a delay to retrieve the current membership status.
 */
export declare function patchRoutingQueueMembers(
  client: GenesysPKCEClient,
  queueId: string,
  body: QueueMember[],
  options?: patchRoutingQueueMembersOptions
): Promise<QueueMemberEntityListing>;

/** Options for {@link patchRoutingQueueUser}. */
export interface patchRoutingQueueUserOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchRoutingQueueUser calls the PATCH /api/v2/routing/queues/{queueId}/users/{memberId} endpoint. DEPRECATED: use PATCH /routing/queues/{queueId}/members/{memberId}.  Update the ring number OR joined status for a User in a Queue.
 * @deprecated
 */
export declare function patchRoutingQueueUser(
  client: GenesysPKCEClient,
  queueId: string,
  memberId: string,
  body: QueueMember,
  options?: patchRoutingQueueUserOptions
): Promise<void>;

/** Options for {@link patchRoutingQueueUsers}. */
export interface patchRoutingQueueUsersOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchRoutingQueueUsers calls the PATCH /api/v2/routing/queues/{queueId}/users endpoint. DEPRECATED: use PATCH /routing/queues/{queueId}/members.  Join or unjoin a set of users for a queue.
 * @deprecated
 */
export declare function patchRoutingQueueUsers(
  client: GenesysPKCEClient,
  queueId: string,
  body: QueueMember[],
  options?: patchRoutingQueueUsersOptions
): Promise<QueueMemberEntityListingV1>;

/** Options for {@link patchRoutingSettingsContactcenter}. */
export interface patchRoutingSettingsContactcenterOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchRoutingSettingsContactcenter calls the PATCH /api/v2/routing/settings/contactcenter endpoint. Update Contact Center Settings
 */
export declare function patchRoutingSettingsContactcenter(
  client: GenesysPKCEClient,
  body: ContactCenterSettings,
  options?: patchRoutingSettingsContactcenterOptions
): Promise<void>;

/** Options for {@link patchRoutingSettingsTranscription}. */
export interface patchRoutingSettingsTranscriptionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchRoutingSettingsTranscription calls the PATCH /api/v2/routing/settings/transcription endpoint. Patch Transcription Settings
 */
export declare function patchRoutingSettingsTranscription(
  client: GenesysPKCEClient,
  body: TranscriptionSettings,
  options?: patchRoutingSettingsTranscriptionOptions
): Promise<TranscriptionSettings>;

/** Options for {@link patchRoutingSkill}. */
export interface patchRoutingSkillOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchRoutingSkill calls the PATCH /api/v2/routing/skills/{skillId} endpoint. Update Routing Skill Division
 */
export declare function patchRoutingSkill(
  client: GenesysPKCEClient,
  skillId: string,
  body: UpdateSkillDivisionRequest,
  options?: patchRoutingSkillOptions
): Promise<RoutingSkill>;

/** Options for {@link patchRoutingSkillgroup}. */
export interface patchRoutingSkillgroupOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchRoutingSkillgroup calls the PATCH /api/v2/routing/skillgroups/{skillGroupId} endpoint. Update skill group definition
 */
export declare function patchRoutingSkillgroup(
  client: GenesysPKCEClient,
  skillGroupId: string,
  body: SkillGroup,
  options?: patchRoutingSkillgroupOptions
): Promise<SkillGroup>;

/** Options for {@link patchRoutingSmsPhonenumber}. */
export interface patchRoutingSmsPhonenumberOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchRoutingSmsPhonenumber calls the PATCH /api/v2/routing/sms/phonenumbers/{phoneNumberId} endpoint. Update a phone number provisioned for SMS.
 * 
 * Use this endpoint to assign a custom supported content profile to an MMS-capable phone number. If no supported content profile is set, the phone number uses the "SMS Default" profile, which allows all media types (* /*) for inbound messages and specific image types (image/gif, image/jpeg, image/png) for outbound messages. To customize media filtering, provide a supported content profile ID in the request body.
 */
export declare function patchRoutingSmsPhonenumber(
  client: GenesysPKCEClient,
  phoneNumberId: string,
  body: SmsPhoneNumberPatchRequest,
  options?: patchRoutingSmsPhonenumberOptions
): Promise<SmsPhoneNumber>;

/** Options for {@link patchUserQueue}. */
export interface patchUserQueueOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchUserQueue calls the PATCH /api/v2/users/{userId}/queues/{queueId} endpoint. Join or unjoin a queue for a user
 */
export declare function patchUserQueue(
  client: GenesysPKCEClient,
  queueId: string,
  userId: string,
  body: UserQueue,
  options?: patchUserQueueOptions
): Promise<UserQueue>;

/** Options for {@link patchUserQueues}. */
export interface patchUserQueuesOptions {
  /**
   * Division ID(s)
   */
  divisionId?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchUserQueues calls the PATCH /api/v2/users/{userId}/queues endpoint. Join or unjoin a set of queues for a user
 * 
 * Users can only be joined to queues where they have membership. Non-member user-queue pairs in the request will be disregarded. Note: This operation is processed asynchronously and the response data may not reflect the final state. Changes may take time to propagate. Query the GET endpoint after a delay to retrieve the current membership status.
 */
export declare function patchUserQueues(
  client: GenesysPKCEClient,
  userId: string,
  body: UserQueue[],
  options?: patchUserQueuesOptions
): Promise<UserQueueEntityListing>;

/** Options for {@link postRoutingAssessments}. */
export interface postRoutingAssessmentsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postRoutingAssessments calls the POST /api/v2/routing/assessments endpoint. Create a benefit assessment.
 */
export declare function postRoutingAssessments(
  client: GenesysPKCEClient,
  body: CreateBenefitAssessmentRequest,
  options?: postRoutingAssessmentsOptions
): Promise<BenefitAssessment>;

/** Options for {@link postRoutingAssessmentsJobs}. */
export interface postRoutingAssessmentsJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postRoutingAssessmentsJobs calls the POST /api/v2/routing/assessments/jobs endpoint. Create a benefit assessment job.
 * 
 * Queues with Benefit Assessment results less than 7 days old are skipped. If every queue in the requested divisions has recent results, the request is rejected.
 */
export declare function postRoutingAssessmentsJobs(
  client: GenesysPKCEClient,
  body: CreateBenefitAssessmentJobRequest,
  options?: postRoutingAssessmentsJobsOptions
): Promise<BenefitAssessmentJob>;

/** Options for {@link postRoutingEmailDomainDkim}. */
export interface postRoutingEmailDomainDkimOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postRoutingEmailDomainDkim calls the POST /api/v2/routing/email/domains/{domainId}/dkim endpoint. Restart domain dkim
 */
export declare function postRoutingEmailDomainDkim(
  client: GenesysPKCEClient,
  domainId: string,
  options?: postRoutingEmailDomainDkimOptions
): Promise<VerificationResult>;

/** Options for {@link postRoutingEmailDomainMailfrom}. */
export interface postRoutingEmailDomainMailfromOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postRoutingEmailDomainMailfrom calls the POST /api/v2/routing/email/domains/{domainId}/mailfrom endpoint. Set domain mail from settings
 */
export declare function postRoutingEmailDomainMailfrom(
  client: GenesysPKCEClient,
  domainId: string,
  body: MailFromResult,
  options?: postRoutingEmailDomainMailfromOptions
): Promise<MailFromResult>;

/** Options for {@link postRoutingEmailDomainRoutes}. */
export interface postRoutingEmailDomainRoutesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postRoutingEmailDomainRoutes calls the POST /api/v2/routing/email/domains/{domainName}/routes endpoint. Create a route
 */
export declare function postRoutingEmailDomainRoutes(
  client: GenesysPKCEClient,
  domainName: string,
  body: InboundRoute,
  options?: postRoutingEmailDomainRoutesOptions
): Promise<InboundRoute>;

/** Options for {@link postRoutingEmailDomainTestconnection}. */
export interface postRoutingEmailDomainTestconnectionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postRoutingEmailDomainTestconnection calls the POST /api/v2/routing/email/domains/{domainId}/testconnection endpoint. Tests the custom SMTP server integration connection set on this ACD domain
 * 
 * The request body is optional. If omitted, this endpoint will just test the connection of the Custom SMTP Server used by the ACD domain. If the body is specified, there will be an attempt to send an email message to the server.
 */
export declare function postRoutingEmailDomainTestconnection(
  client: GenesysPKCEClient,
  domainId: string,
  body: TestMessage,
  options?: postRoutingEmailDomainTestconnectionOptions
): Promise<TestMessage>;

/** Options for {@link postRoutingEmailDomainVerification}. */
export interface postRoutingEmailDomainVerificationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postRoutingEmailDomainVerification calls the POST /api/v2/routing/email/domains/{domainId}/verification endpoint. Restart domain verification
 */
export declare function postRoutingEmailDomainVerification(
  client: GenesysPKCEClient,
  domainId: string,
  options?: postRoutingEmailDomainVerificationOptions
): Promise<VerificationResult>;

/** Options for {@link postRoutingEmailDomains}. */
export interface postRoutingEmailDomainsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postRoutingEmailDomains calls the POST /api/v2/routing/email/domains endpoint. Create a domain
 */
export declare function postRoutingEmailDomains(
  client: GenesysPKCEClient,
  body: InboundDomainCreateRequest,
  options?: postRoutingEmailDomainsOptions
): Promise<InboundDomain>;

/** Options for {@link postRoutingEmailOutboundDomainTestconnection}. */
export interface postRoutingEmailOutboundDomainTestconnectionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postRoutingEmailOutboundDomainTestconnection calls the POST /api/v2/routing/email/outbound/domains/{domainId}/testconnection endpoint. Tests the custom SMTP server integration connection set on this outbound domain
 * 
 * The request body is optional. If omitted, this endpoint will just test the connection of the Custom SMTP Server for the outbound domain. If the body is specified, there will be an attempt to send an email message to the server.
 */
export declare function postRoutingEmailOutboundDomainTestconnection(
  client: GenesysPKCEClient,
  domainId: string,
  body: TestMessage,
  options?: postRoutingEmailOutboundDomainTestconnectionOptions
): Promise<TestMessage>;

/** Options for {@link postRoutingEmailOutboundDomains}. */
export interface postRoutingEmailOutboundDomainsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postRoutingEmailOutboundDomains calls the POST /api/v2/routing/email/outbound/domains endpoint. Create a domain
 */
export declare function postRoutingEmailOutboundDomains(
  client: GenesysPKCEClient,
  body: OutboundDomainCreateRequest,
  options?: postRoutingEmailOutboundDomainsOptions
): Promise<EmailOutboundDomainResult>;

/** Options for {@link postRoutingEmailOutboundDomainsSimulated}. */
export interface postRoutingEmailOutboundDomainsSimulatedOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postRoutingEmailOutboundDomainsSimulated calls the POST /api/v2/routing/email/outbound/domains/simulated endpoint. Create a simulated domain
 */
export declare function postRoutingEmailOutboundDomainsSimulated(
  client: GenesysPKCEClient,
  body: OutboundDomainCreateRequest,
  options?: postRoutingEmailOutboundDomainsSimulatedOptions
): Promise<EmailOutboundDomainResult>;

/** Options for {@link postRoutingEmailSetting}. */
export interface postRoutingEmailSettingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postRoutingEmailSetting calls the POST /api/v2/routing/email/setting endpoint. Create a new email setting. Used to define various settings, that can then be associated with email domains
 */
export declare function postRoutingEmailSetting(
  client: GenesysPKCEClient,
  body: EmailSetting,
  options?: postRoutingEmailSettingOptions
): Promise<EmailSetting>;

/** Options for {@link postRoutingLanguages}. */
export interface postRoutingLanguagesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postRoutingLanguages calls the POST /api/v2/routing/languages endpoint. Create Language
 */
export declare function postRoutingLanguages(
  client: GenesysPKCEClient,
  body: Language,
  options?: postRoutingLanguagesOptions
): Promise<Language>;

/** Options for {@link postRoutingPredictors}. */
export interface postRoutingPredictorsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postRoutingPredictors calls the POST /api/v2/routing/predictors endpoint. Create a predictor.
 */
export declare function postRoutingPredictors(
  client: GenesysPKCEClient,
  body: CreatePredictorRequest,
  options?: postRoutingPredictorsOptions
): Promise<Predictor>;

/** Options for {@link postRoutingPredictorsKeyperformanceindicators}. */
export interface postRoutingPredictorsKeyperformanceindicatorsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postRoutingPredictorsKeyperformanceindicators calls the POST /api/v2/routing/predictors/keyperformanceindicators endpoint. Create a custom Key Performance Indicator.
 */
export declare function postRoutingPredictorsKeyperformanceindicators(
  client: GenesysPKCEClient,
  body: CreateKpiRequest,
  options?: postRoutingPredictorsKeyperformanceindicatorsOptions
): Promise<KeyPerformanceIndicator>;

/** Options for {@link postRoutingQueueMembers}. */
export interface postRoutingQueueMembersOptions {
  /**
   * True to delete queue members
   * Default: false
   */
  deleteParam?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postRoutingQueueMembers calls the POST /api/v2/routing/queues/{queueId}/members endpoint. Bulk add or delete up to 100 queue members
 */
export declare function postRoutingQueueMembers(
  client: GenesysPKCEClient,
  queueId: string,
  body: WritableEntity[],
  options?: postRoutingQueueMembersOptions
): Promise<void>;

/** Options for {@link postRoutingQueueUsers}. */
export interface postRoutingQueueUsersOptions {
  /**
   * True to delete queue members
   * Default: false
   */
  deleteParam?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postRoutingQueueUsers calls the POST /api/v2/routing/queues/{queueId}/users endpoint. DEPRECATED: use POST /routing/queues/{queueId}/members.  Bulk add or delete up to 100 queue members.
 * @deprecated
 */
export declare function postRoutingQueueUsers(
  client: GenesysPKCEClient,
  queueId: string,
  body: WritableEntity[],
  options?: postRoutingQueueUsersOptions
): Promise<void>;

/** Options for {@link postRoutingQueueWrapupcodes}. */
export interface postRoutingQueueWrapupcodesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postRoutingQueueWrapupcodes calls the POST /api/v2/routing/queues/{queueId}/wrapupcodes endpoint. Add up to 100 wrap-up codes to a queue
 */
export declare function postRoutingQueueWrapupcodes(
  client: GenesysPKCEClient,
  queueId: string,
  body: WrapUpCodeReference[],
  options?: postRoutingQueueWrapupcodesOptions
): Promise<WrapupCode[]>;

/** Options for {@link postRoutingQueues}. */
export interface postRoutingQueuesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postRoutingQueues calls the POST /api/v2/routing/queues endpoint. Create a queue
 */
export declare function postRoutingQueues(
  client: GenesysPKCEClient,
  body: CreateQueueRequest,
  options?: postRoutingQueuesOptions
): Promise<Queue>;

/** Options for {@link postRoutingSkillexpressionsValidate}. */
export interface postRoutingSkillexpressionsValidateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postRoutingSkillexpressionsValidate calls the POST /api/v2/routing/skillexpressions/validate endpoint. Validate and normalize a skill expression
 */
export declare function postRoutingSkillexpressionsValidate(
  client: GenesysPKCEClient,
  body: SkillExpressionData,
  options?: postRoutingSkillexpressionsValidateOptions
): Promise<SkillExpressionValidationResult>;

/** Options for {@link postRoutingSkillgroupMembersDivisions}. */
export interface postRoutingSkillgroupMembersDivisionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postRoutingSkillgroupMembersDivisions calls the POST /api/v2/routing/skillgroups/{skillGroupId}/members/divisions endpoint. Add or remove member divisions for this skill group.
 */
export declare function postRoutingSkillgroupMembersDivisions(
  client: GenesysPKCEClient,
  skillGroupId: string,
  body: SkillGroupMemberDivisions,
  options?: postRoutingSkillgroupMembersDivisionsOptions
): Promise<void>;

/** Options for {@link postRoutingSkillgroups}. */
export interface postRoutingSkillgroupsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postRoutingSkillgroups calls the POST /api/v2/routing/skillgroups endpoint. Create a skill group
 */
export declare function postRoutingSkillgroups(
  client: GenesysPKCEClient,
  body: SkillGroupWithMemberDivisions,
  options?: postRoutingSkillgroupsOptions
): Promise<SkillGroupWithMemberDivisions>;

/** Options for {@link postRoutingSkills}. */
export interface postRoutingSkillsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postRoutingSkills calls the POST /api/v2/routing/skills endpoint. Create Skill
 */
export declare function postRoutingSkills(
  client: GenesysPKCEClient,
  body: CreateRoutingSkill,
  options?: postRoutingSkillsOptions
): Promise<RoutingSkill>;

/** Options for {@link postRoutingSmsAddresses}. */
export interface postRoutingSmsAddressesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postRoutingSmsAddresses calls the POST /api/v2/routing/sms/addresses endpoint. Provision an Address for SMS
 */
export declare function postRoutingSmsAddresses(
  client: GenesysPKCEClient,
  body: SmsAddressProvision,
  options?: postRoutingSmsAddressesOptions
): Promise<SmsAddress>;

/** Options for {@link postRoutingSmsPhonenumbers}. */
export interface postRoutingSmsPhonenumbersOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postRoutingSmsPhonenumbers calls the POST /api/v2/routing/sms/phonenumbers endpoint. Provision a phone number for SMS
 * 
 * When provisioning an MMS-capable phone number, if no supported content profile is specified in the request, the system automatically assigns the "SMS Default" profile. This default profile allows all media types (* /*) for inbound messages and specific image types (image/gif, image/jpeg, image/png) for outbound messages. To use custom media filtering, specify a supported content profile ID in the request body.
 */
export declare function postRoutingSmsPhonenumbers(
  client: GenesysPKCEClient,
  body: SmsPhoneNumberProvision,
  options?: postRoutingSmsPhonenumbersOptions
): Promise<SmsPhoneNumber>;

/** Options for {@link postRoutingSmsPhonenumbersImport}. */
export interface postRoutingSmsPhonenumbersImportOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postRoutingSmsPhonenumbersImport calls the POST /api/v2/routing/sms/phonenumbers/import endpoint. Imports a phone number for SMS
 */
export declare function postRoutingSmsPhonenumbersImport(
  client: GenesysPKCEClient,
  body: SmsPhoneNumberImport,
  options?: postRoutingSmsPhonenumbersImportOptions
): Promise<SmsPhoneNumber>;

/** Options for {@link postRoutingUtilizationLabels}. */
export interface postRoutingUtilizationLabelsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postRoutingUtilizationLabels calls the POST /api/v2/routing/utilization/labels endpoint. Create a utilization label
 */
export declare function postRoutingUtilizationLabels(
  client: GenesysPKCEClient,
  body: CreateUtilizationLabelRequest,
  options?: postRoutingUtilizationLabelsOptions
): Promise<UtilizationLabel>;

/** Options for {@link postRoutingWrapupcodes}. */
export interface postRoutingWrapupcodesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postRoutingWrapupcodes calls the POST /api/v2/routing/wrapupcodes endpoint. Create a wrap-up code
 */
export declare function postRoutingWrapupcodes(
  client: GenesysPKCEClient,
  body: WrapupCodeRequest,
  options?: postRoutingWrapupcodesOptions
): Promise<WrapupCode>;

/** Options for {@link putRoutingDirectroutingbackupSettingsMe}. */
export interface putRoutingDirectroutingbackupSettingsMeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putRoutingDirectroutingbackupSettingsMe calls the PUT /api/v2/routing/directroutingbackup/settings/me endpoint. Update the user's Direct Routing Backup settings.
 */
export declare function putRoutingDirectroutingbackupSettingsMe(
  client: GenesysPKCEClient,
  body: AgentDirectRoutingBackupSettings,
  options?: putRoutingDirectroutingbackupSettingsMeOptions
): Promise<AgentDirectRoutingBackupSettings>;

/** Options for {@link putRoutingEmailDomainRoute}. */
export interface putRoutingEmailDomainRouteOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putRoutingEmailDomainRoute calls the PUT /api/v2/routing/email/domains/{domainName}/routes/{routeId} endpoint. Update a route
 */
export declare function putRoutingEmailDomainRoute(
  client: GenesysPKCEClient,
  domainName: string,
  routeId: string,
  body: InboundRoute,
  options?: putRoutingEmailDomainRouteOptions
): Promise<InboundRoute>;

/** Options for {@link putRoutingEmailDomainRouteIdentityresolution}. */
export interface putRoutingEmailDomainRouteIdentityresolutionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putRoutingEmailDomainRouteIdentityresolution calls the PUT /api/v2/routing/email/domains/{domainName}/routes/{routeId}/identityresolution endpoint. Update identity resolution settings for a route.
 */
export declare function putRoutingEmailDomainRouteIdentityresolution(
  client: GenesysPKCEClient,
  domainName: string,
  routeId: string,
  body: RouteIdentityResolutionConfig,
  options?: putRoutingEmailDomainRouteIdentityresolutionOptions
): Promise<RouteIdentityResolutionConfig>;

/** Options for {@link putRoutingEmailOutboundDomainActivation}. */
export interface putRoutingEmailOutboundDomainActivationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putRoutingEmailOutboundDomainActivation calls the PUT /api/v2/routing/email/outbound/domains/{domainId}/activation endpoint. Request an activation status (cname + dkim) update of an outbound domain
 */
export declare function putRoutingEmailOutboundDomainActivation(
  client: GenesysPKCEClient,
  domainId: string,
  options?: putRoutingEmailOutboundDomainActivationOptions
): Promise<EmailOutboundDomainResult>;

/** Options for {@link putRoutingMessageRecipient}. */
export interface putRoutingMessageRecipientOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putRoutingMessageRecipient calls the PUT /api/v2/routing/message/recipients/{recipientId} endpoint. Update a recipient
 */
export declare function putRoutingMessageRecipient(
  client: GenesysPKCEClient,
  recipientId: string,
  body: RecipientRequest,
  options?: putRoutingMessageRecipientOptions
): Promise<Recipient>;

/** Options for {@link putRoutingQueue}. */
export interface putRoutingQueueOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putRoutingQueue calls the PUT /api/v2/routing/queues/{queueId} endpoint. Update a queue
 */
export declare function putRoutingQueue(
  client: GenesysPKCEClient,
  queueId: string,
  body: QueueRequest,
  options?: putRoutingQueueOptions
): Promise<Queue>;

/** Options for {@link putRoutingQueueIdentityresolution}. */
export interface putRoutingQueueIdentityresolutionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putRoutingQueueIdentityresolution calls the PUT /api/v2/routing/queues/{queueId}/identityresolution endpoint. Update Queue IdentityResolution Settings.
 */
export declare function putRoutingQueueIdentityresolution(
  client: GenesysPKCEClient,
  queueId: string,
  body: IdentityResolutionQueueConfig,
  options?: putRoutingQueueIdentityresolutionOptions
): Promise<IdentityResolutionQueueConfig>;

/** Options for {@link putRoutingSettings}. */
export interface putRoutingSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putRoutingSettings calls the PUT /api/v2/routing/settings endpoint. Update an organization's routing settings
 */
export declare function putRoutingSettings(
  client: GenesysPKCEClient,
  body: RoutingSettings,
  options?: putRoutingSettingsOptions
): Promise<RoutingSettings>;

/** Options for {@link putRoutingSettingsTranscription}. */
export interface putRoutingSettingsTranscriptionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putRoutingSettingsTranscription calls the PUT /api/v2/routing/settings/transcription endpoint. Update Transcription Settings
 */
export declare function putRoutingSettingsTranscription(
  client: GenesysPKCEClient,
  body: TranscriptionSettings,
  options?: putRoutingSettingsTranscriptionOptions
): Promise<TranscriptionSettings>;

/** Options for {@link putRoutingSmsIdentityresolutionPhonenumber}. */
export interface putRoutingSmsIdentityresolutionPhonenumberOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putRoutingSmsIdentityresolutionPhonenumber calls the PUT /api/v2/routing/sms/identityresolution/phonenumbers/{addressId} endpoint. Update an SMS identity resolution settings.
 */
export declare function putRoutingSmsIdentityresolutionPhonenumber(
  client: GenesysPKCEClient,
  addressId: string,
  body: SmsIdentityResolutionConfig,
  options?: putRoutingSmsIdentityresolutionPhonenumberOptions
): Promise<SmsIdentityResolutionConfig>;

/** Options for {@link putRoutingUserDirectroutingbackupSettings}. */
export interface putRoutingUserDirectroutingbackupSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putRoutingUserDirectroutingbackupSettings calls the PUT /api/v2/routing/users/{userId}/directroutingbackup/settings endpoint. Update the user's Direct Routing Backup settings.
 */
export declare function putRoutingUserDirectroutingbackupSettings(
  client: GenesysPKCEClient,
  userId: string,
  body: AgentDirectRoutingBackupSettings,
  options?: putRoutingUserDirectroutingbackupSettingsOptions
): Promise<AgentDirectRoutingBackupSettings>;

/** Options for {@link putRoutingUserUtilization}. */
export interface putRoutingUserUtilizationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putRoutingUserUtilization calls the PUT /api/v2/routing/users/{userId}/utilization endpoint. Update the user's max utilization settings.  Include only those media types requiring custom configuration. Any omitted media types will be set to the organization's default values.
 */
export declare function putRoutingUserUtilization(
  client: GenesysPKCEClient,
  userId: string,
  body: UtilizationRequest,
  options?: putRoutingUserUtilizationOptions
): Promise<AgentMaxUtilizationResponse>;

/** Options for {@link putRoutingUtilization}. */
export interface putRoutingUtilizationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putRoutingUtilization calls the PUT /api/v2/routing/utilization endpoint. Update the organization-wide max utilization settings.  Include only those media types requiring custom configuration. Any omitted media types will be set to the system default values.
 */
export declare function putRoutingUtilization(
  client: GenesysPKCEClient,
  body: UtilizationRequest,
  options?: putRoutingUtilizationOptions
): Promise<UtilizationResponse>;

/** Options for {@link putRoutingUtilizationLabel}. */
export interface putRoutingUtilizationLabelOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putRoutingUtilizationLabel calls the PUT /api/v2/routing/utilization/labels/{labelId} endpoint. Update a utilization label
 */
export declare function putRoutingUtilizationLabel(
  client: GenesysPKCEClient,
  labelId: string,
  body: UpdateUtilizationLabelRequest,
  options?: putRoutingUtilizationLabelOptions
): Promise<UtilizationLabel>;

/** Options for {@link putRoutingWrapupcode}. */
export interface putRoutingWrapupcodeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putRoutingWrapupcode calls the PUT /api/v2/routing/wrapupcodes/{codeId} endpoint. Update wrap-up code
 */
export declare function putRoutingWrapupcode(
  client: GenesysPKCEClient,
  codeId: string,
  body: WrapupCodeRequest,
  options?: putRoutingWrapupcodeOptions
): Promise<WrapupCode>;

