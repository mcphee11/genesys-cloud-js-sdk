import type { GenesysPKCEClient } from './client.min.js';

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface AgenticVersionAddressableEntity {
  selfUri?: string;
  version?: string;
}

export interface AgenticVirtualAgent {
  dateCreated?: string;
  dateModified?: string;
  id?: string;
  imageUri?: string;
  latestProductionReadyVersion?: AgenticVersionAddressableEntity;
  latestSavedVersion?: AgenticVersionAddressableEntity;
  name?: string;
  selfUri?: string;
  status?: "Draft" | "Published";
}

export interface AgenticVirtualAgentComfortStatementSettings {
  enabled?: boolean;
}

export interface AgenticVirtualAgentEntityListing {
  entities?: AgenticVirtualAgent[];
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  total?: number;
}

export interface AgenticVirtualAgentEventSettings {
  message?: string;
  type: "Guardrails" | "UserExit" | "Escalation";
}

export interface AgenticVirtualAgentGuardrailInstruction {
  enabled?: boolean;
  instruction: string;
}

export interface AgenticVirtualAgentGuardrails {
  custom?: AgenticVirtualAgentGuardrailInstruction[];
}

export interface AgenticVirtualAgentJob {
  errors?: ErrorBody[];
  id?: string;
  selfUri?: string;
  status?: "InProgress" | "Succeeded" | "Failed";
}

export interface AgenticVirtualAgentPropertyDefinition {
  description?: string;
  items?: string;
  mapping?: Record<string, unknown>[];
  name: string;
  required?: boolean;
  type: string;
}

export interface AgenticVirtualAgentTool {
  description: string;
  inputInstructions?: string[];
  name: string;
  outputInstructions?: AgenticVirtualAgentToolOutputInstruction[];
  target: DomainEntityRef;
  type: "KnowledgeSetting" | "KnowledgeBase" | "DataAction" | "ExternalA2AServer" | "MCP";
}

export interface AgenticVirtualAgentToolOutputInstruction {
  then: string;
  type: "Python" | "Structured";
}

export interface AgenticVirtualAgentTypeDefinition {
  defaultInstruction?: string;
  description?: string;
  direction?: "Input" | "Output" | "AgentInput" | "AgentOutput";
  enum?: string[];
  items?: string;
  name: string;
  properties?: AgenticVirtualAgentPropertyDefinition[];
  statusCodes?: number[];
  type?: "string" | "integer" | "number" | "boolean" | "null" | "object" | "array" | "DataActionHttpError" | "A2AError" | "McpError";
  undisclosed?: boolean;
  userUtteranceSubstring?: boolean;
}

export interface AgenticVirtualAgentVersion {
  dateCreated?: string;
  dateModified?: string;
  definition?: AgenticVirtualAgentVersionDefinition;
  selfUri?: string;
  status?: "Draft" | "TestReady" | "ProductionReady";
  version?: string;
  virtualAgent?: AddressableEntityRef;
}

export interface AgenticVirtualAgentVersionDefinition {
  events?: AgenticVirtualAgentEventSettings[];
  guardrails?: AgenticVirtualAgentGuardrails;
  instructions: string[];
  model?: "Stable" | "Preview";
  role: string;
  settings?: AgenticVirtualAgentVersionSettings;
  tools?: AgenticVirtualAgentTool[];
  types?: AgenticVirtualAgentTypeDefinition[];
}

export interface AgenticVirtualAgentVersionJob {
  errors?: ErrorBody[];
  id?: string;
  selfUri?: string;
  status?: "InProgress" | "Succeeded" | "Failed";
  tokenCount?: number;
  virtualAgentVersion?: AgenticVirtualAgentVersion;
}

export interface AgenticVirtualAgentVersionPublish {
  status: "TestReady" | "ProductionReady";
}

export interface AgenticVirtualAgentVersionPublishJob {
  errors?: ErrorBody[];
  id?: string;
  selfUri?: string;
  status?: "InProgress" | "Succeeded" | "Failed";
}

export interface AgenticVirtualAgentVersionPublishJobRequest {
  virtualAgentVersion: AgenticVirtualAgentVersionPublish;
}

export interface AgenticVirtualAgentVersionSettings {
  comfortStatement?: AgenticVirtualAgentComfortStatementSettings;
}

