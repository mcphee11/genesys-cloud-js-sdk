import type { GenesysPKCEClient } from './client.min.js';

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface BaseProgramEntity {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface BaseTopicEntitiy {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface CategoriesEntityListing {
  entities?: StaCategory[];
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

export interface CategoryRequest {
  criteria: Operand;
  description?: string;
  interactionType: "Voice" | "Digital" | "All";
  name: string;
}

export interface CommunicationTranslation {
  communicationId: string;
  transcripts: TranscriptTranslation[];
}

export interface CommunicationTranslationList {
  entities?: CommunicationTranslation[];
}

export interface ConversationCategoriesEntityListing {
  entities?: ConversationCategory[];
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

export interface ConversationCategory {
  criteria?: Operand;
  description?: string;
  id?: string;
  interactionType?: "Voice" | "Digital" | "All";
  name?: string;
}

export interface ConversationInsight {
  description?: string;
  outcome?: string;
  title?: string;
  type?: "Reason" | "Resolution" | "ActionItem";
}

export interface ConversationMetrics {
  conversation?: AddressableEntityRef;
  empathyScores?: EmpathyScore[];
  participantMetrics?: ParticipantMetrics;
  sentimentScore?: number;
  sentimentTrend?: number;
  sentimentTrendClass?: "NotCalculated" | "Declining" | "SlightlyDeclining" | "NoChange" | "SlightlyImproving" | "Improving";
}

export interface CreateReprocessJobRequest {
  dateEnd: string;
  dateStart: string;
  description?: string;
  dialects?: string[];
  mediaTypes: string[];
  name: string;
  programs: string[];
}

export interface DeleteProgramResponse {
  id?: string;
  selfUri?: string;
  topicLinksJob?: AddressableEntityRef;
}

export interface DictionaryFeedback {
  boostValue?: number;
  createdBy?: UserReference;
  dateCreated?: string;
  dateModified?: string;
  dialect: string;
  displayAs?: string;
  examplePhrases?: DictionaryFeedbackExamplePhrase[];
  id?: string;
  invalidReason?: string;
  modifiedBy?: UserReference;
  selfUri?: string;
  soundsLike?: string[];
  source?: "Manual";
  status?: "Active" | "Pending" | "Failed" | "Saved" | "Invalid";
  term: string;
  transcriptionEngine?: "Genesys" | "GenesysExtended";
}

export interface DictionaryFeedbackEntityListing {
  entities?: ListedDictionaryFeedback[];
  nextUri?: string;
  pageCount?: number;
  pageSize?: number;
  selfUri?: string;
  total?: number;
}

export interface DictionaryFeedbackExamplePhrase {
  phrase: string;
  source?: "Manual";
}

export interface EmpathyScore {
  score?: number;
  userId?: string;
}

export interface EngineIntegration {
  id?: string;
  selfUri?: string;
}

export interface EntityListing {
  entities?: Record<string, unknown>[];
}

export interface GenAIPhrasesJob {
  aiGeneratedPhrases?: string[];
  createdBy?: AddressableEntityRef;
  dateCreated?: string;
  dateModified?: string;
  id?: string;
  selfUri?: string;
  state?: "Running" | "Completed" | "Failed";
}

export interface GenAIPhrasesJobRequest {
  topic: GenAIPhrasesJobTopic;
}

export interface GenAIPhrasesJobTopic {
  description?: string;
  dialect: string;
  name: string;
  phrases?: string[];
}

export interface GenAIPhrasesJobs {
  action?: string;
  createdBy?: AddressableEntityRef;
  dateCreated?: string;
  dateModified?: string;
  entityType?: "TOPIC" | "PROGRAM" | "PROGRAM_TOPIC_LINK" | "TOPIC_PHRASE";
  id?: string;
  selfUri?: string;
  state?: "Running" | "Completed" | "Failed";
}

export interface GeneralProgramJob {
  createdBy?: AddressableEntityRef;
  dateCreated?: string;
  dateModified?: string;
  id?: string;
  selfUri?: string;
  state?: "Running" | "Completed" | "Failed";
}

export interface GeneralProgramJobRequest {
  dialect: string;
  mode?: "Skip" | "Merge" | "ReplaceMerge";
}

export interface GeneralTopic {
  name?: string;
}

export interface GeneralTopicsEntityListing {
  entities?: GeneralTopic[];
}

export interface InfixOperator {
  operatorPosition?: OperatorPosition;
  operatorType: "Or" | "And" | "Near";
}

export interface InsightsSettingsRequest {
  enabled: boolean;
}

export interface ListedDictionaryFeedback {
  boostValue?: number;
  createdBy?: UserReference;
  dateCreated?: string;
  dateModified?: string;
  dialect: string;
  displayAs?: string;
  id?: string;
  invalidReason?: string;
  modifiedBy?: UserReference;
  selfUri?: string;
  source?: "Manual";
  status?: "Active" | "Pending" | "Failed" | "Saved" | "Invalid";
  term: string;
  transcriptionEngine?: "Genesys" | "GenesysExtended";
}

export interface ListedProgram {
  dateModified?: string;
  description?: string;
  id?: string;
  modifiedBy?: AddressableEntityRef;
  name?: string;
  published?: boolean;
  selfUri?: string;
  tags?: string[];
  topicsCount?: number;
}

export interface ListedTopic {
  dateModified?: string;
  description?: string;
  dialect?: string;
  id?: string;
  matchingType?: "Lexical" | "Semantic";
  modifiedBy?: AddressableEntityRef;
  name?: string;
  participants?: "External" | "Internal" | "All";
  phrasesCount?: number;
  programsCount?: number;
  published?: boolean;
  selfUri?: string;
  strictness?: number;
  tags?: string[];
}

export interface Operand {
  digitalWordsPosition?: OperandPosition;
  infixOperator?: InfixOperator;
  inverted?: boolean;
  occurrence?: number;
  operands?: Operand[];
  term?: Term;
  topicId?: string;
  type: "Term" | "Topic" | "OperandGroup";
  voiceSecondsPosition?: OperandPosition;
}

export interface OperandPosition {
  endingPositionDirection?: "FromStart" | "FromEnd";
  endingPositionValue?: number;
  startingPositionDirection?: "FromStart" | "FromEnd";
  startingPositionValue?: number;
}

export interface OperatorPosition {
  digitalWordsPosition?: number;
  voiceSecondsPosition?: number;
}

export interface ParticipantMetrics {
  acdDurationPercentage?: number;
  agentDurationPercentage?: number;
  customerDurationPercentage?: number;
  ivrDurationPercentage?: number;
  otherDurationPercentage?: number;
  overtalkCount?: number;
  overtalkDurationPercentage?: number;
  silenceDurationPercentage?: number;
}

export interface Phrase {
  isAIGenerated?: boolean;
  sentiment?: "Unspecified" | "Positive" | "Neutral" | "Negative";
  strictness?: number;
  text: string;
}

export interface PhraseTranslation {
  participantPurpose: string;
  startTimeMs: number;
  translatedText: string;
}

export interface ProcessingSettingsRequest {
  agentEmpathyAnalysisEnabled?: boolean;
  sentimentAnalysisEnabled?: boolean;
}

export interface Program {
  dateModified?: string;
  datePublished?: string;
  description?: string;
  id?: string;
  modifiedBy?: AddressableEntityRef;
  name?: string;
  published?: boolean;
  publishedBy?: AddressableEntityRef;
  selfUri?: string;
  tags?: string[];
  topicLinksJob?: AddressableEntityRef;
  topics?: BaseTopicEntitiy[];
}

export interface ProgramInsightsSettings {
  enabled?: boolean;
  program?: BaseProgramEntity;
}

export interface ProgramInsightsSettingsEntityListing {
  entities?: ProgramInsightsSettings[];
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

export interface ProgramJob {
  createdBy?: AddressableEntityRef;
  dateCreated?: string;
  dateModified?: string;
  id?: string;
  programs?: BaseProgramEntity[];
  selfUri?: string;
  state?: "Running" | "Completed" | "Failed";
}

export interface ProgramJobRequest {
  programIds: string[];
}

export interface ProgramMappingsRequest {
  flowIds: string[];
  queueIds: string[];
}

export interface ProgramProcessingSettings {
  agentEmpathyAnalysisEnabled?: boolean;
  program?: BaseProgramEntity;
  sentimentAnalysisEnabled?: boolean;
}

export interface ProgramProcessingSettingsEntityListing {
  entities?: ProgramProcessingSettings[];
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

export interface ProgramProcessingSettingsPatchResponse {
  agentEmpathyAnalysisEnabled?: boolean;
  program?: BaseProgramEntity;
  sentimentAnalysisEnabled?: boolean;
}

export interface ProgramRequest {
  description?: string;
  name: string;
  tags?: string[];
  topicIds?: string[];
}

export interface ProgramTopicLinksJob {
  createdBy?: AddressableEntityRef;
  dateCreated?: string;
  dateModified?: string;
  id?: string;
  programId?: string;
  selfUri?: string;
  state?: "Running" | "Completed" | "Failed";
}

export interface ProgramTranscriptionEngine {
  dialects?: string[];
  engine?: "Genesys" | "GenesysExtended" | "TranscriptionConnector";
  engineIntegration?: EngineIntegration;
}

export interface ProgramTranscriptionEngines {
  dateModified?: string;
  id?: string;
  modifiedBy?: AddressableEntityRef;
  program?: BaseProgramEntity;
  selfUri?: string;
  transcriptionEngines?: ProgramTranscriptionEngine[];
}

export interface ProgramsEntityListing {
  entities?: ListedProgram[];
  nextUri?: string;
  pageCount?: number;
  pageSize?: number;
  selfUri?: string;
  total?: number;
}

export interface ReprocessInteractionsByJobIdResponse {
  url?: string;
}

export interface ReprocessJobEntityListingResponse {
  entities?: ReprocessJobResponse[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  queueTotal: number;
  selfUri?: string;
  total?: number;
}

export interface ReprocessJobResponse {
  createdBy: AddressableEntityRef;
  dateCreated: string;
  dateEnd: string;
  dateStart: string;
  description?: string;
  dialects?: string[];
  failedInteractionsCount: number;
  id?: string;
  jobStatus: "Queued" | "InProgress" | "Completed" | "Failed";
  mediaTypes: string[];
  name?: string;
  processedInteractionsCount: number;
  programs: string[];
  queueOrder?: number;
  selfUri?: string;
  totalInteractionsCount?: number;
}

export interface SegmentUrl {
  recording?: AddressableEntityRef;
  url?: string;
}

export interface SentimentData {
  insights?: SentimentInsights;
  mediaType?: "Unknown" | "Message" | "Call" | "Email" | "Chat";
  score?: number;
  sentiments?: SentimentItem[];
  trend?: number;
  trendClass?: "NotCalculated" | "Declining" | "SlightlyDeclining" | "NoChange" | "SlightlyImproving" | "Improving";
}

export interface SentimentFeedback {
  createdBy?: AddressableEntityRef;
  dateCreated?: string;
  dialect: string;
  feedbackValue: "Neutral" | "Positive" | "Negative";
  id?: string;
  phrase: string;
}

export interface SentimentFeedbackEntityListing {
  entities?: SentimentFeedback[];
}

export interface SentimentInsightEntry {
  description: string;
  title: string;
}

export interface SentimentInsights {
  negativeSentimentReasons?: SentimentInsightEntry[];
  positiveSentimentReasons?: SentimentInsightEntry[];
}

export interface SentimentItem {
  duration?: SentimentItemDuration;
  offset?: SentimentItemOffset;
  phrase?: string;
  score?: number;
  startTimeMs?: number;
  transcriptId?: string;
  type?: "Body" | "Subject";
}

export interface SentimentItemDuration {
  characterCount?: number;
  milliseconds?: number;
  wordCount?: number;
}

export interface SentimentItemOffset {
  characterCount?: number;
  wordCount?: number;
}

export interface SpeechTextAnalyticsConversationSummary {
  agentId?: string;
  communicationId?: string;
  dateCreated?: string;
  generated?: boolean;
  insights?: ConversationInsight[];
  labels?: SpeechTextAnalyticsSummaryLabel[];
  language?: string;
  mediaType?: "Unknown" | "Message" | "Call" | "Email";
  sourceId?: string;
  summary?: string;
  summaryId?: string;
  summaryType?: "Conversation" | "Agent" | "VirtualAgent";
}

export interface SpeechTextAnalyticsConversationSummaryListing {
  entities?: SpeechTextAnalyticsConversationSummary[];
}

export interface SpeechTextAnalyticsSettingsRequest {
  agentEmpathyEnabled?: boolean;
  defaultProgramId?: string;
  expectedDialects?: string[];
  textAnalyticsEnabled?: boolean;
}

export interface SpeechTextAnalyticsSettingsResponse {
  agentEmpathyEnabled?: boolean;
  defaultProgram?: AddressableEntityRef;
  expectedDialects?: string[];
  textAnalyticsEnabled?: boolean;
}

export interface SpeechTextAnalyticsSummaryLabel {
  description?: string;
  name?: string;
  type?: "Unknown" | "CustomerSetting";
}

export interface StaCategory {
  createdBy?: AddressableEntityRef;
  criteria: Operand;
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  id?: string;
  interactionType: "Voice" | "Digital" | "All";
  modifiedBy?: AddressableEntityRef;
  name?: string;
  selfUri?: string;
}

export interface SupportedDialectsEntityListing {
  entities?: SupportedDialectsTranscriptionEngine[];
}

export interface SupportedDialectsTranscriptionEngine {
  dialects?: string[];
  engine?: "Genesys" | "GenesysExtended" | "TranscriptionConnector";
  engineIntegration?: EngineIntegration;
}

export interface Term {
  participantType: "Internal" | "External" | "Both";
  word: string;
}

export interface TestTopicPhraseJob {
  createdBy?: AddressableEntityRef;
  dateCreated?: string;
  dateModified?: string;
  id?: string;
  matchedTranscriptsCount?: number;
  processedTranscriptsCount?: number;
  selfUri?: string;
  state?: "Running" | "Completed" | "Failed";
}

export interface TestTopicPhraseJobRequest {
  topic: TestTopicPhraseTopic;
  transcriptsFilters?: TranscriptsFilters;
}

export interface TestTopicPhraseJobs {
  action?: string;
  createdBy?: AddressableEntityRef;
  dateCreated?: string;
  dateModified?: string;
  entityType?: "TOPIC" | "PROGRAM" | "PROGRAM_TOPIC_LINK" | "TOPIC_PHRASE";
  id?: string;
  matchedTranscriptsCount?: number;
  processedTranscriptsCount?: number;
  selfUri?: string;
  state?: "Running" | "Completed" | "Failed";
}

export interface TestTopicPhrasePhrase {
  strictness?: number;
  text: string;
}

export interface TestTopicPhraseTopic {
  dialect: string;
  matchingType?: "Lexical" | "Semantic";
  participants?: "External" | "Internal" | "All";
  phrase: TestTopicPhrasePhrase;
  strictness?: number;
}

export interface Topic {
  dateModified?: string;
  datePublished?: string;
  description?: string;
  dialect?: string;
  id?: string;
  matchingType?: "Lexical" | "Semantic";
  modifiedBy?: AddressableEntityRef;
  name?: string;
  participants?: "External" | "Internal" | "All";
  phrases?: Phrase[];
  programs?: BaseProgramEntity[];
  published?: boolean;
  publishedBy?: AddressableEntityRef;
  selfUri?: string;
  strictness?: number;
  tags?: string[];
}

export interface TopicJob {
  createdBy?: AddressableEntityRef;
  dateCreated?: string;
  dateModified?: string;
  id?: string;
  selfUri?: string;
  state?: "Running" | "Completed" | "Failed";
  topics?: BaseTopicEntitiy[];
}

export interface TopicJobRequest {
  topicIds: string[];
}

export interface TopicRequest {
  description?: string;
  dialect: string;
  matchingType?: "Lexical" | "Semantic";
  name: string;
  participants?: "External" | "Internal" | "All";
  phrases?: Phrase[];
  programIds?: string[];
  strictness?: number;
  tags?: string[];
}

export interface TopicsDefinitionsProgramMappings {
  dateModified?: string;
  flows?: AddressableEntityRef[];
  modifiedBy?: AddressableEntityRef;
  program?: BaseProgramEntity;
  queues?: AddressableEntityRef[];
}

export interface TopicsDefinitionsProgramsMappingsEntityListing {
  entities?: TopicsDefinitionsProgramMappings[];
  nextUri?: string;
  pageCount?: number;
  pageSize?: number;
  selfUri?: string;
  total?: number;
}

export interface TopicsEntityListing {
  entities?: ListedTopic[];
  nextUri?: string;
  pageCount?: number;
  pageSize?: number;
  selfUri?: string;
  total?: number;
}

export interface TranscriptOutlineResponse {
  segments: TranscriptOutlineSegment[];
}

export interface TranscriptOutlineSegment {
  description: string;
  firstPhraseStartTimeMs: number;
  header: string;
  lastPhraseStartTimeMs: number;
}

export interface TranscriptTranslation {
  id: string;
  phrases?: PhraseTranslation[];
  translateError?: string;
}

export interface TranscriptUrl {
  url?: string;
}

export interface TranscriptUrls {
  communicationId?: string;
  conversation?: AddressableEntityRef;
  urls?: SegmentUrl[];
}

export interface TranscriptionEnginesRequest {
  transcriptionEngines: ProgramTranscriptionEngine[];
}

export interface TranscriptsFilters {
  endTimeMs?: number;
  flows?: string[];
  mediaType?: "call" | "message" | "email" | "chat" | "callback" | "all";
  programs?: string[];
  queues?: string[];
  startTimeMs?: number;
}

export interface TranslateSupportedLanguage {
  languageCode: string;
  languageName: string;
}

export interface TranslateSupportedLanguageList {
  entities?: TranslateSupportedLanguage[];
}

export interface UnifiedGeneralTopic {
  name?: string;
  status?: "Deprecated" | "Outdated" | "Modified" | "UpToDate" | "ToBeCreated" | "CreatedByUser";
}

export interface UnifiedGeneralTopicEntityListing {
  entities?: UnifiedGeneralTopic[];
}

export interface UnpublishedProgramsEntityListing {
  entities?: Program[];
  nextUri?: string;
  pageCount?: number;
  pageSize?: number;
  selfUri?: string;
  total?: number;
}

export interface UserReference {
  id?: string;
  selfUri?: string;
}

export interface deleteSpeechandtextanalyticsCategoryOptions {
  signal?: AbortSignal;
}
export declare function deleteSpeechandtextanalyticsCategory(
  client: GenesysPKCEClient,
  categoryId: string,
  options?: deleteSpeechandtextanalyticsCategoryOptions
): Promise<void>;

export interface deleteSpeechandtextanalyticsDictionaryfeedbackDictionaryFeedbackIdOptions {
  signal?: AbortSignal;
}
export declare function deleteSpeechandtextanalyticsDictionaryfeedbackDictionaryFeedbackId(
  client: GenesysPKCEClient,
  dictionaryFeedbackId: string,
  options?: deleteSpeechandtextanalyticsDictionaryfeedbackDictionaryFeedbackIdOptions
): Promise<void>;

export interface deleteSpeechandtextanalyticsProgramOptions {
  forceDelete?: boolean;
  signal?: AbortSignal;
}
export declare function deleteSpeechandtextanalyticsProgram(
  client: GenesysPKCEClient,
  programId: string,
  options?: deleteSpeechandtextanalyticsProgramOptions
): Promise<DeleteProgramResponse>;

export interface deleteSpeechandtextanalyticsReprocessingJobOptions {
  signal?: AbortSignal;
}
export declare function deleteSpeechandtextanalyticsReprocessingJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteSpeechandtextanalyticsReprocessingJobOptions
): Promise<void>;

export interface deleteSpeechandtextanalyticsSentimentfeedbackOptions {
  signal?: AbortSignal;
}
export declare function deleteSpeechandtextanalyticsSentimentfeedback(
  client: GenesysPKCEClient,
  options?: deleteSpeechandtextanalyticsSentimentfeedbackOptions
): Promise<void>;

export interface deleteSpeechandtextanalyticsSentimentfeedbackSentimentFeedbackIdOptions {
  signal?: AbortSignal;
}
export declare function deleteSpeechandtextanalyticsSentimentfeedbackSentimentFeedbackId(
  client: GenesysPKCEClient,
  sentimentFeedbackId: string,
  options?: deleteSpeechandtextanalyticsSentimentfeedbackSentimentFeedbackIdOptions
): Promise<void>;

export interface deleteSpeechandtextanalyticsTopicOptions {
  signal?: AbortSignal;
}
export declare function deleteSpeechandtextanalyticsTopic(
  client: GenesysPKCEClient,
  topicId: string,
  options?: deleteSpeechandtextanalyticsTopicOptions
): Promise<void>;

export interface getSpeechandtextanalyticsCategoriesOptions {
  pageSize?: number;
  pageNumber?: number;
  name?: string;
  sortOrder?: string;
  sortBy?: string;
  ids?: string[];
  signal?: AbortSignal;
}
export declare function getSpeechandtextanalyticsCategories(
  client: GenesysPKCEClient,
  options?: getSpeechandtextanalyticsCategoriesOptions
): Promise<CategoriesEntityListing>;

export declare function getSpeechandtextanalyticsCategoriesAllPages(
  client: GenesysPKCEClient,
  options?: getSpeechandtextanalyticsCategoriesOptions
): Promise<StaCategory[]>;

export interface getSpeechandtextanalyticsCategoryOptions {
  signal?: AbortSignal;
}
export declare function getSpeechandtextanalyticsCategory(
  client: GenesysPKCEClient,
  categoryId: string,
  options?: getSpeechandtextanalyticsCategoryOptions
): Promise<StaCategory>;

export interface getSpeechandtextanalyticsConversationOptions {
  signal?: AbortSignal;
}
export declare function getSpeechandtextanalyticsConversation(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getSpeechandtextanalyticsConversationOptions
): Promise<ConversationMetrics>;

export interface getSpeechandtextanalyticsConversationCategoriesOptions {
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function getSpeechandtextanalyticsConversationCategories(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getSpeechandtextanalyticsConversationCategoriesOptions
): Promise<ConversationCategoriesEntityListing>;

export declare function getSpeechandtextanalyticsConversationCategoriesAllPages(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getSpeechandtextanalyticsConversationCategoriesOptions
): Promise<ConversationCategory[]>;

export interface getSpeechandtextanalyticsConversationCommunicationTranscriptoutlineOptions {
  signal?: AbortSignal;
}
export declare function getSpeechandtextanalyticsConversationCommunicationTranscriptoutline(
  client: GenesysPKCEClient,
  conversationId: string,
  communicationId: string,
  options?: getSpeechandtextanalyticsConversationCommunicationTranscriptoutlineOptions
): Promise<TranscriptOutlineResponse>;

export interface getSpeechandtextanalyticsConversationCommunicationTranscripturlOptions {
  signal?: AbortSignal;
}
export declare function getSpeechandtextanalyticsConversationCommunicationTranscripturl(
  client: GenesysPKCEClient,
  conversationId: string,
  communicationId: string,
  options?: getSpeechandtextanalyticsConversationCommunicationTranscripturlOptions
): Promise<TranscriptUrl>;

export interface getSpeechandtextanalyticsConversationCommunicationTranscripturlsOptions {
  signal?: AbortSignal;
}
export declare function getSpeechandtextanalyticsConversationCommunicationTranscripturls(
  client: GenesysPKCEClient,
  conversationId: string,
  communicationId: string,
  options?: getSpeechandtextanalyticsConversationCommunicationTranscripturlsOptions
): Promise<TranscriptUrls>;

export interface getSpeechandtextanalyticsConversationSentimentsOptions {
  signal?: AbortSignal;
}
export declare function getSpeechandtextanalyticsConversationSentiments(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getSpeechandtextanalyticsConversationSentimentsOptions
): Promise<SentimentData>;

export interface getSpeechandtextanalyticsConversationSummariesOptions {
  signal?: AbortSignal;
}
export declare function getSpeechandtextanalyticsConversationSummaries(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getSpeechandtextanalyticsConversationSummariesOptions
): Promise<SpeechTextAnalyticsConversationSummaryListing>;

export interface getSpeechandtextanalyticsDictionaryfeedbackOptions {
  dialect?: string;
  transcriptionEngine?: string;
  nextPage?: string;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getSpeechandtextanalyticsDictionaryfeedback(
  client: GenesysPKCEClient,
  options?: getSpeechandtextanalyticsDictionaryfeedbackOptions
): Promise<DictionaryFeedbackEntityListing>;

export interface getSpeechandtextanalyticsDictionaryfeedbackDictionaryFeedbackIdOptions {
  signal?: AbortSignal;
}
export declare function getSpeechandtextanalyticsDictionaryfeedbackDictionaryFeedbackId(
  client: GenesysPKCEClient,
  dictionaryFeedbackId: string,
  options?: getSpeechandtextanalyticsDictionaryfeedbackDictionaryFeedbackIdOptions
): Promise<DictionaryFeedback>;

export interface getSpeechandtextanalyticsProgramOptions {
  signal?: AbortSignal;
}
export declare function getSpeechandtextanalyticsProgram(
  client: GenesysPKCEClient,
  programId: string,
  options?: getSpeechandtextanalyticsProgramOptions
): Promise<Program>;

export interface getSpeechandtextanalyticsProgramMappingsOptions {
  signal?: AbortSignal;
}
export declare function getSpeechandtextanalyticsProgramMappings(
  client: GenesysPKCEClient,
  programId: string,
  options?: getSpeechandtextanalyticsProgramMappingsOptions
): Promise<TopicsDefinitionsProgramMappings>;

export interface getSpeechandtextanalyticsProgramSettingsInsightsOptions {
  signal?: AbortSignal;
}
export declare function getSpeechandtextanalyticsProgramSettingsInsights(
  client: GenesysPKCEClient,
  programId: string,
  options?: getSpeechandtextanalyticsProgramSettingsInsightsOptions
): Promise<ProgramInsightsSettings>;

export interface getSpeechandtextanalyticsProgramSettingsProcessingOptions {
  signal?: AbortSignal;
}
export declare function getSpeechandtextanalyticsProgramSettingsProcessing(
  client: GenesysPKCEClient,
  programId: string,
  options?: getSpeechandtextanalyticsProgramSettingsProcessingOptions
): Promise<ProgramProcessingSettings>;

export interface getSpeechandtextanalyticsProgramTranscriptionenginesOptions {
  signal?: AbortSignal;
}
export declare function getSpeechandtextanalyticsProgramTranscriptionengines(
  client: GenesysPKCEClient,
  programId: string,
  options?: getSpeechandtextanalyticsProgramTranscriptionenginesOptions
): Promise<ProgramTranscriptionEngines>;

export interface getSpeechandtextanalyticsProgramsOptions {
  nextPage?: string;
  pageSize?: number;
  state?: string;
  name?: string;
  ids?: string[];
  sortBy?: string;
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getSpeechandtextanalyticsPrograms(
  client: GenesysPKCEClient,
  options?: getSpeechandtextanalyticsProgramsOptions
): Promise<ProgramsEntityListing>;

export interface getSpeechandtextanalyticsProgramsGeneralJobOptions {
  signal?: AbortSignal;
}
export declare function getSpeechandtextanalyticsProgramsGeneralJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getSpeechandtextanalyticsProgramsGeneralJobOptions
): Promise<GeneralProgramJob>;

export interface getSpeechandtextanalyticsProgramsMappingsOptions {
  nextPage?: string;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getSpeechandtextanalyticsProgramsMappings(
  client: GenesysPKCEClient,
  options?: getSpeechandtextanalyticsProgramsMappingsOptions
): Promise<TopicsDefinitionsProgramsMappingsEntityListing>;

export interface getSpeechandtextanalyticsProgramsPublishjobOptions {
  signal?: AbortSignal;
}
export declare function getSpeechandtextanalyticsProgramsPublishjob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getSpeechandtextanalyticsProgramsPublishjobOptions
): Promise<ProgramJob>;

export interface getSpeechandtextanalyticsProgramsSettingsInsightsOptions {
  pageSize?: number;
  pageNumber?: number;
  programIds?: string[];
  signal?: AbortSignal;
}
export declare function getSpeechandtextanalyticsProgramsSettingsInsights(
  client: GenesysPKCEClient,
  options?: getSpeechandtextanalyticsProgramsSettingsInsightsOptions
): Promise<ProgramInsightsSettingsEntityListing>;

export declare function getSpeechandtextanalyticsProgramsSettingsInsightsAllPages(
  client: GenesysPKCEClient,
  options?: getSpeechandtextanalyticsProgramsSettingsInsightsOptions
): Promise<ProgramInsightsSettings[]>;

export interface getSpeechandtextanalyticsProgramsSettingsProcessingOptions {
  pageSize?: number;
  pageNumber?: number;
  programIds?: string[];
  signal?: AbortSignal;
}
export declare function getSpeechandtextanalyticsProgramsSettingsProcessing(
  client: GenesysPKCEClient,
  options?: getSpeechandtextanalyticsProgramsSettingsProcessingOptions
): Promise<ProgramProcessingSettingsEntityListing>;

export declare function getSpeechandtextanalyticsProgramsSettingsProcessingAllPages(
  client: GenesysPKCEClient,
  options?: getSpeechandtextanalyticsProgramsSettingsProcessingOptions
): Promise<ProgramProcessingSettings[]>;

export interface getSpeechandtextanalyticsProgramsTopiclinksJobOptions {
  signal?: AbortSignal;
}
export declare function getSpeechandtextanalyticsProgramsTopiclinksJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getSpeechandtextanalyticsProgramsTopiclinksJobOptions
): Promise<ProgramTopicLinksJob>;

export interface getSpeechandtextanalyticsProgramsTranscriptionenginesDialectsOptions {
  signal?: AbortSignal;
}
export declare function getSpeechandtextanalyticsProgramsTranscriptionenginesDialects(
  client: GenesysPKCEClient,
  options?: getSpeechandtextanalyticsProgramsTranscriptionenginesDialectsOptions
): Promise<SupportedDialectsEntityListing>;

export interface getSpeechandtextanalyticsProgramsUnpublishedOptions {
  nextPage?: string;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getSpeechandtextanalyticsProgramsUnpublished(
  client: GenesysPKCEClient,
  options?: getSpeechandtextanalyticsProgramsUnpublishedOptions
): Promise<UnpublishedProgramsEntityListing>;

export interface getSpeechandtextanalyticsReprocessingJobOptions {
  signal?: AbortSignal;
}
export declare function getSpeechandtextanalyticsReprocessingJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getSpeechandtextanalyticsReprocessingJobOptions
): Promise<ReprocessJobResponse>;

export interface getSpeechandtextanalyticsReprocessingJobInteractionsOptions {
  signal?: AbortSignal;
}
export declare function getSpeechandtextanalyticsReprocessingJobInteractions(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getSpeechandtextanalyticsReprocessingJobInteractionsOptions
): Promise<ReprocessInteractionsByJobIdResponse>;

export interface getSpeechandtextanalyticsReprocessingJobsOptions {
  pageSize?: number;
  pageNumber?: number;
  sortOrder?: string;
  name?: string;
  signal?: AbortSignal;
}
export declare function getSpeechandtextanalyticsReprocessingJobs(
  client: GenesysPKCEClient,
  options?: getSpeechandtextanalyticsReprocessingJobsOptions
): Promise<ReprocessJobEntityListingResponse>;

export declare function getSpeechandtextanalyticsReprocessingJobsAllPages(
  client: GenesysPKCEClient,
  options?: getSpeechandtextanalyticsReprocessingJobsOptions
): Promise<ReprocessJobResponse[]>;

export interface getSpeechandtextanalyticsSentimentDialectsOptions {
  signal?: AbortSignal;
}
export declare function getSpeechandtextanalyticsSentimentDialects(
  client: GenesysPKCEClient,
  options?: getSpeechandtextanalyticsSentimentDialectsOptions
): Promise<EntityListing>;

export interface getSpeechandtextanalyticsSentimentfeedbackOptions {
  dialect?: string;
  signal?: AbortSignal;
}
export declare function getSpeechandtextanalyticsSentimentfeedback(
  client: GenesysPKCEClient,
  options?: getSpeechandtextanalyticsSentimentfeedbackOptions
): Promise<SentimentFeedbackEntityListing>;

export interface getSpeechandtextanalyticsSettingsOptions {
  signal?: AbortSignal;
}
export declare function getSpeechandtextanalyticsSettings(
  client: GenesysPKCEClient,
  options?: getSpeechandtextanalyticsSettingsOptions
): Promise<SpeechTextAnalyticsSettingsResponse>;

export interface getSpeechandtextanalyticsTopicOptions {
  signal?: AbortSignal;
}
export declare function getSpeechandtextanalyticsTopic(
  client: GenesysPKCEClient,
  topicId: string,
  options?: getSpeechandtextanalyticsTopicOptions
): Promise<Topic>;

export interface getSpeechandtextanalyticsTopicsOptions {
  nextPage?: string;
  pageSize?: number;
  pageNumber?: number;
  state?: string;
  name?: string;
  ids?: string[];
  dialects?: string[];
  sortBy?: string;
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getSpeechandtextanalyticsTopics(
  client: GenesysPKCEClient,
  options?: getSpeechandtextanalyticsTopicsOptions
): Promise<TopicsEntityListing>;

export declare function getSpeechandtextanalyticsTopicsAllPages(
  client: GenesysPKCEClient,
  options?: getSpeechandtextanalyticsTopicsOptions
): Promise<ListedTopic[]>;

export interface getSpeechandtextanalyticsTopicsDialectsOptions {
  signal?: AbortSignal;
}
export declare function getSpeechandtextanalyticsTopicsDialects(
  client: GenesysPKCEClient,
  options?: getSpeechandtextanalyticsTopicsDialectsOptions
): Promise<EntityListing>;

export interface getSpeechandtextanalyticsTopicsGeneralOptions {
  dialect?: string;
  signal?: AbortSignal;
}
export declare function getSpeechandtextanalyticsTopicsGeneral(
  client: GenesysPKCEClient,
  options?: getSpeechandtextanalyticsTopicsGeneralOptions
): Promise<GeneralTopicsEntityListing>;

export interface getSpeechandtextanalyticsTopicsGeneralStatusOptions {
  dialect?: string;
  signal?: AbortSignal;
}
export declare function getSpeechandtextanalyticsTopicsGeneralStatus(
  client: GenesysPKCEClient,
  options?: getSpeechandtextanalyticsTopicsGeneralStatusOptions
): Promise<UnifiedGeneralTopicEntityListing>;

export interface getSpeechandtextanalyticsTopicsGeneratedphrasesJobOptions {
  signal?: AbortSignal;
}
export declare function getSpeechandtextanalyticsTopicsGeneratedphrasesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getSpeechandtextanalyticsTopicsGeneratedphrasesJobOptions
): Promise<GenAIPhrasesJob>;

export interface getSpeechandtextanalyticsTopicsPublishjobOptions {
  signal?: AbortSignal;
}
export declare function getSpeechandtextanalyticsTopicsPublishjob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getSpeechandtextanalyticsTopicsPublishjobOptions
): Promise<TopicJob>;

export interface getSpeechandtextanalyticsTopicsTestphraseJobOptions {
  signal?: AbortSignal;
}
export declare function getSpeechandtextanalyticsTopicsTestphraseJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getSpeechandtextanalyticsTopicsTestphraseJobOptions
): Promise<TestTopicPhraseJob>;

export interface getSpeechandtextanalyticsTranslationsLanguageConversationOptions {
  communicationId?: string;
  recordingId?: string;
  signal?: AbortSignal;
}
export declare function getSpeechandtextanalyticsTranslationsLanguageConversation(
  client: GenesysPKCEClient,
  languageId: string,
  conversationId: string,
  options?: getSpeechandtextanalyticsTranslationsLanguageConversationOptions
): Promise<CommunicationTranslationList>;

export interface getSpeechandtextanalyticsTranslationsLanguagesOptions {
  signal?: AbortSignal;
}
export declare function getSpeechandtextanalyticsTranslationsLanguages(
  client: GenesysPKCEClient,
  options?: getSpeechandtextanalyticsTranslationsLanguagesOptions
): Promise<TranslateSupportedLanguageList>;

export interface patchSpeechandtextanalyticsProgramSettingsProcessingOptions {
  signal?: AbortSignal;
}
export declare function patchSpeechandtextanalyticsProgramSettingsProcessing(
  client: GenesysPKCEClient,
  programId: string,
  body: ProcessingSettingsRequest,
  options?: patchSpeechandtextanalyticsProgramSettingsProcessingOptions
): Promise<ProgramProcessingSettingsPatchResponse>;

export interface patchSpeechandtextanalyticsSettingsOptions {
  signal?: AbortSignal;
}
export declare function patchSpeechandtextanalyticsSettings(
  client: GenesysPKCEClient,
  body: SpeechTextAnalyticsSettingsRequest,
  options?: patchSpeechandtextanalyticsSettingsOptions
): Promise<SpeechTextAnalyticsSettingsResponse>;

export interface postSpeechandtextanalyticsCategoriesOptions {
  signal?: AbortSignal;
}
export declare function postSpeechandtextanalyticsCategories(
  client: GenesysPKCEClient,
  body: CategoryRequest,
  options?: postSpeechandtextanalyticsCategoriesOptions
): Promise<StaCategory>;

export interface postSpeechandtextanalyticsDictionaryfeedbackOptions {
  signal?: AbortSignal;
}
export declare function postSpeechandtextanalyticsDictionaryfeedback(
  client: GenesysPKCEClient,
  body: DictionaryFeedback,
  options?: postSpeechandtextanalyticsDictionaryfeedbackOptions
): Promise<DictionaryFeedback>;

export interface postSpeechandtextanalyticsProgramsOptions {
  signal?: AbortSignal;
}
export declare function postSpeechandtextanalyticsPrograms(
  client: GenesysPKCEClient,
  body: ProgramRequest,
  options?: postSpeechandtextanalyticsProgramsOptions
): Promise<Program>;

export interface postSpeechandtextanalyticsProgramsGeneralJobsOptions {
  signal?: AbortSignal;
}
export declare function postSpeechandtextanalyticsProgramsGeneralJobs(
  client: GenesysPKCEClient,
  body: GeneralProgramJobRequest,
  options?: postSpeechandtextanalyticsProgramsGeneralJobsOptions
): Promise<GeneralProgramJob>;

export interface postSpeechandtextanalyticsProgramsPublishjobsOptions {
  signal?: AbortSignal;
}
export declare function postSpeechandtextanalyticsProgramsPublishjobs(
  client: GenesysPKCEClient,
  body: ProgramJobRequest,
  options?: postSpeechandtextanalyticsProgramsPublishjobsOptions
): Promise<ProgramJob>;

export interface postSpeechandtextanalyticsReprocessingJobsOptions {
  signal?: AbortSignal;
}
export declare function postSpeechandtextanalyticsReprocessingJobs(
  client: GenesysPKCEClient,
  body: CreateReprocessJobRequest,
  options?: postSpeechandtextanalyticsReprocessingJobsOptions
): Promise<ReprocessJobResponse>;

export interface postSpeechandtextanalyticsSentimentfeedbackOptions {
  signal?: AbortSignal;
}
export declare function postSpeechandtextanalyticsSentimentfeedback(
  client: GenesysPKCEClient,
  body: SentimentFeedback,
  options?: postSpeechandtextanalyticsSentimentfeedbackOptions
): Promise<SentimentFeedback>;

export interface postSpeechandtextanalyticsTopicsOptions {
  signal?: AbortSignal;
}
export declare function postSpeechandtextanalyticsTopics(
  client: GenesysPKCEClient,
  body: TopicRequest,
  options?: postSpeechandtextanalyticsTopicsOptions
): Promise<Topic>;

export interface postSpeechandtextanalyticsTopicsGeneratedphrasesJobsOptions {
  signal?: AbortSignal;
}
export declare function postSpeechandtextanalyticsTopicsGeneratedphrasesJobs(
  client: GenesysPKCEClient,
  body: GenAIPhrasesJobRequest,
  options?: postSpeechandtextanalyticsTopicsGeneratedphrasesJobsOptions
): Promise<GenAIPhrasesJobs>;

export interface postSpeechandtextanalyticsTopicsPublishjobsOptions {
  signal?: AbortSignal;
}
export declare function postSpeechandtextanalyticsTopicsPublishjobs(
  client: GenesysPKCEClient,
  body: TopicJobRequest,
  options?: postSpeechandtextanalyticsTopicsPublishjobsOptions
): Promise<TopicJob>;

export interface postSpeechandtextanalyticsTopicsTestphraseJobsOptions {
  signal?: AbortSignal;
}
export declare function postSpeechandtextanalyticsTopicsTestphraseJobs(
  client: GenesysPKCEClient,
  body: TestTopicPhraseJobRequest,
  options?: postSpeechandtextanalyticsTopicsTestphraseJobsOptions
): Promise<TestTopicPhraseJobs>;

export interface putSpeechandtextanalyticsCategoryOptions {
  signal?: AbortSignal;
}
export declare function putSpeechandtextanalyticsCategory(
  client: GenesysPKCEClient,
  categoryId: string,
  body: CategoryRequest,
  options?: putSpeechandtextanalyticsCategoryOptions
): Promise<StaCategory>;

export interface putSpeechandtextanalyticsDictionaryfeedbackDictionaryFeedbackIdOptions {
  signal?: AbortSignal;
}
export declare function putSpeechandtextanalyticsDictionaryfeedbackDictionaryFeedbackId(
  client: GenesysPKCEClient,
  dictionaryFeedbackId: string,
  body: DictionaryFeedback,
  options?: putSpeechandtextanalyticsDictionaryfeedbackDictionaryFeedbackIdOptions
): Promise<DictionaryFeedback>;

export interface putSpeechandtextanalyticsProgramOptions {
  signal?: AbortSignal;
}
export declare function putSpeechandtextanalyticsProgram(
  client: GenesysPKCEClient,
  programId: string,
  body: ProgramRequest,
  options?: putSpeechandtextanalyticsProgramOptions
): Promise<Program>;

export interface putSpeechandtextanalyticsProgramMappingsOptions {
  signal?: AbortSignal;
}
export declare function putSpeechandtextanalyticsProgramMappings(
  client: GenesysPKCEClient,
  programId: string,
  body: ProgramMappingsRequest,
  options?: putSpeechandtextanalyticsProgramMappingsOptions
): Promise<TopicsDefinitionsProgramMappings>;

export interface putSpeechandtextanalyticsProgramSettingsInsightsOptions {
  signal?: AbortSignal;
}
export declare function putSpeechandtextanalyticsProgramSettingsInsights(
  client: GenesysPKCEClient,
  programId: string,
  body: InsightsSettingsRequest,
  options?: putSpeechandtextanalyticsProgramSettingsInsightsOptions
): Promise<ProgramInsightsSettings>;

export interface putSpeechandtextanalyticsProgramTranscriptionenginesOptions {
  signal?: AbortSignal;
}
export declare function putSpeechandtextanalyticsProgramTranscriptionengines(
  client: GenesysPKCEClient,
  programId: string,
  body: TranscriptionEnginesRequest,
  options?: putSpeechandtextanalyticsProgramTranscriptionenginesOptions
): Promise<ProgramTranscriptionEngines>;

export interface putSpeechandtextanalyticsSettingsOptions {
  signal?: AbortSignal;
}
export declare function putSpeechandtextanalyticsSettings(
  client: GenesysPKCEClient,
  body: SpeechTextAnalyticsSettingsRequest,
  options?: putSpeechandtextanalyticsSettingsOptions
): Promise<SpeechTextAnalyticsSettingsResponse>;

export interface putSpeechandtextanalyticsTopicOptions {
  signal?: AbortSignal;
}
export declare function putSpeechandtextanalyticsTopic(
  client: GenesysPKCEClient,
  topicId: string,
  body: TopicRequest,
  options?: putSpeechandtextanalyticsTopicOptions
): Promise<Topic>;

