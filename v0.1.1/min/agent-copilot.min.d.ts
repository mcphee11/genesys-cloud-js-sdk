import type { GenesysPKCEClient } from './client.min.js';

export interface AnswerGenerationConfig {
  /**
   * Answer generation is enabled.
   */
  enabled: boolean;
}

export interface AutoSearchConfig {
  /**
   * Auto search configuration type.
   * Allowed values: ArticlesOnly, ArticlesWithAnswerHighlights, AnswerGeneration
   */
  type?: "ArticlesOnly" | "ArticlesWithAnswerHighlights" | "AnswerGeneration";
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

export interface FeatureSupport {
  /**
   * Additional information for the support of a feature.
   * @readonly
   */
  details?: string;
  /**
   * Feature name.
   * @readonly
   */
  feature?: string;
  /**
   * Level of support for a feature.
   * Allowed values: Supported, NotSupported
   * @readonly
   */
  supportLevel?: "Supported" | "NotSupported";
}

export interface KnowledgeAnswerConfig {
  /**
   * Knowledge answer is enabled.
   */
  enabled: boolean;
}

export interface LanguageSupportInfoRecord {
  /**
   * Information about the support of features.
   * @readonly
   */
  featureSupport?: FeatureSupport[];
  /**
   * Language of the copilot, e.g. 'en-US'.
   * @readonly
   */
  language?: string;
}

export interface LanguageSupportResponse {
  /**
   * List of feature support information by language.
   * @readonly
   */
  languages?: LanguageSupportInfoRecord[];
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

export interface WrapupCodePredictionConfig {
  /**
   * Copilot generated wrapup code prediction is enabled.
   */
  enabled: boolean;
}

/** Options for {@link getAssistantCopilot}. */
export interface getAssistantCopilotOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAssistantCopilot calls the GET /api/v2/assistants/{assistantId}/copilot endpoint. Get copilot configuration of an assistant.
 */
export declare function getAssistantCopilot(
  client: GenesysPKCEClient,
  assistantId: string,
  options?: getAssistantCopilotOptions
): Promise<Copilot>;

/** Options for {@link getAssistantsCopilotFeaturesupport}. */
export interface getAssistantsCopilotFeaturesupportOptions {
  /**
   * Which language are the features supported for
   */
  language?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAssistantsCopilotFeaturesupport calls the GET /api/v2/assistants/copilot/featuresupport endpoint. Get information about the support of features for all the languages or only for a certain language.
 */
export declare function getAssistantsCopilotFeaturesupport(
  client: GenesysPKCEClient,
  options?: getAssistantsCopilotFeaturesupportOptions
): Promise<LanguageSupportResponse>;

/** Options for {@link putAssistantCopilot}. */
export interface putAssistantCopilotOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putAssistantCopilot calls the PUT /api/v2/assistants/{assistantId}/copilot endpoint. Update agent copilot configuration
 */
export declare function putAssistantCopilot(
  client: GenesysPKCEClient,
  assistantId: string,
  body: Copilot,
  options?: putAssistantCopilotOptions
): Promise<Copilot>;