export interface AuthoringKnowledgeSettings {
  description?: string;
  inheritFromExternal?: boolean;
  knowledgeId?: string;
  knowledgeType?: "Standard" | "Enhanced";
}

export interface ConversationAttribute {
  attributeName: string;
  schema: ConversationAttributeSchema;
}

export interface ConversationAttributeSchema {
  id: string;
  selfUri?: string;
}

export interface CreateAgenticVirtualAgent {
  imageUri?: string;
  name: string;
}

export interface CreateAgenticVirtualAgentVersion {
  definition: AgenticVirtualAgentVersionDefinition;
}

export interface CreateGuide {
  name: string;
  source: "Manual" | "Prompt" | "Document" | "Transcripts";
}

export interface CreateGuideVersion {
  instruction: string;
  knowledgeSettings?: AuthoringKnowledgeSettings;
  resources?: GuideVersionResources;
  variables?: Variable[];
}

export interface CustomConversationAttributeInput {
  divisionIds?: string[];
  recordIds?: string[];
  schemaId: string;
}

export interface CustomConversationAttributeOutput {
  recordId: string;
  schema?: ConversationAttributeSchema;
  updates?: CustomConversationAttributeUpdate[];
}

export interface CustomConversationAttributeUpdate {
  dateModified: string;
  name: string;
  value: Record<string, unknown>;
}

export interface DataAction {
  description?: string;
  id: string;
  label: string;
  selfUri?: string;
}

export interface Detail {
  entityId?: string;
  entityName?: string;
  errorCode?: string;
  fieldName?: string;
}

export interface DiscoveryRequest {
  dateEnd: string;
  dateStart: string;
  language: string;
  mediaTypes: string[];
  queueId: string;
}

export interface DiscoveryResponse {
  snapshotId?: string;
}

