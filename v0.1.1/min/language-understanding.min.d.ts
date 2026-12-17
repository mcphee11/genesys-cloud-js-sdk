import type { GenesysPKCEClient } from './client.min.js';

export interface AdditionalLanguagesIntent {
  /**
   * ID of the intent for respective additional language
   * @readonly
   */
  id?: string;
  /**
   * Utterances list for additional language
   */
  utterances?: NluUtterance[];
}

export interface AdditionalLanguagesSynonyms {
  /**
   * Synonyms for additional language
   * @readonly
   */
  synonyms?: string[];
}

export interface ContextEntity {
  /**
   * The name of the entity.
   */
  name: string;
}

export interface ContextIntent {
  /**
   * The name of the intent.
   */
  name: string;
}

export interface DetectedDialogAct {
  /**
   * The name of the detected dialog act.
   * @readonly
   */
  name?: string;
  /**
   * The probability of the detected dialog act.
   * @readonly
   */
  probability?: number;
}

export interface DetectedIntent {
  /**
   * The collection of named entities detected.
   * @readonly
   */
  entities?: DetectedNamedEntity[];
  /**
   * The name of the detected intent.
   * @readonly
   */
  name?: string;
  /**
   * The probability of the detected intent.
   * @readonly
   */
  probability?: number;
}

export interface DetectedNamedEntity {
  /**
   * The type of the detected named entity.
   * @readonly
   */
  entityType?: string;
  /**
   * The name of the detected named entity.
   * @readonly
   */
  name?: string;
  /**
   * The probability of the detected named entity.
   * @readonly
   */
  probability?: number;
  /**
   * The value of the detected named entity.
   * @readonly
   */
  value?: DetectedNamedEntityValue;
}

export interface DetectedNamedEntityValue {
  /**
   * The raw value of the detected named entity.
   * @readonly
   */
  raw?: string;
  /**
   * The resolved value of the detected named entity.
   * @readonly
   */
  resolved?: string;
  /**
   * The unit of the detected amount of money entity, e.g. EUR, USD.
   * @readonly
   */
  unit?: string;
}

export interface Draft {
  /**
   * Date when the draft was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Date when the draft was updated. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Draft intent object.
   * @readonly
   */
  intents?: DraftIntents[];
  /**
   * Miner to which the draft belongs.
   * @readonly
   */
  miner?: Miner;
  /**
   * Draft name
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Draft topic object.
   * @readonly
   */
  topics?: DraftTopics[];
}

export interface DraftIntents {
  /**
   * Id for an intent.
   */
  id: string;
  /**
   * Name/Label for an intent.
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The utterances that are extracted for an Intent.
   */
  utterances: string[];
}

