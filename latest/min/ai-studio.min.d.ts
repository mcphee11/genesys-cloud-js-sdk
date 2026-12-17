import type { GenesysPKCEClient } from './client.min.js';

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface AgenticVersionAddressableEntity {
  selfUri?: string;
  /**
   * The virtual agent version.
   * @readonly
   */
  version?: string;
}

export interface AgenticVirtualAgent {
  /**
   * The date and time the virtual agent was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The date and time the virtual agent was last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The URI of the image for the virtual agent.
   */
  imageUri?: string;
  /**
   * The latest production ready version of the virtual agent.
   * @readonly
   */
  latestProductionReadyVersion?: AgenticVersionAddressableEntity;
  /**
   * The latest saved version of the virtual agent.
   * @readonly
   */
  latestSavedVersion?: AgenticVersionAddressableEntity;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the virtual agent.
   * Allowed values: Draft, Published
   * @readonly
   */
  status?: "Draft" | "Published";
}

/**
 * Comfort statement settings for tool calls.
 */
export interface AgenticVirtualAgentComfortStatementSettings {
  /**
   * Whether comfort statements are enabled during eligible tool calls.
   */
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
  /**
   * Message the virtual agent should return when this event is handled.
   */
  message?: string;
  /**
   * Event type discriminator.
   * Allowed values: Guardrails, UserExit, Escalation
   */
  type: "Guardrails" | "UserExit" | "Escalation";
}

/**
 * Custom guardrail rule for a virtual agent.
 */
export interface AgenticVirtualAgentGuardrailInstruction {
  /**
   * Whether this custom guardrail rule is active.
   */
  enabled?: boolean;
  /**
   * Natural language rule describing user behavior to detect and block.
   */
  instruction: string;
}

/**
 * Guardrail rules for a virtual agent.
 */
export interface AgenticVirtualAgentGuardrails {
  /**
   * Custom guardrail rules used to detect and block matching user behavior.
   */
  custom?: AgenticVirtualAgentGuardrailInstruction[];
}

export interface AgenticVirtualAgentJob {
  /**
   * The list of errors in case of job failure.
   * @readonly
   */
  errors?: ErrorBody[];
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
   * The status of the job.
   * Allowed values: InProgress, Succeeded, Failed
   * @readonly
   */
  status?: "InProgress" | "Succeeded" | "Failed";
}

/**
 * Property definition for an object type.
 */
export interface AgenticVirtualAgentPropertyDefinition {
  /**
   * Additional context that helps the virtual agent understand what this property means.
   */
  description?: string;
  /**
   * Type of items in this array property. Applies when type is array.
   */
  items?: string;
  /**
   * Path used to extract this output data property from a tool output. Only valid for output data properties. The path starts with a tool output type name, may contain only string property names or integer array indexes, and must resolve to a primitive value.
   */
  mapping?: Record<string, unknown>[];
  /**
   * Property name.
   */
  name: string;
  /**
   * Whether this property must be supplied.
   */
  required?: boolean;
  /**
   * Property type name. The valid type depends on the containing type and related fields.
   */
  type: string;
}

export interface AgenticVirtualAgentTool {
  /**
   * Additional information about how this tool works to help the virtual agent decide when and how to use it.
   */
  description: string;
  /**
   * Additional instructions specific to using this tool.
   */
  inputInstructions?: string[];
  /**
   * Name of the tool. Use a clear, specific action name.
   */
  name: string;
  /**
   * Instructions that apply after successful tool execution based on tool output conditions.
   */
  outputInstructions?: AgenticVirtualAgentToolOutputInstruction[];
  /**
   * Resource selected for this tool.
   */
  target: DomainEntityRef;
  /**
   * Tool type discriminator.
   * Allowed values: KnowledgeSetting, KnowledgeBase, DataAction, ExternalA2AServer, MCP
   */
  type: "KnowledgeSetting" | "KnowledgeBase" | "DataAction" | "ExternalA2AServer" | "MCP";
}

export interface AgenticVirtualAgentToolOutputInstruction {
  /**
   * Instruction to follow when the condition is met.
   */
  then: string;
  /**
   * Output instruction type discriminator.
   * Allowed values: Python, Structured
   */
  type: "Python" | "Structured";
}

/**
 * Type definition used by a virtual agent. The applicable fields depend on the type value and related fields.
 */
export interface AgenticVirtualAgentTypeDefinition {
  /**
   * Default instruction for how the virtual agent should handle this error type when a tool references it without its own error instruction. Applies when type is DataActionHttpError, A2AError or McpError.
   */
  defaultInstruction?: string;
  /**
   * Additional context that helps the virtual agent understand what this type is used for.
   */
  description?: string;
  /**
   * Intended direction of use for this type.
   * Allowed values: Input, Output, AgentInput, AgentOutput
   */
  direction?: "Input" | "Output" | "AgentInput" | "AgentOutput";
  /**
   * Allowed enum values. Applies to enum types.
   */
  enum?: string[];
  /**
   * Type of items in this array type. Applies when type is array.
   */
  items?: string;
  /**
   * Type name.
   */
  name: string;
  /**
   * Properties of this object type. Applies when type is object.
   */
  properties?: AgenticVirtualAgentPropertyDefinition[];
  /**
   * HTTP 4xx or 5xx status codes this error type can handle. Applies when type is DataActionHttpError.
   */
  statusCodes?: number[];
  /**
   * Type value. The applicable fields depend on this value and related fields.
   * Allowed values: string, integer, number, boolean, null, object, array, DataActionHttpError, A2AError, McpError
   */
  type?: "string" | "integer" | "number" | "boolean" | "null" | "object" | "array" | "DataActionHttpError" | "A2AError" | "McpError";
  /**
   * Whether values of this string type are hidden from the virtual agent and represented as opaque identifiers. Only valid when type is string.
   */
  undisclosed?: boolean;
  /**
   * Whether values of this string type must be copied as a contiguous substring from recent user messages.
   */
  userUtteranceSubstring?: boolean;
}

export interface AgenticVirtualAgentVersion {
  /**
   * The date and time the virtual agent version was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The date and time the virtual agent version was last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The definition of the virtual agent.
   */
  definition?: AgenticVirtualAgentVersionDefinition;
  selfUri?: string;
  /**
   * The current status of the virtual agent version.
   * Allowed values: Draft, TestReady, ProductionReady
   */
  status?: "Draft" | "TestReady" | "ProductionReady";
  /**
   * The virtual agent version.
   * @readonly
   */
  version?: string;
  /**
   * The virtual agent this version belongs to.
   * @readonly
   */
  virtualAgent?: AddressableEntityRef;
}

/**
 * Definition of a virtual agent version.
 */
export interface AgenticVirtualAgentVersionDefinition {
  /**
   * Event settings for the virtual agent. Guardrails events configure generated guardrail behavior.
   */
  events?: AgenticVirtualAgentEventSettings[];
  /**
   * Custom guardrail rules used to detect and block matching user behavior.
   */
  guardrails?: AgenticVirtualAgentGuardrails;
  /**
   * List of instructions, rules, or guidelines the virtual agent must always follow.
   */
  instructions: string[];
  /**
   * The model powering the virtual agent version. Where a new model version is available, the Preview value can be used to opt into using it for your virtual agent. Note: Preview model versions will over time become the Stable version used.
   * Allowed values: Stable, Preview
   */
  model?: "Stable" | "Preview";
  /**
   * A brief description of the virtual agent's high-level capabilities. Specific policies go in the instructions field.
   */
  role: string;
  /**
   * Additional settings for the virtual agent version.
   */
  settings?: AgenticVirtualAgentVersionSettings;
  /**
   * Tools available to the virtual agent. Each tool is a single action the virtual agent can take, and the virtual agent can call multiple tools in a single turn before responding to the user.
   */
  tools?: AgenticVirtualAgentTool[];
  /**
   * Types the virtual agent can use for tool inputs, return types, and errors.
   */
  types?: AgenticVirtualAgentTypeDefinition[];
}

