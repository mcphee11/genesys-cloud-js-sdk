import type { GenesysPKCEClient } from './client.min.js';

export interface AnswerGenerationConfig {
  enabled: boolean;
}

export interface AutoSearchConfig {
  type?: "ArticlesOnly" | "ArticlesWithAnswerHighlights" | "AnswerGeneration";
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

export interface FeatureSupport {
  details?: string;
  feature?: string;
  supportLevel?: "Supported" | "NotSupported";
}

export interface KnowledgeAnswerConfig {
  enabled: boolean;
}

export interface LanguageSupportInfoRecord {
  featureSupport?: FeatureSupport[];
  language?: string;
}

export interface LanguageSupportResponse {
  languages?: LanguageSupportInfoRecord[];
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

export interface WrapupCodePredictionConfig {
  enabled: boolean;
}

export interface getAssistantCopilotOptions {
  signal?: AbortSignal;
}
export declare function getAssistantCopilot(
  client: GenesysPKCEClient,
  assistantId: string,
  options?: getAssistantCopilotOptions
): Promise<Copilot>;

export interface getAssistantsCopilotFeaturesupportOptions {
  language?: string;
  signal?: AbortSignal;
}
export declare function getAssistantsCopilotFeaturesupport(
  client: GenesysPKCEClient,
  options?: getAssistantsCopilotFeaturesupportOptions
): Promise<LanguageSupportResponse>;

export interface putAssistantCopilotOptions {
  signal?: AbortSignal;
}
export declare function putAssistantCopilot(
  client: GenesysPKCEClient,
  assistantId: string,
  body: Copilot,
  options?: putAssistantCopilotOptions
): Promise<Copilot>;

