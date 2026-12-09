import type { GenesysPKCEClient } from './client.min.js';

export interface Action {
  category?: string;
  config?: ActionConfig;
  contract?: ActionContract;
  id?: string;
  integrationId?: string;
  name?: string;
  secure?: boolean;
  selfUri?: string;
  version?: number;
}

export interface ActionCertificate {
  certificate?: string;
  signingAuthority?: "DigiCert" | "Genesys";
  status?: "Current" | "Upcoming";
  type?: "Client";
}

export interface ActionCertificateListing {
  entities?: ActionCertificate[];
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

export interface ActionConfig {
  request?: RequestConfig;
  response?: ResponseConfig;
  timeoutSeconds?: number;
}

export interface ActionContract {
  input?: ActionInput;
  output?: ActionOutput;
}

export interface ActionContractInput {
  input: PostInputContract;
  output: PostOutputContract;
}

export interface ActionEntityListing {
  entities?: Action[];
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

export interface ActionInput {
  inputSchema?: JsonSchemaDocument;
  inputSchemaFlattened?: JsonSchemaDocument;
  inputSchemaUri?: string;
}

export interface ActionOutput {
  errorSchema?: JsonSchemaDocument;
  errorSchemaFlattened?: FlattenedJsonSchemaDocument;
  errorSchemaUri?: string;
  successSchema?: JsonSchemaDocument;
  successSchemaFlattened?: FlattenedJsonSchemaDocument;
  successSchemaUri?: string;
}

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface AsyncJob {
  id?: string;
  selfUri?: string;
  state?: "Running" | "Completed" | "Failed" | "Cancelled";
}

export interface AudioConnectorIntegration {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface AudioConnectorIntegrationEntityListing {
  entities?: AudioConnectorIntegration[];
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

export interface BotConnectorBot {
  botCompositeTag?: string;
  description?: string;
  id: string;
  name?: string;
  selfUri?: string;
  versions: BotConnectorBotVersion[];
}

export interface BotConnectorBotSummaryEntityListing {
  entities?: BotSummary[];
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

export interface BotConnectorBotVersion {
  intents: BotIntent[];
  supportedLanguages: string[];
  version: string;
}

export interface BotConnectorBotVersionSummaryEntityListing {
  entities?: BotVersionSummary[];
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

export interface BotExecutionConfiguration {
  botCredentials: NuanceBotCredentials;
  botId: string;
  executionHost: string;
}

export interface BotIntent {
  name: string;
  slots?: Record<string, BotSlot>;
}

export interface BotList {
  chatBots: BotConnectorBot[];
}

export interface BotSlot {
  name: string;
  type: string;
}

export interface BotSummary {
  botCompositeTag?: string;
  description?: string;
  id: string;
  name: string;
}

export interface BotVersionSummary {
  botCompositeTag?: string;
  description?: string;
  id: string;
  name: string;
  version: string;
}

export interface Category {
  name?: string;
}

export interface CategoryEntityListing {
  entities?: Category[];
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  total?: number;
}

export interface ClientApp {
  attributes?: Record<string, string>;
  config?: ClientAppConfigurationInfo;
  id?: string;
  integrationType?: IntegrationType;
  intendedState: "ENABLED" | "DISABLED" | "DELETED" | "RESTORED";
  name?: string;
  notes?: string;
  reportedState?: IntegrationStatusInfo;
  selfUri?: string;
}

export interface ClientAppConfigurationInfo {
  current?: IntegrationConfiguration;
  effective?: EffectiveConfiguration;
}

export interface ClientAppEntityListing {
  entities?: ClientApp[];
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

export interface ComplexVariableInfo {
  id: string;
  name: string;
}

export interface CreateIntegrationRequest {
  id?: string;
  integrationType: IntegrationType;
  name: string;
  selfUri?: string;
}

export interface Credential {
  credentialFields?: Record<string, string>;
  id?: string;
  name?: string;
  selfUri?: string;
  type: CredentialType;
}

export interface CredentialInfo {
  createdDate?: string;
  id?: string;
  modifiedDate?: string;
  name?: string;
  selfUri?: string;
  type?: CredentialType;
}

export interface CredentialInfoCursorListing {
  entities?: CredentialInfo[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface CredentialInfoListing {
  entities?: CredentialInfo[];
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

export interface CredentialSpecification {
  credentialTypes?: string[];
  required?: boolean;
  title?: string;
}

export interface CredentialType {
  displayOrder?: string[];
  id?: string;
  name?: string;
  properties?: Record<string, unknown>;
  required?: string[];
}

export interface Detail {
  entityId?: string;
  entityName?: string;
  errorCode?: string;
  fieldName?: string;
}

export interface DialogflowAgent {
  environments?: string[];
  id?: string;
  integration?: DomainEntityRef;
  intents?: DialogflowIntent[];
  languages?: string[];
  name?: string;
  project?: DialogflowProject;
  selfUri?: string;
}

export interface DialogflowAgentSummary {
  description?: string;
  id?: string;
  integration?: DomainEntityRef;
  name?: string;
  project?: DialogflowProject;
  selfUri?: string;
}

export interface DialogflowAgentSummaryEntityListing {
  entities?: DialogflowAgentSummary[];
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

export interface DialogflowCXAgent {
  environments?: DialogflowCXEnvironment[];
  id?: string;
  integration?: DomainEntityRef;
  languages?: string[];
  name?: string;
  project?: DialogflowCXProject;
  selfUri?: string;
}

export interface DialogflowCXAgentSummary {
  description?: string;
  id?: string;
  integration?: DomainEntityRef;
  name?: string;
  project?: DialogflowCXProject;
  selfUri?: string;
}

export interface DialogflowCXAgentSummaryEntityListing {
  entities?: DialogflowCXAgentSummary[];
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

export interface DialogflowCXEnvironment {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface DialogflowCXProject {
  id?: string;
  name?: string;
}

export interface DialogflowIntent {
  name: string;
  parameters: Record<string, DialogflowParameter>;
}

export interface DialogflowParameter {
  name: string;
  type: string;
}

export interface DialogflowProject {
  id?: string;
  name?: string;
}

export interface DomainEntityRef {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface DraftValidationResult {
  errors?: ErrorBody[];
  valid?: boolean;
}

export interface EffectiveConfiguration {
  advanced: Record<string, Record<string, unknown>>;
  credentials: Record<string, CredentialInfo>;
  name: string;
  notes: string;
  properties: Record<string, Record<string, unknown>>;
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

export interface FlattenedJsonSchemaDocument {
  arrayProperties?: string[];
  schema?: JsonSchemaDocument;
}

export interface Function {
  dateCreated?: string;
  description: string;
  handler: string;
  id?: string;
  name?: string;
  runtime: string;
  timeoutSeconds?: number;
  zipId?: string;
}

export interface FunctionConfig {
  function?: Function;
  id?: string;
  selfUri?: string;
  uploadExceptionHistory?: FunctionZipConfig[];
  zip?: FunctionZipConfig;
}

export interface FunctionRuntime {
  dateEndOfLife?: string;
  description?: string;
  name?: string;
  status?: "Available" | "Deprecated" | "Unavailable";
}

export interface FunctionZipConfig {
  dateCreated?: string;
  errorMessage?: string;
  id?: string;
  name?: string;
  requestId?: string;
  status?: "Pending" | "Transferring" | "Available" | "Unknown" | "Invalid" | "InvalidFormat" | "InvalidFile";
}

export interface HelpLink {
  description?: string;
  title?: string;
  uri?: string;
}

export interface Image {
  imageUri?: string;
  resolution?: string;
}

export interface Integration {
  attributes?: Record<string, string>;
  config?: IntegrationConfigurationInfo;
  id?: string;
  integrationType?: IntegrationType;
  intendedState: "ENABLED" | "DISABLED" | "DELETED" | "RESTORED";
  name?: string;
  notes?: string;
  reportedState?: IntegrationStatusInfo;
  selfUri?: string;
}

export interface IntegrationConfiguration {
  advanced: Record<string, unknown>;
  credentials: Record<string, CredentialInfo>;
  id?: string;
  name: string;
  notes: string;
  properties: Record<string, unknown>;
  selfUri?: string;
  version: number;
}

export interface IntegrationConfigurationInfo {
  current?: IntegrationConfiguration;
}

export interface IntegrationEntityListing {
  entities?: Integration[];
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

export interface IntegrationStatusInfo {
  code?: "ACTIVE" | "ACTIVATING" | "INACTIVE" | "DEACTIVATING" | "ERROR";
  detail?: MessageInfo;
  effective?: string;
  lastUpdated?: string;
}

export interface IntegrationType {
  category?: string;
  configAdvancedSchemaUri?: string;
  configPropertiesSchemaUri?: string;
  credentials?: Record<string, CredentialSpecification>;
  description?: string;
  faqUri?: string;
  helpLinks?: HelpLink[];
  helpUri?: string;
  id: string;
  images?: Image[];
  marketplaceUri?: string;
  maxInstances?: number;
  name?: string;
  nonInstallable?: boolean;
  privacyPolicyUri?: string;
  provider?: string;
  salesContactUri?: string;
  selfUri?: string;
  supportContactUri?: string;
  termsOfServiceUri?: string;
  userPermissions?: string[];
  vendorName?: string;
  vendorOAuthClientIds?: string[];
  vendorWebsiteUri?: string;
}

export interface IntegrationTypeEntityListing {
  entities?: IntegrationType[];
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

export interface LanguageOverride {
  engine: string;
  language: string;
  voice: string;
}

export interface LexBot {
  description?: string;
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface LexBotAlias {
  bot?: LexBot;
  botVersion?: string;
  failureReason?: string;
  id?: string;
  intents?: LexIntent[];
  language?: "en-US";
  name?: string;
  selfUri?: string;
  status: "BUILDING" | "READY" | "FAILED" | "NOT_BUILT";
}

export interface LexBotAliasEntityListing {
  entities?: LexBotAlias[];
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

export interface LexBotEntityListing {
  entities?: LexBot[];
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

export interface LexIntent {
  description?: string;
  name: string;
  slots: Record<string, LexSlot>;
  version: string;
}

export interface LexSlot {
  description?: string;
  name: string;
  priority?: number;
  type: string;
}

export interface LexV2Bot {
  botId: string;
  description?: string;
  id?: string;
  name?: string;
  region: string;
  selfUri?: string;
}

export interface LexV2BotAlias {
  aliasId: string;
  bot?: LexV2Bot;
  botVersion?: string;
  id?: string;
  intents?: LexV2Intent[];
  language?: string;
  name?: string;
  region: string;
  selfUri?: string;
  status?: "Creating" | "Available" | "Deleting" | "Failed";
}

export interface LexV2BotAliasEntityListing {
  entities?: LexV2BotAlias[];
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

export interface LexV2BotEntityListing {
  entities?: LexV2Bot[];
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

export interface LexV2Intent {
  description?: string;
  intentId: string;
  intentName: string;
  slots: Record<string, LexV2Slot>;
}

export interface LexV2Slot {
  description?: string;
  slotId: string;
  slotName: string;
  slotTypeId: string;
  type: string;
}

export interface Limit {
  key?: string;
  namespace?: string;
  value?: number;
}

export interface MessageInfo {
  localizableMessageCode?: string;
  message?: string;
  messageParams?: Record<string, string>;
  messageWithParams?: string;
}

export interface NuanceApplication {
  id: string;
  name: string;
  tag: string;
}

export interface NuanceBot {
  application: NuanceApplication;
  channels?: NuanceChannel[];
  credentials?: NuanceBotCredentials[];
  geography: NuanceGeography;
  id: string;
  integrationId: string;
  locales?: string[];
  name: string;
  nuanceEnvironment: NuanceEnvironment;
  nuanceOrganization: NuanceOrganization;
  selfUri?: string;
  transferNodes?: NuanceBotTransferNode[];
  variables?: NuanceBotVariable[];
}

export interface NuanceBotCredentials {
  appId: string;
  clientId: string;
  clientSecret?: string;
  clientSecretProvided?: boolean;
}

export interface NuanceBotEntityListing {
  entities?: NuanceBot[];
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

export interface NuanceBotLaunchSettings {
  botExecutionConfigurations: BotExecutionConfiguration[];
}

export interface NuanceBotTransferNode {
  description?: string;
  id: string;
  name: string;
  requestVariables?: NuanceBotVariable[];
  type: "End" | "Escalate";
}

export interface NuanceBotVariable {
  complexGenericVariableInfo?: ComplexVariableInfo;
  description?: string;
  id: string;
  name: string;
  reserved?: boolean;
  simpleVariableInfo?: string;
}

export interface NuanceChannel {
  color?: string;
  id: string;
  modes?: string[];
  name: string;
}

export interface NuanceEnvironment {
  environmentDesignation: string;
  executionHost?: string;
  id: string;
  name: string;
}

export interface NuanceGeography {
  id: string;
  name: string;
}

export interface NuanceOrganization {
  id: string;
  name: string;
}

export interface PostActionInput {
  category: string;
  config: ActionConfig;
  contract: ActionContractInput;
  integrationId: string;
  name: string;
  secure?: boolean;
}

export interface PostInputContract {
  inputSchema: JsonSchemaDocument;
}

export interface PostOutputContract {
  successSchema: JsonSchemaDocument;
}

export interface PublishDraftInput {
  version: number;
}

export interface RequestConfig {
  headers?: Record<string, string>;
  requestTemplate?: string;
  requestTemplateUri?: string;
  requestType?: string;
  requestUrlTemplate?: string;
}

export interface ResponseConfig {
  successTemplate?: string;
  successTemplateUri?: string;
  translationMap?: Record<string, string>;
  translationMapDefaults?: Record<string, string>;
}

export interface SttEngineEntity {
  grammarBased?: boolean;
  id?: string;
  name?: string;
  replacedBy?: AddressableEntityRef;
  selfUri?: string;
}

export interface SttEngineEntityListing {
  entities?: SttEngineEntity[];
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

export interface TestExecutionOperationResult {
  durationMs?: number;
  error?: ErrorBody;
  name?: string;
  result?: Record<string, unknown>;
  step?: number;
  success?: boolean;
}

export interface TestExecutionResult {
  durationMs?: number;
  error?: ErrorBody;
  finalResult?: Record<string, unknown>;
  operations?: TestExecutionOperationResult[];
  success?: boolean;
}

export interface TrustedCertificateInfo {
  description?: string;
  serialNumber?: string;
  signature?: string;
}

export interface TrustedCertificates {
  entities?: TrustedCertificateInfo[];
  total?: number;
}

export interface TtsEngineEntity {
  id?: string;
  isDefault?: boolean;
  isSecure?: boolean;
  languages: string[];
  name?: string;
  outputFormats: string[];
  selfUri?: string;
  voices?: TtsVoiceEntity[];
}

export interface TtsEngineEntityListing {
  entities?: TtsEngineEntity[];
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

export interface TtsSettings {
  defaultEngine: string;
  languageOverrides: LanguageOverride[];
}

export interface TtsVoiceEntity {
  displayName?: string;
  engine: TtsEngineEntity;
  gender: string;
  id?: string;
  isDefault?: boolean;
  language: string;
  name?: string;
  provider?: string;
  selfUri?: string;
  supportedModels?: string[];
  voiceType?: "Standard" | "Neural" | "Wavenet" | "Generative" | "Chirp3" | "Gemini" | "LongForm" | "Unknown";
}

export interface TtsVoiceEntityListing {
  entities?: TtsVoiceEntity[];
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

export interface UCI10n {
  name?: string;
}

export interface UCIcon {
  vector: string;
}

export interface UCThirdPartyPresence {
  dateModified?: string;
  email: string;
  message?: string;
  presence: string;
}

export interface UnifiedCommunicationsIntegration {
  badgeIcons: Record<string, UCIcon>;
  i10n: Record<string, UCI10n>;
  icon: UCIcon;
  id?: string;
  includeBadge?: boolean;
  integrationPresenceSource: "MicrosoftTeams" | "ZoomPhone" | "EightByEight" | "RingCentral";
  name?: string;
  oauthScopes?: string[];
  pbxPermission: string;
  pollIntervalSec?: number;
  polledPresence: boolean;
  selfUri?: string;
  ucIntegrationKey: AddressableEntityRef;
  userPermissions: string[];
}

export interface UnifiedCommunicationsIntegrationListing {
  entities?: UnifiedCommunicationsIntegration[];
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

export interface UpdateActionInput {
  category?: string;
  config?: ActionConfig;
  name?: string;
  version: number;
}

export interface UpdateDraftInput {
  category?: string;
  config?: ActionConfig;
  contract?: ActionContractInput;
  name?: string;
  secure?: boolean;
  version: number;
}

export interface UserApp {
  config?: UserAppConfigurationInfo;
  id?: string;
  integrationType?: IntegrationType;
  name?: string;
  selfUri?: string;
}

export interface UserAppConfigurationInfo {
  current?: IntegrationConfiguration;
  effective?: EffectiveConfiguration;
}

export interface UserAppEntityListing {
  entities?: UserApp[];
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

export interface WebhookInvocationResponse {
  invocationId: string;
}

export interface deleteIntegrationOptions {
  signal?: AbortSignal;
}
export declare function deleteIntegration(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: deleteIntegrationOptions
): Promise<Integration>;

export interface deleteIntegrationsActionOptions {
  signal?: AbortSignal;
}
export declare function deleteIntegrationsAction(
  client: GenesysPKCEClient,
  actionId: string,
  options?: deleteIntegrationsActionOptions
): Promise<void>;

export interface deleteIntegrationsActionDraftOptions {
  signal?: AbortSignal;
}
export declare function deleteIntegrationsActionDraft(
  client: GenesysPKCEClient,
  actionId: string,
  options?: deleteIntegrationsActionDraftOptions
): Promise<void>;

export interface deleteIntegrationsCredentialOptions {
  signal?: AbortSignal;
}
export declare function deleteIntegrationsCredential(
  client: GenesysPKCEClient,
  credentialId: string,
  options?: deleteIntegrationsCredentialOptions
): Promise<void>;

export interface getIntegrationOptions {
  pageSize?: number;
  pageNumber?: number;
  sortBy?: string;
  expand?: string[];
  nextPage?: string;
  previousPage?: string;
  signal?: AbortSignal;
}
export declare function getIntegration(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: getIntegrationOptions
): Promise<Integration>;

export interface getIntegrationConfigCurrentOptions {
  signal?: AbortSignal;
}
export declare function getIntegrationConfigCurrent(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: getIntegrationConfigCurrentOptions
): Promise<IntegrationConfiguration>;

export interface getIntegrationsOptions {
  pageSize?: number;
  pageNumber?: number;
  sortBy?: string;
  expand?: string[];
  nextPage?: string;
  previousPage?: string;
  ids?: string[];
  integrationType?: string;
  reportedState?: string;
  credentialId?: string;
  signal?: AbortSignal;
}
export declare function getIntegrations(
  client: GenesysPKCEClient,
  options?: getIntegrationsOptions
): Promise<IntegrationEntityListing>;

export declare function getIntegrationsAllPages(
  client: GenesysPKCEClient,
  options?: getIntegrationsOptions
): Promise<Integration[]>;

export interface getIntegrationsActionOptions {
  expand?: string;
  flatten?: boolean;
  includeConfig?: boolean;
  signal?: AbortSignal;
}
export declare function getIntegrationsAction(
  client: GenesysPKCEClient,
  actionId: string,
  options?: getIntegrationsActionOptions
): Promise<Action>;

export interface getIntegrationsActionDraftOptions {
  expand?: string;
  flatten?: boolean;
  includeConfig?: boolean;
  signal?: AbortSignal;
}
export declare function getIntegrationsActionDraft(
  client: GenesysPKCEClient,
  actionId: string,
  options?: getIntegrationsActionDraftOptions
): Promise<Action>;

export interface getIntegrationsActionDraftFunctionOptions {
  signal?: AbortSignal;
}
export declare function getIntegrationsActionDraftFunction(
  client: GenesysPKCEClient,
  actionId: string,
  options?: getIntegrationsActionDraftFunctionOptions
): Promise<FunctionConfig>;

export interface getIntegrationsActionDraftSchemaOptions {
  flatten?: boolean;
  signal?: AbortSignal;
}
export declare function getIntegrationsActionDraftSchema(
  client: GenesysPKCEClient,
  actionId: string,
  fileName: string,
  options?: getIntegrationsActionDraftSchemaOptions
): Promise<JsonSchemaDocument>;

export interface getIntegrationsActionDraftTemplateOptions {
  signal?: AbortSignal;
}
export declare function getIntegrationsActionDraftTemplate(
  client: GenesysPKCEClient,
  actionId: string,
  fileName: string,
  options?: getIntegrationsActionDraftTemplateOptions
): Promise<string>;

export interface getIntegrationsActionDraftValidationOptions {
  signal?: AbortSignal;
}
export declare function getIntegrationsActionDraftValidation(
  client: GenesysPKCEClient,
  actionId: string,
  options?: getIntegrationsActionDraftValidationOptions
): Promise<DraftValidationResult>;

export interface getIntegrationsActionFunctionOptions {
  signal?: AbortSignal;
}
export declare function getIntegrationsActionFunction(
  client: GenesysPKCEClient,
  actionId: string,
  options?: getIntegrationsActionFunctionOptions
): Promise<FunctionConfig>;

export interface getIntegrationsActionSchemaOptions {
  flatten?: boolean;
  signal?: AbortSignal;
}
export declare function getIntegrationsActionSchema(
  client: GenesysPKCEClient,
  actionId: string,
  fileName: string,
  options?: getIntegrationsActionSchemaOptions
): Promise<JsonSchemaDocument>;

export interface getIntegrationsActionTemplateOptions {
  signal?: AbortSignal;
}
export declare function getIntegrationsActionTemplate(
  client: GenesysPKCEClient,
  actionId: string,
  fileName: string,
  options?: getIntegrationsActionTemplateOptions
): Promise<string>;

export interface getIntegrationsActionsOptions {
  pageSize?: number;
  pageNumber?: number;
  nextPage?: string;
  previousPage?: string;
  sortBy?: string;
  sortOrder?: string;
  category?: string;
  name?: string;
  ids?: string;
  secure?: string;
  includeAuthActions?: string;
  includeConfig?: boolean;
  signal?: AbortSignal;
}
export declare function getIntegrationsActions(
  client: GenesysPKCEClient,
  options?: getIntegrationsActionsOptions
): Promise<ActionEntityListing>;

export declare function getIntegrationsActionsAllPages(
  client: GenesysPKCEClient,
  options?: getIntegrationsActionsOptions
): Promise<Action[]>;

export interface getIntegrationsActionsCategoriesOptions {
  pageSize?: number;
  pageNumber?: number;
  nextPage?: string;
  previousPage?: string;
  sortBy?: string;
  sortOrder?: string;
  secure?: string;
  signal?: AbortSignal;
}
export declare function getIntegrationsActionsCategories(
  client: GenesysPKCEClient,
  options?: getIntegrationsActionsCategoriesOptions
): Promise<CategoryEntityListing>;

export declare function getIntegrationsActionsCategoriesAllPages(
  client: GenesysPKCEClient,
  options?: getIntegrationsActionsCategoriesOptions
): Promise<Category[]>;

export interface getIntegrationsActionsCertificatesOptions {
  status?: string;
  type?: string;
  signal?: AbortSignal;
}
export declare function getIntegrationsActionsCertificates(
  client: GenesysPKCEClient,
  options?: getIntegrationsActionsCertificatesOptions
): Promise<ActionCertificateListing>;

export interface getIntegrationsActionsCertificatesTruststoreOptions {
  signal?: AbortSignal;
}
export declare function getIntegrationsActionsCertificatesTruststore(
  client: GenesysPKCEClient,
  options?: getIntegrationsActionsCertificatesTruststoreOptions
): Promise<TrustedCertificates>;

export interface getIntegrationsActionsDraftsOptions {
  pageSize?: number;
  pageNumber?: number;
  nextPage?: string;
  previousPage?: string;
  sortBy?: string;
  sortOrder?: string;
  category?: string;
  name?: string;
  ids?: string;
  secure?: string;
  includeAuthActions?: string;
  includeConfig?: boolean;
  signal?: AbortSignal;
}
export declare function getIntegrationsActionsDrafts(
  client: GenesysPKCEClient,
  options?: getIntegrationsActionsDraftsOptions
): Promise<ActionEntityListing>;

export declare function getIntegrationsActionsDraftsAllPages(
  client: GenesysPKCEClient,
  options?: getIntegrationsActionsDraftsOptions
): Promise<Action[]>;

export interface getIntegrationsActionsFunctionsRuntimesOptions {
  signal?: AbortSignal;
}
export declare function getIntegrationsActionsFunctionsRuntimes(
  client: GenesysPKCEClient,
  options?: getIntegrationsActionsFunctionsRuntimesOptions
): Promise<FunctionRuntime[]>;

export interface getIntegrationsBotconnectorIntegrationIdBotOptions {
  version?: string;
  signal?: AbortSignal;
}
export declare function getIntegrationsBotconnectorIntegrationIdBot(
  client: GenesysPKCEClient,
  integrationId: string,
  botId: string,
  options?: getIntegrationsBotconnectorIntegrationIdBotOptions
): Promise<BotConnectorBot>;

export interface getIntegrationsBotconnectorIntegrationIdBotVersionsOptions {
  pageNumber?: number;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getIntegrationsBotconnectorIntegrationIdBotVersions(
  client: GenesysPKCEClient,
  integrationId: string,
  botId: string,
  options?: getIntegrationsBotconnectorIntegrationIdBotVersionsOptions
): Promise<BotConnectorBotVersionSummaryEntityListing>;

export declare function getIntegrationsBotconnectorIntegrationIdBotVersionsAllPages(
  client: GenesysPKCEClient,
  integrationId: string,
  botId: string,
  options?: getIntegrationsBotconnectorIntegrationIdBotVersionsOptions
): Promise<BotVersionSummary[]>;

export interface getIntegrationsBotconnectorIntegrationIdBotsOptions {
  signal?: AbortSignal;
}
export declare function getIntegrationsBotconnectorIntegrationIdBots(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: getIntegrationsBotconnectorIntegrationIdBotsOptions
): Promise<BotList>;

export interface getIntegrationsBotconnectorIntegrationIdBotsSummariesOptions {
  pageNumber?: number;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getIntegrationsBotconnectorIntegrationIdBotsSummaries(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: getIntegrationsBotconnectorIntegrationIdBotsSummariesOptions
): Promise<BotConnectorBotSummaryEntityListing>;

export declare function getIntegrationsBotconnectorIntegrationIdBotsSummariesAllPages(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: getIntegrationsBotconnectorIntegrationIdBotsSummariesOptions
): Promise<BotSummary[]>;

export interface getIntegrationsClientappsOptions {
  pageSize?: number;
  pageNumber?: number;
  sortBy?: string;
  expand?: string[];
  nextPage?: string;
  previousPage?: string;
  signal?: AbortSignal;
}
export declare function getIntegrationsClientapps(
  client: GenesysPKCEClient,
  options?: getIntegrationsClientappsOptions
): Promise<ClientAppEntityListing>;

export declare function getIntegrationsClientappsAllPages(
  client: GenesysPKCEClient,
  options?: getIntegrationsClientappsOptions
): Promise<ClientApp[]>;

export interface getIntegrationsCredentialOptions {
  signal?: AbortSignal;
}
export declare function getIntegrationsCredential(
  client: GenesysPKCEClient,
  credentialId: string,
  options?: getIntegrationsCredentialOptions
): Promise<Credential>;

export interface getIntegrationsCredentialsOptions {
  pageNumber?: number;
  pageSize?: number;
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getIntegrationsCredentials(
  client: GenesysPKCEClient,
  options?: getIntegrationsCredentialsOptions
): Promise<CredentialInfoListing>;

/** @deprecated */
export declare function getIntegrationsCredentialsAllPages(
  client: GenesysPKCEClient,
  options?: getIntegrationsCredentialsOptions
): Promise<CredentialInfo[]>;

export interface getIntegrationsCredentialsListingOptions {
  before?: string;
  after?: string;
  pageSize?: string;
  signal?: AbortSignal;
}
export declare function getIntegrationsCredentialsListing(
  client: GenesysPKCEClient,
  options?: getIntegrationsCredentialsListingOptions
): Promise<CredentialInfoCursorListing>;

export interface getIntegrationsCredentialsTypesOptions {
  signal?: AbortSignal;
}
export declare function getIntegrationsCredentialsTypes(
  client: GenesysPKCEClient,
  options?: getIntegrationsCredentialsTypesOptions
): Promise<CredentialType[]>;

export interface getIntegrationsSpeechAudioconnectorOptions {
  pageNumber?: number;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getIntegrationsSpeechAudioconnector(
  client: GenesysPKCEClient,
  options?: getIntegrationsSpeechAudioconnectorOptions
): Promise<AudioConnectorIntegrationEntityListing>;

export declare function getIntegrationsSpeechAudioconnectorAllPages(
  client: GenesysPKCEClient,
  options?: getIntegrationsSpeechAudioconnectorOptions
): Promise<AudioConnectorIntegration[]>;

export interface getIntegrationsSpeechAudioconnectorIntegrationIdOptions {
  signal?: AbortSignal;
}
export declare function getIntegrationsSpeechAudioconnectorIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: getIntegrationsSpeechAudioconnectorIntegrationIdOptions
): Promise<AudioConnectorIntegration>;

export interface getIntegrationsSpeechDialogflowAgentOptions {
  signal?: AbortSignal;
}
export declare function getIntegrationsSpeechDialogflowAgent(
  client: GenesysPKCEClient,
  agentId: string,
  options?: getIntegrationsSpeechDialogflowAgentOptions
): Promise<DialogflowAgent>;

export interface getIntegrationsSpeechDialogflowAgentsOptions {
  pageNumber?: number;
  pageSize?: number;
  name?: string;
  signal?: AbortSignal;
}
export declare function getIntegrationsSpeechDialogflowAgents(
  client: GenesysPKCEClient,
  options?: getIntegrationsSpeechDialogflowAgentsOptions
): Promise<DialogflowAgentSummaryEntityListing>;

export declare function getIntegrationsSpeechDialogflowAgentsAllPages(
  client: GenesysPKCEClient,
  options?: getIntegrationsSpeechDialogflowAgentsOptions
): Promise<DialogflowAgentSummary[]>;

export interface getIntegrationsSpeechDialogflowcxAgentOptions {
  signal?: AbortSignal;
}
export declare function getIntegrationsSpeechDialogflowcxAgent(
  client: GenesysPKCEClient,
  agentId: string,
  options?: getIntegrationsSpeechDialogflowcxAgentOptions
): Promise<DialogflowCXAgent>;

export interface getIntegrationsSpeechDialogflowcxAgentsOptions {
  pageNumber?: number;
  pageSize?: number;
  name?: string;
  signal?: AbortSignal;
}
export declare function getIntegrationsSpeechDialogflowcxAgents(
  client: GenesysPKCEClient,
  options?: getIntegrationsSpeechDialogflowcxAgentsOptions
): Promise<DialogflowCXAgentSummaryEntityListing>;

export declare function getIntegrationsSpeechDialogflowcxAgentsAllPages(
  client: GenesysPKCEClient,
  options?: getIntegrationsSpeechDialogflowcxAgentsOptions
): Promise<DialogflowCXAgentSummary[]>;

export interface getIntegrationsSpeechLexBotAliasOptions {
  signal?: AbortSignal;
}
export declare function getIntegrationsSpeechLexBotAlias(
  client: GenesysPKCEClient,
  aliasId: string,
  options?: getIntegrationsSpeechLexBotAliasOptions
): Promise<LexBotAlias>;

export interface getIntegrationsSpeechLexBotBotIdAliasesOptions {
  pageNumber?: number;
  pageSize?: number;
  status?: string;
  name?: string;
  signal?: AbortSignal;
}
export declare function getIntegrationsSpeechLexBotBotIdAliases(
  client: GenesysPKCEClient,
  botId: string,
  options?: getIntegrationsSpeechLexBotBotIdAliasesOptions
): Promise<LexBotAliasEntityListing>;

export declare function getIntegrationsSpeechLexBotBotIdAliasesAllPages(
  client: GenesysPKCEClient,
  botId: string,
  options?: getIntegrationsSpeechLexBotBotIdAliasesOptions
): Promise<LexBotAlias[]>;

export interface getIntegrationsSpeechLexBotsOptions {
  pageNumber?: number;
  pageSize?: number;
  name?: string;
  signal?: AbortSignal;
}
export declare function getIntegrationsSpeechLexBots(
  client: GenesysPKCEClient,
  options?: getIntegrationsSpeechLexBotsOptions
): Promise<LexBotEntityListing>;

export declare function getIntegrationsSpeechLexBotsAllPages(
  client: GenesysPKCEClient,
  options?: getIntegrationsSpeechLexBotsOptions
): Promise<LexBot[]>;

export interface getIntegrationsSpeechLexv2BotAliasOptions {
  signal?: AbortSignal;
}
export declare function getIntegrationsSpeechLexv2BotAlias(
  client: GenesysPKCEClient,
  aliasId: string,
  options?: getIntegrationsSpeechLexv2BotAliasOptions
): Promise<LexV2BotAlias>;

export interface getIntegrationsSpeechLexv2BotBotIdAliasesOptions {
  pageNumber?: number;
  pageSize?: number;
  status?: string;
  name?: string;
  signal?: AbortSignal;
}
export declare function getIntegrationsSpeechLexv2BotBotIdAliases(
  client: GenesysPKCEClient,
  botId: string,
  options?: getIntegrationsSpeechLexv2BotBotIdAliasesOptions
): Promise<LexV2BotAliasEntityListing>;

export declare function getIntegrationsSpeechLexv2BotBotIdAliasesAllPages(
  client: GenesysPKCEClient,
  botId: string,
  options?: getIntegrationsSpeechLexv2BotBotIdAliasesOptions
): Promise<LexV2BotAlias[]>;

export interface getIntegrationsSpeechLexv2BotsOptions {
  pageNumber?: number;
  pageSize?: number;
  name?: string;
  signal?: AbortSignal;
}
export declare function getIntegrationsSpeechLexv2Bots(
  client: GenesysPKCEClient,
  options?: getIntegrationsSpeechLexv2BotsOptions
): Promise<LexV2BotEntityListing>;

export declare function getIntegrationsSpeechLexv2BotsAllPages(
  client: GenesysPKCEClient,
  options?: getIntegrationsSpeechLexv2BotsOptions
): Promise<LexV2Bot[]>;

export interface getIntegrationsSpeechNuanceNuanceIntegrationIdBotOptions {
  expand?: string[];
  targetChannel?: string;
  signal?: AbortSignal;
}
export declare function getIntegrationsSpeechNuanceNuanceIntegrationIdBot(
  client: GenesysPKCEClient,
  nuanceIntegrationId: string,
  botId: string,
  options?: getIntegrationsSpeechNuanceNuanceIntegrationIdBotOptions
): Promise<NuanceBot>;

export interface getIntegrationsSpeechNuanceNuanceIntegrationIdBotJobOptions {
  signal?: AbortSignal;
}
export declare function getIntegrationsSpeechNuanceNuanceIntegrationIdBotJob(
  client: GenesysPKCEClient,
  nuanceIntegrationId: string,
  botId: string,
  jobId: string,
  options?: getIntegrationsSpeechNuanceNuanceIntegrationIdBotJobOptions
): Promise<AsyncJob>;

export interface getIntegrationsSpeechNuanceNuanceIntegrationIdBotJobResultsOptions {
  signal?: AbortSignal;
}
export declare function getIntegrationsSpeechNuanceNuanceIntegrationIdBotJobResults(
  client: GenesysPKCEClient,
  nuanceIntegrationId: string,
  botId: string,
  jobId: string,
  options?: getIntegrationsSpeechNuanceNuanceIntegrationIdBotJobResultsOptions
): Promise<NuanceBot>;

export interface getIntegrationsSpeechNuanceNuanceIntegrationIdBotsOptions {
  pageNumber?: number;
  pageSize?: number;
  onlyRegisteredBots?: boolean;
  signal?: AbortSignal;
}
export declare function getIntegrationsSpeechNuanceNuanceIntegrationIdBots(
  client: GenesysPKCEClient,
  nuanceIntegrationId: string,
  options?: getIntegrationsSpeechNuanceNuanceIntegrationIdBotsOptions
): Promise<NuanceBotEntityListing>;

export declare function getIntegrationsSpeechNuanceNuanceIntegrationIdBotsAllPages(
  client: GenesysPKCEClient,
  nuanceIntegrationId: string,
  options?: getIntegrationsSpeechNuanceNuanceIntegrationIdBotsOptions
): Promise<NuanceBot[]>;

export interface getIntegrationsSpeechNuanceNuanceIntegrationIdBotsJobOptions {
  signal?: AbortSignal;
}
export declare function getIntegrationsSpeechNuanceNuanceIntegrationIdBotsJob(
  client: GenesysPKCEClient,
  nuanceIntegrationId: string,
  jobId: string,
  options?: getIntegrationsSpeechNuanceNuanceIntegrationIdBotsJobOptions
): Promise<AsyncJob>;

export interface getIntegrationsSpeechNuanceNuanceIntegrationIdBotsJobResultsOptions {
  signal?: AbortSignal;
}
export declare function getIntegrationsSpeechNuanceNuanceIntegrationIdBotsJobResults(
  client: GenesysPKCEClient,
  nuanceIntegrationId: string,
  jobId: string,
  options?: getIntegrationsSpeechNuanceNuanceIntegrationIdBotsJobResultsOptions
): Promise<NuanceBotEntityListing>;

export interface getIntegrationsSpeechSttEngineOptions {
  signal?: AbortSignal;
}
export declare function getIntegrationsSpeechSttEngine(
  client: GenesysPKCEClient,
  engineId: string,
  options?: getIntegrationsSpeechSttEngineOptions
): Promise<SttEngineEntity>;

export interface getIntegrationsSpeechSttEnginesOptions {
  pageNumber?: number;
  pageSize?: number;
  name?: string;
  signal?: AbortSignal;
}
export declare function getIntegrationsSpeechSttEngines(
  client: GenesysPKCEClient,
  options?: getIntegrationsSpeechSttEnginesOptions
): Promise<SttEngineEntityListing>;

export declare function getIntegrationsSpeechSttEnginesAllPages(
  client: GenesysPKCEClient,
  options?: getIntegrationsSpeechSttEnginesOptions
): Promise<SttEngineEntity[]>;

export interface getIntegrationsSpeechTtsEngineOptions {
  includeVoices?: boolean;
  signal?: AbortSignal;
}
export declare function getIntegrationsSpeechTtsEngine(
  client: GenesysPKCEClient,
  engineId: string,
  options?: getIntegrationsSpeechTtsEngineOptions
): Promise<TtsEngineEntity>;

export interface getIntegrationsSpeechTtsEngineVoiceOptions {
  signal?: AbortSignal;
}
export declare function getIntegrationsSpeechTtsEngineVoice(
  client: GenesysPKCEClient,
  engineId: string,
  voiceId: string,
  options?: getIntegrationsSpeechTtsEngineVoiceOptions
): Promise<TtsVoiceEntity>;

export interface getIntegrationsSpeechTtsEngineVoicesOptions {
  pageNumber?: number;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getIntegrationsSpeechTtsEngineVoices(
  client: GenesysPKCEClient,
  engineId: string,
  options?: getIntegrationsSpeechTtsEngineVoicesOptions
): Promise<TtsVoiceEntityListing>;

export declare function getIntegrationsSpeechTtsEngineVoicesAllPages(
  client: GenesysPKCEClient,
  engineId: string,
  options?: getIntegrationsSpeechTtsEngineVoicesOptions
): Promise<TtsVoiceEntity[]>;

export interface getIntegrationsSpeechTtsEnginesOptions {
  pageNumber?: number;
  pageSize?: number;
  includeVoices?: boolean;
  name?: string;
  language?: string;
  signal?: AbortSignal;
}
export declare function getIntegrationsSpeechTtsEngines(
  client: GenesysPKCEClient,
  options?: getIntegrationsSpeechTtsEnginesOptions
): Promise<TtsEngineEntityListing>;

export declare function getIntegrationsSpeechTtsEnginesAllPages(
  client: GenesysPKCEClient,
  options?: getIntegrationsSpeechTtsEnginesOptions
): Promise<TtsEngineEntity[]>;

export interface getIntegrationsSpeechTtsSettingsOptions {
  signal?: AbortSignal;
}
export declare function getIntegrationsSpeechTtsSettings(
  client: GenesysPKCEClient,
  options?: getIntegrationsSpeechTtsSettingsOptions
): Promise<TtsSettings>;

export interface getIntegrationsTypeOptions {
  signal?: AbortSignal;
}
export declare function getIntegrationsType(
  client: GenesysPKCEClient,
  typeId: string,
  options?: getIntegrationsTypeOptions
): Promise<IntegrationType>;

export interface getIntegrationsTypeConfigschemaOptions {
  signal?: AbortSignal;
}
export declare function getIntegrationsTypeConfigschema(
  client: GenesysPKCEClient,
  typeId: string,
  configType: string,
  options?: getIntegrationsTypeConfigschemaOptions
): Promise<JsonSchemaDocument>;

export interface getIntegrationsTypesOptions {
  pageSize?: number;
  pageNumber?: number;
  sortBy?: string;
  expand?: string[];
  nextPage?: string;
  previousPage?: string;
  signal?: AbortSignal;
}
export declare function getIntegrationsTypes(
  client: GenesysPKCEClient,
  options?: getIntegrationsTypesOptions
): Promise<IntegrationTypeEntityListing>;

export declare function getIntegrationsTypesAllPages(
  client: GenesysPKCEClient,
  options?: getIntegrationsTypesOptions
): Promise<IntegrationType[]>;

export interface getIntegrationsUnifiedcommunicationsClientappOptions {
  signal?: AbortSignal;
}
export declare function getIntegrationsUnifiedcommunicationsClientapp(
  client: GenesysPKCEClient,
  ucIntegrationId: string,
  options?: getIntegrationsUnifiedcommunicationsClientappOptions
): Promise<UnifiedCommunicationsIntegration>;

export interface getIntegrationsUnifiedcommunicationsClientappsOptions {
  pageSize?: number;
  pageNumber?: number;
  sortBy?: string;
  expand?: string[];
  nextPage?: string;
  previousPage?: string;
  signal?: AbortSignal;
}
export declare function getIntegrationsUnifiedcommunicationsClientapps(
  client: GenesysPKCEClient,
  options?: getIntegrationsUnifiedcommunicationsClientappsOptions
): Promise<UnifiedCommunicationsIntegrationListing>;

export declare function getIntegrationsUnifiedcommunicationsClientappsAllPages(
  client: GenesysPKCEClient,
  options?: getIntegrationsUnifiedcommunicationsClientappsOptions
): Promise<UnifiedCommunicationsIntegration[]>;

export interface getIntegrationsUserappsOptions {
  pageSize?: number;
  pageNumber?: number;
  sortBy?: string;
  expand?: string[];
  nextPage?: string;
  previousPage?: string;
  appHost?: string;
  signal?: AbortSignal;
}
export declare function getIntegrationsUserapps(
  client: GenesysPKCEClient,
  options?: getIntegrationsUserappsOptions
): Promise<UserAppEntityListing>;

export declare function getIntegrationsUserappsAllPages(
  client: GenesysPKCEClient,
  options?: getIntegrationsUserappsOptions
): Promise<UserApp[]>;

export interface patchIntegrationOptions {
  pageSize?: number;
  pageNumber?: number;
  sortBy?: string;
  expand?: string[];
  nextPage?: string;
  previousPage?: string;
  signal?: AbortSignal;
}
export declare function patchIntegration(
  client: GenesysPKCEClient,
  integrationId: string,
  body: Integration,
  options?: patchIntegrationOptions
): Promise<Integration>;

export interface patchIntegrationsActionOptions {
  signal?: AbortSignal;
}
export declare function patchIntegrationsAction(
  client: GenesysPKCEClient,
  actionId: string,
  body: UpdateActionInput,
  options?: patchIntegrationsActionOptions
): Promise<Action>;

export interface patchIntegrationsActionDraftOptions {
  signal?: AbortSignal;
}
export declare function patchIntegrationsActionDraft(
  client: GenesysPKCEClient,
  actionId: string,
  body: UpdateDraftInput,
  options?: patchIntegrationsActionDraftOptions
): Promise<Action>;

export interface postIntegrationsOptions {
  signal?: AbortSignal;
}
export declare function postIntegrations(
  client: GenesysPKCEClient,
  body: CreateIntegrationRequest,
  options?: postIntegrationsOptions
): Promise<Integration>;

export interface postIntegrationsActionDraftOptions {
  signal?: AbortSignal;
}
export declare function postIntegrationsActionDraft(
  client: GenesysPKCEClient,
  actionId: string,
  options?: postIntegrationsActionDraftOptions
): Promise<Action>;

export interface postIntegrationsActionDraftPublishOptions {
  signal?: AbortSignal;
}
export declare function postIntegrationsActionDraftPublish(
  client: GenesysPKCEClient,
  actionId: string,
  body: PublishDraftInput,
  options?: postIntegrationsActionDraftPublishOptions
): Promise<Action>;

export interface postIntegrationsActionDraftTestOptions {
  flatten?: boolean;
  signal?: AbortSignal;
}
export declare function postIntegrationsActionDraftTest(
  client: GenesysPKCEClient,
  actionId: string,
  body: Record<string, Record<string, unknown>>,
  options?: postIntegrationsActionDraftTestOptions
): Promise<TestExecutionResult>;

export interface postIntegrationsActionExecuteOptions {
  flatten?: boolean;
  signal?: AbortSignal;
}
export declare function postIntegrationsActionExecute(
  client: GenesysPKCEClient,
  actionId: string,
  body: Record<string, Record<string, unknown>>,
  options?: postIntegrationsActionExecuteOptions
): Promise<Record<string, unknown>>;

export interface postIntegrationsActionTestOptions {
  flatten?: boolean;
  signal?: AbortSignal;
}
export declare function postIntegrationsActionTest(
  client: GenesysPKCEClient,
  actionId: string,
  body: Record<string, Record<string, unknown>>,
  options?: postIntegrationsActionTestOptions
): Promise<TestExecutionResult>;

export interface postIntegrationsActionsOptions {
  signal?: AbortSignal;
}
export declare function postIntegrationsActions(
  client: GenesysPKCEClient,
  body: PostActionInput,
  options?: postIntegrationsActionsOptions
): Promise<Action>;

export interface postIntegrationsActionsDraftsOptions {
  signal?: AbortSignal;
}
export declare function postIntegrationsActionsDrafts(
  client: GenesysPKCEClient,
  body: PostActionInput,
  options?: postIntegrationsActionsDraftsOptions
): Promise<Action>;

export interface postIntegrationsCredentialsOptions {
  signal?: AbortSignal;
}
export declare function postIntegrationsCredentials(
  client: GenesysPKCEClient,
  body: Credential,
  options?: postIntegrationsCredentialsOptions
): Promise<CredentialInfo>;

export interface postIntegrationsSpeechNuanceNuanceIntegrationIdBotJobsOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function postIntegrationsSpeechNuanceNuanceIntegrationIdBotJobs(
  client: GenesysPKCEClient,
  nuanceIntegrationId: string,
  botId: string,
  body: string,
  options?: postIntegrationsSpeechNuanceNuanceIntegrationIdBotJobsOptions
): Promise<AsyncJob>;

export interface postIntegrationsSpeechNuanceNuanceIntegrationIdBotsJobsOptions {
  pageNumber?: number;
  pageSize?: number;
  onlyRegisteredBots?: boolean;
  signal?: AbortSignal;
}
export declare function postIntegrationsSpeechNuanceNuanceIntegrationIdBotsJobs(
  client: GenesysPKCEClient,
  nuanceIntegrationId: string,
  options?: postIntegrationsSpeechNuanceNuanceIntegrationIdBotsJobsOptions
): Promise<AsyncJob>;

export interface postIntegrationsSpeechNuanceNuanceIntegrationIdBotsLaunchValidateOptions {
  signal?: AbortSignal;
}
export declare function postIntegrationsSpeechNuanceNuanceIntegrationIdBotsLaunchValidate(
  client: GenesysPKCEClient,
  nuanceIntegrationId: string,
  body: BotExecutionConfiguration,
  options?: postIntegrationsSpeechNuanceNuanceIntegrationIdBotsLaunchValidateOptions
): Promise<void>;

export interface postIntegrationsWebhookEventsOptions {
  signal?: AbortSignal;
}
export declare function postIntegrationsWebhookEvents(
  client: GenesysPKCEClient,
  tokenId: string,
  body: Record<string, Record<string, unknown>>,
  options?: postIntegrationsWebhookEventsOptions
): Promise<WebhookInvocationResponse>;

export interface putIntegrationConfigCurrentOptions {
  signal?: AbortSignal;
}
export declare function putIntegrationConfigCurrent(
  client: GenesysPKCEClient,
  integrationId: string,
  body: IntegrationConfiguration,
  options?: putIntegrationConfigCurrentOptions
): Promise<IntegrationConfiguration>;

export interface putIntegrationsActionDraftFunctionOptions {
  signal?: AbortSignal;
}
export declare function putIntegrationsActionDraftFunction(
  client: GenesysPKCEClient,
  actionId: string,
  body: Function,
  options?: putIntegrationsActionDraftFunctionOptions
): Promise<FunctionConfig>;

export interface putIntegrationsBotconnectorIntegrationIdBotsOptions {
  signal?: AbortSignal;
}
export declare function putIntegrationsBotconnectorIntegrationIdBots(
  client: GenesysPKCEClient,
  integrationId: string,
  body: BotList,
  options?: putIntegrationsBotconnectorIntegrationIdBotsOptions
): Promise<void>;

export interface putIntegrationsCredentialOptions {
  signal?: AbortSignal;
}
export declare function putIntegrationsCredential(
  client: GenesysPKCEClient,
  credentialId: string,
  body: Credential,
  options?: putIntegrationsCredentialOptions
): Promise<CredentialInfo>;

export interface putIntegrationsSpeechNuanceNuanceIntegrationIdBotsLaunchSettingsOptions {
  signal?: AbortSignal;
}
export declare function putIntegrationsSpeechNuanceNuanceIntegrationIdBotsLaunchSettings(
  client: GenesysPKCEClient,
  nuanceIntegrationId: string,
  body: NuanceBotLaunchSettings,
  options?: putIntegrationsSpeechNuanceNuanceIntegrationIdBotsLaunchSettingsOptions
): Promise<void>;

export interface putIntegrationsSpeechTtsSettingsOptions {
  signal?: AbortSignal;
}
export declare function putIntegrationsSpeechTtsSettings(
  client: GenesysPKCEClient,
  body: TtsSettings,
  options?: putIntegrationsSpeechTtsSettingsOptions
): Promise<TtsSettings>;

export interface putIntegrationsUnifiedcommunicationThirdpartypresencesOptions {
  signal?: AbortSignal;
}
export declare function putIntegrationsUnifiedcommunicationThirdpartypresences(
  client: GenesysPKCEClient,
  ucIntegrationId: string,
  body: UCThirdPartyPresence[],
  options?: putIntegrationsUnifiedcommunicationThirdpartypresencesOptions
): Promise<string>;