export interface AgenticVirtualAgentVersionJob {
  /**
   * The list of errors in case of job failure.
   * @readonly
   */
  errors?: ErrorBody[];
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
   * The status of the job.
   * Allowed values: InProgress, Succeeded, Failed
   * @readonly
   */
  status?: "InProgress" | "Succeeded" | "Failed";
  /**
   * The token count for the version definition at publish time, if available.
   * @readonly
   */
  tokenCount?: number;
  /**
   * The version of the virtual agent.
   * @readonly
   */
  virtualAgentVersion?: AgenticVirtualAgentVersion;
}

export interface AgenticVirtualAgentVersionPublish {
  /**
   * The status of the virtual agent version to update as part of this publish job.
   * Allowed values: TestReady, ProductionReady
   */
  status: "TestReady" | "ProductionReady";
}

export interface AgenticVirtualAgentVersionPublishJob {
  /**
   * The list of errors in case of job failure.
   * @readonly
   */
  errors?: ErrorBody[];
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
   * The status of the job.
   * Allowed values: InProgress, Succeeded, Failed
   * @readonly
   */
  status?: "InProgress" | "Succeeded" | "Failed";
}

export interface AgenticVirtualAgentVersionPublishJobRequest {
  /**
   * The attributes of the virtual agent version to update as part of this publish job.
   */
  virtualAgentVersion: AgenticVirtualAgentVersionPublish;
}

/**
 * Runtime behavior settings for a virtual agent.
 */
export interface AgenticVirtualAgentVersionSettings {
  /**
   * Comfort statement settings for tool calls.
   */
  comfortStatement?: AgenticVirtualAgentComfortStatementSettings;
}

export interface AuthoringKnowledgeSettings {
  /**
   * Description of the knowledge settings
   */
  description?: string;
  /**
   * Whether to inherit knowledge settings from externalIf disabled, query detection is always enabled on the guide.
   */
  inheritFromExternal?: boolean;
  /**
   * The ID of the knowledge settings to use
   */
  knowledgeId?: string;
  /**
   * The type of the knowledge settings (Standard or Enhanced)
   * Allowed values: Standard, Enhanced
   */
  knowledgeType?: "Standard" | "Enhanced";
}

export interface ConversationAttribute {
  /**
   * The name of the attribute within the schema that the variable value is bound to.
   */
  attributeName: string;
  /**
   * The Conversation Custom Attributes schema that the variable is bound to.
   */
  schema: ConversationAttributeSchema;
}

/**
 * A reference to a Conversation Custom Attributes schema.
 */
export interface ConversationAttributeSchema {
  /**
   * The ID of the Conversation Custom Attributes schema.
   */
  id: string;
  /**
   * The URI for the Conversation Custom Attributes schema.
   * @readonly
   */
  selfUri?: string;
}

export interface CreateAgenticVirtualAgent {
  /**
   * The URI of the image for the virtual agent.
   */
  imageUri?: string;
  /**
   * The name of the virtual agent.
   */
  name: string;
}

export interface CreateAgenticVirtualAgentVersion {
  /**
   * The definition of the virtual agent.
   */
  definition: AgenticVirtualAgentVersionDefinition;
}

export interface CreateGuide {
  /**
   * The name of the guide.
   */
  name: string;
  /**
   * Indicates how the guide content was generated.
   * Allowed values: Manual, Prompt, Document, Transcripts
   */
  source: "Manual" | "Prompt" | "Document" | "Transcripts";
}

export interface CreateGuideVersion {
  /**
   * The instruction given to this version of the guide, for how it should behave when interacting with a User.
   */
  instruction: string;
  /**
   * The knowledge settings associated with this version of the guide.
   */
  knowledgeSettings?: AuthoringKnowledgeSettings;
  /**
   * The resources associated with this version of the guide.
   */
  resources?: GuideVersionResources;
  /**
   * The variables associated with this version of the guide. Includes input variables (provided) and output variables (captured during execution).
   */
  variables?: Variable[];
}

/**
 * A Conversation Custom Attributes schema and its associated records made available to a guide session turn.
 */
export interface CustomConversationAttributeInput {
  /**
   * The division IDs associated with this schema.
   */
  divisionIds?: string[];
  /**
   * The record IDs associated with this schema.
   */
  recordIds?: string[];
  /**
   * The ID of the Conversation Custom Attributes schema.
   */
  schemaId: string;
}

/**
 * Conversation Custom Attribute updates applied to a single record during a guide session turn.
 */
export interface CustomConversationAttributeOutput {
  /**
   * The ID of the record that was updated.
   */
  recordId: string;
  /**
   * The Conversation Custom Attributes schema the updates were applied to.
   * @readonly
   */
  schema?: ConversationAttributeSchema;
  /**
   * The attribute updates made to this record during the turn.
   */
  updates?: CustomConversationAttributeUpdate[];
}

/**
 * A single Conversation Custom Attribute value update made during a guide session turn.
 */
export interface CustomConversationAttributeUpdate {
  /**
   * The date and time the attribute was modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified: string;
  /**
   * The name of the conversation attribute that was updated.
   */
  name: string;
  /**
   * The value of the conversation attribute after the update. The JSON type depends on the attribute's definition in its schema, for example string, number, or boolean.
   */
  value: Record<string, unknown>;
}

