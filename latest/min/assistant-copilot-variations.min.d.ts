import type { GenesysPKCEClient } from './client.min.js';

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface AnswerGenerationConfig {
  enabled: boolean;
}

export interface AssistantCopilotVariation {
  copilot: Copilot;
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

export interface AssistantCopilotVariationListing {
  entities?: AssistantCopilotVariation[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface AutoSearchConfig {
  type?: "ArticlesOnly" | "ArticlesWithAnswerHighlights" | "AnswerGeneration";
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

export interface deleteAssistantVariationOptions {
  signal?: AbortSignal;
}
export declare function deleteAssistantVariation(
  client: GenesysPKCEClient,
  assistantId: string,
  variationId: string,
  options?: deleteAssistantVariationOptions
): Promise<void>;

export interface getAssistantVariationOptions {
  signal?: AbortSignal;
}
export declare function getAssistantVariation(
  client: GenesysPKCEClient,
  assistantId: string,
  variationId: string,
  options?: getAssistantVariationOptions
): Promise<AssistantCopilotVariation>;

export interface getAssistantVariationsOptions {
  signal?: AbortSignal;
}
export declare function getAssistantVariations(
  client: GenesysPKCEClient,
  assistantId: string,
  options?: getAssistantVariationsOptions
): Promise<AssistantCopilotVariationListing>;

export interface postAssistantVariationsOptions {
  signal?: AbortSignal;
}
export declare function postAssistantVariations(
  client: GenesysPKCEClient,
  assistantId: string,
  body: AssistantCopilotVariation,
  options?: postAssistantVariationsOptions
): Promise<AssistantCopilotVariation>;

export interface putAssistantVariationOptions {
  signal?: AbortSignal;
}
export declare function putAssistantVariation(
  client: GenesysPKCEClient,
  assistantId: string,
  variationId: string,
  body: AssistantCopilotVariation,
  options?: putAssistantVariationOptions
): Promise<AssistantCopilotVariation>;

