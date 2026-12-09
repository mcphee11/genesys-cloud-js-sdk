import type { GenesysPKCEClient } from './client.min.js';

export interface AdditionalLanguagesIntent {
  id?: string;
  utterances?: NluUtterance[];
}

export interface AdditionalLanguagesSynonyms {
  synonyms?: string[];
}

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface ArchitectExportJobStateResponse {
  command?: "Publish" | "Create" | "Update" | "Export" | "Validate";
  downloadUrl?: string;
  id?: string;
  messages?: ArchitectJobMessage[];
  selfUri?: string;
  status?: "Registered" | "Started" | "Success" | "Failure";
}

export interface ArchitectFlowReference {
  id?: string;
  name?: string;
  type?: string;
  version?: string;
}

export interface ArchitectJobMessage {
  dateTime?: string;
  details?: ArchitectJobMessageDetail[];
  text?: string;
  type?: "Error" | "Warning" | "Unknown";
}

export interface ArchitectJobMessageDetail {
  correlationId?: string;
  errorCode?: string;
  errorMessage?: string;
  method?: string;
  requestBody?: string;
  responseBody?: string;
  statusCode?: number;
  statusMessage?: string;
  type?: "NetworkDiagnostic" | "Unknown";
  url?: string;
}

export interface ArchitectJobStateResponse {
  command?: "Publish" | "Create" | "Update" | "Export" | "Validate";
  flow?: AddressableEntityRef;
  id?: string;
  messages?: ArchitectJobMessage[];
  selfUri?: string;
  status?: "Registered" | "Started" | "Success" | "Failure";
}

export interface ArchitectValidateJobStateResponse {
  command?: "Publish" | "Create" | "Update" | "Export" | "Validate";
  id?: string;
  messages?: ArchitectJobMessage[];
  selfUri?: string;
  status?: "Registered" | "Started" | "Success" | "Failure";
}

export interface AudioFormat {
  bitsPerSample?: number;
  channels?: number;
  encoding?: "ULAW" | "ALAW" | "PCM";
  sampleRate?: number;
}

export interface Biography {
  biography?: string;
  education?: Education[];
  hobbies?: string[];
  interests?: string[];
  spouse?: string;
}

export interface Capabilities {
  actions?: Record<string, CapabilitiesAction>;
  dataTypes?: Record<string, CapabilitiesDataType>;
  dependencyTypes?: Record<string, CapabilitiesDependencyType>;
  eTag?: string;
  expansions?: Record<string, Record<string, string[]>>;
  featureSupport?: CapabilitiesFeatureSupport;
  features?: Record<string, CapabilitiesAvailability>;
  flowTypes?: Record<string, CapabilitiesFlowType>;
  functions?: Record<string, CapabilitiesFunction>;
  languages?: Record<string, CapabilitiesLanguage>;
  organization?: CapabilitiesOrganization;
}

export interface CapabilitiesAction {
  categoryInfo?: CapabilitiesCategoryInfo;
  flowTypes?: Record<string, CapabilitiesAvailability>;
  flowTypesDeprecated?: Record<string, CapabilitiesAvailability>;
  limits?: CapabilitiesActionLimitInfo;
}

export interface CapabilitiesActionLimitInfo {
  fileAttachmentsPerResponseMax?: CapabilitiesLimitCondition;
  invocationsPerFlowMax?: CapabilitiesLimitCondition;
  loopCountMax?: CapabilitiesLimitCondition;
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
  grammars?: CapabilitiesGrammarsSupport;
  naturalLanguageUnderstanding?: CapabilitiesNluSupport;
  navigator?: CapabilitiesNavigatorSupport;
  speechToText?: CapabilitiesSTTConfiguration;
  textToSpeech?: CapabilitiesTTSConfiguration;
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
  limits?: CapabilitiesFlowTypeLimitInfo;
  maxSize?: number;
  supportsLanguages?: CapabilitiesFlowTypeLanguageSupport;
  unavailableReason?: CapabilitiesUnavailableReason;
  userCreatable?: CapabilitiesAvailability;
  userVariableLimits?: CapabilitiesFlowTypeUserVariableLimits;
}

export interface CapabilitiesFlowTypeLanguageSupport {
  isAvailable?: boolean;
  moreThanOneLanguage?: boolean;
  unavailableReason?: CapabilitiesUnavailableReason;
}

export interface CapabilitiesFlowTypeLimitInfo {
  maxActionsPerFlow?: CapabilitiesLimitCondition;
  maxRuntimeDurationInSeconds?: CapabilitiesLimitCondition;
}

export interface CapabilitiesFlowTypeUserVariableLimits {
  maxCount?: number;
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
  flowTypes?: Record<string, CapabilitiesLimitCondition>;
  isAvailable?: boolean;
  value?: CapabilitiesLimitValue;
}

export interface CapabilitiesLimitValue {
  integerValue?: number;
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
  intentClassification?: boolean;
  language?: string;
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
  displayName?: string;
  gender?: "Female" | "Male" | "Neutral" | "Unspecified";
  language?: string;
  name?: string;
  provider?: string;
  supportedModels?: string[];
  voiceType?: string;
}

export interface CapabilitiesUnavailableReason {
  customCondition?: string;
  enabled?: boolean;
  exceptionEncountered?: boolean;
  feature?: string;
  featuresAllOf?: string[];
  featuresOneOf?: string[];
  productsAllOf?: string[];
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
  intents?: ConfusionIntentDetails[];
}

export interface ConfusionInfo {
  intents?: ConfusionIntentInfo[];
}

export interface ConfusionIntentDetails {
  id?: string;
  name?: string;
  selfUri?: string;
  utteranceCount?: number;
  utterances?: ConfusionUtterance[];
}

export interface ConfusionIntentInfo {
  id?: string;
  name?: string;
  utteranceCount?: number;
}

export interface ConfusionUtterance {
  id?: string;
  similarity?: number;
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
  address?: string;
  countryCode?: string;
  display?: string;
  extension?: string;
  integration?: string;
  mediaType?: "PHONE" | "EMAIL" | "SMS";
  type?: "PRIMARY" | "WORK" | "WORK2" | "WORK3" | "WORK4" | "HOME" | "MOBILE" | "MAIN" | "OTHER";
}

export interface CriteriaCategoryInfo {
  categoryId?: string;
  displayOrder?: number;
}

export interface CriteriaGroup {
  and?: CriteriaItem[];
  criteria?: CriteriaItem;
  not?: CriteriaItem[];
  or?: CriteriaItem[];
}

export interface CriteriaItem {
  key?: string;
  operator?: "eq" | "gt" | "gte" | "lt" | "lte" | "not" | "begins" | "not_null";
  value?: string;
}

export interface CriteriaQuery {
  query: CriteriaGroup[];
}

export interface DataTable {
  description?: string;
  division?: WritableDivision;
  id?: string;
  name?: string;
  schema?: JsonSchemaDocument;
  selfUri?: string;
}

export interface DataTableExportJob {
  countRecordsProcessed?: number;
  dateCompleted?: string;
  dateCreated?: string;
  downloadURI?: string;
  errorInformation?: ErrorBody;
  id?: string;
  name?: string;
  owner?: AddressableEntityRef;
  selfUri?: string;
  status: "Processing" | "Failed" | "Succeeded";
}

export interface DataTableImportEntityListing {
  entities?: DataTableImportJob[];
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  total?: number;
}

export interface DataTableImportJob {
  countRecordsDeleted?: number;
  countRecordsFailed?: number;
  countRecordsUpdated?: number;
  dateCompleted?: string;
  dateCreated?: string;
  errorInformation?: ErrorBody;
  id?: string;
  importMode?: "ReplaceAll" | "Append";
  name?: string;
  owner?: AddressableEntityRef;
  selfUri?: string;
  status: "WaitingForUpload" | "Processing" | "Failed" | "Succeeded";
  uploadHeaders?: Record<string, string>;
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
  id?: string;
  name?: string;
  selfUri?: string;
  stateUnknown?: boolean;
  type?: string;
  updated?: boolean;
  version?: string;
}

export interface DependencyObject {
  consumedResources?: Dependency[];
  consumingResources?: Dependency[];
  deleted?: boolean;
  id?: string;
  name?: string;
  selfUri?: string;
  stateUnknown?: boolean;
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
  client?: DomainEntityRef;
  dateCompleted?: string;
  dateStarted?: string;
  failedObjects?: FailedObject[];
  id?: string;
  name?: string;
  selfUri?: string;
  status?: "BUILDINCOMPLETE" | "BUILDINITIALIZING" | "BUILDINPROGRESS" | "BUILDQUEUED" | "NOTBUILT" | "OPERATIONAL" | "OPERATIONALNEEDSREBUILD";
  user?: User;
}