export interface DraftListing {
  entities?: Draft[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface DraftRequest {
  /**
   * Draft intent object.
   */
  intents?: DraftIntents[];
  /**
   * Draft topic object.
   */
  topics?: DraftTopicRequest[];
}

export interface DraftTopicRequest {
  /**
   * Id for a topic.
   */
  id: string;
  /**
   * Name/Label for a topic.
   */
  name: string;
  /**
   * The phrases that are extracted for a topic.
   */
  phrases: string[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface DraftTopics {
  /**
   * Number of conversations where a topic has occurred.
   * @readonly
   */
  conversationCount?: number;
  /**
   * Percentage of conversations where a topic has occurred.
   * @readonly
   */
  conversationPercent?: number;
  /**
   * Id for a topic.
   */
  id: string;
  /**
   * The miner to which the topic belongs.
   * @readonly
   */
  miner?: Miner;
  /**
   * Topic name.
   */
  name?: string;
  /**
   * Number of unique phrases (sub-utterances) where a topic has occurred.
   * @readonly
   */
  phraseCount?: number;
  /**
   * The phrases that are extracted for a topic.
   */
  phrases: string[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Number of unique utterances where a topic has occurred.
   * @readonly
   */
  utteranceCount?: number;
}

export interface IgnorePhrase {
  /**
   * Media Type for the entity (Optional)
   * Allowed values: Chat, Call, Message, Email
   */
  mediaType?: "Chat" | "Call" | "Message" | "Email";
  /**
   * Type of participant
   * Allowed values: Customer, Agent, Both
   */
  participant: "Customer" | "Agent" | "Both";
  /**
   * Text of the phrase to be ignored
   */
  text: string;
}

export interface IgnorePhrasesRequest {
  /**
   * List of phrases to be ignored
   */
  phrases: IgnorePhrase[];
}

export interface IgnorePhrasesResponse {
  /**
   * Number of phrases added in current request
   */
  addedPhrases: number;
  /**
   * Total number of phrases in current org
   */
  totalPhrases: number;
  /**
   * Number of phrases updated in current request
   */
  updatedPhrases: number;
}

export interface IgnoreTopic {
  /**
   * Media Type for the entity (Optional)
   * Allowed values: Chat, Call, Message, Email
   */
  mediaType?: "Chat" | "Call" | "Message" | "Email";
  /**
   * Type of participant
   * Allowed values: Customer, Agent, Both
   */
  participant: "Customer" | "Agent" | "Both";
  /**
   * Text of the topic to be ignored
   */
  text: string;
}

export interface IgnoreTopicsRequest {
  /**
   * List of topics to be ignored
   */
  topics: IgnoreTopic[];
}

export interface IgnoreTopicsResponse {
  /**
   * Number of topics added in current request
   */
  addedTopics: number;
  /**
   * Total number of topics in current org
   */
  totalTopics: number;
  /**
   * Number of topics updated in current request
   */
  updatedTopics: number;
}

export interface IgnoredMinedEntity {
  /**
   * Date when the ignored entity was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated: string;
  /**
   * Date when the ignored entity was last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified: string;
  /**
   * Unique identifier for the ignored entity
   */
  id: string;
  /**
   * Media Type for the entity (Optional)
   * Allowed values: Chat, Call, Message, Email
   */
  mediaType?: "Chat" | "Call" | "Message" | "Email";
  /**
   * Type of participant
   * Allowed values: Customer, Agent, Both
   */
  participant: "Customer" | "Agent" | "Both";
  /**
   * Text of the ignored entity
   */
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
  /**
   * Additional languages for intents
   */
  additionalLanguages?: Record<string, AdditionalLanguagesIntent>;
  /**
   * The description of the intent.
   */
  description?: string;
  /**
   * The references for the named entity used in this intent.This field is mutually exclusive with entityTypeBindings
   * @readonly
   */
  entityNameReferences?: string[];
  /**
   * The bindings for the named entity types used in this intent.This field is mutually exclusive with entityNameReferences and entities
   */
  entityTypeBindings?: NamedEntityTypeBinding[];
  /**
   * ID of the intent.
   * @readonly
   */
  id?: string;
  /**
   * The name of the intent.
   */
  name: string;
  /**
   * The utterances that act as training phrases for the intent.
   */
  utterances: NluUtterance[];
}

export interface IntentFeedback {
  /**
   * The assessment on the detection for feedback text.
   * Allowed values: Incorrect, Correct, Unknown, Disabled
   */
  assessment?: "Incorrect" | "Correct" | "Unknown" | "Disabled";
  /**
   * The collection of named entities detected.
   * @readonly
   */
  entities?: DetectedNamedEntity[];
  /**
   * The name of the detected intent.
   * @readonly
   */
  name?: string;
  /**
   * The probability of the detected intent.
   * @readonly
   */
  probability?: number;
}

export interface IntentReference {
  /**
   * ID of the intent.
   * @readonly
   */
  id?: string;
  /**
   * The name of the intent.
   */
  name: string;
}

export interface MinedIntentsListing {
  entities?: MinerIntent[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface Miner {
  /**
   * Flag to indicate whether data file to be mined was uploaded.
   * @readonly
   */
  conversationDataUploaded?: boolean;
  /**
   * Date till which the conversations need to be taken for mining. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   * @readonly
   */
  conversationsDateRangeEnd?: string;
  /**
   * Date from which the conversations need to be taken for mining. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   * @readonly
   */
  conversationsDateRangeStart?: string;
  /**
   * Number of conversations/transcripts fetched.
   * @readonly
   */
  conversationsFetchedCount?: number;
  /**
   * Number of conversations/recordings/transcripts that were found valid for mining purposes.
   * @readonly
   */
  conversationsValidCount?: number;
  /**
   * Date when the mining process was completed. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCompleted?: string;
  /**
   * Date when the miner was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Date when the miner was last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * Date when the miner started execution. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateTriggered?: string;
  /**
   * Error Information
   * @readonly
   */
  errorInfo?: MinerErrorInfo;
  /**
   * Number of intents or topics based on the miner type.
   * @readonly
   */
  getminedItemCount?: number;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Language Localization code.
   * Allowed values: en-us, en-gb, en-au, en-in, en-za, es-us, es-es, fr-fr, fr-ca, de-de, pt-pt, pt-br, it-it, nl-nl, de-ch, ja-jp, ko-kr, hi-in, ar-001, ar-ae, ar-bh, ar-eg, ar-il, ar-sa, ar-tn, da-dk, fi-fi, sv-se, nb-no, tr-tr, he-il, zu-za
   */
  language?: string;
  /**
   * Latest draft details of the miner.
   * @readonly
   */
  latestDraftVersion?: Draft;
  /**
   * Media type for filtering conversations.
   * Allowed values: Chat, Call, Message, Email
   * @readonly
   */
  mediaType?: "Chat" | "Call" | "Message" | "Email";
  /**
   * Mining message if present.
   * @readonly
   */
  message?: string;
  /**
   * Type of the miner, intent or topic.
   * Allowed values: Intent, Topic
   */
  minerType?: "Intent" | "Topic";
  /**
   * Chat Corpus Name.
   */
  name: string;
  /**
   * Type of the participant, either agent, customer or both.
   * Allowed values: Customer, Agent, Both
   * @readonly
   */
  participantType?: "Customer" | "Agent" | "Both";
  /**
   * List of queue IDs for filtering conversations.
   * @readonly
   */
  queueIds?: string[];
  /**
   * Flag to indicate whether seeding is supported for this miner.
   */
  seeding?: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Status of the miner.
   * Allowed values: NotStarted, FetchingConversationIds, ConversationIdsFetched, ConversationIdsFetchError, FetchingConversations, ConversationsFetched, ConversationsFetchError, Queued, QueuingError, MiningStarted, MaskingUtterances, MaskingError, ComputingAnalytics, ComputingAnalyticsError, MiningCompleted, MiningError, ModelValidationError, Deleted
   * @readonly
   */
  status?: string;
  /**
   * Warning Information
   * @readonly
   */
  warningInfo?: MinerErrorInfo;
}

export interface MinerErrorInfo {
  code?: string;
  message?: string;
  /**
   * Map of variables and params for the error message.
   */
  messageParams?: Record<string, Record<string, unknown>>;
  /**
   * Error message with params included.
   */
  messageWithParams?: string;
}

export interface MinerExecuteRequest {
  /**
   * End date for the date range to mine. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateEnd?: string;
  /**
   * Start date for the date range to mine. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateStart?: string;
  /**
   * Media type for filtering conversations.
   * Allowed values: Chat, Call, Message, Email
   */
  mediaType?: "Chat" | "Call" | "Message" | "Email";
  /**
   * Type of the participant, either agent, customer or both.
   * Allowed values: Customer, Agent, Both
   */
  participantType?: "Customer" | "Agent" | "Both";
  /**
   * List of queue IDs for filtering conversations.
   */
  queueIds?: string[];
  /**
   * Location of input conversations.
   */
  uploadKey?: string;
}

export interface MinerIntent {
  /**
   * Percentage of conversations belonging to the intent.
   */
  analyticVolumePercent?: number;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The miner to which the intent belongs.
   */
  miner?: Miner;
  /**
   * Intent name.
   */
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The utterances that are extracted for an Intent.
   */
  utterances?: Utterance[];
}

export interface MinerListing {
  entities?: Miner[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface MinerTopic {
  /**
   * Number of conversations where a topic has occurred.
   * @readonly
   */
  conversationCount?: number;
  /**
   * Percentage of conversations where a topic has occurred.
   * @readonly
   */
  conversationPercent?: number;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The miner to which the topic belongs.
   * @readonly
   */
  miner?: Miner;
  /**
   * Topic name.
   */
  name?: string;
  /**
   * Number of unique phrases (sub-utterances) where a topic has occurred.
   * @readonly
   */
  phraseCount?: number;
  /**
   * Phrases associated with a topic.
   */
  phrases?: TopicPhrase[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Number of unique utterances where a topic has occurred.
   * @readonly
   */
  utteranceCount?: number;
}

export interface MinerTopicPhrase {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Phrase name.
   */
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Topic associated with a phrase.
   */
  topic?: MinerTopic;
  /**
   * Number of utterances belonging to a phrase
   */
  utteranceCount?: number;
  /**
   * List of utterances related to a phrase.
   */
  utterances?: Utterance[];
}

export interface MinerTopicsListing {
  entities?: MinerTopic[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface NamedEntityAnnotation {
  /**
   * The name of the annotated named entity.
   */
  name: string;
}

export interface NamedEntityDefinition {
  /**
   * The name of the entity.
   */
  name: string;
  /**
   * The name of the entity type.
   */
  type: string;
}

export interface NamedEntityTypeBinding {
  /**
   * The name that this named entity type is bound to.
   */
  entityName: string;
  /**
   * The named entity type of the binding. It can be a built-in one such as builtin:number or a custom entity type such as BeverageType.
   */
  entityType: string;
}

export interface NamedEntityTypeDefinition {
  /**
   * Description of the of the named entity type.
   */
  description?: string;
  /**
   * The mechanism enabling detection of the named entity type.
   */
  mechanism: NamedEntityTypeMechanism;
  /**
   * The name of the entity type.
   */
  name: string;
}

export interface NamedEntityTypeItem {
  /**
   * Additional Language Synonyms for the given named entity value.
   */
  additionalLanguages?: Record<string, AdditionalLanguagesSynonyms>;
  /**
   * Synonyms for the given named entity value.
   */
  synonyms?: string[];
  /**
   * A value for an named entity type definition.
   */
  value: string;
}

export interface NamedEntityTypeMechanism {
  /**
   * Flag whether to allow for special characters during AI slot capture
   */
  allowSpecialChars?: boolean;
  /**
   * Examples for entity detection
   */
  examples?: NamedEntityTypeMechanismExample[];
  /**
   * The items that define the named entity type.
   */
  items: NamedEntityTypeItem[];
  /**
   * The maximum length of the entity resolved value
   */
  maxLength?: number;
  /**
   * The minimum length of the entity resolved value
   */
  minLength?: number;
  /**
   * Whether the named entity type is restricted to the items provided. Default: false
   */
  restricted?: boolean;
  /**
   * Subtype of detection mechanism
   * Allowed values: Alphanumeric, NumberSequence, FreeForm
   */
  subType?: "Alphanumeric" | "NumberSequence" | "FreeForm";
  /**
   * The type of the mechanism.
   * Allowed values: AI, DynamicDateTime, DynamicList, List, Regex, Unknown
   */
  type: "AI" | "DynamicDateTime" | "DynamicList" | "List" | "Regex" | "Unknown";
}

export interface NamedEntityTypeMechanismExample {
  /**
   * Resolved entity value
   */
  resolvedValue: string;
  /**
   * Example input text
   */
  text: string;
}

export interface NluConfusionMatrixColumn {
  /**
   * The name of the intent for the column.
   */
  name: string;
  /**
   * The confusion value between the intents
   */
  value: number;
}

export interface NluConfusionMatrixRow {
  /**
   * The columns of confusion matrix for the intent
   */
  columns: NluConfusionMatrixColumn[];
  /**
   * The name of the intent for the row.
   */
  name: string;
}

export interface NluDetectionContext {
  /**
   * Use this entity to restrict detection.
   */
  entity?: ContextEntity;
  /**
   * Restrict detection to this intent.
   */
  intent?: ContextIntent;
}

export interface NluDetectionInput {
  /**
   * Language of the version for multilingual detection, e.g. `en-us`, `de-de`
   */
  language?: string;
  /**
   * The text to perform NLU detection on.
   */
  text: string;
}

export interface NluDetectionOutput {
  /**
   * The detected dialog acts.
   * @readonly
   */
  dialogActs?: DetectedDialogAct[];
  /**
   * The detected intents.
   * @readonly
   */
  intents?: DetectedIntent[];
}

export interface NluDetectionRequest {
  /**
   * The context for the input to NLU detection.
   */
  context?: NluDetectionContext;
  /**
   * The input subject to NLU detection.
   */
  input: NluDetectionInput;
}

export interface NluDetectionResponse {
  input?: NluDetectionInput;
  output?: NluDetectionOutput;
  /**
   * The NLU domain version which performed the detection.
   * @readonly
   */
  version?: NluDomainVersion;
}

export interface NluDomain {
  /**
   * The date when the NLU domain was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The date when the NLU domain was updated. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The draft version of that NLU domain.
   * @readonly
   */
  draftVersion?: NluDomainVersionReference;
  /**
   * The version of the NLU engine to use.
   */
  engineVersion?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The language culture of the NLU domain, e.g. `en-us`, `de-de`.
   */
  language?: string;
  /**
   * The last published version of that NLU domain.
   * @readonly
   */
  lastPublishedVersion?: NluDomainVersionReference;
  /**
   * The name of the NLU domain.
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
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
  /**
   * The date when the NLU domain version was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The date when the NLU domain version was updated. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The date when the NLU domain version was published. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  datePublished?: string;
  /**
   * The date when the NLU domain version was trained. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateTrained?: string;
  /**
   * The description of the NLU domain version.
   */
  description?: string;
  /**
   * The NLU domain of the version.
   * @readonly
   */
  domain?: NluDomain;
  /**
   * The entities defined for this NLU domain version.This field is mutually exclusive with entityTypeBindings
   */
  entities?: NamedEntityDefinition[];
  /**
   * The entity types defined for this NLU domain version.
   */
  entityTypes?: NamedEntityTypeDefinition[];
  /**
   * The evaluation status of the NLU domain version.
   * Allowed values: Unevaluated, Evaluating, Evaluated, Error
   * @readonly
   */
  evaluationStatus?: "Unevaluated" | "Evaluating" | "Evaluated" | "Error";
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The intents defined for this NLU domain version.
   */
  intents?: IntentDefinition[];
  /**
   * The language that the NLU domain version supports.
   */
  language: string;
  /**
   * Map of language code to NLU domain version UUID for multilingual domains.
   * @readonly
   */
  languageVersions?: Record<string, string>;
  /**
   * Whether this NLU domain version has been published.
   * @readonly
   */
  published?: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The training status of the NLU domain version.
   * Allowed values: Untrained, Training, Trained, Error, Unknown
   * @readonly
   */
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
  /**
   * The confusion matrix for the Domain Version
   */
  confusionMatrix: NluConfusionMatrixRow[];
  /**
   * The quality report summary for the Domain Version
   */
  summary: NluQualityReportSummary;
  /**
   * The domain and version details of the quality report
   */
  version: NluDomainVersion;
}

export interface NluDomainVersionReference {
  /**
   * The NLU domain of the version.
   * @readonly
   */
  domain?: NluDomain;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The intents defined for this NLU domain version.
   */
  intents?: IntentReference[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface NluDomainVersionTrainingResponse {
  /**
   * A message indicating result of the action.
   * @readonly
   */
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
  /**
   * Detected intent of the utterance
   */
  intents: IntentFeedback[];
  /**
   * The language of the version to which feedback is linked, e.g. en-us, de-de
   */
  language?: string;
  /**
   * The feedback text.
   */
  text: string;
  /**
   * The domain version ID of the feedback.
   */
  versionId: string;
}

export interface NluFeedbackResponse {
  /**
   * The date when the feedback was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Detected intent of the utterance
   */
  intents?: IntentFeedback[];
  /**
   * The language of the version to which feedback is linked, e.g. en-us, de-de
   */
  language?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The feedback text.
   */
  text?: string;
  /**
   * The domain version of the feedback.
   * @readonly
   */
  version?: NluDomainVersion;
}

export interface NluOrganization {
  /**
   * The NLU limits defined for this Organization
   */
  limits?: Record<string, number>;
  /**
   * The list of Supported features for each languages for this Organization
   */
  supportedLanguagesInfo?: SupportedLanguagesInfoDefinition[];
}

export interface NluQualityReportSummary {
  /**
   * The list of metrics in the summary
   */
  metrics: NluQualityReportSummaryMetric[];
}

export interface NluQualityReportSummaryMetric {
  /**
   * The name of the metric. e.g. recall, f1_score
   */
  name: string;
  /**
   * The value of the metric
   */
  value: number;
}

export interface NluUtterance {
  /**
   * ID of the utterance.
   * @readonly
   */
  id?: string;
  /**
   * The list of segments that that constitute this utterance for the given intent.
   */
  segments: NluUtteranceSegment[];
  /**
   * The source of the utterance.
   * Allowed values: Generated, User
   */
  source?: "Generated" | "User";
}

export interface NluUtteranceSegment {
  /**
   * The entity annotation of the segment.
   */
  entity?: NamedEntityAnnotation;
  /**
   * The text of the segment.
   */
  text: string;
}

export interface RemoveEntitiesRequest {
  /**
   * List of entities to be removed
   */
  entities: RemoveEntity[];
}

export interface RemoveEntity {
  /**
   * Unique identifier of the entity to be removed
   */
  id: string;
}

export interface SupportedEntityTypeStatus {
  /**
   * The configuration status of restricted lists
   * Allowed values: All, Restricted, Unrestricted
   */
  listSlotType?: "All" | "Restricted" | "Unrestricted";
}

export interface SupportedLanguagesInfoDefinition {
  /**
   * The boolean status of if intent classification is supported in this language
   */
  intentClassification?: boolean;
  /**
   * The given supported Language
   */
  language?: string;
  /**
   * The language release status
   * Allowed values: EARLY_PREVIEW, PREVIEW, GA
   */
  status?: "EARLY_PREVIEW" | "PREVIEW" | "GA";
  /**
   * The configuration for the supported entity types
   */
  supportedEntityTypeConfiguration?: SupportedEntityTypeStatus;
  /**
   * The supported entity types for this language
   */
  supportedEntityTypes?: string[];
}

export interface TopicPhrase {
  id?: string;
  text?: string;
  utteranceCount?: number;
}

export interface Utterance {
  /**
   * Utterance text
   */
  utteranceText?: string;
}

/** Options for {@link deleteLanguageunderstandingDomain}. */
export interface deleteLanguageunderstandingDomainOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteLanguageunderstandingDomain calls the DELETE /api/v2/languageunderstanding/domains/{domainId} endpoint. Delete an NLU Domain.
 */
export declare function deleteLanguageunderstandingDomain(
  client: GenesysPKCEClient,
  domainId: string,
  options?: deleteLanguageunderstandingDomainOptions
): Promise<void>;

/** Options for {@link deleteLanguageunderstandingDomainFeedbackFeedbackId}. */
export interface deleteLanguageunderstandingDomainFeedbackFeedbackIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteLanguageunderstandingDomainFeedbackFeedbackId calls the DELETE /api/v2/languageunderstanding/domains/{domainId}/feedback/{feedbackId} endpoint. Delete the feedback on the NLU Domain Version.
 */
export declare function deleteLanguageunderstandingDomainFeedbackFeedbackId(
  client: GenesysPKCEClient,
  domainId: string,
  feedbackId: string,
  options?: deleteLanguageunderstandingDomainFeedbackFeedbackIdOptions
): Promise<void>;

/** Options for {@link deleteLanguageunderstandingDomainVersion}. */
export interface deleteLanguageunderstandingDomainVersionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteLanguageunderstandingDomainVersion calls the DELETE /api/v2/languageunderstanding/domains/{domainId}/versions/{domainVersionId} endpoint. Delete an NLU Domain Version
 */
export declare function deleteLanguageunderstandingDomainVersion(
  client: GenesysPKCEClient,
  domainId: string,
  domainVersionId: string,
  options?: deleteLanguageunderstandingDomainVersionOptions
): Promise<void>;

/** Options for {@link deleteLanguageunderstandingMiner}. */
export interface deleteLanguageunderstandingMinerOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteLanguageunderstandingMiner calls the DELETE /api/v2/languageunderstanding/miners/{minerId} endpoint. Delete a miner.
 */
export declare function deleteLanguageunderstandingMiner(
  client: GenesysPKCEClient,
  minerId: string,
  options?: deleteLanguageunderstandingMinerOptions
): Promise<void>;

/** Options for {@link deleteLanguageunderstandingMinerDraft}. */
export interface deleteLanguageunderstandingMinerDraftOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteLanguageunderstandingMinerDraft calls the DELETE /api/v2/languageunderstanding/miners/{minerId}/drafts/{draftId} endpoint. Delete a draft
 */
export declare function deleteLanguageunderstandingMinerDraft(
  client: GenesysPKCEClient,
  minerId: string,
  draftId: string,
  options?: deleteLanguageunderstandingMinerDraftOptions
): Promise<void>;

/** Options for {@link getLanguageunderstandingDomain}. */
export interface getLanguageunderstandingDomainOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLanguageunderstandingDomain calls the GET /api/v2/languageunderstanding/domains/{domainId} endpoint. Find an NLU Domain.
 */
export declare function getLanguageunderstandingDomain(
  client: GenesysPKCEClient,
  domainId: string,
  options?: getLanguageunderstandingDomainOptions
): Promise<NluDomain>;

/** Options for {@link getLanguageunderstandingDomainFeedback}. */
export interface getLanguageunderstandingDomainFeedbackOptions {
  /**
   * The top intent name to retrieve feedback for.
   */
  intentName?: string;
  /**
   * The top assessment to retrieve feedback for.
   * Allowed values: Incorrect, Correct, Unknown, Disabled
   */
  assessment?: "Incorrect" | "Correct" | "Unknown" | "Disabled";
  /**
   * Begin of time window as ISO-8601 date.
   */
  dateStart?: string;
  /**
   * End of time window as ISO-8601 date.
   */
  dateEnd?: string;
  /**
   * Whether to include soft-deleted items in the result.
   */
  includeDeleted?: boolean;
  /**
   * Whether to filter response based on the language, e.g. en-us, pt-br.
   */
  language?: string;
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Page size
   * Default: 25
   */
  pageSize?: number;
  /**
   * Enable Cursor Pagination
   * Default: false
   */
  enableCursorPagination?: boolean;
  /**
   * Include Training Utterances. By default they're included.
   * Default: true
   */
  includeTrainingUtterances?: boolean;
  /**
   * The cursor that points to the end of the set of entities that has been returned. This is considered only when enableCursorPagination=true
   */
  after?: string;
  /**
   * Fields and properties to get, comma-separated
   * Allowed values: version, dateCreated, text, intents
   */
  fields?: ("version" | "dateCreated" | "text" | "intents")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLanguageunderstandingDomainFeedback calls the GET /api/v2/languageunderstanding/domains/{domainId}/feedback endpoint. Get all feedback in the given NLU Domain Version.
 */
export declare function getLanguageunderstandingDomainFeedback(
  client: GenesysPKCEClient,
  domainId: string,
  options?: getLanguageunderstandingDomainFeedbackOptions
): Promise<NluFeedbackListing>;

/**
 * getLanguageunderstandingDomainFeedbackAllPages calls the GET /api/v2/languageunderstanding/domains/{domainId}/feedback endpoint for every page and returns all entities. Get all feedback in the given NLU Domain Version.
 */
export declare function getLanguageunderstandingDomainFeedbackAllPages(
  client: GenesysPKCEClient,
  domainId: string,
  options?: getLanguageunderstandingDomainFeedbackOptions
): Promise<NluFeedbackResponse[]>;

/** Options for {@link getLanguageunderstandingDomainFeedbackFeedbackId}. */
export interface getLanguageunderstandingDomainFeedbackFeedbackIdOptions {
  /**
   * Fields and properties to get, comma-separated
   * Allowed values: version, dateCreated, text, intents
   */
  fields?: ("version" | "dateCreated" | "text" | "intents")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLanguageunderstandingDomainFeedbackFeedbackId calls the GET /api/v2/languageunderstanding/domains/{domainId}/feedback/{feedbackId} endpoint. Find a Feedback
 */
export declare function getLanguageunderstandingDomainFeedbackFeedbackId(
  client: GenesysPKCEClient,
  domainId: string,
  feedbackId: string,
  options?: getLanguageunderstandingDomainFeedbackFeedbackIdOptions
): Promise<NluFeedbackResponse>;

/** Options for {@link getLanguageunderstandingDomainVersion}. */
export interface getLanguageunderstandingDomainVersionOptions {
  /**
   * Whether utterances for intent definition should be included when marshalling response.
   */
  includeUtterances?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLanguageunderstandingDomainVersion calls the GET /api/v2/languageunderstanding/domains/{domainId}/versions/{domainVersionId} endpoint. Find an NLU Domain Version.
 */
export declare function getLanguageunderstandingDomainVersion(
  client: GenesysPKCEClient,
  domainId: string,
  domainVersionId: string,
  options?: getLanguageunderstandingDomainVersionOptions
): Promise<NluDomainVersion>;

/** Options for {@link getLanguageunderstandingDomainVersionReport}. */
export interface getLanguageunderstandingDomainVersionReportOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLanguageunderstandingDomainVersionReport calls the GET /api/v2/languageunderstanding/domains/{domainId}/versions/{domainVersionId}/report endpoint. Retrieved quality report for the specified NLU Domain Version
 */
export declare function getLanguageunderstandingDomainVersionReport(
  client: GenesysPKCEClient,
  domainId: string,
  domainVersionId: string,
  options?: getLanguageunderstandingDomainVersionReportOptions
): Promise<NluDomainVersionQualityReport>;

/** Options for {@link getLanguageunderstandingDomainVersions}. */
export interface getLanguageunderstandingDomainVersionsOptions {
  /**
   * Whether utterances for intent definition should be included when marshalling response.
   */
  includeUtterances?: boolean;
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Page size
   * Default: 25
   */
  pageSize?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLanguageunderstandingDomainVersions calls the GET /api/v2/languageunderstanding/domains/{domainId}/versions endpoint. Get all NLU Domain Versions for a given Domain.
 */
export declare function getLanguageunderstandingDomainVersions(
  client: GenesysPKCEClient,
  domainId: string,
  options?: getLanguageunderstandingDomainVersionsOptions
): Promise<NluDomainVersionListing>;

/**
 * getLanguageunderstandingDomainVersionsAllPages calls the GET /api/v2/languageunderstanding/domains/{domainId}/versions endpoint for every page and returns all entities. Get all NLU Domain Versions for a given Domain.
 */
export declare function getLanguageunderstandingDomainVersionsAllPages(
  client: GenesysPKCEClient,
  domainId: string,
  options?: getLanguageunderstandingDomainVersionsOptions
): Promise<NluDomainVersion[]>;

/** Options for {@link getLanguageunderstandingDomains}. */
export interface getLanguageunderstandingDomainsOptions {
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Page size
   * Default: 25
   */
  pageSize?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLanguageunderstandingDomains calls the GET /api/v2/languageunderstanding/domains endpoint. Get all NLU Domains.
 */
export declare function getLanguageunderstandingDomains(
  client: GenesysPKCEClient,
  options?: getLanguageunderstandingDomainsOptions
): Promise<NluDomainListing>;

/**
 * getLanguageunderstandingDomainsAllPages calls the GET /api/v2/languageunderstanding/domains endpoint for every page and returns all entities. Get all NLU Domains.
 */
export declare function getLanguageunderstandingDomainsAllPages(
  client: GenesysPKCEClient,
  options?: getLanguageunderstandingDomainsOptions
): Promise<NluDomain[]>;

/** Options for {@link getLanguageunderstandingIgnorephrase}. */
export interface getLanguageunderstandingIgnorephraseOptions {
  /**
   * The page size for the listing. The max that will be returned is 200.
   * Default: 25
   */
  pageSize?: number;
  /**
   * The page number for the listing
   * Default: 1
   */
  pageNumber?: number;
  /**
   * The phrase text filter applied to the listing
   */
  text?: string;
  /**
   * The sort order for the listing
   * Allowed values: asc, desc
   * Default: desc
   */
  sortOrder?: "asc" | "desc";
  /**
   * The field to sort by for the listing
   * Allowed values: dateModified, text
   * Default: dateModified
   */
  sortBy?: "dateModified" | "text";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLanguageunderstandingIgnorephrase calls the GET /api/v2/languageunderstanding/ignorephrases/{languageCode} endpoint. Get list of all ignored phrases of the specified language code
 */
export declare function getLanguageunderstandingIgnorephrase(
  client: GenesysPKCEClient,
  languageCode: string,
  options?: getLanguageunderstandingIgnorephraseOptions
): Promise<IgnoredMinedPhraseListing>;

/**
 * getLanguageunderstandingIgnorephraseAllPages calls the GET /api/v2/languageunderstanding/ignorephrases/{languageCode} endpoint for every page and returns all entities. Get list of all ignored phrases of the specified language code
 */
export declare function getLanguageunderstandingIgnorephraseAllPages(
  client: GenesysPKCEClient,
  languageCode: string,
  options?: getLanguageunderstandingIgnorephraseOptions
): Promise<IgnoredMinedEntity[]>;

/** Options for {@link getLanguageunderstandingIgnoretopic}. */
export interface getLanguageunderstandingIgnoretopicOptions {
  /**
   * The page size for the listing. The max that will be returned is 200.
   * Default: 25
   */
  pageSize?: number;
  /**
   * The page number for the listing
   * Default: 1
   */
  pageNumber?: number;
  /**
   * The topic text filter applied to the listing
   */
  text?: string;
  /**
   * The sort order for the listing
   * Allowed values: asc, desc
   * Default: desc
   */
  sortOrder?: "asc" | "desc";
  /**
   * The field to sort by for the listing
   * Allowed values: dateModified, text
   * Default: dateModified
   */
  sortBy?: "dateModified" | "text";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLanguageunderstandingIgnoretopic calls the GET /api/v2/languageunderstanding/ignoretopics/{languageCode} endpoint. Get list of all ignored topics of the specified language code
 */
export declare function getLanguageunderstandingIgnoretopic(
  client: GenesysPKCEClient,
  languageCode: string,
  options?: getLanguageunderstandingIgnoretopicOptions
): Promise<IgnoredMinedTopicListing>;

/**
 * getLanguageunderstandingIgnoretopicAllPages calls the GET /api/v2/languageunderstanding/ignoretopics/{languageCode} endpoint for every page and returns all entities. Get list of all ignored topics of the specified language code
 */
export declare function getLanguageunderstandingIgnoretopicAllPages(
  client: GenesysPKCEClient,
  languageCode: string,
  options?: getLanguageunderstandingIgnoretopicOptions
): Promise<IgnoredMinedEntity[]>;

/** Options for {@link getLanguageunderstandingMiner}. */
export interface getLanguageunderstandingMinerOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLanguageunderstandingMiner calls the GET /api/v2/languageunderstanding/miners/{minerId} endpoint. Get information about a miner.
 */
export declare function getLanguageunderstandingMiner(
  client: GenesysPKCEClient,
  minerId: string,
  options?: getLanguageunderstandingMinerOptions
): Promise<Miner>;

/** Options for {@link getLanguageunderstandingMinerDraft}. */
export interface getLanguageunderstandingMinerDraftOptions {
  /**
   * Parameter to filter a specific intent.
   */
  draftIntentId?: string;
  /**
   * Parameter to filter a specific topic.
   */
  draftTopicId?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLanguageunderstandingMinerDraft calls the GET /api/v2/languageunderstanding/miners/{minerId}/drafts/{draftId} endpoint. Get information about a draft.
 */
export declare function getLanguageunderstandingMinerDraft(
  client: GenesysPKCEClient,
  minerId: string,
  draftId: string,
  options?: getLanguageunderstandingMinerDraftOptions
): Promise<Draft>;

/** Options for {@link getLanguageunderstandingMinerDrafts}. */
export interface getLanguageunderstandingMinerDraftsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLanguageunderstandingMinerDrafts calls the GET /api/v2/languageunderstanding/miners/{minerId}/drafts endpoint. Retrieve the list of drafts created.
 */
export declare function getLanguageunderstandingMinerDrafts(
  client: GenesysPKCEClient,
  minerId: string,
  options?: getLanguageunderstandingMinerDraftsOptions
): Promise<DraftListing>;

/** Options for {@link getLanguageunderstandingMinerIntent}. */
export interface getLanguageunderstandingMinerIntentOptions {
  /**
   * Option to fetch utterances
   * Allowed values: phrases, utterances
   */
  expand?: "phrases" | "utterances";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLanguageunderstandingMinerIntent calls the GET /api/v2/languageunderstanding/miners/{minerId}/intents/{intentId} endpoint. Get information about a mined intent
 */
export declare function getLanguageunderstandingMinerIntent(
  client: GenesysPKCEClient,
  minerId: string,
  intentId: string,
  options?: getLanguageunderstandingMinerIntentOptions
): Promise<MinerIntent>;

/** Options for {@link getLanguageunderstandingMinerIntents}. */
export interface getLanguageunderstandingMinerIntentsOptions {
  /**
   * Option to fetch utterances.
   * Allowed values: phrases, utterances
   */
  expand?: "phrases" | "utterances";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLanguageunderstandingMinerIntents calls the GET /api/v2/languageunderstanding/miners/{minerId}/intents endpoint. Retrieve a list of mined intents.
 */
export declare function getLanguageunderstandingMinerIntents(
  client: GenesysPKCEClient,
  minerId: string,
  options?: getLanguageunderstandingMinerIntentsOptions
): Promise<MinedIntentsListing>;

/** Options for {@link getLanguageunderstandingMinerTopic}. */
export interface getLanguageunderstandingMinerTopicOptions {
  /**
   * Option to fetch phrases
   * Allowed values: phrases, utterances
   */
  expand?: "phrases" | "utterances";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLanguageunderstandingMinerTopic calls the GET /api/v2/languageunderstanding/miners/{minerId}/topics/{topicId} endpoint. Retrieves details of a particular topic.
 */
export declare function getLanguageunderstandingMinerTopic(
  client: GenesysPKCEClient,
  minerId: string,
  topicId: string,
  options?: getLanguageunderstandingMinerTopicOptions
): Promise<MinerTopic>;

/** Options for {@link getLanguageunderstandingMinerTopicPhrase}. */
export interface getLanguageunderstandingMinerTopicPhraseOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLanguageunderstandingMinerTopicPhrase calls the GET /api/v2/languageunderstanding/miners/{minerId}/topics/{topicId}/phrases/{phraseId} endpoint. Retrieves utterances related to a phrase in a topic.
 */
export declare function getLanguageunderstandingMinerTopicPhrase(
  client: GenesysPKCEClient,
  minerId: string,
  topicId: string,
  phraseId: string,
  options?: getLanguageunderstandingMinerTopicPhraseOptions
): Promise<MinerTopicPhrase>;

/** Options for {@link getLanguageunderstandingMinerTopics}. */
export interface getLanguageunderstandingMinerTopicsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLanguageunderstandingMinerTopics calls the GET /api/v2/languageunderstanding/miners/{minerId}/topics endpoint. Retrieve a list of mined topics.
 */
export declare function getLanguageunderstandingMinerTopics(
  client: GenesysPKCEClient,
  minerId: string,
  options?: getLanguageunderstandingMinerTopicsOptions
): Promise<MinerTopicsListing>;

/** Options for {@link getLanguageunderstandingMiners}. */
export interface getLanguageunderstandingMinersOptions {
  /**
   * Type of miner, either intent or topic
   */
  minerType?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLanguageunderstandingMiners calls the GET /api/v2/languageunderstanding/miners endpoint. Retrieve the list of miners created.
 */
export declare function getLanguageunderstandingMiners(
  client: GenesysPKCEClient,
  options?: getLanguageunderstandingMinersOptions
): Promise<MinerListing>;

/** Options for {@link getLanguageunderstandingSettings}. */
export interface getLanguageunderstandingSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLanguageunderstandingSettings calls the GET /api/v2/languageunderstanding/settings endpoint. Get Organization Configuration
 */
export declare function getLanguageunderstandingSettings(
  client: GenesysPKCEClient,
  options?: getLanguageunderstandingSettingsOptions
): Promise<NluOrganization>;

/** Options for {@link patchLanguageunderstandingDomain}. */
export interface patchLanguageunderstandingDomainOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchLanguageunderstandingDomain calls the PATCH /api/v2/languageunderstanding/domains/{domainId} endpoint. Update an NLU Domain.
 */
export declare function patchLanguageunderstandingDomain(
  client: GenesysPKCEClient,
  domainId: string,
  body: NluDomain,
  options?: patchLanguageunderstandingDomainOptions
): Promise<NluDomain>;

/** Options for {@link patchLanguageunderstandingMinerDraft}. */
export interface patchLanguageunderstandingMinerDraftOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchLanguageunderstandingMinerDraft calls the PATCH /api/v2/languageunderstanding/miners/{minerId}/drafts/{draftId} endpoint. Save information for the draft. Either topic draft or intent draft should be sent.
 */
export declare function patchLanguageunderstandingMinerDraft(
  client: GenesysPKCEClient,
  minerId: string,
  draftId: string,
  body: DraftRequest,
  options?: patchLanguageunderstandingMinerDraftOptions
): Promise<Draft>;

/** Options for {@link postLanguageunderstandingDomainFeedback}. */
export interface postLanguageunderstandingDomainFeedbackOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postLanguageunderstandingDomainFeedback calls the POST /api/v2/languageunderstanding/domains/{domainId}/feedback endpoint. Create feedback for the NLU Domain Version.
 */
export declare function postLanguageunderstandingDomainFeedback(
  client: GenesysPKCEClient,
  domainId: string,
  body: NluFeedbackRequest,
  options?: postLanguageunderstandingDomainFeedbackOptions
): Promise<NluFeedbackResponse>;

/** Options for {@link postLanguageunderstandingDomainVersionDetect}. */
export interface postLanguageunderstandingDomainVersionDetectOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postLanguageunderstandingDomainVersionDetect calls the POST /api/v2/languageunderstanding/domains/{domainId}/versions/{domainVersionId}/detect endpoint. Detect intent, entities, etc. in the submitted text using the specified NLU domain version.
 */
export declare function postLanguageunderstandingDomainVersionDetect(
  client: GenesysPKCEClient,
  domainId: string,
  domainVersionId: string,
  body: NluDetectionRequest,
  options?: postLanguageunderstandingDomainVersionDetectOptions
): Promise<NluDetectionResponse>;

/** Options for {@link postLanguageunderstandingDomainVersionPublish}. */
export interface postLanguageunderstandingDomainVersionPublishOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postLanguageunderstandingDomainVersionPublish calls the POST /api/v2/languageunderstanding/domains/{domainId}/versions/{domainVersionId}/publish endpoint. Publish the draft NLU Domain Version.
 */
export declare function postLanguageunderstandingDomainVersionPublish(
  client: GenesysPKCEClient,
  domainId: string,
  domainVersionId: string,
  options?: postLanguageunderstandingDomainVersionPublishOptions
): Promise<NluDomainVersion>;

/** Options for {@link postLanguageunderstandingDomainVersionTrain}. */
export interface postLanguageunderstandingDomainVersionTrainOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postLanguageunderstandingDomainVersionTrain calls the POST /api/v2/languageunderstanding/domains/{domainId}/versions/{domainVersionId}/train endpoint. Train the draft NLU Domain Version.
 */
export declare function postLanguageunderstandingDomainVersionTrain(
  client: GenesysPKCEClient,
  domainId: string,
  domainVersionId: string,
  options?: postLanguageunderstandingDomainVersionTrainOptions
): Promise<NluDomainVersionTrainingResponse>;

/** Options for {@link postLanguageunderstandingDomainVersions}. */
export interface postLanguageunderstandingDomainVersionsOptions {
  /**
   * Whether utterances for intent definition should be included when marshalling response.
   */
  includeUtterances?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postLanguageunderstandingDomainVersions calls the POST /api/v2/languageunderstanding/domains/{domainId}/versions endpoint. Create an NLU Domain Version.
 */
export declare function postLanguageunderstandingDomainVersions(
  client: GenesysPKCEClient,
  domainId: string,
  body: NluDomainVersion,
  options?: postLanguageunderstandingDomainVersionsOptions
): Promise<NluDomainVersion>;

/** Options for {@link postLanguageunderstandingDomains}. */
export interface postLanguageunderstandingDomainsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postLanguageunderstandingDomains calls the POST /api/v2/languageunderstanding/domains endpoint. Create an NLU Domain.
 */
export declare function postLanguageunderstandingDomains(
  client: GenesysPKCEClient,
  body: NluDomain,
  options?: postLanguageunderstandingDomainsOptions
): Promise<NluDomain>;

/** Options for {@link postLanguageunderstandingIgnorephrase}. */
export interface postLanguageunderstandingIgnorephraseOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postLanguageunderstandingIgnorephrase calls the POST /api/v2/languageunderstanding/ignorephrases/{languageCode} endpoint. Add phrases to the ignored phrases list
 */
export declare function postLanguageunderstandingIgnorephrase(
  client: GenesysPKCEClient,
  languageCode: string,
  body: IgnorePhrasesRequest,
  options?: postLanguageunderstandingIgnorephraseOptions
): Promise<IgnorePhrasesResponse>;

/** Options for {@link postLanguageunderstandingIgnorephraseRemove}. */
export interface postLanguageunderstandingIgnorephraseRemoveOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postLanguageunderstandingIgnorephraseRemove calls the POST /api/v2/languageunderstanding/ignorephrases/{languageCode}/remove endpoint. Delete ignored phrases
 */
export declare function postLanguageunderstandingIgnorephraseRemove(
  client: GenesysPKCEClient,
  languageCode: string,
  body: RemoveEntitiesRequest,
  options?: postLanguageunderstandingIgnorephraseRemoveOptions
): Promise<void>;

/** Options for {@link postLanguageunderstandingIgnoretopic}. */
export interface postLanguageunderstandingIgnoretopicOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postLanguageunderstandingIgnoretopic calls the POST /api/v2/languageunderstanding/ignoretopics/{languageCode} endpoint. Add topics to the ignored topics list
 */
export declare function postLanguageunderstandingIgnoretopic(
  client: GenesysPKCEClient,
  languageCode: string,
  body: IgnoreTopicsRequest,
  options?: postLanguageunderstandingIgnoretopicOptions
): Promise<IgnoreTopicsResponse>;

/** Options for {@link postLanguageunderstandingIgnoretopicRemove}. */
export interface postLanguageunderstandingIgnoretopicRemoveOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postLanguageunderstandingIgnoretopicRemove calls the POST /api/v2/languageunderstanding/ignoretopics/{languageCode}/remove endpoint. Delete ignored topics
 */
export declare function postLanguageunderstandingIgnoretopicRemove(
  client: GenesysPKCEClient,
  languageCode: string,
  body: RemoveEntitiesRequest,
  options?: postLanguageunderstandingIgnoretopicRemoveOptions
): Promise<void>;

/** Options for {@link postLanguageunderstandingMinerDrafts}. */
export interface postLanguageunderstandingMinerDraftsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postLanguageunderstandingMinerDrafts calls the POST /api/v2/languageunderstanding/miners/{minerId}/drafts endpoint. Create a new draft resource.
 */
export declare function postLanguageunderstandingMinerDrafts(
  client: GenesysPKCEClient,
  minerId: string,
  body: Draft,
  options?: postLanguageunderstandingMinerDraftsOptions
): Promise<Draft>;

/** Options for {@link postLanguageunderstandingMinerExecute}. */
export interface postLanguageunderstandingMinerExecuteOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postLanguageunderstandingMinerExecute calls the POST /api/v2/languageunderstanding/miners/{minerId}/execute endpoint. Start the mining process. Specify date range pair with mediaType, queueIds, participantType for mining data from Genesys Cloud. Specify only uploadKey for mining through an external file.
 */
export declare function postLanguageunderstandingMinerExecute(
  client: GenesysPKCEClient,
  minerId: string,
  body: MinerExecuteRequest,
  options?: postLanguageunderstandingMinerExecuteOptions
): Promise<Miner>;

/** Options for {@link postLanguageunderstandingMiners}. */
export interface postLanguageunderstandingMinersOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postLanguageunderstandingMiners calls the POST /api/v2/languageunderstanding/miners endpoint. Create a unique miner.
 */
export declare function postLanguageunderstandingMiners(
  client: GenesysPKCEClient,
  body: Miner,
  options?: postLanguageunderstandingMinersOptions
): Promise<Miner>;

/** Options for {@link putLanguageunderstandingDomainVersion}. */
export interface putLanguageunderstandingDomainVersionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putLanguageunderstandingDomainVersion calls the PUT /api/v2/languageunderstanding/domains/{domainId}/versions/{domainVersionId} endpoint. Update an NLU Domain Version.
 */
export declare function putLanguageunderstandingDomainVersion(
  client: GenesysPKCEClient,
  domainId: string,
  domainVersionId: string,
  body: NluDomainVersion,
  options?: putLanguageunderstandingDomainVersionOptions
): Promise<NluDomainVersion>;