export interface DataAction {
  /**
   * The optional description of the data action.
   */
  description?: string;
  /**
   * The id of the data action.
   */
  id: string;
  /**
   * The label of the GC data action as referenced in the guide instruction.
   */
  label: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface Detail {
  entityId?: string;
  entityName?: string;
  errorCode?: string;
  fieldName?: string;
}

export interface DiscoveryRequest {
  /**
   * The end date for the discovery job in ISO 8601 format.
   */
  dateEnd: string;
  /**
   * The start date for the discovery job in ISO 8601 format.
   */
  dateStart: string;
  /**
   * The language code for the discovery job.
   */
  language: string;
  /**
   * The media types to include in the discovery job.
   */
  mediaTypes: string[];
  /**
   * The queue ID to include in the discovery job.
   */
  queueId: string;
}

export interface DiscoveryResponse {
  /**
   * The snapshot ID for the discovery job.
   */
  snapshotId?: string;
}

export interface DomainEntityRef {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface EmailSummaryCustomLabel {
  /**
   * Describe the information to label
   */
  description?: string;
  /**
   * Label name
   */
  label?: string;
}

export interface EmailSummarySetting {
  /**
   * Custom label definition.
   */
  customLabels?: EmailSummaryCustomLabel[];
  /**
   * The date and time the setting was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The date and time the setting was last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * Format of the generated summary.
   * Allowed values: TextBlock, BulletPoints, GroupedTextBlocks, GroupedBulletPoints
   */
  format?: "TextBlock" | "BulletPoints" | "GroupedTextBlocks" | "GroupedBulletPoints";
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The interaction type the setting can be used for
   * Allowed values: Live, Email
   * @readonly
   */
  interactionType?: "Live" | "Email";
  /**
   * Language of the generated summary, e.g. en-US, it-IT.
   */
  language: string;
  /**
   * Displaying PII in the generated summary.
   */
  maskPII?: SummarySettingPII;
  /**
   * Name of the summary setting.
   */
  name: string;
  /**
   * How to refer to interaction participants in the generated summary.
   */
  participantLabels?: EmailSummarySettingParticipantLabels;
  /**
   * Set which insights to include in the generated summary by default.
   */
  predefinedInsights?: string[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Level of detail of the generated summary.
   * Allowed values: Concise, Detailed
   */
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
  /**
   * Specify how to refer the external participant of the interaction.
   */
  external?: string;
  /**
   * Specify how to refer the internal participant of the interaction.
   */
  internal?: string;
}

export interface EmailSummarySettingWithTranscript {
  /**
   * Session identifier of the summary preview.
   */
  summaryPreviewSessionId: string;
  /**
   * Email summary setting to preview on the transcript.
   */
  summarySetting: EmailSummarySetting;
  /**
   * Example transcript to preview with the setting.
   */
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
  /**
   * The name of the RFC (Reason For Contact).
   */
  rfcName: string;
}

export interface GenerateEntryResponse {
  /**
   * The name of the RFC (Reason For Contact).
   */
  rfcName?: string;
  /**
   * The snapshot ID for the generation job.
   */
  snapshotId?: string;
}

/**
 * Request body for generating the content of a guide
 */
export interface GenerateGuideContentRequest {
  /**
   * The description that you wish to use to generate the guide content from.
   */
  description?: string;
  /**
   * The URL of the file you wish to use to generate the guide content from.
   */
  url?: string;
}

export interface GeneratedGuideContent {
  /**
   * The generated instruction content, which can be used when creating a guide version.
   * @readonly
   */
  instruction?: string;
  /**
   * The generated resources content, which can be used when creating a guide version.
   * @readonly
   */
  resources?: GuideVersionResources;
  /**
   * The generated variables content, which can be used when creating a guide version.
   * @readonly
   */
  variables?: Variable[];
}

export interface GetDiscoveryResponse {
  /**
   * Error code (only present when status is FAILED).
   */
  errorCode?: string;
  /**
   * List of RFC metadata items (only present when status is READY).
   */
  items?: RfcMetadata[];
  /**
   * The snapshot ID for the discovery job.
   */
  snapshotId?: string;
  /**
   * The current status of the discovery snapshot.
   * Allowed values: InProgress, Ready, Failed
   */
  snapshotStatus?: "InProgress" | "Ready" | "Failed";
}

export interface GetGenerationResponse {
  /**
   * Error code (only present when status is FAILED).
   */
  errorCode?: string;
  /**
   * The current status of the generation job.
   * Allowed values: InProgress, Ready, Failed
   */
  generationStatus?: "InProgress" | "Ready" | "Failed";
  /**
   * The generated guide draft (only present when status is READY).
   */
  guideDraft?: string;
  /**
   * The name of the RFC (Reason For Contact).
   */
  rfcName?: string;
  /**
   * The snapshot ID for the generation job.
   */
  snapshotId?: string;
}

export interface Guide {
  /**
   * The date and time the guide was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The date and time the guide was last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The latest production ready version of the guide.
   * @readonly
   */
  latestProductionReadyVersion?: GuideVersionRef;
  /**
   * The latest saved version of the guide.
   * @readonly
   */
  latestSavedVersion?: GuideVersionRef;
  /**
   * The name of the guide.
   * @readonly
   */
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Indicates how the guide content was generated.
   * Allowed values: Manual, Prompt, Document, Transcripts
   * @readonly
   */
  source?: "Manual" | "Prompt" | "Document" | "Transcripts";
  /**
   * The status of the guide.
   * Allowed values: Published, Draft
   * @readonly
   */
  status?: "Published" | "Draft";
}

export interface GuideContentGenerationJob {
  /**
   * The list of errors in case of job failure.
   * @readonly
   */
  errors?: ErrorBody[];
  guide?: AddressableEntityRef;
  guideContent?: GeneratedGuideContent;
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
   * The status of the job.
   * Allowed values: InProgress, Succeeded, Failed
   * @readonly
   */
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
  /**
   * The list of errors in case of job failure.
   * @readonly
   */
  errors?: ErrorBody[];
  guide?: AddressableEntityRef;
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
   * The status of the job.
   * Allowed values: InProgress, Succeeded, Failed
   * @readonly
   */
  status?: "InProgress" | "Succeeded" | "Failed";
}

export interface GuideSessionInputEvent {
  /**
   * The invocation ID of the input event.
   */
  invocationId?: string;
  /**
   * The invocation data of the input event.
   */
  invocations?: GuideSessionTurnInvocationData[];
  /**
   * The input mode for this event.
   * Allowed values: Text
   */
  mode: "Text";
  /**
   * The text content of the input event.
   */
  text?: string;
  /**
   * The type of input event.
   * Allowed values: UserInput, ReturnControl, NoOp
   */
  type: "UserInput" | "ReturnControl" | "NoOp";
}

/**
 * A message in the conversation history provided to a guide session turn.
 */
export interface GuideSessionMessage {
  /**
   * The content of the message.
   */
  content: string;
  /**
   * The role of the message author.
   * Allowed values: User, Assistant
   */
  role: "User" | "Assistant";
}

export interface GuideSessionTurnInvocationData {
  /**
   * The action name of the invocation data.
   */
  actionName: string;
  /**
   * The action group of the invocation data.
   */
  group: string;
  /**
   * The output of the invocation data.
   */
  output: string;
}

export interface GuideSessionTurnInvocationParameters {
  /**
   * The name of the parameter.
   */
  name?: string;
  /**
   * The type of the parameter.
   * Allowed values: String, Integer, Number, Boolean, Date, List
   */
  type?: "String" | "Integer" | "Number" | "Boolean" | "Date" | "List";
  /**
   * The value of the parameter.
   */
  value?: string;
}

export interface GuideSessionTurnInvocationResponse {
  /**
   * The action name of the invocation data.
   */
  actionName: string;
  /**
   * The action group of the invocation data.
   */
  group: string;
  /**
   * The action ID of the invocation data.
   */
  id?: string;
  /**
   * The parameters of the invocation response.
   */
  parameters?: GuideSessionTurnInvocationParameters[];
}

/**
 * Request for a guide session turn
 */
export interface GuideSessionTurnRequest {
  /**
   * The context for this turn, including conversation custom attributes and messages.
   */
  context?: GuideSessionTurnRequestContext;
  /**
   * The ID of the conversation this turn belongs to.
   */
  conversationId?: string;
  /**
   * The input event for this turn.
   */
  inputEvent: GuideSessionInputEvent;
  /**
   * The input variables for this turn.
   */
  inputVariables?: GuideSessionVariable[];
  /**
   * The knowledge settings for this turn.
   */
  knowledgeSettings?: KnowledgeSettings;
  /**
   * The language code for this turn.
   */
  languageCode: string;
  /**
   * The version for this turn.
   */
  version: string;
}

/**
 * Context provided to a guide session turn, including conversation custom attributes and prior conversation history.
 */
export interface GuideSessionTurnRequestContext {
  /**
   * The Conversation Custom Attributes schemas and records available for this turn.
   */
  customConversationAttributes?: CustomConversationAttributeInput[];
  /**
   * Whether a knowledge query was detected in the previous conversation turns.
   */
  knowledgeQueryDetected?: boolean;
  /**
   * The conversation history that occurred before this guide session.
   */
  messages?: GuideSessionMessage[];
}

/**
 * Response for a guide session turn
 */
export interface GuideSessionTurnResponse {
  /**
   * The context for this turn, including conversation custom attribute updates.
   */
  context?: GuideSessionTurnResponseContext;
  /**
   * Invocation ID for this turn.
   */
  invocationId?: string;
  /**
   * The invocations for this turn.
   */
  invocations?: GuideSessionTurnInvocationResponse[];
  /**
   * The output variables for this turn.
   */
  outputVariables?: GuideSessionVariable[];
  /**
   * The response content for this turn.
   */
  response?: GuideSessionTurnResponseData;
  /**
   * The result of the turn.
   * Allowed values: SUCCESSFUL_COLLECTION, CONFIRMATION_REQUIRED, ESCALATION_TRIGGERED, CLIENT_ACTION_REQUIRED, NO_MATCH
   */
  result?: "SUCCESSFUL_COLLECTION" | "CONFIRMATION_REQUIRED" | "ESCALATION_TRIGGERED" | "CLIENT_ACTION_REQUIRED" | "NO_MATCH";
  /**
   * The status of the turn.
   * Allowed values: IN_PROGRESS, COMPLETED, ERROR
   */
  status?: "IN_PROGRESS" | "COMPLETED" | "ERROR";
}

/**
 * Context returned from a guide session turn, including conversation custom attribute updates.
 */
export interface GuideSessionTurnResponseContext {
  /**
   * The Conversation Custom Attributes updates made during this turn.
   */
  customConversationAttributes?: CustomConversationAttributeOutput[];
}

export interface GuideSessionTurnResponseData {
  /**
   * The text response content.
   */
  text?: string;
}

export interface GuideSessionVariable {
  /**
   * The name of the variable.
   */
  name?: string;
  /**
   * The value of the variable.
   */
  value?: string;
}

export interface GuideVersion {
  /**
   * The date and time the guide version was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The date and time the guide version was last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The guide this version belongs to.
   * @readonly
   */
  guide?: AddressableEntityRef;
  /**
   * The instruction given to this version of the guide, for how it should behave when interacting with a User.
   * @readonly
   */
  instruction?: string;
  /**
   * The knowledge settings associated with this version of the guide.
   */
  knowledgeSettings?: AuthoringKnowledgeSettings;
  /**
   * The resources associated with this version of the guide.
   */
  resources?: GuideVersionResources;
  selfUri?: string;
  /**
   * The current state of the guide version.
   * Allowed values: Draft, TestReady, ProductionReady
   */
  state?: "Draft" | "TestReady" | "ProductionReady";
  /**
   * The variables associated with this version of the guide. Includes input variables (provided) and output variables (captured during execution).
   * @readonly
   */
  variables?: Variable[];
  /**
   * Guide version.
   * @readonly
   */
  version?: string;
}

export interface GuideVersionPublish {
  /**
   * The desired state of the guide version being published.
   * Allowed values: TestReady, ProductionReady
   */
  state?: "TestReady" | "ProductionReady";
}

export interface GuideVersionPublishJob {
  /**
   * The list of errors in case of job failure.
   * @readonly
   */
  errors?: ErrorBody[];
  guide?: AddressableEntityRef;
  guideVersion?: GuideVersion;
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
   * The status of the job.
   * Allowed values: InProgress, Succeeded, Failed
   * @readonly
   */
  status?: "InProgress" | "Succeeded" | "Failed";
}

/**
 * Request body for publishing a guide version
 */
export interface GuideVersionPublishJobRequest {
  /**
   * The attributes of the guide version to update as part of this publish job.
   */
  guideVersion: GuideVersionPublish;
}

export interface GuideVersionRef {
  /**
   * The selfUri of the version.
   * @readonly
   */
  selfUri?: string;
  /**
   * The version number.
   * @readonly
   */
  version?: string;
}

export interface GuideVersionResources {
  /**
   * The data actions associated with this version of the guide.
   */
  dataActions?: DataAction[];
}

export interface KnowledgeSettings {
  /**
   * Description of the knowledge settings
   */
  description?: string;
  /**
   * The ID of the knowledge settings to use
   */
  knowledgeId?: string;
  /**
   * The type of the knowledge settings (Standard or Enhanced)
   * Allowed values: Standard, Enhanced
   */
  knowledgeType?: "Standard" | "Enhanced";
}

export interface Limit {
  key?: string;
  /**
   * Allowed values: agent.assistant, agentic.intent.classifier, agentic.virtual.agents, ai.inference, analytics.agents, analytics.alerting, analytics.data.extraction, analytics, analytics.realtime, analytics.reporting.settings, anomaly.detection, architect, audiohook, audiohook.monitor, audit, auth.api, authorization, automation.testing, bots, bots.voice, business.rules, callback, case.management, cobrowse, content.management, conversation, copilot, dataactions, datatables, directory, dsar, email, employee.engagement, event.orchestration, external.contacts, external.events.data.ingestion, gamification, gcv, gdpr, groups, guides, historical.adherence, infrastructureascode, integrations, intent.miner, internal.messaging, journey, knowledge, language.understanding, learning, limit.registry, marketplace, mcp.analytics.aggregates, mcp, media.communications, messaging, micro.frontend, multi.org, notifications, onboarding, organization.notice, outbound, platform.api, predictive.routing, presence, quality, recording, response.management, routing, scim, screen.monitoring, sda, search, secondary.automation.testing, skills, social.media, speech.and.text.analytics, speech.integration, supportability, task.management, telephony.configuration, usage, users, users.rules, video, voice.transcription, web.deployments, web.messaging, webchat, webhooks, workforce.management.adherence, workforce.management.agent.availability, workforce.management.forecast, workforce.management, workforce.management.scheduling.preferences, workforce.management.self.schedule, workforce.management.shift.trading, system
   */
  namespace?: string;
  value?: number;
}

export interface ListValues {
}

export interface RfcMetadata {
  /**
   * The number of conversations.
   */
  conversationCount?: number;
  /**
   * The reason for contact name.
   */
  rfcName?: string;
}

export interface SummarySetting {
  /**
   * Custom entity definition.
   */
  customEntities?: SummarySettingCustomEntity[];
  /**
   * The date and time the setting was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The date and time the setting was last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * Format of the generated summary.
   * Allowed values: TextBlock, BulletPoints, GroupedTextBlocks, GroupedBulletPoints
   */
  format?: "TextBlock" | "BulletPoints" | "GroupedTextBlocks" | "GroupedBulletPoints";
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Integration ID for the external summarization service. Required when serviceType is External.
   */
  integrationId?: string;
  /**
   * The interaction type the setting can be used for
   * Allowed values: Live, Email
   * @readonly
   */
  interactionType?: "Live" | "Email";
  /**
   * Language of the generated summary, e.g. en-US, it-IT.
   */
  language: string;
  /**
   * Displaying PII in the generated summary.
   */
  maskPII?: SummarySettingPII;
  /**
   * Name of the summary setting.
   */
  name: string;
  /**
   * How to refer to interaction participants in the generated summary.
   */
  participantLabels?: SummarySettingParticipantLabels;
  /**
   * Set which insights to include in the generated summary by default.
   */
  predefinedInsights?: string[];
  /**
   * Custom prompt of summary setting.
   */
  prompt?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Service type for summarization. Can be 'Native' for Genesys native summarization engine or 'External' for external service. If specified as 'External', integrationId must be provided.
   * Allowed values: Native, External
   */
  serviceType?: "Native" | "External";
  /**
   * Type of the summary setting.
   * Allowed values: Basic, Prompt
   */
  settingType?: "Basic" | "Prompt";
  /**
   * Level of detail of the generated summary.
   * Allowed values: Concise, Detailed
   */
  summaryType?: "Concise" | "Detailed";
  /**
   * Timeout duration in seconds for the external summarization service request.
   */
  timeoutDuration?: number;
}

export interface SummarySettingCustomEntity {
  /**
   * Describe the information the entity captures.
   */
  description?: string;
  /**
   * Label how the entity should be called.
   */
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
  /**
   * Toggle PII visibility in summary.
   */
  all: boolean;
}

export interface SummarySettingParticipantLabels {
  /**
   * Specify how to refer the external participant of the interaction.
   */
  external?: string;
  /**
   * Specify how to refer the internal participant of the interaction.
   */
  internal?: string;
  /**
   * Specify how to refer the virtual agent of the interaction.
   */
  virtualAgent?: string;
}

export interface SummarySettingWithTranscript {
  /**
   * Session identifier of the summary preview.
   */
  summaryPreviewSessionId: string;
  /**
   * Summary setting to preview on the transcript.
   */
  summarySetting: SummarySetting;
  /**
   * Example transcript to preview with the setting.
   */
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
  /**
   * The date and time the setting was last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The interaction type the setting can be used for
   * Allowed values: Live, Email
   * @readonly
   */
  interactionType?: "Live" | "Email";
  /**
   * Name of the summary setting.
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface UpdateAgenticVirtualAgent {
  /**
   * The URI of the image for the virtual agent.
   */
  imageUri?: string;
  /**
   * The name of the virtual agent.
   */
  name: string;
}

export interface UpdateAgenticVirtualAgentVersion {
  /**
   * The definition of the virtual agent.
   */
  definition: AgenticVirtualAgentVersionDefinition;
}

/**
 * Request body for updating a guide
 */
export interface UpdateGuide {
  /**
   * The name of the guide.
   */
  name?: string;
}

/**
 * Request body for updating a guide version
 */
export interface UpdateGuideVersion {
  /**
   * The instruction given to this version of the guide, for how it should behave when interacting with a User.
   */
  instruction?: string;
  /**
   * The knowledge settings associated with this version of the guide.
   */
  knowledgeSettings?: AuthoringKnowledgeSettings;
  /**
   * The resources associated with this version of the guide.
   */
  resources?: GuideVersionResources;
  /**
   * The variables associated with this version of the guide. Includes input variables (provided) and output variables (captured during execution).
   */
  variables?: Variable[];
}

export interface UploadUrlRequest {
  /**
   * Content MD5 of the file to upload
   */
  contentMd5?: string;
  /**
   * The content type of the file to upload. Allows all MIME types
   */
  contentType?: string;
  /**
   * Name of the file to upload. It must not start with a dot and not end with a forward slash. Whitespace and the following characters are not allowed: \{^}%`]">[~<#|
   */
  fileName?: string;
  /**
   * Allowed values: AES256
   */
  serverSideEncryption?: "AES256";
  /**
   * The number of seconds the presigned URL is valid for (from 1 to 604800 seconds). If none provided, defaults to 600 seconds
   */
  signedUrlTimeoutSeconds?: number;
}

export interface UploadUrlResponse {
  /**
   * Required headers when uploading a file through PUT request to the URL
   * @readonly
   */
  headers?: Record<string, string>;
  /**
   * Key that identifies the file in the storage including the file name
   * @readonly
   */
  uploadKey?: string;
  /**
   * Presigned URL to PUT the file to
   * @readonly
   */
  url?: string;
}

export interface Variable {
  /**
   * The Conversation Custom Attributes (CCA) for this variable. When present, the variable value is bound to the specified conversation attributes.
   */
  customConversationAttributes?: ConversationAttribute[];
  /**
   * The description of the variable used by Guides runtime for input/output handling.
   */
  description?: string;
  /**
   * The values configuration for List variables. Only applicable when type is 'List'.
   */
  listValues?: ListValues;
  /**
   * The variables that the list result will be stored in. Only applicable when type is 'List'.
   */
  listVariables?: Variable[];
  /**
   * The name of the variable.
   */
  name: string;
  /**
   * The scope that determines the variable's usage context within Guides runtime.
   * Allowed values: Input, Output, InputAndOutput, GuideOnly
   */
  scope: "Input" | "Output" | "InputAndOutput" | "GuideOnly";
  /**
   * The data type of the variable.
   * Allowed values: String, Integer, Number, Boolean, Date, List
   */
  type: "String" | "Integer" | "Number" | "Boolean" | "Date" | "List";
  /**
   * The validation configuration for the variable. Optional - if not present, no validation is applied.
   */
  validation?: VariableValidation;
}

export interface VariableValidation {
}

/** Options for {@link deleteAgenticVirtualagentJobs}. */
export interface deleteAgenticVirtualagentJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteAgenticVirtualagentJobs calls the DELETE /api/v2/agentic/virtualagents/{virtualAgentId}/jobs endpoint. Start the deletion of a virtualAgent.
 */
export declare function deleteAgenticVirtualagentJobs(
  client: GenesysPKCEClient,
  virtualAgentId: string,
  options?: deleteAgenticVirtualagentJobsOptions
): Promise<AgenticVirtualAgentJob>;

/** Options for {@link deleteConversationsEmailsSummariesSetting}. */
export interface deleteConversationsEmailsSummariesSettingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteConversationsEmailsSummariesSetting calls the DELETE /api/v2/conversations/emails/summaries/settings/{summarySettingId} endpoint. Delete an email summary setting.
 */
export declare function deleteConversationsEmailsSummariesSetting(
  client: GenesysPKCEClient,
  summarySettingId: string,
  options?: deleteConversationsEmailsSummariesSettingOptions
): Promise<void>;

/** Options for {@link deleteConversationsSummariesSetting}. */
export interface deleteConversationsSummariesSettingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteConversationsSummariesSetting calls the DELETE /api/v2/conversations/summaries/settings/{summarySettingId} endpoint. Delete a summary setting.
 */
export declare function deleteConversationsSummariesSetting(
  client: GenesysPKCEClient,
  summarySettingId: string,
  options?: deleteConversationsSummariesSettingOptions
): Promise<void>;

/** Options for {@link deleteGuideJobs}. */
export interface deleteGuideJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteGuideJobs calls the DELETE /api/v2/guides/{guideId}/jobs endpoint. Start the deletion of a guide.
 */
export declare function deleteGuideJobs(
  client: GenesysPKCEClient,
  guideId: string,
  options?: deleteGuideJobsOptions
): Promise<GuideJob>;

/** Options for {@link getAgenticVirtualagent}. */
export interface getAgenticVirtualagentOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAgenticVirtualagent calls the GET /api/v2/agentic/virtualagents/{virtualAgentId} endpoint. Get virtual agent.
 */
export declare function getAgenticVirtualagent(
  client: GenesysPKCEClient,
  virtualAgentId: string,
  options?: getAgenticVirtualagentOptions
): Promise<AgenticVirtualAgent>;

/** Options for {@link getAgenticVirtualagentJob}. */
export interface getAgenticVirtualagentJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAgenticVirtualagentJob calls the GET /api/v2/agentic/virtualagents/{virtualAgentId}/jobs/{jobId} endpoint. Get a virtualAgent job.
 */
export declare function getAgenticVirtualagentJob(
  client: GenesysPKCEClient,
  virtualAgentId: string,
  jobId: string,
  options?: getAgenticVirtualagentJobOptions
): Promise<AgenticVirtualAgentJob>;

/** Options for {@link getAgenticVirtualagentVersion}. */
export interface getAgenticVirtualagentVersionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAgenticVirtualagentVersion calls the GET /api/v2/agentic/virtualagents/{virtualAgentId}/versions/{versionId} endpoint. Get a virtual agent version.
 */
export declare function getAgenticVirtualagentVersion(
  client: GenesysPKCEClient,
  virtualAgentId: string,
  versionId: string,
  options?: getAgenticVirtualagentVersionOptions
): Promise<AgenticVirtualAgentVersion>;

/** Options for {@link getAgenticVirtualagentVersionJob}. */
export interface getAgenticVirtualagentVersionJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAgenticVirtualagentVersionJob calls the GET /api/v2/agentic/virtualagents/{virtualAgentId}/versions/{versionId}/jobs/{jobId} endpoint. Get the status of the publishing job for this virtual agent version.
 */
export declare function getAgenticVirtualagentVersionJob(
  client: GenesysPKCEClient,
  virtualAgentId: string,
  versionId: string,
  jobId: string,
  options?: getAgenticVirtualagentVersionJobOptions
): Promise<AgenticVirtualAgentVersionJob>;

/** Options for {@link getAgenticVirtualagents}. */
export interface getAgenticVirtualagentsOptions {
  /**
   * Filter by matching name - case insensitive.
   */
  name?: string;
  /**
   * Filter by name contains - case insensitive.
   */
  nameContains?: string;
  /**
   * Filter by status.
   * Allowed values: Draft, Published
   */
  status?: "Draft" | "Published";
  /**
   * Sort by. Default value dateModified.
   * Allowed values: dateModified, name, status
   * Default: dateModified
   */
  sortBy?: "dateModified" | "name" | "status";
  /**
   * Sort Order. Default value desc.
   * Allowed values: asc, desc
   * Default: desc
   */
  sortOrder?: "asc" | "desc";
  /**
   * Page number.
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Page size. The maximum page size is 100.
   * Default: 25
   */
  pageSize?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAgenticVirtualagents calls the GET /api/v2/agentic/virtualagents endpoint. Get all virtual agents.
 */
export declare function getAgenticVirtualagents(
  client: GenesysPKCEClient,
  options?: getAgenticVirtualagentsOptions
): Promise<AgenticVirtualAgentEntityListing>;

/**
 * getAgenticVirtualagentsAllPages calls the GET /api/v2/agentic/virtualagents endpoint for every page and returns all entities. Get all virtual agents.
 */
export declare function getAgenticVirtualagentsAllPages(
  client: GenesysPKCEClient,
  options?: getAgenticVirtualagentsOptions
): Promise<AgenticVirtualAgent[]>;

/** Options for {@link getConversationsAllSummariesSettings}. */
export interface getConversationsAllSummariesSettingsOptions {
  /**
   * Page number.
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Page size. The maximum page size is 100.
   * Default: 25
   */
  pageSize?: number;
  /**
   * Filter by partially matching name - case insensitive.
   */
  name?: string;
  /**
   * Sort Order. Default value desc.
   * Allowed values: asc, desc
   * Default: desc
   */
  sortOrder?: "asc" | "desc";
  /**
   * Sort by. Default value dateModified.
   * Allowed values: dateModified, name, interactionType
   * Default: dateModified
   */
  sortBy?: "dateModified" | "name" | "interactionType";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsAllSummariesSettings calls the GET /api/v2/conversations/all/summaries/settings endpoint. Get all email and live summary settings.
 */
export declare function getConversationsAllSummariesSettings(
  client: GenesysPKCEClient,
  options?: getConversationsAllSummariesSettingsOptions
): Promise<SummarySettingsList>;

/**
 * getConversationsAllSummariesSettingsAllPages calls the GET /api/v2/conversations/all/summaries/settings endpoint for every page and returns all entities. Get all email and live summary settings.
 */
export declare function getConversationsAllSummariesSettingsAllPages(
  client: GenesysPKCEClient,
  options?: getConversationsAllSummariesSettingsOptions
): Promise<SummarySettingsListItem[]>;

/** Options for {@link getConversationsEmailsSummariesSetting}. */
export interface getConversationsEmailsSummariesSettingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsEmailsSummariesSetting calls the GET /api/v2/conversations/emails/summaries/settings/{summarySettingId} endpoint. Retrieve an email summary setting.
 */
export declare function getConversationsEmailsSummariesSetting(
  client: GenesysPKCEClient,
  summarySettingId: string,
  options?: getConversationsEmailsSummariesSettingOptions
): Promise<EmailSummarySetting>;

/** Options for {@link getConversationsEmailsSummariesSettings}. */
export interface getConversationsEmailsSummariesSettingsOptions {
  /**
   * Page number.
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Page size. The maximum page size is 100.
   * Default: 25
   */
  pageSize?: number;
  /**
   * Filter by partially matching name - case insensitive.
   */
  name?: string;
  /**
   * Sort Order. Default value desc.
   * Allowed values: asc, desc
   * Default: desc
   */
  sortOrder?: "asc" | "desc";
  /**
   * Filter by matching language - case insensitive.
   */
  language?: string;
  /**
   * Sort by. Default value dateModified.
   * Allowed values: dateModified, name
   * Default: dateModified
   */
  sortBy?: "dateModified" | "name";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsEmailsSummariesSettings calls the GET /api/v2/conversations/emails/summaries/settings endpoint. Get all email summary settings.
 */
export declare function getConversationsEmailsSummariesSettings(
  client: GenesysPKCEClient,
  options?: getConversationsEmailsSummariesSettingsOptions
): Promise<EmailSummarySettingEntityListing>;

/**
 * getConversationsEmailsSummariesSettingsAllPages calls the GET /api/v2/conversations/emails/summaries/settings endpoint for every page and returns all entities. Get all email summary settings.
 */
export declare function getConversationsEmailsSummariesSettingsAllPages(
  client: GenesysPKCEClient,
  options?: getConversationsEmailsSummariesSettingsOptions
): Promise<EmailSummarySetting[]>;

/** Options for {@link getConversationsSummariesSetting}. */
export interface getConversationsSummariesSettingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsSummariesSetting calls the GET /api/v2/conversations/summaries/settings/{summarySettingId} endpoint. Receive a summary setting.
 */
export declare function getConversationsSummariesSetting(
  client: GenesysPKCEClient,
  summarySettingId: string,
  options?: getConversationsSummariesSettingOptions
): Promise<SummarySetting>;

/** Options for {@link getConversationsSummariesSettings}. */
export interface getConversationsSummariesSettingsOptions {
  /**
   * Page number.
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Page size. The maximum page size is 100.
   * Default: 25
   */
  pageSize?: number;
  /**
   * Filter by partially matching name - case insensitive.
   */
  name?: string;
  /**
   * Sort Order. Default value desc.
   * Allowed values: asc, desc
   * Default: desc
   */
  sortOrder?: "asc" | "desc";
  /**
   * Filter by matching language - case insensitive.
   */
  language?: string;
  /**
   * Sort by. Default value dateModified.
   * Allowed values: dateModified, name
   * Default: dateModified
   */
  sortBy?: "dateModified" | "name";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsSummariesSettings calls the GET /api/v2/conversations/summaries/settings endpoint. Get all summary settings.
 */
export declare function getConversationsSummariesSettings(
  client: GenesysPKCEClient,
  options?: getConversationsSummariesSettingsOptions
): Promise<SummarySettingEntityListing>;

/**
 * getConversationsSummariesSettingsAllPages calls the GET /api/v2/conversations/summaries/settings endpoint for every page and returns all entities. Get all summary settings.
 */
export declare function getConversationsSummariesSettingsAllPages(
  client: GenesysPKCEClient,
  options?: getConversationsSummariesSettingsOptions
): Promise<SummarySetting[]>;

/** Options for {@link getGuide}. */
export interface getGuideOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGuide calls the GET /api/v2/guides/{guideId} endpoint. Get guide.
 */
export declare function getGuide(
  client: GenesysPKCEClient,
  guideId: string,
  options?: getGuideOptions
): Promise<Guide>;

/** Options for {@link getGuideJob}. */
export interface getGuideJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGuideJob calls the GET /api/v2/guides/{guideId}/jobs/{jobId} endpoint. Get the specified guide deletion job.
 */
export declare function getGuideJob(
  client: GenesysPKCEClient,
  guideId: string,
  jobId: string,
  options?: getGuideJobOptions
): Promise<GuideJob>;

/** Options for {@link getGuideVersion}. */
export interface getGuideVersionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGuideVersion calls the GET /api/v2/guides/{guideId}/versions/{versionId} endpoint. Get a guide version.
 */
export declare function getGuideVersion(
  client: GenesysPKCEClient,
  guideId: string,
  versionId: string,
  options?: getGuideVersionOptions
): Promise<GuideVersion>;

/** Options for {@link getGuideVersionJob}. */
export interface getGuideVersionJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGuideVersionJob calls the GET /api/v2/guides/{guideId}/versions/{versionId}/jobs/{jobId} endpoint. Get the status of the publishing job for this guide version.
 */
export declare function getGuideVersionJob(
  client: GenesysPKCEClient,
  guideId: string,
  versionId: string,
  jobId: string,
  options?: getGuideVersionJobOptions
): Promise<GuideVersionPublishJob>;

/** Options for {@link getGuides}. */
export interface getGuidesOptions {
  /**
   * Filter by matching name - case insensitive.
   */
  name?: string;
  /**
   * Filter by name contains - case insensitive.
   */
  nameContains?: string;
  /**
   * Filter by status.
   * Allowed values: Published, Draft
   */
  status?: "Published" | "Draft";
  /**
   * Sort by. Default value dateModified.
   * Allowed values: dateModified, name, status
   * Default: dateModified
   */
  sortBy?: "dateModified" | "name" | "status";
  /**
   * Sort Order. Default value desc.
   * Allowed values: asc, desc
   * Default: desc
   */
  sortOrder?: "asc" | "desc";
  /**
   * Page number.
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Page size. The maximum page size is 100.
   * Default: 25
   */
  pageSize?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGuides calls the GET /api/v2/guides endpoint. Get all guides.
 */
export declare function getGuides(
  client: GenesysPKCEClient,
  options?: getGuidesOptions
): Promise<GuideEntityListing>;

/**
 * getGuidesAllPages calls the GET /api/v2/guides endpoint for every page and returns all entities. Get all guides.
 */
export declare function getGuidesAllPages(
  client: GenesysPKCEClient,
  options?: getGuidesOptions
): Promise<Guide[]>;

/** Options for {@link getGuidesJob}. */
export interface getGuidesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGuidesJob calls the GET /api/v2/guides/jobs/{jobId} endpoint. Get the status of the guide content generation job.
 */
export declare function getGuidesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getGuidesJobOptions
): Promise<GuideContentGenerationJob>;

/** Options for {@link getGuidesTranscriptsDiscoverySnapshotId}. */
export interface getGuidesTranscriptsDiscoverySnapshotIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGuidesTranscriptsDiscoverySnapshotId calls the GET /api/v2/guides/transcripts/discovery/{snapshotId} endpoint. Get the status of a discovery snapshot.
 */
export declare function getGuidesTranscriptsDiscoverySnapshotId(
  client: GenesysPKCEClient,
  snapshotId: string,
  options?: getGuidesTranscriptsDiscoverySnapshotIdOptions
): Promise<GetDiscoveryResponse>;

/** Options for {@link getGuidesTranscriptsSnapshotGenerate}. */
export interface getGuidesTranscriptsSnapshotGenerateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGuidesTranscriptsSnapshotGenerate calls the GET /api/v2/guides/transcripts/snapshots/{snapshotId}/generate endpoint. Get the status of a guide generation job.
 */
export declare function getGuidesTranscriptsSnapshotGenerate(
  client: GenesysPKCEClient,
  snapshotId: string,
  rfcName: string,
  options?: getGuidesTranscriptsSnapshotGenerateOptions
): Promise<GetGenerationResponse>;

/** Options for {@link patchAgenticVirtualagent}. */
export interface patchAgenticVirtualagentOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchAgenticVirtualagent calls the PATCH /api/v2/agentic/virtualagents/{virtualAgentId} endpoint. Update a virtual agent.
 */
export declare function patchAgenticVirtualagent(
  client: GenesysPKCEClient,
  virtualAgentId: string,
  body: UpdateAgenticVirtualAgent,
  options?: patchAgenticVirtualagentOptions
): Promise<AgenticVirtualAgent>;

/** Options for {@link patchAgenticVirtualagentVersion}. */
export interface patchAgenticVirtualagentVersionOptions {
  /**
   * Validate the update without saving the version.
   * Default: false
   */
  validateOnly?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchAgenticVirtualagentVersion calls the PATCH /api/v2/agentic/virtualagents/{virtualAgentId}/versions/{versionId} endpoint. Update a virtual agent version.
 * 
 * When validateOnly is true, the update is validated without saving the version.
 */
export declare function patchAgenticVirtualagentVersion(
  client: GenesysPKCEClient,
  virtualAgentId: string,
  versionId: string,
  body: UpdateAgenticVirtualAgentVersion,
  options?: patchAgenticVirtualagentVersionOptions
): Promise<AgenticVirtualAgentVersion>;

/** Options for {@link patchGuide}. */
export interface patchGuideOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchGuide calls the PATCH /api/v2/guides/{guideId} endpoint. Update a guide.
 */
export declare function patchGuide(
  client: GenesysPKCEClient,
  guideId: string,
  body: UpdateGuide,
  options?: patchGuideOptions
): Promise<Guide>;

/** Options for {@link patchGuideVersion}. */
export interface patchGuideVersionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchGuideVersion calls the PATCH /api/v2/guides/{guideId}/versions/{versionId} endpoint. Update a guide version.
 */
export declare function patchGuideVersion(
  client: GenesysPKCEClient,
  guideId: string,
  versionId: string,
  body: UpdateGuideVersion,
  options?: patchGuideVersionOptions
): Promise<GuideVersion>;

/** Options for {@link postAgenticVirtualagentVersionJobs}. */
export interface postAgenticVirtualagentVersionJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAgenticVirtualagentVersionJobs calls the POST /api/v2/agentic/virtualagents/{virtualAgentId}/versions/{versionId}/jobs endpoint. Start the publishing of a virtual agent version.
 */
export declare function postAgenticVirtualagentVersionJobs(
  client: GenesysPKCEClient,
  virtualAgentId: string,
  versionId: string,
  body: AgenticVirtualAgentVersionPublishJobRequest,
  options?: postAgenticVirtualagentVersionJobsOptions
): Promise<AgenticVirtualAgentVersionPublishJob>;

/** Options for {@link postAgenticVirtualagentVersions}. */
export interface postAgenticVirtualagentVersionsOptions {
  /**
   * Validate the request without creating the version.
   * Default: false
   */
  validateOnly?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAgenticVirtualagentVersions calls the POST /api/v2/agentic/virtualagents/{virtualAgentId}/versions endpoint. Create a virtual agent version.
 * 
 * When validateOnly is true, the request is validated without creating a version.
 */
export declare function postAgenticVirtualagentVersions(
  client: GenesysPKCEClient,
  virtualAgentId: string,
  body: CreateAgenticVirtualAgentVersion,
  options?: postAgenticVirtualagentVersionsOptions
): Promise<AgenticVirtualAgentVersion>;

/** Options for {@link postAgenticVirtualagents}. */
export interface postAgenticVirtualagentsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAgenticVirtualagents calls the POST /api/v2/agentic/virtualagents endpoint. Create a virtual agent.
 */
export declare function postAgenticVirtualagents(
  client: GenesysPKCEClient,
  body: CreateAgenticVirtualAgent,
  options?: postAgenticVirtualagentsOptions
): Promise<AgenticVirtualAgent>;

/** Options for {@link postConversationsEmailsSummariesPreview}. */
export interface postConversationsEmailsSummariesPreviewOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsEmailsSummariesPreview calls the POST /api/v2/conversations/emails/summaries/preview endpoint. Trigger summary preview event generation.
 */
export declare function postConversationsEmailsSummariesPreview(
  client: GenesysPKCEClient,
  body: EmailSummarySettingWithTranscript,
  options?: postConversationsEmailsSummariesPreviewOptions
): Promise<void>;

/** Options for {@link postConversationsEmailsSummariesSettings}. */
export interface postConversationsEmailsSummariesSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsEmailsSummariesSettings calls the POST /api/v2/conversations/emails/summaries/settings endpoint. Create an email summary setting.
 */
export declare function postConversationsEmailsSummariesSettings(
  client: GenesysPKCEClient,
  body: EmailSummarySetting,
  options?: postConversationsEmailsSummariesSettingsOptions
): Promise<EmailSummarySetting>;

/** Options for {@link postConversationsSummariesPreview}. */
export interface postConversationsSummariesPreviewOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsSummariesPreview calls the POST /api/v2/conversations/summaries/preview endpoint. Trigger summary preview event generation.
 */
export declare function postConversationsSummariesPreview(
  client: GenesysPKCEClient,
  body: SummarySettingWithTranscript,
  options?: postConversationsSummariesPreviewOptions
): Promise<void>;

/** Options for {@link postConversationsSummariesSettings}. */
export interface postConversationsSummariesSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsSummariesSettings calls the POST /api/v2/conversations/summaries/settings endpoint. Create a summary setting.
 */
export declare function postConversationsSummariesSettings(
  client: GenesysPKCEClient,
  body: SummarySetting,
  options?: postConversationsSummariesSettingsOptions
): Promise<SummarySetting>;

/** Options for {@link postGuideSessionTurns}. */
export interface postGuideSessionTurnsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postGuideSessionTurns calls the POST /api/v2/guides/{guideId}/sessions/{guideSessionId}/turns endpoint. Add a turn to a guide session.
 * 
 * Creates a new turn in the specified guide session with the provided request data. If the session ID doesn't exist, a new session will be created automatically.
 */
export declare function postGuideSessionTurns(
  client: GenesysPKCEClient,
  guideId: string,
  guideSessionId: string,
  body: GuideSessionTurnRequest,
  options?: postGuideSessionTurnsOptions
): Promise<GuideSessionTurnResponse>;

/** Options for {@link postGuideVersionJobs}. */
export interface postGuideVersionJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postGuideVersionJobs calls the POST /api/v2/guides/{guideId}/versions/{versionId}/jobs endpoint. Start the publishing of a guide version.
 */
export declare function postGuideVersionJobs(
  client: GenesysPKCEClient,
  guideId: string,
  versionId: string,
  body: GuideVersionPublishJobRequest,
  options?: postGuideVersionJobsOptions
): Promise<GuideVersionPublishJob>;

/** Options for {@link postGuideVersions}. */
export interface postGuideVersionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postGuideVersions calls the POST /api/v2/guides/{guideId}/versions endpoint. Create a guide version.
 */
export declare function postGuideVersions(
  client: GenesysPKCEClient,
  guideId: string,
  body: CreateGuideVersion,
  options?: postGuideVersionsOptions
): Promise<GuideVersion>;

/** Options for {@link postGuides}. */
export interface postGuidesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postGuides calls the POST /api/v2/guides endpoint. Create a guide.
 */
export declare function postGuides(
  client: GenesysPKCEClient,
  body: CreateGuide,
  options?: postGuidesOptions
): Promise<Guide>;

/** Options for {@link postGuidesJobs}. */
export interface postGuidesJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postGuidesJobs calls the POST /api/v2/guides/jobs endpoint. Start a guide content generation job.
 */
export declare function postGuidesJobs(
  client: GenesysPKCEClient,
  body: GenerateGuideContentRequest,
  options?: postGuidesJobsOptions
): Promise<GuideContentGenerationJob>;

/** Options for {@link postGuidesTranscriptsDiscovery}. */
export interface postGuidesTranscriptsDiscoveryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postGuidesTranscriptsDiscovery calls the POST /api/v2/guides/transcripts/discovery endpoint. Create a discovery job.
 */
export declare function postGuidesTranscriptsDiscovery(
  client: GenesysPKCEClient,
  body: DiscoveryRequest,
  options?: postGuidesTranscriptsDiscoveryOptions
): Promise<DiscoveryResponse>;

/** Options for {@link postGuidesTranscriptsSnapshotGenerate}. */
export interface postGuidesTranscriptsSnapshotGenerateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postGuidesTranscriptsSnapshotGenerate calls the POST /api/v2/guides/transcripts/snapshots/{snapshotId}/generate endpoint. Create a guide generation job.
 */
export declare function postGuidesTranscriptsSnapshotGenerate(
  client: GenesysPKCEClient,
  snapshotId: string,
  body: GenerateEntryRequest,
  options?: postGuidesTranscriptsSnapshotGenerateOptions
): Promise<GenerateEntryResponse>;

/** Options for {@link postGuidesUploads}. */
export interface postGuidesUploadsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postGuidesUploads calls the POST /api/v2/guides/uploads endpoint. Generate presigned URL for uploading a file content to generate guide
 */
export declare function postGuidesUploads(
  client: GenesysPKCEClient,
  body: UploadUrlRequest,
  options?: postGuidesUploadsOptions
): Promise<UploadUrlResponse>;

/** Options for {@link putConversationsEmailsSummariesSetting}. */
export interface putConversationsEmailsSummariesSettingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putConversationsEmailsSummariesSetting calls the PUT /api/v2/conversations/emails/summaries/settings/{summarySettingId} endpoint. Update an email summary setting.
 */
export declare function putConversationsEmailsSummariesSetting(
  client: GenesysPKCEClient,
  summarySettingId: string,
  body: EmailSummarySetting,
  options?: putConversationsEmailsSummariesSettingOptions
): Promise<EmailSummarySetting>;

/** Options for {@link putConversationsSummariesSetting}. */
export interface putConversationsSummariesSettingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putConversationsSummariesSetting calls the PUT /api/v2/conversations/summaries/settings/{summarySettingId} endpoint. Update a summary setting.
 */
export declare function putConversationsSummariesSetting(
  client: GenesysPKCEClient,
  summarySettingId: string,
  body: SummarySetting,
  options?: putConversationsSummariesSettingOptions
): Promise<SummarySetting>;