export interface DependencyType {
  id?: string;
  name?: string;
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
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface DomainEntityRef {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface DomainRole {
  id?: string;
  name?: string;
}

export interface Education {
  dateEnd?: string;
  dateStart?: string;
  fieldOfStudy?: string;
  notes?: string;
  school?: string;
}

export interface EmergencyCallFlow {
  emergencyFlow?: DomainEntityRef;
  ivrs?: DomainEntityRef[];
}

export interface EmergencyGroup {
  createdBy?: string;
  createdByApp?: string;
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  division?: WritableDivision;
  emergencyCallFlows?: EmergencyCallFlow[];
  enabled?: boolean;
  id?: string;
  modifiedBy?: string;
  modifiedByApp?: string;
  name: string;
  selfUri?: string;
  state?: "active" | "inactive" | "deleted";
  version?: number;
}

export interface EmergencyGroupDivisionView {
  division?: WritableDivision;
  id?: string;
  name: string;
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

export interface ExecutionDataEntity {
  downloadUri?: string;
  failed?: boolean;
  id?: string;
  statusCode?: string;
}

export interface ExecutionDataFlowSettingsResponse {
  dateModified?: string;
  enabled?: boolean;
  id?: string;
  modifiedBy?: UserReference;
  modifiedByClient?: DomainEntityRef;
  name?: string;
  selfUri?: string;
}

export interface ExecutionDataRequest {
  ids: string[];
}

export interface ExecutionDataSettingsRequest {
  enabled: boolean;
}

export interface ExportDetails {
  exportType?: "Architect" | "Yaml" | "FlowInfoSpec";
  fileName?: string;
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
  compatibleFlowTypes?: string[];
  currentOperation?: Operation;
  debugVersion?: FlowVersion;
  deleted?: boolean;
  description?: string;
  division?: WritableDivision;
  id?: string;
  inputSchema?: Record<string, unknown>;
  lockedClient?: DomainEntityRef;
  lockedUser?: User;
  name: string;
  nluInfo?: NluInfo;
  outputSchema?: Record<string, unknown>;
  publishedBy?: User;
  publishedVersion?: FlowVersion;
  savedVersion?: FlowVersion;
  selfUri?: string;
  supportedLanguages?: SupportedLanguage[];
  system?: boolean;
  type?: string;
  virtualAgentEnabled?: boolean;
  worktypeId?: string;
}

export interface FlowCharacteristics {
  communications?: boolean;
  eventError?: boolean;
  eventOther?: boolean;
  eventWarning?: boolean;
  executionInputOutputs?: boolean;
  executionItems?: boolean;
  names?: boolean;
  variables?: boolean;
}

export interface FlowDivisionView {
  debugVersion?: FlowVersion;
  description?: string;
  division?: WritableDivision;
  id?: string;
  inputSchema?: JsonSchemaDocument;
  name: string;
  outputSchema?: JsonSchemaDocument;
  publishedVersion?: FlowVersion;
  selfUri?: string;
  supportedLanguages?: SupportedLanguage[];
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

export interface FlowExecutionDataQueryResult {
  conversationId?: string;
  endDateTime?: string;
  flowErrorReason?: string;
  flowId?: string;
  flowName?: string;
  flowType?: string;
  flowVersion?: string;
  flowWarningReason?: string;
  id?: string;
  name?: string;
  selfUri?: string;
  startDateTime?: string;
  workitemId?: string;
}

export interface FlowExecutionLaunchRequest {
  flowId: string;
  flowVersion?: string;
  inputData?: Record<string, Record<string, unknown>>;
  name?: string;
}

export interface FlowExecutionLaunchResponse {
  flowVersion?: DomainEntityRef;
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface FlowHealth {
  flowVersionInfo?: FlowHealthVersionInfo;
  intents?: FlowHealthIntentInfo[];
  languageInfo?: Record<string, LocaleInfo>;
  selfUri?: string;
}

export interface FlowHealthErrorInfo {
  code?: string;
  message?: string;
  messageParams?: Record<string, Record<string, unknown>>;
  messageWithParams?: string;
}

export interface FlowHealthIntent {
  flowVersionInfo?: FlowHealthIntentVersionInfo;
  health?: HealthInfo;
  id?: string;
  language?: string;
  name?: string;
  selfUri?: string;
}

export interface FlowHealthIntentInfo {
  id?: string;
  languageHealth?: Record<string, LocaleHealth>;
  name?: string;
  selfUri?: string;
}

export interface FlowHealthIntentUtterance {
  confusionInfo?: ConfusionInfo;
  id?: string;
  issueCount?: number;
  outlierInfo?: OutlierInfo;
  staticValidationResults?: string[];
  text?: string;
}

export interface FlowHealthIntentVersionInfo {
  flowVersion?: AddressableEntityRef;
  nluDomain?: AddressableEntityRef;
  nluVersion?: AddressableEntityRef;
}

export interface FlowHealthUtterance {
  confusionInfo?: ConfusionDetails;
  id?: string;
  issueCount?: number;
  language?: string;
  outlierInfo?: OutlierInfo;
  selfUri?: string;
  staticValidationResults?: string[];
  text?: string;
}

export interface FlowHealthVersionInfo {
  flowVersion?: AddressableEntityRef;
  nluDomain?: AddressableEntityRef;
}

export interface FlowLogLevel {
  characteristics?: FlowCharacteristics;
  level?: "Unknown" | "Disabled" | "Base" | "Notes" | "VerboseNotes" | "All";
}

export interface FlowLogLevelCharacteristicsDefinition {
  dependsOn?: FlowCharacteristics;
  id?: string;
  minimumLevel?: "Unknown" | "Disabled" | "Base" | "Notes" | "VerboseNotes" | "All";
}

export interface FlowLogLevelCharacteristicsDefinitions {
  characteristics?: FlowLogLevelCharacteristicsDefinition[];
  logLevels?: FlowLogLevel[];
}

export interface FlowLogLevelRequest {
  logLevelCharacteristics: FlowLogLevel;
}

export interface FlowMilestone {
  description?: string;
  division?: WritableDivision;
  id?: string;
  name: string;
  selfUri?: string;
}

export interface FlowMilestoneDivisionView {
  division?: WritableDivision;
  id?: string;
  name: string;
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
  division?: WritableDivision;
  id?: string;
  name: string;
  selfUri?: string;
}

export interface FlowOutcomeDivisionView {
  division?: WritableDivision;
  id?: string;
  name: string;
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

export interface FlowRuntimeExecution {
  completionReason?: string;
  conversation?: DomainEntityRef;
  dateCompleted?: string;
  dateLaunched: string;
  flowErrorInfo?: ErrorBody;
  flowVersion: FlowVersion;
  id?: string;
  name?: string;
  outputData?: Record<string, Record<string, unknown>>;
  selfUri?: string;
  status: "UNKNOWN" | "RUNNING" | "ERROR" | "TERMINATED" | "COMPLETED" | "FAILED";
}

export interface FlowSettingsResponse {
  dateModified?: string;
  id?: string;
  logLevelCharacteristics?: FlowLogLevel;
  modifiedBy?: UserReference;
  modifiedByClient?: DomainEntityRef;
  name?: string;
  selfUri?: string;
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
  compatibleFlowTypes?: string[];
  configurationUri?: string;
  configurationVersion?: string;
  createdBy?: User;
  createdByClient?: DomainEntityRef;
  dateCheckedIn?: number;
  dateCreated?: number;
  datePublished?: string;
  datePublishedEnd?: string;
  dateSaved?: number;
  debug?: boolean;
  generationId?: string;
  id?: string;
  inputSchema?: JsonSchemaDocument;
  name?: string;
  nluInfo?: NluInfo;
  outputSchema?: JsonSchemaDocument;
  publishResultUri?: string;
  secure?: boolean;
  selfUri?: string;
  supportedLanguages?: SupportedLanguage[];
  type?: "PUBLISH" | "CHECKIN" | "SAVE";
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

export interface FlowsQueryCriteriaResponse {
  actionTypes?: string[];
  criteria?: QueryCriteria[];
  errorCodes?: string[];
  flowTypes?: string[];
  warningCodes?: string[];
}

export interface Geolocation {
  city?: string;
  country?: string;
  id?: string;
  latitude?: number;
  locations?: LocationDefinition[];
  longitude?: number;
  name?: string;
  primary?: boolean;
  region?: string;
  selfUri?: string;
  type?: string;
}

export interface GetFlowExecutionDataJobResult {
  entities?: ExecutionDataEntity[];
  id?: string;
  jobState?: "Registered" | "Running" | "Success" | "Failed";
  name?: string;
  selfUri?: string;
}

export interface Grammar {
  description?: string;
  id?: string;
  languages?: GrammarLanguage[];
  name?: string;
  selfUri?: string;
}

export interface GrammarFileUploadRequest {
  fileType?: "gram" | "grxml";
}

export interface GrammarLanguage {
  dtmfFileMetadata?: GrammarLanguageFileMetadata;
  dtmfFileUrl?: string;
  grammarId?: string;
  id?: string;
  language?: string;
  selfUri?: string;
  voiceFileMetadata?: GrammarLanguageFileMetadata;
  voiceFileUrl?: string;
}

export interface GrammarLanguageFileMetadata {
  dateUploaded?: string;
  fileName?: string;
  fileSizeBytes?: number;
  fileType?: "Gram" | "Grxml";
}

export interface GrammarLanguageUpdate {
  dtmfFileMetadata?: GrammarLanguageFileMetadata;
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
  callsEnabled?: boolean;
  dateModified?: string;
  description?: string;
  email?: string;
  id?: string;
  images?: Image[];
  includeOwners?: boolean;
  memberCount?: number;
  name: string;
  owners?: User[];
  rolesEnabled?: boolean;
  rulesVisible: boolean;
  selfUri?: string;
  state?: "active" | "inactive" | "deleted";
  type: "official" | "social";
  version?: number;
  visibility: "public" | "owners" | "members";
}

export interface GroupContact {
  address: string;
  display?: string;
  extension?: string;
  mediaType: "PHONE";
  type: "GROUPRING" | "GROUPPHONE";
}

export interface HealthInfo {
  errorInfo?: FlowHealthErrorInfo;
  issueCount?: number;
  overallScore?: number;
  staticValidationResults?: string[];
  status?: "InProgress" | "Completed" | "Error";
  utterances?: FlowHealthIntentUtterance[];
}

export interface HistoryEntry {
  action?: "CHECKIN" | "CHECKOUT" | "CREATE" | "DEACTIVATE" | "DEBUG" | "DELETE" | "PUBLISH" | "REVERT" | "SAVE" | "TRANSCODE" | "UPDATE" | "UPLOAD";
  agenticVirtualAgentEnabled?: boolean;
  client?: DomainEntityRef;
  resource?: string;
  secure?: boolean;
  timestamp?: string;
  user?: User;
  version?: string;
  virtualAgentEnabled?: boolean;
}

export interface HistoryListing {
  actionName?: "CREATE" | "CHECKIN" | "CHECKOUT" | "DEBUG" | "DELETE" | "HISTORY" | "PUBLISH" | "REVERT" | "SAVE" | "STATE_CHANGE" | "UPDATE" | "VALIDATE";
  actionStatus?: "LOCKED" | "UNLOCKED" | "STARTED" | "PENDING_GENERATION" | "PENDING_BACKEND_NOTIFICATION" | "SUCCESS" | "FAILURE";
  client?: DomainEntityRef;
  complete?: boolean;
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
  started?: string;
  system?: boolean;
  total?: number;
  user?: User;
}

export interface IVR {
  closedHoursFlow?: DomainEntityRef;
  createdBy?: string;
  createdByApp?: string;
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  division?: WritableDivision;
  dnis?: string[];
  holidayHoursFlow?: DomainEntityRef;
  id?: string;
  modifiedBy?: string;
  modifiedByApp?: string;
  name: string;
  openHoursFlow?: DomainEntityRef;
  scheduleGroup?: DomainEntityRef;
  selfUri?: string;
  state?: "active" | "inactive" | "deleted";
  version?: number;
}

export interface IVRDivisionView {
  division?: WritableDivision;
  id?: string;
  name: string;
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
  totalNumberOfEntities?: number;
}

export interface IVRIdentityResolutionConfig {
  division?: WritableStarrableDivision;
  resolveIdentities: boolean;
  selfUri?: string;
}

export interface Image {
  imageUri?: string;
  resolution?: string;
}

export interface Intent {
  description?: string;
  name?: string;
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

export interface IntentReference {
  id?: string;
  name: string;
}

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
  namespace?: string;
  value?: number;
}

export interface LocaleFlowVersionInfo {
  nluVersion?: AddressableEntityRef;
}

export interface LocaleHealth {
  issueCount?: number;
  overallScore?: number;
  staticValidationResults?: string[];
}

export interface LocaleInfo {
  errorInfo?: FlowHealthErrorInfo;
  flowVersionInfo?: LocaleFlowVersionInfo;
  status?: "InProgress" | "Completed" | "Error";
}

export interface Location {
  coordinates?: Record<string, number>;
  floorplanId?: string;
  id?: string;
  locationDefinition?: LocationDefinition;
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
  dateFinished?: string;
  dateStarted?: string;
  service?: string;
  status?: "Pending" | "InProgress" | "Retry" | "Complete" | "Failed";
}

export interface LocationDefinition {
  address?: LocationAddress;
  addressStored?: boolean;
  addressVerificationDetails?: LocationAddressVerificationDetails;
  addressVerified?: boolean;
  contactUser?: AddressableEntityRef;
  emergencyNumber?: LocationEmergencyNumber;
  floorplanImage?: LocationImage[];
  id?: string;
  images?: string;
  name?: string;
  notes?: string;
  path?: string[];
  profileImage?: LocationImage[];
  selfUri?: string;
  state?: "active" | "deleted";
  version?: number;
}

export interface LocationEmergencyNumber {
  e164?: string;
  number?: string;
  type?: "default" | "elin";
}

export interface LocationImage {
  imageUri?: string;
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

export interface NluDomainVersionReference {
  domain?: NluDomain;
  id?: string;
  intents?: IntentReference[];
  selfUri?: string;
}

export interface NluInfo {
  domain?: AddressableEntityRef;
  engineVersion?: string;
  intents?: Intent[];
  nluData?: NluDomainVersion;
  version?: NluDomainVersion;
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

export interface OAuthLastTokenIssued {
  dateIssued?: string;
}

export interface Operation {
  actionName?: "CREATE" | "CHECKIN" | "CHECKOUT" | "DEBUG" | "DELETE" | "HISTORY" | "PUBLISH" | "REVERT" | "SAVE" | "STATE_CHANGE" | "UPDATE" | "VALIDATE";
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
  endDate?: string;
  id?: string;
  indefinite?: boolean;
  name?: string;
  selfUri?: string;
  startDate?: string;
  user?: User;
}

export interface OutlierInfo {
  outlier?: boolean;
  score?: number;
}

export interface PresenceDefinition {
  id?: string;
  selfUri?: string;
  systemPresence?: string;
}

export interface Prompt {
  currentOperation?: Operation;
  description?: string;
  division?: WritableStarrableDivision;
  id?: string;
  name: string;
  resources?: PromptAsset[];
  selfUri?: string;
}

export interface PromptAsset {
  audioFormat?: AudioFormat;
  durationSeconds?: number;
  id?: string;
  language?: string;
  languageDefault?: boolean;
  mediaUri?: string;
  name?: string;
  promptId?: string;
  selfUri?: string;
  tags?: Record<string, string[]>;
  text?: string;
  ttsString?: string;
  uploadStatus?: "created" | "uploaded" | "transcoded" | "transcodeFailed";
  uploadUri?: string;
}

export interface PromptAssetCreate {
  audioFormat?: AudioFormat;
  durationSeconds?: number;
  id?: string;
  language: string;
  languageDefault?: boolean;
  mediaUri?: string;
  name?: string;
  promptId?: string;
  selfUri?: string;
  tags?: Record<string, string[]>;
  text?: string;
  ttsString?: string;
  uploadStatus?: "created" | "uploaded" | "transcoded" | "transcodeFailed";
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

export interface QueryCriteria {
  categoryInfo?: CriteriaCategoryInfo;
  criteriaGroups?: string[];
  criteriaKey?: string;
  dataType?: "string" | "guid" | "dateTime";
  description?: string;
  operators?: string[];
}

export interface RegisterArchitectExportJob {
  flows: ExportDetails[];
}

export interface RegisterArchitectExportJobResponse {
  id?: string;
  selfUri?: string;
  status?: "Registered" | "Started" | "Success" | "Failure";
  totalFlows?: number;
}

export interface RegisterArchitectJobRequest {
  createStubs?: boolean;
}

export interface RegisterArchitectJobResponse {
  headers?: Record<string, string>;
  id?: string;
  presignedUrl?: string;
  selfUri?: string;
}

export interface RegisterArchitectValidateJob {
  flows: ValidateDetails[];
}

export interface RegisterArchitectValidateJobResponse {
  id?: string;
  selfUri?: string;
  status?: "Registered" | "Started" | "Success" | "Failure";
  totalFlows?: number;
}

export interface ResourceConditionNode {
  conjunction?: "AND" | "OR";
  operands?: ResourceConditionValue[];
  operator?: "EQ" | "IN" | "GE" | "GT" | "LE" | "LT";
  terms?: ResourceConditionNode[];
  variableName?: string;
}

export interface ResourceConditionValue {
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
  startTime?: string;
  status?: "OFF_QUEUE" | "IDLE" | "INTERACTING" | "NOT_RESPONDING" | "COMMUNICATING";
  userId?: string;
}

export interface Schedule {
  createdBy?: string;
  createdByApp?: string;
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  division?: WritableDivision;
  end: string;
  id?: string;
  modifiedBy?: string;
  modifiedByApp?: string;
  name: string;
  rrule?: string;
  selfUri?: string;
  start: string;
  state?: "active" | "inactive" | "deleted";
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
  totalNumberOfEntities?: number;
}

export interface ScheduleGroup {
  closedSchedules?: DomainEntityRef[];
  createdBy?: string;
  createdByApp?: string;
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  division?: WritableDivision;
  holidaySchedules?: DomainEntityRef[];
  id?: string;
  modifiedBy?: string;
  modifiedByApp?: string;
  name: string;
  openSchedules?: DomainEntityRef[];
  selfUri?: string;
  state?: "active" | "inactive" | "deleted";
  timeZone?: string;
  version?: number;
}

export interface ScheduleGroupDivisionView {
  division?: WritableDivision;
  id?: string;
  name: string;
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
  totalNumberOfEntities?: number;
}

export interface SchedulesDivisionView {
  division?: WritableDivision;
  id?: string;
  name: string;
  selfUri?: string;
}

export interface SupportedLanguage {
  isDefault?: boolean;
  language?: string;
}

export interface SystemPrompt {
  description?: string;
  id?: string;
  name?: string;
  resources?: SystemPromptAsset[];
  selfUri?: string;
}

export interface SystemPromptAsset {
  audioFormat?: AudioFormat;
  durationSeconds?: number;
  hasDefault?: boolean;
  id?: string;
  language: string;
  languageDefault?: boolean;
  mediaUri?: string;
  name?: string;
  promptId?: string;
  selfUri?: string;
  tags?: Record<string, string[]>;
  text?: string;
  ttsString?: string;
  uploadStatus?: "created" | "uploaded" | "transcoded" | "transcodeFailed";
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
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  division?: WritableDivision;
  id?: string;
  memberCount?: number;
  name: string;
  selfUri?: string;
}

export interface UploadUrlResponse {
  headers?: Record<string, string>;
  uploadKey?: string;
  url?: string;
}

export interface User {
  acdAutoAnswer?: boolean;
  addresses?: Contact[];
  authorization?: UserAuthorization;
  biography?: Biography;
  certifications?: string[];
  chat?: Chat;
  conversationSummary?: UserConversationSummary;
  dateLastLogin?: string;
  dateWelcomeSent?: string;
  department?: string;
  division?: Division;
  email?: string;
  employerInfo?: EmployerInfo;
  geolocation?: Geolocation;
  groups?: Group[];
  id?: string;
  images?: Image[];
  integrationPresence?: UserPresence;
  languagePreference?: string;
  languages?: UserRoutingLanguage[];
  lastTokenIssued?: OAuthLastTokenIssued;
  locations?: Location[];
  manager?: User;
  name?: string;
  outOfOffice?: OutOfOffice;
  preferredName?: string;
  presence?: UserPresence;
  primaryContactInfo?: Contact[];
  profileSkills?: string[];
  routingStatus?: RoutingStatus;
  selfUri?: string;
  skills?: UserRoutingSkill[];
  state?: "active" | "inactive" | "deleted";
  station?: UserStations;
  team?: Team;
  title?: string;
  username?: string;
  version: number;
  workPlanBidRanks?: WorkPlanBidRanks;
}

export interface UserAuthorization {
  permissionPolicies?: ResourcePermissionPolicy[];
  permissions?: string[];
  roles?: DomainRole[];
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
  futurePresenceDefinition?: PresenceDefinition;
  id?: string;
  message?: string;
  modifiedDate?: string;
  name?: string;
  presenceDefinition?: PresenceDefinition;
  primary?: boolean;
  selfUri?: string;
  source?: string;
  sourceId?: string;
}

export interface UserReference {
  id?: string;
  selfUri?: string;
}

export interface UserRoutingLanguage {
  id?: string;
  languageUri?: string;
  name?: string;
  proficiency?: number;
  selfUri?: string;
  state?: "active" | "inactive" | "deleted";
}

export interface UserRoutingSkill {
  id?: string;
  name?: string;
  proficiency?: number;
  selfUri?: string;
  skillUri?: string;
  state?: "active" | "inactive" | "deleted";
}

export interface UserStation {
  associatedDate?: string;
  associatedUser?: User;
  defaultUser?: User;
  id?: string;
  name?: string;
  providerInfo?: Record<string, string>;
  type?: string;
  webRtcCallAppearances?: number;
}

export interface UserStations {
  associatedStation?: UserStation;
  defaultStation?: UserStation;
  effectiveStation?: UserStation;
  lastAssociatedStation?: UserStation;
}

export interface ValidateDetails {
  flow: ArchitectFlowReference;
}

export interface WorkPlanBidRanks {
  biddingTieBreaker?: string;
  id?: string;
  selfUri?: string;
  workPlanBiddingPerformance?: number;
}

export interface WritableDivision {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface WritableStarrableDivision {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface deleteArchitectEmergencygroupOptions {
  signal?: AbortSignal;
}
export declare function deleteArchitectEmergencygroup(
  client: GenesysPKCEClient,
  emergencyGroupId: string,
  options?: deleteArchitectEmergencygroupOptions
): Promise<void>;

export interface deleteArchitectGrammarOptions {
  signal?: AbortSignal;
}
export declare function deleteArchitectGrammar(
  client: GenesysPKCEClient,
  grammarId: string,
  options?: deleteArchitectGrammarOptions
): Promise<Empty>;

export interface deleteArchitectGrammarLanguageOptions {
  signal?: AbortSignal;
}
export declare function deleteArchitectGrammarLanguage(
  client: GenesysPKCEClient,
  grammarId: string,
  languageCode: string,
  options?: deleteArchitectGrammarLanguageOptions
): Promise<void>;

export interface deleteArchitectGrammarLanguageFilesDtmfOptions {
  signal?: AbortSignal;
}
export declare function deleteArchitectGrammarLanguageFilesDtmf(
  client: GenesysPKCEClient,
  grammarId: string,
  languageCode: string,
  options?: deleteArchitectGrammarLanguageFilesDtmfOptions
): Promise<void>;

export interface deleteArchitectGrammarLanguageFilesVoiceOptions {
  signal?: AbortSignal;
}
export declare function deleteArchitectGrammarLanguageFilesVoice(
  client: GenesysPKCEClient,
  grammarId: string,
  languageCode: string,
  options?: deleteArchitectGrammarLanguageFilesVoiceOptions
): Promise<void>;

export interface deleteArchitectIvrOptions {
  signal?: AbortSignal;
}
export declare function deleteArchitectIvr(
  client: GenesysPKCEClient,
  ivrId: string,
  options?: deleteArchitectIvrOptions
): Promise<void>;

export interface deleteArchitectPromptOptions {
  allResources?: boolean;
  signal?: AbortSignal;
}
export declare function deleteArchitectPrompt(
  client: GenesysPKCEClient,
  promptId: string,
  options?: deleteArchitectPromptOptions
): Promise<void>;

export interface deleteArchitectPromptResourceOptions {
  signal?: AbortSignal;
}
export declare function deleteArchitectPromptResource(
  client: GenesysPKCEClient,
  promptId: string,
  languageCode: string,
  options?: deleteArchitectPromptResourceOptions
): Promise<void>;

export interface deleteArchitectPromptResourceAudioOptions {
  signal?: AbortSignal;
}
export declare function deleteArchitectPromptResourceAudio(
  client: GenesysPKCEClient,
  promptId: string,
  languageCode: string,
  options?: deleteArchitectPromptResourceAudioOptions
): Promise<void>;

export interface deleteArchitectPromptsOptions {
  signal?: AbortSignal;
}
export declare function deleteArchitectPrompts(
  client: GenesysPKCEClient,
  id: string[],
  options?: deleteArchitectPromptsOptions
): Promise<Operation>;

export interface deleteArchitectScheduleOptions {
  signal?: AbortSignal;
}
export declare function deleteArchitectSchedule(
  client: GenesysPKCEClient,
  scheduleId: string,
  options?: deleteArchitectScheduleOptions
): Promise<void>;

export interface deleteArchitectSchedulegroupOptions {
  signal?: AbortSignal;
}
export declare function deleteArchitectSchedulegroup(
  client: GenesysPKCEClient,
  scheduleGroupId: string,
  options?: deleteArchitectSchedulegroupOptions
): Promise<void>;

export interface deleteArchitectSystempromptResourceOptions {
  signal?: AbortSignal;
}
export declare function deleteArchitectSystempromptResource(
  client: GenesysPKCEClient,
  promptId: string,
  languageCode: string,
  options?: deleteArchitectSystempromptResourceOptions
): Promise<void>;

export interface deleteFlowOptions {
  signal?: AbortSignal;
}
export declare function deleteFlow(
  client: GenesysPKCEClient,
  flowId: string,
  options?: deleteFlowOptions
): Promise<void>;

export interface deleteFlowInstancesSettingsLoglevelsOptions {
  signal?: AbortSignal;
}
export declare function deleteFlowInstancesSettingsLoglevels(
  client: GenesysPKCEClient,
  flowId: string,
  options?: deleteFlowInstancesSettingsLoglevelsOptions
): Promise<void>;

export interface deleteFlowsOptions {
  signal?: AbortSignal;
}
export declare function deleteFlows(
  client: GenesysPKCEClient,
  id: string[],
  options?: deleteFlowsOptions
): Promise<Operation>;

export interface deleteFlowsDatatableOptions {
  force?: boolean;
  signal?: AbortSignal;
}
export declare function deleteFlowsDatatable(
  client: GenesysPKCEClient,
  datatableId: string,
  options?: deleteFlowsDatatableOptions
): Promise<void>;

export interface deleteFlowsDatatableRowOptions {
  signal?: AbortSignal;
}
export declare function deleteFlowsDatatableRow(
  client: GenesysPKCEClient,
  datatableId: string,
  rowId: string,
  options?: deleteFlowsDatatableRowOptions
): Promise<void>;

export interface deleteFlowsInstancesSettingsLoglevelsDefaultOptions {
  signal?: AbortSignal;
}
export declare function deleteFlowsInstancesSettingsLoglevelsDefault(
  client: GenesysPKCEClient,
  options?: deleteFlowsInstancesSettingsLoglevelsDefaultOptions
): Promise<void>;

export interface deleteFlowsMilestoneOptions {
  signal?: AbortSignal;
}
export declare function deleteFlowsMilestone(
  client: GenesysPKCEClient,
  milestoneId: string,
  options?: deleteFlowsMilestoneOptions
): Promise<Empty>;

export interface getArchitectCapabilitiesOptions {
  expand?: string[];
  language?: string[];
  signal?: AbortSignal;
}
export declare function getArchitectCapabilities(
  client: GenesysPKCEClient,
  options?: getArchitectCapabilitiesOptions
): Promise<Capabilities>;

export interface getArchitectDependencytrackingOptions {
  pageNumber?: number;
  pageSize?: number;
  objectType?: string[];
  consumedResources?: boolean;
  consumingResources?: boolean;
  consumedResourceType?: string[];
  consumingResourceType?: string[];
  signal?: AbortSignal;
}
export declare function getArchitectDependencytracking(
  client: GenesysPKCEClient,
  name: string,
  options?: getArchitectDependencytrackingOptions
): Promise<DependencyObjectEntityListing>;

export declare function getArchitectDependencytrackingAllPages(
  client: GenesysPKCEClient,
  name: string,
  options?: getArchitectDependencytrackingOptions
): Promise<DependencyObject[]>;

export interface getArchitectDependencytrackingBuildOptions {
  signal?: AbortSignal;
}
export declare function getArchitectDependencytrackingBuild(
  client: GenesysPKCEClient,
  options?: getArchitectDependencytrackingBuildOptions
): Promise<DependencyStatus>;

export interface getArchitectDependencytrackingConsumedresourcesOptions {
  resourceType?: string[];
  pageNumber?: number;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getArchitectDependencytrackingConsumedresources(
  client: GenesysPKCEClient,
  id: string,
  version: string,
  objectType: string,
  options?: getArchitectDependencytrackingConsumedresourcesOptions
): Promise<ConsumedResourcesEntityListing>;

export declare function getArchitectDependencytrackingConsumedresourcesAllPages(
  client: GenesysPKCEClient,
  id: string,
  version: string,
  objectType: string,
  options?: getArchitectDependencytrackingConsumedresourcesOptions
): Promise<Dependency[]>;

export interface getArchitectDependencytrackingConsumingresourcesOptions {
  resourceType?: string[];
  version?: string;
  pageNumber?: number;
  pageSize?: number;
  flowFilter?: string;
  signal?: AbortSignal;
}
export declare function getArchitectDependencytrackingConsumingresources(
  client: GenesysPKCEClient,
  id: string,
  objectType: string,
  options?: getArchitectDependencytrackingConsumingresourcesOptions
): Promise<ConsumingResourcesEntityListing>;

export declare function getArchitectDependencytrackingConsumingresourcesAllPages(
  client: GenesysPKCEClient,
  id: string,
  objectType: string,
  options?: getArchitectDependencytrackingConsumingresourcesOptions
): Promise<Dependency[]>;

export interface getArchitectDependencytrackingDeletedresourceconsumersOptions {
  name?: string;
  objectType?: string[];
  flowFilter?: string;
  consumedResources?: boolean;
  consumedResourceType?: string[];
  pageNumber?: number;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getArchitectDependencytrackingDeletedresourceconsumers(
  client: GenesysPKCEClient,
  options?: getArchitectDependencytrackingDeletedresourceconsumersOptions
): Promise<DependencyObjectEntityListing>;

export declare function getArchitectDependencytrackingDeletedresourceconsumersAllPages(
  client: GenesysPKCEClient,
  options?: getArchitectDependencytrackingDeletedresourceconsumersOptions
): Promise<DependencyObject[]>;

export interface getArchitectDependencytrackingObjectOptions {
  version?: string;
  objectType?: string;
  consumedResources?: boolean;
  consumingResources?: boolean;
  consumedResourceType?: string[];
  consumingResourceType?: string[];
  consumedResourceRequest?: boolean;
  signal?: AbortSignal;
}
export declare function getArchitectDependencytrackingObject(
  client: GenesysPKCEClient,
  id: string,
  options?: getArchitectDependencytrackingObjectOptions
): Promise<DependencyObject>;

export interface getArchitectDependencytrackingTypeOptions {
  signal?: AbortSignal;
}
export declare function getArchitectDependencytrackingType(
  client: GenesysPKCEClient,
  typeId: string,
  options?: getArchitectDependencytrackingTypeOptions
): Promise<DependencyType>;

export interface getArchitectDependencytrackingTypesOptions {
  pageNumber?: number;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getArchitectDependencytrackingTypes(
  client: GenesysPKCEClient,
  options?: getArchitectDependencytrackingTypesOptions
): Promise<DependencyTypeEntityListing>;

export declare function getArchitectDependencytrackingTypesAllPages(
  client: GenesysPKCEClient,
  options?: getArchitectDependencytrackingTypesOptions
): Promise<DependencyType[]>;

export interface getArchitectDependencytrackingUpdatedresourceconsumersOptions {
  name?: string;
  objectType?: string[];
  consumedResources?: boolean;
  consumedResourceType?: string[];
  pageNumber?: number;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getArchitectDependencytrackingUpdatedresourceconsumers(
  client: GenesysPKCEClient,
  options?: getArchitectDependencytrackingUpdatedresourceconsumersOptions
): Promise<DependencyObjectEntityListing>;

export declare function getArchitectDependencytrackingUpdatedresourceconsumersAllPages(
  client: GenesysPKCEClient,
  options?: getArchitectDependencytrackingUpdatedresourceconsumersOptions
): Promise<DependencyObject[]>;

export interface getArchitectEmergencygroupOptions {
  signal?: AbortSignal;
}
export declare function getArchitectEmergencygroup(
  client: GenesysPKCEClient,
  emergencyGroupId: string,
  options?: getArchitectEmergencygroupOptions
): Promise<EmergencyGroup>;

export interface getArchitectEmergencygroupsOptions {
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: string;
  name?: string;
  signal?: AbortSignal;
}
export declare function getArchitectEmergencygroups(
  client: GenesysPKCEClient,
  options?: getArchitectEmergencygroupsOptions
): Promise<EmergencyGroupListing>;

export declare function getArchitectEmergencygroupsAllPages(
  client: GenesysPKCEClient,
  options?: getArchitectEmergencygroupsOptions
): Promise<EmergencyGroup[]>;

export interface getArchitectEmergencygroupsDivisionviewsOptions {
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: string;
  id?: string[];
  name?: string;
  divisionId?: string[];
  signal?: AbortSignal;
}
export declare function getArchitectEmergencygroupsDivisionviews(
  client: GenesysPKCEClient,
  options?: getArchitectEmergencygroupsDivisionviewsOptions
): Promise<EmergencyGroupDivisionViewEntityListing>;

export declare function getArchitectEmergencygroupsDivisionviewsAllPages(
  client: GenesysPKCEClient,
  options?: getArchitectEmergencygroupsDivisionviewsOptions
): Promise<EmergencyGroupDivisionView[]>;

export interface getArchitectGrammarOptions {
  includeFileUrls?: boolean;
  signal?: AbortSignal;
}
export declare function getArchitectGrammar(
  client: GenesysPKCEClient,
  grammarId: string,
  options?: getArchitectGrammarOptions
): Promise<Grammar>;

export interface getArchitectGrammarLanguageOptions {
  signal?: AbortSignal;
}
export declare function getArchitectGrammarLanguage(
  client: GenesysPKCEClient,
  grammarId: string,
  languageCode: string,
  options?: getArchitectGrammarLanguageOptions
): Promise<GrammarLanguage>;

export interface getArchitectGrammarsOptions {
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: string;
  id?: string[];
  name?: string;
  description?: string;
  nameOrDescription?: string;
  includeFileUrls?: boolean;
  signal?: AbortSignal;
}
export declare function getArchitectGrammars(
  client: GenesysPKCEClient,
  options?: getArchitectGrammarsOptions
): Promise<GrammarListing>;

export declare function getArchitectGrammarsAllPages(
  client: GenesysPKCEClient,
  options?: getArchitectGrammarsOptions
): Promise<Grammar[]>;

export interface getArchitectIvrOptions {
  signal?: AbortSignal;
}
export declare function getArchitectIvr(
  client: GenesysPKCEClient,
  ivrId: string,
  options?: getArchitectIvrOptions
): Promise<IVR>;

export interface getArchitectIvrIdentityresolutionOptions {
  signal?: AbortSignal;
}
export declare function getArchitectIvrIdentityresolution(
  client: GenesysPKCEClient,
  ivrId: string,
  options?: getArchitectIvrIdentityresolutionOptions
): Promise<IVRIdentityResolutionConfig>;

export interface getArchitectIvrsOptions {
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: string;
  name?: string;
  dnis?: string;
  scheduleGroup?: string;
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getArchitectIvrs(
  client: GenesysPKCEClient,
  options?: getArchitectIvrsOptions
): Promise<IVREntityListing>;

export declare function getArchitectIvrsAllPages(
  client: GenesysPKCEClient,
  options?: getArchitectIvrsOptions
): Promise<IVR[]>;

export interface getArchitectIvrsDivisionviewsOptions {
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: string;
  id?: string[];
  name?: string;
  divisionId?: string[];
  signal?: AbortSignal;
}
export declare function getArchitectIvrsDivisionviews(
  client: GenesysPKCEClient,
  options?: getArchitectIvrsDivisionviewsOptions
): Promise<IVRDivisionViewEntityListing>;

export declare function getArchitectIvrsDivisionviewsAllPages(
  client: GenesysPKCEClient,
  options?: getArchitectIvrsDivisionviewsOptions
): Promise<IVRDivisionView[]>;

export interface getArchitectPromptOptions {
  includeMediaUris?: boolean;
  includeResources?: boolean;
  language?: string[];
  signal?: AbortSignal;
}
export declare function getArchitectPrompt(
  client: GenesysPKCEClient,
  promptId: string,
  options?: getArchitectPromptOptions
): Promise<Prompt>;

export interface getArchitectPromptHistoryHistoryIdOptions {
  pageNumber?: number;
  pageSize?: number;
  sortOrder?: string;
  sortBy?: string;
  action?: string[];
  signal?: AbortSignal;
}
export declare function getArchitectPromptHistoryHistoryId(
  client: GenesysPKCEClient,
  promptId: string,
  historyId: string,
  options?: getArchitectPromptHistoryHistoryIdOptions
): Promise<HistoryListing>;

export declare function getArchitectPromptHistoryHistoryIdAllPages(
  client: GenesysPKCEClient,
  promptId: string,
  historyId: string,
  options?: getArchitectPromptHistoryHistoryIdOptions
): Promise<HistoryEntry[]>;

export interface getArchitectPromptResourceOptions {
  signal?: AbortSignal;
}
export declare function getArchitectPromptResource(
  client: GenesysPKCEClient,
  promptId: string,
  languageCode: string,
  options?: getArchitectPromptResourceOptions
): Promise<PromptAsset>;

export interface getArchitectPromptResourcesOptions {
  pageNumber?: number;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getArchitectPromptResources(
  client: GenesysPKCEClient,
  promptId: string,
  options?: getArchitectPromptResourcesOptions
): Promise<PromptAssetEntityListing>;

export declare function getArchitectPromptResourcesAllPages(
  client: GenesysPKCEClient,
  promptId: string,
  options?: getArchitectPromptResourcesOptions
): Promise<PromptAsset[]>;

export interface getArchitectPromptsOptions {
  pageNumber?: number;
  pageSize?: number;
  name?: string[];
  description?: string;
  nameOrDescription?: string;
  sortBy?: string;
  sortOrder?: string;
  includeMediaUris?: boolean;
  includeResources?: boolean;
  language?: string[];
  divisionId?: string[];
  signal?: AbortSignal;
}
export declare function getArchitectPrompts(
  client: GenesysPKCEClient,
  options?: getArchitectPromptsOptions
): Promise<PromptEntityListing>;

export declare function getArchitectPromptsAllPages(
  client: GenesysPKCEClient,
  options?: getArchitectPromptsOptions
): Promise<Prompt[]>;

export interface getArchitectScheduleOptions {
  signal?: AbortSignal;
}
export declare function getArchitectSchedule(
  client: GenesysPKCEClient,
  scheduleId: string,
  options?: getArchitectScheduleOptions
): Promise<Schedule>;

export interface getArchitectSchedulegroupOptions {
  signal?: AbortSignal;
}
export declare function getArchitectSchedulegroup(
  client: GenesysPKCEClient,
  scheduleGroupId: string,
  options?: getArchitectSchedulegroupOptions
): Promise<ScheduleGroup>;

export interface getArchitectSchedulegroupsOptions {
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: string;
  name?: string;
  scheduleIds?: string;
  divisionId?: string[];
  signal?: AbortSignal;
}
export declare function getArchitectSchedulegroups(
  client: GenesysPKCEClient,
  options?: getArchitectSchedulegroupsOptions
): Promise<ScheduleGroupEntityListing>;

export declare function getArchitectSchedulegroupsAllPages(
  client: GenesysPKCEClient,
  options?: getArchitectSchedulegroupsOptions
): Promise<ScheduleGroup[]>;

export interface getArchitectSchedulegroupsDivisionviewsOptions {
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: string;
  id?: string[];
  name?: string;
  divisionId?: string[];
  signal?: AbortSignal;
}
export declare function getArchitectSchedulegroupsDivisionviews(
  client: GenesysPKCEClient,
  options?: getArchitectSchedulegroupsDivisionviewsOptions
): Promise<ScheduleGroupDivisionViewEntityListing>;

export declare function getArchitectSchedulegroupsDivisionviewsAllPages(
  client: GenesysPKCEClient,
  options?: getArchitectSchedulegroupsDivisionviewsOptions
): Promise<ScheduleGroupDivisionView[]>;

export interface getArchitectSchedulesOptions {
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: string;
  name?: string;
  divisionId?: string[];
  signal?: AbortSignal;
}
export declare function getArchitectSchedules(
  client: GenesysPKCEClient,
  options?: getArchitectSchedulesOptions
): Promise<ScheduleEntityListing>;

export declare function getArchitectSchedulesAllPages(
  client: GenesysPKCEClient,
  options?: getArchitectSchedulesOptions
): Promise<Schedule[]>;

export interface getArchitectSchedulesDivisionviewsOptions {
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: string;
  id?: string[];
  name?: string;
  divisionId?: string[];
  signal?: AbortSignal;
}
export declare function getArchitectSchedulesDivisionviews(
  client: GenesysPKCEClient,
  options?: getArchitectSchedulesDivisionviewsOptions
): Promise<ScheduleDivisionViewEntityListing>;

export declare function getArchitectSchedulesDivisionviewsAllPages(
  client: GenesysPKCEClient,
  options?: getArchitectSchedulesDivisionviewsOptions
): Promise<SchedulesDivisionView[]>;

export interface getArchitectSystempromptOptions {
  includeMediaUris?: boolean;
  includeResources?: boolean;
  language?: string[];
  signal?: AbortSignal;
}
export declare function getArchitectSystemprompt(
  client: GenesysPKCEClient,
  promptId: string,
  options?: getArchitectSystempromptOptions
): Promise<SystemPrompt>;

export interface getArchitectSystempromptHistoryHistoryIdOptions {
  pageNumber?: number;
  pageSize?: number;
  sortOrder?: string;
  sortBy?: string;
  action?: string[];
  signal?: AbortSignal;
}
export declare function getArchitectSystempromptHistoryHistoryId(
  client: GenesysPKCEClient,
  promptId: string,
  historyId: string,
  options?: getArchitectSystempromptHistoryHistoryIdOptions
): Promise<HistoryListing>;

export declare function getArchitectSystempromptHistoryHistoryIdAllPages(
  client: GenesysPKCEClient,
  promptId: string,
  historyId: string,
  options?: getArchitectSystempromptHistoryHistoryIdOptions
): Promise<HistoryEntry[]>;

export interface getArchitectSystempromptResourceOptions {
  signal?: AbortSignal;
}
export declare function getArchitectSystempromptResource(
  client: GenesysPKCEClient,
  promptId: string,
  languageCode: string,
  options?: getArchitectSystempromptResourceOptions
): Promise<SystemPromptAsset>;

export interface getArchitectSystempromptResourcesOptions {
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getArchitectSystempromptResources(
  client: GenesysPKCEClient,
  promptId: string,
  options?: getArchitectSystempromptResourcesOptions
): Promise<SystemPromptAssetEntityListing>;

export declare function getArchitectSystempromptResourcesAllPages(
  client: GenesysPKCEClient,
  promptId: string,
  options?: getArchitectSystempromptResourcesOptions
): Promise<SystemPromptAsset[]>;

export interface getArchitectSystempromptsOptions {
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: string;
  name?: string;
  description?: string;
  nameOrDescription?: string;
  includeMediaUris?: boolean;
  includeResources?: boolean;
  language?: string[];
  signal?: AbortSignal;
}
export declare function getArchitectSystemprompts(
  client: GenesysPKCEClient,
  options?: getArchitectSystempromptsOptions
): Promise<SystemPromptEntityListing>;

export declare function getArchitectSystempromptsAllPages(
  client: GenesysPKCEClient,
  options?: getArchitectSystempromptsOptions
): Promise<SystemPrompt[]>;

export interface getFlowOptions {
  deleted?: boolean;
  signal?: AbortSignal;
}
export declare function getFlow(
  client: GenesysPKCEClient,
  flowId: string,
  options?: getFlowOptions
): Promise<Flow>;

export interface getFlowHistoryHistoryIdOptions {
  pageNumber?: number;
  pageSize?: number;
  sortOrder?: string;
  sortBy?: string;
  action?: string[];
  signal?: AbortSignal;
}
export declare function getFlowHistoryHistoryId(
  client: GenesysPKCEClient,
  flowId: string,
  historyId: string,
  options?: getFlowHistoryHistoryIdOptions
): Promise<HistoryListing>;

export declare function getFlowHistoryHistoryIdAllPages(
  client: GenesysPKCEClient,
  flowId: string,
  historyId: string,
  options?: getFlowHistoryHistoryIdOptions
): Promise<HistoryEntry[]>;

export interface getFlowInstancesSettingsLoglevelsOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getFlowInstancesSettingsLoglevels(
  client: GenesysPKCEClient,
  flowId: string,
  options?: getFlowInstancesSettingsLoglevelsOptions
): Promise<FlowSettingsResponse>;

export interface getFlowLatestconfigurationOptions {
  deleted?: boolean;
  signal?: AbortSignal;
}
export declare function getFlowLatestconfiguration(
  client: GenesysPKCEClient,
  flowId: string,
  options?: getFlowLatestconfigurationOptions
): Promise<Record<string, unknown>>;

export interface getFlowVersionOptions {
  deleted?: string;
  signal?: AbortSignal;
}
export declare function getFlowVersion(
  client: GenesysPKCEClient,
  flowId: string,
  versionId: string,
  options?: getFlowVersionOptions
): Promise<FlowVersion>;

export interface getFlowVersionConfigurationOptions {
  deleted?: string;
  signal?: AbortSignal;
}
export declare function getFlowVersionConfiguration(
  client: GenesysPKCEClient,
  flowId: string,
  versionId: string,
  options?: getFlowVersionConfigurationOptions
): Promise<Record<string, unknown>>;

export interface getFlowVersionHealthOptions {
  language?: string;
  signal?: AbortSignal;
}
export declare function getFlowVersionHealth(
  client: GenesysPKCEClient,
  flowId: string,
  versionId: string,
  options?: getFlowVersionHealthOptions
): Promise<FlowHealth>;

export interface getFlowVersionIntentHealthOptions {
  signal?: AbortSignal;
}
export declare function getFlowVersionIntentHealth(
  client: GenesysPKCEClient,
  flowId: string,
  versionId: string,
  intentId: string,
  language: string,
  options?: getFlowVersionIntentHealthOptions
): Promise<FlowHealthIntent>;

export interface getFlowVersionIntentUtteranceHealthOptions {
  signal?: AbortSignal;
}
export declare function getFlowVersionIntentUtteranceHealth(
  client: GenesysPKCEClient,
  flowId: string,
  versionId: string,
  intentId: string,
  utteranceId: string,
  language: string,
  options?: getFlowVersionIntentUtteranceHealthOptions
): Promise<FlowHealthUtterance>;

export interface getFlowVersionsOptions {
  pageNumber?: number;
  pageSize?: number;
  deleted?: boolean;
  signal?: AbortSignal;
}
export declare function getFlowVersions(
  client: GenesysPKCEClient,
  flowId: string,
  options?: getFlowVersionsOptions
): Promise<FlowVersionEntityListing>;

export declare function getFlowVersionsAllPages(
  client: GenesysPKCEClient,
  flowId: string,
  options?: getFlowVersionsOptions
): Promise<FlowVersion[]>;

export interface getFlowsOptions {
  type?: string[];
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: string;
  id?: string[];
  name?: string;
  description?: string;
  nameOrDescription?: string;
  publishVersionId?: string;
  editableBy?: string;
  lockedBy?: string;
  lockedByClientId?: string;
  secure?: string;
  deleted?: boolean;
  includeSchemas?: boolean;
  virtualAgentEnabled?: boolean;
  publishedAfter?: string;
  publishedBefore?: string;
  divisionId?: string[];
  signal?: AbortSignal;
}
export declare function getFlows(
  client: GenesysPKCEClient,
  options?: getFlowsOptions
): Promise<FlowEntityListing>;

export declare function getFlowsAllPages(
  client: GenesysPKCEClient,
  options?: getFlowsOptions
): Promise<Flow[]>;

export interface getFlowsDatatableOptions {
  expand?: string;
  signal?: AbortSignal;
}
export declare function getFlowsDatatable(
  client: GenesysPKCEClient,
  datatableId: string,
  options?: getFlowsDatatableOptions
): Promise<DataTable>;

export interface getFlowsDatatableExportJobOptions {
  signal?: AbortSignal;
}
export declare function getFlowsDatatableExportJob(
  client: GenesysPKCEClient,
  datatableId: string,
  exportJobId: string,
  options?: getFlowsDatatableExportJobOptions
): Promise<DataTableExportJob>;

export interface getFlowsDatatableImportJobOptions {
  signal?: AbortSignal;
}
export declare function getFlowsDatatableImportJob(
  client: GenesysPKCEClient,
  datatableId: string,
  importJobId: string,
  options?: getFlowsDatatableImportJobOptions
): Promise<DataTableImportJob>;

export interface getFlowsDatatableImportJobsOptions {
  pageNumber?: number;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getFlowsDatatableImportJobs(
  client: GenesysPKCEClient,
  datatableId: string,
  options?: getFlowsDatatableImportJobsOptions
): Promise<DataTableImportEntityListing>;

export declare function getFlowsDatatableImportJobsAllPages(
  client: GenesysPKCEClient,
  datatableId: string,
  options?: getFlowsDatatableImportJobsOptions
): Promise<DataTableImportJob[]>;

export interface getFlowsDatatableRowOptions {
  showbrief?: boolean;
  signal?: AbortSignal;
}
export declare function getFlowsDatatableRow(
  client: GenesysPKCEClient,
  datatableId: string,
  rowId: string,
  options?: getFlowsDatatableRowOptions
): Promise<Record<string, Record<string, unknown>>>;

export interface getFlowsDatatableRowsOptions {
  pageNumber?: number;
  pageSize?: number;
  showbrief?: boolean;
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getFlowsDatatableRows(
  client: GenesysPKCEClient,
  datatableId: string,
  options?: getFlowsDatatableRowsOptions
): Promise<DataTableRowEntityListing>;

export declare function getFlowsDatatableRowsAllPages(
  client: GenesysPKCEClient,
  datatableId: string,
  options?: getFlowsDatatableRowsOptions
): Promise<Record<string, Record<string, unknown>>[]>;

export interface getFlowsDatatablesOptions {
  expand?: string;
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: string;
  divisionId?: string[];
  name?: string;
  signal?: AbortSignal;
}
export declare function getFlowsDatatables(
  client: GenesysPKCEClient,
  options?: getFlowsDatatablesOptions
): Promise<DataTablesDomainEntityListing>;

export declare function getFlowsDatatablesAllPages(
  client: GenesysPKCEClient,
  options?: getFlowsDatatablesOptions
): Promise<DataTable[]>;

export interface getFlowsDatatablesDivisionviewOptions {
  expand?: string;
  signal?: AbortSignal;
}
export declare function getFlowsDatatablesDivisionview(
  client: GenesysPKCEClient,
  datatableId: string,
  options?: getFlowsDatatablesDivisionviewOptions
): Promise<DataTable>;

export interface getFlowsDatatablesDivisionviewsOptions {
  expand?: string;
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: string;
  divisionId?: string[];
  name?: string;
  signal?: AbortSignal;
}
export declare function getFlowsDatatablesDivisionviews(
  client: GenesysPKCEClient,
  options?: getFlowsDatatablesDivisionviewsOptions
): Promise<DataTablesDomainEntityListing>;

export declare function getFlowsDatatablesDivisionviewsAllPages(
  client: GenesysPKCEClient,
  options?: getFlowsDatatablesDivisionviewsOptions
): Promise<DataTable[]>;

export interface getFlowsDivisionviewsOptions {
  type?: string[];
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: string;
  id?: string[];
  name?: string;
  publishVersionId?: string;
  publishedAfter?: string;
  publishedBefore?: string;
  divisionId?: string[];
  includeSchemas?: boolean;
  signal?: AbortSignal;
}
export declare function getFlowsDivisionviews(
  client: GenesysPKCEClient,
  options?: getFlowsDivisionviewsOptions
): Promise<FlowDivisionViewEntityListing>;

export declare function getFlowsDivisionviewsAllPages(
  client: GenesysPKCEClient,
  options?: getFlowsDivisionviewsOptions
): Promise<FlowDivisionView[]>;

export interface getFlowsExecutionOptions {
  signal?: AbortSignal;
}
export declare function getFlowsExecution(
  client: GenesysPKCEClient,
  flowExecutionId: string,
  options?: getFlowsExecutionOptions
): Promise<FlowRuntimeExecution>;

export interface getFlowsExportJobOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getFlowsExportJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getFlowsExportJobOptions
): Promise<ArchitectExportJobStateResponse>;

export interface getFlowsInstanceOptions {
  expand?: string;
  signal?: AbortSignal;
}
export declare function getFlowsInstance(
  client: GenesysPKCEClient,
  instanceId: string,
  options?: getFlowsInstanceOptions
): Promise<GetFlowExecutionDataJobResult>;

export interface getFlowsInstancesJobOptions {
  signal?: AbortSignal;
}
export declare function getFlowsInstancesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getFlowsInstancesJobOptions
): Promise<GetFlowExecutionDataJobResult>;

export interface getFlowsInstancesQuerycapabilitiesOptions {
  expand?: string;
  signal?: AbortSignal;
}
export declare function getFlowsInstancesQuerycapabilities(
  client: GenesysPKCEClient,
  options?: getFlowsInstancesQuerycapabilitiesOptions
): Promise<FlowsQueryCriteriaResponse>;

export interface getFlowsInstancesSettingsExecutiondataOptions {
  signal?: AbortSignal;
}
export declare function getFlowsInstancesSettingsExecutiondata(
  client: GenesysPKCEClient,
  options?: getFlowsInstancesSettingsExecutiondataOptions
): Promise<ExecutionDataFlowSettingsResponse>;

export interface getFlowsInstancesSettingsLoglevelsOptions {
  expand?: string[];
  pageNumber?: number;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getFlowsInstancesSettingsLoglevels(
  client: GenesysPKCEClient,
  options?: getFlowsInstancesSettingsLoglevelsOptions
): Promise<FlowSettingsResponseEntityListing>;

export declare function getFlowsInstancesSettingsLoglevelsAllPages(
  client: GenesysPKCEClient,
  options?: getFlowsInstancesSettingsLoglevelsOptions
): Promise<FlowSettingsResponse[]>;

export interface getFlowsInstancesSettingsLoglevelsCharacteristicsOptions {
  signal?: AbortSignal;
}
export declare function getFlowsInstancesSettingsLoglevelsCharacteristics(
  client: GenesysPKCEClient,
  options?: getFlowsInstancesSettingsLoglevelsCharacteristicsOptions
): Promise<FlowLogLevelCharacteristicsDefinitions>;

export interface getFlowsInstancesSettingsLoglevelsDefaultOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getFlowsInstancesSettingsLoglevelsDefault(
  client: GenesysPKCEClient,
  options?: getFlowsInstancesSettingsLoglevelsDefaultOptions
): Promise<FlowSettingsResponse>;

export interface getFlowsJobOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getFlowsJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getFlowsJobOptions
): Promise<ArchitectJobStateResponse>;

export interface getFlowsLookupOptions {
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getFlowsLookup(
  client: GenesysPKCEClient,
  id: string[],
  options?: getFlowsLookupOptions
): Promise<FlowEntityListing>;

export declare function getFlowsLookupAllPages(
  client: GenesysPKCEClient,
  id: string[],
  options?: getFlowsLookupOptions
): Promise<Flow[]>;

export interface getFlowsMilestoneOptions {
  signal?: AbortSignal;
}
export declare function getFlowsMilestone(
  client: GenesysPKCEClient,
  milestoneId: string,
  options?: getFlowsMilestoneOptions
): Promise<FlowMilestone>;

export interface getFlowsMilestonesOptions {
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: string;
  id?: string[];
  name?: string;
  description?: string;
  nameOrDescription?: string;
  divisionId?: string[];
  signal?: AbortSignal;
}
export declare function getFlowsMilestones(
  client: GenesysPKCEClient,
  options?: getFlowsMilestonesOptions
): Promise<FlowMilestoneListing>;

export declare function getFlowsMilestonesAllPages(
  client: GenesysPKCEClient,
  options?: getFlowsMilestonesOptions
): Promise<FlowMilestone[]>;

export interface getFlowsMilestonesDivisionviewsOptions {
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: string;
  id?: string[];
  name?: string;
  divisionId?: string[];
  signal?: AbortSignal;
}
export declare function getFlowsMilestonesDivisionviews(
  client: GenesysPKCEClient,
  options?: getFlowsMilestonesDivisionviewsOptions
): Promise<FlowMilestoneDivisionViewEntityListing>;

export declare function getFlowsMilestonesDivisionviewsAllPages(
  client: GenesysPKCEClient,
  options?: getFlowsMilestonesDivisionviewsOptions
): Promise<FlowMilestoneDivisionView[]>;

export interface getFlowsOutcomeOptions {
  signal?: AbortSignal;
}
export declare function getFlowsOutcome(
  client: GenesysPKCEClient,
  flowOutcomeId: string,
  options?: getFlowsOutcomeOptions
): Promise<FlowOutcome>;

export interface getFlowsOutcomesOptions {
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: string;
  id?: string[];
  name?: string;
  description?: string;
  nameOrDescription?: string;
  divisionId?: string[];
  signal?: AbortSignal;
}
export declare function getFlowsOutcomes(
  client: GenesysPKCEClient,
  options?: getFlowsOutcomesOptions
): Promise<FlowOutcomeListing>;

export declare function getFlowsOutcomesAllPages(
  client: GenesysPKCEClient,
  options?: getFlowsOutcomesOptions
): Promise<FlowOutcome[]>;

export interface getFlowsOutcomesDivisionviewsOptions {
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: string;
  id?: string[];
  name?: string;
  divisionId?: string[];
  signal?: AbortSignal;
}
export declare function getFlowsOutcomesDivisionviews(
  client: GenesysPKCEClient,
  options?: getFlowsOutcomesDivisionviewsOptions
): Promise<FlowOutcomeDivisionViewEntityListing>;

export declare function getFlowsOutcomesDivisionviewsAllPages(
  client: GenesysPKCEClient,
  options?: getFlowsOutcomesDivisionviewsOptions
): Promise<FlowOutcomeDivisionView[]>;

export interface getFlowsValidateJobOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getFlowsValidateJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getFlowsValidateJobOptions
): Promise<ArchitectValidateJobStateResponse>;

export interface patchArchitectGrammarOptions {
  signal?: AbortSignal;
}
export declare function patchArchitectGrammar(
  client: GenesysPKCEClient,
  grammarId: string,
  body: Grammar,
  options?: patchArchitectGrammarOptions
): Promise<Grammar>;

export interface patchArchitectGrammarLanguageOptions {
  signal?: AbortSignal;
}
export declare function patchArchitectGrammarLanguage(
  client: GenesysPKCEClient,
  grammarId: string,
  languageCode: string,
  body: GrammarLanguageUpdate,
  options?: patchArchitectGrammarLanguageOptions
): Promise<GrammarLanguage>;

export interface patchFlowsInstancesSettingsExecutiondataOptions {
  signal?: AbortSignal;
}
export declare function patchFlowsInstancesSettingsExecutiondata(
  client: GenesysPKCEClient,
  body: ExecutionDataSettingsRequest,
  options?: patchFlowsInstancesSettingsExecutiondataOptions
): Promise<ExecutionDataFlowSettingsResponse>;

export interface postArchitectDependencytrackingBuildOptions {
  signal?: AbortSignal;
}
export declare function postArchitectDependencytrackingBuild(
  client: GenesysPKCEClient,
  options?: postArchitectDependencytrackingBuildOptions
): Promise<void>;

export interface postArchitectEmergencygroupsOptions {
  signal?: AbortSignal;
}
export declare function postArchitectEmergencygroups(
  client: GenesysPKCEClient,
  body: EmergencyGroup,
  options?: postArchitectEmergencygroupsOptions
): Promise<EmergencyGroup>;

export interface postArchitectGrammarLanguageFilesDtmfOptions {
  signal?: AbortSignal;
}
export declare function postArchitectGrammarLanguageFilesDtmf(
  client: GenesysPKCEClient,
  grammarId: string,
  languageCode: string,
  body: GrammarFileUploadRequest,
  options?: postArchitectGrammarLanguageFilesDtmfOptions
): Promise<UploadUrlResponse>;

export interface postArchitectGrammarLanguageFilesVoiceOptions {
  signal?: AbortSignal;
}
export declare function postArchitectGrammarLanguageFilesVoice(
  client: GenesysPKCEClient,
  grammarId: string,
  languageCode: string,
  body: GrammarFileUploadRequest,
  options?: postArchitectGrammarLanguageFilesVoiceOptions
): Promise<UploadUrlResponse>;

export interface postArchitectGrammarLanguagesOptions {
  signal?: AbortSignal;
}
export declare function postArchitectGrammarLanguages(
  client: GenesysPKCEClient,
  grammarId: string,
  body: GrammarLanguage,
  options?: postArchitectGrammarLanguagesOptions
): Promise<GrammarLanguage>;

export interface postArchitectGrammarsOptions {
  signal?: AbortSignal;
}
export declare function postArchitectGrammars(
  client: GenesysPKCEClient,
  body: Grammar,
  options?: postArchitectGrammarsOptions
): Promise<Grammar>;

export interface postArchitectIvrsOptions {
  signal?: AbortSignal;
}
export declare function postArchitectIvrs(
  client: GenesysPKCEClient,
  body: IVR,
  options?: postArchitectIvrsOptions
): Promise<IVR>;

export interface postArchitectPromptHistoryOptions {
  signal?: AbortSignal;
}
export declare function postArchitectPromptHistory(
  client: GenesysPKCEClient,
  promptId: string,
  options?: postArchitectPromptHistoryOptions
): Promise<Operation>;

export interface postArchitectPromptResourcesOptions {
  signal?: AbortSignal;
}
export declare function postArchitectPromptResources(
  client: GenesysPKCEClient,
  promptId: string,
  body: PromptAssetCreate,
  options?: postArchitectPromptResourcesOptions
): Promise<PromptAsset>;

export interface postArchitectPromptsOptions {
  signal?: AbortSignal;
}
export declare function postArchitectPrompts(
  client: GenesysPKCEClient,
  body: Prompt,
  options?: postArchitectPromptsOptions
): Promise<Prompt>;

export interface postArchitectSchedulegroupsOptions {
  signal?: AbortSignal;
}
export declare function postArchitectSchedulegroups(
  client: GenesysPKCEClient,
  body: ScheduleGroup,
  options?: postArchitectSchedulegroupsOptions
): Promise<ScheduleGroup>;

export interface postArchitectSchedulesOptions {
  signal?: AbortSignal;
}
export declare function postArchitectSchedules(
  client: GenesysPKCEClient,
  body: Schedule,
  options?: postArchitectSchedulesOptions
): Promise<Schedule>;

export interface postArchitectSystempromptHistoryOptions {
  signal?: AbortSignal;
}
export declare function postArchitectSystempromptHistory(
  client: GenesysPKCEClient,
  promptId: string,
  options?: postArchitectSystempromptHistoryOptions
): Promise<Operation>;

export interface postArchitectSystempromptResourcesOptions {
  signal?: AbortSignal;
}
export declare function postArchitectSystempromptResources(
  client: GenesysPKCEClient,
  promptId: string,
  body: SystemPromptAsset,
  options?: postArchitectSystempromptResourcesOptions
): Promise<SystemPromptAsset>;

export interface postFlowHistoryOptions {
  signal?: AbortSignal;
}
export declare function postFlowHistory(
  client: GenesysPKCEClient,
  flowId: string,
  options?: postFlowHistoryOptions
): Promise<Operation>;

export interface postFlowInstancesSettingsLoglevelsOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function postFlowInstancesSettingsLoglevels(
  client: GenesysPKCEClient,
  flowId: string,
  body: FlowLogLevelRequest,
  options?: postFlowInstancesSettingsLoglevelsOptions
): Promise<FlowSettingsResponse>;

export interface postFlowVersionsOptions {
  signal?: AbortSignal;
}
export declare function postFlowVersions(
  client: GenesysPKCEClient,
  flowId: string,
  body: Record<string, Record<string, unknown>>,
  options?: postFlowVersionsOptions
): Promise<FlowVersion>;

export interface postFlowsOptions {
  language?: string;
  signal?: AbortSignal;
}
export declare function postFlows(
  client: GenesysPKCEClient,
  body: Flow,
  options?: postFlowsOptions
): Promise<Flow>;

export interface postFlowsActionsCheckinOptions {
  signal?: AbortSignal;
}
export declare function postFlowsActionsCheckin(
  client: GenesysPKCEClient,
  flow: string,
  options?: postFlowsActionsCheckinOptions
): Promise<Operation>;

export interface postFlowsActionsCheckoutOptions {
  signal?: AbortSignal;
}
export declare function postFlowsActionsCheckout(
  client: GenesysPKCEClient,
  flow: string,
  options?: postFlowsActionsCheckoutOptions
): Promise<Flow>;

export interface postFlowsActionsDeactivateOptions {
  signal?: AbortSignal;
}
export declare function postFlowsActionsDeactivate(
  client: GenesysPKCEClient,
  flow: string,
  options?: postFlowsActionsDeactivateOptions
): Promise<Flow>;

export interface postFlowsActionsPublishOptions {
  version?: string;
  signal?: AbortSignal;
}
export declare function postFlowsActionsPublish(
  client: GenesysPKCEClient,
  flow: string,
  options?: postFlowsActionsPublishOptions
): Promise<Operation>;

export interface postFlowsActionsRevertOptions {
  signal?: AbortSignal;
}
export declare function postFlowsActionsRevert(
  client: GenesysPKCEClient,
  flow: string,
  options?: postFlowsActionsRevertOptions
): Promise<Flow>;

export interface postFlowsActionsUnlockOptions {
  signal?: AbortSignal;
}
export declare function postFlowsActionsUnlock(
  client: GenesysPKCEClient,
  flow: string,
  options?: postFlowsActionsUnlockOptions
): Promise<Flow>;

export interface postFlowsDatatableExportJobsOptions {
  signal?: AbortSignal;
}
export declare function postFlowsDatatableExportJobs(
  client: GenesysPKCEClient,
  datatableId: string,
  options?: postFlowsDatatableExportJobsOptions
): Promise<DataTableExportJob>;

export interface postFlowsDatatableImportCsvJobsOptions {
  signal?: AbortSignal;
}
export declare function postFlowsDatatableImportCsvJobs(
  client: GenesysPKCEClient,
  datatableId: string,
  body: DataTableImportJob,
  options?: postFlowsDatatableImportCsvJobsOptions
): Promise<DataTableImportJob>;

export interface postFlowsDatatableImportJobsOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function postFlowsDatatableImportJobs(
  client: GenesysPKCEClient,
  datatableId: string,
  body: DataTableImportJob,
  options?: postFlowsDatatableImportJobsOptions
): Promise<DataTableImportJob>;

export interface postFlowsDatatableRowsOptions {
  signal?: AbortSignal;
}
export declare function postFlowsDatatableRows(
  client: GenesysPKCEClient,
  datatableId: string,
  body: Record<string, Record<string, unknown>>,
  options?: postFlowsDatatableRowsOptions
): Promise<Record<string, Record<string, unknown>>>;

export interface postFlowsDatatablesOptions {
  signal?: AbortSignal;
}
export declare function postFlowsDatatables(
  client: GenesysPKCEClient,
  body: DataTable,
  options?: postFlowsDatatablesOptions
): Promise<DataTable>;

export interface postFlowsExecutionsOptions {
  signal?: AbortSignal;
}
export declare function postFlowsExecutions(
  client: GenesysPKCEClient,
  body: FlowExecutionLaunchRequest,
  options?: postFlowsExecutionsOptions
): Promise<FlowExecutionLaunchResponse>;

export interface postFlowsExportJobsOptions {
  signal?: AbortSignal;
}
export declare function postFlowsExportJobs(
  client: GenesysPKCEClient,
  body: RegisterArchitectExportJob,
  options?: postFlowsExportJobsOptions
): Promise<RegisterArchitectExportJobResponse>;

export interface postFlowsInstancesJobsOptions {
  expand?: string;
  signal?: AbortSignal;
}
export declare function postFlowsInstancesJobs(
  client: GenesysPKCEClient,
  body: ExecutionDataRequest,
  options?: postFlowsInstancesJobsOptions
): Promise<GetFlowExecutionDataJobResult>;

export interface postFlowsInstancesQueryOptions {
  indexOnly?: boolean;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function postFlowsInstancesQuery(
  client: GenesysPKCEClient,
  body: CriteriaQuery,
  options?: postFlowsInstancesQueryOptions
): Promise<FlowResultEntityListing>;

export interface postFlowsJobsOptions {
  signal?: AbortSignal;
}
export declare function postFlowsJobs(
  client: GenesysPKCEClient,
  body: RegisterArchitectJobRequest,
  options?: postFlowsJobsOptions
): Promise<RegisterArchitectJobResponse>;

export interface postFlowsMilestonesOptions {
  signal?: AbortSignal;
}
export declare function postFlowsMilestones(
  client: GenesysPKCEClient,
  body: FlowMilestone,
  options?: postFlowsMilestonesOptions
): Promise<FlowMilestone>;

export interface postFlowsOutcomesOptions {
  signal?: AbortSignal;
}
export declare function postFlowsOutcomes(
  client: GenesysPKCEClient,
  body: FlowOutcome,
  options?: postFlowsOutcomesOptions
): Promise<FlowOutcome>;

export interface postFlowsValidateJobsOptions {
  signal?: AbortSignal;
}
export declare function postFlowsValidateJobs(
  client: GenesysPKCEClient,
  body: RegisterArchitectValidateJob,
  options?: postFlowsValidateJobsOptions
): Promise<RegisterArchitectValidateJobResponse>;

export interface putArchitectEmergencygroupOptions {
  signal?: AbortSignal;
}
export declare function putArchitectEmergencygroup(
  client: GenesysPKCEClient,
  emergencyGroupId: string,
  body: EmergencyGroup,
  options?: putArchitectEmergencygroupOptions
): Promise<EmergencyGroup>;

export interface putArchitectIvrOptions {
  signal?: AbortSignal;
}
export declare function putArchitectIvr(
  client: GenesysPKCEClient,
  ivrId: string,
  body: IVR,
  options?: putArchitectIvrOptions
): Promise<IVR>;

export interface putArchitectIvrIdentityresolutionOptions {
  signal?: AbortSignal;
}
export declare function putArchitectIvrIdentityresolution(
  client: GenesysPKCEClient,
  ivrId: string,
  body: IVRIdentityResolutionConfig,
  options?: putArchitectIvrIdentityresolutionOptions
): Promise<IVRIdentityResolutionConfig>;

export interface putArchitectPromptOptions {
  signal?: AbortSignal;
}
export declare function putArchitectPrompt(
  client: GenesysPKCEClient,
  promptId: string,
  body: Prompt,
  options?: putArchitectPromptOptions
): Promise<Prompt>;

export interface putArchitectPromptResourceOptions {
  signal?: AbortSignal;
}
export declare function putArchitectPromptResource(
  client: GenesysPKCEClient,
  promptId: string,
  languageCode: string,
  body: PromptAsset,
  options?: putArchitectPromptResourceOptions
): Promise<PromptAsset>;

export interface putArchitectScheduleOptions {
  signal?: AbortSignal;
}
export declare function putArchitectSchedule(
  client: GenesysPKCEClient,
  scheduleId: string,
  body: Schedule,
  options?: putArchitectScheduleOptions
): Promise<Schedule>;

export interface putArchitectSchedulegroupOptions {
  signal?: AbortSignal;
}
export declare function putArchitectSchedulegroup(
  client: GenesysPKCEClient,
  scheduleGroupId: string,
  body: ScheduleGroup,
  options?: putArchitectSchedulegroupOptions
): Promise<ScheduleGroup>;

export interface putArchitectSystempromptResourceOptions {
  signal?: AbortSignal;
}
export declare function putArchitectSystempromptResource(
  client: GenesysPKCEClient,
  promptId: string,
  languageCode: string,
  body: SystemPromptAsset,
  options?: putArchitectSystempromptResourceOptions
): Promise<SystemPromptAsset>;

export interface putFlowOptions {
  signal?: AbortSignal;
}
export declare function putFlow(
  client: GenesysPKCEClient,
  flowId: string,
  body: Flow,
  options?: putFlowOptions
): Promise<Flow>;

export interface putFlowInstancesSettingsLoglevelsOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function putFlowInstancesSettingsLoglevels(
  client: GenesysPKCEClient,
  flowId: string,
  body: FlowLogLevelRequest,
  options?: putFlowInstancesSettingsLoglevelsOptions
): Promise<FlowSettingsResponse>;

export interface putFlowsDatatableOptions {
  expand?: string;
  signal?: AbortSignal;
}
export declare function putFlowsDatatable(
  client: GenesysPKCEClient,
  datatableId: string,
  body: DataTable,
  options?: putFlowsDatatableOptions
): Promise<DataTable>;

export interface putFlowsDatatableRowOptions {
  signal?: AbortSignal;
}
export declare function putFlowsDatatableRow(
  client: GenesysPKCEClient,
  datatableId: string,
  rowId: string,
  body: Record<string, Record<string, unknown>>,
  options?: putFlowsDatatableRowOptions
): Promise<Record<string, Record<string, unknown>>>;

export interface putFlowsInstancesSettingsLoglevelsDefaultOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function putFlowsInstancesSettingsLoglevelsDefault(
  client: GenesysPKCEClient,
  body: FlowLogLevelRequest,
  options?: putFlowsInstancesSettingsLoglevelsDefaultOptions
): Promise<FlowSettingsResponse>;

export interface putFlowsMilestoneOptions {
  signal?: AbortSignal;
}
export declare function putFlowsMilestone(
  client: GenesysPKCEClient,
  milestoneId: string,
  body: FlowMilestone,
  options?: putFlowsMilestoneOptions
): Promise<FlowMilestone>;

export interface putFlowsOutcomeOptions {
  signal?: AbortSignal;
}
export declare function putFlowsOutcome(
  client: GenesysPKCEClient,
  flowOutcomeId: string,
  body: FlowOutcome,
  options?: putFlowsOutcomeOptions
): Promise<Operation>;

