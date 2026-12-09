import type { GenesysPKCEClient } from './client.min.js';

export interface AdditionalLanguagesIntent {
  id?: string;
  utterances?: NluUtterance[];
}

export interface AdditionalLanguagesSynonyms {
  synonyms?: string[];
}

export interface ContextEntity {
  name: string;
}

export interface ContextIntent {
  name: string;
}

export interface DetectedDialogAct {
  name?: string;
  probability?: number;
}

export interface DetectedIntent {
  entities?: DetectedNamedEntity[];
  name?: string;
  probability?: number;
}

export interface DetectedNamedEntity {
  entityType?: string;
  name?: string;
  probability?: number;
  value?: DetectedNamedEntityValue;
}

export interface DetectedNamedEntityValue {
  raw?: string;
  resolved?: string;
  unit?: string;
}

export interface Draft {
  dateCreated?: string;
  dateModified?: string;
  id?: string;
  intents?: DraftIntents[];
  miner?: Miner;
  name: string;
  selfUri?: string;
  topics?: DraftTopics[];
}

export interface DraftIntents {
  id: string;
  name: string;
  selfUri?: string;
  utterances: string[];
}

export interface DraftListing {
  entities?: Draft[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface DraftRequest {
  intents?: DraftIntents[];
  topics?: DraftTopicRequest[];
}

export interface DraftTopicRequest {
  id: string;
  name: string;
  phrases: string[];
  selfUri?: string;
}

export interface DraftTopics {
  conversationCount?: number;
  conversationPercent?: number;
  id: string;
  miner?: Miner;
  name?: string;
  phraseCount?: number;
  phrases: string[];
  selfUri?: string;
  utteranceCount?: number;
}

export interface IgnorePhrase {
  mediaType?: "Chat" | "Call" | "Message" | "Email";
  participant: "Customer" | "Agent" | "Both";
  text: string;
}

export interface IgnorePhrasesRequest {
  phrases: IgnorePhrase[];
}

export interface IgnorePhrasesResponse {
  addedPhrases: number;
  totalPhrases: number;
  updatedPhrases: number;
}

export interface IgnoreTopic {
  mediaType?: "Chat" | "Call" | "Message" | "Email";
  participant: "Customer" | "Agent" | "Both";
  text: string;
}

export interface IgnoreTopicsRequest {
  topics: IgnoreTopic[];
}

export interface IgnoreTopicsResponse {
  addedTopics: number;
  totalTopics: number;
  updatedTopics: number;
}

export interface IgnoredMinedEntity {
  dateCreated: string;
  dateModified: string;
  id: string;
  mediaType?: "Chat" | "Call" | "Message" | "Email";
  participant: "Customer" | "Agent" | "Both";
  text: string;
}

export interface IgnoredMinedPhraseListing {
  entities?: IgnoredMinedEntity[];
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

export interface IgnoredMinedTopicListing {
  entities?: IgnoredMinedEntity[];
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

export interface IntentDefinition {
  additionalLanguages?: Record<string, AdditionalLanguagesIntent>;
  description?: string;
  entityNameReferences?: string[];
  entityTypeBindings?: NamedEntityTypeBinding[];
  id?: string;
  name: string;
  utterances: NluUtterance[];
}

export interface IntentFeedback {
  assessment?: "Incorrect" | "Correct" | "Unknown" | "Disabled";
  entities?: DetectedNamedEntity[];
  name?: string;
  probability?: number;
}

export interface IntentReference {
  id?: string;
  name: string;
}

export interface MinedIntentsListing {
  entities?: MinerIntent[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface Miner {
  conversationDataUploaded?: boolean;
  conversationsDateRangeEnd?: string;
  conversationsDateRangeStart?: string;
  conversationsFetchedCount?: number;
  conversationsValidCount?: number;
  dateCompleted?: string;
  dateCreated?: string;
  dateModified?: string;
  dateTriggered?: string;
  errorInfo?: MinerErrorInfo;
  getminedItemCount?: number;
  id?: string;
  language?: string;
  latestDraftVersion?: Draft;
  mediaType?: "Chat" | "Call" | "Message" | "Email";
  message?: string;
  minerType?: "Intent" | "Topic";
  name: string;
  participantType?: "Customer" | "Agent" | "Both";
  queueIds?: string[];
  seeding?: boolean;
  selfUri?: string;
  status?: string;
  warningInfo?: MinerErrorInfo;
}

export interface MinerErrorInfo {
  code?: string;
  message?: string;
  messageParams?: Record<string, Record<string, unknown>>;
  messageWithParams?: string;
}

export interface MinerExecuteRequest {
  dateEnd?: string;
  dateStart?: string;
  mediaType?: "Chat" | "Call" | "Message" | "Email";
  participantType?: "Customer" | "Agent" | "Both";
  queueIds?: string[];
  uploadKey?: string;
}

export interface MinerIntent {
  analyticVolumePercent?: number;
  id?: string;
  miner?: Miner;
  name?: string;
  selfUri?: string;
  utterances?: Utterance[];
}

export interface MinerListing {
  entities?: Miner[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface MinerTopic {
  conversationCount?: number;
  conversationPercent?: number;
  id?: string;
  miner?: Miner;
  name?: string;
  phraseCount?: number;
  phrases?: TopicPhrase[];
  selfUri?: string;
  utteranceCount?: number;
}

export interface MinerTopicPhrase {
  id?: string;
  name?: string;
  selfUri?: string;
  topic?: MinerTopic;
  utteranceCount?: number;
  utterances?: Utterance[];
}

export interface MinerTopicsListing {
  entities?: MinerTopic[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface NamedEntityAnnotation {
  name: string;
}

export interface NamedEntityDefinition {
  name: string;
  type: string;
}

export interface NamedEntityTypeBinding {
  entityName: string;
  entityType: string;
}

export interface NamedEntityTypeDefinition {
  description?: string;
  mechanism: NamedEntityTypeMechanism;
  name: string;
}

export interface NamedEntityTypeItem {
  additionalLanguages?: Record<string, AdditionalLanguagesSynonyms>;
  synonyms?: string[];
  value: string;
}

export interface NamedEntityTypeMechanism {
  allowSpecialChars?: boolean;
  examples?: NamedEntityTypeMechanismExample[];
  items: NamedEntityTypeItem[];
  maxLength?: number;
  minLength?: number;
  restricted?: boolean;
  subType?: "Alphanumeric" | "NumberSequence" | "FreeForm";
  type: "AI" | "DynamicDateTime" | "DynamicList" | "List" | "Regex" | "Unknown";
}

export interface NamedEntityTypeMechanismExample {
  resolvedValue: string;
  text: string;
}

export interface NluConfusionMatrixColumn {
  name: string;
  value: number;
}

export interface NluConfusionMatrixRow {
  columns: NluConfusionMatrixColumn[];
  name: string;
}

export interface NluDetectionContext {
  entity?: ContextEntity;
  intent?: ContextIntent;
}

export interface NluDetectionInput {
  language?: string;
  text: string;
}

export interface NluDetectionOutput {
  dialogActs?: DetectedDialogAct[];
  intents?: DetectedIntent[];
}

export interface NluDetectionRequest {
  context?: NluDetectionContext;
  input: NluDetectionInput;
}

export interface NluDetectionResponse {
  input?: NluDetectionInput;
  output?: NluDetectionOutput;
  version?: NluDomainVersion;
}

export interface NluDomain {
  dateCreated?: string;
  dateModified?: string;
  draftVersion?: NluDomainVersionReference;
  engineVersion?: string;
  id?: string;
  language?: string;
  lastPublishedVersion?: NluDomainVersionReference;
  name: string;
  selfUri?: string;
}

export interface NluDomainListing {
  entities?: NluDomain[];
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

export interface NluDomainVersion {
  dateCreated?: string;
  dateModified?: string;
  datePublished?: string;
  dateTrained?: string;
  description?: string;
  domain?: NluDomain;
  entities?: NamedEntityDefinition[];
  entityTypes?: NamedEntityTypeDefinition[];
  evaluationStatus?: "Unevaluated" | "Evaluating" | "Evaluated" | "Error";
  id?: string;
  intents?: IntentDefinition[];
  language: string;
  languageVersions?: Record<string, string>;
  published?: boolean;
  selfUri?: string;
  trainingStatus?: "Untrained" | "Training" | "Trained" | "Error" | "Unknown";
}

export interface NluDomainVersionListing {
  entities?: NluDomainVersion[];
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

export interface NluDomainVersionQualityReport {
  confusionMatrix: NluConfusionMatrixRow[];
  summary: NluQualityReportSummary;
  version: NluDomainVersion;
}

export interface NluDomainVersionReference {
  domain?: NluDomain;
  id?: string;
  intents?: IntentReference[];
  selfUri?: string;
}

export interface NluDomainVersionTrainingResponse {
  message?: string;
  version?: NluDomainVersion;
}

export interface NluFeedbackListing {
  entities?: NluFeedbackResponse[];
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

export interface NluFeedbackRequest {
  intents: IntentFeedback[];
  language?: string;
  text: string;
  versionId: string;
}

export interface NluFeedbackResponse {
  dateCreated?: string;
  id?: string;
  intents?: IntentFeedback[];
  language?: string;
  selfUri?: string;
  text?: string;
  version?: NluDomainVersion;
}

export interface NluOrganization {
  limits?: Record<string, number>;
  supportedLanguagesInfo?: SupportedLanguagesInfoDefinition[];
}

export interface NluQualityReportSummary {
  metrics: NluQualityReportSummaryMetric[];
}

export interface NluQualityReportSummaryMetric {
  name: string;
  value: number;
}

export interface NluUtterance {
  id?: string;
  segments: NluUtteranceSegment[];
  source?: "Generated" | "User";
}

export interface NluUtteranceSegment {
  entity?: NamedEntityAnnotation;
  text: string;
}

export interface RemoveEntitiesRequest {
  entities: RemoveEntity[];
}

export interface RemoveEntity {
  id: string;
}

export interface SupportedEntityTypeStatus {
  listSlotType?: "All" | "Restricted" | "Unrestricted";
}

export interface SupportedLanguagesInfoDefinition {
  intentClassification?: boolean;
  language?: string;
  status?: "EARLY_PREVIEW" | "PREVIEW" | "GA";
  supportedEntityTypeConfiguration?: SupportedEntityTypeStatus;
  supportedEntityTypes?: string[];
}

export interface TopicPhrase {
  id?: string;
  text?: string;
  utteranceCount?: number;
}

export interface Utterance {
  utteranceText?: string;
}

export interface deleteLanguageunderstandingDomainOptions {
  signal?: AbortSignal;
}
export declare function deleteLanguageunderstandingDomain(
  client: GenesysPKCEClient,
  domainId: string,
  options?: deleteLanguageunderstandingDomainOptions
): Promise<void>;

export interface deleteLanguageunderstandingDomainFeedbackFeedbackIdOptions {
  signal?: AbortSignal;
}
export declare function deleteLanguageunderstandingDomainFeedbackFeedbackId(
  client: GenesysPKCEClient,
  domainId: string,
  feedbackId: string,
  options?: deleteLanguageunderstandingDomainFeedbackFeedbackIdOptions
): Promise<void>;

export interface deleteLanguageunderstandingDomainVersionOptions {
  signal?: AbortSignal;
}
export declare function deleteLanguageunderstandingDomainVersion(
  client: GenesysPKCEClient,
  domainId: string,
  domainVersionId: string,
  options?: deleteLanguageunderstandingDomainVersionOptions
): Promise<void>;

export interface deleteLanguageunderstandingMinerOptions {
  signal?: AbortSignal;
}
export declare function deleteLanguageunderstandingMiner(
  client: GenesysPKCEClient,
  minerId: string,
  options?: deleteLanguageunderstandingMinerOptions
): Promise<void>;

export interface deleteLanguageunderstandingMinerDraftOptions {
  signal?: AbortSignal;
}
export declare function deleteLanguageunderstandingMinerDraft(
  client: GenesysPKCEClient,
  minerId: string,
  draftId: string,
  options?: deleteLanguageunderstandingMinerDraftOptions
): Promise<void>;

export interface getLanguageunderstandingDomainOptions {
  signal?: AbortSignal;
}
export declare function getLanguageunderstandingDomain(
  client: GenesysPKCEClient,
  domainId: string,
  options?: getLanguageunderstandingDomainOptions
): Promise<NluDomain>;

export interface getLanguageunderstandingDomainFeedbackOptions {
  intentName?: string;
  assessment?: string;
  dateStart?: string;
  dateEnd?: string;
  includeDeleted?: boolean;
  language?: string;
  pageNumber?: number;
  pageSize?: number;
  enableCursorPagination?: boolean;
  includeTrainingUtterances?: boolean;
  after?: string;
  fields?: string[];
  signal?: AbortSignal;
}
export declare function getLanguageunderstandingDomainFeedback(
  client: GenesysPKCEClient,
  domainId: string,
  options?: getLanguageunderstandingDomainFeedbackOptions
): Promise<NluFeedbackListing>;

export declare function getLanguageunderstandingDomainFeedbackAllPages(
  client: GenesysPKCEClient,
  domainId: string,
  options?: getLanguageunderstandingDomainFeedbackOptions
): Promise<NluFeedbackResponse[]>;

export interface getLanguageunderstandingDomainFeedbackFeedbackIdOptions {
  fields?: string[];
  signal?: AbortSignal;
}
export declare function getLanguageunderstandingDomainFeedbackFeedbackId(
  client: GenesysPKCEClient,
  domainId: string,
  feedbackId: string,
  options?: getLanguageunderstandingDomainFeedbackFeedbackIdOptions
): Promise<NluFeedbackResponse>;

export interface getLanguageunderstandingDomainVersionOptions {
  includeUtterances?: boolean;
  signal?: AbortSignal;
}
export declare function getLanguageunderstandingDomainVersion(
  client: GenesysPKCEClient,
  domainId: string,
  domainVersionId: string,
  options?: getLanguageunderstandingDomainVersionOptions
): Promise<NluDomainVersion>;

export interface getLanguageunderstandingDomainVersionReportOptions {
  signal?: AbortSignal;
}
export declare function getLanguageunderstandingDomainVersionReport(
  client: GenesysPKCEClient,
  domainId: string,
  domainVersionId: string,
  options?: getLanguageunderstandingDomainVersionReportOptions
): Promise<NluDomainVersionQualityReport>;

export interface getLanguageunderstandingDomainVersionsOptions {
  includeUtterances?: boolean;
  pageNumber?: number;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getLanguageunderstandingDomainVersions(
  client: GenesysPKCEClient,
  domainId: string,
  options?: getLanguageunderstandingDomainVersionsOptions
): Promise<NluDomainVersionListing>;

export declare function getLanguageunderstandingDomainVersionsAllPages(
  client: GenesysPKCEClient,
  domainId: string,
  options?: getLanguageunderstandingDomainVersionsOptions
): Promise<NluDomainVersion[]>;

export interface getLanguageunderstandingDomainsOptions {
  pageNumber?: number;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getLanguageunderstandingDomains(
  client: GenesysPKCEClient,
  options?: getLanguageunderstandingDomainsOptions
): Promise<NluDomainListing>;

export declare function getLanguageunderstandingDomainsAllPages(
  client: GenesysPKCEClient,
  options?: getLanguageunderstandingDomainsOptions
): Promise<NluDomain[]>;

export interface getLanguageunderstandingIgnorephraseOptions {
  pageSize?: number;
  pageNumber?: number;
  text?: string;
  sortOrder?: string;
  sortBy?: string;
  signal?: AbortSignal;
}
export declare function getLanguageunderstandingIgnorephrase(
  client: GenesysPKCEClient,
  languageCode: string,
  options?: getLanguageunderstandingIgnorephraseOptions
): Promise<IgnoredMinedPhraseListing>;

export declare function getLanguageunderstandingIgnorephraseAllPages(
  client: GenesysPKCEClient,
  languageCode: string,
  options?: getLanguageunderstandingIgnorephraseOptions
): Promise<IgnoredMinedEntity[]>;

export interface getLanguageunderstandingIgnoretopicOptions {
  pageSize?: number;
  pageNumber?: number;
  text?: string;
  sortOrder?: string;
  sortBy?: string;
  signal?: AbortSignal;
}
export declare function getLanguageunderstandingIgnoretopic(
  client: GenesysPKCEClient,
  languageCode: string,
  options?: getLanguageunderstandingIgnoretopicOptions
): Promise<IgnoredMinedTopicListing>;

export declare function getLanguageunderstandingIgnoretopicAllPages(
  client: GenesysPKCEClient,
  languageCode: string,
  options?: getLanguageunderstandingIgnoretopicOptions
): Promise<IgnoredMinedEntity[]>;

export interface getLanguageunderstandingMinerOptions {
  signal?: AbortSignal;
}
export declare function getLanguageunderstandingMiner(
  client: GenesysPKCEClient,
  minerId: string,
  options?: getLanguageunderstandingMinerOptions
): Promise<Miner>;

export interface getLanguageunderstandingMinerDraftOptions {
  draftIntentId?: string;
  draftTopicId?: string;
  signal?: AbortSignal;
}
export declare function getLanguageunderstandingMinerDraft(
  client: GenesysPKCEClient,
  minerId: string,
  draftId: string,
  options?: getLanguageunderstandingMinerDraftOptions
): Promise<Draft>;

export interface getLanguageunderstandingMinerDraftsOptions {
  signal?: AbortSignal;
}
export declare function getLanguageunderstandingMinerDrafts(
  client: GenesysPKCEClient,
  minerId: string,
  options?: getLanguageunderstandingMinerDraftsOptions
): Promise<DraftListing>;

export interface getLanguageunderstandingMinerIntentOptions {
  expand?: string;
  signal?: AbortSignal;
}
export declare function getLanguageunderstandingMinerIntent(
  client: GenesysPKCEClient,
  minerId: string,
  intentId: string,
  options?: getLanguageunderstandingMinerIntentOptions
): Promise<MinerIntent>;

export interface getLanguageunderstandingMinerIntentsOptions {
  expand?: string;
  signal?: AbortSignal;
}
export declare function getLanguageunderstandingMinerIntents(
  client: GenesysPKCEClient,
  minerId: string,
  options?: getLanguageunderstandingMinerIntentsOptions
): Promise<MinedIntentsListing>;

export interface getLanguageunderstandingMinerTopicOptions {
  expand?: string;
  signal?: AbortSignal;
}
export declare function getLanguageunderstandingMinerTopic(
  client: GenesysPKCEClient,
  minerId: string,
  topicId: string,
  options?: getLanguageunderstandingMinerTopicOptions
): Promise<MinerTopic>;

export interface getLanguageunderstandingMinerTopicPhraseOptions {
  signal?: AbortSignal;
}
export declare function getLanguageunderstandingMinerTopicPhrase(
  client: GenesysPKCEClient,
  minerId: string,
  topicId: string,
  phraseId: string,
  options?: getLanguageunderstandingMinerTopicPhraseOptions
): Promise<MinerTopicPhrase>;

export interface getLanguageunderstandingMinerTopicsOptions {
  signal?: AbortSignal;
}
export declare function getLanguageunderstandingMinerTopics(
  client: GenesysPKCEClient,
  minerId: string,
  options?: getLanguageunderstandingMinerTopicsOptions
): Promise<MinerTopicsListing>;

export interface getLanguageunderstandingMinersOptions {
  minerType?: string;
  signal?: AbortSignal;
}
export declare function getLanguageunderstandingMiners(
  client: GenesysPKCEClient,
  options?: getLanguageunderstandingMinersOptions
): Promise<MinerListing>;

export interface getLanguageunderstandingSettingsOptions {
  signal?: AbortSignal;
}
export declare function getLanguageunderstandingSettings(
  client: GenesysPKCEClient,
  options?: getLanguageunderstandingSettingsOptions
): Promise<NluOrganization>;

export interface patchLanguageunderstandingDomainOptions {
  signal?: AbortSignal;
}
export declare function patchLanguageunderstandingDomain(
  client: GenesysPKCEClient,
  domainId: string,
  body: NluDomain,
  options?: patchLanguageunderstandingDomainOptions
): Promise<NluDomain>;

export interface patchLanguageunderstandingMinerDraftOptions {
  signal?: AbortSignal;
}
export declare function patchLanguageunderstandingMinerDraft(
  client: GenesysPKCEClient,
  minerId: string,
  draftId: string,
  body: DraftRequest,
  options?: patchLanguageunderstandingMinerDraftOptions
): Promise<Draft>;

export interface postLanguageunderstandingDomainFeedbackOptions {
  signal?: AbortSignal;
}
export declare function postLanguageunderstandingDomainFeedback(
  client: GenesysPKCEClient,
  domainId: string,
  body: NluFeedbackRequest,
  options?: postLanguageunderstandingDomainFeedbackOptions
): Promise<NluFeedbackResponse>;

export interface postLanguageunderstandingDomainVersionDetectOptions {
  signal?: AbortSignal;
}
export declare function postLanguageunderstandingDomainVersionDetect(
  client: GenesysPKCEClient,
  domainId: string,
  domainVersionId: string,
  body: NluDetectionRequest,
  options?: postLanguageunderstandingDomainVersionDetectOptions
): Promise<NluDetectionResponse>;

export interface postLanguageunderstandingDomainVersionPublishOptions {
  signal?: AbortSignal;
}
export declare function postLanguageunderstandingDomainVersionPublish(
  client: GenesysPKCEClient,
  domainId: string,
  domainVersionId: string,
  options?: postLanguageunderstandingDomainVersionPublishOptions
): Promise<NluDomainVersion>;

export interface postLanguageunderstandingDomainVersionTrainOptions {
  signal?: AbortSignal;
}
export declare function postLanguageunderstandingDomainVersionTrain(
  client: GenesysPKCEClient,
  domainId: string,
  domainVersionId: string,
  options?: postLanguageunderstandingDomainVersionTrainOptions
): Promise<NluDomainVersionTrainingResponse>;

export interface postLanguageunderstandingDomainVersionsOptions {
  includeUtterances?: boolean;
  signal?: AbortSignal;
}
export declare function postLanguageunderstandingDomainVersions(
  client: GenesysPKCEClient,
  domainId: string,
  body: NluDomainVersion,
  options?: postLanguageunderstandingDomainVersionsOptions
): Promise<NluDomainVersion>;

export interface postLanguageunderstandingDomainsOptions {
  signal?: AbortSignal;
}
export declare function postLanguageunderstandingDomains(
  client: GenesysPKCEClient,
  body: NluDomain,
  options?: postLanguageunderstandingDomainsOptions
): Promise<NluDomain>;

export interface postLanguageunderstandingIgnorephraseOptions {
  signal?: AbortSignal;
}
export declare function postLanguageunderstandingIgnorephrase(
  client: GenesysPKCEClient,
  languageCode: string,
  body: IgnorePhrasesRequest,
  options?: postLanguageunderstandingIgnorephraseOptions
): Promise<IgnorePhrasesResponse>;

export interface postLanguageunderstandingIgnorephraseRemoveOptions {
  signal?: AbortSignal;
}
export declare function postLanguageunderstandingIgnorephraseRemove(
  client: GenesysPKCEClient,
  languageCode: string,
  body: RemoveEntitiesRequest,
  options?: postLanguageunderstandingIgnorephraseRemoveOptions
): Promise<void>;

export interface postLanguageunderstandingIgnoretopicOptions {
  signal?: AbortSignal;
}
export declare function postLanguageunderstandingIgnoretopic(
  client: GenesysPKCEClient,
  languageCode: string,
  body: IgnoreTopicsRequest,
  options?: postLanguageunderstandingIgnoretopicOptions
): Promise<IgnoreTopicsResponse>;

export interface postLanguageunderstandingIgnoretopicRemoveOptions {
  signal?: AbortSignal;
}
export declare function postLanguageunderstandingIgnoretopicRemove(
  client: GenesysPKCEClient,
  languageCode: string,
  body: RemoveEntitiesRequest,
  options?: postLanguageunderstandingIgnoretopicRemoveOptions
): Promise<void>;

export interface postLanguageunderstandingMinerDraftsOptions {
  signal?: AbortSignal;
}
export declare function postLanguageunderstandingMinerDrafts(
  client: GenesysPKCEClient,
  minerId: string,
  body: Draft,
  options?: postLanguageunderstandingMinerDraftsOptions
): Promise<Draft>;

export interface postLanguageunderstandingMinerExecuteOptions {
  signal?: AbortSignal;
}
export declare function postLanguageunderstandingMinerExecute(
  client: GenesysPKCEClient,
  minerId: string,
  body: MinerExecuteRequest,
  options?: postLanguageunderstandingMinerExecuteOptions
): Promise<Miner>;

export interface postLanguageunderstandingMinersOptions {
  signal?: AbortSignal;
}
export declare function postLanguageunderstandingMiners(
  client: GenesysPKCEClient,
  body: Miner,
  options?: postLanguageunderstandingMinersOptions
): Promise<Miner>;

export interface putLanguageunderstandingDomainVersionOptions {
  signal?: AbortSignal;
}
export declare function putLanguageunderstandingDomainVersion(
  client: GenesysPKCEClient,
  domainId: string,
  domainVersionId: string,
  body: NluDomainVersion,
  options?: putLanguageunderstandingDomainVersionOptions
): Promise<NluDomainVersion>;

