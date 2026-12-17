import type { GenesysPKCEClient } from './client.min.js';

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface AgentChecklist {
  /**
   * Agent Checklist Items.
   */
  checklistItems: AgentChecklistItem[];
  /**
   * The user who created the agent checklist.
   * @readonly
   */
  createdBy?: UserReference;
  /**
   * Date when the agent checklist was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Date when the agent checklist was last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * Agent Checklist ID.
   * @readonly
   */
  id?: string;
  /**
   * Agent Checklist Language.
   */
  language: string;
  /**
   * The user who last modified the agent checklist.
   * @readonly
   */
  modifiedBy?: UserReference;
  /**
   * Agent Checklist Name.
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface AgentChecklistItem {
  /**
   * Flag to indicate whether automated check is enabled for this checklist item.
   */
  automatedCheckEnabled?: boolean;
  /**
   * Description of the checklist item.
   */
  description?: string;
  /**
   * Flag to indicate whether exact phrase matching is applicable for this checklist item.
   */
  exactPhraseMatch?: boolean;
  /**
   * ID of the checklist item.
   * @readonly
   */
  id?: string;
  /**
   * Flag to indicate whether this checklist item is marked as important.
   */
  important?: boolean;
  /**
   * Name of the checklist item.
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface AgentChecklistListing {
  entities?: AgentChecklist[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface AnswerGenerationConfig {
  /**
   * Answer generation is enabled.
   */
  enabled: boolean;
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

export interface AssistantListing {
  entities?: Assistant[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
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

export interface AssistantQueueListing {
  entities?: AssistantQueue[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface AssistantQueueUser {
  /**
   * The globally unique identifier for the user.
   */
  id: string;
}

export interface AssistantQueueUsersBulkAddRequest {
  /**
   * List of users to assign assistant for. Maximum users to add is 100 per request.
   */
  entities: AssistantQueueUser[];
}

export interface AssistantQueueUsersBulkRemoveRequest {
  /**
   * List of users to de-assign assistant form. Maximum users to remove is 100 per request.
   */
  entities: AssistantQueueUser[];
}

export interface AssistantQueueUsersJobErrorInfo {
  code?: string;
  message?: string;
}

export interface AssistantQueueUsersJobsRequest {
  /**
   * Action to perform by the job.
   * Allowed values: AutoAssignment, ManualAssignment
   */
  action: "AutoAssignment" | "ManualAssignment";
}

export interface AssistantQueueUsersJobsResponse {
  /**
   * Error, if any, related to the job.
   */
  errorInfo?: AssistantQueueUsersJobErrorInfo;
  /**
   * The globally unique identifier for the object.
   */
  id?: string;
  /**
   * The URI for this object.
   */
  selfUri?: string;
  /**
   * Status of the job.
   * Allowed values: InProgress, Succeeded, Failed
   */
  status?: "InProgress" | "Succeeded" | "Failed";
}

export interface AssistantQueueUsersQueryRequest {
  /**
   * List of users to query. Maximum users to query is 100 per request.
   */
  entities: AssistantQueueUser[];
}

export interface AssistantQueueUsersQueryResponse {
  /**
   * The queue information.
   * @readonly
   */
  queue?: AssistantQueue;
  /**
   * List of users in the queue for which assistant is assigned.
   * @readonly
   */
  users?: UserReference[];
}

export interface AutoSearchConfig {
  /**
   * Auto search configuration type.
   * Allowed values: ArticlesOnly, ArticlesWithAnswerHighlights, AnswerGeneration
   */
  type?: "ArticlesOnly" | "ArticlesWithAnswerHighlights" | "AnswerGeneration";
}

export interface BulkError {
  /**
   * Error code of the bulk operation result.
   */
  code?: string;
  /**
   * Error message of the bulk operation result.
   */
  message?: string;
}

export interface BulkResponse {
  /**
   * The number of errors from the bulk operation.
   */
  errorCount?: number;
  /**
   * An index of where the errors are in the listing.
   */
  errorIndexes?: number[];
  /**
   * A list of the results from the bulk operation.
   */
  results?: BulkResult[];
}

export interface BulkResult {
  /**
   * The result of the operation if it succeeded.
   */
  entity?: Record<string, unknown>;
  /**
   * Error details if the operation failed.
   */
  error?: BulkError;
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

export interface EntityListing {
  entities?: Record<string, unknown>[];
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

export interface ModelConfig {
  /**
   * Use the latest model for summarization.
   */
  useLatestModel: boolean;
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

export interface OnDemandSummaryConfig {
  /**
   * On demand summary is enabled.
   */
  enabled: boolean;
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

export interface TranscriptionConfig {
  /**
   * The name of the vendor used for speech transcription.
   * Allowed values: GoogleDialogflow, Unknown, Genesys
   */
  vendorName: "GoogleDialogflow" | "Unknown" | "Genesys";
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

export interface WrapupCodePredictionConfig {
  /**
   * Copilot generated wrapup code prediction is enabled.
   */
  enabled: boolean;
}

/** Options for {@link deleteAssistant}. */
export interface deleteAssistantOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteAssistant calls the DELETE /api/v2/assistants/{assistantId} endpoint. Delete an assistant.
 */
export declare function deleteAssistant(
  client: GenesysPKCEClient,
  assistantId: string,
  options?: deleteAssistantOptions
): Promise<void>;

/** Options for {@link deleteAssistantQueue}. */
export interface deleteAssistantQueueOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteAssistantQueue calls the DELETE /api/v2/assistants/{assistantId}/queues/{queueId} endpoint. Disassociate a queue from an assistant.
 */
export declare function deleteAssistantQueue(
  client: GenesysPKCEClient,
  assistantId: string,
  queueId: string,
  options?: deleteAssistantQueueOptions
): Promise<void>;

/** Options for {@link deleteAssistantQueues}. */
export interface deleteAssistantQueuesOptions {
  /**
   * Comma-separated identifiers of the queues that need to be deleted.
   */
  queueIds?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteAssistantQueues calls the DELETE /api/v2/assistants/{assistantId}/queues endpoint. Disassociate the queues from an assistant for the given assistant ID and queue IDs.
 */
export declare function deleteAssistantQueues(
  client: GenesysPKCEClient,
  assistantId: string,
  options?: deleteAssistantQueuesOptions
): Promise<void>;

/** Options for {@link deleteAssistantsAgentchecklist}. */
export interface deleteAssistantsAgentchecklistOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteAssistantsAgentchecklist calls the DELETE /api/v2/assistants/agentchecklists/{agentChecklistId} endpoint. Delete an agent checklist
 */
export declare function deleteAssistantsAgentchecklist(
  client: GenesysPKCEClient,
  agentChecklistId: string,
  options?: deleteAssistantsAgentchecklistOptions
): Promise<void>;

/** Options for {@link getAssistant}. */
export interface getAssistantOptions {
  /**
   * Which fields, if any, to expand.
   * Allowed values: copilot
   */
  expand?: "copilot";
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
 * getAssistant calls the GET /api/v2/assistants/{assistantId} endpoint. Get an assistant.
 */
export declare function getAssistant(
  client: GenesysPKCEClient,
  assistantId: string,
  options?: getAssistantOptions
): Promise<Assistant>;

/** Options for {@link getAssistantQueue}. */
export interface getAssistantQueueOptions {
  /**
   * Which fields, if any, to expand.
   * Allowed values: assistant
   */
  expand?: "assistant";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAssistantQueue calls the GET /api/v2/assistants/{assistantId}/queues/{queueId} endpoint. Get queue Information for an assistant.
 */
export declare function getAssistantQueue(
  client: GenesysPKCEClient,
  assistantId: string,
  queueId: string,
  options?: getAssistantQueueOptions
): Promise<AssistantQueue>;

/** Options for {@link getAssistantQueueUsersJob}. */
export interface getAssistantQueueUsersJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAssistantQueueUsersJob calls the GET /api/v2/assistants/{assistantId}/queues/{queueId}/users/jobs/{jobId} endpoint. Get job details.
 */
export declare function getAssistantQueueUsersJob(
  client: GenesysPKCEClient,
  assistantId: string,
  queueId: string,
  jobId: string,
  options?: getAssistantQueueUsersJobOptions
): Promise<AssistantQueueUsersJobsResponse>;

/** Options for {@link getAssistantQueues}. */
export interface getAssistantQueuesOptions {
  /**
   * The cursor that points to the start of the set of entities that has been returned.
   */
  before?: string;
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /**
   * Number of entities to return. Maximum of 200.
   */
  pageSize?: string;
  /**
   * Which fields, if any, to expand.
   * Allowed values: assistant
   */
  expand?: "assistant";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAssistantQueues calls the GET /api/v2/assistants/{assistantId}/queues endpoint. Get all the queues associated with an assistant.
 */
export declare function getAssistantQueues(
  client: GenesysPKCEClient,
  assistantId: string,
  options?: getAssistantQueuesOptions
): Promise<AssistantQueueListing>;

/** Options for {@link getAssistants}. */
export interface getAssistantsOptions {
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
   * Return the assistant by the given name.
   */
  name?: string;
  /**
   * Which fields, if any, to expand
   * Allowed values: copilot
   */
  expand?: "copilot";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAssistants calls the GET /api/v2/assistants endpoint. Get all assistants.
 */
export declare function getAssistants(
  client: GenesysPKCEClient,
  options?: getAssistantsOptions
): Promise<AssistantListing>;

/** Options for {@link getAssistantsAgentchecklist}. */
export interface getAssistantsAgentchecklistOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAssistantsAgentchecklist calls the GET /api/v2/assistants/agentchecklists/{agentChecklistId} endpoint. Get an agent checklist
 */
export declare function getAssistantsAgentchecklist(
  client: GenesysPKCEClient,
  agentChecklistId: string,
  options?: getAssistantsAgentchecklistOptions
): Promise<AgentChecklist>;

/** Options for {@link getAssistantsAgentchecklists}. */
export interface getAssistantsAgentchecklistsOptions {
  /**
   * The cursor that points to the start of the set of entities that has been returned.
   */
  before?: string;
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /**
   * The page size for the listing. The max that will be returned is 100.
   * Default: 25
   */
  pageSize?: string;
  /**
   * The agent checklist name prefix filter applied to the listing.
   */
  namePrefix?: string;
  /**
   * The agent checklist language filter applied to the listing.
   */
  language?: string;
  /**
   * The sort order for the listing
   * Allowed values: asc, desc
   */
  sortOrder?: "asc" | "desc";
  /**
   * The field to sort by for the listing.
   * Allowed values: dateModified, language, name
   */
  sortBy?: "dateModified" | "language" | "name";
  /**
   * Agent checklist IDs (repeat param or comma-separated). Do not use with other optional filters.
   */
  agentChecklistIds?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAssistantsAgentchecklists calls the GET /api/v2/assistants/agentchecklists endpoint. Get the list of agent checklists
 */
export declare function getAssistantsAgentchecklists(
  client: GenesysPKCEClient,
  options?: getAssistantsAgentchecklistsOptions
): Promise<AgentChecklistListing>;

/** Options for {@link getAssistantsAgentchecklistsLanguages}. */
export interface getAssistantsAgentchecklistsLanguagesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAssistantsAgentchecklistsLanguages calls the GET /api/v2/assistants/agentchecklists/languages endpoint. Get the list of supported languages
 */
export declare function getAssistantsAgentchecklistsLanguages(
  client: GenesysPKCEClient,
  options?: getAssistantsAgentchecklistsLanguagesOptions
): Promise<EntityListing>;

/** Options for {@link getAssistantsQueues}. */
export interface getAssistantsQueuesOptions {
  /**
   * The cursor that points to the start of the set of entities that has been returned.
   */
  before?: string;
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /**
   * Number of entities to return. Maximum of 200.
   */
  pageSize?: string;
  /**
   * Comma-separated identifiers of the queues that need to be retrieved.
   */
  queueIds?: string;
  /**
   * Which fields, if any, to expand.
   * Allowed values: assistant
   */
  expand?: "assistant";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAssistantsQueues calls the GET /api/v2/assistants/queues endpoint. Get all queues assigned to any assistant.
 */
export declare function getAssistantsQueues(
  client: GenesysPKCEClient,
  options?: getAssistantsQueuesOptions
): Promise<AssistantQueueListing>;

/** Options for {@link patchAssistant}. */
export interface patchAssistantOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchAssistant calls the PATCH /api/v2/assistants/{assistantId} endpoint. Update an assistant.
 */
export declare function patchAssistant(
  client: GenesysPKCEClient,
  assistantId: string,
  body: Assistant,
  options?: patchAssistantOptions
): Promise<Assistant>;

/** Options for {@link patchAssistantQueues}. */
export interface patchAssistantQueuesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchAssistantQueues calls the PATCH /api/v2/assistants/{assistantId}/queues endpoint. Update Queues for an Assistant.
 */
export declare function patchAssistantQueues(
  client: GenesysPKCEClient,
  assistantId: string,
  body: AssistantQueue[],
  options?: patchAssistantQueuesOptions
): Promise<AssistantQueueListing>;

/** Options for {@link postAssistantQueueUsersBulkAdd}. */
export interface postAssistantQueueUsersBulkAddOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAssistantQueueUsersBulkAdd calls the POST /api/v2/assistants/{assistantId}/queues/{queueId}/users/bulk/add endpoint. Bulk add users to assistant-queue (requires manual assignment mode).
 */
export declare function postAssistantQueueUsersBulkAdd(
  client: GenesysPKCEClient,
  assistantId: string,
  queueId: string,
  body: AssistantQueueUsersBulkAddRequest,
  options?: postAssistantQueueUsersBulkAddOptions
): Promise<BulkResponse>;

/** Options for {@link postAssistantQueueUsersBulkRemove}. */
export interface postAssistantQueueUsersBulkRemoveOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAssistantQueueUsersBulkRemove calls the POST /api/v2/assistants/{assistantId}/queues/{queueId}/users/bulk/remove endpoint. Bulk remove users from assistant-queue (requires manual assignment mode).
 */
export declare function postAssistantQueueUsersBulkRemove(
  client: GenesysPKCEClient,
  assistantId: string,
  queueId: string,
  body: AssistantQueueUsersBulkRemoveRequest,
  options?: postAssistantQueueUsersBulkRemoveOptions
): Promise<BulkResponse>;

/** Options for {@link postAssistantQueueUsersJobs}. */
export interface postAssistantQueueUsersJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAssistantQueueUsersJobs calls the POST /api/v2/assistants/{assistantId}/queues/{queueId}/users/jobs endpoint. Start a new job to assistant-queue.
 */
export declare function postAssistantQueueUsersJobs(
  client: GenesysPKCEClient,
  assistantId: string,
  queueId: string,
  body: AssistantQueueUsersJobsRequest,
  options?: postAssistantQueueUsersJobsOptions
): Promise<AssistantQueueUsersJobsResponse>;

/** Options for {@link postAssistantQueueUsersQuery}. */
export interface postAssistantQueueUsersQueryOptions {
  /**
   * Which fields, if any, to expand with.
   * Allowed values: assistant, copilot
   */
  expand?: ("assistant" | "copilot")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAssistantQueueUsersQuery calls the POST /api/v2/assistants/{assistantId}/queues/{queueId}/users/query endpoint. Query for users in the assistant-queue (requires manual assignment mode).
 */
export declare function postAssistantQueueUsersQuery(
  client: GenesysPKCEClient,
  assistantId: string,
  queueId: string,
  body: AssistantQueueUsersQueryRequest,
  options?: postAssistantQueueUsersQueryOptions
): Promise<AssistantQueueUsersQueryResponse>;

/** Options for {@link postAssistants}. */
export interface postAssistantsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAssistants calls the POST /api/v2/assistants endpoint. Create an Assistant.
 */
export declare function postAssistants(
  client: GenesysPKCEClient,
  body: Assistant,
  options?: postAssistantsOptions
): Promise<Assistant>;

/** Options for {@link postAssistantsAgentchecklists}. */
export interface postAssistantsAgentchecklistsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAssistantsAgentchecklists calls the POST /api/v2/assistants/agentchecklists endpoint. Create an agent checklist
 */
export declare function postAssistantsAgentchecklists(
  client: GenesysPKCEClient,
  body: AgentChecklist,
  options?: postAssistantsAgentchecklistsOptions
): Promise<AgentChecklist>;

/** Options for {@link putAssistantQueue}. */
export interface putAssistantQueueOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putAssistantQueue calls the PUT /api/v2/assistants/{assistantId}/queues/{queueId} endpoint. Create a queue assistant association.
 */
export declare function putAssistantQueue(
  client: GenesysPKCEClient,
  assistantId: string,
  queueId: string,
  body: AssistantQueue,
  options?: putAssistantQueueOptions
): Promise<AssistantQueue>;

/** Options for {@link putAssistantsAgentchecklist}. */
export interface putAssistantsAgentchecklistOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putAssistantsAgentchecklist calls the PUT /api/v2/assistants/agentchecklists/{agentChecklistId} endpoint. Update an agent checklist
 */
export declare function putAssistantsAgentchecklist(
  client: GenesysPKCEClient,
  agentChecklistId: string,
  body: AgentChecklist,
  options?: putAssistantsAgentchecklistOptions
): Promise<AgentChecklist>;

