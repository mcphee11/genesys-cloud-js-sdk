import type { GenesysPKCEClient } from './client.min.js';

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface AgentChecklist {
  checklistItems: AgentChecklistItem[];
  createdBy?: UserReference;
  dateCreated?: string;
  dateModified?: string;
  id?: string;
  language: string;
  modifiedBy?: UserReference;
  name: string;
  selfUri?: string;
}

export interface AgentChecklistItem {
  automatedCheckEnabled?: boolean;
  description?: string;
  exactPhraseMatch?: boolean;
  id?: string;
  important?: boolean;
  name: string;
  selfUri?: string;
}

export interface AgentChecklistListing {
  entities?: AgentChecklist[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface AnswerGenerationConfig {
  enabled: boolean;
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

export interface AssistantListing {
  entities?: Assistant[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface AssistantQueue {
  assistant?: Assistant;
  dateCreated?: string;
  dateModified?: string;
  id: string;
  mediaTypes: string[];
  selfUri?: string;
}

export interface AssistantQueueListing {
  entities?: AssistantQueue[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface AssistantQueueUser {
  id: string;
}

export interface AssistantQueueUsersBulkAddRequest {
  entities: AssistantQueueUser[];
}

export interface AssistantQueueUsersBulkRemoveRequest {
  entities: AssistantQueueUser[];
}

export interface AssistantQueueUsersJobErrorInfo {
  code?: string;
  message?: string;
}

export interface AssistantQueueUsersJobsRequest {
  action: "AutoAssignment" | "ManualAssignment";
}

export interface AssistantQueueUsersJobsResponse {
  errorInfo?: AssistantQueueUsersJobErrorInfo;
  id?: string;
  selfUri?: string;
  status?: "InProgress" | "Succeeded" | "Failed";
}

export interface AssistantQueueUsersQueryRequest {
  entities: AssistantQueueUser[];
}

export interface AssistantQueueUsersQueryResponse {
  queue?: AssistantQueue;
  users?: UserReference[];
}

export interface AutoSearchConfig {
  type?: "ArticlesOnly" | "ArticlesWithAnswerHighlights" | "AnswerGeneration";
}

export interface BulkError {
  code?: string;
  message?: string;
}

export interface BulkResponse {
  errorCount?: number;
  errorIndexes?: number[];
  results?: BulkResult[];
}

export interface BulkResult {
  entity?: Record<string, unknown>;
  error?: BulkError;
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

export interface EmailSummaryGenerationConfig {
  enabled: boolean;
  summarySetting?: EmailSummarySettingsEntity;
}

export interface EmailSummarySettingsEntity {
  id?: string;
  selfUri?: string;
}

export interface EntityListing {
  entities?: Record<string, unknown>[];
}

export interface Fallback {
  actions?: CopilotFallbackAction[];
  enabled?: boolean;
}

export interface GoogleDialogflowConfig {
  conversationProfiles: ConversationProfile[];
  integrationId?: string;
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

export interface ManualSearchConfig {
  answerGeneration?: boolean;
  articlesWithAnswerHighlights?: boolean;
}

export interface ModelConfig {
  useLatestModel: boolean;
}

export interface NluConfig {
  domain: CopilotNluDomain;
  intentConfidenceThreshold: number;
}

export interface OnDemandSummaryConfig {
  enabled: boolean;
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

export interface TranscriptionConfig {
  vendorName: "GoogleDialogflow" | "Unknown" | "Genesys";
}

export interface UserReference {
  id?: string;
  selfUri?: string;
}

export interface WrapupCodePredictionConfig {
  enabled: boolean;
}

export interface deleteAssistantOptions {
  signal?: AbortSignal;
}
export declare function deleteAssistant(
  client: GenesysPKCEClient,
  assistantId: string,
  options?: deleteAssistantOptions
): Promise<void>;

export interface deleteAssistantQueueOptions {
  signal?: AbortSignal;
}
export declare function deleteAssistantQueue(
  client: GenesysPKCEClient,
  assistantId: string,
  queueId: string,
  options?: deleteAssistantQueueOptions
): Promise<void>;

export interface deleteAssistantQueuesOptions {
  queueIds?: string;
  signal?: AbortSignal;
}
export declare function deleteAssistantQueues(
  client: GenesysPKCEClient,
  assistantId: string,
  options?: deleteAssistantQueuesOptions
): Promise<void>;

export interface deleteAssistantsAgentchecklistOptions {
  signal?: AbortSignal;
}
export declare function deleteAssistantsAgentchecklist(
  client: GenesysPKCEClient,
  agentChecklistId: string,
  options?: deleteAssistantsAgentchecklistOptions
): Promise<void>;

export interface getAssistantOptions {
  expand?: string;
  languageVariation?: string;
  fallbackToPrimaryAssistant?: boolean;
  signal?: AbortSignal;
}
export declare function getAssistant(
  client: GenesysPKCEClient,
  assistantId: string,
  options?: getAssistantOptions
): Promise<Assistant>;

export interface getAssistantQueueOptions {
  expand?: string;
  signal?: AbortSignal;
}
export declare function getAssistantQueue(
  client: GenesysPKCEClient,
  assistantId: string,
  queueId: string,
  options?: getAssistantQueueOptions
): Promise<AssistantQueue>;

export interface getAssistantQueueUsersJobOptions {
  signal?: AbortSignal;
}
export declare function getAssistantQueueUsersJob(
  client: GenesysPKCEClient,
  assistantId: string,
  queueId: string,
  jobId: string,
  options?: getAssistantQueueUsersJobOptions
): Promise<AssistantQueueUsersJobsResponse>;

export interface getAssistantQueuesOptions {
  before?: string;
  after?: string;
  pageSize?: string;
  expand?: string;
  signal?: AbortSignal;
}
export declare function getAssistantQueues(
  client: GenesysPKCEClient,
  assistantId: string,
  options?: getAssistantQueuesOptions
): Promise<AssistantQueueListing>;

export interface getAssistantsOptions {
  before?: string;
  after?: string;
  limit?: string;
  pageSize?: string;
  name?: string;
  expand?: string;
  signal?: AbortSignal;
}
export declare function getAssistants(
  client: GenesysPKCEClient,
  options?: getAssistantsOptions
): Promise<AssistantListing>;

export interface getAssistantsAgentchecklistOptions {
  signal?: AbortSignal;
}
export declare function getAssistantsAgentchecklist(
  client: GenesysPKCEClient,
  agentChecklistId: string,
  options?: getAssistantsAgentchecklistOptions
): Promise<AgentChecklist>;

export interface getAssistantsAgentchecklistsOptions {
  before?: string;
  after?: string;
  pageSize?: string;
  namePrefix?: string;
  language?: string;
  sortOrder?: string;
  sortBy?: string;
  agentChecklistIds?: string[];
  signal?: AbortSignal;
}
export declare function getAssistantsAgentchecklists(
  client: GenesysPKCEClient,
  options?: getAssistantsAgentchecklistsOptions
): Promise<AgentChecklistListing>;

export interface getAssistantsAgentchecklistsLanguagesOptions {
  signal?: AbortSignal;
}
export declare function getAssistantsAgentchecklistsLanguages(
  client: GenesysPKCEClient,
  options?: getAssistantsAgentchecklistsLanguagesOptions
): Promise<EntityListing>;

export interface getAssistantsQueuesOptions {
  before?: string;
  after?: string;
  pageSize?: string;
  queueIds?: string;
  expand?: string;
  signal?: AbortSignal;
}
export declare function getAssistantsQueues(
  client: GenesysPKCEClient,
  options?: getAssistantsQueuesOptions
): Promise<AssistantQueueListing>;

export interface patchAssistantOptions {
  signal?: AbortSignal;
}
export declare function patchAssistant(
  client: GenesysPKCEClient,
  assistantId: string,
  body: Assistant,
  options?: patchAssistantOptions
): Promise<Assistant>;

export interface patchAssistantQueuesOptions {
  signal?: AbortSignal;
}
export declare function patchAssistantQueues(
  client: GenesysPKCEClient,
  assistantId: string,
  body: AssistantQueue[],
  options?: patchAssistantQueuesOptions
): Promise<AssistantQueueListing>;

export interface postAssistantQueueUsersBulkAddOptions {
  signal?: AbortSignal;
}
export declare function postAssistantQueueUsersBulkAdd(
  client: GenesysPKCEClient,
  assistantId: string,
  queueId: string,
  body: AssistantQueueUsersBulkAddRequest,
  options?: postAssistantQueueUsersBulkAddOptions
): Promise<BulkResponse>;

export interface postAssistantQueueUsersBulkRemoveOptions {
  signal?: AbortSignal;
}
export declare function postAssistantQueueUsersBulkRemove(
  client: GenesysPKCEClient,
  assistantId: string,
  queueId: string,
  body: AssistantQueueUsersBulkRemoveRequest,
  options?: postAssistantQueueUsersBulkRemoveOptions
): Promise<BulkResponse>;

export interface postAssistantQueueUsersJobsOptions {
  signal?: AbortSignal;
}
export declare function postAssistantQueueUsersJobs(
  client: GenesysPKCEClient,
  assistantId: string,
  queueId: string,
  body: AssistantQueueUsersJobsRequest,
  options?: postAssistantQueueUsersJobsOptions
): Promise<AssistantQueueUsersJobsResponse>;

export interface postAssistantQueueUsersQueryOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function postAssistantQueueUsersQuery(
  client: GenesysPKCEClient,
  assistantId: string,
  queueId: string,
  body: AssistantQueueUsersQueryRequest,
  options?: postAssistantQueueUsersQueryOptions
): Promise<AssistantQueueUsersQueryResponse>;

export interface postAssistantsOptions {
  signal?: AbortSignal;
}
export declare function postAssistants(
  client: GenesysPKCEClient,
  body: Assistant,
  options?: postAssistantsOptions
): Promise<Assistant>;

export interface postAssistantsAgentchecklistsOptions {
  signal?: AbortSignal;
}
export declare function postAssistantsAgentchecklists(
  client: GenesysPKCEClient,
  body: AgentChecklist,
  options?: postAssistantsAgentchecklistsOptions
): Promise<AgentChecklist>;

export interface putAssistantQueueOptions {
  signal?: AbortSignal;
}
export declare function putAssistantQueue(
  client: GenesysPKCEClient,
  assistantId: string,
  queueId: string,
  body: AssistantQueue,
  options?: putAssistantQueueOptions
): Promise<AssistantQueue>;

export interface putAssistantsAgentchecklistOptions {
  signal?: AbortSignal;
}
export declare function putAssistantsAgentchecklist(
  client: GenesysPKCEClient,
  agentChecklistId: string,
  body: AgentChecklist,
  options?: putAssistantsAgentchecklistOptions
): Promise<AgentChecklist>;

