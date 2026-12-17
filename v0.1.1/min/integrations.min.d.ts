import type { GenesysPKCEClient } from './client.min.js';

export interface Action {
  /**
   * Category of Action
   */
  category?: string;
  /**
   * Configuration to support request and response processing
   */
  config?: ActionConfig;
  /**
   * Action contract
   */
  contract?: ActionContract;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The ID of the integration for which this action is associated
   */
  integrationId?: string;
  name?: string;
  /**
   * Indication of whether or not the action is designed to accept sensitive data
   */
  secure?: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Version of this action
   */
  version?: number;
}

/**
 * Details for an mTLS certificate
 */
export interface ActionCertificate {
  /**
   * The certificate string
   */
  certificate?: string;
  /**
   * The Signing Authority for the certificate
   * Allowed values: DigiCert, Genesys
   */
  signingAuthority?: "DigiCert" | "Genesys";
  /**
   * The certificate status
   * Allowed values: Current, Upcoming
   */
  status?: "Current" | "Upcoming";
  /**
   * The certificate type
   * Allowed values: Client
   */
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

/**
 * Defines components of the Action Config.
 */
export interface ActionConfig {
  /**
   * Configuration of outbound request.
   */
  request?: RequestConfig;
  /**
   * Configuration of response processing.
   */
  response?: ResponseConfig;
  /**
   * Optional 1-60 second timeout enforced on the execution or test of this action. This setting is invalid for Custom Authentication Actions.
   */
  timeoutSeconds?: number;
}

/**
 * This resource contains all of the schemas needed to define the inputs and outputs, of a single Action.
 */
export interface ActionContract {
  /**
   * The input required when executing this action.
   */
  input?: ActionInput;
  /**
   * The output to expect when executing this action.
   */
  output?: ActionOutput;
}

/**
 * Contract definition.
 */
export interface ActionContractInput {
  /**
   * Execution input contract
   */
  input: PostInputContract;
  /**
   * Execution output contract
   */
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

/**
 * Input requirements of Action.
 */
export interface ActionInput {
  /**
   * JSON Schema that defines the body of the request that the client (edge/architect/postman) is sending to the service, on the /execute path. If the 'flatten' query parameter is omitted or false, this field will be returned. Either inputSchema or inputSchemaFlattened will be returned, not both.
   */
  inputSchema?: JsonSchemaDocument;
  /**
   * JSON Schema that defines the body of the request that the client (edge/architect/postman) is sending to the service, on the /execute path. The schema is transformed based on Architect's flattened format. If the 'flatten' query parameter is supplied as true, this field will be returned. Either inputSchema or inputSchemaFlattened will be returned, not both.
   */
  inputSchemaFlattened?: JsonSchemaDocument;
  /**
   * The URI of the input schema
   */
  inputSchemaUri?: string;
}

/**
 * Output definition of Action.
 */
export interface ActionOutput {
  /**
   * JSON schema that defines the body of response when request is not successful. If the 'flatten' query parameter is omitted or false, this field will be returned. Either errorSchema or errorSchemaFlattened will be returned, not both.
   */
  errorSchema?: JsonSchemaDocument;
  /**
   * JSON schema that defines the body of response when request is not successful. The schema is transformed based on Architect's flattened format. If the 'flatten' query parameter is supplied as true, this field will be returned. Either errorSchema or errorSchemaFlattened will be returned, not both.
   */
  errorSchemaFlattened?: FlattenedJsonSchemaDocument;
  /**
   * URI to retrieve error schema
   */
  errorSchemaUri?: string;
  /**
   * JSON schema that defines the transformed, successful result that will be sent back to the caller. If the 'flatten' query parameter is omitted or false, this field will be returned. Either successSchema or successSchemaFlattened will be returned, not both.
   */
  successSchema?: JsonSchemaDocument;
  /**
   * JSON schema that defines the transformed, successful result that will be sent back to the caller. The schema is transformed based on Architect's flattened format. If the 'flatten' query parameter is supplied as true, this field will be returned. Either successSchema or successSchemaFlattened will be returned, not both.
   */
  successSchemaFlattened?: FlattenedJsonSchemaDocument;
  /**
   * URI to retrieve success schema
   */
  successSchemaUri?: string;
}

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface AsyncJob {
  id?: string;
  selfUri?: string;
  /**
   * Allowed values: Running, Completed, Failed, Cancelled
   */
  state?: "Running" | "Completed" | "Failed" | "Cancelled";
}

export interface AudioConnectorIntegration {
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

/**
 * A botConnector Bot Instance
 */
export interface BotConnectorBot {
  /**
   * A system-generated string that contains metadata about this bot.
   * @readonly
   */
  botCompositeTag?: string;
  /**
   * An optional description of the bot.  This can be up to 256 characters long and must be comprised of displayable characters without leading or trailing whitespace
   */
  description?: string;
  /**
   * The Botconnector Bot Id - this is configurable by the user when put
   */
  id: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * This bots versions, limit of 50 per bot
   */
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

/**
 * A version description for a botConnector bot.
 */
export interface BotConnectorBotVersion {
  /**
   * A list of potential intents this bot will return, limit of 50
   */
  intents: BotIntent[];
  /**
   * The supported languages for this bot. EG 'en-us' or 'es', etc; These language codes are W3C language identification tags (ISO 639-1 for the language name and ISO 3166 for the country code)
   */
  supportedLanguages: string[];
  /**
   * The name of the version. This can be up to 100 characters long and must be comprised of displayable characters without leading or trailing whitespace
   */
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

/**
 * Model for setting the launch configuration for a Nuance bot available to Genesys Cloud
 */
export interface BotExecutionConfiguration {
  /**
   * The bot's launch credentials
   */
  botCredentials: NuanceBotCredentials;
  /**
   * The Nuance bot ID
   */
  botId: string;
  /**
   * The hostname to use when contacting Nuance to execute this bot
   */
  executionHost: string;
}

/**
 * A botConnector's bot intention
 */
export interface BotIntent {
  /**
   * The name of this intent.  This can be up to 100 characters long and must be comprised of displayable characters without leading or trailing whitespace
   */
  name: string;
  /**
   * Optional returned data values associated with this intent, limit of 50.
   */
  slots?: Record<string, BotSlot>;
}

/**
 * A list of BotConnectorBots
 */
export interface BotList {
  /**
   * A list of botConnector Bots. Max 50
   */
  chatBots: BotConnectorBot[];
}

/**
 * Description of a data value returned from an intent
 */
export interface BotSlot {
  /**
   * The name of the slot. This can be up to 100 characters long and must be comprised of displayable characters without leading or trailing whitespace
   */
  name: string;
  /**
   * The data type of the slot string, integer, decimal, duration, boolean, currency, datetime or the xxxCollection versions of those types
   */
  type: string;
}

/**
 * A summary description for a botConnector bot
 */
export interface BotSummary {
  /**
   * A system-generated string that contains metadata about this bot.
   * @readonly
   */
  botCompositeTag?: string;
  /**
   * An optional description of the bot.
   */
  description?: string;
  /**
   * The id of the bot.
   */
  id: string;
  /**
   * The name of the bot.
   */
  name: string;
}

/**
 * A version summary for a botConnector bot.
 */
export interface BotVersionSummary {
  /**
   * A system-generated string that contains metadata about this bot.
   * @readonly
   */
  botCompositeTag?: string;
  /**
   * An optional description of the bot.
   */
  description?: string;
  /**
   * The id of the bot.
   */
  id: string;
  /**
   * The name of the bot.
   */
  name: string;
  /**
   * The name of the version.
   */
  version: string;
}

/**
 * List of available Action categories.
 */
export interface Category {
  /**
   * Category name
   */
  name?: string;
}

export interface CategoryEntityListing {
  entities?: Category[];
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  total?: number;
}

/**
 * Details for a ClientApp
 */
export interface ClientApp {
  /**
   * Read-only attributes for the integration.
   * @readonly
   */
  attributes?: Record<string, string>;
  /**
   * Configuration information for the integration.
   * @readonly
   */
  config?: ClientAppConfigurationInfo;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Type of the integration
   * @readonly
   */
  integrationType?: IntegrationType;
  /**
   * Configured state of the integration.
   * Allowed values: ENABLED, DISABLED, DELETED, RESTORED
   */
  intendedState: "ENABLED" | "DISABLED" | "DELETED" | "RESTORED";
  /**
   * The name of the integration, used to distinguish this integration from others of the same type.
   * @readonly
   */
  name?: string;
  /**
   * Notes about the integration.
   * @readonly
   */
  notes?: string;
  /**
   * Last reported status of the integration.
   * @readonly
   */
  reportedState?: IntegrationStatusInfo;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

/**
 * Configuration information for the integration
 */
export interface ClientAppConfigurationInfo {
  /**
   * The current, active configuration for the integration.
   * @readonly
   */
  current?: IntegrationConfiguration;
  /**
   * The effective configuration for the app, containing the integration specific configuration along with overrides specified in the integration type.
   * @readonly
   */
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

/**
 * Variable type information about a complex type from the bot's definition
 */
export interface ComplexVariableInfo {
  /**
   * The variable type ID
   */
  id: string;
  /**
   * The variable type display name
   */
  name: string;
}

/**
 * Details for an Integration
 */
export interface CreateIntegrationRequest {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Type of the integration to create.
   */
  integrationType: IntegrationType;
  /**
   * The name of the integration, used to distinguish this integration from others of the same type.
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface Credential {
  credentialFields?: Record<string, string>;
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
   * The type of credential.
   */
  type: CredentialType;
}

export interface CredentialInfo {
  /**
   * Date the credentials were created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  createdDate?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Date credentials were last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  modifiedDate?: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Type of the credentials.
   */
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

/**
 * Specifies the requirements for a credential that can be provided for configuring an integration
 */
export interface CredentialSpecification {
  /**
   * List of acceptable credential types that can be provided for this credential.
   * @readonly
   */
  credentialTypes?: string[];
  /**
   * Indicates if the credential must be provided in order for the integration configuration to be valid.
   * @readonly
   */
  required?: boolean;
  /**
   * Title describing the usage for this credential.
   * @readonly
   */
  title?: string;
}

export interface CredentialType {
  /**
   * Order in which properties should be displayed in the UI.
   * @readonly
   */
  displayOrder?: string[];
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * Properties describing credentials of this type.
   * @readonly
   */
  properties?: Record<string, unknown>;
  /**
   * Properties that are required fields.
   * @readonly
   */
  required?: string[];
}

export interface Detail {
  entityId?: string;
  entityName?: string;
  errorCode?: string;
  fieldName?: string;
}

export interface DialogflowAgent {
  /**
   * Available environments for this agent
   */
  environments?: string[];
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The Integration this Dialogflow agent was referenced from.
   */
  integration?: DomainEntityRef;
  /**
   * An array of Intents associated with this agent
   */
  intents?: DialogflowIntent[];
  /**
   * The supported languages of the Dialogflow agent
   */
  languages?: string[];
  name?: string;
  /**
   * The project this Dialogflow agent belongs to
   */
  project?: DialogflowProject;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface DialogflowAgentSummary {
  /**
   * A description of the Dialogflow agent.
   */
  description?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The Integration this Dialogflow agent was referenced from.
   */
  integration?: DomainEntityRef;
  name?: string;
  /**
   * The project this Dialogflow agent belongs to.
   */
  project?: DialogflowProject;
  /**
   * The URI for this object
   * @readonly
   */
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
  /**
   * Available environments for this CX agent.
   */
  environments?: DialogflowCXEnvironment[];
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The Integration this Dialogflow CX agent was referenced from.
   */
  integration?: DomainEntityRef;
  /**
   * The supported languages of the Dialogflow CX agent.  Each value will be a language code in the country-locale format. e.g. en-us, es-us, fr-ca, etc.
   */
  languages?: string[];
  name?: string;
  /**
   * The project this Dialogflow CX agent belongs to.
   */
  project?: DialogflowCXProject;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface DialogflowCXAgentSummary {
  /**
   * A description of the Dialogflow CX agent.
   */
  description?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The Integration this Dialogflow CX agent was referenced from.
   */
  integration?: DomainEntityRef;
  name?: string;
  /**
   * The project this Dialogflow CX agent belongs to.
   */
  project?: DialogflowCXProject;
  /**
   * The URI for this object
   * @readonly
   */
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

export interface DialogflowCXProject {
  id?: string;
  name?: string;
}

export interface DialogflowIntent {
  /**
   * The intent name
   */
  name: string;
  /**
   * An object mapping parameter names to Parameter objects
   */
  parameters: Record<string, DialogflowParameter>;
}

export interface DialogflowParameter {
  /**
   * The parameter name
   */
  name: string;
  /**
   * The parameter type
   */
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

/**
 * Validation results
 */
export interface DraftValidationResult {
  /**
   * List of errors causing validation failure
   */
  errors?: ErrorBody[];
  /**
   * Indicates if configuration is valid
   */
  valid?: boolean;
}

/**
 * Effective Configuration for an ClientApp. This is comprised of the integration specific configuration along with overrides specified in the integration type.
 */
export interface EffectiveConfiguration {
  /**
   * Advanced configuration described by the schema in the advancedSchemaUri field.
   */
  advanced: Record<string, Record<string, unknown>>;
  /**
   * Credentials required by the integration. The required keys are indicated in the credentials property of the Integration Type
   */
  credentials: Record<string, CredentialInfo>;
  /**
   * The name of the integration, used to distinguish this integration from others of the same type.
   */
  name: string;
  /**
   * Notes about the integration.
   */
  notes: string;
  /**
   * Key-value configuration settings described by the schema in the propertiesSchemaUri field.
   */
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

/**
 * JSON schema that defines the transformed result that will be sent back to the caller. The schema is transformed based on Architect's flattened format. If the 'flatten' query parameter is supplied as true, this field will be returned.
 */
export interface FlattenedJsonSchemaDocument {
  /**
   * Properties in the original document that were arrays
   */
  arrayProperties?: string[];
  schema?: JsonSchemaDocument;
}

/**
 * Action function settings.
 */
export interface Function {
  /**
   * Date and time function was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Description of the function. Limit 255 characters.
   */
  description: string;
  /**
   * Handler entry point into zip file to execute function. Should be path within upload function package to the invocation module without language extension, followed by a period and then exported invocation method name. e.g. 'src/index.handler'
   */
  handler: string;
  /**
   * Function identifier.
   * @readonly
   */
  id?: string;
  /**
   * Function name. This is automatically created based on the Action Id.
   * @readonly
   */
  name?: string;
  /**
   * Runtime required for execution. Valid runtimes change over time as versions are deprecated. Use /api/v2/integrations/actions/functions/runtimes for current list.
   */
  runtime: string;
  /**
   * Execution timeout to apply to function. Value is in seconds. Range allowed 1 to 15. Default value 15 seconds.
   * Minimum: 1
   * Maximum: 15
   */
  timeoutSeconds?: number;
  /**
   * Zip file identifier.
   * @readonly
   */
  zipId?: string;
}

/**
 * Current action function configuration and zip upload configuration.
 */
export interface FunctionConfig {
  /**
   * Function configuration.
   * @readonly
   */
  function?: Function;
  /**
   * Action identifier.
   * @readonly
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * History of failed zip upload file configuration including their state and error messages. Contains no more than last ten failures.
   * @readonly
   */
  uploadExceptionHistory?: FunctionZipConfig[];
  /**
   * Zip file configuration and state.
   * @readonly
   */
  zip?: FunctionZipConfig;
}

/**
 * Action function runtime.
 */
export interface FunctionRuntime {
  /**
   * Optional end of life date. Present if the status is Deprecated. Date represents when support for runtime can no longer be guaranteed. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   * @readonly
   */
  dateEndOfLife?: string;
  /**
   * Description of function runtime.
   * @readonly
   */
  description?: string;
  /**
   * Name of the function runtime.
   * @readonly
   */
  name?: string;
  /**
   * Availability status of runtime
   * Allowed values: Available, Deprecated, Unavailable
   * @readonly
   */
  status?: "Available" | "Deprecated" | "Unavailable";
}

/**
 * Action function zip file upload settings and state.
 */
export interface FunctionZipConfig {
  /**
   * Date and time zip record was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Error message if upload failed.
   * @readonly
   */
  errorMessage?: string;
  /**
   * Zip file Identifier
   * @readonly
   */
  id?: string;
  /**
   * Zip file name
   * @readonly
   */
  name?: string;
  /**
   * Upload request id used for zip upload
   * @readonly
   */
  requestId?: string;
  /**
   * Status of zip upload.
   * Allowed values: Pending, Transferring, Available, Unknown, Invalid, InvalidFormat, InvalidFile
   * @readonly
   */
  status?: "Pending" | "Transferring" | "Available" | "Unknown" | "Invalid" | "InvalidFormat" | "InvalidFile";
}

/**
 * Link to a help or support resource
 */
export interface HelpLink {
  /**
   * Description of the document or resource
   * @readonly
   */
  description?: string;
  /**
   * Link text of the resource
   * @readonly
   */
  title?: string;
  /**
   * URI of the help resource
   * @readonly
   */
  uri?: string;
}

export interface Image {
  imageUri?: string;
  /**
   * Height and/or width of image. ex: 640x480 or x128
   */
  resolution?: string;
}

/**
 * Details for an Integration
 */
export interface Integration {
  /**
   * Read-only attributes for the integration.
   * @readonly
   */
  attributes?: Record<string, string>;
  /**
   * Configuration information for the integration.
   * @readonly
   */
  config?: IntegrationConfigurationInfo;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Type of the integration
   * @readonly
   */
  integrationType?: IntegrationType;
  /**
   * Configured state of the integration.
   * Allowed values: ENABLED, DISABLED, DELETED, RESTORED
   */
  intendedState: "ENABLED" | "DISABLED" | "DELETED" | "RESTORED";
  /**
   * The name of the integration, used to distinguish this integration from others of the same type.
   * @readonly
   */
  name?: string;
  /**
   * Notes about the integration.
   * @readonly
   */
  notes?: string;
  /**
   * Last reported status of the integration.
   * @readonly
   */
  reportedState?: IntegrationStatusInfo;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

/**
 * Configuration for an Integration
 */
export interface IntegrationConfiguration {
  /**
   * Advanced configuration described by the schema in the advancedSchemaUri field.
   */
  advanced: Record<string, unknown>;
  /**
   * Credentials required by the integration. The required keys are indicated in the credentials property of the Integration Type
   */
  credentials: Record<string, CredentialInfo>;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The name of the integration, used to distinguish this integration from others of the same type.
   */
  name: string;
  /**
   * Notes about the integration.
   */
  notes: string;
  /**
   * Key-value configuration settings described by the schema in the propertiesSchemaUri field.
   */
  properties: Record<string, unknown>;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Version number required for updates.
   */
  version: number;
}

/**
 * Configuration information for the integration
 */
export interface IntegrationConfigurationInfo {
  /**
   * The current, active configuration for the integration.
   * @readonly
   */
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

/**
 * Status information for an Integration.
 */
export interface IntegrationStatusInfo {
  /**
   * Machine-readable status as reported by the integration.
   * Allowed values: ACTIVE, ACTIVATING, INACTIVE, DEACTIVATING, ERROR
   * @readonly
   */
  code?: "ACTIVE" | "ACTIVATING" | "INACTIVE" | "DEACTIVATING" | "ERROR";
  /**
   * Localizable status details for the integration.
   * @readonly
   */
  detail?: MessageInfo;
  /**
   * Localized, human-readable, effective status of the integration.
   * @readonly
   */
  effective?: string;
  /**
   * Date and time (in UTC) when the integration status (i.e. the code field) was last updated. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  lastUpdated?: string;
}

/**
 * Descriptor for a type of Integration.
 */
export interface IntegrationType {
  /**
   * Category describing the integration type.
   * @readonly
   */
  category?: string;
  /**
   * URI of the schema describing the advanced JSON document needed to configure an integration of this type.
   * @readonly
   */
  configAdvancedSchemaUri?: string;
  /**
   * URI of the schema describing the key-value properties needed to configure an integration of this type.
   * @readonly
   */
  configPropertiesSchemaUri?: string;
  /**
   * Map of credentials for integrations of this type. The key is the name of a credential that can be provided in the credentials property of the integration configuration.
   * @readonly
   */
  credentials?: Record<string, CredentialSpecification>;
  /**
   * Description of the integration type.
   * @readonly
   */
  description?: string;
  /**
   * URI of frequently asked questions about the integration type
   * @readonly
   */
  faqUri?: string;
  /**
   * List of links to additional help resources
   * @readonly
   */
  helpLinks?: HelpLink[];
  /**
   * URI of a page with more information about the integration type
   * @readonly
   */
  helpUri?: string;
  /**
   * The ID of the integration type.
   */
  id: string;
  /**
   * Collection of logos.
   * @readonly
   */
  images?: Image[];
  /**
   * URI of the marketplace listing for this integration type
   * @readonly
   */
  marketplaceUri?: string;
  /**
   * The maximum number of integration instances allowable for this integration type
   * @readonly
   */
  maxInstances?: number;
  name?: string;
  /**
   * Indicates if the integration type is installable or not.
   * @readonly
   */
  nonInstallable?: boolean;
  /**
   * URI of a privacy policy for users of the integration type
   * @readonly
   */
  privacyPolicyUri?: string;
  /**
   * PureCloud provider of the integration type.
   * @readonly
   */
  provider?: string;
  /**
   * URI for vendor sales information
   * @readonly
   */
  salesContactUri?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * URI for vendor support
   * @readonly
   */
  supportContactUri?: string;
  /**
   * URI of a page with terms and conditions for the integration type
   * @readonly
   */
  termsOfServiceUri?: string;
  /**
   * List of permissions required to permit user access to the integration type.
   * @readonly
   */
  userPermissions?: string[];
  /**
   * Name of the vendor of this integration type
   * @readonly
   */
  vendorName?: string;
  /**
   * List of OAuth Client IDs that must be authorized when the integration is created.
   * @readonly
   */
  vendorOAuthClientIds?: string[];
  /**
   * URI of the vendor's website
   * @readonly
   */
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

export interface LanguageOverride {
  /**
   * The ID of the TTS engine to use for this language override
   */
  engine: string;
  /**
   * The language code of the language being overridden
   */
  language: string;
  /**
   * The ID of the voice to use for this language override. The voice must be supported by the chosen engine.
   */
  voice: string;
}

export interface LexBot {
  /**
   * A description of the Lex bot
   */
  description?: string;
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

export interface LexBotAlias {
  /**
   * The Lex bot this is an alias for
   */
  bot?: LexBot;
  /**
   * The version of the Lex bot this alias points at
   */
  botVersion?: string;
  /**
   * If the status is FAILED, Amazon Lex explains why it failed to build the bot
   */
  failureReason?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * An array of Intents associated with this bot alias
   */
  intents?: LexIntent[];
  /**
   * The target language of the Lex bot
   * Allowed values: en-US
   */
  language?: "en-US";
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the Lex bot alias
   * Allowed values: BUILDING, READY, FAILED, NOT_BUILT
   */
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
  /**
   * A description of the intent
   */
  description?: string;
  /**
   * The intent name
   */
  name: string;
  /**
   * An object mapping slot names to Slot objects
   */
  slots: Record<string, LexSlot>;
  /**
   * The intent version
   */
  version: string;
}

export interface LexSlot {
  /**
   * The slot description
   */
  description?: string;
  /**
   * The slot name
   */
  name: string;
  /**
   * The priority of the slot
   */
  priority?: number;
  /**
   * The slot type
   */
  type: string;
}

export interface LexV2Bot {
  /**
   * Lex V2 bot Id
   */
  botId: string;
  /**
   * A description of the Lex V2 bot
   */
  description?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * A region of the Lex V2 bot
   */
  region: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface LexV2BotAlias {
  /**
   * The Lex V2 bot alias Id
   */
  aliasId: string;
  /**
   * The Lex V2 bot this is an alias for
   */
  bot?: LexV2Bot;
  /**
   * The version of the Lex V2 bot this alias points at
   */
  botVersion?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * An array of Intents associated with this bot alias
   */
  intents?: LexV2Intent[];
  /**
   * The target language of the Lex V2 bot
   */
  language?: string;
  name?: string;
  /**
   * The Lex V2 bot region
   */
  region: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the Lex V2 bot alias
   * Allowed values: Creating, Available, Deleting, Failed
   */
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
  /**
   * A description of the intent
   */
  description?: string;
  /**
   * The intent id
   */
  intentId: string;
  /**
   * The intent name
   */
  intentName: string;
  /**
   * An object mapping slot names to Slot objects
   */
  slots: Record<string, LexV2Slot>;
}

export interface LexV2Slot {
  /**
   * The slot description
   */
  description?: string;
  /**
   * The slot id
   */
  slotId: string;
  /**
   * The slot name
   */
  slotName: string;
  /**
   * The slot type id
   */
  slotTypeId: string;
  /**
   * The slot type
   */
  type: string;
}

export interface Limit {
  key?: string;
  /**
   * Allowed values: agent.assistant, agentic.intent.classifier, agentic.virtual.agents, ai.inference, analytics.agents, analytics.alerting, analytics.data.extraction, analytics, analytics.realtime, analytics.reporting.settings, anomaly.detection, architect, audiohook, audiohook.monitor, audit, auth.api, authorization, automation.testing, bots, bots.voice, business.rules, callback, case.management, cobrowse, content.management, conversation, copilot, dataactions, datatables, directory, dsar, email, employee.engagement, event.orchestration, external.contacts, external.events.data.ingestion, gamification, gcv, gdpr, groups, guides, historical.adherence, infrastructureascode, integrations, intent.miner, internal.messaging, journey, knowledge, language.understanding, learning, limit.registry, marketplace, mcp.analytics.aggregates, mcp, media.communications, messaging, micro.frontend, multi.org, notifications, onboarding, organization.notice, outbound, platform.api, predictive.routing, presence, quality, recording, response.management, routing, scim, screen.monitoring, sda, search, secondary.automation.testing, skills, social.media, speech.and.text.analytics, speech.integration, supportability, task.management, telephony.configuration, usage, users, users.rules, video, voice.transcription, web.deployments, web.messaging, webchat, webhooks, workforce.management.adherence, workforce.management.agent.availability, workforce.management.forecast, workforce.management, workforce.management.scheduling.preferences, workforce.management.self.schedule, workforce.management.shift.trading, system
   */
  namespace?: string;
  value?: number;
}

export interface MessageInfo {
  /**
   * Key that can be used to localize the message.
   */
  localizableMessageCode?: string;
  /**
   * Description of the message.
   */
  message?: string;
  /**
   * Map with fields for variable replacement.
   */
  messageParams?: Record<string, string>;
  /**
   * Message with template fields for variable replacement.
   */
  messageWithParams?: string;
}

/**
 * Model for a Nuance bot application
 */
export interface NuanceApplication {
  /**
   * The application ID
   */
  id: string;
  /**
   * The application name
   */
  name: string;
  /**
   * The application Tag
   */
  tag: string;
}

/**
 * Model for a Nuance bot
 */
export interface NuanceBot {
  /**
   * The Application for this bot
   */
  application: NuanceApplication;
  /**
   * List of channels associated with this Nuance bot.
   */
  channels?: NuanceChannel[];
  /**
   * client ID/Secret objects for the credentials that execute this Nuance bot
   */
  credentials?: NuanceBotCredentials[];
  /**
   * The Geography of the Nuance bot
   */
  geography: NuanceGeography;
  /**
   * Nuance bot Id
   */
  id: string;
  /**
   * The Integration Id for this bot
   */
  integrationId: string;
  /**
   * List of locales associated with this Nuance bot.  Generally in the ISO format such as 'en-US'
   */
  locales?: string[];
  /**
   * Nuance bot name
   */
  name: string;
  /**
   * The environment of the Nuance bot
   */
  nuanceEnvironment: NuanceEnvironment;
  /**
   * The Nuance Organization for this bot
   */
  nuanceOrganization: NuanceOrganization;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * List of transferNodes in this Nuance bot.  When querying, use the 'expand=transferNodes' query param to populate this value
   */
  transferNodes?: NuanceBotTransferNode[];
  /**
   * List of available variables in this Nuance bot.  When querying, use the 'expand=variables' query param to populate this value
   */
  variables?: NuanceBotVariable[];
}

/**
 * Model for a Nuance bot credentials
 */
export interface NuanceBotCredentials {
  /**
   * The application ID
   */
  appId: string;
  /**
   * The credentials client ID
   */
  clientId: string;
  /**
   * The credentials client secret
   */
  clientSecret?: string;
  /**
   * True if the credentials secret is set (but not returned due to security reasons)
   */
  clientSecretProvided?: boolean;
}

/**
 * Model for a paged listing of Nuance bots
 */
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

/**
 * Model for setting the launch configuration for Nuance bots available to Genesys Cloud
 */
export interface NuanceBotLaunchSettings {
  /**
   * The list of Nuance bots that are configured as available to the Genesys Cloud system
   */
  botExecutionConfigurations: BotExecutionConfiguration[];
}

/**
 * Model for a Nuance bot transfer node
 */
export interface NuanceBotTransferNode {
  /**
   * The transfer node description
   */
  description?: string;
  /**
   * The transfer node ID
   */
  id: string;
  /**
   * The transfer node name
   */
  name: string;
  /**
   * List of variables associated with this transfer node
   */
  requestVariables?: NuanceBotVariable[];
  /**
   * The transfer node type
   * Allowed values: End, Escalate
   */
  type: "End" | "Escalate";
}

/**
 * Model for a Nuance bot variable
 */
export interface NuanceBotVariable {
  /**
   * The type information for this variable
   */
  complexGenericVariableInfo?: ComplexVariableInfo;
  /**
   * The variable description
   */
  description?: string;
  /**
   * The variable ID
   */
  id: string;
  /**
   * The variable display name
   */
  name: string;
  /**
   * True if the variable is a reserved variable
   */
  reserved?: boolean;
  /**
   * The type information for this variable
   */
  simpleVariableInfo?: string;
}

/**
 * Model for a Nuance channel
 */
export interface NuanceChannel {
  /**
   * The Channel Color
   */
  color?: string;
  /**
   * The channel ID
   */
  id: string;
  /**
   * Supported Channel Modes
   */
  modes?: string[];
  /**
   * The channel name
   */
  name: string;
}

/**
 * Model for a Nuance bot environment
 */
export interface NuanceEnvironment {
  /**
   * The environment type, usually a value like SANDBOX or PRODUCTION
   */
  environmentDesignation: string;
  /**
   * The host used to execute this bot, similar to 'api.nuance.com:443'
   */
  executionHost?: string;
  /**
   * The environment ID
   */
  id: string;
  /**
   * The environment name
   */
  name: string;
}

/**
 * Model for a Nuance bot geography
 */
export interface NuanceGeography {
  /**
   * The geography ID
   */
  id: string;
  /**
   * The geography name
   */
  name: string;
}

/**
 * Model for a Nuance bot organization
 */
export interface NuanceOrganization {
  /**
   * The organization ID
   */
  id: string;
  /**
   * The organization name
   */
  name: string;
}

/**
 * Definition of an Action to be created or updated.
 */
export interface PostActionInput {
  /**
   * Category of action, Can be up to 256 characters long
   */
  category: string;
  /**
   * Configuration to support request and response processing
   */
  config: ActionConfig;
  /**
   * Action contract
   */
  contract: ActionContractInput;
  /**
   * The ID of the integration this action is associated to
   */
  integrationId: string;
  /**
   * Name of action, Can be up to 256 characters long
   */
  name: string;
  /**
   * Indication of whether or not the action is designed to accept sensitive data
   */
  secure?: boolean;
}

/**
 * The schemas defining all of the expected requests/inputs.
 */
export interface PostInputContract {
  /**
   * JSON Schema that defines the body of the request that the client (edge/architect/postman) is sending to the service, on the /execute path.
   */
  inputSchema: JsonSchemaDocument;
}

/**
 * The schemas defining all of the expected responses/outputs.
 */
export interface PostOutputContract {
  /**
   * JSON schema that defines the transformed, successful result that will be sent back to the caller.
   */
  successSchema: JsonSchemaDocument;
}

/**
 * Draft to be published
 */
export interface PublishDraftInput {
  /**
   * The current draft version.
   */
  version: number;
}

/**
 * Defines response components of the Action Request.
 */
export interface RequestConfig {
  /**
   * Headers to include in request in (Header Name, Value) pairs.
   */
  headers?: Record<string, string>;
  /**
   * Velocity template to define request body sent to 3rd party service.
   */
  requestTemplate?: string;
  /**
   * URI to retrieve requestTemplate
   */
  requestTemplateUri?: string;
  /**
   * HTTP method to use for request
   */
  requestType?: string;
  /**
   * URL that may include placeholders for requests to 3rd party service. This value is read only for Function Integrations and will be set when a draft is created.
   */
  requestUrlTemplate?: string;
}

/**
 * Defines response components of the Action Request.
 */
export interface ResponseConfig {
  /**
   * Velocity template to build response to return from Action.
   */
  successTemplate?: string;
  /**
   * URI to retrieve success template.
   */
  successTemplateUri?: string;
  /**
   * Map 'attribute name' and 'JSON path' pairs used to extract data from REST response.
   */
  translationMap?: Record<string, string>;
  /**
   * Map 'attribute name' and 'default value' pairs used as fallback values if JSON path extraction fails for specified key.
   */
  translationMapDefaults?: Record<string, string>;
}

export interface SttEngineEntity {
  /**
   * The STT engine is intended to be used for Grammars
   */
  grammarBased?: boolean;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * If this STT engine has been deprecated, the STT engine that should be used as a replacement
   */
  replacedBy?: AddressableEntityRef;
  /**
   * The URI for this object
   * @readonly
   */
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
  /**
   * Time in milliseconds taken to execute this step
   */
  durationMs?: number;
  /**
   * Error that occurred during the operation
   */
  error?: ErrorBody;
  /**
   * Name of the operation performed
   */
  name?: string;
  /**
   * The result of the operation
   */
  result?: Record<string, unknown>;
  /**
   * The step number to indicate the order in which the operation was performed
   */
  step?: number;
  /**
   * Indicated whether or not the operation was successful
   */
  success?: boolean;
}

export interface TestExecutionResult {
  /**
   * Total time in milliseconds taken to execute the test
   */
  durationMs?: number;
  /**
   * The final error encountered during the test that resulted in test failure
   */
  error?: ErrorBody;
  /**
   * The final result of the test. This is the response that would be returned during normal action execution
   */
  finalResult?: Record<string, unknown>;
  /**
   * Execution operations performed as part of the test
   */
  operations?: TestExecutionOperationResult[];
  /**
   * Indicates whether or not the test was a success
   */
  success?: boolean;
}

export interface TrustedCertificateInfo {
  /**
   * The description of the certificate
   */
  description?: string;
  /**
   * The serial number of the certificate
   */
  serialNumber?: string;
  /**
   * The signature of the certificate
   */
  signature?: string;
}

/**
 * Information about trusted certificates
 */
export interface TrustedCertificates {
  /**
   * The list of trusted certificates
   */
  entities?: TrustedCertificateInfo[];
  /**
   * The total number of trusted certificates
   */
  total?: number;
}

export interface TtsEngineEntity {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The TTS engine is the global default engine
   */
  isDefault?: boolean;
  /**
   * The TTS engine can be used in a secure call flow
   */
  isSecure?: boolean;
  /**
   * The set of languages the TTS engine supports
   */
  languages: string[];
  name?: string;
  /**
   * The set of output formats the TTS engine can produce
   */
  outputFormats: string[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The set of voices the TTS engine supports
   */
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
  /**
   * ID of the global default TTS engine
   */
  defaultEngine: string;
  /**
   * The list of default overrides for specific languages
   */
  languageOverrides: LanguageOverride[];
}

export interface TtsVoiceEntity {
  /**
   * The display name of the TTS voice
   */
  displayName?: string;
  /**
   * Ths TTS engine this voice belongs to
   */
  engine: TtsEngineEntity;
  /**
   * The gender of the TTS voice
   */
  gender: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The voice is the default voice for its language
   */
  isDefault?: boolean;
  /**
   * The language supported by the TTS voice
   */
  language: string;
  name?: string;
  /**
   * The provider of the TTS voice
   */
  provider?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The models supported by the TTS voice
   */
  supportedModels?: string[];
  /**
   * The type of the TTS voice
   * Allowed values: Standard, Neural, Wavenet, Generative, Chirp3, Gemini, LongForm, Unknown
   */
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
  /**
   * vector
   * @readonly
   */
  vector: string;
}

/**
 * Update a Genesys Cloud user's presence from a given 3rd-party integration
 */
export interface UCThirdPartyPresence {
  /**
   * ISO 8601 timestamp of presence value change.
   */
  dateModified?: string;
  /**
   * Primary Email address of the associated Genesys Cloud user.
   */
  email: string;
  /**
   * Integration presence message.
   */
  message?: string;
  /**
   * Integration presence value.
   */
  presence: string;
}

/**
 * UC Integration UI configuration data
 */
export interface UnifiedCommunicationsIntegration {
  /**
   * badgeIcon
   * @readonly
   */
  badgeIcons: Record<string, UCIcon>;
  /**
   * i10n
   * @readonly
   */
  i10n: Record<string, UCI10n>;
  /**
   * icon
   * @readonly
   */
  icon: UCIcon;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * includeBadge
   * @readonly
   */
  includeBadge?: boolean;
  /**
   * integrationPresenceType
   * Allowed values: MicrosoftTeams, ZoomPhone, EightByEight, RingCentral
   * @readonly
   */
  integrationPresenceSource: "MicrosoftTeams" | "ZoomPhone" | "EightByEight" | "RingCentral";
  name?: string;
  oauthScopes?: string[];
  /**
   * pbxPermission
   * @readonly
   */
  pbxPermission: string;
  /**
   * pollIntervalSec
   * @readonly
   */
  pollIntervalSec?: number;
  /**
   * polledPresence
   * @readonly
   */
  polledPresence: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * ucIntegrationKey
   * @readonly
   */
  ucIntegrationKey: AddressableEntityRef;
  /**
   * userPermissions
   * @readonly
   */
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
  /**
   * Category of action, Can be up to 256 characters long
   */
  category?: string;
  /**
   * Configuration to support request and response processing
   */
  config?: ActionConfig;
  /**
   * Name of action, Can be up to 256 characters long
   */
  name?: string;
  /**
   * Version of this action
   */
  version: number;
}

/**
 * Definition of an Action Draft to be created or updated.
 */
export interface UpdateDraftInput {
  /**
   * Category of action, Can be up to 256 characters long
   */
  category?: string;
  /**
   * Configuration to support request and response processing
   */
  config?: ActionConfig;
  /**
   * Action contract
   */
  contract?: ActionContractInput;
  /**
   * Name of action, Can be up to 256 characters long
   */
  name?: string;
  /**
   * Indication of whether or not the action is designed to accept sensitive data
   */
  secure?: boolean;
  /**
   * Version of current Draft
   */
  version: number;
}

/**
 * Details for a UserApp
 */
export interface UserApp {
  config?: UserAppConfigurationInfo;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Integration Type for the userApp
   * @readonly
   */
  integrationType?: IntegrationType;
  /**
   * The name of the userApp, used to distinguish this userApp from others of the same type.
   * @readonly
   */
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

/**
 * Configuration information for the integration
 */
export interface UserAppConfigurationInfo {
  /**
   * The current, active configuration for the integration.
   * @readonly
   */
  current?: IntegrationConfiguration;
  /**
   * The effective configuration for the app, containing the integration specific configuration along with overrides specified in the integration type.
   * @readonly
   */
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
  /**
   * The id of the Webhook Invocation
   */
  invocationId: string;
}

/** Options for {@link deleteIntegration}. */
export interface deleteIntegrationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteIntegration calls the DELETE /api/v2/integrations/{integrationId} endpoint. Delete integration.
 */
export declare function deleteIntegration(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: deleteIntegrationOptions
): Promise<Integration>;

/** Options for {@link deleteIntegrationsAction}. */
export interface deleteIntegrationsActionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteIntegrationsAction calls the DELETE /api/v2/integrations/actions/{actionId} endpoint. Delete an Action
 */
export declare function deleteIntegrationsAction(
  client: GenesysPKCEClient,
  actionId: string,
  options?: deleteIntegrationsActionOptions
): Promise<void>;

/** Options for {@link deleteIntegrationsActionDraft}. */
export interface deleteIntegrationsActionDraftOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteIntegrationsActionDraft calls the DELETE /api/v2/integrations/actions/{actionId}/draft endpoint. Delete a Draft
 */
export declare function deleteIntegrationsActionDraft(
  client: GenesysPKCEClient,
  actionId: string,
  options?: deleteIntegrationsActionDraftOptions
): Promise<void>;

/** Options for {@link deleteIntegrationsCredential}. */
export interface deleteIntegrationsCredentialOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteIntegrationsCredential calls the DELETE /api/v2/integrations/credentials/{credentialId} endpoint. Delete a set of credentials
 */
export declare function deleteIntegrationsCredential(
  client: GenesysPKCEClient,
  credentialId: string,
  options?: deleteIntegrationsCredentialOptions
): Promise<void>;

/** Options for {@link getIntegration}. */
export interface getIntegrationOptions {
  /**
   * The total page size requested
   * Default: 25
   */
  pageSize?: number;
  /**
   * The page number requested
   * Default: 1
   */
  pageNumber?: number;
  /**
   * variable name requested to sort by
   */
  sortBy?: string;
  /**
   * variable name requested by expand list
   */
  expand?: string[];
  /**
   * next page token
   */
  nextPage?: string;
  /**
   * Previous page token
   */
  previousPage?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegration calls the GET /api/v2/integrations/{integrationId} endpoint. Get integration.
 */
export declare function getIntegration(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: getIntegrationOptions
): Promise<Integration>;

/** Options for {@link getIntegrationConfigCurrent}. */
export interface getIntegrationConfigCurrentOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationConfigCurrent calls the GET /api/v2/integrations/{integrationId}/config/current endpoint. Get integration configuration.
 */
export declare function getIntegrationConfigCurrent(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: getIntegrationConfigCurrentOptions
): Promise<IntegrationConfiguration>;

/** Options for {@link getIntegrations}. */
export interface getIntegrationsOptions {
  /**
   * The total page size requested
   * Default: 25
   */
  pageSize?: number;
  /**
   * The page number requested
   * Default: 1
   */
  pageNumber?: number;
  /**
   * variable name requested to sort by
   */
  sortBy?: string;
  /**
   * variable name requested by expand list
   */
  expand?: string[];
  /**
   * next page token
   */
  nextPage?: string;
  /**
   * Previous page token
   */
  previousPage?: string;
  /**
   * Comma-separated list of integration IDs to filter by (max 100)
   */
  ids?: string[];
  /**
   * Filter integrations by integration type ID
   */
  integrationType?: string;
  /**
   * Filter integrations by reported state (case-insensitive)
   * Allowed values: ACTIVE, ACTIVATING, INACTIVE, DEACTIVATING, ERROR
   */
  reportedState?: "ACTIVE" | "ACTIVATING" | "INACTIVE" | "DEACTIVATING" | "ERROR";
  /**
   * Filter integrations by credential ID
   */
  credentialId?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrations calls the GET /api/v2/integrations endpoint. List integrations
 */
export declare function getIntegrations(
  client: GenesysPKCEClient,
  options?: getIntegrationsOptions
): Promise<IntegrationEntityListing>;

/**
 * getIntegrationsAllPages calls the GET /api/v2/integrations endpoint for every page and returns all entities. List integrations
 */
export declare function getIntegrationsAllPages(
  client: GenesysPKCEClient,
  options?: getIntegrationsOptions
): Promise<Integration[]>;

/** Options for {@link getIntegrationsAction}. */
export interface getIntegrationsActionOptions {
  /**
   * Indicates a field in the response which should be expanded.
   * Allowed values: contract
   */
  expand?: "contract";
  /**
   * Indicates the response should be reformatted, based on Architect's flattening format.
   * Allowed values: true, false
   * Default: false
   */
  flatten?: boolean;
  /**
   * Return config in response.
   * Allowed values: true, false
   * Default: false
   */
  includeConfig?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsAction calls the GET /api/v2/integrations/actions/{actionId} endpoint. Retrieves a single Action matching id.
 */
export declare function getIntegrationsAction(
  client: GenesysPKCEClient,
  actionId: string,
  options?: getIntegrationsActionOptions
): Promise<Action>;

/** Options for {@link getIntegrationsActionDraft}. */
export interface getIntegrationsActionDraftOptions {
  /**
   * Indicates a field in the response which should be expanded.
   * Allowed values: contract
   */
  expand?: "contract";
  /**
   * Indicates the response should be reformatted, based on Architect's flattening format.
   * Allowed values: true, false
   * Default: false
   */
  flatten?: boolean;
  /**
   * Return config in response.
   * Allowed values: true, false
   * Default: false
   */
  includeConfig?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsActionDraft calls the GET /api/v2/integrations/actions/{actionId}/draft endpoint. Retrieve a Draft
 */
export declare function getIntegrationsActionDraft(
  client: GenesysPKCEClient,
  actionId: string,
  options?: getIntegrationsActionDraftOptions
): Promise<Action>;

/** Options for {@link getIntegrationsActionDraftFunction}. */
export interface getIntegrationsActionDraftFunctionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsActionDraftFunction calls the GET /api/v2/integrations/actions/{actionId}/draft/function endpoint. Get draft function settings for Action
 */
export declare function getIntegrationsActionDraftFunction(
  client: GenesysPKCEClient,
  actionId: string,
  options?: getIntegrationsActionDraftFunctionOptions
): Promise<FunctionConfig>;

/** Options for {@link getIntegrationsActionDraftSchema}. */
export interface getIntegrationsActionDraftSchemaOptions {
  /**
   * Indicates the response should be reformatted, based on Architect's flattening format.
   * Default: false
   */
  flatten?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsActionDraftSchema calls the GET /api/v2/integrations/actions/{actionId}/draft/schemas/{fileName} endpoint. Retrieve schema for a Draft based on filename.
 */
export declare function getIntegrationsActionDraftSchema(
  client: GenesysPKCEClient,
  actionId: string,
  fileName: string,
  options?: getIntegrationsActionDraftSchemaOptions
): Promise<JsonSchemaDocument>;

/** Options for {@link getIntegrationsActionDraftTemplate}. */
export interface getIntegrationsActionDraftTemplateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsActionDraftTemplate calls the GET /api/v2/integrations/actions/{actionId}/draft/templates/{fileName} endpoint. Retrieve templates for a Draft based on filename.
 */
export declare function getIntegrationsActionDraftTemplate(
  client: GenesysPKCEClient,
  actionId: string,
  fileName: string,
  options?: getIntegrationsActionDraftTemplateOptions
): Promise<string>;

/** Options for {@link getIntegrationsActionDraftValidation}. */
export interface getIntegrationsActionDraftValidationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsActionDraftValidation calls the GET /api/v2/integrations/actions/{actionId}/draft/validation endpoint. Validate current Draft configuration.
 */
export declare function getIntegrationsActionDraftValidation(
  client: GenesysPKCEClient,
  actionId: string,
  options?: getIntegrationsActionDraftValidationOptions
): Promise<DraftValidationResult>;

/** Options for {@link getIntegrationsActionFunction}. */
export interface getIntegrationsActionFunctionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsActionFunction calls the GET /api/v2/integrations/actions/{actionId}/function endpoint. Get published function settings for Action
 */
export declare function getIntegrationsActionFunction(
  client: GenesysPKCEClient,
  actionId: string,
  options?: getIntegrationsActionFunctionOptions
): Promise<FunctionConfig>;

/** Options for {@link getIntegrationsActionSchema}. */
export interface getIntegrationsActionSchemaOptions {
  /**
   * Indicates the response should be reformatted, based on Architect's flattening format.
   * Default: false
   */
  flatten?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsActionSchema calls the GET /api/v2/integrations/actions/{actionId}/schemas/{fileName} endpoint. Retrieve schema for an action based on filename.
 */
export declare function getIntegrationsActionSchema(
  client: GenesysPKCEClient,
  actionId: string,
  fileName: string,
  options?: getIntegrationsActionSchemaOptions
): Promise<JsonSchemaDocument>;

/** Options for {@link getIntegrationsActionTemplate}. */
export interface getIntegrationsActionTemplateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsActionTemplate calls the GET /api/v2/integrations/actions/{actionId}/templates/{fileName} endpoint. Retrieve text of templates for an action based on filename.
 */
export declare function getIntegrationsActionTemplate(
  client: GenesysPKCEClient,
  actionId: string,
  fileName: string,
  options?: getIntegrationsActionTemplateOptions
): Promise<string>;

/** Options for {@link getIntegrationsActions}. */
export interface getIntegrationsActionsOptions {
  /**
   * The total page size requested
   * Default: 25
   */
  pageSize?: number;
  /**
   * The page number requested
   * Default: 1
   */
  pageNumber?: number;
  /**
   * next page token
   */
  nextPage?: string;
  /**
   * Previous page token
   */
  previousPage?: string;
  /**
   * Root level field name to sort on.
   */
  sortBy?: string;
  /**
   * Direction to sort 'sortBy' field.
   * Allowed values: ASC, DESC
   * Default: asc
   */
  sortOrder?: "ASC" | "DESC";
  /**
   * Filter by category name.
   */
  category?: string;
  /**
   * Filter by partial or complete action name.
   */
  name?: string;
  /**
   * Filter by action Id. Can be a comma separated list to request multiple actions.  Limit of 50 Ids.
   */
  ids?: string;
  /**
   * Filter based on 'secure' configuration option. True will only return actions marked as secure. False will return only non-secure actions. Do not use filter if you want all Actions.
   * Allowed values: true, false
   */
  secure?: "true" | "false";
  /**
   * Whether or not to include authentication actions in the response. These actions are not directly executable. Some integrations create them and will run them as needed to refresh authentication information for other actions.
   * Allowed values: true, false
   * Default: false
   */
  includeAuthActions?: "true" | "false";
  /**
   * Return config in response.
   * Allowed values: true, false
   * Default: false
   */
  includeConfig?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsActions calls the GET /api/v2/integrations/actions endpoint. Retrieves all actions associated with filters passed in via query param.
 */
export declare function getIntegrationsActions(
  client: GenesysPKCEClient,
  options?: getIntegrationsActionsOptions
): Promise<ActionEntityListing>;

/**
 * getIntegrationsActionsAllPages calls the GET /api/v2/integrations/actions endpoint for every page and returns all entities. Retrieves all actions associated with filters passed in via query param.
 */
export declare function getIntegrationsActionsAllPages(
  client: GenesysPKCEClient,
  options?: getIntegrationsActionsOptions
): Promise<Action[]>;

/** Options for {@link getIntegrationsActionsCategories}. */
export interface getIntegrationsActionsCategoriesOptions {
  /**
   * The total page size requested
   * Default: 25
   */
  pageSize?: number;
  /**
   * The page number requested
   * Default: 1
   */
  pageNumber?: number;
  /**
   * next page token
   */
  nextPage?: string;
  /**
   * Previous page token
   */
  previousPage?: string;
  /**
   * Root level field name to sort on.  Only 'name' is supported on this endpoint.
   */
  sortBy?: string;
  /**
   * Direction to sort 'sortBy' field.
   * Allowed values: ASC, DESC
   * Default: asc
   */
  sortOrder?: "ASC" | "DESC";
  /**
   * Filter to only include secure actions. True will only include actions marked secured. False will include only unsecure actions. Do not use filter if you want all Actions.
   * Allowed values: true, false
   */
  secure?: "true" | "false";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsActionsCategories calls the GET /api/v2/integrations/actions/categories endpoint. Retrieves all categories of available Actions
 */
export declare function getIntegrationsActionsCategories(
  client: GenesysPKCEClient,
  options?: getIntegrationsActionsCategoriesOptions
): Promise<CategoryEntityListing>;

/**
 * getIntegrationsActionsCategoriesAllPages calls the GET /api/v2/integrations/actions/categories endpoint for every page and returns all entities. Retrieves all categories of available Actions
 */
export declare function getIntegrationsActionsCategoriesAllPages(
  client: GenesysPKCEClient,
  options?: getIntegrationsActionsCategoriesOptions
): Promise<Category[]>;

/** Options for {@link getIntegrationsActionsCertificates}. */
export interface getIntegrationsActionsCertificatesOptions {
  /**
   * Indicates the validity of the certificate in question.
   * Allowed values: Current, Upcoming
   */
  status?: "Current" | "Upcoming";
  /**
   * Indicates the type of the certificate.
   * Allowed values: Client
   */
  type?: "Client";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsActionsCertificates calls the GET /api/v2/integrations/actions/certificates endpoint. Retrieves the available mTLS client certificates in use. This endpoint will return inconsistent results while a certificate rotation is in progress.
 */
export declare function getIntegrationsActionsCertificates(
  client: GenesysPKCEClient,
  options?: getIntegrationsActionsCertificatesOptions
): Promise<ActionCertificateListing>;

/** Options for {@link getIntegrationsActionsCertificatesTruststore}. */
export interface getIntegrationsActionsCertificatesTruststoreOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsActionsCertificatesTruststore calls the GET /api/v2/integrations/actions/certificates/truststore endpoint. Retrieves basic info about trusted root CA certificates
 */
export declare function getIntegrationsActionsCertificatesTruststore(
  client: GenesysPKCEClient,
  options?: getIntegrationsActionsCertificatesTruststoreOptions
): Promise<TrustedCertificates>;

/** Options for {@link getIntegrationsActionsDrafts}. */
export interface getIntegrationsActionsDraftsOptions {
  /**
   * The total page size requested
   * Default: 25
   */
  pageSize?: number;
  /**
   * The page number requested
   * Default: 1
   */
  pageNumber?: number;
  /**
   * next page token
   */
  nextPage?: string;
  /**
   * Previous page token
   */
  previousPage?: string;
  /**
   * Root level field name to sort on.
   */
  sortBy?: string;
  /**
   * Direction to sort 'sortBy' field.
   * Allowed values: ASC, DESC
   * Default: asc
   */
  sortOrder?: "ASC" | "DESC";
  /**
   * Filter by category name.
   */
  category?: string;
  /**
   * Filter by partial or complete action name.
   */
  name?: string;
  /**
   * Filter by action Id. Can be a comma separated list to request multiple actions.  Limit of 50 Ids.
   */
  ids?: string;
  /**
   * Filter based on 'secure' configuration option. True will only return actions marked as secure. False will return only non-secure actions. Do not use filter if you want all Actions.
   * Allowed values: true, false
   */
  secure?: "true" | "false";
  /**
   * Whether or not to include authentication actions in the response. These actions are not directly executable. Some integrations create them and will run them as needed to refresh authentication information for other actions.
   * Allowed values: true, false
   * Default: false
   */
  includeAuthActions?: "true" | "false";
  /**
   * Return config in response.
   * Allowed values: true, false
   * Default: false
   */
  includeConfig?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsActionsDrafts calls the GET /api/v2/integrations/actions/drafts endpoint. Retrieves all action drafts associated with the filters passed in via query param.
 */
export declare function getIntegrationsActionsDrafts(
  client: GenesysPKCEClient,
  options?: getIntegrationsActionsDraftsOptions
): Promise<ActionEntityListing>;

/**
 * getIntegrationsActionsDraftsAllPages calls the GET /api/v2/integrations/actions/drafts endpoint for every page and returns all entities. Retrieves all action drafts associated with the filters passed in via query param.
 */
export declare function getIntegrationsActionsDraftsAllPages(
  client: GenesysPKCEClient,
  options?: getIntegrationsActionsDraftsOptions
): Promise<Action[]>;

/** Options for {@link getIntegrationsActionsFunctionsRuntimes}. */
export interface getIntegrationsActionsFunctionsRuntimesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsActionsFunctionsRuntimes calls the GET /api/v2/integrations/actions/functions/runtimes endpoint. Get action function settings for Action
 */
export declare function getIntegrationsActionsFunctionsRuntimes(
  client: GenesysPKCEClient,
  options?: getIntegrationsActionsFunctionsRuntimesOptions
): Promise<FunctionRuntime[]>;

/** Options for {@link getIntegrationsBotconnectorIntegrationIdBot}. */
export interface getIntegrationsBotconnectorIntegrationIdBotOptions {
  /**
   * Specific Version
   */
  version?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsBotconnectorIntegrationIdBot calls the GET /api/v2/integrations/botconnector/{integrationId}/bots/{botId} endpoint. Get a specific botConnector bot, plus versions, for this integration
 */
export declare function getIntegrationsBotconnectorIntegrationIdBot(
  client: GenesysPKCEClient,
  integrationId: string,
  botId: string,
  options?: getIntegrationsBotconnectorIntegrationIdBotOptions
): Promise<BotConnectorBot>;

/** Options for {@link getIntegrationsBotconnectorIntegrationIdBotVersions}. */
export interface getIntegrationsBotconnectorIntegrationIdBotVersionsOptions {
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
 * getIntegrationsBotconnectorIntegrationIdBotVersions calls the GET /api/v2/integrations/botconnector/{integrationId}/bots/{botId}/versions endpoint. Get a list of bot versions for a bot
 */
export declare function getIntegrationsBotconnectorIntegrationIdBotVersions(
  client: GenesysPKCEClient,
  integrationId: string,
  botId: string,
  options?: getIntegrationsBotconnectorIntegrationIdBotVersionsOptions
): Promise<BotConnectorBotVersionSummaryEntityListing>;

/**
 * getIntegrationsBotconnectorIntegrationIdBotVersionsAllPages calls the GET /api/v2/integrations/botconnector/{integrationId}/bots/{botId}/versions endpoint for every page and returns all entities. Get a list of bot versions for a bot
 */
export declare function getIntegrationsBotconnectorIntegrationIdBotVersionsAllPages(
  client: GenesysPKCEClient,
  integrationId: string,
  botId: string,
  options?: getIntegrationsBotconnectorIntegrationIdBotVersionsOptions
): Promise<BotVersionSummary[]>;

/** Options for {@link getIntegrationsBotconnectorIntegrationIdBots}. */
export interface getIntegrationsBotconnectorIntegrationIdBotsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsBotconnectorIntegrationIdBots calls the GET /api/v2/integrations/botconnector/{integrationId}/bots endpoint. Get a list of botConnector bots for this integration
 */
export declare function getIntegrationsBotconnectorIntegrationIdBots(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: getIntegrationsBotconnectorIntegrationIdBotsOptions
): Promise<BotList>;

/** Options for {@link getIntegrationsBotconnectorIntegrationIdBotsSummaries}. */
export interface getIntegrationsBotconnectorIntegrationIdBotsSummariesOptions {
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
 * getIntegrationsBotconnectorIntegrationIdBotsSummaries calls the GET /api/v2/integrations/botconnector/{integrationId}/bots/summaries endpoint. Get a summary list of botConnector bots for this integration
 */
export declare function getIntegrationsBotconnectorIntegrationIdBotsSummaries(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: getIntegrationsBotconnectorIntegrationIdBotsSummariesOptions
): Promise<BotConnectorBotSummaryEntityListing>;

/**
 * getIntegrationsBotconnectorIntegrationIdBotsSummariesAllPages calls the GET /api/v2/integrations/botconnector/{integrationId}/bots/summaries endpoint for every page and returns all entities. Get a summary list of botConnector bots for this integration
 */
export declare function getIntegrationsBotconnectorIntegrationIdBotsSummariesAllPages(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: getIntegrationsBotconnectorIntegrationIdBotsSummariesOptions
): Promise<BotSummary[]>;

/** Options for {@link getIntegrationsClientapps}. */
export interface getIntegrationsClientappsOptions {
  /**
   * The total page size requested
   * Default: 25
   */
  pageSize?: number;
  /**
   * The page number requested
   * Default: 1
   */
  pageNumber?: number;
  /**
   * variable name requested to sort by
   */
  sortBy?: string;
  /**
   * variable name requested by expand list
   */
  expand?: string[];
  /**
   * next page token
   */
  nextPage?: string;
  /**
   * Previous page token
   */
  previousPage?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsClientapps calls the GET /api/v2/integrations/clientapps endpoint. List permitted client app integrations for the logged in user
 */
export declare function getIntegrationsClientapps(
  client: GenesysPKCEClient,
  options?: getIntegrationsClientappsOptions
): Promise<ClientAppEntityListing>;

/**
 * getIntegrationsClientappsAllPages calls the GET /api/v2/integrations/clientapps endpoint for every page and returns all entities. List permitted client app integrations for the logged in user
 */
export declare function getIntegrationsClientappsAllPages(
  client: GenesysPKCEClient,
  options?: getIntegrationsClientappsOptions
): Promise<ClientApp[]>;

/** Options for {@link getIntegrationsCredential}. */
export interface getIntegrationsCredentialOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsCredential calls the GET /api/v2/integrations/credentials/{credentialId} endpoint. Get a single credential with sensitive fields redacted
 */
export declare function getIntegrationsCredential(
  client: GenesysPKCEClient,
  credentialId: string,
  options?: getIntegrationsCredentialOptions
): Promise<Credential>;

/** Options for {@link getIntegrationsCredentials}. */
export interface getIntegrationsCredentialsOptions {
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
 * getIntegrationsCredentials calls the GET /api/v2/integrations/credentials endpoint. List multiple sets of credentials
 * 
 * This endpoint is deprecated. Please see the Listing API (GET /api/v2/integrations/credentials/listing)
 * @deprecated
 */
export declare function getIntegrationsCredentials(
  client: GenesysPKCEClient,
  options?: getIntegrationsCredentialsOptions
): Promise<CredentialInfoListing>;

/**
 * getIntegrationsCredentialsAllPages calls the GET /api/v2/integrations/credentials endpoint for every page and returns all entities. List multiple sets of credentials
 * 
 * This endpoint is deprecated. Please see the Listing API (GET /api/v2/integrations/credentials/listing)
 * @deprecated
 */
export declare function getIntegrationsCredentialsAllPages(
  client: GenesysPKCEClient,
  options?: getIntegrationsCredentialsOptions
): Promise<CredentialInfo[]>;

/** Options for {@link getIntegrationsCredentialsListing}. */
export interface getIntegrationsCredentialsListingOptions {
  /**
   * The cursor that points to the start of the set of entities that has been returned.
   */
  before?: string;
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /**
   * Number of entities to return. Maximum of 200.
   */
  pageSize?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsCredentialsListing calls the GET /api/v2/integrations/credentials/listing endpoint. List multiple sets of credentials using cursor-based paging
 */
export declare function getIntegrationsCredentialsListing(
  client: GenesysPKCEClient,
  options?: getIntegrationsCredentialsListingOptions
): Promise<CredentialInfoCursorListing>;

/** Options for {@link getIntegrationsCredentialsTypes}. */
export interface getIntegrationsCredentialsTypesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsCredentialsTypes calls the GET /api/v2/integrations/credentials/types endpoint. List all credential types
 */
export declare function getIntegrationsCredentialsTypes(
  client: GenesysPKCEClient,
  options?: getIntegrationsCredentialsTypesOptions
): Promise<CredentialType[]>;

/** Options for {@link getIntegrationsSpeechAudioconnector}. */
export interface getIntegrationsSpeechAudioconnectorOptions {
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
 * getIntegrationsSpeechAudioconnector calls the GET /api/v2/integrations/speech/audioconnector endpoint. Get a list of Audio Connector integrations
 */
export declare function getIntegrationsSpeechAudioconnector(
  client: GenesysPKCEClient,
  options?: getIntegrationsSpeechAudioconnectorOptions
): Promise<AudioConnectorIntegrationEntityListing>;

/**
 * getIntegrationsSpeechAudioconnectorAllPages calls the GET /api/v2/integrations/speech/audioconnector endpoint for every page and returns all entities. Get a list of Audio Connector integrations
 */
export declare function getIntegrationsSpeechAudioconnectorAllPages(
  client: GenesysPKCEClient,
  options?: getIntegrationsSpeechAudioconnectorOptions
): Promise<AudioConnectorIntegration[]>;

/** Options for {@link getIntegrationsSpeechAudioconnectorIntegrationId}. */
export interface getIntegrationsSpeechAudioconnectorIntegrationIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsSpeechAudioconnectorIntegrationId calls the GET /api/v2/integrations/speech/audioconnector/{integrationId} endpoint. Get an Audio Connector integration
 */
export declare function getIntegrationsSpeechAudioconnectorIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: getIntegrationsSpeechAudioconnectorIntegrationIdOptions
): Promise<AudioConnectorIntegration>;

/** Options for {@link getIntegrationsSpeechDialogflowAgent}. */
export interface getIntegrationsSpeechDialogflowAgentOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsSpeechDialogflowAgent calls the GET /api/v2/integrations/speech/dialogflow/agents/{agentId} endpoint. Get details about a Dialogflow agent
 */
export declare function getIntegrationsSpeechDialogflowAgent(
  client: GenesysPKCEClient,
  agentId: string,
  options?: getIntegrationsSpeechDialogflowAgentOptions
): Promise<DialogflowAgent>;

/** Options for {@link getIntegrationsSpeechDialogflowAgents}. */
export interface getIntegrationsSpeechDialogflowAgentsOptions {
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
   * Filter on agent name
   */
  name?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsSpeechDialogflowAgents calls the GET /api/v2/integrations/speech/dialogflow/agents endpoint. Get a list of Dialogflow agents in the customers' Google accounts
 */
export declare function getIntegrationsSpeechDialogflowAgents(
  client: GenesysPKCEClient,
  options?: getIntegrationsSpeechDialogflowAgentsOptions
): Promise<DialogflowAgentSummaryEntityListing>;

/**
 * getIntegrationsSpeechDialogflowAgentsAllPages calls the GET /api/v2/integrations/speech/dialogflow/agents endpoint for every page and returns all entities. Get a list of Dialogflow agents in the customers' Google accounts
 */
export declare function getIntegrationsSpeechDialogflowAgentsAllPages(
  client: GenesysPKCEClient,
  options?: getIntegrationsSpeechDialogflowAgentsOptions
): Promise<DialogflowAgentSummary[]>;

/** Options for {@link getIntegrationsSpeechDialogflowcxAgent}. */
export interface getIntegrationsSpeechDialogflowcxAgentOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsSpeechDialogflowcxAgent calls the GET /api/v2/integrations/speech/dialogflowcx/agents/{agentId} endpoint. Get details about a Dialogflow CX agent
 */
export declare function getIntegrationsSpeechDialogflowcxAgent(
  client: GenesysPKCEClient,
  agentId: string,
  options?: getIntegrationsSpeechDialogflowcxAgentOptions
): Promise<DialogflowCXAgent>;

/** Options for {@link getIntegrationsSpeechDialogflowcxAgents}. */
export interface getIntegrationsSpeechDialogflowcxAgentsOptions {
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
   * Filter on agent name
   */
  name?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsSpeechDialogflowcxAgents calls the GET /api/v2/integrations/speech/dialogflowcx/agents endpoint. Get a list of Dialogflow CX agents in the customers' Google accounts
 */
export declare function getIntegrationsSpeechDialogflowcxAgents(
  client: GenesysPKCEClient,
  options?: getIntegrationsSpeechDialogflowcxAgentsOptions
): Promise<DialogflowCXAgentSummaryEntityListing>;

/**
 * getIntegrationsSpeechDialogflowcxAgentsAllPages calls the GET /api/v2/integrations/speech/dialogflowcx/agents endpoint for every page and returns all entities. Get a list of Dialogflow CX agents in the customers' Google accounts
 */
export declare function getIntegrationsSpeechDialogflowcxAgentsAllPages(
  client: GenesysPKCEClient,
  options?: getIntegrationsSpeechDialogflowcxAgentsOptions
): Promise<DialogflowCXAgentSummary[]>;

/** Options for {@link getIntegrationsSpeechLexBotAlias}. */
export interface getIntegrationsSpeechLexBotAliasOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsSpeechLexBotAlias calls the GET /api/v2/integrations/speech/lex/bot/alias/{aliasId} endpoint. Get details about a Lex bot alias
 */
export declare function getIntegrationsSpeechLexBotAlias(
  client: GenesysPKCEClient,
  aliasId: string,
  options?: getIntegrationsSpeechLexBotAliasOptions
): Promise<LexBotAlias>;

/** Options for {@link getIntegrationsSpeechLexBotBotIdAliases}. */
export interface getIntegrationsSpeechLexBotBotIdAliasesOptions {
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
   * Filter on alias status
   * Allowed values: READY, FAILED, BUILDING, NOT_BUILT
   */
  status?: "READY" | "FAILED" | "BUILDING" | "NOT_BUILT";
  /**
   * Filter on alias name
   */
  name?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsSpeechLexBotBotIdAliases calls the GET /api/v2/integrations/speech/lex/bot/{botId}/aliases endpoint. Get a list of aliases for a bot in the customer's AWS accounts
 */
export declare function getIntegrationsSpeechLexBotBotIdAliases(
  client: GenesysPKCEClient,
  botId: string,
  options?: getIntegrationsSpeechLexBotBotIdAliasesOptions
): Promise<LexBotAliasEntityListing>;

/**
 * getIntegrationsSpeechLexBotBotIdAliasesAllPages calls the GET /api/v2/integrations/speech/lex/bot/{botId}/aliases endpoint for every page and returns all entities. Get a list of aliases for a bot in the customer's AWS accounts
 */
export declare function getIntegrationsSpeechLexBotBotIdAliasesAllPages(
  client: GenesysPKCEClient,
  botId: string,
  options?: getIntegrationsSpeechLexBotBotIdAliasesOptions
): Promise<LexBotAlias[]>;

/** Options for {@link getIntegrationsSpeechLexBots}. */
export interface getIntegrationsSpeechLexBotsOptions {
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
   * Filter on bot name
   */
  name?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsSpeechLexBots calls the GET /api/v2/integrations/speech/lex/bots endpoint. Get a list of Lex bots in the customers' AWS accounts
 */
export declare function getIntegrationsSpeechLexBots(
  client: GenesysPKCEClient,
  options?: getIntegrationsSpeechLexBotsOptions
): Promise<LexBotEntityListing>;

/**
 * getIntegrationsSpeechLexBotsAllPages calls the GET /api/v2/integrations/speech/lex/bots endpoint for every page and returns all entities. Get a list of Lex bots in the customers' AWS accounts
 */
export declare function getIntegrationsSpeechLexBotsAllPages(
  client: GenesysPKCEClient,
  options?: getIntegrationsSpeechLexBotsOptions
): Promise<LexBot[]>;

/** Options for {@link getIntegrationsSpeechLexv2BotAlias}. */
export interface getIntegrationsSpeechLexv2BotAliasOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsSpeechLexv2BotAlias calls the GET /api/v2/integrations/speech/lexv2/bot/alias/{aliasId} endpoint. Get details about a Lex V2 bot alias
 */
export declare function getIntegrationsSpeechLexv2BotAlias(
  client: GenesysPKCEClient,
  aliasId: string,
  options?: getIntegrationsSpeechLexv2BotAliasOptions
): Promise<LexV2BotAlias>;

/** Options for {@link getIntegrationsSpeechLexv2BotBotIdAliases}. */
export interface getIntegrationsSpeechLexv2BotBotIdAliasesOptions {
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
   * Filter on alias status
   * Allowed values: Creating, Available, Deleting, Failed
   */
  status?: "Creating" | "Available" | "Deleting" | "Failed";
  /**
   * Filter on alias name
   */
  name?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsSpeechLexv2BotBotIdAliases calls the GET /api/v2/integrations/speech/lexv2/bot/{botId}/aliases endpoint. Get a list of aliases for a Lex V2 bot
 */
export declare function getIntegrationsSpeechLexv2BotBotIdAliases(
  client: GenesysPKCEClient,
  botId: string,
  options?: getIntegrationsSpeechLexv2BotBotIdAliasesOptions
): Promise<LexV2BotAliasEntityListing>;

/**
 * getIntegrationsSpeechLexv2BotBotIdAliasesAllPages calls the GET /api/v2/integrations/speech/lexv2/bot/{botId}/aliases endpoint for every page and returns all entities. Get a list of aliases for a Lex V2 bot
 */
export declare function getIntegrationsSpeechLexv2BotBotIdAliasesAllPages(
  client: GenesysPKCEClient,
  botId: string,
  options?: getIntegrationsSpeechLexv2BotBotIdAliasesOptions
): Promise<LexV2BotAlias[]>;

/** Options for {@link getIntegrationsSpeechLexv2Bots}. */
export interface getIntegrationsSpeechLexv2BotsOptions {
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
   * Filter on bot name
   */
  name?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsSpeechLexv2Bots calls the GET /api/v2/integrations/speech/lexv2/bots endpoint. Get a list of Lex V2 bots
 */
export declare function getIntegrationsSpeechLexv2Bots(
  client: GenesysPKCEClient,
  options?: getIntegrationsSpeechLexv2BotsOptions
): Promise<LexV2BotEntityListing>;

/**
 * getIntegrationsSpeechLexv2BotsAllPages calls the GET /api/v2/integrations/speech/lexv2/bots endpoint for every page and returns all entities. Get a list of Lex V2 bots
 */
export declare function getIntegrationsSpeechLexv2BotsAllPages(
  client: GenesysPKCEClient,
  options?: getIntegrationsSpeechLexv2BotsOptions
): Promise<LexV2Bot[]>;

/** Options for {@link getIntegrationsSpeechNuanceNuanceIntegrationIdBot}. */
export interface getIntegrationsSpeechNuanceNuanceIntegrationIdBotOptions {
  /**
   * expand
   * Allowed values: variables, transferNodes, channels, locales
   */
  expand?: ("variables" | "transferNodes" | "channels" | "locales")[];
  /**
   * targetChannel
   * Allowed values: digital, voice
   */
  targetChannel?: "digital" | "voice";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsSpeechNuanceNuanceIntegrationIdBot calls the GET /api/v2/integrations/speech/nuance/{nuanceIntegrationId}/bots/{botId} endpoint. Get a Nuance bot in the specified Integration
 */
export declare function getIntegrationsSpeechNuanceNuanceIntegrationIdBot(
  client: GenesysPKCEClient,
  nuanceIntegrationId: string,
  botId: string,
  options?: getIntegrationsSpeechNuanceNuanceIntegrationIdBotOptions
): Promise<NuanceBot>;

/** Options for {@link getIntegrationsSpeechNuanceNuanceIntegrationIdBotJob}. */
export interface getIntegrationsSpeechNuanceNuanceIntegrationIdBotJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsSpeechNuanceNuanceIntegrationIdBotJob calls the GET /api/v2/integrations/speech/nuance/{nuanceIntegrationId}/bots/{botId}/jobs/{jobId} endpoint. Get the status of an asynchronous Nuance bot GET job
 */
export declare function getIntegrationsSpeechNuanceNuanceIntegrationIdBotJob(
  client: GenesysPKCEClient,
  nuanceIntegrationId: string,
  botId: string,
  jobId: string,
  options?: getIntegrationsSpeechNuanceNuanceIntegrationIdBotJobOptions
): Promise<AsyncJob>;

/** Options for {@link getIntegrationsSpeechNuanceNuanceIntegrationIdBotJobResults}. */
export interface getIntegrationsSpeechNuanceNuanceIntegrationIdBotJobResultsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsSpeechNuanceNuanceIntegrationIdBotJobResults calls the GET /api/v2/integrations/speech/nuance/{nuanceIntegrationId}/bots/{botId}/jobs/{jobId}/results endpoint. Get the result of an asynchronous Nuance bot GET job
 */
export declare function getIntegrationsSpeechNuanceNuanceIntegrationIdBotJobResults(
  client: GenesysPKCEClient,
  nuanceIntegrationId: string,
  botId: string,
  jobId: string,
  options?: getIntegrationsSpeechNuanceNuanceIntegrationIdBotJobResultsOptions
): Promise<NuanceBot>;

/** Options for {@link getIntegrationsSpeechNuanceNuanceIntegrationIdBots}. */
export interface getIntegrationsSpeechNuanceNuanceIntegrationIdBotsOptions {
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
   * Limit bots to the ones configured for Genesys Cloud usage
   * Default: true
   */
  onlyRegisteredBots?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsSpeechNuanceNuanceIntegrationIdBots calls the GET /api/v2/integrations/speech/nuance/{nuanceIntegrationId}/bots endpoint. Get a list of Nuance bots available in the specified Integration
 * 
 * If the 'onlyRegisteredBots' param is set, the returned data will only include the Nuance bots which have configured client secrets within the Integration,  otherwise all of the Nuance bots available to the Integration's configured discovery credentials are returned.
 */
export declare function getIntegrationsSpeechNuanceNuanceIntegrationIdBots(
  client: GenesysPKCEClient,
  nuanceIntegrationId: string,
  options?: getIntegrationsSpeechNuanceNuanceIntegrationIdBotsOptions
): Promise<NuanceBotEntityListing>;

/**
 * getIntegrationsSpeechNuanceNuanceIntegrationIdBotsAllPages calls the GET /api/v2/integrations/speech/nuance/{nuanceIntegrationId}/bots endpoint for every page and returns all entities. Get a list of Nuance bots available in the specified Integration
 * 
 * If the 'onlyRegisteredBots' param is set, the returned data will only include the Nuance bots which have configured client secrets within the Integration,  otherwise all of the Nuance bots available to the Integration's configured discovery credentials are returned.
 */
export declare function getIntegrationsSpeechNuanceNuanceIntegrationIdBotsAllPages(
  client: GenesysPKCEClient,
  nuanceIntegrationId: string,
  options?: getIntegrationsSpeechNuanceNuanceIntegrationIdBotsOptions
): Promise<NuanceBot[]>;

/** Options for {@link getIntegrationsSpeechNuanceNuanceIntegrationIdBotsJob}. */
export interface getIntegrationsSpeechNuanceNuanceIntegrationIdBotsJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsSpeechNuanceNuanceIntegrationIdBotsJob calls the GET /api/v2/integrations/speech/nuance/{nuanceIntegrationId}/bots/jobs/{jobId} endpoint. Get the status of an asynchronous Nuance bots GET job
 */
export declare function getIntegrationsSpeechNuanceNuanceIntegrationIdBotsJob(
  client: GenesysPKCEClient,
  nuanceIntegrationId: string,
  jobId: string,
  options?: getIntegrationsSpeechNuanceNuanceIntegrationIdBotsJobOptions
): Promise<AsyncJob>;

/** Options for {@link getIntegrationsSpeechNuanceNuanceIntegrationIdBotsJobResults}. */
export interface getIntegrationsSpeechNuanceNuanceIntegrationIdBotsJobResultsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsSpeechNuanceNuanceIntegrationIdBotsJobResults calls the GET /api/v2/integrations/speech/nuance/{nuanceIntegrationId}/bots/jobs/{jobId}/results endpoint. Get the result of an asynchronous Nuance bots GET job
 */
export declare function getIntegrationsSpeechNuanceNuanceIntegrationIdBotsJobResults(
  client: GenesysPKCEClient,
  nuanceIntegrationId: string,
  jobId: string,
  options?: getIntegrationsSpeechNuanceNuanceIntegrationIdBotsJobResultsOptions
): Promise<NuanceBotEntityListing>;

/** Options for {@link getIntegrationsSpeechSttEngine}. */
export interface getIntegrationsSpeechSttEngineOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsSpeechSttEngine calls the GET /api/v2/integrations/speech/stt/engines/{engineId} endpoint. Get details about a STT engine
 */
export declare function getIntegrationsSpeechSttEngine(
  client: GenesysPKCEClient,
  engineId: string,
  options?: getIntegrationsSpeechSttEngineOptions
): Promise<SttEngineEntity>;

/** Options for {@link getIntegrationsSpeechSttEngines}. */
export interface getIntegrationsSpeechSttEnginesOptions {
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
   * Filter on engine name
   */
  name?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsSpeechSttEngines calls the GET /api/v2/integrations/speech/stt/engines endpoint. Get a list of STT engines enabled for org
 */
export declare function getIntegrationsSpeechSttEngines(
  client: GenesysPKCEClient,
  options?: getIntegrationsSpeechSttEnginesOptions
): Promise<SttEngineEntityListing>;

/**
 * getIntegrationsSpeechSttEnginesAllPages calls the GET /api/v2/integrations/speech/stt/engines endpoint for every page and returns all entities. Get a list of STT engines enabled for org
 */
export declare function getIntegrationsSpeechSttEnginesAllPages(
  client: GenesysPKCEClient,
  options?: getIntegrationsSpeechSttEnginesOptions
): Promise<SttEngineEntity[]>;

/** Options for {@link getIntegrationsSpeechTtsEngine}. */
export interface getIntegrationsSpeechTtsEngineOptions {
  /**
   * Include voices for the engine
   * Default: false
   */
  includeVoices?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsSpeechTtsEngine calls the GET /api/v2/integrations/speech/tts/engines/{engineId} endpoint. Get details about a TTS engine
 */
export declare function getIntegrationsSpeechTtsEngine(
  client: GenesysPKCEClient,
  engineId: string,
  options?: getIntegrationsSpeechTtsEngineOptions
): Promise<TtsEngineEntity>;

/** Options for {@link getIntegrationsSpeechTtsEngineVoice}. */
export interface getIntegrationsSpeechTtsEngineVoiceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsSpeechTtsEngineVoice calls the GET /api/v2/integrations/speech/tts/engines/{engineId}/voices/{voiceId} endpoint. Get details about a specific voice for a TTS engine
 */
export declare function getIntegrationsSpeechTtsEngineVoice(
  client: GenesysPKCEClient,
  engineId: string,
  voiceId: string,
  options?: getIntegrationsSpeechTtsEngineVoiceOptions
): Promise<TtsVoiceEntity>;

/** Options for {@link getIntegrationsSpeechTtsEngineVoices}. */
export interface getIntegrationsSpeechTtsEngineVoicesOptions {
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
 * getIntegrationsSpeechTtsEngineVoices calls the GET /api/v2/integrations/speech/tts/engines/{engineId}/voices endpoint. Get a list of voices for a TTS engine
 */
export declare function getIntegrationsSpeechTtsEngineVoices(
  client: GenesysPKCEClient,
  engineId: string,
  options?: getIntegrationsSpeechTtsEngineVoicesOptions
): Promise<TtsVoiceEntityListing>;

/**
 * getIntegrationsSpeechTtsEngineVoicesAllPages calls the GET /api/v2/integrations/speech/tts/engines/{engineId}/voices endpoint for every page and returns all entities. Get a list of voices for a TTS engine
 */
export declare function getIntegrationsSpeechTtsEngineVoicesAllPages(
  client: GenesysPKCEClient,
  engineId: string,
  options?: getIntegrationsSpeechTtsEngineVoicesOptions
): Promise<TtsVoiceEntity[]>;

/** Options for {@link getIntegrationsSpeechTtsEngines}. */
export interface getIntegrationsSpeechTtsEnginesOptions {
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
   * Include voices for the engine
   * Default: false
   */
  includeVoices?: boolean;
  /**
   * Filter on engine name
   */
  name?: string;
  /**
   * Filter on supported language. If includeVoices=true then the voices are also filtered.
   */
  language?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsSpeechTtsEngines calls the GET /api/v2/integrations/speech/tts/engines endpoint. Get a list of TTS engines enabled for org
 */
export declare function getIntegrationsSpeechTtsEngines(
  client: GenesysPKCEClient,
  options?: getIntegrationsSpeechTtsEnginesOptions
): Promise<TtsEngineEntityListing>;

/**
 * getIntegrationsSpeechTtsEnginesAllPages calls the GET /api/v2/integrations/speech/tts/engines endpoint for every page and returns all entities. Get a list of TTS engines enabled for org
 */
export declare function getIntegrationsSpeechTtsEnginesAllPages(
  client: GenesysPKCEClient,
  options?: getIntegrationsSpeechTtsEnginesOptions
): Promise<TtsEngineEntity[]>;

/** Options for {@link getIntegrationsSpeechTtsSettings}. */
export interface getIntegrationsSpeechTtsSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsSpeechTtsSettings calls the GET /api/v2/integrations/speech/tts/settings endpoint. Get TTS settings for an org
 */
export declare function getIntegrationsSpeechTtsSettings(
  client: GenesysPKCEClient,
  options?: getIntegrationsSpeechTtsSettingsOptions
): Promise<TtsSettings>;

/** Options for {@link getIntegrationsType}. */
export interface getIntegrationsTypeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsType calls the GET /api/v2/integrations/types/{typeId} endpoint. Get integration type.
 */
export declare function getIntegrationsType(
  client: GenesysPKCEClient,
  typeId: string,
  options?: getIntegrationsTypeOptions
): Promise<IntegrationType>;

/** Options for {@link getIntegrationsTypeConfigschema}. */
export interface getIntegrationsTypeConfigschemaOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsTypeConfigschema calls the GET /api/v2/integrations/types/{typeId}/configschemas/{configType} endpoint. Get properties config schema for an integration type.
 */
export declare function getIntegrationsTypeConfigschema(
  client: GenesysPKCEClient,
  typeId: string,
  configType: "properties" | "advanced",
  options?: getIntegrationsTypeConfigschemaOptions
): Promise<JsonSchemaDocument>;

/** Options for {@link getIntegrationsTypes}. */
export interface getIntegrationsTypesOptions {
  /**
   * The total page size requested
   * Default: 25
   */
  pageSize?: number;
  /**
   * The page number requested
   * Default: 1
   */
  pageNumber?: number;
  /**
   * variable name requested to sort by
   */
  sortBy?: string;
  /**
   * variable name requested by expand list
   */
  expand?: string[];
  /**
   * next page token
   */
  nextPage?: string;
  /**
   * Previous page token
   */
  previousPage?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsTypes calls the GET /api/v2/integrations/types endpoint. List integration types
 */
export declare function getIntegrationsTypes(
  client: GenesysPKCEClient,
  options?: getIntegrationsTypesOptions
): Promise<IntegrationTypeEntityListing>;

/**
 * getIntegrationsTypesAllPages calls the GET /api/v2/integrations/types endpoint for every page and returns all entities. List integration types
 */
export declare function getIntegrationsTypesAllPages(
  client: GenesysPKCEClient,
  options?: getIntegrationsTypesOptions
): Promise<IntegrationType[]>;

/** Options for {@link getIntegrationsUnifiedcommunicationsClientapp}. */
export interface getIntegrationsUnifiedcommunicationsClientappOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsUnifiedcommunicationsClientapp calls the GET /api/v2/integrations/unifiedcommunications/clientapps/{ucIntegrationId} endpoint. UC integration client application configuration.
 * 
 * This endpoint returns basic UI configuration data for the specified Unified Communications integration client application.
 */
export declare function getIntegrationsUnifiedcommunicationsClientapp(
  client: GenesysPKCEClient,
  ucIntegrationId: string,
  options?: getIntegrationsUnifiedcommunicationsClientappOptions
): Promise<UnifiedCommunicationsIntegration>;

/** Options for {@link getIntegrationsUnifiedcommunicationsClientapps}. */
export interface getIntegrationsUnifiedcommunicationsClientappsOptions {
  /**
   * The total page size requested
   * Default: 25
   */
  pageSize?: number;
  /**
   * The page number requested
   * Default: 1
   */
  pageNumber?: number;
  /**
   * variable name requested to sort by
   */
  sortBy?: string;
  /**
   * variable name requested by expand list
   */
  expand?: string[];
  /**
   * next page token
   */
  nextPage?: string;
  /**
   * Previous page token
   */
  previousPage?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsUnifiedcommunicationsClientapps calls the GET /api/v2/integrations/unifiedcommunications/clientapps endpoint. List UC integration client application configurations.
 * 
 * This endpoint returns basic UI configuration data for all Unified Communications integrations client applications enabled.
 */
export declare function getIntegrationsUnifiedcommunicationsClientapps(
  client: GenesysPKCEClient,
  options?: getIntegrationsUnifiedcommunicationsClientappsOptions
): Promise<UnifiedCommunicationsIntegrationListing>;

/**
 * getIntegrationsUnifiedcommunicationsClientappsAllPages calls the GET /api/v2/integrations/unifiedcommunications/clientapps endpoint for every page and returns all entities. List UC integration client application configurations.
 * 
 * This endpoint returns basic UI configuration data for all Unified Communications integrations client applications enabled.
 */
export declare function getIntegrationsUnifiedcommunicationsClientappsAllPages(
  client: GenesysPKCEClient,
  options?: getIntegrationsUnifiedcommunicationsClientappsOptions
): Promise<UnifiedCommunicationsIntegration[]>;

/** Options for {@link getIntegrationsUserapps}. */
export interface getIntegrationsUserappsOptions {
  /**
   * The total page size requested
   * Default: 25
   */
  pageSize?: number;
  /**
   * The page number requested
   * Default: 1
   */
  pageNumber?: number;
  /**
   * variable name requested to sort by
   */
  sortBy?: string;
  /**
   * variable name requested by expand list
   */
  expand?: string[];
  /**
   * next page token
   */
  nextPage?: string;
  /**
   * Previous page token
   */
  previousPage?: string;
  /**
   * The type of UserApp to filter by
   */
  appHost?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntegrationsUserapps calls the GET /api/v2/integrations/userapps endpoint. List permitted user app integrations for the logged in user
 */
export declare function getIntegrationsUserapps(
  client: GenesysPKCEClient,
  options?: getIntegrationsUserappsOptions
): Promise<UserAppEntityListing>;

/**
 * getIntegrationsUserappsAllPages calls the GET /api/v2/integrations/userapps endpoint for every page and returns all entities. List permitted user app integrations for the logged in user
 */
export declare function getIntegrationsUserappsAllPages(
  client: GenesysPKCEClient,
  options?: getIntegrationsUserappsOptions
): Promise<UserApp[]>;

/** Options for {@link patchIntegration}. */
export interface patchIntegrationOptions {
  /**
   * The total page size requested
   * Default: 25
   */
  pageSize?: number;
  /**
   * The page number requested
   * Default: 1
   */
  pageNumber?: number;
  /**
   * variable name requested to sort by
   */
  sortBy?: string;
  /**
   * variable name requested by expand list
   */
  expand?: string[];
  /**
   * next page token
   */
  nextPage?: string;
  /**
   * Previous page token
   */
  previousPage?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchIntegration calls the PATCH /api/v2/integrations/{integrationId} endpoint. Update an integration.
 */
export declare function patchIntegration(
  client: GenesysPKCEClient,
  integrationId: string,
  body: Integration,
  options?: patchIntegrationOptions
): Promise<Integration>;

/** Options for {@link patchIntegrationsAction}. */
export interface patchIntegrationsActionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchIntegrationsAction calls the PATCH /api/v2/integrations/actions/{actionId} endpoint. Patch an Action
 */
export declare function patchIntegrationsAction(
  client: GenesysPKCEClient,
  actionId: string,
  body: UpdateActionInput,
  options?: patchIntegrationsActionOptions
): Promise<Action>;

/** Options for {@link patchIntegrationsActionDraft}. */
export interface patchIntegrationsActionDraftOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchIntegrationsActionDraft calls the PATCH /api/v2/integrations/actions/{actionId}/draft endpoint. Update an existing Draft
 */
export declare function patchIntegrationsActionDraft(
  client: GenesysPKCEClient,
  actionId: string,
  body: UpdateDraftInput,
  options?: patchIntegrationsActionDraftOptions
): Promise<Action>;

/** Options for {@link postIntegrations}. */
export interface postIntegrationsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postIntegrations calls the POST /api/v2/integrations endpoint. Create an integration.
 */
export declare function postIntegrations(
  client: GenesysPKCEClient,
  body: CreateIntegrationRequest,
  options?: postIntegrationsOptions
): Promise<Integration>;

/** Options for {@link postIntegrationsActionDraft}. */
export interface postIntegrationsActionDraftOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postIntegrationsActionDraft calls the POST /api/v2/integrations/actions/{actionId}/draft endpoint. Create a new Draft from existing Action
 */
export declare function postIntegrationsActionDraft(
  client: GenesysPKCEClient,
  actionId: string,
  options?: postIntegrationsActionDraftOptions
): Promise<Action>;

/** Options for {@link postIntegrationsActionDraftPublish}. */
export interface postIntegrationsActionDraftPublishOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postIntegrationsActionDraftPublish calls the POST /api/v2/integrations/actions/{actionId}/draft/publish endpoint. Publish a Draft and make it the active Action configuration
 */
export declare function postIntegrationsActionDraftPublish(
  client: GenesysPKCEClient,
  actionId: string,
  body: PublishDraftInput,
  options?: postIntegrationsActionDraftPublishOptions
): Promise<Action>;

/** Options for {@link postIntegrationsActionDraftTest}. */
export interface postIntegrationsActionDraftTestOptions {
  /**
   * Indicates the response should be reformatted, based on Architect's flattening format.
   * Default: false
   */
  flatten?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postIntegrationsActionDraftTest calls the POST /api/v2/integrations/actions/{actionId}/draft/test endpoint. Test the execution of a draft. Responses will show execution steps broken out with intermediate results to help in debugging.
 */
export declare function postIntegrationsActionDraftTest(
  client: GenesysPKCEClient,
  actionId: string,
  body: Record<string, Record<string, unknown>>,
  options?: postIntegrationsActionDraftTestOptions
): Promise<TestExecutionResult>;

/** Options for {@link postIntegrationsActionExecute}. */
export interface postIntegrationsActionExecuteOptions {
  /**
   * Indicates the response should be reformatted, based on Architect's flattening format.
   * Default: false
   */
  flatten?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postIntegrationsActionExecute calls the POST /api/v2/integrations/actions/{actionId}/execute endpoint. Execute Action and return response from 3rd party.  Responses will follow the schemas defined on the Action for success and error.
 */
export declare function postIntegrationsActionExecute(
  client: GenesysPKCEClient,
  actionId: string,
  body: Record<string, Record<string, unknown>>,
  options?: postIntegrationsActionExecuteOptions
): Promise<Record<string, unknown>>;

/** Options for {@link postIntegrationsActionTest}. */
export interface postIntegrationsActionTestOptions {
  /**
   * Indicates the response should be reformatted, based on Architect's flattening format.
   * Default: false
   */
  flatten?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postIntegrationsActionTest calls the POST /api/v2/integrations/actions/{actionId}/test endpoint. Test the execution of an action. Responses will show execution steps broken out with intermediate results to help in debugging.
 */
export declare function postIntegrationsActionTest(
  client: GenesysPKCEClient,
  actionId: string,
  body: Record<string, Record<string, unknown>>,
  options?: postIntegrationsActionTestOptions
): Promise<TestExecutionResult>;

/** Options for {@link postIntegrationsActions}. */
export interface postIntegrationsActionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postIntegrationsActions calls the POST /api/v2/integrations/actions endpoint. Create a new Action. Not supported for 'Function Integration' actions. Function integrations must be created as drafts to allow managing of uploading required ZIP function package before they may be used as a published action.
 */
export declare function postIntegrationsActions(
  client: GenesysPKCEClient,
  body: PostActionInput,
  options?: postIntegrationsActionsOptions
): Promise<Action>;

/** Options for {@link postIntegrationsActionsDrafts}. */
export interface postIntegrationsActionsDraftsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postIntegrationsActionsDrafts calls the POST /api/v2/integrations/actions/drafts endpoint. Create a new Draft
 */
export declare function postIntegrationsActionsDrafts(
  client: GenesysPKCEClient,
  body: PostActionInput,
  options?: postIntegrationsActionsDraftsOptions
): Promise<Action>;

/** Options for {@link postIntegrationsCredentials}. */
export interface postIntegrationsCredentialsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postIntegrationsCredentials calls the POST /api/v2/integrations/credentials endpoint. Create a set of credentials
 */
export declare function postIntegrationsCredentials(
  client: GenesysPKCEClient,
  body: Credential,
  options?: postIntegrationsCredentialsOptions
): Promise<CredentialInfo>;

/** Options for {@link postIntegrationsSpeechNuanceNuanceIntegrationIdBotJobs}. */
export interface postIntegrationsSpeechNuanceNuanceIntegrationIdBotJobsOptions {
  /**
   * expand
   * Allowed values: variables, transferNodes, channels, locales
   */
  expand?: ("variables" | "transferNodes" | "channels" | "locales")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postIntegrationsSpeechNuanceNuanceIntegrationIdBotJobs calls the POST /api/v2/integrations/speech/nuance/{nuanceIntegrationId}/bots/{botId}/jobs endpoint. Get a Nuance bot in the specified Integration asynchronously
 */
export declare function postIntegrationsSpeechNuanceNuanceIntegrationIdBotJobs(
  client: GenesysPKCEClient,
  nuanceIntegrationId: string,
  botId: string,
  body: string,
  options?: postIntegrationsSpeechNuanceNuanceIntegrationIdBotJobsOptions
): Promise<AsyncJob>;

/** Options for {@link postIntegrationsSpeechNuanceNuanceIntegrationIdBotsJobs}. */
export interface postIntegrationsSpeechNuanceNuanceIntegrationIdBotsJobsOptions {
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
   * Limit bots to the ones configured for Genesys Cloud usage
   * Default: true
   */
  onlyRegisteredBots?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postIntegrationsSpeechNuanceNuanceIntegrationIdBotsJobs calls the POST /api/v2/integrations/speech/nuance/{nuanceIntegrationId}/bots/jobs endpoint. Get a list of Nuance bots in the specified Integration asynchronously
 */
export declare function postIntegrationsSpeechNuanceNuanceIntegrationIdBotsJobs(
  client: GenesysPKCEClient,
  nuanceIntegrationId: string,
  options?: postIntegrationsSpeechNuanceNuanceIntegrationIdBotsJobsOptions
): Promise<AsyncJob>;

/** Options for {@link postIntegrationsSpeechNuanceNuanceIntegrationIdBotsLaunchValidate}. */
export interface postIntegrationsSpeechNuanceNuanceIntegrationIdBotsLaunchValidateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postIntegrationsSpeechNuanceNuanceIntegrationIdBotsLaunchValidate calls the POST /api/v2/integrations/speech/nuance/{nuanceIntegrationId}/bots/launch/validate endpoint. Try out a single credential for a Nuance bot to know if the secret is correct
 */
export declare function postIntegrationsSpeechNuanceNuanceIntegrationIdBotsLaunchValidate(
  client: GenesysPKCEClient,
  nuanceIntegrationId: string,
  body: BotExecutionConfiguration,
  options?: postIntegrationsSpeechNuanceNuanceIntegrationIdBotsLaunchValidateOptions
): Promise<void>;

/** Options for {@link postIntegrationsWebhookEvents}. */
export interface postIntegrationsWebhookEventsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postIntegrationsWebhookEvents calls the POST /api/v2/integrations/webhooks/{tokenId}/events endpoint. Invoke Webhook
 */
export declare function postIntegrationsWebhookEvents(
  client: GenesysPKCEClient,
  tokenId: string,
  body: Record<string, Record<string, unknown>>,
  options?: postIntegrationsWebhookEventsOptions
): Promise<WebhookInvocationResponse>;

/** Options for {@link putIntegrationConfigCurrent}. */
export interface putIntegrationConfigCurrentOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putIntegrationConfigCurrent calls the PUT /api/v2/integrations/{integrationId}/config/current endpoint. Update integration configuration.
 */
export declare function putIntegrationConfigCurrent(
  client: GenesysPKCEClient,
  integrationId: string,
  body: IntegrationConfiguration,
  options?: putIntegrationConfigCurrentOptions
): Promise<IntegrationConfiguration>;

/** Options for {@link putIntegrationsActionDraftFunction}. */
export interface putIntegrationsActionDraftFunctionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putIntegrationsActionDraftFunction calls the PUT /api/v2/integrations/actions/{actionId}/draft/function endpoint. Update draft function settings.
 */
export declare function putIntegrationsActionDraftFunction(
  client: GenesysPKCEClient,
  actionId: string,
  body: Function,
  options?: putIntegrationsActionDraftFunctionOptions
): Promise<FunctionConfig>;

/** Options for {@link putIntegrationsBotconnectorIntegrationIdBots}. */
export interface putIntegrationsBotconnectorIntegrationIdBotsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putIntegrationsBotconnectorIntegrationIdBots calls the PUT /api/v2/integrations/botconnector/{integrationId}/bots endpoint. Set a list of botConnector bots plus versions for this integration
 */
export declare function putIntegrationsBotconnectorIntegrationIdBots(
  client: GenesysPKCEClient,
  integrationId: string,
  body: BotList,
  options?: putIntegrationsBotconnectorIntegrationIdBotsOptions
): Promise<void>;

/** Options for {@link putIntegrationsCredential}. */
export interface putIntegrationsCredentialOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putIntegrationsCredential calls the PUT /api/v2/integrations/credentials/{credentialId} endpoint. Update a set of credentials
 */
export declare function putIntegrationsCredential(
  client: GenesysPKCEClient,
  credentialId: string,
  body: Credential,
  options?: putIntegrationsCredentialOptions
): Promise<CredentialInfo>;

/** Options for {@link putIntegrationsSpeechNuanceNuanceIntegrationIdBotsLaunchSettings}. */
export interface putIntegrationsSpeechNuanceNuanceIntegrationIdBotsLaunchSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putIntegrationsSpeechNuanceNuanceIntegrationIdBotsLaunchSettings calls the PUT /api/v2/integrations/speech/nuance/{nuanceIntegrationId}/bots/launch/settings endpoint. Update the Nuance bot list for the specific bots made available to Genesys Cloud in the specified Integration
 */
export declare function putIntegrationsSpeechNuanceNuanceIntegrationIdBotsLaunchSettings(
  client: GenesysPKCEClient,
  nuanceIntegrationId: string,
  body: NuanceBotLaunchSettings,
  options?: putIntegrationsSpeechNuanceNuanceIntegrationIdBotsLaunchSettingsOptions
): Promise<void>;

/** Options for {@link putIntegrationsSpeechTtsSettings}. */
export interface putIntegrationsSpeechTtsSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putIntegrationsSpeechTtsSettings calls the PUT /api/v2/integrations/speech/tts/settings endpoint. Update TTS settings for an org
 */
export declare function putIntegrationsSpeechTtsSettings(
  client: GenesysPKCEClient,
  body: TtsSettings,
  options?: putIntegrationsSpeechTtsSettingsOptions
): Promise<TtsSettings>;

/** Options for {@link putIntegrationsUnifiedcommunicationThirdpartypresences}. */
export interface putIntegrationsUnifiedcommunicationThirdpartypresencesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putIntegrationsUnifiedcommunicationThirdpartypresences calls the PUT /api/v2/integrations/unifiedcommunications/{ucIntegrationId}/thirdpartypresences endpoint. Bulk integration presence ingestion
 * 
 * This endpoint accepts bulk presence updates from a 3rd-party presence integration and maps the 3rd-party user to a Genesys Cloud user via the matching email address. The 3rd-party presence value will be mapped to a Genesys Cloud organization presence definition value.
 */
export declare function putIntegrationsUnifiedcommunicationThirdpartypresences(
  client: GenesysPKCEClient,
  ucIntegrationId: string,
  body: UCThirdPartyPresence[],
  options?: putIntegrationsUnifiedcommunicationThirdpartypresencesOptions
): Promise<string>;

