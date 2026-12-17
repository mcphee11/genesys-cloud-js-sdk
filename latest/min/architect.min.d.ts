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

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface ArchitectExportJobStateResponse {
  /**
   * The command executed by the Architect Job
   * Allowed values: Publish, Create, Update, Export, Validate
   */
  command?: "Publish" | "Create" | "Update" | "Export" | "Validate";
  /**
   * The signed URL for downloading exported Architect data. If more than one flow was exported as part of the job, the URL provides a zipped folder containing all flows.
   */
  downloadUrl?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Warnings and Errors messages of the Architect Job
   */
  messages?: ArchitectJobMessage[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Status of the Architect Export Job
   * Allowed values: Registered, Started, Success, Failure
   */
  status?: "Registered" | "Started" | "Success" | "Failure";
}

export interface ArchitectFlowReference {
  /**
   * The flow identifier.
   */
  id?: string;
  /**
   * The flow name.
   */
  name?: string;
  /**
   * The flow type.
   * Allowed values: BOT, BUSINESSPROCESS, COMMONMODULE, DIGITALBOT, EMAILSEND, INBOUNDCALL, INBOUNDCHAT, INBOUNDEMAIL, INBOUNDSHORTMESSAGE, INQUEUECALL, INQUEUEEMAIL, INQUEUESHORTMESSAGE, OUTBOUNDCALL, SECURECALL, SPEECH, SURVEYINVITE, VOICE, VOICEMAIL, VOICESURVEY, WORKFLOW, WORKITEM
   */
  type?: string;
  /**
   * The flow version.
   */
  version?: string;
}

export interface ArchitectJobMessage {
  /**
   * The DateTime when the message was generated. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateTime?: string;
  /**
   * Structured information about the message, absent from the large majority of messages. Populated only by publish jobs, and only on errors raised when a Genesys Cloud entity reference in the flow definition could not be resolved. Export and validate jobs resolve an existing flow by id rather than processing a flow definition, so they never return it. Holds one entry per request captured within the failing lookup, ordered oldest request first, and more than one entry is normal. Entries for requests that succeeded are included alongside the request that failed. A lookup failure usually also produces a separate message with similar text and no details.
   * @readonly
   */
  details?: ArchitectJobMessageDetail[];
  /**
   * The text of the message.
   * @readonly
   */
  text?: string;
  /**
   * The message type.
   * Allowed values: Error, Warning, Unknown
   * @readonly
   */
  type?: "Error" | "Warning" | "Unknown";
}

export interface ArchitectJobMessageDetail {
  /**
   * The Genesys Cloud correlation id of the response, to quote when escalating to Genesys Cloud support. Set only when a response was received.
   * @readonly
   */
  correlationId?: string;
  /**
   * The transport error code, such as ECONNRESET. Set only when the request failed before any HTTP response was received, and never alongside statusCode.
   * @readonly
   */
  errorCode?: string;
  /**
   * The transport error message. Set only when the request failed before any HTTP response was received, and never alongside statusMessage.
   * @readonly
   */
  errorMessage?: string;
  /**
   * The HTTP method of the request.
   * @readonly
   */
  method?: string;
  /**
   * The body of the request, reported as sent and without redaction. Omitted when the request had no body, so it is absent for ordinary GET lookups and present for calls such as POST searches. Truncated to 4096 characters with a `...<truncated N chars>` suffix when longer.
   * @readonly
   */
  requestBody?: string;
  /**
   * The body of the response, reported as received and without redaction. Because entries are captured for requests that succeeded as well, this can carry data returned by a lookup that was unrelated to the failure. Omitted when the response had no body. Truncated to 4096 characters with a `...<truncated N chars>` suffix when longer.
   * @readonly
   */
  responseBody?: string;
  /**
   * The HTTP status code of the response. Set only when a response was received, and never alongside errorCode.
   * @readonly
   */
  statusCode?: number;
  /**
   * The HTTP status message of the response. Set only when a response was received, and never alongside errorMessage.
   * @readonly
   */
  statusMessage?: string;
  /**
   * The kind of information carried by this entry, which determines which of the other properties are set.
   * Allowed values: NetworkDiagnostic, Unknown
   * @readonly
   */
  type?: "NetworkDiagnostic" | "Unknown";
  /**
   * The URL of the request.
   * @readonly
   */
  url?: string;
}

export interface ArchitectJobStateResponse {
  /**
   * The command executed by the Architect Job
   * Allowed values: Publish, Create, Update, Export, Validate
   */
  command?: "Publish" | "Create" | "Update" | "Export" | "Validate";
  /**
   * Flow created from the Architect Job
   */
  flow?: AddressableEntityRef;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Warnings and Errors messages of the Architect Job
   */
  messages?: ArchitectJobMessage[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Status of the Architect Job
   * Allowed values: Registered, Started, Success, Failure
   */
  status?: "Registered" | "Started" | "Success" | "Failure";
}

export interface ArchitectValidateJobStateResponse {
  /**
   * The command executed by the Architect Job
   * Allowed values: Publish, Create, Update, Export, Validate
   */
  command?: "Publish" | "Create" | "Update" | "Export" | "Validate";
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Warnings and Errors messages of the Architect Job
   */
  messages?: ArchitectJobMessage[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Status of the Architect Validate Job
   * Allowed values: Registered, Started, Success, Failure
   */
  status?: "Registered" | "Started" | "Success" | "Failure";
}

export interface AudioFormat {
  /**
   * Bits per audio sample
   * @readonly
   */
  bitsPerSample?: number;
  /**
   * Number of audio channels
   * @readonly
   */
  channels?: number;
  /**
   * Audio encoding
   * Allowed values: ULAW, ALAW, PCM
   * @readonly
   */
  encoding?: "ULAW" | "ALAW" | "PCM";
  /**
   * Sample rate in hertz (Hz), for example 8000 or 16000
   * @readonly
   */
  sampleRate?: number;
}

export interface Biography {
  /**
   * Personal detailed description
   */
  biography?: string;
  /**
   * User education details
   */
  education?: Education[];
  hobbies?: string[];
  interests?: string[];
  spouse?: string;
}

export interface Capabilities {
  /**
   * Architect flow actions, mapped by action ID
   */
  actions?: Record<string, CapabilitiesAction>;
  /**
   * Architect flow data types, mapped by data type ID
   */
  dataTypes?: Record<string, CapabilitiesDataType>;
  /**
   * Architect dependency types, mapped by dependency type ID
   */
  dependencyTypes?: Record<string, CapabilitiesDependencyType>;
  eTag?: string;
  /**
   * Expansion metadata. e.g. flowType all to a list of all of the flow types
   */
  expansions?: Record<string, Record<string, string[]>>;
  /**
   * Architect features metadata
   */
  featureSupport?: CapabilitiesFeatureSupport;
  /**
   * Architect features status, mapped by feature ID
   */
  features?: Record<string, CapabilitiesAvailability>;
  /**
   * Architect flow types, mapped by flow type ID
   */
  flowTypes?: Record<string, CapabilitiesFlowType>;
  /**
   * Architect functions, mapped by function ID
   */
  functions?: Record<string, CapabilitiesFunction>;
  /**
   * Architect languages, mapped by language ID
   */
  languages?: Record<string, CapabilitiesLanguage>;
  /**
   * Information about the organization. e.g. list of available products
   */
  organization?: CapabilitiesOrganization;
}

export interface CapabilitiesAction {
  categoryInfo?: CapabilitiesCategoryInfo;
  flowTypes?: Record<string, CapabilitiesAvailability>;
  flowTypesDeprecated?: Record<string, CapabilitiesAvailability>;
  /**
   * Limit information for this action including per-flow invocation maximums
   * @readonly
   */
  limits?: CapabilitiesActionLimitInfo;
}

export interface CapabilitiesActionLimitInfo {
  /**
   * The maximum number of file attachments allowed per response
   * @readonly
   */
  fileAttachmentsPerResponseMax?: CapabilitiesLimitCondition;
  /**
   * The maximum number of times an action can be executed per flow instance
   * @readonly
   */
  invocationsPerFlowMax?: CapabilitiesLimitCondition;
  /**
   * The maximum number of iterations allowed per loop action instance
   * @readonly
   */
  loopCountMax?: CapabilitiesLimitCondition;
  /**
   * The maximum number of times a Send Notification action can be executed per flow instance for chat notifications
   * @readonly
   */
  notificationTypeChatInvocationsPerFlowMax?: CapabilitiesLimitCondition;
}

export interface CapabilitiesAvailability {
  isAvailable?: boolean;
  unavailableReason?: CapabilitiesUnavailableReason;
}

export interface CapabilitiesCategoryInfo {
  categoryId?: string;
  displayIndex?: number;
}

export interface CapabilitiesCopilot {
  /**
   * Whether copilot is enabled for this language
   * @readonly
   */
  enabled?: boolean;
}

export interface CapabilitiesDataType {
  allowCollection?: boolean;
  characteristics?: CapabilitiesDataTypeCharacteristicsModel;
  direction?: CapabilitiesDataTypeDirectionByObject;
  facets?: CapabilitiesDataTypeFacetsModel;
  flowTypes?: Record<string, CapabilitiesAvailability>;
  id?: string;
  isAbstract?: boolean;
  isAnAnyType?: CapabilitiesAvailability;
  isComplex?: boolean;
  isEnum?: boolean;
  isEnumContainer?: boolean;
  name?: string;
  properties?: CapabilitiesDataTypeProperty[];
  userCreatable?: CapabilitiesAvailability;
}

export interface CapabilitiesDataTypeCharacteristicModel {
  passthrough?: CapabilitiesFuncOpOverloadIdModel;
  properties?: string[];
  property?: string;
}

export interface CapabilitiesDataTypeCharacteristicsModel {
  equality?: CapabilitiesDataTypeCharacteristicModel;
  invariantString?: CapabilitiesDataTypeCharacteristicModel;
  localizedString?: CapabilitiesDataTypeCharacteristicModel;
}

export interface CapabilitiesDataTypeDirectionByObject {
  flow?: CapabilitiesDataTypeInputOutputInfo;
}

export interface CapabilitiesDataTypeFacetsLimit {
  booleanValue?: boolean;
  decimalValue?: number;
  integerValue?: number;
  stringValue?: string;
}

export interface CapabilitiesDataTypeFacetsModel {
  maxItems?: number;
  maxLength?: number;
  maximum?: CapabilitiesDataTypeFacetsLimit;
  maximumExclusive?: boolean;
  minItems?: number;
  minLength?: number;
  minimum?: CapabilitiesDataTypeFacetsLimit;
  minimumExclusive?: boolean;
}

export interface CapabilitiesDataTypeInputOutputInfo {
  inputAny?: Record<string, CapabilitiesAvailability>;
  inputColl?: Record<string, CapabilitiesAvailability>;
  inputOne?: Record<string, CapabilitiesAvailability>;
  inputOutputAny?: Record<string, CapabilitiesAvailability>;
  inputOutputColl?: Record<string, CapabilitiesAvailability>;
  inputOutputOne?: Record<string, CapabilitiesAvailability>;
  outputAny?: Record<string, CapabilitiesAvailability>;
  outputColl?: Record<string, CapabilitiesAvailability>;
  outputOne?: Record<string, CapabilitiesAvailability>;
}

export interface CapabilitiesDataTypeProperty {
  availability?: CapabilitiesAvailability;
  dataTypeId?: string;
  description?: string;
  enumGroup?: string;
  facets?: CapabilitiesDataTypeFacetsModel;
  id?: string;
  isCollection?: boolean;
  isComputed?: boolean;
  name?: string;
}

export interface CapabilitiesDependencyType {
  availability?: CapabilitiesAvailability;
  isVersioned?: boolean;
}

export interface CapabilitiesFeatureSupport {
  /**
   * Architect features metadata grammars
   */
  grammars?: CapabilitiesGrammarsSupport;
  /**
   * Architect features metadata natural language understanding
   */
  naturalLanguageUnderstanding?: CapabilitiesNluSupport;
  /**
   * Architect features metadata navigator
   */
  navigator?: CapabilitiesNavigatorSupport;
  /**
   * Architect features metadata speech to text
   */
  speechToText?: CapabilitiesSTTConfiguration;
  /**
   * Architect features metadata text to speech
   */
  textToSpeech?: CapabilitiesTTSConfiguration;
  /**
   * Architect features metadata workitems
   */
  workitems?: CapabilitiesWorkitemsSupport;
}

export interface CapabilitiesFlowComponent {
  canBeStartupObject?: boolean;
  isAvailable?: boolean;
  unavailableReason?: CapabilitiesUnavailableReason;
}

export interface CapabilitiesFlowType {
  components?: Record<string, CapabilitiesFlowComponent>;
  isAvailable?: boolean;
  isSecure?: boolean;
  /**
   * Limit information for this flow type
   * @readonly
   */
  limits?: CapabilitiesFlowTypeLimitInfo;
  maxSize?: number;
  supportsLanguages?: CapabilitiesFlowTypeLanguageSupport;
  unavailableReason?: CapabilitiesUnavailableReason;
  userCreatable?: CapabilitiesAvailability;
  /**
   * Flow type user variable limits
   * @readonly
   */
  userVariableLimits?: CapabilitiesFlowTypeUserVariableLimits;
}

export interface CapabilitiesFlowTypeLanguageSupport {
  isAvailable?: boolean;
  moreThanOneLanguage?: boolean;
  unavailableReason?: CapabilitiesUnavailableReason;
}

export interface CapabilitiesFlowTypeLimitInfo {
  /**
   * The maximum number of action executions allowed per flow instance of this type at runtime
   * @readonly
   */
  maxActionsPerFlow?: CapabilitiesLimitCondition;
  /**
   * The maximum number of seconds a flow instance of this type is allowed to run
   * @readonly
   */
  maxRuntimeDurationInSeconds?: CapabilitiesLimitCondition;
}

export interface CapabilitiesFlowTypeUserVariableLimits {
  /**
   * Maximum number of user variables for a given flow type
   * @readonly
   */
  maxCount?: number;
  /**
   * Maximum size associated with all of the user variables
   * @readonly
   */
  maxSize?: number;
}

export interface CapabilitiesFlowTypesAvailability {
  flowTypes?: Record<string, CapabilitiesAvailability>;
}

export interface CapabilitiesFuncOpOverloadIdModel {
  funcOp?: string;
  overloadId?: string;
}

export interface CapabilitiesFunction {
  overloads?: Record<string, CapabilitiesFlowTypesAvailability>;
}

export interface CapabilitiesGrammarsSupport {
  limits?: Record<string, number>;
}

export interface CapabilitiesKnowledgeBase {
  /**
   * Language to use for knowledgebase handling
   */
  language?: string;
}

export interface CapabilitiesLanguage {
  contexts?: CapabilitiesLanguageContextsModel;
  fallback?: string;
  features?: CapabilitiesLanguageFeatures;
  functions?: Record<string, CapabilitiesFunction>;
  isAvailable?: boolean;
  isDefault?: boolean;
  unavailableReason?: CapabilitiesUnavailableReason;
}

export interface CapabilitiesLanguageContextsModel {
  case?: string[];
  gender?: string[];
  quantity?: string[];
}

export interface CapabilitiesLanguageFeatures {
  collectInput?: CapabilitiesFlowTypesAvailability;
  copilot?: CapabilitiesCopilot;
  estimatedWaitTime?: CapabilitiesFlowTypesAvailability;
  knowledgeBase?: CapabilitiesKnowledgeBase;
  positionInQueue?: CapabilitiesFlowTypesAvailability;
  runtimeDataPlayback?: CapabilitiesFlowTypesAvailability;
  speechRec?: CapabilitiesFlowTypesAvailability;
  textToSpeech?: CapabilitiesLanguageTTS;
  transcription?: CapabilitiesFlowTypesAvailability;
  voicemail?: Record<string, CapabilitiesFlowTypesAvailability>;
}

export interface CapabilitiesLanguageTTS {
  engines?: Record<string, CapabilitiesLanguageTTSEngine>;
}

export interface CapabilitiesLanguageTTSEngine {
  flowTypes?: Record<string, CapabilitiesAvailability>;
  id?: string;
  isDefault?: boolean;
  voices?: Record<string, CapabilitiesLanguageTTSEngineVoice>;
}

export interface CapabilitiesLanguageTTSEngineVoice {
  isDefault?: boolean;
}

export interface CapabilitiesLimitCondition {
  /**
   * Flow-type-specific limit overrides that take precedence over the action-level default.  Only present on action limits.
   * @readonly
   */
  flowTypes?: Record<string, CapabilitiesLimitCondition>;
  /**
   * Whether this limit is available for the organization
   * @readonly
   */
  isAvailable?: boolean;
  /**
   * The resolved limit value
   * @readonly
   */
  value?: CapabilitiesLimitValue;
}

export interface CapabilitiesLimitValue {
  /**
   * The resolved integer limit value for the organization
   * @readonly
   */
  integerValue?: number;
  /**
   * The resolved string limit value for the organization
   * @readonly
   */
  stringValue?: string;
}

export interface CapabilitiesNavigatorSupport {
  supportedLanguages?: Record<string, CapabilitiesNavigatorSupportedLanguage>;
}

export interface CapabilitiesNavigatorSupportedLanguage {
}

export interface CapabilitiesNluSettings {
  limits?: Record<string, number>;
  supportedLanguages?: CapabilitiesNluSupportedLanguage[];
}

export interface CapabilitiesNluSupport {
  flowTypesToEngines?: Record<string, Record<string, string>>;
  limits?: Record<string, number>;
  nluEngines?: Record<string, CapabilitiesNluSettings>;
  supportedLanguages?: CapabilitiesNluSupportedLanguage[];
}

export interface CapabilitiesNluSupportedLanguage {
  /**
   * Establishes if administration actions are available/allowed for the supported language
   */
  intentClassification?: boolean;
  /**
   * The language tag, e.g. en-us, fr-ca, etc.
   * @readonly
   */
  language?: string;
  /**
   * The entity types that are supported for this language
   * @readonly
   */
  supportedEntityTypes?: string[];
}

export interface CapabilitiesOrganization {
  products?: string[];
}

export interface CapabilitiesSTTConfiguration {
  sttEngines?: Record<string, CapabilitiesSTTEngine>;
  sttSettings?: CapabilitiesSTTSettings;
}

export interface CapabilitiesSTTEngine {
  isDefault?: boolean;
  isGrammarBased?: boolean;
  name?: string;
  /**
   * If this STT engine has been deprecated or renamed, the identifier of the STT engine that should be used as a replacement
   * @readonly
   */
  replacedBy?: string;
  supportedLanguages?: string[];
}

export interface CapabilitiesSTTLanguageOverride {
  engine?: string;
}

export interface CapabilitiesSTTSettings {
  defaultEngine?: string;
  languageOverrides?: Record<string, CapabilitiesSTTLanguageOverride>;
}

export interface CapabilitiesTTSConfiguration {
  engines?: Record<string, CapabilitiesTTSEngine>;
}

export interface CapabilitiesTTSEngine {
  isSecure?: boolean;
  maxRequestLength?: number;
  name?: string;
  voices?: Record<string, CapabilitiesTTSVoice>;
}

export interface CapabilitiesTTSVoice {
  /**
   * The display name of the TTS voice
   */
  displayName?: string;
  /**
   * The gender of the TTS voice
   * Allowed values: Female, Male, Neutral, Unspecified
   */
  gender?: "Female" | "Male" | "Neutral" | "Unspecified";
  /**
   * The language supported by the TTS voice, as a lowercase language-region tag, e.g. en-us
   */
  language?: string;
  /**
   * The name of the TTS voice
   */
  name?: string;
  /**
   * The provider of the TTS voice. Values are defined by the upstream Speech Integration Service and driven by third-party vendor integrations, so new values may appear without a corresponding API change; treat as an opaque string
   */
  provider?: string;
  /**
   * The models supported by the TTS voice. Model identifiers are vendor-specific and are defined by the upstream Speech Integration Service, so new values may appear without a corresponding API change; treat as opaque strings
   */
  supportedModels?: string[];
  /**
   * The type of the TTS voice. Values are defined by the upstream Speech Integration Service, so new values may appear without a corresponding API change; treat as an opaque string
   */
  voiceType?: string;
}

export interface CapabilitiesUnavailableReason {
  customCondition?: string;
  enabled?: boolean;
  exceptionEncountered?: boolean;
  /**
   * The capability isn't available because a feature is not available
   */
  feature?: string;
  /**
   * The capability isn't available because all of a given set of features are not available
   */
  featuresAllOf?: string[];
  /**
   * The capability isn't available because a feature isn't available
   */
  featuresOneOf?: string[];
  /**
   * The capability isn't available because all of a given set of products are not available
   */
  productsAllOf?: string[];
  /**
   * The capability isn't available because a product is not available
   */
  productsOneOf?: string[];
  unavailableFeature?: string;
  unavailableProduct?: string;
}

export interface CapabilitiesWorkitemEvent {
  id?: string;
}

export interface CapabilitiesWorkitemsSupport {
  events?: CapabilitiesWorkitemEvent[];
}

export interface Chat {
  jabberId?: string;
}

export interface ConfusionDetails {
  /**
   * Confusion details between this utterance and other intents.
   */
  intents?: ConfusionIntentDetails[];
}

export interface ConfusionInfo {
  /**
   * Confusion details between this utterance and other intents.
   */
  intents?: ConfusionIntentInfo[];
}

export interface ConfusionIntentDetails {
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
  /**
   * Number of utterances in this intent which are similar to parent utterance.
   */
  utteranceCount?: number;
  /**
   * List of utterance which are similar to parent utterance.
   */
  utterances?: ConfusionUtterance[];
}

export interface ConfusionIntentInfo {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The name of the object.
   * @readonly
   */
  name?: string;
  /**
   * Number of utterances in this intent which are similar to parent utterance.
   */
  utteranceCount?: number;
}

export interface ConfusionUtterance {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Utterance's similarity score, 0 being dissimilar and 1 being very similar.
   */
  similarity?: number;
  /**
   * Utterance Text.
   */
  text?: string;
}

export interface ConsumedResourcesEntityListing {
  entities?: Dependency[];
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

export interface ConsumingResourcesEntityListing {
  entities?: Dependency[];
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

export interface Contact {
  /**
   * Email address or phone number for this contact type
   */
  address?: string;
  countryCode?: string;
  /**
   * Formatted version of the address property
   * @readonly
   */
  display?: string;
  /**
   * Use internal extension instead of address. Mutually exclusive with the address field.
   */
  extension?: string;
  /**
   * Integration tag value if this number is associated with an external integration.
   */
  integration?: string;
  /**
   * Allowed values: PHONE, EMAIL, SMS
   */
  mediaType?: "PHONE" | "EMAIL" | "SMS";
  /**
   * The type of this contact entry. Note: the PRIMARY email address cannot be changed via PATCH /api/v2/users/{userId}; submitting a modified value for the PRIMARY entry returns a 400 error.
   * Allowed values: PRIMARY, WORK, WORK2, WORK3, WORK4, HOME, MOBILE, MAIN, OTHER
   */
  type?: "PRIMARY" | "WORK" | "WORK2" | "WORK3" | "WORK4" | "HOME" | "MOBILE" | "MAIN" | "OTHER";
}

export interface CriteriaCategoryInfo {
  categoryId?: string;
  displayOrder?: number;
}

/**
 * A group of logical or a singular criteria used to create a query of executionData
 */
export interface CriteriaGroup {
  /**
   * These criteriaItems will be AND'd together to find a match.
   */
  and?: CriteriaItem[];
  /**
   * A singular critieriaItem to match.
   */
  criteria?: CriteriaItem;
  /**
   * These criteriaItems must all be false to find a match.
   */
  not?: CriteriaItem[];
  /**
   * These criteriaItems will be OR'd together to find a match.
   */
  or?: CriteriaItem[];
}

/**
 * A singular criteria used to query executionData.
 */
export interface CriteriaItem {
  /**
   * The id of the criteria to be checked.
   * Allowed values: FlowStartDateTime, FlowEndDateTime, ConversationId, WorkitemId, FlowType, FlowId, FlowErrorReason, FlowWarningReason, FlowAlternateExecutionId, FlowObjectExecutionId, FlowActionId, FlowActionType, FlowActionOutputPathId, FlowActionOutputPathName, FlowActionIdOutputPathId, FlowActionIdOutputPathName, FlowActionTypeOutputPathId, FlowActionTypeOutputPathName, BotId, BotErrorReason, BotFlowExecutionId, BotObjectExecutionId
   */
  key?: string;
  /**
   * The operator used to check on the criteria id.
   * Allowed values: eq, gt, gte, lt, lte, not, begins, not_null
   */
  operator?: "eq" | "gt" | "gte" | "lt" | "lte" | "not" | "begins" | "not_null";
  /**
   * The target value used to query on.
   */
  value?: string;
}

/**
 * Used to retrieve executionData based upon certain criteria
 */
export interface CriteriaQuery {
  /**
   * A list of CriteriaGroups which will be AND'd together to generate a result set.
   */
  query: CriteriaGroup[];
}

/**
 * Contains a metadata representation for a JSON schema stored in DataTables along with an optional field for the schema itself
 */
export interface DataTable {
  /**
   * The description from the JSON schema (equates to the Description field on the JSON schema.)
   */
  description?: string;
  /**
   * The division to which this entity belongs.
   */
  division?: WritableDivision;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * the schema as stored in the system.
   */
  schema?: JsonSchemaDocument;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

/**
 * State information for an export job of rows from a datatable
 */
export interface DataTableExportJob {
  /**
   * The current count of the number of records processed
   */
  countRecordsProcessed?: number;
  /**
   * The timestamp of when the export stopped (either successfully or unsuccessfully). Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCompleted?: string;
  /**
   * The timestamp of when the export began. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * The URL of the location at which the caller can download the export file, when available
   */
  downloadURI?: string;
  /**
   * Any error information, or null of the processing is not in an error state
   */
  errorInformation?: ErrorBody;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * The PureCloud user who started the export job
   */
  owner?: AddressableEntityRef;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the export job
   * Allowed values: Processing, Failed, Succeeded
   */
  status: "Processing" | "Failed" | "Succeeded";
}

export interface DataTableImportEntityListing {
  entities?: DataTableImportJob[];
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  total?: number;
}

/**
 * State information for an import job of rows to a datatable
 */
export interface DataTableImportJob {
  /**
   * The current count of the number of records deleted
   */
  countRecordsDeleted?: number;
  /**
   * The current count of the number of records that failed to import
   */
  countRecordsFailed?: number;
  /**
   * The current count of the number of records processed
   */
  countRecordsUpdated?: number;
  /**
   * The timestamp of when the import stopped (either successfully or unsuccessfully). Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCompleted?: string;
  /**
   * The timestamp of when the import began. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Any error information, or null of the processing is not in an error state
   */
  errorInformation?: ErrorBody;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The indication of whether the processing should remove rows that don't appear in the import file
   * Allowed values: ReplaceAll, Append
   */
  importMode?: "ReplaceAll" | "Append";
  name?: string;
  /**
   * The PureCloud user who started the import job
   */
  owner?: AddressableEntityRef;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the import job
   * Allowed values: WaitingForUpload, Processing, Failed, Succeeded
   */
  status: "WaitingForUpload" | "Processing" | "Failed" | "Succeeded";
  /**
   * Required headers when uploading a file through PUT request to the URL in the 'uploadURI' field
   * @readonly
   */
  uploadHeaders?: Record<string, string>;
  /**
   * The URL of the location at which the caller can upload the file to be imported
   */
  uploadURI?: string;
}

export interface DataTableRowEntityListing {
  entities?: Record<string, Record<string, unknown>>[];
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

export interface DataTablesDomainEntityListing {
  entities?: DataTable[];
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

export interface Dependency {
  deleted?: boolean;
  /**
   * The dependency identifier
   */
  id?: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  stateUnknown?: boolean;
  /**
   * Allowed values: ACDLANGUAGE, ACDSKILL, ACDWRAPUPCODE, AGENTICVIRTUALAGENT, AGENTICVIRTUALAGENTVERSION, AUDIOCONNECTORBOT, BOTCONNECTORBOT, BOTCONNECTORINTEGRATION, BOTFLOW, BRIDGEACTION, BUSINESSPROCESSFLOW, COMMONMODULEFLOW, COMPOSERSCRIPT, CONTACTLIST, CONVERSATIONCUSTOMATTRIBUTESCHEMA, CONVERSATIONSUMMARYSETTING, CUSTOMERSEGMENT, DATAACTION, DATATABLE, DECISIONTABLE, DIALOGENGINEBOT, DIALOGENGINEBOTVERSION, DIALOGFLOWAGENT, DIALOGFLOWCXAGENT, DIGITALAUDIO, DIGITALBOTCONNECTOR, DIGITALBOTCONNECTORINTEGRATION, DIGITALBOTFLOW, DIVISION, EMAILROUTE, EMAILSENDFLOW, EMERGENCYGROUP, EXTERNALMCPSERVERINTEGRATION, EXTERNALMCPTOOL, FILE, FLOWACTION, FLOWDATATYPE, FLOWMILESTONE, FLOWOUTCOME, GRAMMAR, GROUP, GUIDE, GUIDEVERSION, IMAGE, INBOUNDCALLFLOW, INBOUNDCHATFLOW, INBOUNDEMAILFLOW, INBOUNDSHORTMESSAGEFLOW, INQUEUECALLFLOW, INQUEUEEMAILFLOW, INQUEUESHORTMESSAGEFLOW, IVRCONFIGURATION, KNOWLEDGEBASE, KNOWLEDGEBASEDOCUMENT, KNOWLEDGESETTING, LANGUAGE, LEXBOT, LEXBOTALIAS, LEXV2BOT, LEXV2BOTALIAS, NLUDOMAIN, NUANCEMIXBOT, NUANCEMIXINTEGRATION, OAUTHCLIENT, OUTBOUNDCALLFLOW, QUEUE, RECORDINGPOLICY, RESPONSE, RESPONSEASSET, SCHEDULE, SCHEDULEGROUP, SECUREACTION, SECURECALLFLOW, SMSPHONENUMBER, STTENGINE, SURVEYFORM, SURVEYFORMCONTEXT, SURVEYINVITEFLOW, SYSTEMPROMPT, TTSENGINE, TTSVOICE, USER, USERPROMPT, UTILIZATIONLABEL, VIDEO, VOICEFLOW, VOICEMAILFLOW, VOICESURVEYFLOW, WIDGET, WORKFLOW, WORKITEMFLOW, WORKTYPE
   */
  type?: string;
  updated?: boolean;
  version?: string;
}

export interface DependencyObject {
  consumedResources?: Dependency[];
  consumingResources?: Dependency[];
  deleted?: boolean;
  /**
   * The dependency identifier
   */
  id?: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  stateUnknown?: boolean;
  /**
   * Allowed values: ACDLANGUAGE, ACDSKILL, ACDWRAPUPCODE, AGENTICVIRTUALAGENT, AGENTICVIRTUALAGENTVERSION, AUDIOCONNECTORBOT, BOTCONNECTORBOT, BOTCONNECTORINTEGRATION, BOTFLOW, BRIDGEACTION, BUSINESSPROCESSFLOW, COMMONMODULEFLOW, COMPOSERSCRIPT, CONTACTLIST, CONVERSATIONCUSTOMATTRIBUTESCHEMA, CONVERSATIONSUMMARYSETTING, CUSTOMERSEGMENT, DATAACTION, DATATABLE, DECISIONTABLE, DIALOGENGINEBOT, DIALOGENGINEBOTVERSION, DIALOGFLOWAGENT, DIALOGFLOWCXAGENT, DIGITALAUDIO, DIGITALBOTCONNECTOR, DIGITALBOTCONNECTORINTEGRATION, DIGITALBOTFLOW, DIVISION, EMAILROUTE, EMAILSENDFLOW, EMERGENCYGROUP, EXTERNALMCPSERVERINTEGRATION, EXTERNALMCPTOOL, FILE, FLOWACTION, FLOWDATATYPE, FLOWMILESTONE, FLOWOUTCOME, GRAMMAR, GROUP, GUIDE, GUIDEVERSION, IMAGE, INBOUNDCALLFLOW, INBOUNDCHATFLOW, INBOUNDEMAILFLOW, INBOUNDSHORTMESSAGEFLOW, INQUEUECALLFLOW, INQUEUEEMAILFLOW, INQUEUESHORTMESSAGEFLOW, IVRCONFIGURATION, KNOWLEDGEBASE, KNOWLEDGEBASEDOCUMENT, KNOWLEDGESETTING, LANGUAGE, LEXBOT, LEXBOTALIAS, LEXV2BOT, LEXV2BOTALIAS, NLUDOMAIN, NUANCEMIXBOT, NUANCEMIXINTEGRATION, OAUTHCLIENT, OUTBOUNDCALLFLOW, QUEUE, RECORDINGPOLICY, RESPONSE, RESPONSEASSET, SCHEDULE, SCHEDULEGROUP, SECUREACTION, SECURECALLFLOW, SMSPHONENUMBER, STTENGINE, SURVEYFORM, SURVEYFORMCONTEXT, SURVEYINVITEFLOW, SYSTEMPROMPT, TTSENGINE, TTSVOICE, USER, USERPROMPT, UTILIZATIONLABEL, VIDEO, VOICEFLOW, VOICEMAILFLOW, VOICESURVEYFLOW, WIDGET, WORKFLOW, WORKITEMFLOW, WORKTYPE
   */
  type?: string;
  updated?: boolean;
  version?: string;
}

export interface DependencyObjectEntityListing {
  entities?: DependencyObject[];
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

export interface DependencyStatus {
  buildId?: string;
  /**
   * OAuth client that initiated the build.
   */
  client?: DomainEntityRef;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCompleted?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateStarted?: string;
  failedObjects?: FailedObject[];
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
  /**
   * Allowed values: BUILDINCOMPLETE, BUILDINITIALIZING, BUILDINPROGRESS, BUILDQUEUED, NOTBUILT, OPERATIONAL, OPERATIONALNEEDSREBUILD
   */
  status?: "BUILDINCOMPLETE" | "BUILDINITIALIZING" | "BUILDINPROGRESS" | "BUILDQUEUED" | "NOTBUILT" | "OPERATIONAL" | "OPERATIONALNEEDSREBUILD";
  /**
   * User that initiated the build.
   */
  user?: User;
}

export interface DependencyType {
  /**
   * The dependency type identifier
   */
  id?: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  versioned?: boolean;
}

export interface DependencyTypeEntityListing {
  entities?: DependencyType[];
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

export interface Detail {
  entityId?: string;
  entityName?: string;
  errorCode?: string;
  fieldName?: string;
}

export interface Division {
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

export interface DomainEntityRef {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface DomainRole {
  /**
   * The ID of the role
   */
  id?: string;
  /**
   * The name of the role
   */
  name?: string;
}

export interface Education {
  /**
   * Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateEnd?: string;
  /**
   * Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateStart?: string;
  fieldOfStudy?: string;
  /**
   * Notes about education has a 2000 character limit
   */
  notes?: string;
  school?: string;
}

/**
 * An emergency flow associates a call flow to use in an emergency with the ivr(s) to route to it.
 */
export interface EmergencyCallFlow {
  /**
   * The call flow to execute in an emergency.
   */
  emergencyFlow?: DomainEntityRef;
  /**
   * The IVR(s) to route to the call flow during an emergency.
   */
  ivrs?: DomainEntityRef[];
}

/**
 * A group of emergency call flows to use in an emergency.
 */
export interface EmergencyGroup {
  /**
   * The ID of the user that created the resource.
   * @readonly
   */
  createdBy?: string;
  /**
   * The application that created the resource.
   * @readonly
   */
  createdByApp?: string;
  /**
   * The date the resource was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The date of the last modification to the resource. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The resource's description.
   */
  description?: string;
  /**
   * The division to which this entity belongs.
   */
  division?: WritableDivision;
  /**
   * The emergency call flow(s) to use during an emergency.
   */
  emergencyCallFlows?: EmergencyCallFlow[];
  /**
   * True if an emergency is occurring and the associated emergency call flow(s) should be used.  False otherwise.
   */
  enabled?: boolean;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The ID of the user that last modified the resource.
   * @readonly
   */
  modifiedBy?: string;
  /**
   * The application that last modified the resource.
   * @readonly
   */
  modifiedByApp?: string;
  /**
   * The name of the entity.
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Indicates if the resource is active, inactive, or deleted.
   * Allowed values: active, inactive, deleted
   * @readonly
   */
  state?: "active" | "inactive" | "deleted";
  /**
   * The current version of the resource.
   */
  version?: number;
}

/**
 * A group of call flows.
 */
export interface EmergencyGroupDivisionView {
  /**
   * The division to which this entity belongs.
   */
  division?: WritableDivision;
  /**
   * The emergency group identifier
   */
  id?: string;
  /**
   * The emergency group name
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface EmergencyGroupDivisionViewEntityListing {
  entities?: EmergencyGroupDivisionView[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  selfUri?: string;
  total?: number;
  /**
   * The total organization-wide number of entities.
   */
  totalNumberOfEntities?: number;
}

export interface EmergencyGroupListing {
  entities?: EmergencyGroup[];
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

export interface EmployerInfo {
  dateHire?: string;
  employeeId?: string;
  employeeType?: string;
  officialName?: string;
}

export interface Empty {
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

/**
 * Represents an individual result of an execution data lookup
 */
export interface ExecutionDataEntity {
  /**
   * A downloadable link to the execution data file.
   */
  downloadUri?: string;
  /**
   * If the retrieval failed (not found, no permission, etc;), this will be set true.
   */
  failed?: boolean;
  /**
   * The id of the execution requested
   */
  id?: string;
  /**
   * This will contain the http status code for the failure
   */
  statusCode?: string;
}

export interface ExecutionDataFlowSettingsResponse {
  /**
   * The time this setting was set. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * whether or not the setting is enabled.
   */
  enabled?: boolean;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * User that last changed the setting.
   */
  modifiedBy?: UserReference;
  /**
   * OAuth client that last changed the setting.
   */
  modifiedByClient?: DomainEntityRef;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

/**
 * Used to retrieve a set of executionData history by the respective ids
 */
export interface ExecutionDataRequest {
  /**
   * A list of ids to retrieve
   */
  ids: string[];
}

export interface ExecutionDataSettingsRequest {
  /**
   * whether or not the setting is enabled.
   */
  enabled: boolean;
}

export interface ExportDetails {
  /**
   * The export type for the flow. Default: 'Yaml'.
   * Allowed values: Architect, Yaml, FlowInfoSpec
   */
  exportType?: "Architect" | "Yaml" | "FlowInfoSpec";
  /**
   * Name to assign to the file after download. The extension will be automatically appended based on desired export type. Must contain only alphanumeric characters, underscores, or hyphens.
   */
  fileName?: string;
  /**
   * The flow to export. If you do not provide the flow ID, you must provide both the name and type.
   */
  flow: ArchitectFlowReference;
}

export interface FailedObject {
  errorCode?: string;
  id?: string;
  name?: string;
  version?: string;
}

export interface Flow {
  active?: boolean;
  checkedInVersion?: FlowVersion;
  /**
   * Compatible flow types designate which flow types are allowed to embed a flow’s configuration within their own flow configuration.  Currently the only flows that can be embedded are Common Module flows and the embedding flow can invoke them using the Call Common Module action.
   * @readonly
   */
  compatibleFlowTypes?: string[];
  currentOperation?: Operation;
  debugVersion?: FlowVersion;
  deleted?: boolean;
  description?: string;
  /**
   * The division to which this entity belongs.
   */
  division?: WritableDivision;
  /**
   * The flow identifier
   */
  id?: string;
  /**
   * json schema describing the inputs for the flow
   */
  inputSchema?: Record<string, unknown>;
  /**
   * OAuth client that has the flow locked.
   */
  lockedClient?: DomainEntityRef;
  /**
   * User that has the flow locked.
   */
  lockedUser?: User;
  /**
   * The flow name
   */
  name: string;
  /**
   * Information about the natural language understanding configuration for the published version of the flow
   * @readonly
   */
  nluInfo?: NluInfo;
  /**
   * json schema describing the outputs for the flow
   */
  outputSchema?: Record<string, unknown>;
  publishedBy?: User;
  publishedVersion?: FlowVersion;
  savedVersion?: FlowVersion;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * List of supported languages for the published version of the flow.
   * @readonly
   */
  supportedLanguages?: SupportedLanguage[];
  system?: boolean;
  /**
   * Allowed values: BOT, BUSINESSPROCESS, COMMONMODULE, DIGITALBOT, EMAILSEND, INBOUNDCALL, INBOUNDCHAT, INBOUNDEMAIL, INBOUNDSHORTMESSAGE, INQUEUECALL, INQUEUEEMAIL, INQUEUESHORTMESSAGE, OUTBOUNDCALL, SECURECALL, SPEECH, SURVEYINVITE, VOICE, VOICEMAIL, VOICESURVEY, WORKFLOW, WORKITEM
   */
  type?: string;
  /**
   * Indicates whether virtual agent is enabled for this flow.
   */
  virtualAgentEnabled?: boolean;
  worktypeId?: string;
}

/**
 * This is a set of enabled characteristics for the loglevel
 */
export interface FlowCharacteristics {
  /**
   * Communications are either audio or digital communications sent to or received from a participant.  An example here would be the initial greeting in an inbound call flow where it plays a greeting message to the participant.
   */
  communications?: boolean;
  /**
   * Whether to report flow error events.
   */
  eventError?: boolean;
  /**
   * Whether to report events other than errors or warnings such as a language change, loop event.
   */
  eventOther?: boolean;
  /**
   * Whether to report flow warning events.
   */
  eventWarning?: boolean;
  /**
   * Whether to report input setting input setting values and output data values for individual execution items above.  For example, if you have FlowExecutionInputOutputs and a Call Data Action ran in a flow, if FlowExecutionItems was enabled you'd see the fact a Call Data Action ran and the output path it took but nothing about which Data Action it ran, the input data sent to it at flow runtime and the data returned from it.  If you enable this characteristic, execution data will contain this additional detail.
   */
  executionInputOutputs?: boolean;
  /**
   * Whether to report execution data about individual actions, menus, states, tasks, etc. etc. that ran during execution of the flow.
   */
  executionItems?: boolean;
  /**
   * This characteristic specifies whether or not name information should be emitted in execution data such as action, task, state or even the flow name itself.  Names are very handy from a readability standpoint but they do take up additional space in flow execution data instances.
   */
  names?: boolean;
  /**
   * Whether to report assignment of values to variables in flow execution data. It's important to remember there is a difference between variable value assignments and output data from an action.  If you have a Call Digital Bot flow action in an Inbound Message flow and there is no variable bound to the Exit Reason output but FlowExecutionInputOutputs is enabled, you will still be able to see the exit reason from the digital bot flow in execution data even though it is not bound to a variable.
   */
  variables?: boolean;
}

export interface FlowDivisionView {
  /**
   * debug version information if there is a debug version
   */
  debugVersion?: FlowVersion;
  /**
   * the flow description
   */
  description?: string;
  /**
   * The division to which this entity belongs.
   */
  division?: WritableDivision;
  /**
   * The flow identifier
   */
  id?: string;
  /**
   * json schema describing the inputs for the flow
   */
  inputSchema?: JsonSchemaDocument;
  /**
   * The flow name
   */
  name: string;
  /**
   * json schema describing the outputs for the flow
   */
  outputSchema?: JsonSchemaDocument;
  /**
   * published version information if there is a published version
   */
  publishedVersion?: FlowVersion;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * List of supported languages for the published version of the flow.
   * @readonly
   */
  supportedLanguages?: SupportedLanguage[];
  /**
   * Allowed values: BOT, BUSINESSPROCESS, COMMONMODULE, DIGITALBOT, EMAILSEND, INBOUNDCALL, INBOUNDCHAT, INBOUNDEMAIL, INBOUNDSHORTMESSAGE, INQUEUECALL, INQUEUEEMAIL, INQUEUESHORTMESSAGE, OUTBOUNDCALL, SECURECALL, SPEECH, SURVEYINVITE, VOICE, VOICEMAIL, VOICESURVEY, WORKFLOW, WORKITEM
   */
  type?: string;
}

export interface FlowDivisionViewEntityListing {
  entities?: FlowDivisionView[];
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

export interface FlowEntityListing {
  entities?: Flow[];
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

/**
 * This is the metadata of an executionData entry for a flow.
 */
export interface FlowExecutionDataQueryResult {
  /**
   * The id of the conversation that executed this flow.
   */
  conversationId?: string;
  /**
   * The end time for the execution of this flow. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endDateTime?: string;
  /**
   * If the flow errored out this is the reason.
   */
  flowErrorReason?: string;
  /**
   * The id of the flow that was executed.
   */
  flowId?: string;
  /**
   * The name of the flow.
   */
  flowName?: string;
  /**
   * The type of flow.
   * Allowed values: bot, businessprocess, commonmodule, digitalbot, emailsend, inboundcall, inboundchat, inboundemail, inboundshortmessage, inqueuecall, inqueueshortmessage, inqueueemail, outboundcall, securecall, surveyinvite, voice, voicemail, voicesurvey, workflow, workitem
   */
  flowType?: string;
  /**
   * The version of the flow that was executed.
   */
  flowVersion?: string;
  /**
   * If the flow had a warning, this is the reason.
   */
  flowWarningReason?: string;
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
  /**
   * The start time for the execution of this flow. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startDateTime?: string;
  /**
   * The id of the workitem that executed this flow.
   */
  workitemId?: string;
}

/**
 * Parameters for launching a flow.
 */
export interface FlowExecutionLaunchRequest {
  /**
   * ID of the flow to launch.
   */
  flowId: string;
  /**
   * The version of the flow to launch. Omit this value (or supply null/empty) to use the latest published version.
   */
  flowVersion?: string;
  /**
   * Input values to the flow. Valid values are defined by a flow's input JSON schema.
   */
  inputData?: Record<string, Record<string, unknown>>;
  /**
   * A displayable name to assign to the new flow execution
   */
  name?: string;
}

/**
 * Response object from launching a flow.
 */
export interface FlowExecutionLaunchResponse {
  /**
   * The version of the flow that launched
   */
  flowVersion?: DomainEntityRef;
  /**
   * The flow execution ID
   */
  id?: string;
  /**
   * The flow execution name.
   */
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface FlowHealth {
  /**
   * Info about given flow version.
   */
  flowVersionInfo?: FlowHealthVersionInfo;
  /**
   * Health metrics information for the intents.
   */
  intents?: FlowHealthIntentInfo[];
  /**
   * Each language's status about its health computation.
   */
  languageInfo?: Record<string, LocaleInfo>;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface FlowHealthErrorInfo {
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

export interface FlowHealthIntent {
  /**
   * Info about given flow version.
   */
  flowVersionInfo?: FlowHealthIntentVersionInfo;
  /**
   * Health computation details for given language.
   */
  health?: HealthInfo;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Language provided for this intent's health.
   * Allowed values: en-us, en-gb, en-au, en-za, en-nz, en-ie, fr-ca, fr-fr, es-us, es-es, es-mx, de-de, it-it, pt-br, pt-pt, nl-nl
   */
  language?: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface FlowHealthIntentInfo {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Health computation info for each language.
   */
  languageHealth?: Record<string, LocaleHealth>;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface FlowHealthIntentUtterance {
  /**
   * Confusion details with other utterances.
   */
  confusionInfo?: ConfusionInfo;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Number of issues found for this utterance.
   */
  issueCount?: number;
  /**
   * Details about this utterance being an outlier or not.
   */
  outlierInfo?: OutlierInfo;
  /**
   * Validation results for this utterance.
   */
  staticValidationResults?: string[];
  /**
   * Utterance Text.
   */
  text?: string;
}

export interface FlowHealthIntentVersionInfo {
  /**
   * Given flow's Version Info.
   * @readonly
   */
  flowVersion?: AddressableEntityRef;
  /**
   * NLU Domain Info for this flow version.
   * @readonly
   */
  nluDomain?: AddressableEntityRef;
  /**
   * NLU Version Info for this flow version.
   * @readonly
   */
  nluVersion?: AddressableEntityRef;
}

export interface FlowHealthUtterance {
  /**
   * Confusion details with other utterances.
   */
  confusionInfo?: ConfusionDetails;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Number of issues found for this utterance.
   */
  issueCount?: number;
  /**
   * Language provided for this utterance's health.
   * Allowed values: en-us, en-gb, en-au, en-za, en-nz, en-ie, fr-ca, fr-fr, es-us, es-es, es-mx, de-de, it-it, pt-br, pt-pt, nl-nl
   */
  language?: string;
  /**
   * Details about this utterance being an outlier or not.
   */
  outlierInfo?: OutlierInfo;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Validation results for the utterance.
   */
  staticValidationResults?: string[];
  /**
   * Utterance Text.
   */
  text?: string;
}

export interface FlowHealthVersionInfo {
  /**
   * Given flow's Version Info.
   * @readonly
   */
  flowVersion?: AddressableEntityRef;
  /**
   * NLU Domain Info for this flow version.
   * @readonly
   */
  nluDomain?: AddressableEntityRef;
}

/**
 * This is a table of settings per a loglevel that define what will be logged in executionData when enabled (true)
 */
export interface FlowLogLevel {
  /**
   * Shows what characteristics are enabled for this log level
   */
  characteristics?: FlowCharacteristics;
  /**
   * The logLevel for this characteristics set
   * Allowed values: Unknown, Disabled, Base, Notes, VerboseNotes, All
   */
  level?: "Unknown" | "Disabled" | "Base" | "Notes" | "VerboseNotes" | "All";
}

/**
 * Defines a characteristic that can be captured by data providers
 */
export interface FlowLogLevelCharacteristicsDefinition {
  /**
   * If set, this is the id of the characteristic that this one depends on and it must be enabled for this to be enabled.
   * @readonly
   */
  dependsOn?: FlowCharacteristics;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The minimum level required for this characteristic to be enabled.
   * Allowed values: Unknown, Disabled, Base, Notes, VerboseNotes, All
   * @readonly
   */
  minimumLevel?: "Unknown" | "Disabled" | "Base" | "Notes" | "VerboseNotes" | "All";
}

/**
 * A set of available characteristic definitions
 */
export interface FlowLogLevelCharacteristicsDefinitions {
  /**
   * A list of characteristics that the loglevels will have that are available to the organization..
   * @readonly
   */
  characteristics?: FlowLogLevelCharacteristicsDefinition[];
  /**
   * A list of flow log levels available to the organization.
   * @readonly
   */
  logLevels?: FlowLogLevel[];
}

/**
 * Used to set the log level of a particular flow
 */
export interface FlowLogLevelRequest {
  /**
   * The log level characteristics currently set for this flow
   */
  logLevelCharacteristics: FlowLogLevel;
}

export interface FlowMilestone {
  /**
   * The flow milestone description.
   */
  description?: string;
  /**
   * The division to which this entity belongs.
   */
  division?: WritableDivision;
  /**
   * The flow milestone identifier
   * @readonly
   */
  id?: string;
  /**
   * The flow milestone name.
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface FlowMilestoneDivisionView {
  /**
   * The division to which this entity belongs.
   */
  division?: WritableDivision;
  /**
   * The flow milestone identifier
   */
  id?: string;
  /**
   * The flow milestone name
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface FlowMilestoneDivisionViewEntityListing {
  entities?: FlowMilestoneDivisionView[];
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

export interface FlowMilestoneListing {
  entities?: FlowMilestone[];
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

export interface FlowOutcome {
  currentOperation?: Operation;
  description?: string;
  /**
   * The division to which this entity belongs.
   */
  division?: WritableDivision;
  /**
   * The flow outcome identifier
   */
  id?: string;
  /**
   * The flow outcome name.
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface FlowOutcomeDivisionView {
  /**
   * The division to which this entity belongs.
   */
  division?: WritableDivision;
  /**
   * The flow outcome identifier
   */
  id?: string;
  /**
   * The flow outcome name
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface FlowOutcomeDivisionViewEntityListing {
  entities?: FlowOutcomeDivisionView[];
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

export interface FlowOutcomeListing {
  entities?: FlowOutcome[];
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

export interface FlowResultEntityListing {
  entities?: FlowExecutionDataQueryResult[];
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

/**
 * Details about the current state of a Flow execution
 */
export interface FlowRuntimeExecution {
  /**
   * The completion reason set at the flow completion time, if applicable.
   */
  completionReason?: string;
  /**
   * The conversation to which this Flow execution is related
   */
  conversation?: DomainEntityRef;
  /**
   * The time the flow completed, if applicable. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCompleted?: string;
  /**
   * The time the flow was launched. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateLaunched: string;
  /**
   * Additional information if the flow is in error
   */
  flowErrorInfo?: ErrorBody;
  /**
   * The Version of the flow definition of the flow execution.
   */
  flowVersion: FlowVersion;
  /**
   * The flow execution ID
   */
  id?: string;
  /**
   * The flow execution name.
   */
  name?: string;
  /**
   * List of the flow's output variables, if any. Output variables are only supplied for Completed flows.
   */
  outputData?: Record<string, Record<string, unknown>>;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The flow's running status, which indicates whether the flow is running normally or completed, etc.
   * Allowed values: UNKNOWN, RUNNING, ERROR, TERMINATED, COMPLETED, FAILED
   */
  status: "UNKNOWN" | "RUNNING" | "ERROR" | "TERMINATED" | "COMPLETED" | "FAILED";
}

/**
 * This is a table of settings per a loglevel that define what will be logged in executionData when enabled (true)
 */
export interface FlowSettingsResponse {
  /**
   * The time this log level was set. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The log level set for this flow
   */
  logLevelCharacteristics?: FlowLogLevel;
  /**
   * User that last changed the log level setting.
   */
  modifiedBy?: UserReference;
  /**
   * OAuth client that last changed the log level setting.
   */
  modifiedByClient?: DomainEntityRef;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The Flow Type
   * Allowed values: bot, businessprocess, commonmodule, digitalbot, emailsend, inboundcall, inboundchat, inboundemail, inboundshortmessage, inqueuecall, inqueueshortmessage, inqueueemail, outboundcall, securecall, surveyinvite, voice, voicemail, voicesurvey, workflow, workitem
   */
  type?: string;
}

export interface FlowSettingsResponseEntityListing {
  entities?: FlowSettingsResponse[];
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

export interface FlowVersion {
  commitVersion?: string;
  /**
   * Compatible flow types designate which flow types are allowed to embed a flow’s configuration within their own flow configuration.  Currently the only flows that can be embedded are Common Module flows and the embedding flow can invoke them using the Call Common Module action.
   * @readonly
   */
  compatibleFlowTypes?: string[];
  configurationUri?: string;
  configurationVersion?: string;
  createdBy?: User;
  createdByClient?: DomainEntityRef;
  dateCheckedIn?: number;
  dateCreated?: number;
  /**
   * The date this version became the published version of the flow. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  datePublished?: string;
  /**
   * The date this version was no longer the published version of the flow. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  datePublishedEnd?: string;
  dateSaved?: number;
  debug?: boolean;
  generationId?: string;
  /**
   * The flow version identifier
   */
  id?: string;
  inputSchema?: JsonSchemaDocument;
  name?: string;
  /**
   * Information about the natural language understanding configuration for the flow version
   * @readonly
   */
  nluInfo?: NluInfo;
  outputSchema?: JsonSchemaDocument;
  publishResultUri?: string;
  secure?: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * List of supported languages for this version of the flow
   * @readonly
   */
  supportedLanguages?: SupportedLanguage[];
  /**
   * Allowed values: PUBLISH, CHECKIN, SAVE
   */
  type?: "PUBLISH" | "CHECKIN" | "SAVE";
  /**
   * Indicates whether virtual agent is enabled for this flow.
   */
  virtualAgentEnabled?: boolean;
}

export interface FlowVersionEntityListing {
  entities?: FlowVersion[];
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

/**
 * The response for QueryCapabilities which contains the allowed criteria, flow types and action types for the organization.
 */
export interface FlowsQueryCriteriaResponse {
  /**
   * The is a list of action types the organization has access to.
   */
  actionTypes?: string[];
  /**
   * The is a list of allowed criteria to query on.
   */
  criteria?: QueryCriteria[];
  /**
   * The is a list of potential error codes the organization may encounter.
   */
  errorCodes?: string[];
  /**
   * The is a list of flow types the organization has access to.
   */
  flowTypes?: string[];
  /**
   * The is a list of potential warning codes the organization may encounter.
   */
  warningCodes?: string[];
}

export interface Geolocation {
  city?: string;
  country?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  latitude?: number;
  locations?: LocationDefinition[];
  longitude?: number;
  name?: string;
  /**
   * A boolean used to tell whether or not to set this geolocation client as the primary on a PATCH
   */
  primary?: boolean;
  region?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * A string used to describe the type of client the geolocation is being updated from e.g. ios, android, web, etc.
   */
  type?: string;
}

/**
 * This is a list of executionData links that can be used to download the complete executionData
 */
export interface GetFlowExecutionDataJobResult {
  /**
   * On jobState = Success this field will be populated with the list of results of files for download.
   */
  entities?: ExecutionDataEntity[];
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The state of the backend process to prep the files for download.
   * Allowed values: Registered, Running, Success, Failed
   */
  jobState?: "Registered" | "Running" | "Success" | "Failed";
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface Grammar {
  description?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * List of languages configured for this grammar
   * @readonly
   */
  languages?: GrammarLanguage[];
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface GrammarFileUploadRequest {
  /**
   * Allowed values: gram, grxml
   */
  fileType?: "gram" | "grxml";
}

export interface GrammarLanguage {
  /**
   * Additional information about the associated dtmf file
   */
  dtmfFileMetadata?: GrammarLanguageFileMetadata;
  /**
   * The URL to the DTMF mode file associated with this grammar language
   * @readonly
   */
  dtmfFileUrl?: string;
  /**
   * The ID of the grammar associated with this grammar language
   */
  grammarId?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  language?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Additional information about the associated voice file
   */
  voiceFileMetadata?: GrammarLanguageFileMetadata;
  /**
   * The URL to the voice mode file associated with this grammar language
   * @readonly
   */
  voiceFileUrl?: string;
}

export interface GrammarLanguageFileMetadata {
  /**
   * The date the file was uploaded. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateUploaded?: string;
  /**
   * The name of the file as defined by the user
   */
  fileName?: string;
  /**
   * The size of the file in bytes
   */
  fileSizeBytes?: number;
  /**
   * The extension of the file
   * Allowed values: Gram, Grxml
   */
  fileType?: "Gram" | "Grxml";
}

export interface GrammarLanguageUpdate {
  /**
   * Additional information about the associated dtmf file
   */
  dtmfFileMetadata?: GrammarLanguageFileMetadata;
  /**
   * Additional information about the associated voice file
   */
  voiceFileMetadata?: GrammarLanguageFileMetadata;
}

export interface GrammarListing {
  entities?: Grammar[];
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

export interface Group {
  addresses?: GroupContact[];
  /**
   * Allow calls to be placed to this group.
   */
  callsEnabled?: boolean;
  /**
   * Last modified date/time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  description?: string;
  /**
   * Email address for the group.
   */
  email?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  images?: Image[];
  /**
   * Allow owners to be included as members of the group
   */
  includeOwners?: boolean;
  /**
   * Number of members.
   * @readonly
   */
  memberCount?: number;
  /**
   * The group name.
   */
  name: string;
  /**
   * Owners of the group
   */
  owners?: User[];
  /**
   * Allow roles to be assigned to this group
   */
  rolesEnabled?: boolean;
  /**
   * Are membership rules visible to the person requesting to view the group
   */
  rulesVisible: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Active, inactive, or deleted state.
   * Allowed values: active, inactive, deleted
   * @readonly
   */
  state?: "active" | "inactive" | "deleted";
  /**
   * Type of group.
   * Allowed values: official, social
   */
  type: "official" | "social";
  /**
   * Current version for this resource.
   * @readonly
   */
  version?: number;
  /**
   * Who can view this group
   * Allowed values: public, owners, members
   */
  visibility: "public" | "owners" | "members";
}

export interface GroupContact {
  /**
   * Phone number for this contact type
   */
  address: string;
  /**
   * Formatted version of the address property
   * @readonly
   */
  display?: string;
  /**
   * Extension is set if the number is e164 valid
   */
  extension?: string;
  /**
   * Media type of the address
   * Allowed values: PHONE
   */
  mediaType: "PHONE";
  /**
   * Contact type of the address
   * Allowed values: GROUPRING, GROUPPHONE
   */
  type: "GROUPRING" | "GROUPPHONE";
}

export interface HealthInfo {
  /**
   * Error details for the intent, if any.
   */
  errorInfo?: FlowHealthErrorInfo;
  /**
   * Number of issues found in the intent.
   */
  issueCount?: number;
  /**
   * Overall health score for the intent ranged between 0 and 100 as 100 is the perfect health score.
   */
  overallScore?: number;
  /**
   * Validation results for the intent.
   */
  staticValidationResults?: string[];
  /**
   * Status of health computation for this intent.
   * Allowed values: InProgress, Completed, Error
   */
  status?: "InProgress" | "Completed" | "Error";
  /**
   * Utterances for this intent.
   */
  utterances?: FlowHealthIntentUtterance[];
}

export interface HistoryEntry {
  /**
   * The action performed
   * Allowed values: CHECKIN, CHECKOUT, CREATE, DEACTIVATE, DEBUG, DELETE, PUBLISH, REVERT, SAVE, TRANSCODE, UPDATE, UPLOAD
   */
  action?: "CHECKIN" | "CHECKOUT" | "CREATE" | "DEACTIVATE" | "DEBUG" | "DELETE" | "PUBLISH" | "REVERT" | "SAVE" | "TRANSCODE" | "UPDATE" | "UPLOAD";
  agenticVirtualAgentEnabled?: boolean;
  /**
   * OAuth client associated with this entry.
   */
  client?: DomainEntityRef;
  /**
   * For actions performed not on the item itself, but on a sub-item, this field identifies the sub-item by name.  For example, for actions performed on prompt resources, this will be the prompt resource name.
   */
  resource?: string;
  secure?: boolean;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  timestamp?: string;
  /**
   * User associated with this entry.
   */
  user?: User;
  version?: string;
  virtualAgentEnabled?: boolean;
}

export interface HistoryListing {
  /**
   * Action name
   * Allowed values: CREATE, CHECKIN, CHECKOUT, DEBUG, DELETE, HISTORY, PUBLISH, REVERT, SAVE, STATE_CHANGE, UPDATE, VALIDATE
   */
  actionName?: "CREATE" | "CHECKIN" | "CHECKOUT" | "DEBUG" | "DELETE" | "HISTORY" | "PUBLISH" | "REVERT" | "SAVE" | "STATE_CHANGE" | "UPDATE" | "VALIDATE";
  /**
   * Action status
   * Allowed values: LOCKED, UNLOCKED, STARTED, PENDING_GENERATION, PENDING_BACKEND_NOTIFICATION, SUCCESS, FAILURE
   */
  actionStatus?: "LOCKED" | "UNLOCKED" | "STARTED" | "PENDING_GENERATION" | "PENDING_BACKEND_NOTIFICATION" | "SUCCESS" | "FAILURE";
  client?: DomainEntityRef;
  complete?: boolean;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  completed?: string;
  description?: string;
  entities?: HistoryEntry[];
  errorCode?: string;
  errorDetails?: Detail[];
  errorMessage?: string;
  errorMessageParams?: Record<string, string>;
  id?: string;
  name?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  started?: string;
  system?: boolean;
  total?: number;
  user?: User;
}

/**
 * Defines the phone numbers, operating hours, and the Architect flows to execute for an IVR.
 */
export interface IVR {
  /**
   * The Architect flow to execute during the hours an organization is closed.
   */
  closedHoursFlow?: DomainEntityRef;
  /**
   * The ID of the user that created the resource.
   * @readonly
   */
  createdBy?: string;
  /**
   * The application that created the resource.
   * @readonly
   */
  createdByApp?: string;
  /**
   * The date the resource was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The date of the last modification to the resource. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The resource's description.
   */
  description?: string;
  /**
   * The division to which this entity belongs.
   */
  division?: WritableDivision;
  /**
   * The phone number(s) to contact the IVR by.  Each phone number must be unique and not in use by another resource.  For example, a user and an iVR cannot have the same phone number.
   */
  dnis?: string[];
  /**
   * The Architect flow to execute during an organization's holiday hours.
   */
  holidayHoursFlow?: DomainEntityRef;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The ID of the user that last modified the resource.
   * @readonly
   */
  modifiedBy?: string;
  /**
   * The application that last modified the resource.
   * @readonly
   */
  modifiedByApp?: string;
  /**
   * The name of the entity.
   */
  name: string;
  /**
   * The Architect flow to execute during the hours an organization is open.
   */
  openHoursFlow?: DomainEntityRef;
  /**
   * The schedule group defining the open and closed hours for an organization.  If this is provided, an open flow and a closed flow must be specified as well.
   */
  scheduleGroup?: DomainEntityRef;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Indicates if the resource is active, inactive, or deleted.
   * Allowed values: active, inactive, deleted
   * @readonly
   */
  state?: "active" | "inactive" | "deleted";
  /**
   * The current version of the resource.
   */
  version?: number;
}

/**
 * An ivr.
 */
export interface IVRDivisionView {
  /**
   * The division to which this entity belongs.
   */
  division?: WritableDivision;
  /**
   * The ivr identifier
   */
  id?: string;
  /**
   * The ivr name
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface IVRDivisionViewEntityListing {
  entities?: IVRDivisionView[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  selfUri?: string;
  total?: number;
  /**
   * The total organization-wide number of entities.
   */
  totalNumberOfEntities?: number;
}

export interface IVREntityListing {
  entities?: IVR[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  selfUri?: string;
  total?: number;
  /**
   * The total organization-wide number of entities.
   */
  totalNumberOfEntities?: number;
}

export interface IVRIdentityResolutionConfig {
  /**
   * The division to use when performing identity resolution.
   */
  division?: WritableStarrableDivision;
  /**
   * Whether the channel should resolve identities
   */
  resolveIdentities: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface Image {
  imageUri?: string;
  /**
   * Height and/or width of image. ex: 640x480 or x128
   */
  resolution?: string;
}

export interface Intent {
  description?: string;
  name?: string;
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

/**
 * A JSON Schema document.
 */
export interface JsonSchemaDocument {
  $schema?: string;
  additionalProperties?: Record<string, unknown>;
  description?: string;
  id?: string;
  properties?: Record<string, Record<string, unknown>>;
  required?: string[];
  title?: string;
  type?: string;
}

export interface Limit {
  key?: string;
  /**
   * Allowed values: agent.assistant, agentic.intent.classifier, agentic.virtual.agents, ai.inference, analytics.agents, analytics.alerting, analytics.data.extraction, analytics, analytics.realtime, analytics.reporting.settings, anomaly.detection, architect, audiohook, audiohook.monitor, audit, auth.api, authorization, automation.testing, bots, bots.voice, business.rules, callback, case.management, cobrowse, content.management, conversation, copilot, dataactions, datatables, directory, dsar, email, employee.engagement, event.orchestration, external.contacts, external.events.data.ingestion, gamification, gcv, gdpr, groups, guides, historical.adherence, infrastructureascode, integrations, intent.miner, internal.messaging, journey, knowledge, language.understanding, learning, limit.registry, marketplace, mcp.analytics.aggregates, mcp, media.communications, messaging, micro.frontend, multi.org, notifications, onboarding, organization.notice, outbound, platform.api, predictive.routing, presence, quality, recording, response.management, routing, scim, screen.monitoring, sda, search, secondary.automation.testing, skills, social.media, speech.and.text.analytics, speech.integration, supportability, task.management, telephony.configuration, usage, users, users.rules, video, voice.transcription, web.deployments, web.messaging, webchat, webhooks, workforce.management.adherence, workforce.management.agent.availability, workforce.management.forecast, workforce.management, workforce.management.scheduling.preferences, workforce.management.self.schedule, workforce.management.shift.trading, system
   */
  namespace?: string;
  value?: number;
}

export interface LocaleFlowVersionInfo {
  /**
   * NLU Version Info for this flow version.
   */
  nluVersion?: AddressableEntityRef;
}

export interface LocaleHealth {
  /**
   * Number of issues found in the intent.
   */
  issueCount?: number;
  /**
   * Overall health score for the intent.
   */
  overallScore?: number;
  /**
   * Validation results for the intent.
   */
  staticValidationResults?: string[];
}

export interface LocaleInfo {
  /**
   * Error details for the flow version, if any.
   */
  errorInfo?: FlowHealthErrorInfo;
  /**
   * Info about given flow version.
   */
  flowVersionInfo?: LocaleFlowVersionInfo;
  /**
   * Status of health computation for this flow version.
   * Allowed values: InProgress, Completed, Error
   */
  status?: "InProgress" | "Completed" | "Error";
}

export interface Location {
  /**
   * Users coordinates on the floorplan. Only used when floorplanImage is set
   */
  coordinates?: Record<string, number>;
  /**
   * Unique identifier for the location floorplan image
   * @readonly
   */
  floorplanId?: string;
  /**
   * Unique identifier for the location
   */
  id?: string;
  locationDefinition?: LocationDefinition;
  /**
   * Optional description on the users location
   */
  notes?: string;
}

export interface LocationAddress {
  city?: string;
  country?: string;
  countryName?: string;
  state?: string;
  street1?: string;
  street2?: string;
  zipcode?: string;
}

export interface LocationAddressVerificationDetails {
  /**
   * Finished time of address verification process. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateFinished?: string;
  /**
   * Time started of address verification process. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateStarted?: string;
  /**
   * Third party service used for address verification
   */
  service?: string;
  /**
   * Status of address verification process
   * Allowed values: Pending, InProgress, Retry, Complete, Failed
   */
  status?: "Pending" | "InProgress" | "Retry" | "Complete" | "Failed";
}

export interface LocationDefinition {
  address?: LocationAddress;
  /**
   * Boolean field which states if the address has been stored for E911
   * @readonly
   */
  addressStored?: boolean;
  /**
   * Address verification information, retrieve dwith the ?expand=addressVerificationDetails query parameter
   * @readonly
   */
  addressVerificationDetails?: LocationAddressVerificationDetails;
  /**
   * Boolean field which states if the address has been verified as an actual address
   * @readonly
   */
  addressVerified?: boolean;
  /**
   * Site contact for the location entity
   */
  contactUser?: AddressableEntityRef;
  /**
   * Emergency number for the location entity
   */
  emergencyNumber?: LocationEmergencyNumber;
  /**
   * Floorplan images of the location entity, retrieved with ?expand=images query parameter
   * @readonly
   */
  floorplanImage?: LocationImage[];
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  images?: string;
  name?: string;
  /**
   * Notes for the location entity
   */
  notes?: string;
  /**
   * A list of ancestor IDs in order
   * @readonly
   */
  path?: string[];
  /**
   * Profile image of the location entity, retrieved with ?expand=images query parameter
   * @readonly
   */
  profileImage?: LocationImage[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Current state of the location entity
   * Allowed values: active, deleted
   */
  state?: "active" | "deleted";
  /**
   * Current version of the location entity, value to be supplied should be retrieved by a GET or on create/update response
   */
  version?: number;
}

export interface LocationEmergencyNumber {
  e164?: string;
  number?: string;
  /**
   * The type of emergency number.
   * Allowed values: default, elin
   */
  type?: "default" | "elin";
}

export interface LocationImage {
  imageUri?: string;
  /**
   * Height and/or width of image. ex: 640x480 or x128
   */
  resolution?: string;
}

export interface MediaSummary {
  contactCenter?: MediaSummaryDetail;
  enterprise?: MediaSummaryDetail;
}

export interface MediaSummaryDetail {
  active?: number;
  acw?: number;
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

export interface NluInfo {
  /**
   * @readonly
   */
  domain?: AddressableEntityRef;
  engineVersion?: string;
  intents?: Intent[];
  nluData?: NluDomainVersion;
  /**
   * @readonly
   */
  version?: NluDomainVersion;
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

export interface OAuthLastTokenIssued {
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateIssued?: string;
}

export interface Operation {
  /**
   * Action name
   * Allowed values: CREATE, CHECKIN, CHECKOUT, DEBUG, DELETE, HISTORY, PUBLISH, REVERT, SAVE, STATE_CHANGE, UPDATE, VALIDATE
   */
  actionName?: "CREATE" | "CHECKIN" | "CHECKOUT" | "DEBUG" | "DELETE" | "HISTORY" | "PUBLISH" | "REVERT" | "SAVE" | "STATE_CHANGE" | "UPDATE" | "VALIDATE";
  /**
   * Action status
   * Allowed values: LOCKED, UNLOCKED, STARTED, PENDING_GENERATION, PENDING_BACKEND_NOTIFICATION, SUCCESS, FAILURE
   */
  actionStatus?: "LOCKED" | "UNLOCKED" | "STARTED" | "PENDING_GENERATION" | "PENDING_BACKEND_NOTIFICATION" | "SUCCESS" | "FAILURE";
  client?: DomainEntityRef;
  complete?: boolean;
  errorCode?: string;
  errorDetails?: Detail[];
  errorMessage?: string;
  errorMessageParams?: Record<string, string>;
  id?: string;
  user?: User;
}

export interface OutOfOffice {
  active?: boolean;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endDate?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  indefinite?: boolean;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startDate?: string;
  user?: User;
}

export interface OutlierInfo {
  /**
   * Boolean to identify if an outlier or not.
   */
  outlier?: boolean;
  /**
   * Outlier score for this utterance. The score is always 0 or greater and higher the score, the more outlier.
   */
  score?: number;
}

export interface PresenceDefinition {
  /**
   * description
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  systemPresence?: string;
}

export interface Prompt {
  /**
   * Current prompt operation status
   * @readonly
   */
  currentOperation?: Operation;
  description?: string;
  /**
   * The division to which this entity belongs.
   */
  division?: WritableStarrableDivision;
  /**
   * The prompt identifier
   */
  id?: string;
  /**
   * The prompt name.
   */
  name: string;
  /**
   * List of resources associated with this prompt
   * @readonly
   */
  resources?: PromptAsset[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface PromptAsset {
  /**
   * Audio format info
   * @readonly
   */
  audioFormat?: AudioFormat;
  durationSeconds?: number;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Prompt resource language
   * @readonly
   */
  language?: string;
  /**
   * Whether or not this resource locale is the default for the language
   * @readonly
   */
  languageDefault?: boolean;
  /**
   * URI of the resource audio
   * @readonly
   */
  mediaUri?: string;
  name?: string;
  /**
   * Associated prompt ID
   * @readonly
   */
  promptId?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  tags?: Record<string, string[]>;
  /**
   * Text of the resource
   */
  text?: string;
  /**
   * Text to speech of the resource
   */
  ttsString?: string;
  /**
   * Audio upload status
   * Allowed values: created, uploaded, transcoded, transcodeFailed
   * @readonly
   */
  uploadStatus?: "created" | "uploaded" | "transcoded" | "transcodeFailed";
  /**
   * Deprecated. This was use for uploading the resource audio.
   * @readonly
   */
  uploadUri?: string;
}

export interface PromptAssetCreate {
  /**
   * Audio format info
   * @readonly
   */
  audioFormat?: AudioFormat;
  durationSeconds?: number;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The prompt language.
   */
  language: string;
  /**
   * Whether or not this resource locale is the default for the language
   * @readonly
   */
  languageDefault?: boolean;
  /**
   * URI of the resource audio
   * @readonly
   */
  mediaUri?: string;
  name?: string;
  /**
   * Associated prompt ID
   * @readonly
   */
  promptId?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  tags?: Record<string, string[]>;
  /**
   * Text of the resource
   */
  text?: string;
  /**
   * Text to speech of the resource
   */
  ttsString?: string;
  /**
   * Audio upload status
   * Allowed values: created, uploaded, transcoded, transcodeFailed
   * @readonly
   */
  uploadStatus?: "created" | "uploaded" | "transcoded" | "transcodeFailed";
  /**
   * Deprecated. This was use for uploading the resource audio.
   * @readonly
   */
  uploadUri?: string;
}

export interface PromptAssetEntityListing {
  entities?: PromptAsset[];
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

export interface PromptEntityListing {
  entities?: Prompt[];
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

/**
 * A criteria type that can be used in tandem with other criteria type to create queries of executionData
 */
export interface QueryCriteria {
  /**
   * A logical grouping and display order for this item.
   */
  categoryInfo?: CriteriaCategoryInfo;
  /**
   * The executionData type that this criteria item can be used on.
   */
  criteriaGroups?: string[];
  /**
   * The is the name of the criteria that can be queried.
   * Allowed values: FlowStartDateTime, FlowEndDateTime, ConversationId, WorkitemId, FlowType, FlowId, FlowErrorReason, FlowWarningReason, FlowAlternateExecutionId, FlowObjectExecutionId, FlowActionId, FlowActionType, FlowActionOutputPathId, FlowActionOutputPathName, FlowActionIdOutputPathId, FlowActionIdOutputPathName, FlowActionTypeOutputPathId, FlowActionTypeOutputPathName, BotId, BotErrorReason, BotFlowExecutionId, BotObjectExecutionId
   */
  criteriaKey?: string;
  /**
   * The type of data for the criteria (string, int, etc).
   * Allowed values: string, guid, dateTime
   */
  dataType?: "string" | "guid" | "dateTime";
  /**
   * The is the description of the criteria.
   */
  description?: string;
  /**
   * A list of operators that can be used on this criteria.
   */
  operators?: string[];
}

export interface RegisterArchitectExportJob {
  /**
   * A list of the flows to be exported.
   */
  flows: ExportDetails[];
}

export interface RegisterArchitectExportJobResponse {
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
   * The status of the export job.
   * Allowed values: Registered, Started, Success, Failure
   */
  status?: "Registered" | "Started" | "Success" | "Failure";
  /**
   * The number of flows submitted for export.
   */
  totalFlows?: number;
}

export interface RegisterArchitectJobRequest {
  /**
   * If true, flow stubs will be created for any dependencies during the job.
   */
  createStubs?: boolean;
}

export interface RegisterArchitectJobResponse {
  /**
   * Required headers when uploading a file through PUT request to the URL
   * @readonly
   */
  headers?: Record<string, string>;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Presigned URL to upload the file in S3
   * @readonly
   */
  presignedUrl?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface RegisterArchitectValidateJob {
  /**
   * A list of the flows to be validated.
   */
  flows: ValidateDetails[];
}

export interface RegisterArchitectValidateJobResponse {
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
   * The status of the validate job.
   * Allowed values: Registered, Started, Success, Failure
   */
  status?: "Registered" | "Started" | "Success" | "Failure";
  /**
   * The number of flows submitted for validation.
   */
  totalFlows?: number;
}

export interface ResourceConditionNode {
  /**
   * Allowed values: AND, OR
   */
  conjunction?: "AND" | "OR";
  operands?: ResourceConditionValue[];
  /**
   * Allowed values: EQ, IN, GE, GT, LE, LT
   */
  operator?: "EQ" | "IN" | "GE" | "GT" | "LE" | "LT";
  terms?: ResourceConditionNode[];
  variableName?: string;
}

export interface ResourceConditionValue {
  /**
   * Allowed values: SCALAR, VARIABLE, USER, QUEUE, TEAM
   */
  type?: "SCALAR" | "VARIABLE" | "USER" | "QUEUE" | "TEAM";
  value?: string;
}

export interface ResourcePermissionPolicy {
  actionSet?: string[];
  actionSetKey?: string;
  allowConditions?: boolean;
  domain?: string;
  entityName?: string;
  id?: string;
  namedResources?: string[];
  policyDescription?: string;
  policyName?: string;
  resourceCondition?: string;
  resourceConditionNode?: ResourceConditionNode;
}

export interface RoutingStatus {
  /**
   * The timestamp when the agent went into this state. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startTime?: string;
  /**
   * Indicates the Routing State of the agent.  A value of OFF_QUEUE will be returned if the specified user does not exist.
   * Allowed values: OFF_QUEUE, IDLE, INTERACTING, NOT_RESPONDING, COMMUNICATING
   */
  status?: "OFF_QUEUE" | "IDLE" | "INTERACTING" | "NOT_RESPONDING" | "COMMUNICATING";
  /**
   * The userId of the agent
   */
  userId?: string;
}

/**
 * Defines a period of time to perform a specific action.  Each schedule must be associated with one or more schedule groups to be used.
 */
export interface Schedule {
  /**
   * The ID of the user that created the resource.
   * @readonly
   */
  createdBy?: string;
  /**
   * The application that created the resource.
   * @readonly
   */
  createdByApp?: string;
  /**
   * The date the resource was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The date of the last modification to the resource. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The resource's description.
   */
  description?: string;
  /**
   * The division to which this entity belongs.
   */
  division?: WritableDivision;
  /**
   * Date time is represented as an ISO-8601 string without a timezone. For example: yyyy-MM-ddTHH:mm:ss.SSS
   */
  end: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The ID of the user that last modified the resource.
   * @readonly
   */
  modifiedBy?: string;
  /**
   * The application that last modified the resource.
   * @readonly
   */
  modifiedByApp?: string;
  /**
   * The name of the entity.
   */
  name: string;
  /**
   * An iCal Recurrence Rule (RRULE) string. It is required to be set for schedules determining when upgrades to the Edge software can be applied.
   */
  rrule?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Date time is represented as an ISO-8601 string without a timezone. For example: yyyy-MM-ddTHH:mm:ss.SSS
   */
  start: string;
  /**
   * Indicates if the resource is active, inactive, or deleted.
   * Allowed values: active, inactive, deleted
   * @readonly
   */
  state?: "active" | "inactive" | "deleted";
  /**
   * The current version of the resource.
   */
  version?: number;
}

export interface ScheduleDivisionViewEntityListing {
  entities?: SchedulesDivisionView[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  selfUri?: string;
  total?: number;
  /**
   * The total organization-wide number of entities.
   */
  totalNumberOfEntities?: number;
}

export interface ScheduleEntityListing {
  entities?: Schedule[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  selfUri?: string;
  total?: number;
  /**
   * The total organization-wide number of entities.
   */
  totalNumberOfEntities?: number;
}

/**
 * A group of schedules that define the operating hours of an organization.
 */
export interface ScheduleGroup {
  /**
   * The schedules defining the hours an organization is closed.
   */
  closedSchedules?: DomainEntityRef[];
  /**
   * The ID of the user that created the resource.
   * @readonly
   */
  createdBy?: string;
  /**
   * The application that created the resource.
   * @readonly
   */
  createdByApp?: string;
  /**
   * The date the resource was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The date of the last modification to the resource. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The resource's description.
   */
  description?: string;
  /**
   * The division to which this entity belongs.
   */
  division?: WritableDivision;
  /**
   * The schedules defining the hours an organization is closed for the holidays.
   */
  holidaySchedules?: DomainEntityRef[];
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The ID of the user that last modified the resource.
   * @readonly
   */
  modifiedBy?: string;
  /**
   * The application that last modified the resource.
   * @readonly
   */
  modifiedByApp?: string;
  /**
   * The name of the entity.
   */
  name: string;
  /**
   * The schedules defining the hours an organization is open.
   */
  openSchedules?: DomainEntityRef[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Indicates if the resource is active, inactive, or deleted.
   * Allowed values: active, inactive, deleted
   * @readonly
   */
  state?: "active" | "inactive" | "deleted";
  /**
   * The timezone the schedules are a part of.  This is not a schedule property to allow a schedule to be used in multiple timezones.
   */
  timeZone?: string;
  /**
   * The current version of the resource.
   */
  version?: number;
}

/**
 * A schedule group.
 */
export interface ScheduleGroupDivisionView {
  /**
   * The division to which this entity belongs.
   */
  division?: WritableDivision;
  /**
   * The schedule group identifier
   */
  id?: string;
  /**
   * The schedule group name
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface ScheduleGroupDivisionViewEntityListing {
  entities?: ScheduleGroupDivisionView[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  selfUri?: string;
  total?: number;
  /**
   * The total organization-wide number of entities.
   */
  totalNumberOfEntities?: number;
}

export interface ScheduleGroupEntityListing {
  entities?: ScheduleGroup[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  selfUri?: string;
  total?: number;
  /**
   * The total organization-wide number of entities.
   */
  totalNumberOfEntities?: number;
}

/**
 * A schedule.
 */
export interface SchedulesDivisionView {
  /**
   * The division to which this entity belongs.
   */
  division?: WritableDivision;
  /**
   * The schedule identifier
   */
  id?: string;
  /**
   * The schedule name
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface SupportedLanguage {
  /**
   * Whether or not this language is the default language
   * @readonly
   */
  isDefault?: boolean;
  /**
   * Architect supported language tag, e.g. en-us, es-us
   * @readonly
   */
  language?: string;
}

export interface SystemPrompt {
  description?: string;
  /**
   * The system prompt identifier
   */
  id?: string;
  name?: string;
  resources?: SystemPromptAsset[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface SystemPromptAsset {
  /**
   * Audio format info
   * @readonly
   */
  audioFormat?: AudioFormat;
  durationSeconds?: number;
  hasDefault?: boolean;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The asset resource language
   */
  language: string;
  languageDefault?: boolean;
  mediaUri?: string;
  name?: string;
  promptId?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  tags?: Record<string, string[]>;
  text?: string;
  ttsString?: string;
  /**
   * Allowed values: created, uploaded, transcoded, transcodeFailed
   */
  uploadStatus?: "created" | "uploaded" | "transcoded" | "transcodeFailed";
  /**
   * Deprecated. This was use for uploading the resource audio.
   * @readonly
   */
  uploadUri?: string;
}

export interface SystemPromptAssetEntityListing {
  entities?: SystemPromptAsset[];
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

export interface SystemPromptEntityListing {
  entities?: SystemPrompt[];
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

export interface Team {
  /**
   * Last modified datetime. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Last modified datetime. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * Team information.
   */
  description?: string;
  /**
   * The division to which this entity belongs.
   */
  division?: WritableDivision;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Number of members in a team
   * @readonly
   */
  memberCount?: number;
  /**
   * The team name
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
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

export interface User {
  /**
   * acd auto answer
   */
  acdAutoAnswer?: boolean;
  /**
   * Email addresses and phone numbers for this user
   */
  addresses?: Contact[];
  /**
   * Roles and permissions assigned to the user
   * @readonly
   */
  authorization?: UserAuthorization;
  biography?: Biography;
  certifications?: string[];
  chat?: Chat;
  /**
   * Summary of conversion statistics for conversation types.
   * @readonly
   */
  conversationSummary?: UserConversationSummary;
  /**
   * The last time the user logged in using username and password. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateLastLogin?: string;
  /**
   * The date & time the user was sent their welcome email. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateWelcomeSent?: string;
  department?: string;
  /**
   * The division to which this entity belongs.
   */
  division?: Division;
  email?: string;
  employerInfo?: EmployerInfo;
  /**
   * Current geolocation position
   * @readonly
   */
  geolocation?: Geolocation;
  /**
   * The groups the user is a member of
   * @readonly
   */
  groups?: Group[];
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  images?: Image[];
  /**
   * Integration presence
   * @readonly
   */
  integrationPresence?: UserPresence;
  /**
   * preferred language by the user
   * @readonly
   */
  languagePreference?: string;
  /**
   * Routing (ACD) languages possessed by the user
   * @readonly
   */
  languages?: UserRoutingLanguage[];
  lastTokenIssued?: OAuthLastTokenIssued;
  /**
   * The user placement at each site location.
   * @readonly
   */
  locations?: Location[];
  manager?: User;
  name?: string;
  /**
   * Determine if out of office is enabled
   * @readonly
   */
  outOfOffice?: OutOfOffice;
  /**
   * Preferred full name of the agent
   */
  preferredName?: string;
  /**
   * Active presence
   * @readonly
   */
  presence?: UserPresence;
  /**
   * Auto populated from addresses.
   * @readonly
   */
  primaryContactInfo?: Contact[];
  /**
   * Profile skills possessed by the user
   * @readonly
   */
  profileSkills?: string[];
  /**
   * ACD routing status
   * @readonly
   */
  routingStatus?: RoutingStatus;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Routing (ACD) skills possessed by the user
   * @readonly
   */
  skills?: UserRoutingSkill[];
  /**
   * The current state for this user.
   * Allowed values: active, inactive, deleted
   * @readonly
   */
  state?: "active" | "inactive" | "deleted";
  /**
   * Effective, default, and last station information
   * @readonly
   */
  station?: UserStations;
  /**
   * The team the user is a member of
   * @readonly
   */
  team?: Team;
  title?: string;
  username?: string;
  /**
   * Required when updating a user, this value should be the current version of the user.  The current version can be obtained with a GET on the user before doing a PATCH.
   */
  version: number;
  /**
   * The WFM work plan bid rank settings for the user
   * @readonly
   */
  workPlanBidRanks?: WorkPlanBidRanks;
}

export interface UserAuthorization {
  /**
   * The policies configured for assigned permissions.
   * @readonly
   */
  permissionPolicies?: ResourcePermissionPolicy[];
  /**
   * A collection of the permissions granted by all assigned roles
   * @readonly
   */
  permissions?: string[];
  roles?: DomainRole[];
  /**
   * A collection of the roles the user is not using
   * @readonly
   */
  unusedRoles?: DomainRole[];
}

export interface UserConversationSummary {
  call?: MediaSummary;
  callback?: MediaSummary;
  chat?: MediaSummary;
  email?: MediaSummary;
  message?: MediaSummary;
  socialExpression?: MediaSummary;
  userId?: string;
  video?: MediaSummary;
}

export interface UserPresence {
  /**
   * The definition of the user's desired future presence
   * @readonly
   */
  futurePresenceDefinition?: PresenceDefinition;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  message?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  modifiedDate?: string;
  name?: string;
  presenceDefinition?: PresenceDefinition;
  /**
   * A boolean used to tell whether or not to set this presence source as the primary on a PATCH
   */
  primary?: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Deprecated - The sourceID field should be used as a replacement.
   */
  source?: string;
  /**
   * Represents the ID of a registered source
   */
  sourceId?: string;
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

/**
 * Represents an organization language assigned to a user. When assigning to a user specify the organization language id as the id.
 */
export interface UserRoutingLanguage {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * URI to the organization language used by this user language.
   * @readonly
   */
  languageUri?: string;
  name?: string;
  /**
   * A rating from 0.0 to 5.0 that indicates how fluent an agent is in a particular language. ACD interactions are routed to agents with higher proficiency ratings.
   */
  proficiency?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Activate or deactivate this routing language.
   * Allowed values: active, inactive, deleted
   */
  state?: "active" | "inactive" | "deleted";
}

/**
 * Represents an organization skill assigned to a user. When assigning to a user specify the organization skill id as the id.
 */
export interface UserRoutingSkill {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * A rating from 0.0 to 5.0 that indicates how adept an agent is at a particular skill. When "Best available skills" is enabled for a queue in Genesys Cloud, ACD interactions in that queue are routed to agents with higher proficiency ratings.
   */
  proficiency?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * URI to the organization skill used by this user skill.
   * @readonly
   */
  skillUri?: string;
  /**
   * Activate or deactivate this routing skill.
   * Allowed values: active, inactive, deleted
   */
  state?: "active" | "inactive" | "deleted";
}

export interface UserStation {
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  associatedDate?: string;
  associatedUser?: User;
  defaultUser?: User;
  /**
   * A globally unique identifier for this station
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * Provider-specific info for this station, e.g. { "edgeGroupId": "ffe7b15c-a9cc-4f4c-88f5-781327819a49" }
   */
  providerInfo?: Record<string, string>;
  type?: string;
  /**
   * The number of call appearances on the station.
   * @readonly
   */
  webRtcCallAppearances?: number;
}

export interface UserStations {
  /**
   * Current associated station for this user.
   * @readonly
   */
  associatedStation?: UserStation;
  /**
   * Default station to be used if not associated with a station.
   * @readonly
   */
  defaultStation?: UserStation;
  /**
   * The station where the user can be reached based on their default and associated station.
   * @readonly
   */
  effectiveStation?: UserStation;
  /**
   * Last associated station for this user.
   * @readonly
   */
  lastAssociatedStation?: UserStation;
}

export interface ValidateDetails {
  /**
   * The flow to validate. If you do not provide the flow ID, you must provide both the name and type.
   */
  flow: ArchitectFlowReference;
}

export interface WorkPlanBidRanks {
  /**
   * Custom agent ranking metric that some customers can use.
   */
  biddingTieBreaker?: string;
  /**
   * The globally unique identifier for the user.
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Work plan bidding agent performance ranking. The range of values is between 0 and 9999.
   */
  workPlanBiddingPerformance?: number;
}

export interface WritableDivision {
  /**
   * The globally unique identifier for the object.
   */
  id?: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface WritableStarrableDivision {
  /**
   * The globally unique identifier for the object.
   */
  id?: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

/** Options for {@link deleteArchitectEmergencygroup}. */
export interface deleteArchitectEmergencygroupOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteArchitectEmergencygroup calls the DELETE /api/v2/architect/emergencygroups/{emergencyGroupId} endpoint. Deletes a emergency group by ID
 */
export declare function deleteArchitectEmergencygroup(
  client: GenesysPKCEClient,
  emergencyGroupId: string,
  options?: deleteArchitectEmergencygroupOptions
): Promise<void>;

/** Options for {@link deleteArchitectGrammar}. */
export interface deleteArchitectGrammarOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteArchitectGrammar calls the DELETE /api/v2/architect/grammars/{grammarId} endpoint. Delete a grammar.
 */
export declare function deleteArchitectGrammar(
  client: GenesysPKCEClient,
  grammarId: string,
  options?: deleteArchitectGrammarOptions
): Promise<Empty>;

/** Options for {@link deleteArchitectGrammarLanguage}. */
export interface deleteArchitectGrammarLanguageOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteArchitectGrammarLanguage calls the DELETE /api/v2/architect/grammars/{grammarId}/languages/{languageCode} endpoint. Delete specified grammar language
 */
export declare function deleteArchitectGrammarLanguage(
  client: GenesysPKCEClient,
  grammarId: string,
  languageCode: string,
  options?: deleteArchitectGrammarLanguageOptions
): Promise<void>;

/** Options for {@link deleteArchitectGrammarLanguageFilesDtmf}. */
export interface deleteArchitectGrammarLanguageFilesDtmfOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteArchitectGrammarLanguageFilesDtmf calls the DELETE /api/v2/architect/grammars/{grammarId}/languages/{languageCode}/files/dtmf endpoint. Clear the DTMF mode file for the grammar language if there is one
 */
export declare function deleteArchitectGrammarLanguageFilesDtmf(
  client: GenesysPKCEClient,
  grammarId: string,
  languageCode: string,
  options?: deleteArchitectGrammarLanguageFilesDtmfOptions
): Promise<void>;

/** Options for {@link deleteArchitectGrammarLanguageFilesVoice}. */
export interface deleteArchitectGrammarLanguageFilesVoiceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteArchitectGrammarLanguageFilesVoice calls the DELETE /api/v2/architect/grammars/{grammarId}/languages/{languageCode}/files/voice endpoint. Clear the voice mode file for the grammar language if there is one
 */
export declare function deleteArchitectGrammarLanguageFilesVoice(
  client: GenesysPKCEClient,
  grammarId: string,
  languageCode: string,
  options?: deleteArchitectGrammarLanguageFilesVoiceOptions
): Promise<void>;

/** Options for {@link deleteArchitectIvr}. */
export interface deleteArchitectIvrOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteArchitectIvr calls the DELETE /api/v2/architect/ivrs/{ivrId} endpoint. Delete an IVR Config.
 */
export declare function deleteArchitectIvr(
  client: GenesysPKCEClient,
  ivrId: string,
  options?: deleteArchitectIvrOptions
): Promise<void>;

/** Options for {@link deleteArchitectPrompt}. */
export interface deleteArchitectPromptOptions {
  /**
   * Whether or not to delete all the prompt resources
   */
  allResources?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteArchitectPrompt calls the DELETE /api/v2/architect/prompts/{promptId} endpoint. Delete specified user prompt
 */
export declare function deleteArchitectPrompt(
  client: GenesysPKCEClient,
  promptId: string,
  options?: deleteArchitectPromptOptions
): Promise<void>;

/** Options for {@link deleteArchitectPromptResource}. */
export interface deleteArchitectPromptResourceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteArchitectPromptResource calls the DELETE /api/v2/architect/prompts/{promptId}/resources/{languageCode} endpoint. Delete specified user prompt resource
 */
export declare function deleteArchitectPromptResource(
  client: GenesysPKCEClient,
  promptId: string,
  languageCode: string,
  options?: deleteArchitectPromptResourceOptions
): Promise<void>;

/** Options for {@link deleteArchitectPromptResourceAudio}. */
export interface deleteArchitectPromptResourceAudioOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteArchitectPromptResourceAudio calls the DELETE /api/v2/architect/prompts/{promptId}/resources/{languageCode}/audio endpoint. Delete specified user prompt resource audio
 */
export declare function deleteArchitectPromptResourceAudio(
  client: GenesysPKCEClient,
  promptId: string,
  languageCode: string,
  options?: deleteArchitectPromptResourceAudioOptions
): Promise<void>;

/** Options for {@link deleteArchitectPrompts}. */
export interface deleteArchitectPromptsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteArchitectPrompts calls the DELETE /api/v2/architect/prompts endpoint. Batch-delete a list of prompts
 * 
 * Multiple IDs can be specified, in which case all specified prompts will be deleted.  Asynchronous.  Notification topic: v2.architect.prompts.{promptId}
 */
export declare function deleteArchitectPrompts(
  client: GenesysPKCEClient,
  id: string[],
  options?: deleteArchitectPromptsOptions
): Promise<Operation>;

/** Options for {@link deleteArchitectSchedule}. */
export interface deleteArchitectScheduleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteArchitectSchedule calls the DELETE /api/v2/architect/schedules/{scheduleId} endpoint. Delete a schedule by id
 */
export declare function deleteArchitectSchedule(
  client: GenesysPKCEClient,
  scheduleId: string,
  options?: deleteArchitectScheduleOptions
): Promise<void>;

/** Options for {@link deleteArchitectSchedulegroup}. */
export interface deleteArchitectSchedulegroupOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteArchitectSchedulegroup calls the DELETE /api/v2/architect/schedulegroups/{scheduleGroupId} endpoint. Deletes a schedule group by ID
 */
export declare function deleteArchitectSchedulegroup(
  client: GenesysPKCEClient,
  scheduleGroupId: string,
  options?: deleteArchitectSchedulegroupOptions
): Promise<void>;

/** Options for {@link deleteArchitectSystempromptResource}. */
export interface deleteArchitectSystempromptResourceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteArchitectSystempromptResource calls the DELETE /api/v2/architect/systemprompts/{promptId}/resources/{languageCode} endpoint. Delete a system prompt resource override.
 */
export declare function deleteArchitectSystempromptResource(
  client: GenesysPKCEClient,
  promptId: string,
  languageCode: string,
  options?: deleteArchitectSystempromptResourceOptions
): Promise<void>;

/** Options for {@link deleteFlow}. */
export interface deleteFlowOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteFlow calls the DELETE /api/v2/flows/{flowId} endpoint. Delete flow
 */
export declare function deleteFlow(
  client: GenesysPKCEClient,
  flowId: string,
  options?: deleteFlowOptions
): Promise<void>;

/** Options for {@link deleteFlowInstancesSettingsLoglevels}. */
export interface deleteFlowInstancesSettingsLoglevelsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteFlowInstancesSettingsLoglevels calls the DELETE /api/v2/flows/{flowId}/instances/settings/loglevels endpoint. Deletes a log level for a flow by flow id.
 * 
 * Deletes the associated log level for a flow by flow id
 */
export declare function deleteFlowInstancesSettingsLoglevels(
  client: GenesysPKCEClient,
  flowId: string,
  options?: deleteFlowInstancesSettingsLoglevelsOptions
): Promise<void>;

/** Options for {@link deleteFlows}. */
export interface deleteFlowsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteFlows calls the DELETE /api/v2/flows endpoint. Batch-delete a list of flows
 * 
 * Multiple IDs can be specified, in which case all specified flows will be deleted.  Asynchronous.  Notification topic: v2.flows.{flowId}
 */
export declare function deleteFlows(
  client: GenesysPKCEClient,
  id: string[],
  options?: deleteFlowsOptions
): Promise<Operation>;

/** Options for {@link deleteFlowsDatatable}. */
export interface deleteFlowsDatatableOptions {
  /**
   * force delete, even if in use
   * Default: false
   */
  force?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteFlowsDatatable calls the DELETE /api/v2/flows/datatables/{datatableId} endpoint. deletes a specific datatable by id
 * 
 * Deletes an entire datatable (including the schema and data) with a given datatableId
 */
export declare function deleteFlowsDatatable(
  client: GenesysPKCEClient,
  datatableId: string,
  options?: deleteFlowsDatatableOptions
): Promise<void>;

/** Options for {@link deleteFlowsDatatableRow}. */
export interface deleteFlowsDatatableRowOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteFlowsDatatableRow calls the DELETE /api/v2/flows/datatables/{datatableId}/rows/{rowId} endpoint. Delete a row entry
 * 
 * Deletes a row with a given rowId (the value of the key field).
 */
export declare function deleteFlowsDatatableRow(
  client: GenesysPKCEClient,
  datatableId: string,
  rowId: string,
  options?: deleteFlowsDatatableRowOptions
): Promise<void>;

/** Options for {@link deleteFlowsInstancesSettingsLoglevelsDefault}. */
export interface deleteFlowsInstancesSettingsLoglevelsDefaultOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteFlowsInstancesSettingsLoglevelsDefault calls the DELETE /api/v2/flows/instances/settings/loglevels/default endpoint. Resets the org log level to default, base
 */
export declare function deleteFlowsInstancesSettingsLoglevelsDefault(
  client: GenesysPKCEClient,
  options?: deleteFlowsInstancesSettingsLoglevelsDefaultOptions
): Promise<void>;

/** Options for {@link deleteFlowsMilestone}. */
export interface deleteFlowsMilestoneOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteFlowsMilestone calls the DELETE /api/v2/flows/milestones/{milestoneId} endpoint. Delete a flow milestone.
 */
export declare function deleteFlowsMilestone(
  client: GenesysPKCEClient,
  milestoneId: string,
  options?: deleteFlowsMilestoneOptions
): Promise<Empty>;

/** Options for {@link getArchitectCapabilities}. */
export interface getArchitectCapabilitiesOptions {
  /**
   * Categories to return
   * Allowed values: actions, datatypes, dependencytypes, features, flowtypes, functions, languages, operators, organization
   */
  expand?: ("actions" | "datatypes" | "dependencytypes" | "features" | "flowtypes" | "functions" | "languages" | "operators" | "organization")[];
  /**
   * Language ID
   */
  language?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getArchitectCapabilities calls the GET /api/v2/architect/capabilities endpoint. Get Architect capabilities such as actions, data types, flow types, functions, and languages
 */
export declare function getArchitectCapabilities(
  client: GenesysPKCEClient,
  options?: getArchitectCapabilitiesOptions
): Promise<Capabilities>;

/** Options for {@link getArchitectDependencytracking}. */
export interface getArchitectDependencytrackingOptions {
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
   * Object type(s) to search for
   * Allowed values: ACDLANGUAGE, ACDSKILL, ACDWRAPUPCODE, AGENTICVIRTUALAGENT, AGENTICVIRTUALAGENTVERSION, AUDIOCONNECTORBOT, BOTCONNECTORBOT, BOTCONNECTORINTEGRATION, BOTFLOW, BRIDGEACTION, BUSINESSPROCESSFLOW, COMMONMODULEFLOW, COMPOSERSCRIPT, CONTACTLIST, CONVERSATIONCUSTOMATTRIBUTESCHEMA, CONVERSATIONSUMMARYSETTING, CUSTOMERSEGMENT, DATAACTION, DATATABLE, DECISIONTABLE, DIALOGENGINEBOT, DIALOGENGINEBOTVERSION, DIALOGFLOWAGENT, DIALOGFLOWCXAGENT, DIGITALAUDIO, DIGITALBOTCONNECTOR, DIGITALBOTCONNECTORINTEGRATION, DIGITALBOTFLOW, DIVISION, EMAILROUTE, EMAILSENDFLOW, EMERGENCYGROUP, EXTERNALMCPSERVERINTEGRATION, EXTERNALMCPTOOL, FILE, FLOWACTION, FLOWDATATYPE, FLOWMILESTONE, FLOWOUTCOME, GRAMMAR, GROUP, GUIDE, GUIDEVERSION, IMAGE, INBOUNDCALLFLOW, INBOUNDCHATFLOW, INBOUNDEMAILFLOW, INBOUNDSHORTMESSAGEFLOW, INQUEUECALLFLOW, INQUEUEEMAILFLOW, INQUEUESHORTMESSAGEFLOW, IVRCONFIGURATION, KNOWLEDGEBASE, KNOWLEDGEBASEDOCUMENT, KNOWLEDGESETTING, LANGUAGE, LEXBOT, LEXBOTALIAS, LEXV2BOT, LEXV2BOTALIAS, NLUDOMAIN, NUANCEMIXBOT, NUANCEMIXINTEGRATION, OAUTHCLIENT, OUTBOUNDCALLFLOW, QUEUE, RECORDINGPOLICY, RESPONSE, RESPONSEASSET, SCHEDULE, SCHEDULEGROUP, SECUREACTION, SECURECALLFLOW, SMSPHONENUMBER, STTENGINE, SURVEYFORM, SURVEYFORMCONTEXT, SURVEYINVITEFLOW, SYSTEMPROMPT, TTSENGINE, TTSVOICE, USER, USERPROMPT, UTILIZATIONLABEL, VIDEO, VOICEFLOW, VOICEMAILFLOW, VOICESURVEYFLOW, WIDGET, WORKFLOW, WORKITEMFLOW, WORKTYPE
   */
  objectType?: string[];
  /**
   * Include resources each result item consumes
   */
  consumedResources?: boolean;
  /**
   * Include resources that consume each result item
   */
  consumingResources?: boolean;
  /**
   * Types of consumed resources to return, if consumed resources are requested
   * Allowed values: ACDLANGUAGE, ACDSKILL, ACDWRAPUPCODE, AGENTICVIRTUALAGENT, AGENTICVIRTUALAGENTVERSION, AUDIOCONNECTORBOT, BOTCONNECTORBOT, BOTCONNECTORINTEGRATION, BOTFLOW, BRIDGEACTION, BUSINESSPROCESSFLOW, COMMONMODULEFLOW, COMPOSERSCRIPT, CONTACTLIST, CONVERSATIONCUSTOMATTRIBUTESCHEMA, CONVERSATIONSUMMARYSETTING, CUSTOMERSEGMENT, DATAACTION, DATATABLE, DECISIONTABLE, DIALOGENGINEBOT, DIALOGENGINEBOTVERSION, DIALOGFLOWAGENT, DIALOGFLOWCXAGENT, DIGITALAUDIO, DIGITALBOTCONNECTOR, DIGITALBOTCONNECTORINTEGRATION, DIGITALBOTFLOW, DIVISION, EMAILROUTE, EMAILSENDFLOW, EMERGENCYGROUP, EXTERNALMCPSERVERINTEGRATION, EXTERNALMCPTOOL, FILE, FLOWACTION, FLOWDATATYPE, FLOWMILESTONE, FLOWOUTCOME, GRAMMAR, GROUP, GUIDE, GUIDEVERSION, IMAGE, INBOUNDCALLFLOW, INBOUNDCHATFLOW, INBOUNDEMAILFLOW, INBOUNDSHORTMESSAGEFLOW, INQUEUECALLFLOW, INQUEUEEMAILFLOW, INQUEUESHORTMESSAGEFLOW, IVRCONFIGURATION, KNOWLEDGEBASE, KNOWLEDGEBASEDOCUMENT, KNOWLEDGESETTING, LANGUAGE, LEXBOT, LEXBOTALIAS, LEXV2BOT, LEXV2BOTALIAS, NLUDOMAIN, NUANCEMIXBOT, NUANCEMIXINTEGRATION, OAUTHCLIENT, OUTBOUNDCALLFLOW, QUEUE, RECORDINGPOLICY, RESPONSE, RESPONSEASSET, SCHEDULE, SCHEDULEGROUP, SECUREACTION, SECURECALLFLOW, SMSPHONENUMBER, STTENGINE, SURVEYFORM, SURVEYFORMCONTEXT, SURVEYINVITEFLOW, SYSTEMPROMPT, TTSENGINE, TTSVOICE, USER, USERPROMPT, UTILIZATIONLABEL, VIDEO, VOICEFLOW, VOICEMAILFLOW, VOICESURVEYFLOW, WIDGET, WORKFLOW, WORKITEMFLOW, WORKTYPE
   */
  consumedResourceType?: string[];
  /**
   * Types of consuming resources to return, if consuming resources are requested
   * Allowed values: ACDLANGUAGE, ACDSKILL, ACDWRAPUPCODE, AGENTICVIRTUALAGENT, AGENTICVIRTUALAGENTVERSION, AUDIOCONNECTORBOT, BOTCONNECTORBOT, BOTCONNECTORINTEGRATION, BOTFLOW, BRIDGEACTION, BUSINESSPROCESSFLOW, COMMONMODULEFLOW, COMPOSERSCRIPT, CONTACTLIST, CONVERSATIONCUSTOMATTRIBUTESCHEMA, CONVERSATIONSUMMARYSETTING, CUSTOMERSEGMENT, DATAACTION, DATATABLE, DECISIONTABLE, DIALOGENGINEBOT, DIALOGENGINEBOTVERSION, DIALOGFLOWAGENT, DIALOGFLOWCXAGENT, DIGITALAUDIO, DIGITALBOTCONNECTOR, DIGITALBOTCONNECTORINTEGRATION, DIGITALBOTFLOW, DIVISION, EMAILROUTE, EMAILSENDFLOW, EMERGENCYGROUP, EXTERNALMCPSERVERINTEGRATION, EXTERNALMCPTOOL, FILE, FLOWACTION, FLOWDATATYPE, FLOWMILESTONE, FLOWOUTCOME, GRAMMAR, GROUP, GUIDE, GUIDEVERSION, IMAGE, INBOUNDCALLFLOW, INBOUNDCHATFLOW, INBOUNDEMAILFLOW, INBOUNDSHORTMESSAGEFLOW, INQUEUECALLFLOW, INQUEUEEMAILFLOW, INQUEUESHORTMESSAGEFLOW, IVRCONFIGURATION, KNOWLEDGEBASE, KNOWLEDGEBASEDOCUMENT, KNOWLEDGESETTING, LANGUAGE, LEXBOT, LEXBOTALIAS, LEXV2BOT, LEXV2BOTALIAS, NLUDOMAIN, NUANCEMIXBOT, NUANCEMIXINTEGRATION, OAUTHCLIENT, OUTBOUNDCALLFLOW, QUEUE, RECORDINGPOLICY, RESPONSE, RESPONSEASSET, SCHEDULE, SCHEDULEGROUP, SECUREACTION, SECURECALLFLOW, SMSPHONENUMBER, STTENGINE, SURVEYFORM, SURVEYFORMCONTEXT, SURVEYINVITEFLOW, SYSTEMPROMPT, TTSENGINE, TTSVOICE, USER, USERPROMPT, UTILIZATIONLABEL, VIDEO, VOICEFLOW, VOICEMAILFLOW, VOICESURVEYFLOW, WIDGET, WORKFLOW, WORKITEMFLOW, WORKTYPE
   */
  consumingResourceType?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getArchitectDependencytracking calls the GET /api/v2/architect/dependencytracking endpoint. Get Dependency Tracking objects that have a given display name
 */
export declare function getArchitectDependencytracking(
  client: GenesysPKCEClient,
  name: string,
  options?: getArchitectDependencytrackingOptions
): Promise<DependencyObjectEntityListing>;

/**
 * getArchitectDependencytrackingAllPages calls the GET /api/v2/architect/dependencytracking endpoint for every page and returns all entities. Get Dependency Tracking objects that have a given display name
 */
export declare function getArchitectDependencytrackingAllPages(
  client: GenesysPKCEClient,
  name: string,
  options?: getArchitectDependencytrackingOptions
): Promise<DependencyObject[]>;

/** Options for {@link getArchitectDependencytrackingBuild}. */
export interface getArchitectDependencytrackingBuildOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getArchitectDependencytrackingBuild calls the GET /api/v2/architect/dependencytracking/build endpoint. Get Dependency Tracking build status for an organization
 */
export declare function getArchitectDependencytrackingBuild(
  client: GenesysPKCEClient,
  options?: getArchitectDependencytrackingBuildOptions
): Promise<DependencyStatus>;

/** Options for {@link getArchitectDependencytrackingConsumedresources}. */
export interface getArchitectDependencytrackingConsumedresourcesOptions {
  /**
   * Types of consumed resources to show.
   */
  resourceType?: string[];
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
 * getArchitectDependencytrackingConsumedresources calls the GET /api/v2/architect/dependencytracking/consumedresources endpoint. Get resources that are consumed by a given Dependency Tracking object
 */
export declare function getArchitectDependencytrackingConsumedresources(
  client: GenesysPKCEClient,
  id: string,
  version: string,
  objectType: string,
  options?: getArchitectDependencytrackingConsumedresourcesOptions
): Promise<ConsumedResourcesEntityListing>;

/**
 * getArchitectDependencytrackingConsumedresourcesAllPages calls the GET /api/v2/architect/dependencytracking/consumedresources endpoint for every page and returns all entities. Get resources that are consumed by a given Dependency Tracking object
 */
export declare function getArchitectDependencytrackingConsumedresourcesAllPages(
  client: GenesysPKCEClient,
  id: string,
  version: string,
  objectType: string,
  options?: getArchitectDependencytrackingConsumedresourcesOptions
): Promise<Dependency[]>;

/** Options for {@link getArchitectDependencytrackingConsumingresources}. */
export interface getArchitectDependencytrackingConsumingresourcesOptions {
  /**
   * Types of consuming resources to show.  Only versioned types are allowed here.
   */
  resourceType?: string[];
  /**
   * Object version
   */
  version?: string;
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
   * Show only checkedIn or published flows
   * Allowed values: checkedIn, published
   */
  flowFilter?: "checkedIn" | "published";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getArchitectDependencytrackingConsumingresources calls the GET /api/v2/architect/dependencytracking/consumingresources endpoint. Get resources that consume a given Dependency Tracking object
 */
export declare function getArchitectDependencytrackingConsumingresources(
  client: GenesysPKCEClient,
  id: string,
  objectType: string,
  options?: getArchitectDependencytrackingConsumingresourcesOptions
): Promise<ConsumingResourcesEntityListing>;

/**
 * getArchitectDependencytrackingConsumingresourcesAllPages calls the GET /api/v2/architect/dependencytracking/consumingresources endpoint for every page and returns all entities. Get resources that consume a given Dependency Tracking object
 */
export declare function getArchitectDependencytrackingConsumingresourcesAllPages(
  client: GenesysPKCEClient,
  id: string,
  objectType: string,
  options?: getArchitectDependencytrackingConsumingresourcesOptions
): Promise<Dependency[]>;

/** Options for {@link getArchitectDependencytrackingDeletedresourceconsumers}. */
export interface getArchitectDependencytrackingDeletedresourceconsumersOptions {
  /**
   * Name to search for
   */
  name?: string;
  /**
   * Object type(s) to search for
   * Allowed values: ACDLANGUAGE, ACDSKILL, ACDWRAPUPCODE, AGENTICVIRTUALAGENT, AGENTICVIRTUALAGENTVERSION, AUDIOCONNECTORBOT, BOTCONNECTORBOT, BOTCONNECTORINTEGRATION, BOTFLOW, BRIDGEACTION, BUSINESSPROCESSFLOW, COMMONMODULEFLOW, COMPOSERSCRIPT, CONTACTLIST, CONVERSATIONCUSTOMATTRIBUTESCHEMA, CONVERSATIONSUMMARYSETTING, CUSTOMERSEGMENT, DATAACTION, DATATABLE, DECISIONTABLE, DIALOGENGINEBOT, DIALOGENGINEBOTVERSION, DIALOGFLOWAGENT, DIALOGFLOWCXAGENT, DIGITALAUDIO, DIGITALBOTCONNECTOR, DIGITALBOTCONNECTORINTEGRATION, DIGITALBOTFLOW, DIVISION, EMAILROUTE, EMAILSENDFLOW, EMERGENCYGROUP, EXTERNALMCPSERVERINTEGRATION, EXTERNALMCPTOOL, FILE, FLOWACTION, FLOWDATATYPE, FLOWMILESTONE, FLOWOUTCOME, GRAMMAR, GROUP, GUIDE, GUIDEVERSION, IMAGE, INBOUNDCALLFLOW, INBOUNDCHATFLOW, INBOUNDEMAILFLOW, INBOUNDSHORTMESSAGEFLOW, INQUEUECALLFLOW, INQUEUEEMAILFLOW, INQUEUESHORTMESSAGEFLOW, IVRCONFIGURATION, KNOWLEDGEBASE, KNOWLEDGEBASEDOCUMENT, KNOWLEDGESETTING, LANGUAGE, LEXBOT, LEXBOTALIAS, LEXV2BOT, LEXV2BOTALIAS, NLUDOMAIN, NUANCEMIXBOT, NUANCEMIXINTEGRATION, OAUTHCLIENT, OUTBOUNDCALLFLOW, QUEUE, RECORDINGPOLICY, RESPONSE, RESPONSEASSET, SCHEDULE, SCHEDULEGROUP, SECUREACTION, SECURECALLFLOW, SMSPHONENUMBER, STTENGINE, SURVEYFORM, SURVEYFORMCONTEXT, SURVEYINVITEFLOW, SYSTEMPROMPT, TTSENGINE, TTSVOICE, USER, USERPROMPT, UTILIZATIONLABEL, VIDEO, VOICEFLOW, VOICEMAILFLOW, VOICESURVEYFLOW, WIDGET, WORKFLOW, WORKITEMFLOW, WORKTYPE
   */
  objectType?: string[];
  /**
   * Show only checkedIn or published flows
   * Allowed values: checkedIn, published
   */
  flowFilter?: "checkedIn" | "published";
  /**
   * Return consumed resources?
   * Default: false
   */
  consumedResources?: boolean;
  /**
   * Resource type(s) to return
   * Allowed values: ACDLANGUAGE, ACDSKILL, ACDWRAPUPCODE, AGENTICVIRTUALAGENT, AGENTICVIRTUALAGENTVERSION, AUDIOCONNECTORBOT, BOTCONNECTORBOT, BOTCONNECTORINTEGRATION, BOTFLOW, BRIDGEACTION, BUSINESSPROCESSFLOW, COMMONMODULEFLOW, COMPOSERSCRIPT, CONTACTLIST, CONVERSATIONCUSTOMATTRIBUTESCHEMA, CONVERSATIONSUMMARYSETTING, CUSTOMERSEGMENT, DATAACTION, DATATABLE, DECISIONTABLE, DIALOGENGINEBOT, DIALOGENGINEBOTVERSION, DIALOGFLOWAGENT, DIALOGFLOWCXAGENT, DIGITALAUDIO, DIGITALBOTCONNECTOR, DIGITALBOTCONNECTORINTEGRATION, DIGITALBOTFLOW, DIVISION, EMAILROUTE, EMAILSENDFLOW, EMERGENCYGROUP, EXTERNALMCPSERVERINTEGRATION, EXTERNALMCPTOOL, FILE, FLOWACTION, FLOWDATATYPE, FLOWMILESTONE, FLOWOUTCOME, GRAMMAR, GROUP, GUIDE, GUIDEVERSION, IMAGE, INBOUNDCALLFLOW, INBOUNDCHATFLOW, INBOUNDEMAILFLOW, INBOUNDSHORTMESSAGEFLOW, INQUEUECALLFLOW, INQUEUEEMAILFLOW, INQUEUESHORTMESSAGEFLOW, IVRCONFIGURATION, KNOWLEDGEBASE, KNOWLEDGEBASEDOCUMENT, KNOWLEDGESETTING, LANGUAGE, LEXBOT, LEXBOTALIAS, LEXV2BOT, LEXV2BOTALIAS, NLUDOMAIN, NUANCEMIXBOT, NUANCEMIXINTEGRATION, OAUTHCLIENT, OUTBOUNDCALLFLOW, QUEUE, RECORDINGPOLICY, RESPONSE, RESPONSEASSET, SCHEDULE, SCHEDULEGROUP, SECUREACTION, SECURECALLFLOW, SMSPHONENUMBER, STTENGINE, SURVEYFORM, SURVEYFORMCONTEXT, SURVEYINVITEFLOW, SYSTEMPROMPT, TTSENGINE, TTSVOICE, USER, USERPROMPT, UTILIZATIONLABEL, VIDEO, VOICEFLOW, VOICEMAILFLOW, VOICESURVEYFLOW, WIDGET, WORKFLOW, WORKITEMFLOW, WORKTYPE
   */
  consumedResourceType?: string[];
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
 * getArchitectDependencytrackingDeletedresourceconsumers calls the GET /api/v2/architect/dependencytracking/deletedresourceconsumers endpoint. Get Dependency Tracking objects that consume deleted resources
 */
export declare function getArchitectDependencytrackingDeletedresourceconsumers(
  client: GenesysPKCEClient,
  options?: getArchitectDependencytrackingDeletedresourceconsumersOptions
): Promise<DependencyObjectEntityListing>;

/**
 * getArchitectDependencytrackingDeletedresourceconsumersAllPages calls the GET /api/v2/architect/dependencytracking/deletedresourceconsumers endpoint for every page and returns all entities. Get Dependency Tracking objects that consume deleted resources
 */
export declare function getArchitectDependencytrackingDeletedresourceconsumersAllPages(
  client: GenesysPKCEClient,
  options?: getArchitectDependencytrackingDeletedresourceconsumersOptions
): Promise<DependencyObject[]>;

/** Options for {@link getArchitectDependencytrackingObject}. */
export interface getArchitectDependencytrackingObjectOptions {
  /**
   * Object version
   */
  version?: string;
  /**
   * Object type
   * Allowed values: ACDLANGUAGE, ACDSKILL, ACDWRAPUPCODE, AGENTICVIRTUALAGENT, AGENTICVIRTUALAGENTVERSION, AUDIOCONNECTORBOT, BOTCONNECTORBOT, BOTCONNECTORINTEGRATION, BOTFLOW, BRIDGEACTION, BUSINESSPROCESSFLOW, COMMONMODULEFLOW, COMPOSERSCRIPT, CONTACTLIST, CONVERSATIONCUSTOMATTRIBUTESCHEMA, CONVERSATIONSUMMARYSETTING, CUSTOMERSEGMENT, DATAACTION, DATATABLE, DECISIONTABLE, DIALOGENGINEBOT, DIALOGENGINEBOTVERSION, DIALOGFLOWAGENT, DIALOGFLOWCXAGENT, DIGITALAUDIO, DIGITALBOTCONNECTOR, DIGITALBOTCONNECTORINTEGRATION, DIGITALBOTFLOW, DIVISION, EMAILROUTE, EMAILSENDFLOW, EMERGENCYGROUP, EXTERNALMCPSERVERINTEGRATION, EXTERNALMCPTOOL, FILE, FLOWACTION, FLOWDATATYPE, FLOWMILESTONE, FLOWOUTCOME, GRAMMAR, GROUP, GUIDE, GUIDEVERSION, IMAGE, INBOUNDCALLFLOW, INBOUNDCHATFLOW, INBOUNDEMAILFLOW, INBOUNDSHORTMESSAGEFLOW, INQUEUECALLFLOW, INQUEUEEMAILFLOW, INQUEUESHORTMESSAGEFLOW, IVRCONFIGURATION, KNOWLEDGEBASE, KNOWLEDGEBASEDOCUMENT, KNOWLEDGESETTING, LANGUAGE, LEXBOT, LEXBOTALIAS, LEXV2BOT, LEXV2BOTALIAS, NLUDOMAIN, NUANCEMIXBOT, NUANCEMIXINTEGRATION, OAUTHCLIENT, OUTBOUNDCALLFLOW, QUEUE, RECORDINGPOLICY, RESPONSE, RESPONSEASSET, SCHEDULE, SCHEDULEGROUP, SECUREACTION, SECURECALLFLOW, SMSPHONENUMBER, STTENGINE, SURVEYFORM, SURVEYFORMCONTEXT, SURVEYINVITEFLOW, SYSTEMPROMPT, TTSENGINE, TTSVOICE, USER, USERPROMPT, UTILIZATIONLABEL, VIDEO, VOICEFLOW, VOICEMAILFLOW, VOICESURVEYFLOW, WIDGET, WORKFLOW, WORKITEMFLOW, WORKTYPE
   */
  objectType?: string;
  /**
   * Include resources this item consumes
   */
  consumedResources?: boolean;
  /**
   * Include resources that consume this item
   */
  consumingResources?: boolean;
  /**
   * Types of consumed resources to return, if consumed resources are requested
   * Allowed values: ACDLANGUAGE, ACDSKILL, ACDWRAPUPCODE, AGENTICVIRTUALAGENT, AGENTICVIRTUALAGENTVERSION, AUDIOCONNECTORBOT, BOTCONNECTORBOT, BOTCONNECTORINTEGRATION, BOTFLOW, BRIDGEACTION, BUSINESSPROCESSFLOW, COMMONMODULEFLOW, COMPOSERSCRIPT, CONTACTLIST, CONVERSATIONCUSTOMATTRIBUTESCHEMA, CONVERSATIONSUMMARYSETTING, CUSTOMERSEGMENT, DATAACTION, DATATABLE, DECISIONTABLE, DIALOGENGINEBOT, DIALOGENGINEBOTVERSION, DIALOGFLOWAGENT, DIALOGFLOWCXAGENT, DIGITALAUDIO, DIGITALBOTCONNECTOR, DIGITALBOTCONNECTORINTEGRATION, DIGITALBOTFLOW, DIVISION, EMAILROUTE, EMAILSENDFLOW, EMERGENCYGROUP, EXTERNALMCPSERVERINTEGRATION, EXTERNALMCPTOOL, FILE, FLOWACTION, FLOWDATATYPE, FLOWMILESTONE, FLOWOUTCOME, GRAMMAR, GROUP, GUIDE, GUIDEVERSION, IMAGE, INBOUNDCALLFLOW, INBOUNDCHATFLOW, INBOUNDEMAILFLOW, INBOUNDSHORTMESSAGEFLOW, INQUEUECALLFLOW, INQUEUEEMAILFLOW, INQUEUESHORTMESSAGEFLOW, IVRCONFIGURATION, KNOWLEDGEBASE, KNOWLEDGEBASEDOCUMENT, KNOWLEDGESETTING, LANGUAGE, LEXBOT, LEXBOTALIAS, LEXV2BOT, LEXV2BOTALIAS, NLUDOMAIN, NUANCEMIXBOT, NUANCEMIXINTEGRATION, OAUTHCLIENT, OUTBOUNDCALLFLOW, QUEUE, RECORDINGPOLICY, RESPONSE, RESPONSEASSET, SCHEDULE, SCHEDULEGROUP, SECUREACTION, SECURECALLFLOW, SMSPHONENUMBER, STTENGINE, SURVEYFORM, SURVEYFORMCONTEXT, SURVEYINVITEFLOW, SYSTEMPROMPT, TTSENGINE, TTSVOICE, USER, USERPROMPT, UTILIZATIONLABEL, VIDEO, VOICEFLOW, VOICEMAILFLOW, VOICESURVEYFLOW, WIDGET, WORKFLOW, WORKITEMFLOW, WORKTYPE
   */
  consumedResourceType?: string[];
  /**
   * Types of consuming resources to return, if consuming resources are requested
   * Allowed values: ACDLANGUAGE, ACDSKILL, ACDWRAPUPCODE, AGENTICVIRTUALAGENT, AGENTICVIRTUALAGENTVERSION, AUDIOCONNECTORBOT, BOTCONNECTORBOT, BOTCONNECTORINTEGRATION, BOTFLOW, BRIDGEACTION, BUSINESSPROCESSFLOW, COMMONMODULEFLOW, COMPOSERSCRIPT, CONTACTLIST, CONVERSATIONCUSTOMATTRIBUTESCHEMA, CONVERSATIONSUMMARYSETTING, CUSTOMERSEGMENT, DATAACTION, DATATABLE, DECISIONTABLE, DIALOGENGINEBOT, DIALOGENGINEBOTVERSION, DIALOGFLOWAGENT, DIALOGFLOWCXAGENT, DIGITALAUDIO, DIGITALBOTCONNECTOR, DIGITALBOTCONNECTORINTEGRATION, DIGITALBOTFLOW, DIVISION, EMAILROUTE, EMAILSENDFLOW, EMERGENCYGROUP, EXTERNALMCPSERVERINTEGRATION, EXTERNALMCPTOOL, FILE, FLOWACTION, FLOWDATATYPE, FLOWMILESTONE, FLOWOUTCOME, GRAMMAR, GROUP, GUIDE, GUIDEVERSION, IMAGE, INBOUNDCALLFLOW, INBOUNDCHATFLOW, INBOUNDEMAILFLOW, INBOUNDSHORTMESSAGEFLOW, INQUEUECALLFLOW, INQUEUEEMAILFLOW, INQUEUESHORTMESSAGEFLOW, IVRCONFIGURATION, KNOWLEDGEBASE, KNOWLEDGEBASEDOCUMENT, KNOWLEDGESETTING, LANGUAGE, LEXBOT, LEXBOTALIAS, LEXV2BOT, LEXV2BOTALIAS, NLUDOMAIN, NUANCEMIXBOT, NUANCEMIXINTEGRATION, OAUTHCLIENT, OUTBOUNDCALLFLOW, QUEUE, RECORDINGPOLICY, RESPONSE, RESPONSEASSET, SCHEDULE, SCHEDULEGROUP, SECUREACTION, SECURECALLFLOW, SMSPHONENUMBER, STTENGINE, SURVEYFORM, SURVEYFORMCONTEXT, SURVEYINVITEFLOW, SYSTEMPROMPT, TTSENGINE, TTSVOICE, USER, USERPROMPT, UTILIZATIONLABEL, VIDEO, VOICEFLOW, VOICEMAILFLOW, VOICESURVEYFLOW, WIDGET, WORKFLOW, WORKITEMFLOW, WORKTYPE
   */
  consumingResourceType?: string[];
  /**
   * Indicate that this is going to look up a consumed resource object
   */
  consumedResourceRequest?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getArchitectDependencytrackingObject calls the GET /api/v2/architect/dependencytracking/object endpoint. Get a Dependency Tracking object
 */
export declare function getArchitectDependencytrackingObject(
  client: GenesysPKCEClient,
  id: string,
  options?: getArchitectDependencytrackingObjectOptions
): Promise<DependencyObject>;

/** Options for {@link getArchitectDependencytrackingType}. */
export interface getArchitectDependencytrackingTypeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getArchitectDependencytrackingType calls the GET /api/v2/architect/dependencytracking/types/{typeId} endpoint. Get a Dependency Tracking type.
 */
export declare function getArchitectDependencytrackingType(
  client: GenesysPKCEClient,
  typeId: string,
  options?: getArchitectDependencytrackingTypeOptions
): Promise<DependencyType>;

/** Options for {@link getArchitectDependencytrackingTypes}. */
export interface getArchitectDependencytrackingTypesOptions {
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
 * getArchitectDependencytrackingTypes calls the GET /api/v2/architect/dependencytracking/types endpoint. Get Dependency Tracking types.
 */
export declare function getArchitectDependencytrackingTypes(
  client: GenesysPKCEClient,
  options?: getArchitectDependencytrackingTypesOptions
): Promise<DependencyTypeEntityListing>;

/**
 * getArchitectDependencytrackingTypesAllPages calls the GET /api/v2/architect/dependencytracking/types endpoint for every page and returns all entities. Get Dependency Tracking types.
 */
export declare function getArchitectDependencytrackingTypesAllPages(
  client: GenesysPKCEClient,
  options?: getArchitectDependencytrackingTypesOptions
): Promise<DependencyType[]>;

/** Options for {@link getArchitectDependencytrackingUpdatedresourceconsumers}. */
export interface getArchitectDependencytrackingUpdatedresourceconsumersOptions {
  /**
   * Name to search for
   */
  name?: string;
  /**
   * Object type(s) to search for
   * Allowed values: ACDLANGUAGE, ACDSKILL, ACDWRAPUPCODE, AGENTICVIRTUALAGENT, AGENTICVIRTUALAGENTVERSION, AUDIOCONNECTORBOT, BOTCONNECTORBOT, BOTCONNECTORINTEGRATION, BOTFLOW, BRIDGEACTION, BUSINESSPROCESSFLOW, COMMONMODULEFLOW, COMPOSERSCRIPT, CONTACTLIST, CONVERSATIONCUSTOMATTRIBUTESCHEMA, CONVERSATIONSUMMARYSETTING, CUSTOMERSEGMENT, DATAACTION, DATATABLE, DECISIONTABLE, DIALOGENGINEBOT, DIALOGENGINEBOTVERSION, DIALOGFLOWAGENT, DIALOGFLOWCXAGENT, DIGITALAUDIO, DIGITALBOTCONNECTOR, DIGITALBOTCONNECTORINTEGRATION, DIGITALBOTFLOW, DIVISION, EMAILROUTE, EMAILSENDFLOW, EMERGENCYGROUP, EXTERNALMCPSERVERINTEGRATION, EXTERNALMCPTOOL, FILE, FLOWACTION, FLOWDATATYPE, FLOWMILESTONE, FLOWOUTCOME, GRAMMAR, GROUP, GUIDE, GUIDEVERSION, IMAGE, INBOUNDCALLFLOW, INBOUNDCHATFLOW, INBOUNDEMAILFLOW, INBOUNDSHORTMESSAGEFLOW, INQUEUECALLFLOW, INQUEUEEMAILFLOW, INQUEUESHORTMESSAGEFLOW, IVRCONFIGURATION, KNOWLEDGEBASE, KNOWLEDGEBASEDOCUMENT, KNOWLEDGESETTING, LANGUAGE, LEXBOT, LEXBOTALIAS, LEXV2BOT, LEXV2BOTALIAS, NLUDOMAIN, NUANCEMIXBOT, NUANCEMIXINTEGRATION, OAUTHCLIENT, OUTBOUNDCALLFLOW, QUEUE, RECORDINGPOLICY, RESPONSE, RESPONSEASSET, SCHEDULE, SCHEDULEGROUP, SECUREACTION, SECURECALLFLOW, SMSPHONENUMBER, STTENGINE, SURVEYFORM, SURVEYFORMCONTEXT, SURVEYINVITEFLOW, SYSTEMPROMPT, TTSENGINE, TTSVOICE, USER, USERPROMPT, UTILIZATIONLABEL, VIDEO, VOICEFLOW, VOICEMAILFLOW, VOICESURVEYFLOW, WIDGET, WORKFLOW, WORKITEMFLOW, WORKTYPE
   */
  objectType?: string[];
  /**
   * Return consumed resources?
   * Default: false
   */
  consumedResources?: boolean;
  /**
   * Resource type(s) to return
   * Allowed values: ACDLANGUAGE, ACDSKILL, ACDWRAPUPCODE, AGENTICVIRTUALAGENT, AGENTICVIRTUALAGENTVERSION, AUDIOCONNECTORBOT, BOTCONNECTORBOT, BOTCONNECTORINTEGRATION, BOTFLOW, BRIDGEACTION, BUSINESSPROCESSFLOW, COMMONMODULEFLOW, COMPOSERSCRIPT, CONTACTLIST, CONVERSATIONCUSTOMATTRIBUTESCHEMA, CONVERSATIONSUMMARYSETTING, CUSTOMERSEGMENT, DATAACTION, DATATABLE, DECISIONTABLE, DIALOGENGINEBOT, DIALOGENGINEBOTVERSION, DIALOGFLOWAGENT, DIALOGFLOWCXAGENT, DIGITALAUDIO, DIGITALBOTCONNECTOR, DIGITALBOTCONNECTORINTEGRATION, DIGITALBOTFLOW, DIVISION, EMAILROUTE, EMAILSENDFLOW, EMERGENCYGROUP, EXTERNALMCPSERVERINTEGRATION, EXTERNALMCPTOOL, FILE, FLOWACTION, FLOWDATATYPE, FLOWMILESTONE, FLOWOUTCOME, GRAMMAR, GROUP, GUIDE, GUIDEVERSION, IMAGE, INBOUNDCALLFLOW, INBOUNDCHATFLOW, INBOUNDEMAILFLOW, INBOUNDSHORTMESSAGEFLOW, INQUEUECALLFLOW, INQUEUEEMAILFLOW, INQUEUESHORTMESSAGEFLOW, IVRCONFIGURATION, KNOWLEDGEBASE, KNOWLEDGEBASEDOCUMENT, KNOWLEDGESETTING, LANGUAGE, LEXBOT, LEXBOTALIAS, LEXV2BOT, LEXV2BOTALIAS, NLUDOMAIN, NUANCEMIXBOT, NUANCEMIXINTEGRATION, OAUTHCLIENT, OUTBOUNDCALLFLOW, QUEUE, RECORDINGPOLICY, RESPONSE, RESPONSEASSET, SCHEDULE, SCHEDULEGROUP, SECUREACTION, SECURECALLFLOW, SMSPHONENUMBER, STTENGINE, SURVEYFORM, SURVEYFORMCONTEXT, SURVEYINVITEFLOW, SYSTEMPROMPT, TTSENGINE, TTSVOICE, USER, USERPROMPT, UTILIZATIONLABEL, VIDEO, VOICEFLOW, VOICEMAILFLOW, VOICESURVEYFLOW, WIDGET, WORKFLOW, WORKITEMFLOW, WORKTYPE
   */
  consumedResourceType?: string[];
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
 * getArchitectDependencytrackingUpdatedresourceconsumers calls the GET /api/v2/architect/dependencytracking/updatedresourceconsumers endpoint. Get Dependency Tracking objects that depend on updated resources
 */
export declare function getArchitectDependencytrackingUpdatedresourceconsumers(
  client: GenesysPKCEClient,
  options?: getArchitectDependencytrackingUpdatedresourceconsumersOptions
): Promise<DependencyObjectEntityListing>;

/**
 * getArchitectDependencytrackingUpdatedresourceconsumersAllPages calls the GET /api/v2/architect/dependencytracking/updatedresourceconsumers endpoint for every page and returns all entities. Get Dependency Tracking objects that depend on updated resources
 */
export declare function getArchitectDependencytrackingUpdatedresourceconsumersAllPages(
  client: GenesysPKCEClient,
  options?: getArchitectDependencytrackingUpdatedresourceconsumersOptions
): Promise<DependencyObject[]>;

/** Options for {@link getArchitectEmergencygroup}. */
export interface getArchitectEmergencygroupOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getArchitectEmergencygroup calls the GET /api/v2/architect/emergencygroups/{emergencyGroupId} endpoint. Gets a emergency group by ID
 */
export declare function getArchitectEmergencygroup(
  client: GenesysPKCEClient,
  emergencyGroupId: string,
  options?: getArchitectEmergencygroupOptions
): Promise<EmergencyGroup>;

/** Options for {@link getArchitectEmergencygroups}. */
export interface getArchitectEmergencygroupsOptions {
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
   * Sort by
   * Default: name
   */
  sortBy?: string;
  /**
   * Sort order
   * Default: ASC
   */
  sortOrder?: string;
  /**
   * Name of the Emergency Group to filter by.
   */
  name?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getArchitectEmergencygroups calls the GET /api/v2/architect/emergencygroups endpoint. Get a list of emergency groups.
 */
export declare function getArchitectEmergencygroups(
  client: GenesysPKCEClient,
  options?: getArchitectEmergencygroupsOptions
): Promise<EmergencyGroupListing>;

/**
 * getArchitectEmergencygroupsAllPages calls the GET /api/v2/architect/emergencygroups endpoint for every page and returns all entities. Get a list of emergency groups.
 */
export declare function getArchitectEmergencygroupsAllPages(
  client: GenesysPKCEClient,
  options?: getArchitectEmergencygroupsOptions
): Promise<EmergencyGroup[]>;

/** Options for {@link getArchitectEmergencygroupsDivisionviews}. */
export interface getArchitectEmergencygroupsDivisionviewsOptions {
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
   * Sort by
   * Default: name
   */
  sortBy?: string;
  /**
   * Sort order
   * Default: ASC
   */
  sortOrder?: string;
  /**
   * ID of the Emergency Groups to filter by.
   */
  id?: string[];
  /**
   * Name of the Emergency Group to filter by.
   */
  name?: string;
  /**
   * List of divisionIds on which to filter.
   */
  divisionId?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getArchitectEmergencygroupsDivisionviews calls the GET /api/v2/architect/emergencygroups/divisionviews endpoint. Get a pageable list of basic emergency group objects filterable by query parameters.
 * 
 * This returns emergency groups consisting of name and division. If one or more IDs are specified, the search will fetch emergency groups that match the given ID(s) and not use any additional supplied query parameters in the search.
 */
export declare function getArchitectEmergencygroupsDivisionviews(
  client: GenesysPKCEClient,
  options?: getArchitectEmergencygroupsDivisionviewsOptions
): Promise<EmergencyGroupDivisionViewEntityListing>;

/**
 * getArchitectEmergencygroupsDivisionviewsAllPages calls the GET /api/v2/architect/emergencygroups/divisionviews endpoint for every page and returns all entities. Get a pageable list of basic emergency group objects filterable by query parameters.
 * 
 * This returns emergency groups consisting of name and division. If one or more IDs are specified, the search will fetch emergency groups that match the given ID(s) and not use any additional supplied query parameters in the search.
 */
export declare function getArchitectEmergencygroupsDivisionviewsAllPages(
  client: GenesysPKCEClient,
  options?: getArchitectEmergencygroupsDivisionviewsOptions
): Promise<EmergencyGroupDivisionView[]>;

/** Options for {@link getArchitectGrammar}. */
export interface getArchitectGrammarOptions {
  /**
   * Include grammar language file URLs
   */
  includeFileUrls?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getArchitectGrammar calls the GET /api/v2/architect/grammars/{grammarId} endpoint. Get a grammar
 * 
 * Returns a specified grammar
 */
export declare function getArchitectGrammar(
  client: GenesysPKCEClient,
  grammarId: string,
  options?: getArchitectGrammarOptions
): Promise<Grammar>;

/** Options for {@link getArchitectGrammarLanguage}. */
export interface getArchitectGrammarLanguageOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getArchitectGrammarLanguage calls the GET /api/v2/architect/grammars/{grammarId}/languages/{languageCode} endpoint. Get a grammar language.
 */
export declare function getArchitectGrammarLanguage(
  client: GenesysPKCEClient,
  grammarId: string,
  languageCode: string,
  options?: getArchitectGrammarLanguageOptions
): Promise<GrammarLanguage>;

/** Options for {@link getArchitectGrammars}. */
export interface getArchitectGrammarsOptions {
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
   * Sort by
   * Allowed values: description, id, name
   * Default: id
   */
  sortBy?: "description" | "id" | "name";
  /**
   * Sort order
   * Allowed values: asc, desc
   * Default: asc
   */
  sortOrder?: "asc" | "desc";
  /**
   * ID
   */
  id?: string[];
  /**
   * Name
   */
  name?: string;
  /**
   * Description
   */
  description?: string;
  /**
   * Name or description
   */
  nameOrDescription?: string;
  /**
   * Include grammar language file URLs
   */
  includeFileUrls?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getArchitectGrammars calls the GET /api/v2/architect/grammars endpoint. Get a pageable list of grammars, filtered by query parameters
 * 
 * Multiple IDs can be specified, in which case all matching grammars will be returned, and no other parameters will be evaluated.
 */
export declare function getArchitectGrammars(
  client: GenesysPKCEClient,
  options?: getArchitectGrammarsOptions
): Promise<GrammarListing>;

/**
 * getArchitectGrammarsAllPages calls the GET /api/v2/architect/grammars endpoint for every page and returns all entities. Get a pageable list of grammars, filtered by query parameters
 * 
 * Multiple IDs can be specified, in which case all matching grammars will be returned, and no other parameters will be evaluated.
 */
export declare function getArchitectGrammarsAllPages(
  client: GenesysPKCEClient,
  options?: getArchitectGrammarsOptions
): Promise<Grammar[]>;

/** Options for {@link getArchitectIvr}. */
export interface getArchitectIvrOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getArchitectIvr calls the GET /api/v2/architect/ivrs/{ivrId} endpoint. Get an IVR config.
 */
export declare function getArchitectIvr(
  client: GenesysPKCEClient,
  ivrId: string,
  options?: getArchitectIvrOptions
): Promise<IVR>;

/** Options for {@link getArchitectIvrIdentityresolution}. */
export interface getArchitectIvrIdentityresolutionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getArchitectIvrIdentityresolution calls the GET /api/v2/architect/ivrs/{ivrId}/identityresolution endpoint. Get an IVR IdentityResolutionConfig.
 */
export declare function getArchitectIvrIdentityresolution(
  client: GenesysPKCEClient,
  ivrId: string,
  options?: getArchitectIvrIdentityresolutionOptions
): Promise<IVRIdentityResolutionConfig>;

/** Options for {@link getArchitectIvrs}. */
export interface getArchitectIvrsOptions {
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
   * Sort by
   * Default: name
   */
  sortBy?: string;
  /**
   * Sort order
   * Default: ASC
   */
  sortOrder?: string;
  /**
   * Name of the IVR to filter by.
   */
  name?: string;
  /**
   * The phone number of the IVR to filter by.
   */
  dnis?: string;
  /**
   * The Schedule Group of the IVR to filter by.
   */
  scheduleGroup?: string;
  /**
   * Which fields, if any, to expand
   * Allowed values: identityresolution
   */
  expand?: ("identityresolution")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getArchitectIvrs calls the GET /api/v2/architect/ivrs endpoint. Get IVR configs.
 */
export declare function getArchitectIvrs(
  client: GenesysPKCEClient,
  options?: getArchitectIvrsOptions
): Promise<IVREntityListing>;

/**
 * getArchitectIvrsAllPages calls the GET /api/v2/architect/ivrs endpoint for every page and returns all entities. Get IVR configs.
 */
export declare function getArchitectIvrsAllPages(
  client: GenesysPKCEClient,
  options?: getArchitectIvrsOptions
): Promise<IVR[]>;

/** Options for {@link getArchitectIvrsDivisionviews}. */
export interface getArchitectIvrsDivisionviewsOptions {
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
   * Sort by
   * Default: name
   */
  sortBy?: string;
  /**
   * Sort order
   * Default: ASC
   */
  sortOrder?: string;
  /**
   * ID of the IVR to filter by.
   */
  id?: string[];
  /**
   * Name of the IVR to filter by.
   */
  name?: string;
  /**
   * List of divisionIds on which to filter.
   */
  divisionId?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getArchitectIvrsDivisionviews calls the GET /api/v2/architect/ivrs/divisionviews endpoint. Get a pageable list of basic ivr configuration information objects filterable by query parameters.
 */
export declare function getArchitectIvrsDivisionviews(
  client: GenesysPKCEClient,
  options?: getArchitectIvrsDivisionviewsOptions
): Promise<IVRDivisionViewEntityListing>;

/**
 * getArchitectIvrsDivisionviewsAllPages calls the GET /api/v2/architect/ivrs/divisionviews endpoint for every page and returns all entities. Get a pageable list of basic ivr configuration information objects filterable by query parameters.
 */
export declare function getArchitectIvrsDivisionviewsAllPages(
  client: GenesysPKCEClient,
  options?: getArchitectIvrsDivisionviewsOptions
): Promise<IVRDivisionView[]>;

/** Options for {@link getArchitectPrompt}. */
export interface getArchitectPromptOptions {
  /**
   * Include the media URIs for each resource
   * Default: true
   */
  includeMediaUris?: boolean;
  /**
   * Include the resources for each system prompt
   * Default: true
   */
  includeResources?: boolean;
  /**
   * Filter the resources down to the provided languages
   */
  language?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getArchitectPrompt calls the GET /api/v2/architect/prompts/{promptId} endpoint. Get specified user prompt
 */
export declare function getArchitectPrompt(
  client: GenesysPKCEClient,
  promptId: string,
  options?: getArchitectPromptOptions
): Promise<Prompt>;

/** Options for {@link getArchitectPromptHistoryHistoryId}. */
export interface getArchitectPromptHistoryHistoryIdOptions {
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
   * Sort order
   * Default: desc
   */
  sortOrder?: string;
  /**
   * Sort by
   * Allowed values: action, timestamp, user
   * Default: timestamp
   */
  sortBy?: "action" | "timestamp" | "user";
  /**
   * Flow actions to include (omit to include all)
   * Allowed values: checkin, checkout, create, deactivate, debug, delete, publish, revert, save
   */
  action?: ("checkin" | "checkout" | "create" | "deactivate" | "debug" | "delete" | "publish" | "revert" | "save")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getArchitectPromptHistoryHistoryId calls the GET /api/v2/architect/prompts/{promptId}/history/{historyId} endpoint. Get generated prompt history
 */
export declare function getArchitectPromptHistoryHistoryId(
  client: GenesysPKCEClient,
  promptId: string,
  historyId: string,
  options?: getArchitectPromptHistoryHistoryIdOptions
): Promise<HistoryListing>;

/**
 * getArchitectPromptHistoryHistoryIdAllPages calls the GET /api/v2/architect/prompts/{promptId}/history/{historyId} endpoint for every page and returns all entities. Get generated prompt history
 */
export declare function getArchitectPromptHistoryHistoryIdAllPages(
  client: GenesysPKCEClient,
  promptId: string,
  historyId: string,
  options?: getArchitectPromptHistoryHistoryIdOptions
): Promise<HistoryEntry[]>;

/** Options for {@link getArchitectPromptResource}. */
export interface getArchitectPromptResourceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getArchitectPromptResource calls the GET /api/v2/architect/prompts/{promptId}/resources/{languageCode} endpoint. Get specified user prompt resource
 */
export declare function getArchitectPromptResource(
  client: GenesysPKCEClient,
  promptId: string,
  languageCode: string,
  options?: getArchitectPromptResourceOptions
): Promise<PromptAsset>;

/** Options for {@link getArchitectPromptResources}. */
export interface getArchitectPromptResourcesOptions {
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
 * getArchitectPromptResources calls the GET /api/v2/architect/prompts/{promptId}/resources endpoint. Get a pageable list of user prompt resources
 * 
 * The returned list is pageable, and query parameters can be used for filtering.
 */
export declare function getArchitectPromptResources(
  client: GenesysPKCEClient,
  promptId: string,
  options?: getArchitectPromptResourcesOptions
): Promise<PromptAssetEntityListing>;

/**
 * getArchitectPromptResourcesAllPages calls the GET /api/v2/architect/prompts/{promptId}/resources endpoint for every page and returns all entities. Get a pageable list of user prompt resources
 * 
 * The returned list is pageable, and query parameters can be used for filtering.
 */
export declare function getArchitectPromptResourcesAllPages(
  client: GenesysPKCEClient,
  promptId: string,
  options?: getArchitectPromptResourcesOptions
): Promise<PromptAsset[]>;

/** Options for {@link getArchitectPrompts}. */
export interface getArchitectPromptsOptions {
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
   * Name
   */
  name?: string[];
  /**
   * Description
   */
  description?: string;
  /**
   * Name or description
   */
  nameOrDescription?: string;
  /**
   * Sort by
   * Default: id
   */
  sortBy?: string;
  /**
   * Sort order
   * Default: asc
   */
  sortOrder?: string;
  /**
   * Include the media URIs for each resource
   * Default: true
   */
  includeMediaUris?: boolean;
  /**
   * Include the resources for each system prompt
   * Default: true
   */
  includeResources?: boolean;
  /**
   * Filter the resources down to the provided languages
   */
  language?: string[];
  /**
   * division ID(s)
   */
  divisionId?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getArchitectPrompts calls the GET /api/v2/architect/prompts endpoint. Get a pageable list of user prompts
 * 
 * The returned list is pageable, and query parameters can be used for filtering.  Multiple names can be specified, in which case all matching prompts will be returned, and no other filters will be evaluated.
 */
export declare function getArchitectPrompts(
  client: GenesysPKCEClient,
  options?: getArchitectPromptsOptions
): Promise<PromptEntityListing>;

/**
 * getArchitectPromptsAllPages calls the GET /api/v2/architect/prompts endpoint for every page and returns all entities. Get a pageable list of user prompts
 * 
 * The returned list is pageable, and query parameters can be used for filtering.  Multiple names can be specified, in which case all matching prompts will be returned, and no other filters will be evaluated.
 */
export declare function getArchitectPromptsAllPages(
  client: GenesysPKCEClient,
  options?: getArchitectPromptsOptions
): Promise<Prompt[]>;

/** Options for {@link getArchitectSchedule}. */
export interface getArchitectScheduleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getArchitectSchedule calls the GET /api/v2/architect/schedules/{scheduleId} endpoint. Get a schedule by ID
 */
export declare function getArchitectSchedule(
  client: GenesysPKCEClient,
  scheduleId: string,
  options?: getArchitectScheduleOptions
): Promise<Schedule>;

/** Options for {@link getArchitectSchedulegroup}. */
export interface getArchitectSchedulegroupOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getArchitectSchedulegroup calls the GET /api/v2/architect/schedulegroups/{scheduleGroupId} endpoint. Gets a schedule group by ID
 */
export declare function getArchitectSchedulegroup(
  client: GenesysPKCEClient,
  scheduleGroupId: string,
  options?: getArchitectSchedulegroupOptions
): Promise<ScheduleGroup>;

/** Options for {@link getArchitectSchedulegroups}. */
export interface getArchitectSchedulegroupsOptions {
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
   * Sort by
   * Default: name
   */
  sortBy?: string;
  /**
   * Sort order
   * Default: ASC
   */
  sortOrder?: string;
  /**
   * Name of the Schedule Group to filter by.
   */
  name?: string;
  /**
   * A comma-delimited list of Schedule IDs to filter by.
   */
  scheduleIds?: string;
  /**
   * List of divisionIds on which to filter.
   */
  divisionId?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getArchitectSchedulegroups calls the GET /api/v2/architect/schedulegroups endpoint. Get a list of schedule groups.
 */
export declare function getArchitectSchedulegroups(
  client: GenesysPKCEClient,
  options?: getArchitectSchedulegroupsOptions
): Promise<ScheduleGroupEntityListing>;

/**
 * getArchitectSchedulegroupsAllPages calls the GET /api/v2/architect/schedulegroups endpoint for every page and returns all entities. Get a list of schedule groups.
 */
export declare function getArchitectSchedulegroupsAllPages(
  client: GenesysPKCEClient,
  options?: getArchitectSchedulegroupsOptions
): Promise<ScheduleGroup[]>;

/** Options for {@link getArchitectSchedulegroupsDivisionviews}. */
export interface getArchitectSchedulegroupsDivisionviewsOptions {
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
   * Sort by
   * Default: name
   */
  sortBy?: string;
  /**
   * Sort order
   * Default: ASC
   */
  sortOrder?: string;
  /**
   * ID of the schedule group to filter by.
   */
  id?: string[];
  /**
   * Name of the schedule group to filter by.
   */
  name?: string;
  /**
   * List of divisionIds on which to filter.
   */
  divisionId?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getArchitectSchedulegroupsDivisionviews calls the GET /api/v2/architect/schedulegroups/divisionviews endpoint. Get a pageable list of basic schedule group configuration information objects filterable by query parameters.
 */
export declare function getArchitectSchedulegroupsDivisionviews(
  client: GenesysPKCEClient,
  options?: getArchitectSchedulegroupsDivisionviewsOptions
): Promise<ScheduleGroupDivisionViewEntityListing>;

/**
 * getArchitectSchedulegroupsDivisionviewsAllPages calls the GET /api/v2/architect/schedulegroups/divisionviews endpoint for every page and returns all entities. Get a pageable list of basic schedule group configuration information objects filterable by query parameters.
 */
export declare function getArchitectSchedulegroupsDivisionviewsAllPages(
  client: GenesysPKCEClient,
  options?: getArchitectSchedulegroupsDivisionviewsOptions
): Promise<ScheduleGroupDivisionView[]>;

/** Options for {@link getArchitectSchedules}. */
export interface getArchitectSchedulesOptions {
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
   * Sort by
   * Default: name
   */
  sortBy?: string;
  /**
   * Sort order
   * Default: asc
   */
  sortOrder?: string;
  /**
   * Name of the Schedule to filter by.
   */
  name?: string;
  /**
   * List of divisionIds on which to filter.
   */
  divisionId?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getArchitectSchedules calls the GET /api/v2/architect/schedules endpoint. Get a list of schedules.
 */
export declare function getArchitectSchedules(
  client: GenesysPKCEClient,
  options?: getArchitectSchedulesOptions
): Promise<ScheduleEntityListing>;

/**
 * getArchitectSchedulesAllPages calls the GET /api/v2/architect/schedules endpoint for every page and returns all entities. Get a list of schedules.
 */
export declare function getArchitectSchedulesAllPages(
  client: GenesysPKCEClient,
  options?: getArchitectSchedulesOptions
): Promise<Schedule[]>;

/** Options for {@link getArchitectSchedulesDivisionviews}. */
export interface getArchitectSchedulesDivisionviewsOptions {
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
   * Sort by
   * Default: name
   */
  sortBy?: string;
  /**
   * Sort order
   * Default: ASC
   */
  sortOrder?: string;
  /**
   * ID of the schedule group to filter by.
   */
  id?: string[];
  /**
   * Name of the schedule group to filter by.
   */
  name?: string;
  /**
   * List of divisionIds on which to filter.
   */
  divisionId?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getArchitectSchedulesDivisionviews calls the GET /api/v2/architect/schedules/divisionviews endpoint. Get a pageable list of basic schedule configuration information objects filterable by query parameters.
 */
export declare function getArchitectSchedulesDivisionviews(
  client: GenesysPKCEClient,
  options?: getArchitectSchedulesDivisionviewsOptions
): Promise<ScheduleDivisionViewEntityListing>;

/**
 * getArchitectSchedulesDivisionviewsAllPages calls the GET /api/v2/architect/schedules/divisionviews endpoint for every page and returns all entities. Get a pageable list of basic schedule configuration information objects filterable by query parameters.
 */
export declare function getArchitectSchedulesDivisionviewsAllPages(
  client: GenesysPKCEClient,
  options?: getArchitectSchedulesDivisionviewsOptions
): Promise<SchedulesDivisionView[]>;

/** Options for {@link getArchitectSystemprompt}. */
export interface getArchitectSystempromptOptions {
  /**
   * Include the media URIs for each resource
   * Default: true
   */
  includeMediaUris?: boolean;
  /**
   * Include the resources for each system prompt
   * Default: true
   */
  includeResources?: boolean;
  /**
   * Filter the resources down to the provided languages
   */
  language?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getArchitectSystemprompt calls the GET /api/v2/architect/systemprompts/{promptId} endpoint. Get a system prompt
 */
export declare function getArchitectSystemprompt(
  client: GenesysPKCEClient,
  promptId: string,
  options?: getArchitectSystempromptOptions
): Promise<SystemPrompt>;

/** Options for {@link getArchitectSystempromptHistoryHistoryId}. */
export interface getArchitectSystempromptHistoryHistoryIdOptions {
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
   * Sort order
   * Default: desc
   */
  sortOrder?: string;
  /**
   * Sort by
   * Allowed values: action, timestamp, user
   * Default: timestamp
   */
  sortBy?: "action" | "timestamp" | "user";
  /**
   * Flow actions to include (omit to include all)
   * Allowed values: checkin, checkout, create, deactivate, debug, delete, publish, revert, save
   */
  action?: ("checkin" | "checkout" | "create" | "deactivate" | "debug" | "delete" | "publish" | "revert" | "save")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getArchitectSystempromptHistoryHistoryId calls the GET /api/v2/architect/systemprompts/{promptId}/history/{historyId} endpoint. Get generated prompt history
 */
export declare function getArchitectSystempromptHistoryHistoryId(
  client: GenesysPKCEClient,
  promptId: string,
  historyId: string,
  options?: getArchitectSystempromptHistoryHistoryIdOptions
): Promise<HistoryListing>;

/**
 * getArchitectSystempromptHistoryHistoryIdAllPages calls the GET /api/v2/architect/systemprompts/{promptId}/history/{historyId} endpoint for every page and returns all entities. Get generated prompt history
 */
export declare function getArchitectSystempromptHistoryHistoryIdAllPages(
  client: GenesysPKCEClient,
  promptId: string,
  historyId: string,
  options?: getArchitectSystempromptHistoryHistoryIdOptions
): Promise<HistoryEntry[]>;

/** Options for {@link getArchitectSystempromptResource}. */
export interface getArchitectSystempromptResourceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getArchitectSystempromptResource calls the GET /api/v2/architect/systemprompts/{promptId}/resources/{languageCode} endpoint. Get a system prompt resource.
 */
export declare function getArchitectSystempromptResource(
  client: GenesysPKCEClient,
  promptId: string,
  languageCode: string,
  options?: getArchitectSystempromptResourceOptions
): Promise<SystemPromptAsset>;

/** Options for {@link getArchitectSystempromptResources}. */
export interface getArchitectSystempromptResourcesOptions {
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
   * Sort by
   * Default: id
   */
  sortBy?: string;
  /**
   * Sort order
   * Default: asc
   */
  sortOrder?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getArchitectSystempromptResources calls the GET /api/v2/architect/systemprompts/{promptId}/resources endpoint. Get system prompt resources.
 */
export declare function getArchitectSystempromptResources(
  client: GenesysPKCEClient,
  promptId: string,
  options?: getArchitectSystempromptResourcesOptions
): Promise<SystemPromptAssetEntityListing>;

/**
 * getArchitectSystempromptResourcesAllPages calls the GET /api/v2/architect/systemprompts/{promptId}/resources endpoint for every page and returns all entities. Get system prompt resources.
 */
export declare function getArchitectSystempromptResourcesAllPages(
  client: GenesysPKCEClient,
  promptId: string,
  options?: getArchitectSystempromptResourcesOptions
): Promise<SystemPromptAsset[]>;

/** Options for {@link getArchitectSystemprompts}. */
export interface getArchitectSystempromptsOptions {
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
   * Sort by
   * Default: id
   */
  sortBy?: string;
  /**
   * Sort order
   * Default: asc
   */
  sortOrder?: string;
  /**
   * Name
   */
  name?: string;
  /**
   * Description
   */
  description?: string;
  /**
   * Name or description
   */
  nameOrDescription?: string;
  /**
   * Include the media URIs for each resource
   * Default: true
   */
  includeMediaUris?: boolean;
  /**
   * Include the resources for each system prompt
   * Default: true
   */
  includeResources?: boolean;
  /**
   * Filter the resources down to the provided languages
   */
  language?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getArchitectSystemprompts calls the GET /api/v2/architect/systemprompts endpoint. Get System Prompts
 */
export declare function getArchitectSystemprompts(
  client: GenesysPKCEClient,
  options?: getArchitectSystempromptsOptions
): Promise<SystemPromptEntityListing>;

/**
 * getArchitectSystempromptsAllPages calls the GET /api/v2/architect/systemprompts endpoint for every page and returns all entities. Get System Prompts
 */
export declare function getArchitectSystempromptsAllPages(
  client: GenesysPKCEClient,
  options?: getArchitectSystempromptsOptions
): Promise<SystemPrompt[]>;

/** Options for {@link getFlow}. */
export interface getFlowOptions {
  /**
   * Deleted flows
   * Default: false
   */
  deleted?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getFlow calls the GET /api/v2/flows/{flowId} endpoint. Get flow
 */
export declare function getFlow(
  client: GenesysPKCEClient,
  flowId: string,
  options?: getFlowOptions
): Promise<Flow>;

/** Options for {@link getFlowHistoryHistoryId}. */
export interface getFlowHistoryHistoryIdOptions {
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
   * Sort order
   * Default: desc
   */
  sortOrder?: string;
  /**
   * Sort by
   * Allowed values: action, timestamp, user
   * Default: timestamp
   */
  sortBy?: "action" | "timestamp" | "user";
  /**
   * Flow actions to include (omit to include all)
   * Allowed values: checkin, checkout, create, deactivate, debug, delete, publish, revert, save
   */
  action?: ("checkin" | "checkout" | "create" | "deactivate" | "debug" | "delete" | "publish" | "revert" | "save")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getFlowHistoryHistoryId calls the GET /api/v2/flows/{flowId}/history/{historyId} endpoint. Get generated flow history
 */
export declare function getFlowHistoryHistoryId(
  client: GenesysPKCEClient,
  flowId: string,
  historyId: string,
  options?: getFlowHistoryHistoryIdOptions
): Promise<HistoryListing>;

/**
 * getFlowHistoryHistoryIdAllPages calls the GET /api/v2/flows/{flowId}/history/{historyId} endpoint for every page and returns all entities. Get generated flow history
 */
export declare function getFlowHistoryHistoryIdAllPages(
  client: GenesysPKCEClient,
  flowId: string,
  historyId: string,
  options?: getFlowHistoryHistoryIdOptions
): Promise<HistoryEntry[]>;

/** Options for {@link getFlowInstancesSettingsLoglevels}. */
export interface getFlowInstancesSettingsLoglevelsOptions {
  /**
   * Expand instructions for the result
   * Allowed values: name, type, logLevelCharacteristics.characteristics
   */
  expand?: ("name" | "type" | "logLevelCharacteristics.characteristics")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getFlowInstancesSettingsLoglevels calls the GET /api/v2/flows/{flowId}/instances/settings/loglevels endpoint. Retrieves the log level for a flow by flow id.
 */
export declare function getFlowInstancesSettingsLoglevels(
  client: GenesysPKCEClient,
  flowId: string,
  options?: getFlowInstancesSettingsLoglevelsOptions
): Promise<FlowSettingsResponse>;

/** Options for {@link getFlowLatestconfiguration}. */
export interface getFlowLatestconfigurationOptions {
  /**
   * Deleted flows
   * Default: false
   */
  deleted?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getFlowLatestconfiguration calls the GET /api/v2/flows/{flowId}/latestconfiguration endpoint. Get the latest configuration for flow
 */
export declare function getFlowLatestconfiguration(
  client: GenesysPKCEClient,
  flowId: string,
  options?: getFlowLatestconfigurationOptions
): Promise<Record<string, unknown>>;

/** Options for {@link getFlowVersion}. */
export interface getFlowVersionOptions {
  /**
   * Deleted flows
   */
  deleted?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getFlowVersion calls the GET /api/v2/flows/{flowId}/versions/{versionId} endpoint. Get flow version
 */
export declare function getFlowVersion(
  client: GenesysPKCEClient,
  flowId: string,
  versionId: string,
  options?: getFlowVersionOptions
): Promise<FlowVersion>;

/** Options for {@link getFlowVersionConfiguration}. */
export interface getFlowVersionConfigurationOptions {
  /**
   * Deleted flows
   */
  deleted?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getFlowVersionConfiguration calls the GET /api/v2/flows/{flowId}/versions/{versionId}/configuration endpoint. Get flow version configuration
 */
export declare function getFlowVersionConfiguration(
  client: GenesysPKCEClient,
  flowId: string,
  versionId: string,
  options?: getFlowVersionConfigurationOptions
): Promise<Record<string, unknown>>;

/** Options for {@link getFlowVersionHealth}. */
export interface getFlowVersionHealthOptions {
  /**
   * Language to filter for
   * Allowed values: en-us, en-gb, en-au, en-za, en-nz, en-ie, fr-ca, fr-fr, es-us, es-es, es-mx, de-de, it-it, pt-br, pt-pt, nl-nl
   */
  language?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getFlowVersionHealth calls the GET /api/v2/flows/{flowId}/versions/{versionId}/health endpoint. Get overall health scores for all intents present in the NLU domain version associated with the bot flow version.
 */
export declare function getFlowVersionHealth(
  client: GenesysPKCEClient,
  flowId: string,
  versionId: string,
  options?: getFlowVersionHealthOptions
): Promise<FlowHealth>;

/** Options for {@link getFlowVersionIntentHealth}. */
export interface getFlowVersionIntentHealthOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getFlowVersionIntentHealth calls the GET /api/v2/flows/{flowId}/versions/{versionId}/intents/{intentId}/health endpoint. Get health scores and other health metrics for a specific intent. This includes the health metrics for each utterance in an intent.
 */
export declare function getFlowVersionIntentHealth(
  client: GenesysPKCEClient,
  flowId: string,
  versionId: string,
  intentId: string,
  language: string,
  options?: getFlowVersionIntentHealthOptions
): Promise<FlowHealthIntent>;

/** Options for {@link getFlowVersionIntentUtteranceHealth}. */
export interface getFlowVersionIntentUtteranceHealthOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getFlowVersionIntentUtteranceHealth calls the GET /api/v2/flows/{flowId}/versions/{versionId}/intents/{intentId}/utterances/{utteranceId}/health endpoint. Get health metrics associated with a specific utterance of an intent.
 */
export declare function getFlowVersionIntentUtteranceHealth(
  client: GenesysPKCEClient,
  flowId: string,
  versionId: string,
  intentId: string,
  utteranceId: string,
  language: string,
  options?: getFlowVersionIntentUtteranceHealthOptions
): Promise<FlowHealthUtterance>;

/** Options for {@link getFlowVersions}. */
export interface getFlowVersionsOptions {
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
   * Include Deleted flows
   */
  deleted?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getFlowVersions calls the GET /api/v2/flows/{flowId}/versions endpoint. Get flow version list
 */
export declare function getFlowVersions(
  client: GenesysPKCEClient,
  flowId: string,
  options?: getFlowVersionsOptions
): Promise<FlowVersionEntityListing>;

/**
 * getFlowVersionsAllPages calls the GET /api/v2/flows/{flowId}/versions endpoint for every page and returns all entities. Get flow version list
 */
export declare function getFlowVersionsAllPages(
  client: GenesysPKCEClient,
  flowId: string,
  options?: getFlowVersionsOptions
): Promise<FlowVersion[]>;

/** Options for {@link getFlows}. */
export interface getFlowsOptions {
  /**
   * Type
   * Allowed values: bot, businessprocess, commonmodule, digitalbot, emailsend, inboundcall, inboundchat, inboundemail, inboundshortmessage, outboundcall, inqueuecall, inqueueemail, inqueueshortmessage, speech, securecall, surveyinvite, voice, voicemail, voicesurvey, workflow, workitem
   */
  type?: string[];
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
   * Sort by
   * Default: id
   */
  sortBy?: string;
  /**
   * Sort order
   * Default: asc
   */
  sortOrder?: string;
  /**
   * ID. Deprecated, use GET /api/v2/flows/lookup with the ids parameter instead
   */
  id?: string[];
  /**
   * Name
   */
  name?: string;
  /**
   * Description
   */
  description?: string;
  /**
   * Name or description
   */
  nameOrDescription?: string;
  /**
   * Publish version ID
   */
  publishVersionId?: string;
  /**
   * Editable by
   */
  editableBy?: string;
  /**
   * Locked by
   */
  lockedBy?: string;
  /**
   * Locked by client ID
   */
  lockedByClientId?: string;
  /**
   * Secure
   * Allowed values: any, checkedin, published
   */
  secure?: "any" | "checkedin" | "published";
  /**
   * Include deleted
   * Default: false
   */
  deleted?: boolean;
  /**
   * Include variable schemas
   * Default: false
   */
  includeSchemas?: boolean;
  /**
   * Include/exclude virtual agent flows
   */
  virtualAgentEnabled?: boolean;
  /**
   * Published after
   */
  publishedAfter?: string;
  /**
   * Published before
   */
  publishedBefore?: string;
  /**
   * division ID(s)
   */
  divisionId?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getFlows calls the GET /api/v2/flows endpoint. Get a pageable list of flows, filtered by query parameters
 * 
 * If one or more IDs are specified, the search will fetch flows that match the given ID(s) and not use any additional supplied query parameters in the search.
 */
export declare function getFlows(
  client: GenesysPKCEClient,
  options?: getFlowsOptions
): Promise<FlowEntityListing>;

/**
 * getFlowsAllPages calls the GET /api/v2/flows endpoint for every page and returns all entities. Get a pageable list of flows, filtered by query parameters
 * 
 * If one or more IDs are specified, the search will fetch flows that match the given ID(s) and not use any additional supplied query parameters in the search.
 */
export declare function getFlowsAllPages(
  client: GenesysPKCEClient,
  options?: getFlowsOptions
): Promise<Flow[]>;

/** Options for {@link getFlowsDatatable}. */
export interface getFlowsDatatableOptions {
  /**
   * Expand instructions for the result
   * Allowed values: schema
   */
  expand?: "schema";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getFlowsDatatable calls the GET /api/v2/flows/datatables/{datatableId} endpoint. Returns a specific datatable by id
 * 
 * Given a datatableId returns the datatable object and schema associated with it.
 */
export declare function getFlowsDatatable(
  client: GenesysPKCEClient,
  datatableId: string,
  options?: getFlowsDatatableOptions
): Promise<DataTable>;

/** Options for {@link getFlowsDatatableExportJob}. */
export interface getFlowsDatatableExportJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getFlowsDatatableExportJob calls the GET /api/v2/flows/datatables/{datatableId}/export/jobs/{exportJobId} endpoint. Returns the state information about an export job.
 */
export declare function getFlowsDatatableExportJob(
  client: GenesysPKCEClient,
  datatableId: string,
  exportJobId: string,
  options?: getFlowsDatatableExportJobOptions
): Promise<DataTableExportJob>;

/** Options for {@link getFlowsDatatableImportJob}. */
export interface getFlowsDatatableImportJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getFlowsDatatableImportJob calls the GET /api/v2/flows/datatables/{datatableId}/import/jobs/{importJobId} endpoint. Returns the state information about an import job.
 */
export declare function getFlowsDatatableImportJob(
  client: GenesysPKCEClient,
  datatableId: string,
  importJobId: string,
  options?: getFlowsDatatableImportJobOptions
): Promise<DataTableImportJob>;

/** Options for {@link getFlowsDatatableImportJobs}. */
export interface getFlowsDatatableImportJobsOptions {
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
 * getFlowsDatatableImportJobs calls the GET /api/v2/flows/datatables/{datatableId}/import/jobs endpoint. Get all recent import jobs
 */
export declare function getFlowsDatatableImportJobs(
  client: GenesysPKCEClient,
  datatableId: string,
  options?: getFlowsDatatableImportJobsOptions
): Promise<DataTableImportEntityListing>;

/**
 * getFlowsDatatableImportJobsAllPages calls the GET /api/v2/flows/datatables/{datatableId}/import/jobs endpoint for every page and returns all entities. Get all recent import jobs
 */
export declare function getFlowsDatatableImportJobsAllPages(
  client: GenesysPKCEClient,
  datatableId: string,
  options?: getFlowsDatatableImportJobsOptions
): Promise<DataTableImportJob[]>;

/** Options for {@link getFlowsDatatableRow}. */
export interface getFlowsDatatableRowOptions {
  /**
   * if true returns just the key field for the row
   * Default: true
   */
  showbrief?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getFlowsDatatableRow calls the GET /api/v2/flows/datatables/{datatableId}/rows/{rowId} endpoint. Returns a specific row for the datatable
 * 
 * Given a datatableId and a rowId (the value of the key field) this will return the full row contents for that rowId.
 */
export declare function getFlowsDatatableRow(
  client: GenesysPKCEClient,
  datatableId: string,
  rowId: string,
  options?: getFlowsDatatableRowOptions
): Promise<Record<string, Record<string, unknown>>>;

/** Options for {@link getFlowsDatatableRows}. */
export interface getFlowsDatatableRowsOptions {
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
   * If true returns just the key value of the row
   * Default: true
   */
  showbrief?: boolean;
  /**
   * Sort order
   * Allowed values: ascending, descending
   * Default: ascending
   */
  sortOrder?: "ascending" | "descending";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getFlowsDatatableRows calls the GET /api/v2/flows/datatables/{datatableId}/rows endpoint. Returns the rows for the datatable with the given id
 * 
 * Returns all of the rows for the datatable with the given datatableId.  By default this will just be a truncated list returning the key for each row. Set showBrief to false to return all of the row contents.
 */
export declare function getFlowsDatatableRows(
  client: GenesysPKCEClient,
  datatableId: string,
  options?: getFlowsDatatableRowsOptions
): Promise<DataTableRowEntityListing>;

/**
 * getFlowsDatatableRowsAllPages calls the GET /api/v2/flows/datatables/{datatableId}/rows endpoint for every page and returns all entities. Returns the rows for the datatable with the given id
 * 
 * Returns all of the rows for the datatable with the given datatableId.  By default this will just be a truncated list returning the key for each row. Set showBrief to false to return all of the row contents.
 */
export declare function getFlowsDatatableRowsAllPages(
  client: GenesysPKCEClient,
  datatableId: string,
  options?: getFlowsDatatableRowsOptions
): Promise<Record<string, Record<string, unknown>>[]>;

/** Options for {@link getFlowsDatatables}. */
export interface getFlowsDatatablesOptions {
  /**
   * Expand instructions for the result
   * Allowed values: schema
   */
  expand?: "schema";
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
   * Sort by
   * Allowed values: id, name
   * Default: id
   */
  sortBy?: "id" | "name";
  /**
   * Sort order
   * Default: ascending
   */
  sortOrder?: string;
  /**
   * division ID(s)
   */
  divisionId?: string[];
  /**
   * Filter by Name. The wildcard character * is supported within the filter. Matches are case-insensitive.
   */
  name?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getFlowsDatatables calls the GET /api/v2/flows/datatables endpoint. Retrieve a list of datatables for the org
 * 
 * Returns a metadata list of the datatables associated with this org, including datatableId, name and description.
 */
export declare function getFlowsDatatables(
  client: GenesysPKCEClient,
  options?: getFlowsDatatablesOptions
): Promise<DataTablesDomainEntityListing>;

/**
 * getFlowsDatatablesAllPages calls the GET /api/v2/flows/datatables endpoint for every page and returns all entities. Retrieve a list of datatables for the org
 * 
 * Returns a metadata list of the datatables associated with this org, including datatableId, name and description.
 */
export declare function getFlowsDatatablesAllPages(
  client: GenesysPKCEClient,
  options?: getFlowsDatatablesOptions
): Promise<DataTable[]>;

/** Options for {@link getFlowsDatatablesDivisionview}. */
export interface getFlowsDatatablesDivisionviewOptions {
  /**
   * Expand instructions for the result
   * Allowed values: schema
   */
  expand?: "schema";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getFlowsDatatablesDivisionview calls the GET /api/v2/flows/datatables/divisionviews/{datatableId} endpoint. Returns a specific datatable by id
 * 
 * Given a datatableId returns the datatable object and schema associated with it.
 */
export declare function getFlowsDatatablesDivisionview(
  client: GenesysPKCEClient,
  datatableId: string,
  options?: getFlowsDatatablesDivisionviewOptions
): Promise<DataTable>;

/** Options for {@link getFlowsDatatablesDivisionviews}. */
export interface getFlowsDatatablesDivisionviewsOptions {
  /**
   * Expand instructions for the result
   * Allowed values: schema
   */
  expand?: "schema";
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
   * Sort by
   * Allowed values: id, name
   * Default: id
   */
  sortBy?: "id" | "name";
  /**
   * Sort order
   * Default: ascending
   */
  sortOrder?: string;
  /**
   * division ID(s)
   */
  divisionId?: string[];
  /**
   * Filter by Name. The wildcard character * is supported within the filter. Matches are case-insensitive.
   */
  name?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getFlowsDatatablesDivisionviews calls the GET /api/v2/flows/datatables/divisionviews endpoint. Retrieve a list of datatables for the org
 * 
 * Returns a metadata list of the datatables associated with this org, including datatableId, name and description.
 */
export declare function getFlowsDatatablesDivisionviews(
  client: GenesysPKCEClient,
  options?: getFlowsDatatablesDivisionviewsOptions
): Promise<DataTablesDomainEntityListing>;

/**
 * getFlowsDatatablesDivisionviewsAllPages calls the GET /api/v2/flows/datatables/divisionviews endpoint for every page and returns all entities. Retrieve a list of datatables for the org
 * 
 * Returns a metadata list of the datatables associated with this org, including datatableId, name and description.
 */
export declare function getFlowsDatatablesDivisionviewsAllPages(
  client: GenesysPKCEClient,
  options?: getFlowsDatatablesDivisionviewsOptions
): Promise<DataTable[]>;

/** Options for {@link getFlowsDivisionviews}. */
export interface getFlowsDivisionviewsOptions {
  /**
   * Type
   * Allowed values: bot, businessprocess, commonmodule, digitalbot, emailsend, inboundcall, inboundchat, inboundemail, inboundshortmessage, outboundcall, inqueuecall, inqueueemail, inqueueshortmessage, speech, securecall, surveyinvite, voice, voicemail, voicesurvey, workflow, workitem
   */
  type?: string[];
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
   * Sort by
   * Default: id
   */
  sortBy?: string;
  /**
   * Sort order
   * Default: asc
   */
  sortOrder?: string;
  /**
   * ID
   */
  id?: string[];
  /**
   * Name
   */
  name?: string;
  /**
   * Publish version ID
   */
  publishVersionId?: string;
  /**
   * Published after
   */
  publishedAfter?: string;
  /**
   * Published before
   */
  publishedBefore?: string;
  /**
   * division ID(s)
   */
  divisionId?: string[];
  /**
   * Include variable schemas
   * Default: false
   */
  includeSchemas?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getFlowsDivisionviews calls the GET /api/v2/flows/divisionviews endpoint. Get a pageable list of basic flow information objects filterable by query parameters.
 * 
 * This returns a simplified version of /flow consisting of name and type. If one or more IDs are specified, the search will fetch flows that match the given ID(s) and not use any additional supplied query parameters in the search.
 */
export declare function getFlowsDivisionviews(
  client: GenesysPKCEClient,
  options?: getFlowsDivisionviewsOptions
): Promise<FlowDivisionViewEntityListing>;

/**
 * getFlowsDivisionviewsAllPages calls the GET /api/v2/flows/divisionviews endpoint for every page and returns all entities. Get a pageable list of basic flow information objects filterable by query parameters.
 * 
 * This returns a simplified version of /flow consisting of name and type. If one or more IDs are specified, the search will fetch flows that match the given ID(s) and not use any additional supplied query parameters in the search.
 */
export declare function getFlowsDivisionviewsAllPages(
  client: GenesysPKCEClient,
  options?: getFlowsDivisionviewsOptions
): Promise<FlowDivisionView[]>;

/** Options for {@link getFlowsExecution}. */
export interface getFlowsExecutionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getFlowsExecution calls the GET /api/v2/flows/executions/{flowExecutionId} endpoint. Get a flow execution's details. Flow execution details are available for several days after the flow is started.
 */
export declare function getFlowsExecution(
  client: GenesysPKCEClient,
  flowExecutionId: string,
  options?: getFlowsExecutionOptions
): Promise<FlowRuntimeExecution>;

/** Options for {@link getFlowsExportJob}. */
export interface getFlowsExportJobOptions {
  /**
   * Which fields, if any, to expand.
   * Allowed values: messages
   */
  expand?: ("messages")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getFlowsExportJob calls the GET /api/v2/flows/export/jobs/{jobId} endpoint. Fetch Architect Export Job Status
 */
export declare function getFlowsExportJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getFlowsExportJobOptions
): Promise<ArchitectExportJobStateResponse>;

/** Options for {@link getFlowsInstance}. */
export interface getFlowsInstanceOptions {
  /**
   * Expand various details.
   * Allowed values: bots, dataActions
   */
  expand?: "bots" | "dataActions";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getFlowsInstance calls the GET /api/v2/flows/instances/{instanceId} endpoint. Start a process (job) to prepare a download of a singular flow execution data instance by Id
 * 
 * Returns a JobResult object that contains an ID that can be used to check status and/or download links when the process (job) is complete.
 */
export declare function getFlowsInstance(
  client: GenesysPKCEClient,
  instanceId: string,
  options?: getFlowsInstanceOptions
): Promise<GetFlowExecutionDataJobResult>;

/** Options for {@link getFlowsInstancesJob}. */
export interface getFlowsInstancesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getFlowsInstancesJob calls the GET /api/v2/flows/instances/jobs/{jobId} endpoint. Get the status and/or results of an asynchronous flow execution data retrieval job
 */
export declare function getFlowsInstancesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getFlowsInstancesJobOptions
): Promise<GetFlowExecutionDataJobResult>;

/** Options for {@link getFlowsInstancesQuerycapabilities}. */
export interface getFlowsInstancesQuerycapabilitiesOptions {
  /**
   * Expand various query types.
   * Allowed values: flow, action
   */
  expand?: "flow" | "action";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getFlowsInstancesQuerycapabilities calls the GET /api/v2/flows/instances/querycapabilities endpoint. Retrieve a list of capabilities that the org can use to query for execution data
 * 
 * Returns the queryable parameters that can be used to build a query for execution data.
 */
export declare function getFlowsInstancesQuerycapabilities(
  client: GenesysPKCEClient,
  options?: getFlowsInstancesQuerycapabilitiesOptions
): Promise<FlowsQueryCriteriaResponse>;

/** Options for {@link getFlowsInstancesSettingsExecutiondata}. */
export interface getFlowsInstancesSettingsExecutiondataOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getFlowsInstancesSettingsExecutiondata calls the GET /api/v2/flows/instances/settings/executiondata endpoint. Get the execution history enabled setting.
 */
export declare function getFlowsInstancesSettingsExecutiondata(
  client: GenesysPKCEClient,
  options?: getFlowsInstancesSettingsExecutiondataOptions
): Promise<ExecutionDataFlowSettingsResponse>;

/** Options for {@link getFlowsInstancesSettingsLoglevels}. */
export interface getFlowsInstancesSettingsLoglevelsOptions {
  /**
   * Expand instructions for the result
   * Allowed values: name, type, logLevelCharacteristics.characteristics
   */
  expand?: ("name" | "type" | "logLevelCharacteristics.characteristics")[];
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Number of entities to return. Maximum of 200.
   * Default: 25
   */
  pageSize?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getFlowsInstancesSettingsLoglevels calls the GET /api/v2/flows/instances/settings/loglevels endpoint. Retrieve a list of LogLevels for the organization.
 * 
 * Returns a paged set of LogLevels per flow id
 */
export declare function getFlowsInstancesSettingsLoglevels(
  client: GenesysPKCEClient,
  options?: getFlowsInstancesSettingsLoglevelsOptions
): Promise<FlowSettingsResponseEntityListing>;

/**
 * getFlowsInstancesSettingsLoglevelsAllPages calls the GET /api/v2/flows/instances/settings/loglevels endpoint for every page and returns all entities. Retrieve a list of LogLevels for the organization.
 * 
 * Returns a paged set of LogLevels per flow id
 */
export declare function getFlowsInstancesSettingsLoglevelsAllPages(
  client: GenesysPKCEClient,
  options?: getFlowsInstancesSettingsLoglevelsOptions
): Promise<FlowSettingsResponse[]>;

/** Options for {@link getFlowsInstancesSettingsLoglevelsCharacteristics}. */
export interface getFlowsInstancesSettingsLoglevelsCharacteristicsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getFlowsInstancesSettingsLoglevelsCharacteristics calls the GET /api/v2/flows/instances/settings/loglevels/characteristics endpoint. Gets the available flow log level characteristics for this organization.
 * 
 * Log levels can be customized and this returns the set of available characteristics that can be enabled/disabled.
 */
export declare function getFlowsInstancesSettingsLoglevelsCharacteristics(
  client: GenesysPKCEClient,
  options?: getFlowsInstancesSettingsLoglevelsCharacteristicsOptions
): Promise<FlowLogLevelCharacteristicsDefinitions>;

/** Options for {@link getFlowsInstancesSettingsLoglevelsDefault}. */
export interface getFlowsInstancesSettingsLoglevelsDefaultOptions {
  /**
   * Expand instructions for the result
   * Allowed values: logLevelCharacteristics.characteristics
   */
  expand?: ("logLevelCharacteristics.characteristics")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getFlowsInstancesSettingsLoglevelsDefault calls the GET /api/v2/flows/instances/settings/loglevels/default endpoint. Returns the flow default log level.
 * 
 * Returns the flow default log level which will be used if no specific flow id log level is found.
 */
export declare function getFlowsInstancesSettingsLoglevelsDefault(
  client: GenesysPKCEClient,
  options?: getFlowsInstancesSettingsLoglevelsDefaultOptions
): Promise<FlowSettingsResponse>;

/** Options for {@link getFlowsJob}. */
export interface getFlowsJobOptions {
  /**
   * Which fields, if any, to expand.
   * Allowed values: messages
   */
  expand?: ("messages")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getFlowsJob calls the GET /api/v2/flows/jobs/{jobId} endpoint. Fetch Architect Job Status
 */
export declare function getFlowsJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getFlowsJobOptions
): Promise<ArchitectJobStateResponse>;

/** Options for {@link getFlowsLookup}. */
export interface getFlowsLookupOptions {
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
   * Sort by
   * Default: id
   */
  sortBy?: string;
  /**
   * Sort order
   * Default: asc
   */
  sortOrder?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getFlowsLookup calls the GET /api/v2/flows/lookup endpoint. Look up flows by ID
 * 
 * Returns only flows matching the specified ID(s). Returns an empty listing if no flows match the given IDs.
 */
export declare function getFlowsLookup(
  client: GenesysPKCEClient,
  id: string[],
  options?: getFlowsLookupOptions
): Promise<FlowEntityListing>;

/**
 * getFlowsLookupAllPages calls the GET /api/v2/flows/lookup endpoint for every page and returns all entities. Look up flows by ID
 * 
 * Returns only flows matching the specified ID(s). Returns an empty listing if no flows match the given IDs.
 */
export declare function getFlowsLookupAllPages(
  client: GenesysPKCEClient,
  id: string[],
  options?: getFlowsLookupOptions
): Promise<Flow[]>;

/** Options for {@link getFlowsMilestone}. */
export interface getFlowsMilestoneOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getFlowsMilestone calls the GET /api/v2/flows/milestones/{milestoneId} endpoint. Get a flow milestone
 * 
 * Returns a specified flow milestone
 */
export declare function getFlowsMilestone(
  client: GenesysPKCEClient,
  milestoneId: string,
  options?: getFlowsMilestoneOptions
): Promise<FlowMilestone>;

/** Options for {@link getFlowsMilestones}. */
export interface getFlowsMilestonesOptions {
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
   * Sort by
   * Default: id
   */
  sortBy?: string;
  /**
   * Sort order
   * Default: asc
   */
  sortOrder?: string;
  /**
   * ID
   */
  id?: string[];
  /**
   * Name
   */
  name?: string;
  /**
   * Description
   */
  description?: string;
  /**
   * Name or description
   */
  nameOrDescription?: string;
  /**
   * division ID(s)
   */
  divisionId?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getFlowsMilestones calls the GET /api/v2/flows/milestones endpoint. Get a pageable list of flow milestones, filtered by query parameters
 * 
 * Multiple IDs can be specified, in which case all matching flow milestones will be returned, and no other parameters will be evaluated.
 */
export declare function getFlowsMilestones(
  client: GenesysPKCEClient,
  options?: getFlowsMilestonesOptions
): Promise<FlowMilestoneListing>;

/**
 * getFlowsMilestonesAllPages calls the GET /api/v2/flows/milestones endpoint for every page and returns all entities. Get a pageable list of flow milestones, filtered by query parameters
 * 
 * Multiple IDs can be specified, in which case all matching flow milestones will be returned, and no other parameters will be evaluated.
 */
export declare function getFlowsMilestonesAllPages(
  client: GenesysPKCEClient,
  options?: getFlowsMilestonesOptions
): Promise<FlowMilestone[]>;

/** Options for {@link getFlowsMilestonesDivisionviews}. */
export interface getFlowsMilestonesDivisionviewsOptions {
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
   * Sort by
   * Default: id
   */
  sortBy?: string;
  /**
   * Sort order
   * Default: asc
   */
  sortOrder?: string;
  /**
   * ID
   */
  id?: string[];
  /**
   * Name
   */
  name?: string;
  /**
   * division ID(s)
   */
  divisionId?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getFlowsMilestonesDivisionviews calls the GET /api/v2/flows/milestones/divisionviews endpoint. Get a pageable list of basic flow milestone information objects filterable by query parameters.
 * 
 * This returns flow milestones consisting of name and division. If one or more IDs are specified, the search will fetch flow milestones that match the given ID(s) and not use any additional supplied query parameters in the search.
 */
export declare function getFlowsMilestonesDivisionviews(
  client: GenesysPKCEClient,
  options?: getFlowsMilestonesDivisionviewsOptions
): Promise<FlowMilestoneDivisionViewEntityListing>;

/**
 * getFlowsMilestonesDivisionviewsAllPages calls the GET /api/v2/flows/milestones/divisionviews endpoint for every page and returns all entities. Get a pageable list of basic flow milestone information objects filterable by query parameters.
 * 
 * This returns flow milestones consisting of name and division. If one or more IDs are specified, the search will fetch flow milestones that match the given ID(s) and not use any additional supplied query parameters in the search.
 */
export declare function getFlowsMilestonesDivisionviewsAllPages(
  client: GenesysPKCEClient,
  options?: getFlowsMilestonesDivisionviewsOptions
): Promise<FlowMilestoneDivisionView[]>;

/** Options for {@link getFlowsOutcome}. */
export interface getFlowsOutcomeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getFlowsOutcome calls the GET /api/v2/flows/outcomes/{flowOutcomeId} endpoint. Get a flow outcome
 * 
 * Returns a specified flow outcome
 */
export declare function getFlowsOutcome(
  client: GenesysPKCEClient,
  flowOutcomeId: string,
  options?: getFlowsOutcomeOptions
): Promise<FlowOutcome>;

/** Options for {@link getFlowsOutcomes}. */
export interface getFlowsOutcomesOptions {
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
   * Sort by
   * Default: id
   */
  sortBy?: string;
  /**
   * Sort order
   * Default: asc
   */
  sortOrder?: string;
  /**
   * ID
   */
  id?: string[];
  /**
   * Name
   */
  name?: string;
  /**
   * Description
   */
  description?: string;
  /**
   * Name or description
   */
  nameOrDescription?: string;
  /**
   * division ID(s)
   */
  divisionId?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getFlowsOutcomes calls the GET /api/v2/flows/outcomes endpoint. Get a pageable list of flow outcomes, filtered by query parameters
 * 
 * Multiple IDs can be specified, in which case all matching flow outcomes will be returned, and no other parameters will be evaluated.
 */
export declare function getFlowsOutcomes(
  client: GenesysPKCEClient,
  options?: getFlowsOutcomesOptions
): Promise<FlowOutcomeListing>;

/**
 * getFlowsOutcomesAllPages calls the GET /api/v2/flows/outcomes endpoint for every page and returns all entities. Get a pageable list of flow outcomes, filtered by query parameters
 * 
 * Multiple IDs can be specified, in which case all matching flow outcomes will be returned, and no other parameters will be evaluated.
 */
export declare function getFlowsOutcomesAllPages(
  client: GenesysPKCEClient,
  options?: getFlowsOutcomesOptions
): Promise<FlowOutcome[]>;

/** Options for {@link getFlowsOutcomesDivisionviews}. */
export interface getFlowsOutcomesDivisionviewsOptions {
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
   * Sort by
   * Default: id
   */
  sortBy?: string;
  /**
   * Sort order
   * Default: asc
   */
  sortOrder?: string;
  /**
   * ID
   */
  id?: string[];
  /**
   * Name
   */
  name?: string;
  /**
   * division ID(s)
   */
  divisionId?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getFlowsOutcomesDivisionviews calls the GET /api/v2/flows/outcomes/divisionviews endpoint. Get a pageable list of basic flow outcome information objects filterable by query parameters.
 * 
 * This returns flow outcomes consisting of name and division. If one or more IDs are specified, the search will fetch flow outcomes that match the given ID(s) and not use any additional supplied query parameters in the search.
 */
export declare function getFlowsOutcomesDivisionviews(
  client: GenesysPKCEClient,
  options?: getFlowsOutcomesDivisionviewsOptions
): Promise<FlowOutcomeDivisionViewEntityListing>;

/**
 * getFlowsOutcomesDivisionviewsAllPages calls the GET /api/v2/flows/outcomes/divisionviews endpoint for every page and returns all entities. Get a pageable list of basic flow outcome information objects filterable by query parameters.
 * 
 * This returns flow outcomes consisting of name and division. If one or more IDs are specified, the search will fetch flow outcomes that match the given ID(s) and not use any additional supplied query parameters in the search.
 */
export declare function getFlowsOutcomesDivisionviewsAllPages(
  client: GenesysPKCEClient,
  options?: getFlowsOutcomesDivisionviewsOptions
): Promise<FlowOutcomeDivisionView[]>;

/** Options for {@link getFlowsValidateJob}. */
export interface getFlowsValidateJobOptions {
  /**
   * Which fields, if any, to expand.
   * Allowed values: messages
   */
  expand?: ("messages")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getFlowsValidateJob calls the GET /api/v2/flows/validate/jobs/{jobId} endpoint. Fetch Architect Validate Job Status
 */
export declare function getFlowsValidateJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getFlowsValidateJobOptions
): Promise<ArchitectValidateJobStateResponse>;

/** Options for {@link patchArchitectGrammar}. */
export interface patchArchitectGrammarOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchArchitectGrammar calls the PATCH /api/v2/architect/grammars/{grammarId} endpoint. Updates a grammar
 */
export declare function patchArchitectGrammar(
  client: GenesysPKCEClient,
  grammarId: string,
  body: Grammar,
  options?: patchArchitectGrammarOptions
): Promise<Grammar>;

/** Options for {@link patchArchitectGrammarLanguage}. */
export interface patchArchitectGrammarLanguageOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchArchitectGrammarLanguage calls the PATCH /api/v2/architect/grammars/{grammarId}/languages/{languageCode} endpoint. Updates a grammar language
 */
export declare function patchArchitectGrammarLanguage(
  client: GenesysPKCEClient,
  grammarId: string,
  languageCode: string,
  body: GrammarLanguageUpdate,
  options?: patchArchitectGrammarLanguageOptions
): Promise<GrammarLanguage>;

/** Options for {@link patchFlowsInstancesSettingsExecutiondata}. */
export interface patchFlowsInstancesSettingsExecutiondataOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchFlowsInstancesSettingsExecutiondata calls the PATCH /api/v2/flows/instances/settings/executiondata endpoint. Edit the execution history enabled setting.
 */
export declare function patchFlowsInstancesSettingsExecutiondata(
  client: GenesysPKCEClient,
  body: ExecutionDataSettingsRequest,
  options?: patchFlowsInstancesSettingsExecutiondataOptions
): Promise<ExecutionDataFlowSettingsResponse>;

/** Options for {@link postArchitectDependencytrackingBuild}. */
export interface postArchitectDependencytrackingBuildOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postArchitectDependencytrackingBuild calls the POST /api/v2/architect/dependencytracking/build endpoint. Rebuild Dependency Tracking data for an organization
 * 
 * Asynchronous.  Notification topic: v2.architect.dependencytracking.build
 */
export declare function postArchitectDependencytrackingBuild(
  client: GenesysPKCEClient,
  options?: postArchitectDependencytrackingBuildOptions
): Promise<void>;

/** Options for {@link postArchitectEmergencygroups}. */
export interface postArchitectEmergencygroupsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postArchitectEmergencygroups calls the POST /api/v2/architect/emergencygroups endpoint. Creates a new emergency group
 */
export declare function postArchitectEmergencygroups(
  client: GenesysPKCEClient,
  body: EmergencyGroup,
  options?: postArchitectEmergencygroupsOptions
): Promise<EmergencyGroup>;

/** Options for {@link postArchitectGrammarLanguageFilesDtmf}. */
export interface postArchitectGrammarLanguageFilesDtmfOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postArchitectGrammarLanguageFilesDtmf calls the POST /api/v2/architect/grammars/{grammarId}/languages/{languageCode}/files/dtmf endpoint. Creates a presigned URL for uploading a grammar DTMF mode file
 */
export declare function postArchitectGrammarLanguageFilesDtmf(
  client: GenesysPKCEClient,
  grammarId: string,
  languageCode: string,
  body: GrammarFileUploadRequest,
  options?: postArchitectGrammarLanguageFilesDtmfOptions
): Promise<UploadUrlResponse>;

/** Options for {@link postArchitectGrammarLanguageFilesVoice}. */
export interface postArchitectGrammarLanguageFilesVoiceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postArchitectGrammarLanguageFilesVoice calls the POST /api/v2/architect/grammars/{grammarId}/languages/{languageCode}/files/voice endpoint. Creates a presigned URL for uploading a grammar voice mode file
 */
export declare function postArchitectGrammarLanguageFilesVoice(
  client: GenesysPKCEClient,
  grammarId: string,
  languageCode: string,
  body: GrammarFileUploadRequest,
  options?: postArchitectGrammarLanguageFilesVoiceOptions
): Promise<UploadUrlResponse>;

/** Options for {@link postArchitectGrammarLanguages}. */
export interface postArchitectGrammarLanguagesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postArchitectGrammarLanguages calls the POST /api/v2/architect/grammars/{grammarId}/languages endpoint. Create a new language for a given grammar
 */
export declare function postArchitectGrammarLanguages(
  client: GenesysPKCEClient,
  grammarId: string,
  body: GrammarLanguage,
  options?: postArchitectGrammarLanguagesOptions
): Promise<GrammarLanguage>;

/** Options for {@link postArchitectGrammars}. */
export interface postArchitectGrammarsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postArchitectGrammars calls the POST /api/v2/architect/grammars endpoint. Create a new grammar
 */
export declare function postArchitectGrammars(
  client: GenesysPKCEClient,
  body: Grammar,
  options?: postArchitectGrammarsOptions
): Promise<Grammar>;

/** Options for {@link postArchitectIvrs}. */
export interface postArchitectIvrsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postArchitectIvrs calls the POST /api/v2/architect/ivrs endpoint. Create IVR config.
 */
export declare function postArchitectIvrs(
  client: GenesysPKCEClient,
  body: IVR,
  options?: postArchitectIvrsOptions
): Promise<IVR>;

/** Options for {@link postArchitectPromptHistory}. */
export interface postArchitectPromptHistoryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postArchitectPromptHistory calls the POST /api/v2/architect/prompts/{promptId}/history endpoint. Generate prompt history
 * 
 * Asynchronous.  Notification topic: v2.architect.prompts.{promptId}
 */
export declare function postArchitectPromptHistory(
  client: GenesysPKCEClient,
  promptId: string,
  options?: postArchitectPromptHistoryOptions
): Promise<Operation>;

/** Options for {@link postArchitectPromptResources}. */
export interface postArchitectPromptResourcesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postArchitectPromptResources calls the POST /api/v2/architect/prompts/{promptId}/resources endpoint. Create a new user prompt resource
 */
export declare function postArchitectPromptResources(
  client: GenesysPKCEClient,
  promptId: string,
  body: PromptAssetCreate,
  options?: postArchitectPromptResourcesOptions
): Promise<PromptAsset>;

/** Options for {@link postArchitectPrompts}. */
export interface postArchitectPromptsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postArchitectPrompts calls the POST /api/v2/architect/prompts endpoint. Create a new user prompt
 */
export declare function postArchitectPrompts(
  client: GenesysPKCEClient,
  body: Prompt,
  options?: postArchitectPromptsOptions
): Promise<Prompt>;

/** Options for {@link postArchitectSchedulegroups}. */
export interface postArchitectSchedulegroupsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postArchitectSchedulegroups calls the POST /api/v2/architect/schedulegroups endpoint. Creates a new schedule group
 */
export declare function postArchitectSchedulegroups(
  client: GenesysPKCEClient,
  body: ScheduleGroup,
  options?: postArchitectSchedulegroupsOptions
): Promise<ScheduleGroup>;

/** Options for {@link postArchitectSchedules}. */
export interface postArchitectSchedulesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postArchitectSchedules calls the POST /api/v2/architect/schedules endpoint. Create a new schedule.
 */
export declare function postArchitectSchedules(
  client: GenesysPKCEClient,
  body: Schedule,
  options?: postArchitectSchedulesOptions
): Promise<Schedule>;

/** Options for {@link postArchitectSystempromptHistory}. */
export interface postArchitectSystempromptHistoryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postArchitectSystempromptHistory calls the POST /api/v2/architect/systemprompts/{promptId}/history endpoint. Generate system prompt history
 * 
 * Asynchronous.  Notification topic: v2.architect.systemprompts.{systemPromptId}
 */
export declare function postArchitectSystempromptHistory(
  client: GenesysPKCEClient,
  promptId: string,
  options?: postArchitectSystempromptHistoryOptions
): Promise<Operation>;

/** Options for {@link postArchitectSystempromptResources}. */
export interface postArchitectSystempromptResourcesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postArchitectSystempromptResources calls the POST /api/v2/architect/systemprompts/{promptId}/resources endpoint. Create system prompt resource override.
 */
export declare function postArchitectSystempromptResources(
  client: GenesysPKCEClient,
  promptId: string,
  body: SystemPromptAsset,
  options?: postArchitectSystempromptResourcesOptions
): Promise<SystemPromptAsset>;

/** Options for {@link postFlowHistory}. */
export interface postFlowHistoryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postFlowHistory calls the POST /api/v2/flows/{flowId}/history endpoint. Generate flow history
 * 
 * Asynchronous.  Notification topic: v2.flows.{flowId}
 */
export declare function postFlowHistory(
  client: GenesysPKCEClient,
  flowId: string,
  options?: postFlowHistoryOptions
): Promise<Operation>;

/** Options for {@link postFlowInstancesSettingsLoglevels}. */
export interface postFlowInstancesSettingsLoglevelsOptions {
  /**
   * Expand instructions for the result
   * Allowed values: name, type, logLevelCharacteristics.characteristics
   */
  expand?: ("name" | "type" | "logLevelCharacteristics.characteristics")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postFlowInstancesSettingsLoglevels calls the POST /api/v2/flows/{flowId}/instances/settings/loglevels endpoint. Set the logLevel for a particular flow id
 * 
 * Assigns a new loglevel to a flow id
 */
export declare function postFlowInstancesSettingsLoglevels(
  client: GenesysPKCEClient,
  flowId: string,
  body: FlowLogLevelRequest,
  options?: postFlowInstancesSettingsLoglevelsOptions
): Promise<FlowSettingsResponse>;

/** Options for {@link postFlowVersions}. */
export interface postFlowVersionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postFlowVersions calls the POST /api/v2/flows/{flowId}/versions endpoint. Create flow version
 */
export declare function postFlowVersions(
  client: GenesysPKCEClient,
  flowId: string,
  body: Record<string, Record<string, unknown>>,
  options?: postFlowVersionsOptions
): Promise<FlowVersion>;

/** Options for {@link postFlows}. */
export interface postFlowsOptions {
  /**
   * Language
   */
  language?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postFlows calls the POST /api/v2/flows endpoint. Create flow
 */
export declare function postFlows(
  client: GenesysPKCEClient,
  body: Flow,
  options?: postFlowsOptions
): Promise<Flow>;

/** Options for {@link postFlowsActionsCheckin}. */
export interface postFlowsActionsCheckinOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postFlowsActionsCheckin calls the POST /api/v2/flows/actions/checkin endpoint. Check-in flow
 * 
 * Asynchronous.  Notification topic: v2.flows.{flowId}
 */
export declare function postFlowsActionsCheckin(
  client: GenesysPKCEClient,
  flow: string,
  options?: postFlowsActionsCheckinOptions
): Promise<Operation>;

/** Options for {@link postFlowsActionsCheckout}. */
export interface postFlowsActionsCheckoutOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postFlowsActionsCheckout calls the POST /api/v2/flows/actions/checkout endpoint. Check-out flow
 */
export declare function postFlowsActionsCheckout(
  client: GenesysPKCEClient,
  flow: string,
  options?: postFlowsActionsCheckoutOptions
): Promise<Flow>;

/** Options for {@link postFlowsActionsDeactivate}. */
export interface postFlowsActionsDeactivateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postFlowsActionsDeactivate calls the POST /api/v2/flows/actions/deactivate endpoint. Deactivate flow
 */
export declare function postFlowsActionsDeactivate(
  client: GenesysPKCEClient,
  flow: string,
  options?: postFlowsActionsDeactivateOptions
): Promise<Flow>;

/** Options for {@link postFlowsActionsPublish}. */
export interface postFlowsActionsPublishOptions {
  /**
   * version
   */
  version?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postFlowsActionsPublish calls the POST /api/v2/flows/actions/publish endpoint. Publish flow
 * 
 * Asynchronous.  Notification topic: v2.flows.{flowId}
 */
export declare function postFlowsActionsPublish(
  client: GenesysPKCEClient,
  flow: string,
  options?: postFlowsActionsPublishOptions
): Promise<Operation>;

/** Options for {@link postFlowsActionsRevert}. */
export interface postFlowsActionsRevertOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postFlowsActionsRevert calls the POST /api/v2/flows/actions/revert endpoint. Revert flow
 */
export declare function postFlowsActionsRevert(
  client: GenesysPKCEClient,
  flow: string,
  options?: postFlowsActionsRevertOptions
): Promise<Flow>;

/** Options for {@link postFlowsActionsUnlock}. */
export interface postFlowsActionsUnlockOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postFlowsActionsUnlock calls the POST /api/v2/flows/actions/unlock endpoint. Unlock flow
 * 
 * Allows for unlocking a flow in the case where there is no flow configuration available, and thus a check-in will not unlock the flow. The user must have Architect Admin permissions to perform this action.
 */
export declare function postFlowsActionsUnlock(
  client: GenesysPKCEClient,
  flow: string,
  options?: postFlowsActionsUnlockOptions
): Promise<Flow>;

/** Options for {@link postFlowsDatatableExportJobs}. */
export interface postFlowsDatatableExportJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postFlowsDatatableExportJobs calls the POST /api/v2/flows/datatables/{datatableId}/export/jobs endpoint. Begin an export process for exporting all rows from a datatable
 * 
 * Create an export job for exporting rows. The caller can then poll for status of the export using the token returned in the response
 */
export declare function postFlowsDatatableExportJobs(
  client: GenesysPKCEClient,
  datatableId: string,
  options?: postFlowsDatatableExportJobsOptions
): Promise<DataTableExportJob>;

/** Options for {@link postFlowsDatatableImportCsvJobs}. */
export interface postFlowsDatatableImportCsvJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postFlowsDatatableImportCsvJobs calls the POST /api/v2/flows/datatables/{datatableId}/import/csv/jobs endpoint. Begin an import process for importing rows from a CSV file into a datatable. CSV file is uploaded by performing a PUT request against the URL in the returned 'uploadURI' field. Headers for the PUT request must contain all headers contained in the returned 'uploadHeaders' field.
 * 
 * Create an import job for importing rows from a CSV file. The caller can then poll for status of the import using the token returned in the response
 */
export declare function postFlowsDatatableImportCsvJobs(
  client: GenesysPKCEClient,
  datatableId: string,
  body: DataTableImportJob,
  options?: postFlowsDatatableImportCsvJobsOptions
): Promise<DataTableImportJob>;

/** Options for {@link postFlowsDatatableImportJobs}. */
export interface postFlowsDatatableImportJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postFlowsDatatableImportJobs calls the POST /api/v2/flows/datatables/{datatableId}/import/jobs endpoint. Begin an import process for importing rows into a datatable. Apps should migrate to use POST /api/v2/flows/datatables/{datatableId}/import/csv/jobs instead
 * 
 * Create an import job for importing rows. The caller can then poll for status of the import using the token returned in the response
 * @deprecated
 */
export declare function postFlowsDatatableImportJobs(
  client: GenesysPKCEClient,
  datatableId: string,
  body: DataTableImportJob,
  options?: postFlowsDatatableImportJobsOptions
): Promise<DataTableImportJob>;

/** Options for {@link postFlowsDatatableRows}. */
export interface postFlowsDatatableRowsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postFlowsDatatableRows calls the POST /api/v2/flows/datatables/{datatableId}/rows endpoint. Create a new row entry for the datatable.
 * 
 * Will add the passed in row entry to the datatable with the given datatableId after verifying it against the schema.  When building the request body within API Explorer, Pro mode should be used. The DataTableRow should be a json-ized' stream of key -> value pairs
 * {
 * "Field1": "XYZZY",
 * "Field2": false,
 * "KEY": "27272"
 * }
 */
export declare function postFlowsDatatableRows(
  client: GenesysPKCEClient,
  datatableId: string,
  body: Record<string, Record<string, unknown>>,
  options?: postFlowsDatatableRowsOptions
): Promise<Record<string, Record<string, unknown>>>;

/** Options for {@link postFlowsDatatables}. */
export interface postFlowsDatatablesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postFlowsDatatables calls the POST /api/v2/flows/datatables endpoint. Create a new datatable with the specified json-schema definition
 * 
 * This will create a new datatable with fields that match the property definitions in the JSON schema.  The schema's title field will be overridden by the name field in the DataTable object.  See also http://json-schema.org/
 */
export declare function postFlowsDatatables(
  client: GenesysPKCEClient,
  body: DataTable,
  options?: postFlowsDatatablesOptions
): Promise<DataTable>;

/** Options for {@link postFlowsExecutions}. */
export interface postFlowsExecutionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postFlowsExecutions calls the POST /api/v2/flows/executions endpoint. Launch an instance of a flow definition, for flow types that support it such as the 'workflow' type.
 * 
 * The launch is asynchronous, it returns as soon as the flow starts. You can use the returned ID to query its status if you need.
 */
export declare function postFlowsExecutions(
  client: GenesysPKCEClient,
  body: FlowExecutionLaunchRequest,
  options?: postFlowsExecutionsOptions
): Promise<FlowExecutionLaunchResponse>;

/** Options for {@link postFlowsExportJobs}. */
export interface postFlowsExportJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postFlowsExportJobs calls the POST /api/v2/flows/export/jobs endpoint. Register Architect Export Job
 */
export declare function postFlowsExportJobs(
  client: GenesysPKCEClient,
  body: RegisterArchitectExportJob,
  options?: postFlowsExportJobsOptions
): Promise<RegisterArchitectExportJobResponse>;

/** Options for {@link postFlowsInstancesJobs}. */
export interface postFlowsInstancesJobsOptions {
  /**
   * Expand various query types.
   * Allowed values: bots, dataActions
   */
  expand?: "bots" | "dataActions";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postFlowsInstancesJobs calls the POST /api/v2/flows/instances/jobs endpoint. Start a process (job) that will prepare a list of execution data IDs for download.
 * 
 * Returns a JobResult object that contains an ID that can be used to check status and/or download links when the process (job) is complete.
 */
export declare function postFlowsInstancesJobs(
  client: GenesysPKCEClient,
  body: ExecutionDataRequest,
  options?: postFlowsInstancesJobsOptions
): Promise<GetFlowExecutionDataJobResult>;

/** Options for {@link postFlowsInstancesQuery}. */
export interface postFlowsInstancesQueryOptions {
  /**
   * indexes only
   */
  indexOnly?: boolean;
  /**
   * number of results to return
   * Default: 50
   */
  pageSize?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postFlowsInstancesQuery calls the POST /api/v2/flows/instances/query endpoint. Query the database of existing flow histories to look for particular flow criteria
 * 
 * Returns a list of matching flow histories up to 200 max.
 */
export declare function postFlowsInstancesQuery(
  client: GenesysPKCEClient,
  body: CriteriaQuery,
  options?: postFlowsInstancesQueryOptions
): Promise<FlowResultEntityListing>;

/** Options for {@link postFlowsJobs}. */
export interface postFlowsJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postFlowsJobs calls the POST /api/v2/flows/jobs endpoint. Register Architect Job. Returns a URL where a file, such as an Architect flow YAML file, can be PUT which will then initiate the job.
 */
export declare function postFlowsJobs(
  client: GenesysPKCEClient,
  body: RegisterArchitectJobRequest,
  options?: postFlowsJobsOptions
): Promise<RegisterArchitectJobResponse>;

/** Options for {@link postFlowsMilestones}. */
export interface postFlowsMilestonesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postFlowsMilestones calls the POST /api/v2/flows/milestones endpoint. Create a flow milestone
 */
export declare function postFlowsMilestones(
  client: GenesysPKCEClient,
  body: FlowMilestone,
  options?: postFlowsMilestonesOptions
): Promise<FlowMilestone>;

/** Options for {@link postFlowsOutcomes}. */
export interface postFlowsOutcomesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postFlowsOutcomes calls the POST /api/v2/flows/outcomes endpoint. Create a flow outcome
 * 
 * Asynchronous.  Notification topic: v2.flows.outcomes.{flowOutcomeId}
 */
export declare function postFlowsOutcomes(
  client: GenesysPKCEClient,
  body: FlowOutcome,
  options?: postFlowsOutcomesOptions
): Promise<FlowOutcome>;

/** Options for {@link postFlowsValidateJobs}. */
export interface postFlowsValidateJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postFlowsValidateJobs calls the POST /api/v2/flows/validate/jobs endpoint. Register Architect Validate Job
 */
export declare function postFlowsValidateJobs(
  client: GenesysPKCEClient,
  body: RegisterArchitectValidateJob,
  options?: postFlowsValidateJobsOptions
): Promise<RegisterArchitectValidateJobResponse>;

/** Options for {@link putArchitectEmergencygroup}. */
export interface putArchitectEmergencygroupOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putArchitectEmergencygroup calls the PUT /api/v2/architect/emergencygroups/{emergencyGroupId} endpoint. Updates a emergency group by ID
 */
export declare function putArchitectEmergencygroup(
  client: GenesysPKCEClient,
  emergencyGroupId: string,
  body: EmergencyGroup,
  options?: putArchitectEmergencygroupOptions
): Promise<EmergencyGroup>;

/** Options for {@link putArchitectIvr}. */
export interface putArchitectIvrOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putArchitectIvr calls the PUT /api/v2/architect/ivrs/{ivrId} endpoint. Update an IVR Config.
 */
export declare function putArchitectIvr(
  client: GenesysPKCEClient,
  ivrId: string,
  body: IVR,
  options?: putArchitectIvrOptions
): Promise<IVR>;

/** Options for {@link putArchitectIvrIdentityresolution}. */
export interface putArchitectIvrIdentityresolutionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putArchitectIvrIdentityresolution calls the PUT /api/v2/architect/ivrs/{ivrId}/identityresolution endpoint. Update an IVR IdentityResolutionConfig.
 */
export declare function putArchitectIvrIdentityresolution(
  client: GenesysPKCEClient,
  ivrId: string,
  body: IVRIdentityResolutionConfig,
  options?: putArchitectIvrIdentityresolutionOptions
): Promise<IVRIdentityResolutionConfig>;

/** Options for {@link putArchitectPrompt}. */
export interface putArchitectPromptOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putArchitectPrompt calls the PUT /api/v2/architect/prompts/{promptId} endpoint. Update specified user prompt
 */
export declare function putArchitectPrompt(
  client: GenesysPKCEClient,
  promptId: string,
  body: Prompt,
  options?: putArchitectPromptOptions
): Promise<Prompt>;

/** Options for {@link putArchitectPromptResource}. */
export interface putArchitectPromptResourceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putArchitectPromptResource calls the PUT /api/v2/architect/prompts/{promptId}/resources/{languageCode} endpoint. Update specified user prompt resource
 */
export declare function putArchitectPromptResource(
  client: GenesysPKCEClient,
  promptId: string,
  languageCode: string,
  body: PromptAsset,
  options?: putArchitectPromptResourceOptions
): Promise<PromptAsset>;

/** Options for {@link putArchitectSchedule}. */
export interface putArchitectScheduleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putArchitectSchedule calls the PUT /api/v2/architect/schedules/{scheduleId} endpoint. Update schedule by ID
 */
export declare function putArchitectSchedule(
  client: GenesysPKCEClient,
  scheduleId: string,
  body: Schedule,
  options?: putArchitectScheduleOptions
): Promise<Schedule>;

/** Options for {@link putArchitectSchedulegroup}. */
export interface putArchitectSchedulegroupOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putArchitectSchedulegroup calls the PUT /api/v2/architect/schedulegroups/{scheduleGroupId} endpoint. Updates a schedule group by ID
 */
export declare function putArchitectSchedulegroup(
  client: GenesysPKCEClient,
  scheduleGroupId: string,
  body: ScheduleGroup,
  options?: putArchitectSchedulegroupOptions
): Promise<ScheduleGroup>;

/** Options for {@link putArchitectSystempromptResource}. */
export interface putArchitectSystempromptResourceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putArchitectSystempromptResource calls the PUT /api/v2/architect/systemprompts/{promptId}/resources/{languageCode} endpoint. Updates a system prompt resource override.
 */
export declare function putArchitectSystempromptResource(
  client: GenesysPKCEClient,
  promptId: string,
  languageCode: string,
  body: SystemPromptAsset,
  options?: putArchitectSystempromptResourceOptions
): Promise<SystemPromptAsset>;

/** Options for {@link putFlow}. */
export interface putFlowOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putFlow calls the PUT /api/v2/flows/{flowId} endpoint. Update flow
 */
export declare function putFlow(
  client: GenesysPKCEClient,
  flowId: string,
  body: Flow,
  options?: putFlowOptions
): Promise<Flow>;

/** Options for {@link putFlowInstancesSettingsLoglevels}. */
export interface putFlowInstancesSettingsLoglevelsOptions {
  /**
   * Expand instructions for the result
   * Allowed values: name, type, logLevelCharacteristics.characteristics
   */
  expand?: ("name" | "type" | "logLevelCharacteristics.characteristics")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putFlowInstancesSettingsLoglevels calls the PUT /api/v2/flows/{flowId}/instances/settings/loglevels endpoint. Edit the logLevel for a particular flow id
 * 
 * Updates the loglevel for a flow id
 */
export declare function putFlowInstancesSettingsLoglevels(
  client: GenesysPKCEClient,
  flowId: string,
  body: FlowLogLevelRequest,
  options?: putFlowInstancesSettingsLoglevelsOptions
): Promise<FlowSettingsResponse>;

/** Options for {@link putFlowsDatatable}. */
export interface putFlowsDatatableOptions {
  /**
   * Expand instructions for the result
   * Allowed values: schema
   */
  expand?: "schema";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putFlowsDatatable calls the PUT /api/v2/flows/datatables/{datatableId} endpoint. Updates a specific datatable by id
 * 
 * Updates a schema for a datatable with the given datatableId -updates allow only new fields to be added in the schema, no changes or removals of existing fields.
 */
export declare function putFlowsDatatable(
  client: GenesysPKCEClient,
  datatableId: string,
  body: DataTable,
  options?: putFlowsDatatableOptions
): Promise<DataTable>;

/** Options for {@link putFlowsDatatableRow}. */
export interface putFlowsDatatableRowOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putFlowsDatatableRow calls the PUT /api/v2/flows/datatables/{datatableId}/rows/{rowId} endpoint. Update a row entry
 * 
 * Updates a row with the given rowId (the value of the key field) to the new values.  When building the request body within API Explorer, Pro mode should be used. The DataTableRow should be a json-ized' stream of key -> value pairs
 * {
 * "Field1": "XYZZY",
 * "Field2": false,
 * "KEY": "27272"
 * }
 */
export declare function putFlowsDatatableRow(
  client: GenesysPKCEClient,
  datatableId: string,
  rowId: string,
  body: Record<string, Record<string, unknown>>,
  options?: putFlowsDatatableRowOptions
): Promise<Record<string, Record<string, unknown>>>;

/** Options for {@link putFlowsInstancesSettingsLoglevelsDefault}. */
export interface putFlowsInstancesSettingsLoglevelsDefaultOptions {
  /**
   * Expand instructions for the result
   * Allowed values: logLevelCharacteristics.characteristics
   */
  expand?: ("logLevelCharacteristics.characteristics")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putFlowsInstancesSettingsLoglevelsDefault calls the PUT /api/v2/flows/instances/settings/loglevels/default endpoint. Edit the flow default log level.
 */
export declare function putFlowsInstancesSettingsLoglevelsDefault(
  client: GenesysPKCEClient,
  body: FlowLogLevelRequest,
  options?: putFlowsInstancesSettingsLoglevelsDefaultOptions
): Promise<FlowSettingsResponse>;

/** Options for {@link putFlowsMilestone}. */
export interface putFlowsMilestoneOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putFlowsMilestone calls the PUT /api/v2/flows/milestones/{milestoneId} endpoint. Updates a flow milestone
 */
export declare function putFlowsMilestone(
  client: GenesysPKCEClient,
  milestoneId: string,
  body: FlowMilestone,
  options?: putFlowsMilestoneOptions
): Promise<FlowMilestone>;

/** Options for {@link putFlowsOutcome}. */
export interface putFlowsOutcomeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putFlowsOutcome calls the PUT /api/v2/flows/outcomes/{flowOutcomeId} endpoint. Updates a flow outcome.  Asynchronous.  Notification topic: v2.flowoutcomes.{flowoutcomeId}
 */
export declare function putFlowsOutcome(
  client: GenesysPKCEClient,
  flowOutcomeId: string,
  body: FlowOutcome,
  options?: putFlowsOutcomeOptions
): Promise<Operation>;

