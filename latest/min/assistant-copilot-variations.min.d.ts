import type { GenesysPKCEClient } from './client.min.js';

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface AnswerGenerationConfig {
  /**
   * Answer generation is enabled.
   */
  enabled: boolean;
}

export interface AssistantCopilotVariation {
  /**
   * Agent copilot configuration.
   */
  copilot: Copilot;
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

export interface AssistantCopilotVariationListing {
  entities?: AssistantCopilotVariation[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface AutoSearchConfig {
  /**
   * Auto search configuration type.
   * Allowed values: ArticlesOnly, ArticlesWithAnswerHighlights, AnswerGeneration
   */
  type?: "ArticlesOnly" | "ArticlesWithAnswerHighlights" | "AnswerGeneration";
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

/** Options for {@link deleteAssistantVariation}. */
export interface deleteAssistantVariationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteAssistantVariation calls the DELETE /api/v2/assistants/{assistantId}/variations/{variationId} endpoint. Delete assistant copilot variation by id
 */
export declare function deleteAssistantVariation(
  client: GenesysPKCEClient,
  assistantId: string,
  variationId: string,
  options?: deleteAssistantVariationOptions
): Promise<void>;

/** Options for {@link getAssistantVariation}. */
export interface getAssistantVariationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAssistantVariation calls the GET /api/v2/assistants/{assistantId}/variations/{variationId} endpoint. Get assistant copilot variation by id
 */
export declare function getAssistantVariation(
  client: GenesysPKCEClient,
  assistantId: string,
  variationId: string,
  options?: getAssistantVariationOptions
): Promise<AssistantCopilotVariation>;

/** Options for {@link getAssistantVariations}. */
export interface getAssistantVariationsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAssistantVariations calls the GET /api/v2/assistants/{assistantId}/variations endpoint. Get variations of an assistant copilot
 */
export declare function getAssistantVariations(
  client: GenesysPKCEClient,
  assistantId: string,
  options?: getAssistantVariationsOptions
): Promise<AssistantCopilotVariationListing>;

/** Options for {@link postAssistantVariations}. */
export interface postAssistantVariationsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAssistantVariations calls the POST /api/v2/assistants/{assistantId}/variations endpoint. Create assistant copilot variation
 */
export declare function postAssistantVariations(
  client: GenesysPKCEClient,
  assistantId: string,
  body: AssistantCopilotVariation,
  options?: postAssistantVariationsOptions
): Promise<AssistantCopilotVariation>;

/** Options for {@link putAssistantVariation}. */
export interface putAssistantVariationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putAssistantVariation calls the PUT /api/v2/assistants/{assistantId}/variations/{variationId} endpoint. Update assistant copilot variation by id
 */
export declare function putAssistantVariation(
  client: GenesysPKCEClient,
  assistantId: string,
  variationId: string,
  body: AssistantCopilotVariation,
  options?: putAssistantVariationOptions
): Promise<AssistantCopilotVariation>;