export interface DomainEntityRef {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface EmailSummaryCustomLabel {
  description?: string;
  label?: string;
}

export interface EmailSummarySetting {
  customLabels?: EmailSummaryCustomLabel[];
  dateCreated?: string;
  dateModified?: string;
  format?: "TextBlock" | "BulletPoints" | "GroupedTextBlocks" | "GroupedBulletPoints";
  id?: string;
  interactionType?: "Live" | "Email";
  language: string;
  maskPII?: SummarySettingPII;
  name: string;
  participantLabels?: EmailSummarySettingParticipantLabels;
  predefinedInsights?: string[];
  selfUri?: string;
  summaryType?: "Concise" | "Detailed";
}

export interface EmailSummarySettingEntityListing {
  entities?: EmailSummarySetting[];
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

export interface EmailSummarySettingParticipantLabels {
  external?: string;
  internal?: string;
}

export interface EmailSummarySettingWithTranscript {
  summaryPreviewSessionId: string;
  summarySetting: EmailSummarySetting;
  transcript: string;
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

export interface GenerateEntryRequest {
  rfcName: string;
}

export interface GenerateEntryResponse {
  rfcName?: string;
  snapshotId?: string;
}

export interface GenerateGuideContentRequest {
  description?: string;
  url?: string;
}

export interface GeneratedGuideContent {
  instruction?: string;
  resources?: GuideVersionResources;
  variables?: Variable[];
}

export interface GetDiscoveryResponse {
  errorCode?: string;
  items?: RfcMetadata[];
  snapshotId?: string;
  snapshotStatus?: "InProgress" | "Ready" | "Failed";
}

export interface GetGenerationResponse {
  errorCode?: string;
  generationStatus?: "InProgress" | "Ready" | "Failed";
  guideDraft?: string;
  rfcName?: string;
  snapshotId?: string;
}

export interface Guide {
  dateCreated?: string;
  dateModified?: string;
  id?: string;
  latestProductionReadyVersion?: GuideVersionRef;
  latestSavedVersion?: GuideVersionRef;
  name?: string;
  selfUri?: string;
  source?: "Manual" | "Prompt" | "Document" | "Transcripts";
  status?: "Published" | "Draft";
}

export interface GuideContentGenerationJob {
  errors?: ErrorBody[];
  guide?: AddressableEntityRef;
  guideContent?: GeneratedGuideContent;
  id?: string;
  selfUri?: string;
  status?: "InProgress" | "Succeeded" | "Failed";
}

export interface GuideEntityListing {
  entities?: Guide[];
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

export interface GuideJob {
  errors?: ErrorBody[];
  guide?: AddressableEntityRef;
  id?: string;
  selfUri?: string;
  status?: "InProgress" | "Succeeded" | "Failed";
}

export interface GuideSessionInputEvent {
  invocationId?: string;
  invocations?: GuideSessionTurnInvocationData[];
  mode: "Text";
  text?: string;
  type: "UserInput" | "ReturnControl" | "NoOp";
}

export interface GuideSessionMessage {
  content: string;
  role: "User" | "Assistant";
}

export interface GuideSessionTurnInvocationData {
  actionName: string;
  group: string;
  output: string;
}

export interface GuideSessionTurnInvocationParameters {
  name?: string;
  type?: "String" | "Integer" | "Number" | "Boolean" | "Date" | "List";
  value?: string;
}

export interface GuideSessionTurnInvocationResponse {
  actionName: string;
  group: string;
  id?: string;
  parameters?: GuideSessionTurnInvocationParameters[];
}

export interface GuideSessionTurnRequest {
  context?: GuideSessionTurnRequestContext;
  conversationId?: string;
  inputEvent: GuideSessionInputEvent;
  inputVariables?: GuideSessionVariable[];
  knowledgeSettings?: KnowledgeSettings;
  languageCode: string;
  version: string;
}

export interface GuideSessionTurnRequestContext {
  customConversationAttributes?: CustomConversationAttributeInput[];
  knowledgeQueryDetected?: boolean;
  messages?: GuideSessionMessage[];
}

export interface GuideSessionTurnResponse {
  context?: GuideSessionTurnResponseContext;
  invocationId?: string;
  invocations?: GuideSessionTurnInvocationResponse[];
  outputVariables?: GuideSessionVariable[];
  response?: GuideSessionTurnResponseData;
  result?: "SUCCESSFUL_COLLECTION" | "CONFIRMATION_REQUIRED" | "ESCALATION_TRIGGERED" | "CLIENT_ACTION_REQUIRED" | "NO_MATCH";
  status?: "IN_PROGRESS" | "COMPLETED" | "ERROR";
}

export interface GuideSessionTurnResponseContext {
  customConversationAttributes?: CustomConversationAttributeOutput[];
}

export interface GuideSessionTurnResponseData {
  text?: string;
}

export interface GuideSessionVariable {
  name?: string;
  value?: string;
}

export interface GuideVersion {
  dateCreated?: string;
  dateModified?: string;
  guide?: AddressableEntityRef;
  instruction?: string;
  knowledgeSettings?: AuthoringKnowledgeSettings;
  resources?: GuideVersionResources;
  selfUri?: string;
  state?: "Draft" | "TestReady" | "ProductionReady";
  variables?: Variable[];
  version?: string;
}

export interface GuideVersionPublish {
  state?: "TestReady" | "ProductionReady";
}

export interface GuideVersionPublishJob {
  errors?: ErrorBody[];
  guide?: AddressableEntityRef;
  guideVersion?: GuideVersion;
  id?: string;
  selfUri?: string;
  status?: "InProgress" | "Succeeded" | "Failed";
}

export interface GuideVersionPublishJobRequest {
  guideVersion: GuideVersionPublish;
}

export interface GuideVersionRef {
  selfUri?: string;
  version?: string;
}

export interface GuideVersionResources {
  dataActions?: DataAction[];
}

export interface KnowledgeSettings {
  description?: string;
  knowledgeId?: string;
  knowledgeType?: "Standard" | "Enhanced";
}

export interface Limit {
  key?: string;
  namespace?: string;
  value?: number;
}

export interface ListValues {
}

export interface RfcMetadata {
  conversationCount?: number;
  rfcName?: string;
}

export interface SummarySetting {
  customEntities?: SummarySettingCustomEntity[];
  dateCreated?: string;
  dateModified?: string;
  format?: "TextBlock" | "BulletPoints" | "GroupedTextBlocks" | "GroupedBulletPoints";
  id?: string;
  integrationId?: string;
  interactionType?: "Live" | "Email";
  language: string;
  maskPII?: SummarySettingPII;
  name: string;
  participantLabels?: SummarySettingParticipantLabels;
  predefinedInsights?: string[];
  prompt?: string;
  selfUri?: string;
  serviceType?: "Native" | "External";
  settingType?: "Basic" | "Prompt";
  summaryType?: "Concise" | "Detailed";
  timeoutDuration?: number;
}

export interface SummarySettingCustomEntity {
  description?: string;
  label?: string;
}

export interface SummarySettingEntityListing {
  entities?: SummarySetting[];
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

export interface SummarySettingPII {
  all: boolean;
}

export interface SummarySettingParticipantLabels {
  external?: string;
  internal?: string;
  virtualAgent?: string;
}

export interface SummarySettingWithTranscript {
  summaryPreviewSessionId: string;
  summarySetting: SummarySetting;
  transcript: string;
}

export interface SummarySettingsList {
  entities?: SummarySettingsListItem[];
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

export interface SummarySettingsListItem {
  dateModified?: string;
  id?: string;
  interactionType?: "Live" | "Email";
  name: string;
  selfUri?: string;
}

export interface UpdateAgenticVirtualAgent {
  imageUri?: string;
  name: string;
}

export interface UpdateAgenticVirtualAgentVersion {
  definition: AgenticVirtualAgentVersionDefinition;
}

export interface UpdateGuide {
  name?: string;
}

export interface UpdateGuideVersion {
  instruction?: string;
  knowledgeSettings?: AuthoringKnowledgeSettings;
  resources?: GuideVersionResources;
  variables?: Variable[];
}

export interface UploadUrlRequest {
  contentMd5?: string;
  contentType?: string;
  fileName?: string;
  serverSideEncryption?: "AES256";
  signedUrlTimeoutSeconds?: number;
}

export interface UploadUrlResponse {
  headers?: Record<string, string>;
  uploadKey?: string;
  url?: string;
}

export interface Variable {
  customConversationAttributes?: ConversationAttribute[];
  description?: string;
  listValues?: ListValues;
  listVariables?: Variable[];
  name: string;
  scope: "Input" | "Output" | "InputAndOutput" | "GuideOnly";
  type: "String" | "Integer" | "Number" | "Boolean" | "Date" | "List";
  validation?: VariableValidation;
}

export interface VariableValidation {
}

export interface deleteAgenticVirtualagentJobsOptions {
  signal?: AbortSignal;
}
export declare function deleteAgenticVirtualagentJobs(
  client: GenesysPKCEClient,
  virtualAgentId: string,
  options?: deleteAgenticVirtualagentJobsOptions
): Promise<AgenticVirtualAgentJob>;

export interface deleteConversationsEmailsSummariesSettingOptions {
  signal?: AbortSignal;
}
export declare function deleteConversationsEmailsSummariesSetting(
  client: GenesysPKCEClient,
  summarySettingId: string,
  options?: deleteConversationsEmailsSummariesSettingOptions
): Promise<void>;

export interface deleteConversationsSummariesSettingOptions {
  signal?: AbortSignal;
}
export declare function deleteConversationsSummariesSetting(
  client: GenesysPKCEClient,
  summarySettingId: string,
  options?: deleteConversationsSummariesSettingOptions
): Promise<void>;

export interface deleteGuideJobsOptions {
  signal?: AbortSignal;
}
export declare function deleteGuideJobs(
  client: GenesysPKCEClient,
  guideId: string,
  options?: deleteGuideJobsOptions
): Promise<GuideJob>;

export interface getAgenticVirtualagentOptions {
  signal?: AbortSignal;
}
export declare function getAgenticVirtualagent(
  client: GenesysPKCEClient,
  virtualAgentId: string,
  options?: getAgenticVirtualagentOptions
): Promise<AgenticVirtualAgent>;

export interface getAgenticVirtualagentJobOptions {
  signal?: AbortSignal;
}
export declare function getAgenticVirtualagentJob(
  client: GenesysPKCEClient,
  virtualAgentId: string,
  jobId: string,
  options?: getAgenticVirtualagentJobOptions
): Promise<AgenticVirtualAgentJob>;

export interface getAgenticVirtualagentVersionOptions {
  signal?: AbortSignal;
}
export declare function getAgenticVirtualagentVersion(
  client: GenesysPKCEClient,
  virtualAgentId: string,
  versionId: string,
  options?: getAgenticVirtualagentVersionOptions
): Promise<AgenticVirtualAgentVersion>;

export interface getAgenticVirtualagentVersionJobOptions {
  signal?: AbortSignal;
}
export declare function getAgenticVirtualagentVersionJob(
  client: GenesysPKCEClient,
  virtualAgentId: string,
  versionId: string,
  jobId: string,
  options?: getAgenticVirtualagentVersionJobOptions
): Promise<AgenticVirtualAgentVersionJob>;

export interface getAgenticVirtualagentsOptions {
  name?: string;
  nameContains?: string;
  status?: string;
  sortBy?: string;
  sortOrder?: string;
  pageNumber?: number;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getAgenticVirtualagents(
  client: GenesysPKCEClient,
  options?: getAgenticVirtualagentsOptions
): Promise<AgenticVirtualAgentEntityListing>;

export declare function getAgenticVirtualagentsAllPages(
  client: GenesysPKCEClient,
  options?: getAgenticVirtualagentsOptions
): Promise<AgenticVirtualAgent[]>;

export interface getConversationsAllSummariesSettingsOptions {
  pageNumber?: number;
  pageSize?: number;
  name?: string;
  sortOrder?: string;
  sortBy?: string;
  signal?: AbortSignal;
}
export declare function getConversationsAllSummariesSettings(
  client: GenesysPKCEClient,
  options?: getConversationsAllSummariesSettingsOptions
): Promise<SummarySettingsList>;

export declare function getConversationsAllSummariesSettingsAllPages(
  client: GenesysPKCEClient,
  options?: getConversationsAllSummariesSettingsOptions
): Promise<SummarySettingsListItem[]>;

export interface getConversationsEmailsSummariesSettingOptions {
  signal?: AbortSignal;
}
export declare function getConversationsEmailsSummariesSetting(
  client: GenesysPKCEClient,
  summarySettingId: string,
  options?: getConversationsEmailsSummariesSettingOptions
): Promise<EmailSummarySetting>;

export interface getConversationsEmailsSummariesSettingsOptions {
  pageNumber?: number;
  pageSize?: number;
  name?: string;
  sortOrder?: string;
  language?: string;
  sortBy?: string;
  signal?: AbortSignal;
}
export declare function getConversationsEmailsSummariesSettings(
  client: GenesysPKCEClient,
  options?: getConversationsEmailsSummariesSettingsOptions
): Promise<EmailSummarySettingEntityListing>;

export declare function getConversationsEmailsSummariesSettingsAllPages(
  client: GenesysPKCEClient,
  options?: getConversationsEmailsSummariesSettingsOptions
): Promise<EmailSummarySetting[]>;

export interface getConversationsSummariesSettingOptions {
  signal?: AbortSignal;
}
export declare function getConversationsSummariesSetting(
  client: GenesysPKCEClient,
  summarySettingId: string,
  options?: getConversationsSummariesSettingOptions
): Promise<SummarySetting>;

export interface getConversationsSummariesSettingsOptions {
  pageNumber?: number;
  pageSize?: number;
  name?: string;
  sortOrder?: string;
  language?: string;
  sortBy?: string;
  signal?: AbortSignal;
}
export declare function getConversationsSummariesSettings(
  client: GenesysPKCEClient,
  options?: getConversationsSummariesSettingsOptions
): Promise<SummarySettingEntityListing>;

export declare function getConversationsSummariesSettingsAllPages(
  client: GenesysPKCEClient,
  options?: getConversationsSummariesSettingsOptions
): Promise<SummarySetting[]>;

export interface getGuideOptions {
  signal?: AbortSignal;
}
export declare function getGuide(
  client: GenesysPKCEClient,
  guideId: string,
  options?: getGuideOptions
): Promise<Guide>;

export interface getGuideJobOptions {
  signal?: AbortSignal;
}
export declare function getGuideJob(
  client: GenesysPKCEClient,
  guideId: string,
  jobId: string,
  options?: getGuideJobOptions
): Promise<GuideJob>;

export interface getGuideVersionOptions {
  signal?: AbortSignal;
}
export declare function getGuideVersion(
  client: GenesysPKCEClient,
  guideId: string,
  versionId: string,
  options?: getGuideVersionOptions
): Promise<GuideVersion>;

export interface getGuideVersionJobOptions {
  signal?: AbortSignal;
}
export declare function getGuideVersionJob(
  client: GenesysPKCEClient,
  guideId: string,
  versionId: string,
  jobId: string,
  options?: getGuideVersionJobOptions
): Promise<GuideVersionPublishJob>;

export interface getGuidesOptions {
  name?: string;
  nameContains?: string;
  status?: string;
  sortBy?: string;
  sortOrder?: string;
  pageNumber?: number;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getGuides(
  client: GenesysPKCEClient,
  options?: getGuidesOptions
): Promise<GuideEntityListing>;

export declare function getGuidesAllPages(
  client: GenesysPKCEClient,
  options?: getGuidesOptions
): Promise<Guide[]>;

export interface getGuidesJobOptions {
  signal?: AbortSignal;
}
export declare function getGuidesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getGuidesJobOptions
): Promise<GuideContentGenerationJob>;

export interface getGuidesTranscriptsDiscoverySnapshotIdOptions {
  signal?: AbortSignal;
}
export declare function getGuidesTranscriptsDiscoverySnapshotId(
  client: GenesysPKCEClient,
  snapshotId: string,
  options?: getGuidesTranscriptsDiscoverySnapshotIdOptions
): Promise<GetDiscoveryResponse>;

export interface getGuidesTranscriptsSnapshotGenerateOptions {
  signal?: AbortSignal;
}
export declare function getGuidesTranscriptsSnapshotGenerate(
  client: GenesysPKCEClient,
  snapshotId: string,
  rfcName: string,
  options?: getGuidesTranscriptsSnapshotGenerateOptions
): Promise<GetGenerationResponse>;

export interface patchAgenticVirtualagentOptions {
  signal?: AbortSignal;
}
export declare function patchAgenticVirtualagent(
  client: GenesysPKCEClient,
  virtualAgentId: string,
  body: UpdateAgenticVirtualAgent,
  options?: patchAgenticVirtualagentOptions
): Promise<AgenticVirtualAgent>;

export interface patchAgenticVirtualagentVersionOptions {
  validateOnly?: boolean;
  signal?: AbortSignal;
}
export declare function patchAgenticVirtualagentVersion(
  client: GenesysPKCEClient,
  virtualAgentId: string,
  versionId: string,
  body: UpdateAgenticVirtualAgentVersion,
  options?: patchAgenticVirtualagentVersionOptions
): Promise<AgenticVirtualAgentVersion>;

export interface patchGuideOptions {
  signal?: AbortSignal;
}
export declare function patchGuide(
  client: GenesysPKCEClient,
  guideId: string,
  body: UpdateGuide,
  options?: patchGuideOptions
): Promise<Guide>;

export interface patchGuideVersionOptions {
  signal?: AbortSignal;
}
export declare function patchGuideVersion(
  client: GenesysPKCEClient,
  guideId: string,
  versionId: string,
  body: UpdateGuideVersion,
  options?: patchGuideVersionOptions
): Promise<GuideVersion>;

export interface postAgenticVirtualagentVersionJobsOptions {
  signal?: AbortSignal;
}
export declare function postAgenticVirtualagentVersionJobs(
  client: GenesysPKCEClient,
  virtualAgentId: string,
  versionId: string,
  body: AgenticVirtualAgentVersionPublishJobRequest,
  options?: postAgenticVirtualagentVersionJobsOptions
): Promise<AgenticVirtualAgentVersionPublishJob>;

export interface postAgenticVirtualagentVersionsOptions {
  validateOnly?: boolean;
  signal?: AbortSignal;
}
export declare function postAgenticVirtualagentVersions(
  client: GenesysPKCEClient,
  virtualAgentId: string,
  body: CreateAgenticVirtualAgentVersion,
  options?: postAgenticVirtualagentVersionsOptions
): Promise<AgenticVirtualAgentVersion>;

export interface postAgenticVirtualagentsOptions {
  signal?: AbortSignal;
}
export declare function postAgenticVirtualagents(
  client: GenesysPKCEClient,
  body: CreateAgenticVirtualAgent,
  options?: postAgenticVirtualagentsOptions
): Promise<AgenticVirtualAgent>;

export interface postConversationsEmailsSummariesPreviewOptions {
  signal?: AbortSignal;
}
export declare function postConversationsEmailsSummariesPreview(
  client: GenesysPKCEClient,
  body: EmailSummarySettingWithTranscript,
  options?: postConversationsEmailsSummariesPreviewOptions
): Promise<void>;

export interface postConversationsEmailsSummariesSettingsOptions {
  signal?: AbortSignal;
}
export declare function postConversationsEmailsSummariesSettings(
  client: GenesysPKCEClient,
  body: EmailSummarySetting,
  options?: postConversationsEmailsSummariesSettingsOptions
): Promise<EmailSummarySetting>;

export interface postConversationsSummariesPreviewOptions {
  signal?: AbortSignal;
}
export declare function postConversationsSummariesPreview(
  client: GenesysPKCEClient,
  body: SummarySettingWithTranscript,
  options?: postConversationsSummariesPreviewOptions
): Promise<void>;

export interface postConversationsSummariesSettingsOptions {
  signal?: AbortSignal;
}
export declare function postConversationsSummariesSettings(
  client: GenesysPKCEClient,
  body: SummarySetting,
  options?: postConversationsSummariesSettingsOptions
): Promise<SummarySetting>;

export interface postGuideSessionTurnsOptions {
  signal?: AbortSignal;
}
export declare function postGuideSessionTurns(
  client: GenesysPKCEClient,
  guideId: string,
  guideSessionId: string,
  body: GuideSessionTurnRequest,
  options?: postGuideSessionTurnsOptions
): Promise<GuideSessionTurnResponse>;

export interface postGuideVersionJobsOptions {
  signal?: AbortSignal;
}
export declare function postGuideVersionJobs(
  client: GenesysPKCEClient,
  guideId: string,
  versionId: string,
  body: GuideVersionPublishJobRequest,
  options?: postGuideVersionJobsOptions
): Promise<GuideVersionPublishJob>;

export interface postGuideVersionsOptions {
  signal?: AbortSignal;
}
export declare function postGuideVersions(
  client: GenesysPKCEClient,
  guideId: string,
  body: CreateGuideVersion,
  options?: postGuideVersionsOptions
): Promise<GuideVersion>;

export interface postGuidesOptions {
  signal?: AbortSignal;
}
export declare function postGuides(
  client: GenesysPKCEClient,
  body: CreateGuide,
  options?: postGuidesOptions
): Promise<Guide>;

export interface postGuidesJobsOptions {
  signal?: AbortSignal;
}
export declare function postGuidesJobs(
  client: GenesysPKCEClient,
  body: GenerateGuideContentRequest,
  options?: postGuidesJobsOptions
): Promise<GuideContentGenerationJob>;

export interface postGuidesTranscriptsDiscoveryOptions {
  signal?: AbortSignal;
}
export declare function postGuidesTranscriptsDiscovery(
  client: GenesysPKCEClient,
  body: DiscoveryRequest,
  options?: postGuidesTranscriptsDiscoveryOptions
): Promise<DiscoveryResponse>;

export interface postGuidesTranscriptsSnapshotGenerateOptions {
  signal?: AbortSignal;
}
export declare function postGuidesTranscriptsSnapshotGenerate(
  client: GenesysPKCEClient,
  snapshotId: string,
  body: GenerateEntryRequest,
  options?: postGuidesTranscriptsSnapshotGenerateOptions
): Promise<GenerateEntryResponse>;

export interface postGuidesUploadsOptions {
  signal?: AbortSignal;
}
export declare function postGuidesUploads(
  client: GenesysPKCEClient,
  body: UploadUrlRequest,
  options?: postGuidesUploadsOptions
): Promise<UploadUrlResponse>;

export interface putConversationsEmailsSummariesSettingOptions {
  signal?: AbortSignal;
}
export declare function putConversationsEmailsSummariesSetting(
  client: GenesysPKCEClient,
  summarySettingId: string,
  body: EmailSummarySetting,
  options?: putConversationsEmailsSummariesSettingOptions
): Promise<EmailSummarySetting>;

export interface putConversationsSummariesSettingOptions {
  signal?: AbortSignal;
}
export declare function putConversationsSummariesSetting(
  client: GenesysPKCEClient,
  summarySettingId: string,
  body: SummarySetting,
  options?: putConversationsSummariesSettingOptions
): Promise<SummarySetting>;

