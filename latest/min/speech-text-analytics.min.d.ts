import type { GenesysPKCEClient } from './client.min.js';

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface BaseProgramEntity {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface BaseTopicEntitiy {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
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
  /**
   * A collection of conditions joined together by logical operation to provide more refined filtering of conversations
   */
  criteria: Operand;
  /**
   * The description of the category
   */
  description?: string;
  /**
   * The type of interaction the category will apply to
   * Allowed values: Voice, Digital, All
   */
  interactionType: "Voice" | "Digital" | "All";
  /**
   * The name of the category
   */
  name: string;
}

export interface CommunicationTranslation {
  /**
   * Communication Id
   */
  communicationId: string;
  /**
   * List of translated transcripts
   */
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
  /**
   * A collection of conditions joined together by logical operation to provide more refined filtering of conversations
   */
  criteria?: Operand;
  /**
   * The description of the category
   */
  description?: string;
  /**
   * The id of the category
   */
  id?: string;
  /**
   * The type of interaction the category will apply to
   * Allowed values: Voice, Digital, All
   */
  interactionType?: "Voice" | "Digital" | "All";
  /**
   * The name of the category
   */
  name?: string;
}

export interface ConversationInsight {
  /**
   * Reasoning for the given insight
   */
  description?: string;
  /**
   * The outcome of a given resolution insight
   */
  outcome?: string;
  /**
   * The reason for contact, resolution for the interaction, or follow-up action item
   */
  title?: string;
  /**
   * The type of insight
   * Allowed values: Reason, Resolution, ActionItem
   */
  type?: "Reason" | "Resolution" | "ActionItem";
}

export interface ConversationMetrics {
  /**
   * The Conversation Reference
   */
  conversation?: AddressableEntityRef;
  /**
   * The Empathy Scores
   */
  empathyScores?: EmpathyScore[];
  /**
   * The Participant Metrics
   */
  participantMetrics?: ParticipantMetrics;
  /**
   * The Sentiment Score
   */
  sentimentScore?: number;
  /**
   * The Sentiment Trend
   */
  sentimentTrend?: number;
  /**
   * The Sentiment Trend Class
   * Allowed values: NotCalculated, Declining, SlightlyDeclining, NoChange, SlightlyImproving, Improving
   */
  sentimentTrendClass?: "NotCalculated" | "Declining" | "SlightlyDeclining" | "NoChange" | "SlightlyImproving" | "Improving";
}

export interface CreateReprocessJobRequest {
  /**
   * The end date for the search criteria. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateEnd: string;
  /**
   * The start date for the search criteria. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateStart: string;
  /**
   * The description of the job.
   */
  description?: string;
  /**
   * The dialects to filter by the conversations.
   */
  dialects?: string[];
  /**
   * The types of conversations to reprocess.
   */
  mediaTypes: string[];
  /**
   * The name given for the job.
   */
  name: string;
  /**
   * A list of program IDs to filter conversations by.
   */
  programs: string[];
}

export interface DeleteProgramResponse {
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
  topicLinksJob?: AddressableEntityRef;
}

export interface DictionaryFeedback {
  /**
   * A weighted value assigned to a phrase. The higher the value, the higher the likelihood that the system will choose the word or phrase from the possible alternatives. Boost range is from 1.0 to 10.0. Default is 2.0
   */
  boostValue?: number;
  /**
   * The Id of the user who created the dictionary feedback
   * @readonly
   */
  createdBy?: UserReference;
  /**
   * The Timestamp when dictionary feedback created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The Timestamp when dictionary feedback modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The dialect for the given term, dialect format is {language}-{country} where language follows ISO 639-1 standard and country follows ISO 3166-1 alpha 2 standard
   */
  dialect: string;
  /**
   * The display name for the dictionary feedback.
   */
  displayAs?: string;
  /**
   * A list of at least 3 and up to 20 unique phrases that are example usage of the term. This field is only valid for Genesys transcription engine. Not applicable for English and Spanish dialects
   */
  examplePhrases?: DictionaryFeedbackExamplePhrase[];
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The reason the dictionary feedback is invalid
   * @readonly
   */
  invalidReason?: string;
  /**
   * The Id of the user who modified the dictionary feedback
   * @readonly
   */
  modifiedBy?: UserReference;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * A list of up to 10 terms that give examples of how the term sounds. This field is only valid for Genesys transcription engine.
   */
  soundsLike?: string[];
  /**
   * The source of the given dictionary feedback
   * Allowed values: Manual
   * @readonly
   */
  source?: "Manual";
  /**
   * The status of the dictionary feedback
   * Allowed values: Active, Pending, Failed, Saved, Invalid
   * @readonly
   */
  status?: "Active" | "Pending" | "Failed" | "Saved" | "Invalid";
  /**
   * The dictionary term which needs to be added to dictionary feedback system
   */
  term: string;
  /**
   * The transcription engine for the dictionary feedback. Only returned when GenesysExtended feature is enabled.
   * Allowed values: Genesys, GenesysExtended
   */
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
  /**
   * The Example Phrase text. At least 3 words and up to 20 words
   */
  phrase: string;
  /**
   * The source of the given Example Phrase
   * Allowed values: Manual
   */
  source?: "Manual";
}

export interface EmpathyScore {
  /**
   * Empathy score of the agent involved in the conversation
   */
  score?: number;
  /**
   * UserId of the agent involved in the conversation
   */
  userId?: string;
}

export interface EngineIntegration {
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

export interface EntityListing {
  entities?: Record<string, unknown>[];
}

export interface GenAIPhrasesJob {
  /**
   * list of phrases generated by GenAI
   */
  aiGeneratedPhrases?: string[];
  createdBy?: AddressableEntityRef;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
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
   * Allowed values: Running, Completed, Failed
   */
  state?: "Running" | "Completed" | "Failed";
}

export interface GenAIPhrasesJobRequest {
  /**
   * topic used for phrases generation by GenAI
   */
  topic: GenAIPhrasesJobTopic;
}

export interface GenAIPhrasesJobTopic {
  /**
   * The topic description
   */
  description?: string;
  /**
   * The topic dialect
   */
  dialect: string;
  /**
   * The topic name
   */
  name: string;
  /**
   * Existing phrases for the topic
   */
  phrases?: string[];
}

export interface GenAIPhrasesJobs {
  action?: string;
  createdBy?: AddressableEntityRef;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * Allowed values: TOPIC, PROGRAM, PROGRAM_TOPIC_LINK, TOPIC_PHRASE
   */
  entityType?: "TOPIC" | "PROGRAM" | "PROGRAM_TOPIC_LINK" | "TOPIC_PHRASE";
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
   * Allowed values: Running, Completed, Failed
   */
  state?: "Running" | "Completed" | "Failed";
}

export interface GeneralProgramJob {
  createdBy?: AddressableEntityRef;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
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
   * Allowed values: Running, Completed, Failed
   */
  state?: "Running" | "Completed" | "Failed";
}

export interface GeneralProgramJobRequest {
  /**
   * The dialect of the topics to link with the general program, dialect format is {language}-{country} where language follows ISO 639-1 standard and country follows ISO 3166-1 alpha 2 standard
   * Allowed values: ar-001, ar-AE, ar-BH, ar-EG, ar-IL, ar-SA, ar-TN, da-DK, de-CH, de-DE, en-AU, en-GB, en-HK, en-IE, en-IN, en-NZ, en-SG, en-US, en-ZA, es-ES, es-US, fi-FI, fr-CA, fr-FR, he-IL, hi-IN, it-IT, ja-JP, ko-KR, nb-NO, nl-NL, pl-PL, pt-BR, pt-PT, sv-SE, tr-TR, zh-CN, zh-HK, zh-TW, zu-ZA
   */
  dialect: string;
  /**
   * The mode to use for the general program job, default value is Skip
   * Allowed values: Skip, Merge, ReplaceMerge
   */
  mode?: "Skip" | "Merge" | "ReplaceMerge";
}

export interface GeneralTopic {
  name?: string;
}

export interface GeneralTopicsEntityListing {
  entities?: GeneralTopic[];
}

export interface InfixOperator {
  /**
   * Dictates when the following operand should occur relative to current operand
   */
  operatorPosition?: OperatorPosition;
  /**
   * The logical operation that is applied on the operand against the following operand
   * Allowed values: Or, And, Near
   */
  operatorType: "Or" | "And" | "Near";
}

export interface InsightsSettingsRequest {
  /**
   * The AI Insights setting
   */
  enabled: boolean;
}

export interface ListedDictionaryFeedback {
  /**
   * A weighted value assigned to a phrase. The higher the value, the higher the likelihood that the system will choose the word or phrase from the possible alternatives. Boost range is from 1.0 to 10.0. Default is 2.0
   */
  boostValue?: number;
  /**
   * The Id of the user who created the dictionary feedback
   * @readonly
   */
  createdBy?: UserReference;
  /**
   * The Timestamp when dictionary feedback created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The Timestamp when dictionary feedback modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The dialect for the given term, dialect format is {language}-{country} where language follows ISO 639-1 standard and country follows ISO 3166-1 alpha 2 standard
   */
  dialect: string;
  /**
   * The display name for the dictionary feedback.
   */
  displayAs?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The reason the dictionary feedback is invalid
   * @readonly
   */
  invalidReason?: string;
  /**
   * The Id of the user who modified the dictionary feedback
   * @readonly
   */
  modifiedBy?: UserReference;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The source of the given dictionary feedback
   * Allowed values: Manual
   * @readonly
   */
  source?: "Manual";
  /**
   * The status of the dictionary feedback
   * Allowed values: Active, Pending, Failed, Saved, Invalid
   * @readonly
   */
  status?: "Active" | "Pending" | "Failed" | "Saved" | "Invalid";
  /**
   * The dictionary term which needs to be added to dictionary feedback system
   */
  term: string;
  /**
   * The transcription engine for the dictionary feedback. Only returned when GenesysExtended feature is enabled.
   * Allowed values: Genesys, GenesysExtended
   */
  transcriptionEngine?: "Genesys" | "GenesysExtended";
}

export interface ListedProgram {
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  description?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  modifiedBy?: AddressableEntityRef;
  name?: string;
  published?: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  tags?: string[];
  topicsCount?: number;
}

export interface ListedTopic {
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  description?: string;
  dialect?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Allowed values: Lexical, Semantic
   */
  matchingType?: "Lexical" | "Semantic";
  modifiedBy?: AddressableEntityRef;
  name?: string;
  /**
   * Allowed values: External, Internal, All
   */
  participants?: "External" | "Internal" | "All";
  phrasesCount?: number;
  programsCount?: number;
  published?: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The topic strictness, default value is 72
   */
  strictness?: number;
  tags?: string[];
}

export interface Operand {
  /**
   * Dictates when the operand must occur in a digital interaction
   */
  digitalWordsPosition?: OperandPosition;
  /**
   * Defines a logical operation that is applied on the current operand, against the following operand
   */
  infixOperator?: InfixOperator;
  /**
   * Applies a NOT modifier to the operand group
   */
  inverted?: boolean;
  /**
   * The minimum number of occurrences of the defined operand type
   */
  occurrence?: number;
  /**
   * Contains a new level of operands
   */
  operands?: Operand[];
  /**
   * Filter interaction by word(s)
   */
  term?: Term;
  /**
   * Filter interaction by topic ID
   */
  topicId?: string;
  /**
   * The Operand type of the category
   * Allowed values: Term, Topic, OperandGroup
   */
  type: "Term" | "Topic" | "OperandGroup";
  /**
   * Dictates when the operand must occur in a voice interaction
   */
  voiceSecondsPosition?: OperandPosition;
}

export interface OperandPosition {
  /**
   * Dictates ending position directionality
   * Allowed values: FromStart, FromEnd
   */
  endingPositionDirection?: "FromStart" | "FromEnd";
  /**
   * Defines ending point of a position range - number of seconds or words from the start or from the end of the interaction
   */
  endingPositionValue?: number;
  /**
   * Dictates starting position directionality
   * Allowed values: FromStart, FromEnd
   */
  startingPositionDirection?: "FromStart" | "FromEnd";
  /**
   * Defines starting point of a position range - number of seconds or words from the start or from the end of the interaction
   */
  startingPositionValue?: number;
}

export interface OperatorPosition {
  /**
   * Number of words (for digital interactions) from operand match
   */
  digitalWordsPosition?: number;
  /**
   * Number of seconds (for voice interactions) from operand match
   */
  voiceSecondsPosition?: number;
}

export interface ParticipantMetrics {
  /**
   * Percentage of ACD duration in the conversation
   */
  acdDurationPercentage?: number;
  /**
   * Percentage of Agent duration in the conversation
   */
  agentDurationPercentage?: number;
  /**
   * Percentage of Customer duration in the conversation
   */
  customerDurationPercentage?: number;
  /**
   * Percentage of IVR duration in the conversation
   */
  ivrDurationPercentage?: number;
  /**
   * Percentage of Other events duration in the conversation
   */
  otherDurationPercentage?: number;
  /**
   * Number of Overtalks in the conversation
   */
  overtalkCount?: number;
  /**
   * Percentage of Overtalk duration in the conversation
   */
  overtalkDurationPercentage?: number;
  /**
   * Percentage of Silence duration in the conversation
   */
  silenceDurationPercentage?: number;
}

export interface Phrase {
  /**
   * Indicates whether the phrase is AI generated
   */
  isAIGenerated?: boolean;
  /**
   * The phrase sentiment, default value is Unspecified. Note: Sentiment value for phrases is currently not in use and has no impact to the system.
   * Allowed values: Unspecified, Positive, Neutral, Negative
   */
  sentiment?: "Unspecified" | "Positive" | "Neutral" | "Negative";
  /**
   * The phrase strictness, default value is null
   */
  strictness?: number;
  /**
   * The phrase text
   */
  text: string;
}

export interface PhraseTranslation {
  /**
   * Purpose of the participant associated with the phrase
   */
  participantPurpose: string;
  /**
   * Epoch start time of the phrase
   */
  startTimeMs: number;
  /**
   * Translation of the phrase
   */
  translatedText: string;
}

export interface ProcessingSettingsRequest {
  /**
   * Whether agent empathy analysis is enabled for the program
   */
  agentEmpathyAnalysisEnabled?: boolean;
  /**
   * Whether sentiment analysis is enabled for the program
   */
  sentimentAnalysisEnabled?: boolean;
}

export interface Program {
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  datePublished?: string;
  description?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  modifiedBy?: AddressableEntityRef;
  name?: string;
  published?: boolean;
  publishedBy?: AddressableEntityRef;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  tags?: string[];
  topicLinksJob?: AddressableEntityRef;
  topics?: BaseTopicEntitiy[];
}

export interface ProgramInsightsSettings {
  /**
   * The program AI Insights settings
   */
  enabled?: boolean;
  /**
   * The ID of the program
   */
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
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  programs?: BaseProgramEntity[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Allowed values: Running, Completed, Failed
   */
  state?: "Running" | "Completed" | "Failed";
}

export interface ProgramJobRequest {
  /**
   * The ids of the programs used for this job
   */
  programIds: string[];
}

export interface ProgramMappingsRequest {
  /**
   * The program flows
   */
  flowIds: string[];
  /**
   * The program queues
   */
  queueIds: string[];
}

export interface ProgramProcessingSettings {
  /**
   * Whether agent empathy analysis is enabled for the program
   */
  agentEmpathyAnalysisEnabled?: boolean;
  /**
   * The ID of the program
   */
  program?: BaseProgramEntity;
  /**
   * Whether sentiment analysis is enabled for the program
   */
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
  /**
   * Whether agent empathy analysis is enabled for the program
   */
  agentEmpathyAnalysisEnabled?: boolean;
  /**
   * The ID of the program
   */
  program?: BaseProgramEntity;
  /**
   * Whether sentiment analysis is enabled for the program
   */
  sentimentAnalysisEnabled?: boolean;
}

export interface ProgramRequest {
  /**
   * The program description
   */
  description?: string;
  /**
   * The program name
   */
  name: string;
  /**
   * The program tags
   */
  tags?: string[];
  /**
   * The ids of topics associated to the program
   */
  topicIds?: string[];
}

export interface ProgramTopicLinksJob {
  createdBy?: AddressableEntityRef;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  programId?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Allowed values: Running, Completed, Failed
   */
  state?: "Running" | "Completed" | "Failed";
}

export interface ProgramTranscriptionEngine {
  dialects?: string[];
  /**
   * Allowed values: Genesys, GenesysExtended, TranscriptionConnector
   */
  engine?: "Genesys" | "GenesysExtended" | "TranscriptionConnector";
  engineIntegration?: EngineIntegration;
}

export interface ProgramTranscriptionEngines {
  /**
   * The last modified date of the record. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The user last modified the record
   */
  modifiedBy?: AddressableEntityRef;
  /**
   * The ID of the program
   */
  program?: BaseProgramEntity;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The program transcription engine settings
   */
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
  /**
   * The total number of queued jobs.
   */
  queueTotal: number;
  selfUri?: string;
  total?: number;
}

export interface ReprocessJobResponse {
  /**
   * The user who created the job.
   */
  createdBy: AddressableEntityRef;
  /**
   * The date the job was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated: string;
  /**
   * The date at which the reprocessing should end. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateEnd: string;
  /**
   * The date from which the reprocessing should begin. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateStart: string;
  /**
   * The description of the job.
   */
  description?: string;
  /**
   * Language dialects used to filter interactions.
   */
  dialects?: string[];
  /**
   * The amount of failed interactions.
   */
  failedInteractionsCount: number;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The status of the job.
   * Allowed values: Queued, InProgress, Completed, Failed
   */
  jobStatus: "Queued" | "InProgress" | "Completed" | "Failed";
  /**
   * Media types used to filter interactions.
   */
  mediaTypes: string[];
  name?: string;
  /**
   * The amount of interactions successfully reprocessed.
   */
  processedInteractionsCount: number;
  /**
   * The mapped programs to be included in the job.
   */
  programs: string[];
  /**
   * The position of the job in the queued jobs.
   */
  queueOrder?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The amount of interactions in the job.
   */
  totalInteractionsCount?: number;
}

export interface SegmentUrl {
  /**
   * The Recording Reference
   */
  recording?: AddressableEntityRef;
  /**
   * The pre-signed S3 URL of the transcript
   */
  url?: string;
}

export interface SentimentData {
  /**
   * The sentiment insights extracted from the conversation
   */
  insights?: SentimentInsights;
  /**
   * The media type of the conversation
   * Allowed values: Unknown, Message, Call, Email, Chat
   */
  mediaType?: "Unknown" | "Message" | "Call" | "Email" | "Chat";
  /**
   * The overall sentiment score of the conversation
   */
  score?: number;
  /**
   * The sentiment of each customer phrase in the conversation
   */
  sentiments?: SentimentItem[];
  /**
   * The sentiment trend of the conversation
   */
  trend?: number;
  /**
   * The classification of the sentiment trend
   * Allowed values: NotCalculated, Declining, SlightlyDeclining, NoChange, SlightlyImproving, Improving
   */
  trendClass?: "NotCalculated" | "Declining" | "SlightlyDeclining" | "NoChange" | "SlightlyImproving" | "Improving";
}

export interface SentimentFeedback {
  /**
   * The Id of user who created the sentiment feedback
   * @readonly
   */
  createdBy?: AddressableEntityRef;
  /**
   * The Timestamp when sentiment feedback created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The dialect for the given phrase, dialect format is {language}-{country} where language follows ISO 639-1 standard and country follows ISO 3166-1 alpha 2 standard
   */
  dialect: string;
  /**
   * The sentiment feedback value for the given phrase
   * Allowed values: Neutral, Positive, Negative
   */
  feedbackValue: "Neutral" | "Positive" | "Negative";
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The phrase for which sentiment feedback is provided
   */
  phrase: string;
}

export interface SentimentFeedbackEntityListing {
  entities?: SentimentFeedback[];
}

export interface SentimentInsightEntry {
  /**
   * A short description of the insight
   */
  description: string;
  /**
   * The title given to the insight
   */
  title: string;
}

export interface SentimentInsights {
  /**
   * The reasons for negative sentiment found in the conversation
   */
  negativeSentimentReasons?: SentimentInsightEntry[];
  /**
   * The reasons for positive sentiment found in the conversation
   */
  positiveSentimentReasons?: SentimentInsightEntry[];
}

export interface SentimentItem {
  /**
   * The duration of the phrase
   */
  duration?: SentimentItemDuration;
  /**
   * The offset of the phrase within the transcript
   */
  offset?: SentimentItemOffset;
  /**
   * The phrase text
   */
  phrase?: string;
  /**
   * The sentiment score of the phrase
   */
  score?: number;
  /**
   * The start time of the phrase in milliseconds
   */
  startTimeMs?: number;
  /**
   * The ID of the transcript the phrase belongs to
   */
  transcriptId?: string;
  /**
   * The part of the email the phrase belongs to. Only set for email interactions, null otherwise
   * Allowed values: Body, Subject
   */
  type?: "Body" | "Subject";
}

export interface SentimentItemDuration {
  /**
   * The characters count of the phrase
   */
  characterCount?: number;
  /**
   * The duration of the phrase in milliseconds
   */
  milliseconds?: number;
  /**
   * The words count of the phrase
   */
  wordCount?: number;
}

export interface SentimentItemOffset {
  /**
   * The offset of the phrase from the start of the transcript in characters
   */
  characterCount?: number;
  /**
   * The offset of the phrase from the start of the transcript in words
   */
  wordCount?: number;
}

export interface SpeechTextAnalyticsConversationSummary {
  /**
   * The id of the agent associated with the summary
   */
  agentId?: string;
  /**
   * The id of the communication associated with this summary
   */
  communicationId?: string;
  /**
   * Timestamp of when the summary was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Indicates whether or not the summary was generated by AI
   */
  generated?: boolean;
  /**
   * Insights of the conversation
   */
  insights?: ConversationInsight[];
  /**
   * The summary labels
   */
  labels?: SpeechTextAnalyticsSummaryLabel[];
  /**
   * Language of the summary
   */
  language?: string;
  /**
   * The media type of the associated interaction
   * Allowed values: Unknown, Message, Call, Email
   */
  mediaType?: "Unknown" | "Message" | "Call" | "Email";
  /**
   * The id of the source (program, agent assistant, or flow) from which summarization is triggered
   */
  sourceId?: string;
  /**
   * A summarization of the conversation transcription
   */
  summary?: string;
  /**
   * The id of the summary
   */
  summaryId?: string;
  /**
   * The type of summary
   * Allowed values: Conversation, Agent, VirtualAgent
   */
  summaryType?: "Conversation" | "Agent" | "VirtualAgent";
}

export interface SpeechTextAnalyticsConversationSummaryListing {
  entities?: SpeechTextAnalyticsConversationSummary[];
}

export interface SpeechTextAnalyticsSettingsRequest {
  /**
   * Setting to enable/disable Agent Empathy setting
   */
  agentEmpathyEnabled?: boolean;
  /**
   * Setting to choose name for the default program for topic detection
   */
  defaultProgramId?: string;
  /**
   * Setting to choose expected dialects
   */
  expectedDialects?: string[];
  /**
   * Setting to enable/disable text analytics
   */
  textAnalyticsEnabled?: boolean;
}

export interface SpeechTextAnalyticsSettingsResponse {
  /**
   * Setting to enable/disable Agent Empathy setting
   */
  agentEmpathyEnabled?: boolean;
  /**
   * Setting to choose name for the default program for topic detection
   */
  defaultProgram?: AddressableEntityRef;
  /**
   * Setting to choose expected dialects
   */
  expectedDialects?: string[];
  /**
   * Setting to enable/disable text analytics
   */
  textAnalyticsEnabled?: boolean;
}

export interface SpeechTextAnalyticsSummaryLabel {
  /**
   * The label description
   */
  description?: string;
  /**
   * The label name
   */
  name?: string;
  /**
   * The type of the label
   * Allowed values: Unknown, CustomerSetting
   */
  type?: "Unknown" | "CustomerSetting";
}

export interface StaCategory {
  /**
   * The user who created the record
   */
  createdBy?: AddressableEntityRef;
  /**
   * A collection of conditions joined together by logical operation to provide more refined filtering of conversations
   */
  criteria: Operand;
  /**
   * The creation date of the record. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * The last modified date of the record. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The description of the category
   */
  description?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The type of interaction the category will apply to
   * Allowed values: Voice, Digital, All
   */
  interactionType: "Voice" | "Digital" | "All";
  /**
   * The user who last modified the record
   */
  modifiedBy?: AddressableEntityRef;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface SupportedDialectsEntityListing {
  entities?: SupportedDialectsTranscriptionEngine[];
}

export interface SupportedDialectsTranscriptionEngine {
  dialects?: string[];
  /**
   * Allowed values: Genesys, GenesysExtended, TranscriptionConnector
   */
  engine?: "Genesys" | "GenesysExtended" | "TranscriptionConnector";
  engineIntegration?: EngineIntegration;
}

export interface Term {
  /**
   * Dictates if term operand must come from the internal, external or both participants
   * Allowed values: Internal, External, Both
   */
  participantType: "Internal" | "External" | "Both";
  /**
   * Find term in interaction
   */
  word: string;
}

export interface TestTopicPhraseJob {
  createdBy?: AddressableEntityRef;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Count of transcripts that matched the phrase. 0 until the job is completed
   */
  matchedTranscriptsCount?: number;
  /**
   * Total count of transcripts processed. 0 until the job is completed
   */
  processedTranscriptsCount?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Allowed values: Running, Completed, Failed
   */
  state?: "Running" | "Completed" | "Failed";
}

export interface TestTopicPhraseJobRequest {
  /**
   * The topic to test
   */
  topic: TestTopicPhraseTopic;
  /**
   * The transcripts filters
   */
  transcriptsFilters?: TranscriptsFilters;
}

export interface TestTopicPhraseJobs {
  action?: string;
  createdBy?: AddressableEntityRef;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * Allowed values: TOPIC, PROGRAM, PROGRAM_TOPIC_LINK, TOPIC_PHRASE
   */
  entityType?: "TOPIC" | "PROGRAM" | "PROGRAM_TOPIC_LINK" | "TOPIC_PHRASE";
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Count of transcripts that matched the phrase. 0 until the job is completed
   */
  matchedTranscriptsCount?: number;
  /**
   * Total count of transcripts processed. 0 until the job is completed
   */
  processedTranscriptsCount?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Allowed values: Running, Completed, Failed
   */
  state?: "Running" | "Completed" | "Failed";
}

export interface TestTopicPhrasePhrase {
  /**
   * The phrase strictness, default value is null
   */
  strictness?: number;
  /**
   * The phrase text
   */
  text: string;
}

export interface TestTopicPhraseTopic {
  /**
   * The topic dialect, default value is en-US
   */
  dialect: string;
  /**
   * The topic matching type Lexical or Semantic, default value is Semantic
   * Allowed values: Lexical, Semantic
   */
  matchingType?: "Lexical" | "Semantic";
  /**
   * The topic participants, default value is both
   * Allowed values: External, Internal, All
   */
  participants?: "External" | "Internal" | "All";
  /**
   * The topic phrase to test
   */
  phrase: TestTopicPhrasePhrase;
  /**
   * The topic strictness, default value is 72
   */
  strictness?: number;
}

export interface Topic {
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  datePublished?: string;
  description?: string;
  dialect?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Allowed values: Lexical, Semantic
   */
  matchingType?: "Lexical" | "Semantic";
  modifiedBy?: AddressableEntityRef;
  name?: string;
  /**
   * Allowed values: External, Internal, All
   */
  participants?: "External" | "Internal" | "All";
  phrases?: Phrase[];
  programs?: BaseProgramEntity[];
  published?: boolean;
  publishedBy?: AddressableEntityRef;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The topic strictness, default value is 72
   */
  strictness?: number;
  tags?: string[];
}

export interface TopicJob {
  createdBy?: AddressableEntityRef;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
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
   * Allowed values: Running, Completed, Failed
   */
  state?: "Running" | "Completed" | "Failed";
  topics?: BaseTopicEntitiy[];
}

export interface TopicJobRequest {
  /**
   * The ids of the topics used for this job
   */
  topicIds: string[];
}

export interface TopicRequest {
  /**
   * The topic description
   */
  description?: string;
  /**
   * The topic dialect
   */
  dialect: string;
  /**
   * The topic matching type Lexical or Semantic, default value is Semantic
   * Allowed values: Lexical, Semantic
   */
  matchingType?: "Lexical" | "Semantic";
  /**
   * The topic name
   */
  name: string;
  /**
   * The topic participants, default value is All
   * Allowed values: External, Internal, All
   */
  participants?: "External" | "Internal" | "All";
  /**
   * The topic phrases
   */
  phrases?: Phrase[];
  /**
   * The ids of programs associated to the topic
   */
  programIds?: string[];
  /**
   * The topic strictness, default value is 72
   */
  strictness?: number;
  /**
   * The topic tags
   */
  tags?: string[];
}

export interface TopicsDefinitionsProgramMappings {
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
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
  /**
   * The list of outline segments for the communication
   */
  segments: TranscriptOutlineSegment[];
}

export interface TranscriptOutlineSegment {
  /**
   * The description of the outline segment.
   */
  description: string;
  /**
   * The start time of the first phrase of the segment in milliseconds.
   */
  firstPhraseStartTimeMs: number;
  /**
   * The header of the outline segment.
   */
  header: string;
  /**
   * The start time of the last phrase of the segment in milliseconds.
   */
  lastPhraseStartTimeMs: number;
}

export interface TranscriptTranslation {
  /**
   * Transcript Id
   */
  id: string;
  /**
   * List of translated phrases, if translation succeeded
   */
  phrases?: PhraseTranslation[];
  /**
   * Translation error, if translation failed
   */
  translateError?: string;
}

export interface TranscriptUrl {
  /**
   * The pre-signed S3 URL of the transcript
   */
  url?: string;
}

export interface TranscriptUrls {
  /**
   * The Communication ID
   */
  communicationId?: string;
  /**
   * The Conversation Reference
   */
  conversation?: AddressableEntityRef;
  /**
   * List of Transcript URLs
   */
  urls?: SegmentUrl[];
}

export interface TranscriptionEnginesRequest {
  /**
   * The transcription engine setting
   */
  transcriptionEngines: ProgramTranscriptionEngine[];
}

export interface TranscriptsFilters {
  /**
   * end time to filter by, default value is current time
   */
  endTimeMs?: number;
  /**
   * list of flows ids to filter by
   */
  flows?: string[];
  /**
   * The media type of the transcripts, default value is all
   * Allowed values: call, message, email, chat, callback, all
   */
  mediaType?: "call" | "message" | "email" | "chat" | "callback" | "all";
  /**
   * list of programs ids to filter by
   */
  programs?: string[];
  /**
   * list of queues ids to filter by
   */
  queues?: string[];
  /**
   * start time to filter by, default value is 7 days into the past
   */
  startTimeMs?: number;
}

export interface TranslateSupportedLanguage {
  /**
   * Supported translation language code. See - https://docs.aws.amazon.com/translate/latest/dg/what-is-languages.html#what-is-languages-supported
   */
  languageCode: string;
  /**
   * Supported translation language name, natively spelled (ex. Español)
   */
  languageName: string;
}

export interface TranslateSupportedLanguageList {
  entities?: TranslateSupportedLanguage[];
}

export interface UnifiedGeneralTopic {
  name?: string;
  /**
   * Allowed values: Deprecated, Outdated, Modified, UpToDate, ToBeCreated, CreatedByUser
   */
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

/** Options for {@link deleteSpeechandtextanalyticsCategory}. */
export interface deleteSpeechandtextanalyticsCategoryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteSpeechandtextanalyticsCategory calls the DELETE /api/v2/speechandtextanalytics/categories/{categoryId} endpoint. Delete a Speech & Text Analytics category by ID
 */
export declare function deleteSpeechandtextanalyticsCategory(
  client: GenesysPKCEClient,
  categoryId: string,
  options?: deleteSpeechandtextanalyticsCategoryOptions
): Promise<void>;

/** Options for {@link deleteSpeechandtextanalyticsDictionaryfeedbackDictionaryFeedbackId}. */
export interface deleteSpeechandtextanalyticsDictionaryfeedbackDictionaryFeedbackIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteSpeechandtextanalyticsDictionaryfeedbackDictionaryFeedbackId calls the DELETE /api/v2/speechandtextanalytics/dictionaryfeedback/{dictionaryFeedbackId} endpoint. Delete a Speech & Text Analytics DictionaryFeedback by Id
 */
export declare function deleteSpeechandtextanalyticsDictionaryfeedbackDictionaryFeedbackId(
  client: GenesysPKCEClient,
  dictionaryFeedbackId: string,
  options?: deleteSpeechandtextanalyticsDictionaryfeedbackDictionaryFeedbackIdOptions
): Promise<void>;

/** Options for {@link deleteSpeechandtextanalyticsProgram}. */
export interface deleteSpeechandtextanalyticsProgramOptions {
  /**
   * Indicates whether the program is forced to be deleted or not. Required when the program to delete is the default program.
   * Allowed values: true, false
   * Default: false
   */
  forceDelete?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteSpeechandtextanalyticsProgram calls the DELETE /api/v2/speechandtextanalytics/programs/{programId} endpoint. Delete a Speech & Text Analytics program by id
 */
export declare function deleteSpeechandtextanalyticsProgram(
  client: GenesysPKCEClient,
  programId: string,
  options?: deleteSpeechandtextanalyticsProgramOptions
): Promise<DeleteProgramResponse>;

/** Options for {@link deleteSpeechandtextanalyticsReprocessingJob}. */
export interface deleteSpeechandtextanalyticsReprocessingJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteSpeechandtextanalyticsReprocessingJob calls the DELETE /api/v2/speechandtextanalytics/reprocessing/jobs/{jobId} endpoint. Delete a Speech & Text Analytics Reprocessing job by Id
 */
export declare function deleteSpeechandtextanalyticsReprocessingJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteSpeechandtextanalyticsReprocessingJobOptions
): Promise<void>;

/** Options for {@link deleteSpeechandtextanalyticsSentimentfeedback}. */
export interface deleteSpeechandtextanalyticsSentimentfeedbackOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteSpeechandtextanalyticsSentimentfeedback calls the DELETE /api/v2/speechandtextanalytics/sentimentfeedback endpoint. Delete All Speech & Text Analytics SentimentFeedback
 */
export declare function deleteSpeechandtextanalyticsSentimentfeedback(
  client: GenesysPKCEClient,
  options?: deleteSpeechandtextanalyticsSentimentfeedbackOptions
): Promise<void>;

/** Options for {@link deleteSpeechandtextanalyticsSentimentfeedbackSentimentFeedbackId}. */
export interface deleteSpeechandtextanalyticsSentimentfeedbackSentimentFeedbackIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteSpeechandtextanalyticsSentimentfeedbackSentimentFeedbackId calls the DELETE /api/v2/speechandtextanalytics/sentimentfeedback/{sentimentFeedbackId} endpoint. Delete a Speech & Text Analytics SentimentFeedback by Id
 */
export declare function deleteSpeechandtextanalyticsSentimentfeedbackSentimentFeedbackId(
  client: GenesysPKCEClient,
  sentimentFeedbackId: string,
  options?: deleteSpeechandtextanalyticsSentimentfeedbackSentimentFeedbackIdOptions
): Promise<void>;

/** Options for {@link deleteSpeechandtextanalyticsTopic}. */
export interface deleteSpeechandtextanalyticsTopicOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteSpeechandtextanalyticsTopic calls the DELETE /api/v2/speechandtextanalytics/topics/{topicId} endpoint. Delete a Speech & Text Analytics topic by id
 */
export declare function deleteSpeechandtextanalyticsTopic(
  client: GenesysPKCEClient,
  topicId: string,
  options?: deleteSpeechandtextanalyticsTopicOptions
): Promise<void>;

/** Options for {@link getSpeechandtextanalyticsCategories}. */
export interface getSpeechandtextanalyticsCategoriesOptions {
  /**
   * The page size for the listing. The max that will be returned is 25.
   * Default: 25
   */
  pageSize?: number;
  /**
   * The page number for the listing
   * Default: 1
   */
  pageNumber?: number;
  /**
   * The category name filter applied to the listing
   */
  name?: string;
  /**
   * The sort order for the listing
   * Allowed values: asc, desc
   * Default: asc
   */
  sortOrder?: "asc" | "desc";
  /**
   * The field to sort by for the listing
   * Allowed values: name, description
   * Default: name
   */
  sortBy?: "name" | "description";
  /**
   * Comma separated Category IDs to filter by. Cannot be used with other filters. Maximum of 25 IDs allowed.
   */
  ids?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSpeechandtextanalyticsCategories calls the GET /api/v2/speechandtextanalytics/categories endpoint. Get the list of Speech and Text Analytics categories
 */
export declare function getSpeechandtextanalyticsCategories(
  client: GenesysPKCEClient,
  options?: getSpeechandtextanalyticsCategoriesOptions
): Promise<CategoriesEntityListing>;

/**
 * getSpeechandtextanalyticsCategoriesAllPages calls the GET /api/v2/speechandtextanalytics/categories endpoint for every page and returns all entities. Get the list of Speech and Text Analytics categories
 */
export declare function getSpeechandtextanalyticsCategoriesAllPages(
  client: GenesysPKCEClient,
  options?: getSpeechandtextanalyticsCategoriesOptions
): Promise<StaCategory[]>;

/** Options for {@link getSpeechandtextanalyticsCategory}. */
export interface getSpeechandtextanalyticsCategoryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSpeechandtextanalyticsCategory calls the GET /api/v2/speechandtextanalytics/categories/{categoryId} endpoint. Get a Speech & Text Analytics Category by ID
 */
export declare function getSpeechandtextanalyticsCategory(
  client: GenesysPKCEClient,
  categoryId: string,
  options?: getSpeechandtextanalyticsCategoryOptions
): Promise<StaCategory>;

/** Options for {@link getSpeechandtextanalyticsConversation}. */
export interface getSpeechandtextanalyticsConversationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSpeechandtextanalyticsConversation calls the GET /api/v2/speechandtextanalytics/conversations/{conversationId} endpoint. Get Speech and Text Analytics for a specific conversation
 */
export declare function getSpeechandtextanalyticsConversation(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getSpeechandtextanalyticsConversationOptions
): Promise<ConversationMetrics>;

/** Options for {@link getSpeechandtextanalyticsConversationCategories}. */
export interface getSpeechandtextanalyticsConversationCategoriesOptions {
  /**
   * The page size for the listing. The max that will be returned is 50.
   * Default: 25
   */
  pageSize?: number;
  /**
   * The page number for the listing
   * Default: 1
   */
  pageNumber?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSpeechandtextanalyticsConversationCategories calls the GET /api/v2/speechandtextanalytics/conversations/{conversationId}/categories endpoint. Get the list of detected Speech and Text Analytics categories of conversation
 */
export declare function getSpeechandtextanalyticsConversationCategories(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getSpeechandtextanalyticsConversationCategoriesOptions
): Promise<ConversationCategoriesEntityListing>;

/**
 * getSpeechandtextanalyticsConversationCategoriesAllPages calls the GET /api/v2/speechandtextanalytics/conversations/{conversationId}/categories endpoint for every page and returns all entities. Get the list of detected Speech and Text Analytics categories of conversation
 */
export declare function getSpeechandtextanalyticsConversationCategoriesAllPages(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getSpeechandtextanalyticsConversationCategoriesOptions
): Promise<ConversationCategory[]>;

/** Options for {@link getSpeechandtextanalyticsConversationCommunicationTranscriptoutline}. */
export interface getSpeechandtextanalyticsConversationCommunicationTranscriptoutlineOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSpeechandtextanalyticsConversationCommunicationTranscriptoutline calls the GET /api/v2/speechandtextanalytics/conversations/{conversationId}/communications/{communicationId}/transcriptoutline endpoint. Get the transcript outline for a specific conversation and communication.
 */
export declare function getSpeechandtextanalyticsConversationCommunicationTranscriptoutline(
  client: GenesysPKCEClient,
  conversationId: string,
  communicationId: string,
  options?: getSpeechandtextanalyticsConversationCommunicationTranscriptoutlineOptions
): Promise<TranscriptOutlineResponse>;

/** Options for {@link getSpeechandtextanalyticsConversationCommunicationTranscripturl}. */
export interface getSpeechandtextanalyticsConversationCommunicationTranscripturlOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSpeechandtextanalyticsConversationCommunicationTranscripturl calls the GET /api/v2/speechandtextanalytics/conversations/{conversationId}/communications/{communicationId}/transcripturl endpoint. Get the pre-signed S3 URL for the transcript of a specific communication of a conversation
 */
export declare function getSpeechandtextanalyticsConversationCommunicationTranscripturl(
  client: GenesysPKCEClient,
  conversationId: string,
  communicationId: string,
  options?: getSpeechandtextanalyticsConversationCommunicationTranscripturlOptions
): Promise<TranscriptUrl>;

/** Options for {@link getSpeechandtextanalyticsConversationCommunicationTranscripturls}. */
export interface getSpeechandtextanalyticsConversationCommunicationTranscripturlsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSpeechandtextanalyticsConversationCommunicationTranscripturls calls the GET /api/v2/speechandtextanalytics/conversations/{conversationId}/communications/{communicationId}/transcripturls endpoint. Get the list of pre-signed S3 URL for the transcripts of a specific communication of a conversation
 */
export declare function getSpeechandtextanalyticsConversationCommunicationTranscripturls(
  client: GenesysPKCEClient,
  conversationId: string,
  communicationId: string,
  options?: getSpeechandtextanalyticsConversationCommunicationTranscripturlsOptions
): Promise<TranscriptUrls>;

/** Options for {@link getSpeechandtextanalyticsConversationSentiments}. */
export interface getSpeechandtextanalyticsConversationSentimentsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSpeechandtextanalyticsConversationSentiments calls the GET /api/v2/speechandtextanalytics/conversations/{conversationId}/sentiments endpoint. Get sentiment data
 */
export declare function getSpeechandtextanalyticsConversationSentiments(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getSpeechandtextanalyticsConversationSentimentsOptions
): Promise<SentimentData>;

/** Options for {@link getSpeechandtextanalyticsConversationSummaries}. */
export interface getSpeechandtextanalyticsConversationSummariesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSpeechandtextanalyticsConversationSummaries calls the GET /api/v2/speechandtextanalytics/conversations/{conversationId}/summaries endpoint. Get conversation summaries by conversation id.
 */
export declare function getSpeechandtextanalyticsConversationSummaries(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getSpeechandtextanalyticsConversationSummariesOptions
): Promise<SpeechTextAnalyticsConversationSummaryListing>;

/** Options for {@link getSpeechandtextanalyticsDictionaryfeedback}. */
export interface getSpeechandtextanalyticsDictionaryfeedbackOptions {
  /**
   * The key for filter the listing by dialect, dialect format is {language}-{country} where language follows ISO 639-1 standard and country follows ISO 3166-1 alpha 2 standard
   */
  dialect?: string;
  /**
   * Filter by transcription engine, If not provided, all transcription engines will be considered
   * Allowed values: Genesys, GenesysExtended
   */
  transcriptionEngine?: "Genesys" | "GenesysExtended";
  /**
   * The key for listing the next page
   */
  nextPage?: string;
  /**
   * The page size for the listing. Default is 500 per page. Note: organizations may store up to 1000 dictionary terms per dialect; use nextPage to paginate beyond the first page when listing a full dialect vocabulary.
   * Default: 500
   */
  pageSize?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSpeechandtextanalyticsDictionaryfeedback calls the GET /api/v2/speechandtextanalytics/dictionaryfeedback endpoint. Get the list of Speech & Text Analytics dictionary feedbacks
 */
export declare function getSpeechandtextanalyticsDictionaryfeedback(
  client: GenesysPKCEClient,
  options?: getSpeechandtextanalyticsDictionaryfeedbackOptions
): Promise<DictionaryFeedbackEntityListing>;

/** Options for {@link getSpeechandtextanalyticsDictionaryfeedbackDictionaryFeedbackId}. */
export interface getSpeechandtextanalyticsDictionaryfeedbackDictionaryFeedbackIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSpeechandtextanalyticsDictionaryfeedbackDictionaryFeedbackId calls the GET /api/v2/speechandtextanalytics/dictionaryfeedback/{dictionaryFeedbackId} endpoint. Get a Speech & Text Analytics dictionary feedback by id
 */
export declare function getSpeechandtextanalyticsDictionaryfeedbackDictionaryFeedbackId(
  client: GenesysPKCEClient,
  dictionaryFeedbackId: string,
  options?: getSpeechandtextanalyticsDictionaryfeedbackDictionaryFeedbackIdOptions
): Promise<DictionaryFeedback>;

/** Options for {@link getSpeechandtextanalyticsProgram}. */
export interface getSpeechandtextanalyticsProgramOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSpeechandtextanalyticsProgram calls the GET /api/v2/speechandtextanalytics/programs/{programId} endpoint. Get a Speech & Text Analytics program by id
 */
export declare function getSpeechandtextanalyticsProgram(
  client: GenesysPKCEClient,
  programId: string,
  options?: getSpeechandtextanalyticsProgramOptions
): Promise<Program>;

/** Options for {@link getSpeechandtextanalyticsProgramMappings}. */
export interface getSpeechandtextanalyticsProgramMappingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSpeechandtextanalyticsProgramMappings calls the GET /api/v2/speechandtextanalytics/programs/{programId}/mappings endpoint. Get Speech & Text Analytics program mappings to queues and flows by id
 */
export declare function getSpeechandtextanalyticsProgramMappings(
  client: GenesysPKCEClient,
  programId: string,
  options?: getSpeechandtextanalyticsProgramMappingsOptions
): Promise<TopicsDefinitionsProgramMappings>;

/** Options for {@link getSpeechandtextanalyticsProgramSettingsInsights}. */
export interface getSpeechandtextanalyticsProgramSettingsInsightsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSpeechandtextanalyticsProgramSettingsInsights calls the GET /api/v2/speechandtextanalytics/programs/{programId}/settings/insights endpoint. Get AI Insights settings of a program
 */
export declare function getSpeechandtextanalyticsProgramSettingsInsights(
  client: GenesysPKCEClient,
  programId: string,
  options?: getSpeechandtextanalyticsProgramSettingsInsightsOptions
): Promise<ProgramInsightsSettings>;

/** Options for {@link getSpeechandtextanalyticsProgramSettingsProcessing}. */
export interface getSpeechandtextanalyticsProgramSettingsProcessingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSpeechandtextanalyticsProgramSettingsProcessing calls the GET /api/v2/speechandtextanalytics/programs/{programId}/settings/processing endpoint. Get program processing settings
 */
export declare function getSpeechandtextanalyticsProgramSettingsProcessing(
  client: GenesysPKCEClient,
  programId: string,
  options?: getSpeechandtextanalyticsProgramSettingsProcessingOptions
): Promise<ProgramProcessingSettings>;

/** Options for {@link getSpeechandtextanalyticsProgramTranscriptionengines}. */
export interface getSpeechandtextanalyticsProgramTranscriptionenginesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSpeechandtextanalyticsProgramTranscriptionengines calls the GET /api/v2/speechandtextanalytics/programs/{programId}/transcriptionengines endpoint. Get transcription engine settings of a program
 */
export declare function getSpeechandtextanalyticsProgramTranscriptionengines(
  client: GenesysPKCEClient,
  programId: string,
  options?: getSpeechandtextanalyticsProgramTranscriptionenginesOptions
): Promise<ProgramTranscriptionEngines>;

/** Options for {@link getSpeechandtextanalyticsPrograms}. */
export interface getSpeechandtextanalyticsProgramsOptions {
  /**
   * The key for listing the next page
   */
  nextPage?: string;
  /**
   * The page size for the listing
   * Default: 20
   */
  pageSize?: number;
  /**
   * Program state. Defaults to Latest
   * Allowed values: Latest, Published
   */
  state?: "Latest" | "Published";
  /**
   * Case insensitive partial name to filter by
   */
  name?: string;
  /**
   * Comma separated Program IDs to filter by. Cannot be used with pagination params. Maximum of 50 IDs allowed.
   */
  ids?: string[];
  /**
   * Sort results by. Defaults to name
   * Allowed values: name
   */
  sortBy?: "name";
  /**
   * Sort order. Defaults to asc
   * Allowed values: asc, desc
   */
  sortOrder?: "asc" | "desc";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSpeechandtextanalyticsPrograms calls the GET /api/v2/speechandtextanalytics/programs endpoint. Get the list of Speech & Text Analytics programs
 */
export declare function getSpeechandtextanalyticsPrograms(
  client: GenesysPKCEClient,
  options?: getSpeechandtextanalyticsProgramsOptions
): Promise<ProgramsEntityListing>;

/** Options for {@link getSpeechandtextanalyticsProgramsGeneralJob}. */
export interface getSpeechandtextanalyticsProgramsGeneralJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSpeechandtextanalyticsProgramsGeneralJob calls the GET /api/v2/speechandtextanalytics/programs/general/jobs/{jobId} endpoint. Get a Speech & Text Analytics general program job by id
 */
export declare function getSpeechandtextanalyticsProgramsGeneralJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getSpeechandtextanalyticsProgramsGeneralJobOptions
): Promise<GeneralProgramJob>;

/** Options for {@link getSpeechandtextanalyticsProgramsMappings}. */
export interface getSpeechandtextanalyticsProgramsMappingsOptions {
  /**
   * The key for listing the next page
   */
  nextPage?: string;
  /**
   * The page size for the listing
   * Default: 20
   */
  pageSize?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSpeechandtextanalyticsProgramsMappings calls the GET /api/v2/speechandtextanalytics/programs/mappings endpoint. Get the list of Speech & Text Analytics programs mappings to queues and flows
 */
export declare function getSpeechandtextanalyticsProgramsMappings(
  client: GenesysPKCEClient,
  options?: getSpeechandtextanalyticsProgramsMappingsOptions
): Promise<TopicsDefinitionsProgramsMappingsEntityListing>;

/** Options for {@link getSpeechandtextanalyticsProgramsPublishjob}. */
export interface getSpeechandtextanalyticsProgramsPublishjobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSpeechandtextanalyticsProgramsPublishjob calls the GET /api/v2/speechandtextanalytics/programs/publishjobs/{jobId} endpoint. Get a Speech & Text Analytics publish programs job by id
 */
export declare function getSpeechandtextanalyticsProgramsPublishjob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getSpeechandtextanalyticsProgramsPublishjobOptions
): Promise<ProgramJob>;

/** Options for {@link getSpeechandtextanalyticsProgramsSettingsInsights}. */
export interface getSpeechandtextanalyticsProgramsSettingsInsightsOptions {
  /**
   * The page size for the listing. The max that will be returned is 100.
   * Default: 100
   */
  pageSize?: number;
  /**
   * The page number for the listing
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Comma separated Program IDs to filter by. Maximum of 50 IDs allowed.
   */
  programIds?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSpeechandtextanalyticsProgramsSettingsInsights calls the GET /api/v2/speechandtextanalytics/programs/settings/insights endpoint. Get the list of program AI Insights settings for the organization
 */
export declare function getSpeechandtextanalyticsProgramsSettingsInsights(
  client: GenesysPKCEClient,
  options?: getSpeechandtextanalyticsProgramsSettingsInsightsOptions
): Promise<ProgramInsightsSettingsEntityListing>;

/**
 * getSpeechandtextanalyticsProgramsSettingsInsightsAllPages calls the GET /api/v2/speechandtextanalytics/programs/settings/insights endpoint for every page and returns all entities. Get the list of program AI Insights settings for the organization
 */
export declare function getSpeechandtextanalyticsProgramsSettingsInsightsAllPages(
  client: GenesysPKCEClient,
  options?: getSpeechandtextanalyticsProgramsSettingsInsightsOptions
): Promise<ProgramInsightsSettings[]>;

/** Options for {@link getSpeechandtextanalyticsProgramsSettingsProcessing}. */
export interface getSpeechandtextanalyticsProgramsSettingsProcessingOptions {
  /**
   * The page size for the listing. The max that will be returned is 100.
   * Default: 100
   */
  pageSize?: number;
  /**
   * The page number for the listing
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Comma separated Program IDs to filter by. Maximum of 50 IDs allowed.
   */
  programIds?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSpeechandtextanalyticsProgramsSettingsProcessing calls the GET /api/v2/speechandtextanalytics/programs/settings/processing endpoint. Get the list of program processing settings for the organization
 */
export declare function getSpeechandtextanalyticsProgramsSettingsProcessing(
  client: GenesysPKCEClient,
  options?: getSpeechandtextanalyticsProgramsSettingsProcessingOptions
): Promise<ProgramProcessingSettingsEntityListing>;

/**
 * getSpeechandtextanalyticsProgramsSettingsProcessingAllPages calls the GET /api/v2/speechandtextanalytics/programs/settings/processing endpoint for every page and returns all entities. Get the list of program processing settings for the organization
 */
export declare function getSpeechandtextanalyticsProgramsSettingsProcessingAllPages(
  client: GenesysPKCEClient,
  options?: getSpeechandtextanalyticsProgramsSettingsProcessingOptions
): Promise<ProgramProcessingSettings[]>;

/** Options for {@link getSpeechandtextanalyticsProgramsTopiclinksJob}. */
export interface getSpeechandtextanalyticsProgramsTopiclinksJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSpeechandtextanalyticsProgramsTopiclinksJob calls the GET /api/v2/speechandtextanalytics/programs/topiclinks/jobs/{jobId} endpoint. Get a Speech & Text Analytics program-topic links job by id
 */
export declare function getSpeechandtextanalyticsProgramsTopiclinksJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getSpeechandtextanalyticsProgramsTopiclinksJobOptions
): Promise<ProgramTopicLinksJob>;

/** Options for {@link getSpeechandtextanalyticsProgramsTranscriptionenginesDialects}. */
export interface getSpeechandtextanalyticsProgramsTranscriptionenginesDialectsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSpeechandtextanalyticsProgramsTranscriptionenginesDialects calls the GET /api/v2/speechandtextanalytics/programs/transcriptionengines/dialects endpoint. Get supported dialects for each transcription engine
 */
export declare function getSpeechandtextanalyticsProgramsTranscriptionenginesDialects(
  client: GenesysPKCEClient,
  options?: getSpeechandtextanalyticsProgramsTranscriptionenginesDialectsOptions
): Promise<SupportedDialectsEntityListing>;

/** Options for {@link getSpeechandtextanalyticsProgramsUnpublished}. */
export interface getSpeechandtextanalyticsProgramsUnpublishedOptions {
  /**
   * The key for listing the next page
   */
  nextPage?: string;
  /**
   * The page size for the listing
   * Default: 20
   */
  pageSize?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSpeechandtextanalyticsProgramsUnpublished calls the GET /api/v2/speechandtextanalytics/programs/unpublished endpoint. Get the list of Speech & Text Analytics unpublished programs
 */
export declare function getSpeechandtextanalyticsProgramsUnpublished(
  client: GenesysPKCEClient,
  options?: getSpeechandtextanalyticsProgramsUnpublishedOptions
): Promise<UnpublishedProgramsEntityListing>;

/** Options for {@link getSpeechandtextanalyticsReprocessingJob}. */
export interface getSpeechandtextanalyticsReprocessingJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSpeechandtextanalyticsReprocessingJob calls the GET /api/v2/speechandtextanalytics/reprocessing/jobs/{jobId} endpoint. Get a Speech & Text Analytics reprocess job by id
 */
export declare function getSpeechandtextanalyticsReprocessingJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getSpeechandtextanalyticsReprocessingJobOptions
): Promise<ReprocessJobResponse>;

/** Options for {@link getSpeechandtextanalyticsReprocessingJobInteractions}. */
export interface getSpeechandtextanalyticsReprocessingJobInteractionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSpeechandtextanalyticsReprocessingJobInteractions calls the GET /api/v2/speechandtextanalytics/reprocessing/jobs/{jobId}/interactions endpoint. Get a Speech & Text Analytics Reprocessing interactions statuses by job id
 */
export declare function getSpeechandtextanalyticsReprocessingJobInteractions(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getSpeechandtextanalyticsReprocessingJobInteractionsOptions
): Promise<ReprocessInteractionsByJobIdResponse>;

/** Options for {@link getSpeechandtextanalyticsReprocessingJobs}. */
export interface getSpeechandtextanalyticsReprocessingJobsOptions {
  /**
   * The page size for the listing. The max that will be returned is 100. Default is 25.
   */
  pageSize?: number;
  /**
   * The page number for the listing. Defaults to 1.
   */
  pageNumber?: number;
  /**
   * Results are sorted by dateCreated. Please choose the sort order. The default is descending (desc).
   * Allowed values: asc, desc
   */
  sortOrder?: "asc" | "desc";
  /**
   * Case insensitive partial name to filter by.
   */
  name?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSpeechandtextanalyticsReprocessingJobs calls the GET /api/v2/speechandtextanalytics/reprocessing/jobs endpoint. Get the list of Speech & Text Analytics reprocess jobs
 */
export declare function getSpeechandtextanalyticsReprocessingJobs(
  client: GenesysPKCEClient,
  options?: getSpeechandtextanalyticsReprocessingJobsOptions
): Promise<ReprocessJobEntityListingResponse>;

/**
 * getSpeechandtextanalyticsReprocessingJobsAllPages calls the GET /api/v2/speechandtextanalytics/reprocessing/jobs endpoint for every page and returns all entities. Get the list of Speech & Text Analytics reprocess jobs
 */
export declare function getSpeechandtextanalyticsReprocessingJobsAllPages(
  client: GenesysPKCEClient,
  options?: getSpeechandtextanalyticsReprocessingJobsOptions
): Promise<ReprocessJobResponse[]>;

/** Options for {@link getSpeechandtextanalyticsSentimentDialects}. */
export interface getSpeechandtextanalyticsSentimentDialectsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSpeechandtextanalyticsSentimentDialects calls the GET /api/v2/speechandtextanalytics/sentiment/dialects endpoint. Get the list of Speech & Text Analytics sentiment supported dialects
 */
export declare function getSpeechandtextanalyticsSentimentDialects(
  client: GenesysPKCEClient,
  options?: getSpeechandtextanalyticsSentimentDialectsOptions
): Promise<EntityListing>;

/** Options for {@link getSpeechandtextanalyticsSentimentfeedback}. */
export interface getSpeechandtextanalyticsSentimentfeedbackOptions {
  /**
   * The key for filter the listing by dialect, dialect format is {language}-{country} where language follows ISO 639-1 standard and country follows ISO 3166-1 alpha 2 standard
   */
  dialect?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSpeechandtextanalyticsSentimentfeedback calls the GET /api/v2/speechandtextanalytics/sentimentfeedback endpoint. Get the list of Speech & Text Analytics SentimentFeedback
 */
export declare function getSpeechandtextanalyticsSentimentfeedback(
  client: GenesysPKCEClient,
  options?: getSpeechandtextanalyticsSentimentfeedbackOptions
): Promise<SentimentFeedbackEntityListing>;

/** Options for {@link getSpeechandtextanalyticsSettings}. */
export interface getSpeechandtextanalyticsSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSpeechandtextanalyticsSettings calls the GET /api/v2/speechandtextanalytics/settings endpoint. Get Speech And Text Analytics Settings
 */
export declare function getSpeechandtextanalyticsSettings(
  client: GenesysPKCEClient,
  options?: getSpeechandtextanalyticsSettingsOptions
): Promise<SpeechTextAnalyticsSettingsResponse>;

/** Options for {@link getSpeechandtextanalyticsTopic}. */
export interface getSpeechandtextanalyticsTopicOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSpeechandtextanalyticsTopic calls the GET /api/v2/speechandtextanalytics/topics/{topicId} endpoint. Get a Speech & Text Analytics topic by id
 */
export declare function getSpeechandtextanalyticsTopic(
  client: GenesysPKCEClient,
  topicId: string,
  options?: getSpeechandtextanalyticsTopicOptions
): Promise<Topic>;

/** Options for {@link getSpeechandtextanalyticsTopics}. */
export interface getSpeechandtextanalyticsTopicsOptions {
  /**
   * The key for listing the next page
   */
  nextPage?: string;
  /**
   * The page size for the listing. The max that will be returned is 500.
   * Default: 20
   */
  pageSize?: number;
  /**
   * The page number for the listing
   */
  pageNumber?: number;
  /**
   * Topic state. Defaults to latest
   * Allowed values: latest, published
   */
  state?: "latest" | "published";
  /**
   * Case insensitive partial name to filter by
   */
  name?: string;
  /**
   * Comma separated Topic IDs to filter by. Cannot be used with other filters. Maximum of 50 IDs allowed.
   */
  ids?: string[];
  /**
   * Comma separated dialect strings to filter by. Maximum of 15 dialects allowed.
   * Allowed values: en-US, es-US, en-AU, en-GB, en-ZA, es-ES, en-IN, fr-FR, fr-CA, it-IT, de-DE, pt-BR, pl-PL, pt-PT, nl-NL, ko-KR
   */
  dialects?: string[];
  /**
   * Sort results by. Defaults to name
   * Allowed values: name, matchingType, realTime
   */
  sortBy?: "name" | "matchingType" | "realTime";
  /**
   * Sort order. Defaults to asc
   * Allowed values: asc, desc
   */
  sortOrder?: "asc" | "desc";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSpeechandtextanalyticsTopics calls the GET /api/v2/speechandtextanalytics/topics endpoint. Get the list of Speech & Text Analytics topics
 */
export declare function getSpeechandtextanalyticsTopics(
  client: GenesysPKCEClient,
  options?: getSpeechandtextanalyticsTopicsOptions
): Promise<TopicsEntityListing>;

/**
 * getSpeechandtextanalyticsTopicsAllPages calls the GET /api/v2/speechandtextanalytics/topics endpoint for every page and returns all entities. Get the list of Speech & Text Analytics topics
 */
export declare function getSpeechandtextanalyticsTopicsAllPages(
  client: GenesysPKCEClient,
  options?: getSpeechandtextanalyticsTopicsOptions
): Promise<ListedTopic[]>;

/** Options for {@link getSpeechandtextanalyticsTopicsDialects}. */
export interface getSpeechandtextanalyticsTopicsDialectsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSpeechandtextanalyticsTopicsDialects calls the GET /api/v2/speechandtextanalytics/topics/dialects endpoint. Get list of supported Speech & Text Analytics topics dialects
 */
export declare function getSpeechandtextanalyticsTopicsDialects(
  client: GenesysPKCEClient,
  options?: getSpeechandtextanalyticsTopicsDialectsOptions
): Promise<EntityListing>;

/** Options for {@link getSpeechandtextanalyticsTopicsGeneral}. */
export interface getSpeechandtextanalyticsTopicsGeneralOptions {
  /**
   * The dialect of the general topics, dialect format is {language}-{country} where language follows ISO 639-1 standard and country follows ISO 3166-1 alpha 2 standard
   * Allowed values: ar-001, ar-AE, ar-BH, ar-EG, ar-IL, ar-SA, ar-TN, da-DK, de-CH, de-DE, en-AU, en-GB, en-HK, en-IE, en-IN, en-NZ, en-SG, en-US, en-ZA, es-ES, es-US, fi-FI, fr-CA, fr-FR, he-IL, hi-IN, it-IT, ja-JP, ko-KR, nb-NO, nl-NL, pl-PL, pt-BR, pt-PT, sv-SE, tr-TR, zh-CN, zh-HK, zh-TW, zu-ZA
   */
  dialect?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSpeechandtextanalyticsTopicsGeneral calls the GET /api/v2/speechandtextanalytics/topics/general endpoint. Get the Speech & Text Analytics general topics for a given dialect
 */
export declare function getSpeechandtextanalyticsTopicsGeneral(
  client: GenesysPKCEClient,
  options?: getSpeechandtextanalyticsTopicsGeneralOptions
): Promise<GeneralTopicsEntityListing>;

/** Options for {@link getSpeechandtextanalyticsTopicsGeneralStatus}. */
export interface getSpeechandtextanalyticsTopicsGeneralStatusOptions {
  /**
   * The dialect of the general topics, dialect format is {language}-{country} where language follows ISO 639-1 standard and country follows ISO 3166-1 alpha 2 standard
   * Allowed values: ar-001, ar-AE, ar-BH, ar-EG, ar-IL, ar-SA, ar-TN, da-DK, de-CH, de-DE, en-AU, en-GB, en-HK, en-IE, en-IN, en-NZ, en-SG, en-US, en-ZA, es-ES, es-US, fi-FI, fr-CA, fr-FR, he-IL, hi-IN, it-IT, ja-JP, ko-KR, nb-NO, nl-NL, pl-PL, pt-BR, pt-PT, sv-SE, tr-TR, zh-CN, zh-HK, zh-TW, zu-ZA
   */
  dialect?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSpeechandtextanalyticsTopicsGeneralStatus calls the GET /api/v2/speechandtextanalytics/topics/general/status endpoint. Get the list of general topics from the org and the system with their current status
 */
export declare function getSpeechandtextanalyticsTopicsGeneralStatus(
  client: GenesysPKCEClient,
  options?: getSpeechandtextanalyticsTopicsGeneralStatusOptions
): Promise<UnifiedGeneralTopicEntityListing>;

/** Options for {@link getSpeechandtextanalyticsTopicsGeneratedphrasesJob}. */
export interface getSpeechandtextanalyticsTopicsGeneratedphrasesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSpeechandtextanalyticsTopicsGeneratedphrasesJob calls the GET /api/v2/speechandtextanalytics/topics/generatedphrases/jobs/{jobId} endpoint. Get a Speech & Text Analytics GenAI phrases job by id
 */
export declare function getSpeechandtextanalyticsTopicsGeneratedphrasesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getSpeechandtextanalyticsTopicsGeneratedphrasesJobOptions
): Promise<GenAIPhrasesJob>;

/** Options for {@link getSpeechandtextanalyticsTopicsPublishjob}. */
export interface getSpeechandtextanalyticsTopicsPublishjobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSpeechandtextanalyticsTopicsPublishjob calls the GET /api/v2/speechandtextanalytics/topics/publishjobs/{jobId} endpoint. Get a Speech & Text Analytics publish topics job by id
 */
export declare function getSpeechandtextanalyticsTopicsPublishjob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getSpeechandtextanalyticsTopicsPublishjobOptions
): Promise<TopicJob>;

/** Options for {@link getSpeechandtextanalyticsTopicsTestphraseJob}. */
export interface getSpeechandtextanalyticsTopicsTestphraseJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSpeechandtextanalyticsTopicsTestphraseJob calls the GET /api/v2/speechandtextanalytics/topics/testphrase/jobs/{jobId} endpoint. Get a Speech & Text Analytics test topics phrase job by id
 */
export declare function getSpeechandtextanalyticsTopicsTestphraseJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getSpeechandtextanalyticsTopicsTestphraseJobOptions
): Promise<TestTopicPhraseJob>;

/** Options for {@link getSpeechandtextanalyticsTranslationsLanguageConversation}. */
export interface getSpeechandtextanalyticsTranslationsLanguageConversationOptions {
  /**
   * Communication id associated with the conversation. Please provide a valid communicationId when requesting non-email interactions.
   */
  communicationId?: string;
  /**
   * Recording id associated with the communication. Please provide a valid recordingId when requesting voice interactions.
   */
  recordingId?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSpeechandtextanalyticsTranslationsLanguageConversation calls the GET /api/v2/speechandtextanalytics/translations/languages/{languageId}/conversations/{conversationId} endpoint. Translate a single interaction recording (or an email conversation)
 */
export declare function getSpeechandtextanalyticsTranslationsLanguageConversation(
  client: GenesysPKCEClient,
  languageId: string,
  conversationId: string,
  options?: getSpeechandtextanalyticsTranslationsLanguageConversationOptions
): Promise<CommunicationTranslationList>;

/** Options for {@link getSpeechandtextanalyticsTranslationsLanguages}. */
export interface getSpeechandtextanalyticsTranslationsLanguagesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSpeechandtextanalyticsTranslationsLanguages calls the GET /api/v2/speechandtextanalytics/translations/languages endpoint. Get supported translation languages
 */
export declare function getSpeechandtextanalyticsTranslationsLanguages(
  client: GenesysPKCEClient,
  options?: getSpeechandtextanalyticsTranslationsLanguagesOptions
): Promise<TranslateSupportedLanguageList>;

/** Options for {@link patchSpeechandtextanalyticsProgramSettingsProcessing}. */
export interface patchSpeechandtextanalyticsProgramSettingsProcessingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchSpeechandtextanalyticsProgramSettingsProcessing calls the PATCH /api/v2/speechandtextanalytics/programs/{programId}/settings/processing endpoint. Update program processing settings
 */
export declare function patchSpeechandtextanalyticsProgramSettingsProcessing(
  client: GenesysPKCEClient,
  programId: string,
  body: ProcessingSettingsRequest,
  options?: patchSpeechandtextanalyticsProgramSettingsProcessingOptions
): Promise<ProgramProcessingSettingsPatchResponse>;

/** Options for {@link patchSpeechandtextanalyticsSettings}. */
export interface patchSpeechandtextanalyticsSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchSpeechandtextanalyticsSettings calls the PATCH /api/v2/speechandtextanalytics/settings endpoint. Patch Speech And Text Analytics Settings
 */
export declare function patchSpeechandtextanalyticsSettings(
  client: GenesysPKCEClient,
  body: SpeechTextAnalyticsSettingsRequest,
  options?: patchSpeechandtextanalyticsSettingsOptions
): Promise<SpeechTextAnalyticsSettingsResponse>;

/** Options for {@link postSpeechandtextanalyticsCategories}. */
export interface postSpeechandtextanalyticsCategoriesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postSpeechandtextanalyticsCategories calls the POST /api/v2/speechandtextanalytics/categories endpoint. Create new Speech & Text Analytics category
 */
export declare function postSpeechandtextanalyticsCategories(
  client: GenesysPKCEClient,
  body: CategoryRequest,
  options?: postSpeechandtextanalyticsCategoriesOptions
): Promise<StaCategory>;

/** Options for {@link postSpeechandtextanalyticsDictionaryfeedback}. */
export interface postSpeechandtextanalyticsDictionaryfeedbackOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postSpeechandtextanalyticsDictionaryfeedback calls the POST /api/v2/speechandtextanalytics/dictionaryfeedback endpoint. Create a Speech & Text Analytics DictionaryFeedback
 */
export declare function postSpeechandtextanalyticsDictionaryfeedback(
  client: GenesysPKCEClient,
  body: DictionaryFeedback,
  options?: postSpeechandtextanalyticsDictionaryfeedbackOptions
): Promise<DictionaryFeedback>;

/** Options for {@link postSpeechandtextanalyticsPrograms}. */
export interface postSpeechandtextanalyticsProgramsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postSpeechandtextanalyticsPrograms calls the POST /api/v2/speechandtextanalytics/programs endpoint. Create new Speech & Text Analytics program
 */
export declare function postSpeechandtextanalyticsPrograms(
  client: GenesysPKCEClient,
  body: ProgramRequest,
  options?: postSpeechandtextanalyticsProgramsOptions
): Promise<Program>;

/** Options for {@link postSpeechandtextanalyticsProgramsGeneralJobs}. */
export interface postSpeechandtextanalyticsProgramsGeneralJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postSpeechandtextanalyticsProgramsGeneralJobs calls the POST /api/v2/speechandtextanalytics/programs/general/jobs endpoint. Create new Speech & Text Analytics general program job
 */
export declare function postSpeechandtextanalyticsProgramsGeneralJobs(
  client: GenesysPKCEClient,
  body: GeneralProgramJobRequest,
  options?: postSpeechandtextanalyticsProgramsGeneralJobsOptions
): Promise<GeneralProgramJob>;

/** Options for {@link postSpeechandtextanalyticsProgramsPublishjobs}. */
export interface postSpeechandtextanalyticsProgramsPublishjobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postSpeechandtextanalyticsProgramsPublishjobs calls the POST /api/v2/speechandtextanalytics/programs/publishjobs endpoint. Create new Speech & Text Analytics publish programs job
 */
export declare function postSpeechandtextanalyticsProgramsPublishjobs(
  client: GenesysPKCEClient,
  body: ProgramJobRequest,
  options?: postSpeechandtextanalyticsProgramsPublishjobsOptions
): Promise<ProgramJob>;

/** Options for {@link postSpeechandtextanalyticsReprocessingJobs}. */
export interface postSpeechandtextanalyticsReprocessingJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postSpeechandtextanalyticsReprocessingJobs calls the POST /api/v2/speechandtextanalytics/reprocessing/jobs endpoint. Create a Speech & Text Analytics reprocess job.
 */
export declare function postSpeechandtextanalyticsReprocessingJobs(
  client: GenesysPKCEClient,
  body: CreateReprocessJobRequest,
  options?: postSpeechandtextanalyticsReprocessingJobsOptions
): Promise<ReprocessJobResponse>;

/** Options for {@link postSpeechandtextanalyticsSentimentfeedback}. */
export interface postSpeechandtextanalyticsSentimentfeedbackOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postSpeechandtextanalyticsSentimentfeedback calls the POST /api/v2/speechandtextanalytics/sentimentfeedback endpoint. Create a Speech & Text Analytics SentimentFeedback
 */
export declare function postSpeechandtextanalyticsSentimentfeedback(
  client: GenesysPKCEClient,
  body: SentimentFeedback,
  options?: postSpeechandtextanalyticsSentimentfeedbackOptions
): Promise<SentimentFeedback>;

/** Options for {@link postSpeechandtextanalyticsTopics}. */
export interface postSpeechandtextanalyticsTopicsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postSpeechandtextanalyticsTopics calls the POST /api/v2/speechandtextanalytics/topics endpoint. Create new Speech & Text Analytics topic
 */
export declare function postSpeechandtextanalyticsTopics(
  client: GenesysPKCEClient,
  body: TopicRequest,
  options?: postSpeechandtextanalyticsTopicsOptions
): Promise<Topic>;

/** Options for {@link postSpeechandtextanalyticsTopicsGeneratedphrasesJobs}. */
export interface postSpeechandtextanalyticsTopicsGeneratedphrasesJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postSpeechandtextanalyticsTopicsGeneratedphrasesJobs calls the POST /api/v2/speechandtextanalytics/topics/generatedphrases/jobs endpoint. Create new Speech & Text Analytics GenAI topic phrases generation job
 */
export declare function postSpeechandtextanalyticsTopicsGeneratedphrasesJobs(
  client: GenesysPKCEClient,
  body: GenAIPhrasesJobRequest,
  options?: postSpeechandtextanalyticsTopicsGeneratedphrasesJobsOptions
): Promise<GenAIPhrasesJobs>;

/** Options for {@link postSpeechandtextanalyticsTopicsPublishjobs}. */
export interface postSpeechandtextanalyticsTopicsPublishjobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postSpeechandtextanalyticsTopicsPublishjobs calls the POST /api/v2/speechandtextanalytics/topics/publishjobs endpoint. Create new Speech & Text Analytics publish topics job
 */
export declare function postSpeechandtextanalyticsTopicsPublishjobs(
  client: GenesysPKCEClient,
  body: TopicJobRequest,
  options?: postSpeechandtextanalyticsTopicsPublishjobsOptions
): Promise<TopicJob>;

/** Options for {@link postSpeechandtextanalyticsTopicsTestphraseJobs}. */
export interface postSpeechandtextanalyticsTopicsTestphraseJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postSpeechandtextanalyticsTopicsTestphraseJobs calls the POST /api/v2/speechandtextanalytics/topics/testphrase/jobs endpoint. Create new Speech & Text Analytics test topic phrase job
 */
export declare function postSpeechandtextanalyticsTopicsTestphraseJobs(
  client: GenesysPKCEClient,
  body: TestTopicPhraseJobRequest,
  options?: postSpeechandtextanalyticsTopicsTestphraseJobsOptions
): Promise<TestTopicPhraseJobs>;

/** Options for {@link putSpeechandtextanalyticsCategory}. */
export interface putSpeechandtextanalyticsCategoryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putSpeechandtextanalyticsCategory calls the PUT /api/v2/speechandtextanalytics/categories/{categoryId} endpoint. Update a Speech & Text Analytics category by ID
 */
export declare function putSpeechandtextanalyticsCategory(
  client: GenesysPKCEClient,
  categoryId: string,
  body: CategoryRequest,
  options?: putSpeechandtextanalyticsCategoryOptions
): Promise<StaCategory>;

/** Options for {@link putSpeechandtextanalyticsDictionaryfeedbackDictionaryFeedbackId}. */
export interface putSpeechandtextanalyticsDictionaryfeedbackDictionaryFeedbackIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putSpeechandtextanalyticsDictionaryfeedbackDictionaryFeedbackId calls the PUT /api/v2/speechandtextanalytics/dictionaryfeedback/{dictionaryFeedbackId} endpoint. Update existing Speech & Text Analytics dictionary feedback by id
 */
export declare function putSpeechandtextanalyticsDictionaryfeedbackDictionaryFeedbackId(
  client: GenesysPKCEClient,
  dictionaryFeedbackId: string,
  body: DictionaryFeedback,
  options?: putSpeechandtextanalyticsDictionaryfeedbackDictionaryFeedbackIdOptions
): Promise<DictionaryFeedback>;

/** Options for {@link putSpeechandtextanalyticsProgram}. */
export interface putSpeechandtextanalyticsProgramOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putSpeechandtextanalyticsProgram calls the PUT /api/v2/speechandtextanalytics/programs/{programId} endpoint. Update existing Speech & Text Analytics program
 */
export declare function putSpeechandtextanalyticsProgram(
  client: GenesysPKCEClient,
  programId: string,
  body: ProgramRequest,
  options?: putSpeechandtextanalyticsProgramOptions
): Promise<Program>;

/** Options for {@link putSpeechandtextanalyticsProgramMappings}. */
export interface putSpeechandtextanalyticsProgramMappingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putSpeechandtextanalyticsProgramMappings calls the PUT /api/v2/speechandtextanalytics/programs/{programId}/mappings endpoint. Set Speech & Text Analytics program mappings to queues and flows
 */
export declare function putSpeechandtextanalyticsProgramMappings(
  client: GenesysPKCEClient,
  programId: string,
  body: ProgramMappingsRequest,
  options?: putSpeechandtextanalyticsProgramMappingsOptions
): Promise<TopicsDefinitionsProgramMappings>;

/** Options for {@link putSpeechandtextanalyticsProgramSettingsInsights}. */
export interface putSpeechandtextanalyticsProgramSettingsInsightsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putSpeechandtextanalyticsProgramSettingsInsights calls the PUT /api/v2/speechandtextanalytics/programs/{programId}/settings/insights endpoint. Update AI Insights settings of a program
 */
export declare function putSpeechandtextanalyticsProgramSettingsInsights(
  client: GenesysPKCEClient,
  programId: string,
  body: InsightsSettingsRequest,
  options?: putSpeechandtextanalyticsProgramSettingsInsightsOptions
): Promise<ProgramInsightsSettings>;

/** Options for {@link putSpeechandtextanalyticsProgramTranscriptionengines}. */
export interface putSpeechandtextanalyticsProgramTranscriptionenginesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putSpeechandtextanalyticsProgramTranscriptionengines calls the PUT /api/v2/speechandtextanalytics/programs/{programId}/transcriptionengines endpoint. Update transcription engine settings of a program
 */
export declare function putSpeechandtextanalyticsProgramTranscriptionengines(
  client: GenesysPKCEClient,
  programId: string,
  body: TranscriptionEnginesRequest,
  options?: putSpeechandtextanalyticsProgramTranscriptionenginesOptions
): Promise<ProgramTranscriptionEngines>;

/** Options for {@link putSpeechandtextanalyticsSettings}. */
export interface putSpeechandtextanalyticsSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putSpeechandtextanalyticsSettings calls the PUT /api/v2/speechandtextanalytics/settings endpoint. Update Speech And Text Analytics Settings
 */
export declare function putSpeechandtextanalyticsSettings(
  client: GenesysPKCEClient,
  body: SpeechTextAnalyticsSettingsRequest,
  options?: putSpeechandtextanalyticsSettingsOptions
): Promise<SpeechTextAnalyticsSettingsResponse>;

/** Options for {@link putSpeechandtextanalyticsTopic}. */
export interface putSpeechandtextanalyticsTopicOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putSpeechandtextanalyticsTopic calls the PUT /api/v2/speechandtextanalytics/topics/{topicId} endpoint. Update existing Speech & Text Analytics topic
 */
export declare function putSpeechandtextanalyticsTopic(
  client: GenesysPKCEClient,
  topicId: string,
  body: TopicRequest,
  options?: putSpeechandtextanalyticsTopicOptions
): Promise<Topic>;

