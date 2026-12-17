import type { GenesysPKCEClient } from './client.min.js';

export interface AutoStatusTransitionDetail {
  /**
   * Date at which auto status transition occurs. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateOfTransition?: string;
  /**
   * This property will be set if auto status transition is failed.
   */
  errorDetails?: TaskManagementErrorDetails;
  /**
   * Next status of auto status transition.
   */
  nextStatus?: WorkitemStatusReference;
}

export interface BulkJob {
  /**
   * The bulk job action. This determines what the bulk job does, for example, terminate workitems.
   * Allowed values: TerminateWorkitems, AddWorkitems
   */
  action?: "TerminateWorkitems" | "AddWorkitems";
  /**
   * The bulk job finished date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateFinished?: string;
  /**
   * The bulk job modification date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The bulk job start date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateStarted?: string;
  /**
   * Count of failed processed items in the bulk job.
   */
  failedCount?: number;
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
   * The bulk job state.
   * Allowed values: Idle, Queued, Running, Succeeded, Failed, Cancelled, Terminated
   */
  state?: "Idle" | "Queued" | "Running" | "Succeeded" | "Failed" | "Cancelled" | "Terminated";
  /**
   * Count of successfully processed items in the bulk job.
   */
  successfulCount?: number;
  /**
   * Total count of items to be processed in the bulk job.
   */
  totalCount?: number;
}

export interface BulkJobAddRequest {
  /**
   * The list of workitem entities to create.
   */
  entities: WorkitemCommonCreate[];
}

export interface BulkJobAddResponse {
  /**
   * The number of errors from the bulk operation.
   */
  errorCount?: number;
  /**
   * An index of where the errors are in the listing.
   */
  errorIndexes?: number[];
  /**
   * A list of the results from the bulk operation.
   */
  results?: BulkJobAddResult[];
}

export interface BulkJobAddResult {
  /**
   * The result of the operation if it succeeded. For Workitem Bulk Add this is a summary.
   */
  entity?: BulkJobAddWorkitemSummary;
  /**
   * Error details if the operation failed.
   */
  error?: BulkJobError;
}

export interface BulkJobAddWorkitemSummary {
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
   * The worktype of the workitem.
   */
  type?: WorktypeReference;
  /**
   * The workbin of the workitem.
   */
  workbin?: WorkbinReference;
}

export interface BulkJobEntity {
  /**
   * The id of the bulk job entity.
   */
  id?: string;
}

export interface BulkJobError {
  /**
   * Error code of the bulk operation result.
   */
  code?: string;
  /**
   * Error message of the bulk operation result.
   */
  message?: string;
}

export interface BulkJobTerminateRequest {
  /**
   * The list of bulk job entities to terminate.
   */
  entities: BulkJobEntity[];
}

export interface BulkJobTerminateResult {
  /**
   * The result of the operation if it succeeded. For Workitem Bulk Terminate this is a summary.
   */
  entity?: BulkJobTerminateResultEntity;
  /**
   * Error details if the operation failed.
   */
  error?: BulkJobError;
}

export interface BulkJobTerminateResultEntity {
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
}

export interface BulkJobTerminateResultsResponse {
  /**
   * The number of errors from the bulk operation.
   */
  errorCount?: number;
  /**
   * An index of where the errors are in the listing.
   */
  errorIndexes?: number[];
  /**
   * A list of the results from the bulk operation.
   */
  results?: BulkJobTerminateResult[];
}

export interface BulkJobUpdate {
  /**
   * The destination state of the bulk job.
   * Allowed values: Queued, Terminated
   */
  state: "Queued" | "Terminated";
}

export interface BulkJobsListing {
  after?: string;
  entities?: BulkJob[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface Coretype {
  /**
   * A boolean indicating if the core type's version is the current one in use by the system
   */
  current?: boolean;
  /**
   * The date the core type was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Specific to the "tag" core type, this is an array of strings naming the tag item fields of the core type subject to validation
   */
  itemValidationFields?: string[];
  /**
   * A structure denoting the system-imposed minimum and maximum string length for string-array based core types such as "tag" and "enum".  Forexample, the validationLimits for a schema field using a tag core type specify the min/max values for a minimum string length (minLength) constraint supplied by a schema author on individual tags.  Similarly, the maxLength's min/max specifies maximum string length constraint supplied by a schema author for the same field's tags.
   */
  itemValidationLimits?: ItemValidationLimits;
  name?: string;
  /**
   * The core type's built-in schema
   */
  schema?: Schema;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * An array of strings naming the fields of the core type subject to validation.  Validation constraints are specified by a schema author using the core type.
   */
  validationFields?: string[];
  /**
   * A structure denoting the system-imposed minimum and maximum string length (for text-based core types) or numeric values (for number-based) core types.  For example, the validationLimits for a text-based core type specify the min/max values for a minimum string length (minLength) constraint supplied by a schemaauthor on a text field.  Similarly, the maxLength's min/max specifies maximum string length constraint supplied by a schema author for the same field.
   */
  validationLimits?: ValidationLimits;
  /**
   * A positive integer denoting the core type's version
   */
  version?: number;
}

export interface CoretypeListing {
  entities?: Coretype[];
  selfUri?: string;
  total?: number;
}

export interface DataSchema {
  /**
   * Indicates the built-in entity type to which this schema applies.
   * @readonly
   */
  appliesTo?: string[];
  /**
   * The URI of the user that created this schema.
   * @readonly
   */
  createdBy?: DomainEntityRef;
  /**
   * The date and time this schema version was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The schema's enabled/disabled status. A disabled schema cannot be assigned to any other entities, but the data on those entities from the schema still exists.
   */
  enabled?: boolean;
  /**
   * The globally unique identifier for the schema.  Only required if a schema is used for custom fields during external entity creation or updates.
   */
  id?: string;
  /**
   * A JSON schema defining the extension to the built-in entity type.
   */
  jsonSchema: JsonSchemaDocument;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The schema's version, a positive integer. Required for updates.
   */
  version: number;
}

export interface DataSchemaListing {
  entities?: DataSchema[];
  selfUri?: string;
  total?: number;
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

export interface ExternalContactReference {
  /**
   * The first name of the contact.
   */
  firstName?: string;
  /**
   * The globally unique identifier for the object.
   */
  id?: string;
  /**
   * The last name of the contact.
   */
  lastName?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface ItemValidationLimits {
  /**
   * A structure denoting the system-imposed minimum and maximum string length (for text-based core types) or numeric values (for number-based) core types.  For example, the validationLimits for a text-based core type specify the min/max values for a minimum string length (minLength) constraint supplied by a schemaauthor on a text field.  Similarly, the maxLength's min/max specifies maximum string length constraint supplied by a schema author for the same field.
   */
  maxLength: MaxLength;
  /**
   * A structure denoting the system-imposed minimum string length (for text-based core types) or numeric values (for number-based) core types.  For example, the validationLimits for a text-based core type specify the min/max values for a minimum string length (minLength) constraint supplied by a schemaauthor on a text field.  Similarly, the maxLength's min/max specifies maximum string length constraint supplied by a schema author for the same field.
   */
  minLength: MinLength;
}

export interface Items {
  pattern?: string;
  type?: string;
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

export interface MaxLength {
  /**
   * A non-negative integer for a text-based schema field denoting the maximum largest string the field can contain for a schema instance.
   */
  max: number;
  /**
   * A non-negative integer for a text-based schema field denoting the minimum largest length string the field can contain for a schema instance.
   */
  min: number;
}

export interface MinLength {
  /**
   * A non-negative integer for a text-based schema field denoting the maximum smallest length string the field can contain for a schema instance.
   */
  max: number;
  /**
   * A non-negative integer for a text-based schema field denoting the minimum smallest length a string field can contain for a schema instance.
   */
  min: number;
}

export interface Schema {
  /**
   * A core type's description
   * @readonly
   */
  description?: string;
  /**
   * Denotes the type and pattern of the items in an enum core type
   * @readonly
   */
  items?: Items;
  /**
   * For the "date" and "datetime" core types, denotes the regex prescribing the allowable date/datetime format
   * @readonly
   */
  pattern?: string;
  /**
   * A core type's title
   * @readonly
   */
  title?: string;
  /**
   * An array of fundamental JSON Schema primitive types on which the core type is based
   * @readonly
   */
  type?: string[];
}

export interface SchemaQuantityLimits {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The maximum number of schema field description characters allowed.
   * @readonly
   */
  maxFieldDescriptionCharacters?: number;
  /**
   * The maximum number of schema field name characters allowed.
   * @readonly
   */
  maxFieldNameCharacters?: number;
  /**
   * The maximum number of schema field title characters allowed.
   * @readonly
   */
  maxFieldTitleCharacters?: number;
  /**
   * The maximum number of schema fields allowed per organization across all of their schemas.
   * @readonly
   */
  maxNumberOfFieldsPerOrg?: number;
  /**
   * The maximum number of schema fields allowed per schema.
   * @readonly
   */
  maxNumberOfFieldsPerSchema?: number;
  /**
   * The maximum number of schema allowed per org.
   * @readonly
   */
  maxNumberOfSchemasPerOrg?: number;
  /**
   * The maximum number of schema description characters allowed.
   * @readonly
   */
  maxSchemaDescriptionCharacters?: number;
  /**
   * The maximum number of schema name characters allowed.
   * @readonly
   */
  maxSchemaNameCharacters?: number;
  /**
   * The minimum number of schema field description characters allowed.
   * @readonly
   */
  minFieldDescriptionCharacters?: number;
  /**
   * The minimum number of schema field name characters allowed.
   * @readonly
   */
  minFieldNameCharacters?: number;
  /**
   * The minimum number of schema field title characters allowed.
   * @readonly
   */
  minFieldTitleCharacters?: number;
  /**
   * The minimum number of schema description characters allowed.
   * @readonly
   */
  minSchemaDescriptionCharacters?: number;
  /**
   * The minimum number of schema name characters allowed.
   * @readonly
   */
  minSchemaNameCharacters?: number;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface TaskManagementErrorDetails {
  /**
   * System defined error code for the error.
   */
  code?: string;
  /**
   * Error message.
   */
  message?: string;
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

export interface UserReferenceWithName {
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

export interface ValidationLimits {
  maxItems?: MaxLength;
  maxLength?: MaxLength;
  maximum?: MaxLength;
  minItems?: MinLength;
  minLength?: MinLength;
  minimum?: MinLength;
}

export interface Workbin {
  /**
   * The creation date of the Workbin. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * The modified date of the Workbin. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * Workbin description
   */
  description?: string;
  /**
   * The division to which this entity belongs.
   */
  division?: Division;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The id of the User who modified the Workbin.
   */
  modifiedBy?: UserReference;
  /**
   * Workbin name
   */
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface WorkbinChangeListing {
  after?: string;
  entities?: WorkitemsChangeWorkbinDelta[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface WorkbinCreate {
  /**
   * Workbin description. Maximum length of 512 characters.
   */
  description?: string;
  /**
   * The ID of the division the Workbin belongs to. Defaults to home division ID.
   */
  divisionId?: string;
  /**
   * Workbin name. Valid length between 3 and 256 characters.
   */
  name: string;
}

export interface WorkbinDelta {
  dateModified?: WorkitemsAttributeChangeInstant;
  description?: WorkitemsAttributeChangeString;
  modifiedBy?: WorkitemsAttributeChangeString;
  name?: WorkitemsAttributeChangeString;
}

export interface WorkbinQueryEntityListing {
  after?: string;
  /**
   * Count of items returned by the query. Refer to the "select" request parameter for more information.
   */
  count?: number;
  entities?: Workbin[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface WorkbinQueryRequest {
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /**
   * List of entity attributes to be retrieved in the result.
   */
  attributes?: string[];
  /**
   * List of filter objects to be used in the search. Valid filter names are: 'id', 'name', 'description', 'divisionId', 'dateCreated', 'dateModified', 'modifiedBy'
   */
  filters: WorkitemFilter[];
  /**
   * Limit the number of entities to return. It is not guaranteed that the requested number of entities will be filled in a single request. If an `after` key is returned as part of the response it is possible that more entities that match the filter criteria exist. Maximum of 200.
   */
  pageSize?: number;
  /**
   * Specify the value 'Count' for this parameter in order to return only the record count.
   * Allowed values: Count
   */
  select?: "Count";
  /**
   * Sort
   */
  sort?: WorkbinQuerySort;
}

export interface WorkbinQuerySort {
  /**
   * Sort Ascending
   */
  ascending?: boolean;
  /**
   * Specify an attribute for sorting. It's possible to use an attribute both for sorting and in the query at the same time, but these restrictions apply: Only the operators EQ, LT, LTE, GT, GTE, BETWEEN and BEGINS_WITH are supported and the attribute can't be present in more than one filter.
   * Allowed values: dateModified, name
   */
  name?: "dateModified" | "name";
}

export interface WorkbinReference {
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

export interface WorkbinUpdate {
  /**
   * Workbin description. Maximum length of 512 characters.
   */
  description?: string;
  /**
   * Workbin name. Valid length between 3 and 256 characters.
   */
  name?: string;
}

export interface WorkbinVersion {
  /**
   * The creation date of the Workbin. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * The modified date of the Workbin. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * Workbin description
   */
  description?: string;
  /**
   * The division to which this entity belongs.
   */
  division?: Division;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The id of the User who modified the Workbin.
   */
  modifiedBy?: UserReference;
  /**
   * Workbin name
   */
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Version
   */
  version?: number;
}

export interface WorkbinVersionListing {
  after?: string;
  entities?: WorkbinVersion[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface Workitem {
  /**
   * The duration in seconds before an alert will timeout.
   */
  alertTimeoutSeconds?: number;
  /**
   * The assignee of the Workitem.
   */
  assignee?: UserReferenceWithName;
  /**
   * The assignment state of the workitem.
   * Allowed values: Unknown, AcdStarted, Alerting, AlertTimeout, AcdCancelled, Terminated, Idle, Declined, Connected, Disconnected, Parked, Held, AcdExpired
   */
  assignmentState?: string;
  /**
   * Set it to false to disable auto status transition. By default, it is enabled.
   */
  autoStatusTransition?: boolean;
  /**
   * Auto status transition details of Workitem.
   */
  autoStatusTransitionDetail?: AutoStatusTransitionDetail;
  /**
   * Custom fields defined in the schema referenced by the Workitem.
   */
  customFields?: Record<string, Record<string, unknown>>;
  /**
   * The assignment state change date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateAssignmentStateChanged?: string;
  /**
   * The date the Workitem was closed. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateClosed?: string;
  /**
   * The creation date of the Workitem. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * The due date of the Workitem. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateDue?: string;
  /**
   * The expiry date of the Workitem. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateExpires?: string;
  /**
   * The modified date of the Workitem. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The State change date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateStatusChanged?: string;
  /**
   * The description of the Workitem.
   */
  description?: string;
  /**
   * The division to which this entity belongs.
   */
  division?: Division;
  /**
   * The estimated duration in seconds to complete the workitem.
   */
  durationSeconds?: number;
  /**
   * The external contact of the Workitem.
   */
  externalContact?: ExternalContactReference;
  /**
   * The external tag of the Workitem.
   */
  externalTag?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The language of the Workitem.
   */
  language?: WorkitemLanguageReference;
  /**
   * The User who modified the Workitem.
   */
  modifiedBy?: UserReference;
  /**
   * The name of the Workitem.
   */
  name?: string;
  /**
   * The preferred agents of the Workitem.
   */
  preferredAgents?: UserReference[];
  /**
   * The priority of the Workitem. The valid range is between -25,000,000 and 25,000,000.
   */
  priority?: number;
  /**
   * The Workitems queue.
   */
  queue?: WorkitemQueueReference;
  /**
   * The reporter of the Workitem.
   */
  reporter?: UserReferenceWithName;
  /**
   * The schema defining the custom fields of the Workitem. The schema is inherited from the Workitems Worktype at creation time.
   */
  schema?: WorkitemSchema;
  /**
   * A list of scored agents for the Workitem.
   */
  scoredAgents?: WorkitemScoredAgent[];
  /**
   * The script that will be executed for the Workitem.
   */
  script?: WorkitemScriptReference;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The skills of the Workitem.
   */
  skills?: WorkitemRoutingSkillReference[];
  /**
   * The current Status of the Workitem.
   */
  status?: WorkitemStatusReference;
  /**
   * The Category of the current Status of the Workitem.
   * Allowed values: Open, InProgress, Waiting, Closed, Unknown
   */
  statusCategory?: "Open" | "InProgress" | "Waiting" | "Closed" | "Unknown";
  /**
   * The time to live of the Workitem in seconds.
   */
  ttl?: number;
  /**
   * The Worktype of the Workitem.
   */
  type?: WorktypeReference;
  /**
   * The utilization label of the Workitem.
   */
  utilizationLabel?: WorkitemUtilizationLabelReference;
  /**
   * The Workbin that contains the Workitem.
   */
  workbin?: WorkbinReference;
}

export interface WorkitemChangeListing {
  after?: string;
  entities?: WorkitemsChangeWorkitemDelta[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface WorkitemCommonCreate {
  /**
   * The ID of the assignee of the Workitem. Must be a valid UUID.
   */
  assigneeId?: string;
  /**
   * Set it to false to disable auto status transition. By default, it is enabled.
   */
  autoStatusTransition?: boolean;
  /**
   * Custom fields defined in the schema referenced by the worktype of the workitem.
   */
  customFields?: Record<string, Record<string, unknown>>;
  /**
   * The due date of the Workitem. Can not be greater than 365 days from the current time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateDue?: string;
  /**
   * The expiry date of the Workitem. Can not be greater than 365 days from the current time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateExpires?: string;
  /**
   * The description of the Workitem. Maximum length of 512 characters.
   */
  description?: string;
  /**
   * The estimated duration in seconds to complete the Workitem. Maximum of 365 days.
   */
  durationSeconds?: number;
  /**
   * The ID of the external contact of the Workitem. Must be a valid UUID.
   */
  externalContactId?: string;
  /**
   * The external tag of the Workitem.
   */
  externalTag?: string;
  /**
   * The ID of language of the Workitem. Must be a valid UUID.
   */
  languageId?: string;
  /**
   * The name of the Workitem. Valid length between 3 and 256 characters.
   */
  name: string;
  /**
   * The priority of the Workitem. The valid range is between -25,000,000 and 25,000,000.
   */
  priority?: number;
  /**
   * The ID of the Workitems queue. Must be a valid UUID.
   */
  queueId?: string;
  /**
   * The ID of the Workitems script. Must be a valid UUID.
   */
  scriptId?: string;
  /**
   * The skill IDs of the Workitem. Must be valid UUIDs.
   */
  skillIds?: string[];
  /**
   * The ID of the Status of the Workitem.
   */
  statusId?: string;
  /**
   * The epoch timestamp in seconds specifying the time to live for the Workitem. Can not be greater than 365 days from the current time.
   */
  ttl?: number;
  /**
   * The ID of the Worktype of the Workitem.
   */
  typeId: string;
  /**
   * The ID of Workbin that contains the Workitem.
   */
  workbinId?: string;
}

export interface WorkitemCreate {
  /**
   * The ID of the assignee of the Workitem. Must be a valid UUID.
   */
  assigneeId?: string;
  /**
   * Set it to false to disable auto status transition. By default, it is enabled.
   */
  autoStatusTransition?: boolean;
  /**
   * Custom fields defined in the schema referenced by the worktype of the workitem.
   */
  customFields?: Record<string, Record<string, unknown>>;
  /**
   * The due date of the Workitem. Can not be greater than 365 days from the current time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateDue?: string;
  /**
   * The expiry date of the Workitem. Can not be greater than 365 days from the current time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateExpires?: string;
  /**
   * The description of the Workitem. Maximum length of 512 characters.
   */
  description?: string;
  /**
   * The estimated duration in seconds to complete the Workitem. Maximum of 365 days.
   */
  durationSeconds?: number;
  /**
   * The ID of the external contact of the Workitem. Must be a valid UUID.
   */
  externalContactId?: string;
  /**
   * The external tag of the Workitem.
   */
  externalTag?: string;
  /**
   * The ID of language of the Workitem. Must be a valid UUID.
   */
  languageId?: string;
  /**
   * The name of the Workitem. Valid length between 3 and 256 characters.
   */
  name: string;
  /**
   * The preferred agent IDs of the Workitem. Must be valid UUIDs.
   */
  preferredAgentIds?: string[];
  /**
   * The priority of the Workitem. The valid range is between -25,000,000 and 25,000,000.
   */
  priority?: number;
  /**
   * The ID of the Workitems queue. Must be a valid UUID.
   */
  queueId?: string;
  /**
   * A list of scored agents for the Workitem. A workitem can have a maximum of 20 scored agents.
   */
  scoredAgents?: WorkitemScoredAgentRequest[];
  /**
   * The ID of the Workitems script. Must be a valid UUID.
   */
  scriptId?: string;
  /**
   * The skill IDs of the Workitem. Must be valid UUIDs.
   */
  skillIds?: string[];
  /**
   * The ID of the Status of the Workitem.
   */
  statusId?: string;
  /**
   * The epoch timestamp in seconds specifying the time to live for the Workitem. Can not be greater than 365 days from the current time.
   */
  ttl?: number;
  /**
   * The ID of the Worktype of the Workitem.
   */
  typeId: string;
  /**
   * The ID of utilization label of the Workitem. Must be a valid UUID.
   */
  utilizationLabelId?: string;
  /**
   * The ID of Workbin that contains the Workitem.
   */
  workbinId?: string;
  /**
   * The ID of the wrapup. Must be a valid UUID.
   */
  wrapupCode?: string;
}

export interface WorkitemDateBasedCondition {
  /**
   * The name of the workitem date attribute.
   * Allowed values: dateDue, dateExpires, ttl, dateCreated
   */
  attribute: "dateDue" | "dateExpires" | "ttl" | "dateCreated";
  /**
   * The time in minutes before or after the date attribute.
   */
  relativeMinutesToInvocation: number;
}

export interface WorkitemDateBasedConditionUpdate {
  /**
   * The name of the workitem date attribute.
   * Allowed values: dateDue, dateExpires, ttl, dateCreated
   */
  attribute?: "dateDue" | "dateExpires" | "ttl" | "dateCreated";
  /**
   * The time in minutes before or after the date attribute.
   */
  relativeMinutesToInvocation?: number;
}

export interface WorkitemDateBasedRule {
  /**
   * The rules action. If the condition criteria is met this action will be executed.
   */
  action?: WorkitemRuleAction;
  /**
   * The rules condition. If the condition criteria is met the rules action will be executed.
   */
  condition?: WorkitemDateBasedCondition;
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
   * The type of the rule.
   * Allowed values: OnCreate, OnAttributeChange, Date
   */
  type?: "OnCreate" | "OnAttributeChange" | "Date";
  /**
   * The Worktype containing the rule.
   */
  worktype?: WorktypeReference;
}

export interface WorkitemDateBasedRuleCreate {
  /**
   * The rules condition. If the condition criteria is met the rules action will be executed.
   */
  condition: WorkitemDateBasedCondition;
  /**
   * The name of the rule.
   */
  name: string;
}

export interface WorkitemDateBasedRuleListing {
  after?: string;
  entities?: WorkitemDateBasedRule[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface WorkitemDateBasedRuleUpdate {
  /**
   * The rules condition. If the condition criteria is met the rules action will be executed.
   */
  condition?: WorkitemDateBasedConditionUpdate;
  /**
   * The name of the rule.
   */
  name?: string;
}

export interface WorkitemDelta {
  alertTimeoutSeconds?: WorkitemsAttributeChangeInteger;
  assigneeId?: WorkitemsAttributeChangeString;
  assignmentState?: WorkitemsAttributeChangeString;
  autoStatusTransition?: WorkitemsAttributeChangeBoolean;
  customFields?: WorkitemsAttributeChangeMap;
  dateAssignmentStateChanged?: WorkitemsAttributeChangeInstant;
  dateClosed?: WorkitemsAttributeChangeInstant;
  dateDue?: WorkitemsAttributeChangeInstant;
  dateExpires?: WorkitemsAttributeChangeInstant;
  dateModified?: WorkitemsAttributeChangeInstant;
  description?: WorkitemsAttributeChangeString;
  durationSeconds?: WorkitemsAttributeChangeInteger;
  externalContactId?: WorkitemsAttributeChangeString;
  externalTag?: WorkitemsAttributeChangeString;
  languageId?: WorkitemsAttributeChangeString;
  modifiedBy?: WorkitemsAttributeChangeString;
  name?: WorkitemsAttributeChangeString;
  preferredAgentIds?: WorkitemsAttributeChangeList;
  priority?: WorkitemsAttributeChangeInteger;
  queueId?: WorkitemsAttributeChangeString;
  reporterId?: WorkitemsAttributeChangeString;
  scoredAgents?: WorkitemsAttributeChangeListWorkitemScoredAgentDelta;
  scriptId?: WorkitemsAttributeChangeString;
  skillIds?: WorkitemsAttributeChangeList;
  statusCategory?: WorkitemsAttributeChangeWorkitemStatusCategory;
  statusId?: WorkitemsAttributeChangeString;
  ttl?: WorkitemsAttributeChangeInteger;
  utilizationLabelId?: WorkitemsAttributeChangeString;
  workbinId?: WorkitemsAttributeChangeString;
  wrapup?: WorkitemsAttributeChangeWrapupDelta;
  wrapupId?: WorkitemsAttributeChangeString;
}

export interface WorkitemFilter {
  /**
   * Attribute name.
   */
  name: string;
  /**
   * Filter operator.
   * Allowed values: EQ, NEQ, GT, LT, GTE, LTE, IN, CONTAINS, BETWEEN, BEGINS_WITH
   */
  operator: "EQ" | "NEQ" | "GT" | "LT" | "GTE" | "LTE" | "IN" | "CONTAINS" | "BETWEEN" | "BEGINS_WITH";
  /**
   * Attribute type.
   * Allowed values: String, Int
   */
  type: "String" | "Int";
  /**
   * List of values to be used in the filter.
   */
  values: string[];
}

export interface WorkitemFlowReference {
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

export interface WorkitemLanguageReference {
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

export interface WorkitemManualAssign {
  /**
   * The globally unique identifier for this user.
   */
  id: string;
}

export interface WorkitemOnAttributeChangeCondition {
  /**
   * The name of the workitem attribute whose change will be evaluated as part of the rule.
   * Allowed values: statusId, priority, assignmentState
   */
  attribute: "statusId" | "priority" | "assignmentState";
  /**
   * The value the attribute's new value is compared against. Compared for equality unless an operator is supplied. Null matches the attribute having been cleared, on clearable attributes.
   */
  newValue?: string;
  /**
   * The value the attribute is transitioning from. Not permitted for the priority attribute. Omitted or null matches any previous value.
   */
  oldValue?: string;
  /**
   * How the attribute's new value is compared against newValue. Required for the priority attribute; not permitted otherwise.
   * Allowed values: EQ, GT, LT, GTE, LTE
   */
  operator?: "EQ" | "GT" | "LT" | "GTE" | "LTE";
}

export interface WorkitemOnAttributeChangeConditionGroup {
  /**
   * The conditions to evaluate. Between 1 and 5 conditions are permitted per group.
   */
  conditions: WorkitemOnAttributeChangeCondition[];
  /**
   * How the conditions in this group are combined.
   * Allowed values: And, Or
   */
  operator: "And" | "Or";
}

export interface WorkitemOnAttributeChangeConditionUpdate {
  /**
   * The name of the workitem attribute whose change will be evaluated as part of the rule.
   * Allowed values: statusId, priority, assignmentState
   */
  attribute: "statusId" | "priority" | "assignmentState";
  /**
   * The value the attribute's new value is compared against. Compared for equality unless an operator is supplied. Null matches the attribute having been cleared, on clearable attributes.
   */
  newValue?: string;
  /**
   * The value the attribute is transitioning from. Not permitted for the priority attribute. Omitted or null matches any previous value.
   */
  oldValue?: string;
  /**
   * How the attribute's new value is compared against newValue. Only supported for the priority attribute.
   * Allowed values: EQ, GT, LT, GTE, LTE
   */
  operator?: "EQ" | "GT" | "LT" | "GTE" | "LTE";
}

export interface WorkitemOnAttributeChangeMatch {
  /**
   * The groups to evaluate. Between 1 and 5 groups are permitted.
   */
  groups: WorkitemOnAttributeChangeConditionGroup[];
  /**
   * How the results of the groups are combined. The conditions within each group are combined separately, by that group's own operator.
   * Allowed values: And, Or
   */
  operator: "And" | "Or";
}

export interface WorkitemOnAttributeChangeRule {
  /**
   * The rules action. If the condition criteria is met this action will be executed.
   */
  action?: WorkitemRuleAction;
  /**
   * The rules condition. If the condition criteria is met the rules action will be executed. Mutually exclusive with match; a rule carries exactly one of condition or match.
   */
  condition?: WorkitemOnAttributeChangeCondition;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Grouped match criteria combined with logical operators. Mutually exclusive with condition; a rule carries exactly one of condition or match.
   */
  match?: WorkitemOnAttributeChangeMatch;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The type of the rule.
   * Allowed values: OnCreate, OnAttributeChange, Date
   */
  type?: "OnCreate" | "OnAttributeChange" | "Date";
  /**
   * The Worktype containing the rule.
   */
  worktype?: WorktypeReference;
}

export interface WorkitemOnAttributeChangeRuleCreate {
  /**
   * The rules condition. If the condition criteria is met the rules action will be executed. Mutually exclusive with match; exactly one of condition or match must be provided.
   */
  condition?: WorkitemOnAttributeChangeCondition;
  /**
   * Grouped match criteria combined with logical operators. Mutually exclusive with condition; exactly one of condition or match must be provided.
   */
  match?: WorkitemOnAttributeChangeMatch;
  /**
   * The name of the rule.
   */
  name: string;
}

export interface WorkitemOnAttributeChangeRuleListing {
  after?: string;
  entities?: WorkitemOnAttributeChangeRule[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface WorkitemOnAttributeChangeRuleUpdate {
  /**
   * The rules condition. If the condition criteria is met the rules action will be executed. Mutually exclusive with match; supplying either replaces the rule's existing match criteria in full.
   */
  condition?: WorkitemOnAttributeChangeConditionUpdate;
  /**
   * Grouped match criteria combined with logical operators. Mutually exclusive with condition; the supplied object replaces the rule's existing match criteria in full.
   */
  match?: WorkitemOnAttributeChangeMatch;
  /**
   * The name of the rule.
   */
  name?: string;
}

export interface WorkitemOnCreateRule {
  /**
   * The rules action. If the condition criteria is met this action will be executed.
   */
  action?: WorkitemRuleAction;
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
   * The type of the rule.
   * Allowed values: OnCreate, OnAttributeChange, Date
   */
  type?: "OnCreate" | "OnAttributeChange" | "Date";
  /**
   * The Worktype containing the rule.
   */
  worktype?: WorktypeReference;
}

export interface WorkitemOnCreateRuleCreate {
  /**
   * The name of the rule.
   */
  name: string;
}

export interface WorkitemOnCreateRuleListing {
  after?: string;
  entities?: WorkitemOnCreateRule[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface WorkitemOnCreateRuleUpdate {
  /**
   * The name of the rule.
   */
  name?: string;
}

export interface WorkitemPagedEntityListing {
  entities?: Workitem[];
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  total?: number;
}

export interface WorkitemPostQueryEntityListing {
  after?: string;
  count?: number;
  entities?: Workitem[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface WorkitemQueryJobCreate {
  /**
   * List of entity attributes to be retrieved in the result.
   */
  attributes?: string[];
  /**
   * Interval end date to use to filter results based on create date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateIntervalEnd?: string;
  /**
   * Interval start date to use to filter results based on create date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateIntervalStart?: string;
  /**
   * List of entity attributes to be expanded in the result.
   */
  expands?: string[];
  /**
   * List of filter objects to be used in the search.
   */
  filters: WorkitemQueryJobFilter[];
  /**
   * The page number requested
   * Minimum: 1
   */
  pageNumber?: number;
  /**
   * The total page size requested. Default 25
   * Minimum: 1
   * Maximum: 200
   */
  pageSize?: number;
  /**
   * Query filters for nested attributes.
   */
  queryFilters?: WorkitemQueryJobQueryFilters[];
  /**
   * Sort
   */
  sort?: WorkitemQueryJobSort;
}

export interface WorkitemQueryJobError {
  /**
   * System defined error code for the error.
   */
  code?: string;
  /**
   * Error message for the failed job.
   */
  message?: string;
}

export interface WorkitemQueryJobFilter {
  /**
   * Attribute name. Valid filter names are: 'workbinId', 'id', 'typeId', 'priority', 'dateCreated', 'dateDue', 'statusId', 'dateClosed', 'externalContactId', 'assigneeId', 'assignmentState', 'queueId', 'externalTag', 'divisionId'
   */
  name: string;
  /**
   * Filter operator.
   * Allowed values: EQ, NEQ, GT, LT, GTE, LTE, IN, CONTAINS, BETWEEN, BEGINS_WITH
   */
  operator: "EQ" | "NEQ" | "GT" | "LT" | "GTE" | "LTE" | "IN" | "CONTAINS" | "BETWEEN" | "BEGINS_WITH";
  /**
   * List of values to be used in the filter.
   */
  values: string[];
}

export interface WorkitemQueryJobQueryFilters {
  /**
   * Query filter criteria.
   */
  criteria: WorkitemQueryJobQueryFiltersCriteria[];
  /**
   * Name of the attribute to filter.
   * Allowed values: customFields
   */
  name: "customFields";
  /**
   * Query filter logical operator to join criteria.
   * Allowed values: AND, OR
   */
  operator?: "AND" | "OR";
}

export interface WorkitemQueryJobQueryFiltersCriteria {
  /**
   * Query filter logical operator to join predicates.
   * Allowed values: AND, OR
   */
  operator?: "AND" | "OR";
  /**
   * Query filter predicates. Number of predicates within the query filter should be between 1 and 5.
   */
  predicates: WorkitemQueryJobQueryFiltersPredicate[];
}

export interface WorkitemQueryJobQueryFiltersPredicate {
  /**
   * Property name.
   */
  name: string;
  /**
   * Query filter predicate operator.
   * Allowed values: EQ, NEQ, GT, LT, GTE, LTE, IN, CONTAINS, BETWEEN, BEGINS_WITH, EXISTS
   */
  operator: "EQ" | "NEQ" | "GT" | "LT" | "GTE" | "LTE" | "IN" | "CONTAINS" | "BETWEEN" | "BEGINS_WITH" | "EXISTS";
  /**
   * List of values to be used in the query filter predicate.
   */
  values?: Record<string, unknown>[];
}

export interface WorkitemQueryJobResponse {
  /**
   * The date the job finished. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateFinished?: string;
  /**
   * The date the job was started. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateStarted?: string;
  /**
   * The error associated with the query job, if the state is Failed
   */
  error?: WorkitemQueryJobError;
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
   * The state of the query job
   * Allowed values: Queued, Running, Succeeded, Failed
   */
  state?: "Queued" | "Running" | "Succeeded" | "Failed";
}

export interface WorkitemQueryJobSort {
  /**
   * Sort Ascending
   */
  ascending?: boolean;
  /**
   * The key of the custom field to sort by. Required when name is 'customFields' and must not be set otherwise.
   */
  customField?: string;
  /**
   * Specify an attribute for sorting. Use 'customFields' to sort by a custom field, in which case the customField property is required.
   * Allowed values: dateDue, dateCreated, priority, customFields
   */
  name?: "dateDue" | "dateCreated" | "priority" | "customFields";
}

export interface WorkitemQueryPostRequest {
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /**
   * List of entity attributes to be retrieved in the result.
   */
  attributes?: string[];
  /**
   * List of entity attributes to be expanded in the result.
   */
  expands?: string[];
  /**
   * List of filter objects to be used in the search. Valid filter names are: 'workbinId', 'typeId, 'assigneeId', 'id', 'name', 'description', 'languageId', 'priority', 'dateCreated', 'dateModified', 'dateDue', 'dateExpires', 'durationInSeconds', 'ttl', 'statusId', 'statusCategory', 'dateClosed', 'externalContactId', 'reporterId', 'queueId', 'externalTag', 'modifiedBy', 'assignmentState', 'divisionId', 'caseId', 'externalContactId', 'customFields.<custom field name>'
   */
  filters: WorkitemFilter[];
  /**
   * Limit the number of entities to return. It is not guaranteed that the requested number of entities will be filled in a single request. If an `after` key is returned as part of the response it is possible that more entities that match the filter criteria exist. Maximum of 200.
   */
  pageSize?: number;
  /**
   * Specify the value 'Count' for this parameter in order to return only the record count.
   * Allowed values: Count
   */
  select?: "Count";
  /**
   * Sort
   */
  sort?: WorkitemQuerySort;
}

export interface WorkitemQuerySort {
  /**
   * Sort Ascending
   */
  ascending?: boolean;
  /**
   * Specify an attribute for sorting. It's possible to use an attribute both for sorting and in the query at the same time, but these restrictions apply: Only the operators EQ, LT, LTE, GT, GTE, BETWEEN and BEGINS_WITH are supported and the attribute can't be present in more than one filter.
   * Allowed values: dateDue, priority
   */
  name?: "dateDue" | "priority";
}

export interface WorkitemQueueReference {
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

export interface WorkitemReference {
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

export interface WorkitemRoutingSkillReference {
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

export interface WorkitemRuleAction {
  /**
   * Allowed values: LaunchFlow
   */
  type?: "LaunchFlow";
}

export interface WorkitemRuleSettings {
  /**
   * When set to true, the worktypes flow rules will be processed. Default value is false.
   */
  flowRulesEnabled?: boolean;
}

export interface WorkitemSchema {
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
   * The version of the Workitem custom attribute schema.
   */
  version: number;
}

export interface WorkitemScoredAgent {
  /**
   * The agent
   */
  agent?: UserReference;
  /**
   * Agent's score for the workitem, from 0 - 100, higher being better
   */
  score?: number;
}

export interface WorkitemScoredAgentDelta {
  id?: string;
  score?: number;
}

export interface WorkitemScoredAgentRequest {
  /**
   * An agents ID. Must be a valid UUID.
   */
  id?: string;
  /**
   * Agent's score for the workitem, from 0 - 100, higher being better
   */
  score?: number;
}

export interface WorkitemScriptReference {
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

export interface WorkitemStatus {
  /**
   * Terminate workitem on selection of status. Applicable only for statuses in the Closed category.
   */
  autoTerminateWorkitem?: boolean;
  /**
   * The Category of the Status.
   * Allowed values: Open, InProgress, Waiting, Closed, Unknown
   */
  category?: "Open" | "InProgress" | "Waiting" | "Closed" | "Unknown";
  /**
   * Default destination status to which this Status will transition to if auto status transition enabled.
   */
  defaultDestinationStatus?: WorkitemStatusReference;
  /**
   * The description of the Status.
   */
  description?: string;
  /**
   * The Statuses the Status can transition to.
   */
  destinationStatuses?: WorkitemStatusReference[];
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
   * Delay in seconds for auto status transition
   */
  statusTransitionDelaySeconds?: number;
  /**
   * Time is represented as an ISO-8601 string without a timezone. For example: HH:mm:ss.SSS
   */
  statusTransitionTime?: string;
  /**
   * The Worktype containing the Status.
   */
  worktype?: WorktypeReference;
}

export interface WorkitemStatusCreate {
  /**
   * Terminate workitem on selection of status. Applicable only for statuses in the Closed category.
   */
  autoTerminateWorkitem?: boolean;
  /**
   * The Category of the Status.
   * Allowed values: Open, InProgress, Waiting, Closed, Unknown
   */
  category: "Open" | "InProgress" | "Waiting" | "Closed" | "Unknown";
  /**
   * Default destination status to which this Status will transition to if auto status transition enabled.
   */
  defaultDestinationStatusId?: string;
  /**
   * The description of the Status. Maximum length of 512 characters.
   */
  description?: string;
  /**
   * A list of destination Statuses where a Workitem with this Status can transition to. If the list is empty Workitems with this Status can transition to all other Statuses defined on the Worktype. A Status can have a maximum of 24 destinations.
   */
  destinationStatusIds?: string[];
  /**
   * The name of the Status. Valid length between 3 and 256 characters.
   */
  name: string;
  /**
   * Delay in seconds for auto status transition. Required if defaultDestinationStatusId is provided.
   */
  statusTransitionDelaySeconds?: number;
  /**
   * Time is represented as an ISO-8601 string without a timezone. For example: HH:mm:ss.SSS
   */
  statusTransitionTime?: string;
}

export interface WorkitemStatusListing {
  entities?: WorkitemStatus[];
  selfUri?: string;
  total?: number;
}

export interface WorkitemStatusReference {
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

export interface WorkitemStatusUpdate {
  /**
   * Terminate workitem on selection of status. Applicable only for statuses in the Closed category.
   */
  autoTerminateWorkitem?: boolean;
  /**
   * Default destination status to which this Status will transition to if auto status transition enabled.
   */
  defaultDestinationStatusId?: string;
  /**
   * The description of the Status. Maximum length of 512 characters.
   */
  description?: string;
  /**
   * A list of destination Statuses where a Workitem with this Status can transition to. If the list is empty Workitems with this Status can transition to all other Statuses defined on the Worktype. A Status can have a maximum of 24 destinations.
   */
  destinationStatusIds?: string[];
  /**
   * The name of the Status. Valid length between 3 and 256 characters.
   */
  name?: string;
  /**
   * Delay in seconds for auto status transition. Required if defaultDestinationStatusId is provided.
   */
  statusTransitionDelaySeconds?: number;
  /**
   * Time is represented as an ISO-8601 string without a timezone. For example: HH:mm:ss.SSS
   */
  statusTransitionTime?: string;
}

export interface WorkitemTerminate {
  /**
   * The ID of the status the workitem should be updated to when terminating. The status must be a 'Closed' category status.
   */
  statusId?: string;
}

export interface WorkitemUpdate {
  /**
   * The ID of the assignee of the Workitem. If supplied it must be a valid UUID.
   */
  assigneeId?: string;
  /**
   * Set this value to AgentAssignmentAlerting and supply an 'assigneeId' to assign the workitem to an agent and alert the agent of the assignment. Set this value to QueueAssignmentAlerting and supply a 'queueId' to route the workitem to an agent who is a member of the queue and alert the agent.
   * Allowed values: AgentAssignmentAlerting, QueueAssignmentAlerting
   */
  assignmentOperation?: "AgentAssignmentAlerting" | "QueueAssignmentAlerting";
  /**
   * The assignment state of the Workitem.
   * Allowed values: Unknown, AcdStarted, Alerting, AlertTimeout, AcdCancelled, Terminated, Idle, Declined, Connected, Disconnected, Parked, Held, AcdExpired
   */
  assignmentState?: string;
  /**
   * Set it to false to disable auto status transition. By default, it is enabled.
   */
  autoStatusTransition?: boolean;
  /**
   * Custom fields defined in the schema referenced by the worktype of the workitem. If set to {}, the existing keys and values will be removed.
   */
  customFields?: Record<string, Record<string, unknown>>;
  /**
   * The closed date of the Workitem. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateClosed?: string;
  /**
   * The due date of the Workitem. Can not be greater than 365 days from the current time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateDue?: string;
  /**
   * The expiry date of the Workitem. Can not be greater than 365 days from the current time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateExpires?: string;
  /**
   * The description of the Workitem. Maximum length of 512 characters.
   */
  description?: string;
  /**
   * The estimated duration in seconds to complete the Workitem. Maximum of 365 days.
   */
  durationSeconds?: number;
  /**
   * The ID of the external contact of the Workitem. Must be a valid UUID.
   */
  externalContactId?: string;
  /**
   * The external tag of the Workitem.
   */
  externalTag?: string;
  /**
   * The ID of language of the Workitem. Must be a valid UUID.
   */
  languageId?: string;
  /**
   * The name of the Workitem. Valid length between 3 and 256 characters.
   */
  name?: string;
  /**
   * The preferred agent IDs of the Workitem. Must be valid UUIDs.
   */
  preferredAgentIds?: string[];
  /**
   * The priority of the Workitem. The valid range is between -25,000,000 and 25,000,000.
   */
  priority?: number;
  /**
   * The ID of the Workitems queue. Must be a valid UUID.
   */
  queueId?: string;
  /**
   * A list of scored agents for the Workitem. A workitem can have a maximum of 20 scored agents.
   */
  scoredAgents?: WorkitemScoredAgentRequest[];
  /**
   * The ID of the Workitems script. Must be a valid UUID.
   */
  scriptId?: string;
  /**
   * The skill IDs of the Workitem. Must be valid UUIDs.
   */
  skillIds?: string[];
  /**
   * The ID of the Status of the Workitem.
   */
  statusId?: string;
  /**
   * The epoch timestamp in seconds specifying the time to live for the Workitem. Can not be greater than 365 days from the current time.
   */
  ttl?: number;
  /**
   * The ID of the utilization label of the Workitem. Must be a valid UUID.
   */
  utilizationLabelId?: string;
  /**
   * The ID of Workbin that contains the Workitem.
   */
  workbinId?: string;
}

export interface WorkitemUtilizationLabelReference {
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

export interface WorkitemVersion {
  /**
   * The duration in seconds before an alert will timeout.
   */
  alertTimeoutSeconds?: number;
  /**
   * The assignee of the Workitem.
   */
  assignee?: UserReferenceWithName;
  /**
   * The assignment state of the workitem.
   * Allowed values: Unknown, AcdStarted, Alerting, AlertTimeout, AcdCancelled, Terminated, Idle, Declined, Connected, Disconnected, Parked, Held, AcdExpired
   */
  assignmentState?: string;
  /**
   * Set it to false to disable auto status transition. By default, it is enabled.
   */
  autoStatusTransition?: boolean;
  /**
   * Auto status transition details of Workitem.
   */
  autoStatusTransitionDetail?: AutoStatusTransitionDetail;
  /**
   * Custom fields defined in the schema referenced by the Workitem.
   */
  customFields?: Record<string, Record<string, unknown>>;
  /**
   * The assignment state change date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateAssignmentStateChanged?: string;
  /**
   * The date the Workitem was closed. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateClosed?: string;
  /**
   * The creation date of the Workitem. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * The due date of the Workitem. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateDue?: string;
  /**
   * The expiry date of the Workitem. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateExpires?: string;
  /**
   * The modified date of the Workitem. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The State change date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateStatusChanged?: string;
  /**
   * The description of the Workitem.
   */
  description?: string;
  /**
   * The division to which this entity belongs.
   */
  division?: Division;
  /**
   * The estimated duration in seconds to complete the workitem.
   */
  durationSeconds?: number;
  /**
   * The external contact of the Workitem.
   */
  externalContact?: ExternalContactReference;
  /**
   * The external tag of the Workitem.
   */
  externalTag?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The language of the Workitem.
   */
  language?: WorkitemLanguageReference;
  /**
   * The User who modified the Workitem.
   */
  modifiedBy?: UserReference;
  /**
   * The name of the Workitem.
   */
  name?: string;
  /**
   * The preferred agents of the Workitem.
   */
  preferredAgents?: UserReference[];
  /**
   * The priority of the Workitem. The valid range is between -25,000,000 and 25,000,000.
   */
  priority?: number;
  /**
   * The Workitems queue.
   */
  queue?: WorkitemQueueReference;
  /**
   * The reporter of the Workitem.
   */
  reporter?: UserReferenceWithName;
  /**
   * The schema defining the custom fields of the Workitem. The schema is inherited from the Workitems Worktype at creation time.
   */
  schema?: WorkitemSchema;
  /**
   * A list of scored agents for the Workitem.
   */
  scoredAgents?: WorkitemScoredAgent[];
  /**
   * The script that will be executed for the Workitem.
   */
  script?: WorkitemScriptReference;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The skills of the Workitem.
   */
  skills?: WorkitemRoutingSkillReference[];
  /**
   * The current Status of the Workitem.
   */
  status?: WorkitemStatusReference;
  /**
   * The Category of the current Status of the Workitem.
   * Allowed values: Open, InProgress, Waiting, Closed, Unknown
   */
  statusCategory?: "Open" | "InProgress" | "Waiting" | "Closed" | "Unknown";
  /**
   * The time to live of the Workitem in seconds.
   */
  ttl?: number;
  /**
   * The Worktype of the Workitem.
   */
  type?: WorktypeReference;
  /**
   * The utilization label of the Workitem.
   */
  utilizationLabel?: WorkitemUtilizationLabelReference;
  /**
   * Version
   */
  version?: number;
  /**
   * The Workbin that contains the Workitem.
   */
  workbin?: WorkbinReference;
}

export interface WorkitemVersionListing {
  after?: string;
  entities?: WorkitemVersion[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface WorkitemWrapup {
  /**
   * The modified date of the Workitem when the wrapup code was added. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The user who added the wrapup code to the workitem.
   */
  modifiedBy?: UserReference;
  /**
   * The user for whom wrapup code was added. This may be the same as modifiedBy.
   */
  user?: UserReference;
  /**
   * Workitem that the wrapup code has been added to.
   */
  workitem?: WorkitemReference;
  /**
   * The wrapup code used in the workitem.
   */
  wrapupCode?: WrapupIdReference;
}

export interface WorkitemWrapupEntityListing {
  entities?: WorkitemWrapup[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface WorkitemWrapupUpdate {
  /**
   * Action to be performed for the wrapup code.
   * Allowed values: Add, Remove
   */
  action: "Add" | "Remove";
  /**
   * The wrapup code which will be added/removed.
   */
  wrapupCode: string;
}

export interface WorkitemsAttributeChangeBoolean {
  /**
   * New property value
   */
  newValue?: boolean;
  /**
   * Old property value
   */
  oldValue?: boolean;
}

export interface WorkitemsAttributeChangeInstant {
  /**
   * New property value. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  newValue?: string;
  /**
   * Old property value. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  oldValue?: string;
}

export interface WorkitemsAttributeChangeInteger {
  /**
   * New property value
   */
  newValue?: number;
  /**
   * Old property value
   */
  oldValue?: number;
}

export interface WorkitemsAttributeChangeList {
  /**
   * New property value
   */
  newValue?: Record<string, unknown>[];
  /**
   * Old property value
   */
  oldValue?: Record<string, unknown>[];
}

export interface WorkitemsAttributeChangeListWorkitemScoredAgentDelta {
  /**
   * New property value
   */
  newValue?: WorkitemScoredAgentDelta[];
  /**
   * Old property value
   */
  oldValue?: WorkitemScoredAgentDelta[];
}

export interface WorkitemsAttributeChangeMap {
  /**
   * New property value
   */
  newValue?: Record<string, Record<string, unknown>>;
  /**
   * Old property value
   */
  oldValue?: Record<string, Record<string, unknown>>;
}

export interface WorkitemsAttributeChangeString {
  /**
   * New property value
   */
  newValue?: string;
  /**
   * Old property value
   */
  oldValue?: string;
}

export interface WorkitemsAttributeChangeWorkitemRuleSettings {
  /**
   * New property value
   */
  newValue?: WorkitemRuleSettings;
  /**
   * Old property value
   */
  oldValue?: WorkitemRuleSettings;
}

export interface WorkitemsAttributeChangeWorkitemStatusCategory {
  /**
   * New property value
   * Allowed values: Open, InProgress, Waiting, Closed, Unknown
   */
  newValue?: "Open" | "InProgress" | "Waiting" | "Closed" | "Unknown";
  /**
   * Old property value
   * Allowed values: Open, InProgress, Waiting, Closed, Unknown
   */
  oldValue?: "Open" | "InProgress" | "Waiting" | "Closed" | "Unknown";
}

export interface WorkitemsAttributeChangeWrapupDelta {
  /**
   * New property value
   */
  newValue?: WrapupDelta;
  /**
   * Old property value
   */
  oldValue?: WrapupDelta;
}

export interface WorkitemsChangeWorkbinDelta {
  /**
   * The changes that originated this version
   */
  delta?: WorkbinDelta;
  /**
   * modifiedBy
   */
  modifiedBy?: UserReference;
  /**
   * Version
   */
  version?: number;
}

export interface WorkitemsChangeWorkitemDelta {
  /**
   * The changes that originated this version
   */
  delta?: WorkitemDelta;
  /**
   * modifiedBy
   */
  modifiedBy?: UserReference;
  /**
   * Version
   */
  version?: number;
}

export interface WorkitemsChangeWorktypeDelta {
  /**
   * The changes that originated this version
   */
  delta?: WorktypeDelta;
  /**
   * modifiedBy
   */
  modifiedBy?: UserReference;
  /**
   * Version
   */
  version?: number;
}

export interface Worktype {
  /**
   * When set to true, Workitems will be sent to the queue of the Worktype as they are created. Default value is false.
   */
  assignmentEnabled?: boolean;
  /**
   * The creation date of the Worktype. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * The modified date of the Worktype. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The default due duration in seconds for Workitems created from the Worktype.
   */
  defaultDueDurationSeconds?: number;
  /**
   * The default duration in seconds for Workitems created from the Worktype.
   */
  defaultDurationSeconds?: number;
  /**
   * The default expiration time in seconds for Workitems created from the Worktype.
   */
  defaultExpirationSeconds?: number;
  /**
   * The default language for Workitems created from the Worktype.
   */
  defaultLanguage?: WorkitemLanguageReference;
  /**
   * The default priority for Workitems created from the Worktype. The valid range is between -25,000,000 and 25,000,000.
   */
  defaultPriority?: number;
  /**
   * The default queue for Workitems created from the Worktype.
   */
  defaultQueue?: WorkitemQueueReference;
  /**
   * The default script for Workitems created from the Worktype.
   */
  defaultScript?: WorkitemScriptReference;
  /**
   * The default skills for Workitems created from the Worktype.
   */
  defaultSkills?: WorkitemRoutingSkillReference[];
  /**
   * The default status for Workitems created from the Worktype.
   */
  defaultStatus?: WorkitemStatusReference;
  /**
   * The default time to time to live in seconds for Workitems created from the Worktype.
   */
  defaultTtlSeconds?: number;
  /**
   * The default Workbin for Workitems created from the Worktype.
   */
  defaultWorkbin?: WorkbinReference;
  /**
   * The description of the Worktype.
   */
  description?: string;
  /**
   * The division to which this entity belongs.
   */
  division?: Division;
  /**
   * The flow associated with the Worktype.
   */
  flow?: WorkitemFlowReference;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The id of the User who modified the Worktype.
   */
  modifiedBy?: UserReference;
  /**
   * The name of the Worktype.
   */
  name?: string;
  /**
   * Settings for the worktypes rules.
   */
  ruleSettings?: WorkitemRuleSettings;
  /**
   * The schema defining the custom attributes for Workitems created from the Worktype.
   */
  schema?: WorkitemSchema;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The target service level for Workitems created from the Worktype. The default value is 100.
   */
  serviceLevelTarget?: number;
  /**
   * The list of possible statuses for Workitems created from the Worktype.
   */
  statuses?: WorkitemStatus[];
  /**
   * When set to true, will allow Workitems to be associated with External Contacts that are not assigned to any division. Default value is true.
   */
  unassignedDivisionContactsEnabled?: boolean;
}

export interface WorktypeChangeListing {
  after?: string;
  entities?: WorkitemsChangeWorktypeDelta[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface WorktypeCreate {
  /**
   * When set to true, Workitems will be sent to the queue of the Worktype as they are created. Default value is false.
   */
  assignmentEnabled?: boolean;
  /**
   * The default due duration in seconds for Workitems created from the Worktype. Maximum of 365 days.
   * Minimum: 0
   * Maximum: 3.1536e+07
   */
  defaultDueDurationSeconds?: number;
  /**
   * The default duration in seconds for Workitems created from the Worktype. Maximum of 365 days.
   * Minimum: 0
   * Maximum: 3.1536e+07
   */
  defaultDurationSeconds?: number;
  /**
   * The default expiration time in seconds for Workitems created from the Worktype. Maximum of 365 days.
   * Minimum: 0
   * Maximum: 3.1536e+07
   */
  defaultExpirationSeconds?: number;
  /**
   * The ID of the default language for Workitems created from the Worktype. Must be a valid UUID.
   */
  defaultLanguageId?: string;
  /**
   * The default priority for Workitems created from the Worktype. The valid range is between -25,000,000 and 25,000,000.
   * Minimum: -2.5e+07
   * Maximum: 2.5e+07
   */
  defaultPriority?: number;
  /**
   * The ID of the default queue for Workitems created from the Worktype. Must be a valid UUID.
   */
  defaultQueueId?: string;
  /**
   * The default script for Workitems created from the Worktype. Must be a valid UUID.
   */
  defaultScriptId?: string;
  /**
   * The IDs of the default skills for Workitems created from the Worktype. Must be valid UUIDs. Maximum of 20 IDs
   */
  defaultSkillIds?: string[];
  /**
   * The default time to time to live in seconds for Workitems created from the Worktype. The valid range is between 1 and 365 days.
   * Minimum: 86400
   * Maximum: 3.1536e+07
   */
  defaultTtlSeconds?: number;
  /**
   * The ID of the default Workbin for Workitems created from the Worktype.
   */
  defaultWorkbinId: string;
  /**
   * The description of the Worktype. Maximum length of 512 characters.
   */
  description?: string;
  /**
   * Set to true to disable default status creation. Default statuses are created with the Worktype by default
   */
  disableDefaultStatusCreation?: boolean;
  /**
   * The ID of the division the Worktype belongs to. Defaults to the default Workbin division ID. The Worktype must be in the same division as its default Workbin.
   */
  divisionId?: string;
  /**
   * The name of the Worktype. Valid length between 3 and 256 characters.
   */
  name: string;
  /**
   * Settings for the worktypes rules.
   */
  ruleSettings?: WorkitemRuleSettings;
  /**
   * The ID of the custom attribute schema for Workitems created from the Worktype. Must be a valid UUID.
   */
  schemaId?: string;
  /**
   * The version of the Worktypes custom attribute schema. The latest schema version will be used if this property is not set.
   */
  schemaVersion?: number;
  /**
   * The target service level for Workitems created from the Worktype. The default value is 100.
   * Minimum: 1
   * Maximum: 100
   */
  serviceLevelTarget?: number;
  /**
   * When set to true, will allow Workitems to be associated with External Contacts that are not assigned to any division. Default value is true.
   */
  unassignedDivisionContactsEnabled?: boolean;
}

export interface WorktypeDelta {
  assignmentEnabled?: WorkitemsAttributeChangeBoolean;
  dateModified?: WorkitemsAttributeChangeInstant;
  defaultDueDurationSeconds?: WorkitemsAttributeChangeInteger;
  defaultDurationSeconds?: WorkitemsAttributeChangeInteger;
  defaultExpirationSeconds?: WorkitemsAttributeChangeInteger;
  defaultLanguageId?: WorkitemsAttributeChangeString;
  defaultPriority?: WorkitemsAttributeChangeInteger;
  defaultQueueId?: WorkitemsAttributeChangeString;
  defaultScriptId?: WorkitemsAttributeChangeString;
  defaultSkillIds?: WorkitemsAttributeChangeList;
  defaultStatusId?: WorkitemsAttributeChangeString;
  defaultTtlSeconds?: WorkitemsAttributeChangeInteger;
  defaultWorkbinId?: WorkitemsAttributeChangeString;
  description?: WorkitemsAttributeChangeString;
  flowId?: WorkitemsAttributeChangeString;
  modifiedBy?: WorkitemsAttributeChangeString;
  name?: WorkitemsAttributeChangeString;
  ruleSettings?: WorkitemsAttributeChangeWorkitemRuleSettings;
  schemaId?: WorkitemsAttributeChangeString;
  schemaVersion?: WorkitemsAttributeChangeString;
  serviceLevelTarget?: WorkitemsAttributeChangeInteger;
  statuses?: WorkitemsAttributeChangeList;
  unassignedDivisionContactsEnabled?: WorkitemsAttributeChangeBoolean;
}

export interface WorktypeQueryEntityListing {
  after?: string;
  /**
   * Count of items returned by the query. Refer to the "select" request parameter for more information.
   */
  count?: number;
  entities?: Worktype[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface WorktypeQueryRequest {
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /**
   * List of entity attributes to be retrieved in the result.
   */
  attributes?: string[];
  /**
   * List of entity attributes to be expanded in the result.
   * Allowed values: schema
   */
  expands?: "schema";
  /**
   * List of filter objects to be used in the search. Valid filter names are: 'divisionId', 'id', 'name', 'description', 'defaultWorkbinId', 'defaultDurationSeconds', 'defaultExpirationSeconds', 'defaultDueDurationSeconds', 'defaultPriority', 'defaultLanguageId', 'defaultTtlSeconds', 'assignmentEnabled', 'defaultQueueId', 'schemaId', 'schemaVersion', 'dateCreated', 'dateModified', 'modifiedBy'
   */
  filters: WorkitemFilter[];
  /**
   * Limit the number of entities to return. It is not guaranteed that the requested number of entities will be filled in a single request. If an `after` key is returned as part of the response it is possible that more entities that match the filter criteria exist. Maximum of 200.
   */
  pageSize?: number;
  /**
   * Specify the value 'Count' for this parameter in order to return only the record count.
   * Allowed values: Count
   */
  select?: "Count";
  /**
   * Sort
   */
  sort?: WorktypeQuerySort;
}

export interface WorktypeQuerySort {
  /**
   * Sort Ascending
   */
  ascending?: boolean;
  /**
   * Specify an attribute for sorting. It's possible to use an attribute both for sorting and in the query at the same time, but these restrictions apply: Only the operators EQ, LT, LTE, GT, GTE, BETWEEN and BEGINS_WITH are supported and the attribute can't be present in more than one filter.
   * Allowed values: dateModified, name
   */
  name?: "dateModified" | "name";
}

export interface WorktypeReference {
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

export interface WorktypeUpdate {
  /**
   * When set to true, Workitems will be sent to the queue of the Worktype as they are created. Default value is false.
   */
  assignmentEnabled?: boolean;
  /**
   * The default due duration in seconds for Workitems created from the Worktype. Maximum of 365 days.
   * Minimum: 0
   * Maximum: 3.1536e+07
   */
  defaultDueDurationSeconds?: number;
  /**
   * The default duration in seconds for Workitems created from the Worktype. Maximum of 365 days.
   * Minimum: 0
   * Maximum: 3.1536e+07
   */
  defaultDurationSeconds?: number;
  /**
   * The default expiration time in seconds for Workitems created from the Worktype. Maximum of 365 days.
   * Minimum: 0
   * Maximum: 3.1536e+07
   */
  defaultExpirationSeconds?: number;
  /**
   * The ID of the default language for Workitems created from the Worktype. Must be a valid UUID.
   */
  defaultLanguageId?: string;
  /**
   * The default priority for Workitems created from the Worktype. The valid range is between -25,000,000 and 25,000,000.
   * Minimum: -2.5e+07
   * Maximum: 2.5e+07
   */
  defaultPriority?: number;
  /**
   * The ID of the default queue for Workitems created from the Worktype. Must be a valid UUID.
   */
  defaultQueueId?: string;
  /**
   * The default script for Workitems created from the Worktype. Must be a valid UUID.
   */
  defaultScriptId?: string;
  /**
   * The IDs of the default skills for Workitems created from the Worktype. Must be valid UUIDs. Maximum of 20 IDs
   */
  defaultSkillIds?: string[];
  /**
   * The ID of the default status for Workitems created from the Worktype. Must be a valid UUID.
   */
  defaultStatusId?: string;
  /**
   * The default time to time to live in seconds for Workitems created from the Worktype. The valid range is between 1 and 365 days.
   * Minimum: 86400
   * Maximum: 3.1536e+07
   */
  defaultTtlSeconds?: number;
  /**
   * The ID of the default Workbin for Workitems created from the Worktype.
   */
  defaultWorkbinId?: string;
  /**
   * The description of the Worktype. Maximum length of 512 characters.
   */
  description?: string;
  /**
   * The name of the Worktype. Valid length between 3 and 256 characters.
   */
  name?: string;
  /**
   * Settings for the worktypes rules.
   */
  ruleSettings?: WorkitemRuleSettings;
  /**
   * The ID of the custom attribute schema for Workitems created from the Worktype. Must be a valid UUID.
   */
  schemaId?: string;
  /**
   * The version of the Worktypes custom attribute schema. The latest schema version will be used if this property is not set.
   */
  schemaVersion?: number;
  /**
   * The target service level for Workitems created from the Worktype. The default value is 100.
   * Minimum: 1
   * Maximum: 100
   */
  serviceLevelTarget?: number;
  /**
   * When set to true, will allow Workitems to be associated with External Contacts that are not assigned to any division. Default value is true.
   */
  unassignedDivisionContactsEnabled?: boolean;
}

export interface WorktypeVersion {
  /**
   * When set to true, Workitems will be sent to the queue of the Worktype as they are created. Default value is false.
   */
  assignmentEnabled?: boolean;
  /**
   * The creation date of the Worktype. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * The modified date of the Worktype. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The default due duration in seconds for Workitems created from the Worktype.
   */
  defaultDueDurationSeconds?: number;
  /**
   * The default duration in seconds for Workitems created from the Worktype.
   */
  defaultDurationSeconds?: number;
  /**
   * The default expiration time in seconds for Workitems created from the Worktype.
   */
  defaultExpirationSeconds?: number;
  /**
   * The default language for Workitems created from the Worktype.
   */
  defaultLanguage?: WorkitemLanguageReference;
  /**
   * The default priority for Workitems created from the Worktype. The valid range is between -25,000,000 and 25,000,000.
   */
  defaultPriority?: number;
  /**
   * The default queue for Workitems created from the Worktype.
   */
  defaultQueue?: WorkitemQueueReference;
  /**
   * The default script for Workitems created from the Worktype.
   */
  defaultScript?: WorkitemScriptReference;
  /**
   * The default skills for Workitems created from the Worktype.
   */
  defaultSkills?: WorkitemRoutingSkillReference[];
  /**
   * The default status for Workitems created from the Worktype.
   */
  defaultStatus?: WorkitemStatusReference;
  /**
   * The default time to time to live in seconds for Workitems created from the Worktype.
   */
  defaultTtlSeconds?: number;
  /**
   * The default Workbin for Workitems created from the Worktype.
   */
  defaultWorkbin?: WorkbinReference;
  /**
   * The description of the Worktype.
   */
  description?: string;
  /**
   * The division to which this entity belongs.
   */
  division?: Division;
  /**
   * The flow associated with the Worktype.
   */
  flow?: WorkitemFlowReference;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The id of the User who modified the Worktype.
   */
  modifiedBy?: UserReference;
  /**
   * The name of the Worktype.
   */
  name?: string;
  /**
   * Settings for the worktypes rules.
   */
  ruleSettings?: WorkitemRuleSettings;
  /**
   * The schema defining the custom attributes for Workitems created from the Worktype.
   */
  schema?: WorkitemSchema;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The target service level for Workitems created from the Worktype. The default value is 100.
   */
  serviceLevelTarget?: number;
  /**
   * The list of possible statuses for Workitems created from the Worktype.
   */
  statuses?: WorkitemStatus[];
  /**
   * When set to true, will allow Workitems to be associated with External Contacts that are not assigned to any division. Default value is true.
   */
  unassignedDivisionContactsEnabled?: boolean;
  /**
   * Version
   */
  version?: number;
}

export interface WorktypeVersionListing {
  after?: string;
  entities?: WorktypeVersion[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface WrapupDelta {
  /**
   * Allowed values: Add, Remove
   */
  action?: "Add" | "Remove";
  code?: string;
  userId?: string;
}

export interface WrapupIdReference {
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

/** Options for {@link deleteTaskmanagementWorkbin}. */
export interface deleteTaskmanagementWorkbinOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteTaskmanagementWorkbin calls the DELETE /api/v2/taskmanagement/workbins/{workbinId} endpoint. Delete a workbin
 */
export declare function deleteTaskmanagementWorkbin(
  client: GenesysPKCEClient,
  workbinId: string,
  options?: deleteTaskmanagementWorkbinOptions
): Promise<void>;

/** Options for {@link deleteTaskmanagementWorkitem}. */
export interface deleteTaskmanagementWorkitemOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteTaskmanagementWorkitem calls the DELETE /api/v2/taskmanagement/workitems/{workitemId} endpoint. Delete a workitem
 */
export declare function deleteTaskmanagementWorkitem(
  client: GenesysPKCEClient,
  workitemId: string,
  options?: deleteTaskmanagementWorkitemOptions
): Promise<void>;

/** Options for {@link deleteTaskmanagementWorkitemsBulkAddJob}. */
export interface deleteTaskmanagementWorkitemsBulkAddJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteTaskmanagementWorkitemsBulkAddJob calls the DELETE /api/v2/taskmanagement/workitems/bulk/add/jobs/{bulkJobId} endpoint. Delete a bulk add job
 */
export declare function deleteTaskmanagementWorkitemsBulkAddJob(
  client: GenesysPKCEClient,
  bulkJobId: string,
  options?: deleteTaskmanagementWorkitemsBulkAddJobOptions
): Promise<void>;

/** Options for {@link deleteTaskmanagementWorkitemsBulkTerminateJob}. */
export interface deleteTaskmanagementWorkitemsBulkTerminateJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteTaskmanagementWorkitemsBulkTerminateJob calls the DELETE /api/v2/taskmanagement/workitems/bulk/terminate/jobs/{bulkJobId} endpoint. Delete a Bulk job
 */
export declare function deleteTaskmanagementWorkitemsBulkTerminateJob(
  client: GenesysPKCEClient,
  bulkJobId: string,
  options?: deleteTaskmanagementWorkitemsBulkTerminateJobOptions
): Promise<void>;

/** Options for {@link deleteTaskmanagementWorkitemsSchema}. */
export interface deleteTaskmanagementWorkitemsSchemaOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteTaskmanagementWorkitemsSchema calls the DELETE /api/v2/taskmanagement/workitems/schemas/{schemaId} endpoint. Delete a schema
 */
export declare function deleteTaskmanagementWorkitemsSchema(
  client: GenesysPKCEClient,
  schemaId: string,
  options?: deleteTaskmanagementWorkitemsSchemaOptions
): Promise<void>;

/** Options for {@link deleteTaskmanagementWorktype}. */
export interface deleteTaskmanagementWorktypeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteTaskmanagementWorktype calls the DELETE /api/v2/taskmanagement/worktypes/{worktypeId} endpoint. Delete a worktype
 */
export declare function deleteTaskmanagementWorktype(
  client: GenesysPKCEClient,
  worktypeId: string,
  options?: deleteTaskmanagementWorktypeOptions
): Promise<void>;

/** Options for {@link deleteTaskmanagementWorktypeFlowsDatebasedRule}. */
export interface deleteTaskmanagementWorktypeFlowsDatebasedRuleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteTaskmanagementWorktypeFlowsDatebasedRule calls the DELETE /api/v2/taskmanagement/worktypes/{worktypeId}/flows/datebased/rules/{ruleId} endpoint. Delete a date based rule
 */
export declare function deleteTaskmanagementWorktypeFlowsDatebasedRule(
  client: GenesysPKCEClient,
  worktypeId: string,
  ruleId: string,
  options?: deleteTaskmanagementWorktypeFlowsDatebasedRuleOptions
): Promise<void>;

/** Options for {@link deleteTaskmanagementWorktypeFlowsOnattributechangeRule}. */
export interface deleteTaskmanagementWorktypeFlowsOnattributechangeRuleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteTaskmanagementWorktypeFlowsOnattributechangeRule calls the DELETE /api/v2/taskmanagement/worktypes/{worktypeId}/flows/onattributechange/rules/{ruleId} endpoint. Delete a rule
 */
export declare function deleteTaskmanagementWorktypeFlowsOnattributechangeRule(
  client: GenesysPKCEClient,
  worktypeId: string,
  ruleId: string,
  options?: deleteTaskmanagementWorktypeFlowsOnattributechangeRuleOptions
): Promise<void>;

/** Options for {@link deleteTaskmanagementWorktypeFlowsOncreateRule}. */
export interface deleteTaskmanagementWorktypeFlowsOncreateRuleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteTaskmanagementWorktypeFlowsOncreateRule calls the DELETE /api/v2/taskmanagement/worktypes/{worktypeId}/flows/oncreate/rules/{ruleId} endpoint. Delete a rule
 */
export declare function deleteTaskmanagementWorktypeFlowsOncreateRule(
  client: GenesysPKCEClient,
  worktypeId: string,
  ruleId: string,
  options?: deleteTaskmanagementWorktypeFlowsOncreateRuleOptions
): Promise<void>;

/** Options for {@link deleteTaskmanagementWorktypeStatus}. */
export interface deleteTaskmanagementWorktypeStatusOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteTaskmanagementWorktypeStatus calls the DELETE /api/v2/taskmanagement/worktypes/{worktypeId}/statuses/{statusId} endpoint. Delete a status
 */
export declare function deleteTaskmanagementWorktypeStatus(
  client: GenesysPKCEClient,
  worktypeId: string,
  statusId: string,
  options?: deleteTaskmanagementWorktypeStatusOptions
): Promise<void>;

/** Options for {@link getTaskmanagementWorkbin}. */
export interface getTaskmanagementWorkbinOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTaskmanagementWorkbin calls the GET /api/v2/taskmanagement/workbins/{workbinId} endpoint. Get a workbin
 */
export declare function getTaskmanagementWorkbin(
  client: GenesysPKCEClient,
  workbinId: string,
  options?: getTaskmanagementWorkbinOptions
): Promise<Workbin>;

/** Options for {@link getTaskmanagementWorkbinHistory}. */
export interface getTaskmanagementWorkbinHistoryOptions {
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /**
   * Limit the number of entities to return. It is not guaranteed that the requested number of entities will be filled in a single request. If an `after` key is returned as part of the response it is possible that more entities that match the filter criteria exist. Maximum of 200.
   * Default: 25
   */
  pageSize?: number;
  /**
   * Ascending or descending sort order
   * Allowed values: ascending, descending
   * Default: descending
   */
  sortOrder?: "ascending" | "descending";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTaskmanagementWorkbinHistory calls the GET /api/v2/taskmanagement/workbins/{workbinId}/history endpoint. Get a listing of a workbin's attribute change history
 */
export declare function getTaskmanagementWorkbinHistory(
  client: GenesysPKCEClient,
  workbinId: string,
  options?: getTaskmanagementWorkbinHistoryOptions
): Promise<WorkbinChangeListing>;

/** Options for {@link getTaskmanagementWorkbinVersion}. */
export interface getTaskmanagementWorkbinVersionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTaskmanagementWorkbinVersion calls the GET /api/v2/taskmanagement/workbins/{workbinId}/versions/{entityVersion} endpoint. Get a version of a workbin
 */
export declare function getTaskmanagementWorkbinVersion(
  client: GenesysPKCEClient,
  workbinId: string,
  entityVersion: number,
  options?: getTaskmanagementWorkbinVersionOptions
): Promise<WorkbinVersion>;

/** Options for {@link getTaskmanagementWorkbinVersions}. */
export interface getTaskmanagementWorkbinVersionsOptions {
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /**
   * Limit the number of entities to return. It is not guaranteed that the requested number of entities will be filled in a single request. If an `after` key is returned as part of the response it is possible that more entities that match the filter criteria exist. Maximum of 200.
   * Default: 25
   */
  pageSize?: number;
  /**
   * Ascending or descending sort order
   * Allowed values: ascending, descending
   * Default: descending
   */
  sortOrder?: "ascending" | "descending";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTaskmanagementWorkbinVersions calls the GET /api/v2/taskmanagement/workbins/{workbinId}/versions endpoint. Get all versions of a workbin
 */
export declare function getTaskmanagementWorkbinVersions(
  client: GenesysPKCEClient,
  workbinId: string,
  options?: getTaskmanagementWorkbinVersionsOptions
): Promise<WorkbinVersionListing>;

/** Options for {@link getTaskmanagementWorkitem}. */
export interface getTaskmanagementWorkitemOptions {
  /**
   * Which fields to expand. Comma separated if more than one.
   * Allowed values: type, workbin, status, queue, assignee
   */
  expands?: ("type" | "workbin" | "status" | "queue" | "assignee")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTaskmanagementWorkitem calls the GET /api/v2/taskmanagement/workitems/{workitemId} endpoint. Get a workitem
 */
export declare function getTaskmanagementWorkitem(
  client: GenesysPKCEClient,
  workitemId: string,
  options?: getTaskmanagementWorkitemOptions
): Promise<Workitem>;

/** Options for {@link getTaskmanagementWorkitemHistory}. */
export interface getTaskmanagementWorkitemHistoryOptions {
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /**
   * Limit the number of entities to return. It is not guaranteed that the requested number of entities will be filled in a single request. If an `after` key is returned as part of the response it is possible that more entities that match the filter criteria exist. Maximum of 200.
   * Default: 25
   */
  pageSize?: number;
  /**
   * Ascending or descending sort order
   * Allowed values: ascending, descending
   * Default: descending
   */
  sortOrder?: "ascending" | "descending";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTaskmanagementWorkitemHistory calls the GET /api/v2/taskmanagement/workitems/{workitemId}/history endpoint. Get a listing of a workitem's attribute change history
 */
export declare function getTaskmanagementWorkitemHistory(
  client: GenesysPKCEClient,
  workitemId: string,
  options?: getTaskmanagementWorkitemHistoryOptions
): Promise<WorkitemChangeListing>;

/** Options for {@link getTaskmanagementWorkitemUserWrapups}. */
export interface getTaskmanagementWorkitemUserWrapupsOptions {
  /**
   * Which fields, if any, to expand.
   * Allowed values: wrapupCode
   */
  expands?: "wrapupCode";
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /**
   * Limit the number of entities to return. It is not guaranteed that the requested number of entities will be filled in a single request. If an `after` key is returned as part of the response it is possible that more entities that match the filter criteria exist. Maximum of 50.
   * Default: 25
   */
  pageSize?: number;
  /**
   * Ascending or descending sort order
   * Allowed values: ascending, descending
   * Default: descending
   */
  sortOrder?: "ascending" | "descending";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTaskmanagementWorkitemUserWrapups calls the GET /api/v2/taskmanagement/workitems/{workitemId}/users/{userId}/wrapups endpoint. Get all wrapup codes added for the given user for a workitem.
 */
export declare function getTaskmanagementWorkitemUserWrapups(
  client: GenesysPKCEClient,
  workitemId: string,
  userId: string,
  options?: getTaskmanagementWorkitemUserWrapupsOptions
): Promise<WorkitemWrapupEntityListing>;

/** Options for {@link getTaskmanagementWorkitemVersion}. */
export interface getTaskmanagementWorkitemVersionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTaskmanagementWorkitemVersion calls the GET /api/v2/taskmanagement/workitems/{workitemId}/versions/{entityVersion} endpoint. Get a version of a workitem
 */
export declare function getTaskmanagementWorkitemVersion(
  client: GenesysPKCEClient,
  workitemId: string,
  entityVersion: number,
  options?: getTaskmanagementWorkitemVersionOptions
): Promise<WorkitemVersion>;

/** Options for {@link getTaskmanagementWorkitemVersions}. */
export interface getTaskmanagementWorkitemVersionsOptions {
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /**
   * Limit the number of entities to return. It is not guaranteed that the requested number of entities will be filled in a single request. If an `after` key is returned as part of the response it is possible that more entities that match the filter criteria exist. Maximum of 200.
   * Default: 25
   */
  pageSize?: number;
  /**
   * Ascending or descending sort order
   * Allowed values: ascending, descending
   * Default: descending
   */
  sortOrder?: "ascending" | "descending";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTaskmanagementWorkitemVersions calls the GET /api/v2/taskmanagement/workitems/{workitemId}/versions endpoint. Get all versions of a workitem
 */
export declare function getTaskmanagementWorkitemVersions(
  client: GenesysPKCEClient,
  workitemId: string,
  options?: getTaskmanagementWorkitemVersionsOptions
): Promise<WorkitemVersionListing>;

/** Options for {@link getTaskmanagementWorkitemWrapups}. */
export interface getTaskmanagementWorkitemWrapupsOptions {
  /**
   * Which fields, if any, to expand.
   * Allowed values: wrapupCode
   */
  expands?: "wrapupCode";
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /**
   * Limit the number of entities to return. It is not guaranteed that the requested number of entities will be filled in a single request. If an `after` key is returned as part of the response it is possible that more entities that match the filter criteria exist. Maximum of 50.
   * Default: 25
   */
  pageSize?: number;
  /**
   * Ascending or descending sort order
   * Allowed values: ascending, descending
   * Default: descending
   */
  sortOrder?: "ascending" | "descending";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTaskmanagementWorkitemWrapups calls the GET /api/v2/taskmanagement/workitems/{workitemId}/wrapups endpoint. Get all wrapup codes added for all users for a workitem.
 */
export declare function getTaskmanagementWorkitemWrapups(
  client: GenesysPKCEClient,
  workitemId: string,
  options?: getTaskmanagementWorkitemWrapupsOptions
): Promise<WorkitemWrapupEntityListing>;

/** Options for {@link getTaskmanagementWorkitemsBulkAddJob}. */
export interface getTaskmanagementWorkitemsBulkAddJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTaskmanagementWorkitemsBulkAddJob calls the GET /api/v2/taskmanagement/workitems/bulk/add/jobs/{bulkJobId} endpoint. Get the bulk add job associated with the job id.
 */
export declare function getTaskmanagementWorkitemsBulkAddJob(
  client: GenesysPKCEClient,
  bulkJobId: string,
  options?: getTaskmanagementWorkitemsBulkAddJobOptions
): Promise<BulkJob>;

/** Options for {@link getTaskmanagementWorkitemsBulkAddJobResults}. */
export interface getTaskmanagementWorkitemsBulkAddJobResultsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTaskmanagementWorkitemsBulkAddJobResults calls the GET /api/v2/taskmanagement/workitems/bulk/add/jobs/{bulkJobId}/results endpoint. Get bulk add job results.
 */
export declare function getTaskmanagementWorkitemsBulkAddJobResults(
  client: GenesysPKCEClient,
  bulkJobId: string,
  options?: getTaskmanagementWorkitemsBulkAddJobResultsOptions
): Promise<BulkJobAddResponse>;

/** Options for {@link getTaskmanagementWorkitemsBulkJobsUsersMe}. */
export interface getTaskmanagementWorkitemsBulkJobsUsersMeOptions {
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /**
   * Limit the number of entities to return. It is not guaranteed that the requested number of entities will be filled in a single request. If an `after` key is returned as part of the response it is possible that more entities that match the filter criteria exist. Maximum of 200.
   * Default: 25
   */
  pageSize?: number;
  /**
   * Ascending or descending sort order
   * Allowed values: ascending, descending
   * Default: descending
   */
  sortOrder?: "ascending" | "descending";
  /**
   * The bulk job action.
   * Allowed values: TerminateWorkitems, AddWorkitems
   */
  action?: "TerminateWorkitems" | "AddWorkitems";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTaskmanagementWorkitemsBulkJobsUsersMe calls the GET /api/v2/taskmanagement/workitems/bulk/jobs/users/me endpoint. Get bulk jobs created by the currently logged in user.
 */
export declare function getTaskmanagementWorkitemsBulkJobsUsersMe(
  client: GenesysPKCEClient,
  options?: getTaskmanagementWorkitemsBulkJobsUsersMeOptions
): Promise<BulkJobsListing>;

/** Options for {@link getTaskmanagementWorkitemsBulkTerminateJob}. */
export interface getTaskmanagementWorkitemsBulkTerminateJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTaskmanagementWorkitemsBulkTerminateJob calls the GET /api/v2/taskmanagement/workitems/bulk/terminate/jobs/{bulkJobId} endpoint. Get the bulk job associated with the job id.
 */
export declare function getTaskmanagementWorkitemsBulkTerminateJob(
  client: GenesysPKCEClient,
  bulkJobId: string,
  options?: getTaskmanagementWorkitemsBulkTerminateJobOptions
): Promise<BulkJob>;

/** Options for {@link getTaskmanagementWorkitemsBulkTerminateJobResults}. */
export interface getTaskmanagementWorkitemsBulkTerminateJobResultsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTaskmanagementWorkitemsBulkTerminateJobResults calls the GET /api/v2/taskmanagement/workitems/bulk/terminate/jobs/{bulkJobId}/results endpoint. Get bulk terminate job results.
 */
export declare function getTaskmanagementWorkitemsBulkTerminateJobResults(
  client: GenesysPKCEClient,
  bulkJobId: string,
  options?: getTaskmanagementWorkitemsBulkTerminateJobResultsOptions
): Promise<BulkJobTerminateResultsResponse>;

/** Options for {@link getTaskmanagementWorkitemsQueryJob}. */
export interface getTaskmanagementWorkitemsQueryJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTaskmanagementWorkitemsQueryJob calls the GET /api/v2/taskmanagement/workitems/query/jobs/{jobId} endpoint. Get the workitem query job associated with the job id.
 */
export declare function getTaskmanagementWorkitemsQueryJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getTaskmanagementWorkitemsQueryJobOptions
): Promise<WorkitemQueryJobResponse>;

/** Options for {@link getTaskmanagementWorkitemsQueryJobResults}. */
export interface getTaskmanagementWorkitemsQueryJobResultsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTaskmanagementWorkitemsQueryJobResults calls the GET /api/v2/taskmanagement/workitems/query/jobs/{jobId}/results endpoint. Get results from for workitem query job
 */
export declare function getTaskmanagementWorkitemsQueryJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getTaskmanagementWorkitemsQueryJobResultsOptions
): Promise<WorkitemPagedEntityListing>;

/** Options for {@link getTaskmanagementWorkitemsSchema}. */
export interface getTaskmanagementWorkitemsSchemaOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTaskmanagementWorkitemsSchema calls the GET /api/v2/taskmanagement/workitems/schemas/{schemaId} endpoint. Get a schema
 */
export declare function getTaskmanagementWorkitemsSchema(
  client: GenesysPKCEClient,
  schemaId: string,
  options?: getTaskmanagementWorkitemsSchemaOptions
): Promise<DataSchema>;

/** Options for {@link getTaskmanagementWorkitemsSchemaVersion}. */
export interface getTaskmanagementWorkitemsSchemaVersionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTaskmanagementWorkitemsSchemaVersion calls the GET /api/v2/taskmanagement/workitems/schemas/{schemaId}/versions/{versionId} endpoint. Get a specific version of a schema
 */
export declare function getTaskmanagementWorkitemsSchemaVersion(
  client: GenesysPKCEClient,
  schemaId: string,
  versionId: string,
  options?: getTaskmanagementWorkitemsSchemaVersionOptions
): Promise<DataSchema>;

/** Options for {@link getTaskmanagementWorkitemsSchemaVersions}. */
export interface getTaskmanagementWorkitemsSchemaVersionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTaskmanagementWorkitemsSchemaVersions calls the GET /api/v2/taskmanagement/workitems/schemas/{schemaId}/versions endpoint. Get all versions of a schema
 */
export declare function getTaskmanagementWorkitemsSchemaVersions(
  client: GenesysPKCEClient,
  schemaId: string,
  options?: getTaskmanagementWorkitemsSchemaVersionsOptions
): Promise<DataSchemaListing>;

/** Options for {@link getTaskmanagementWorkitemsSchemas}. */
export interface getTaskmanagementWorkitemsSchemasOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTaskmanagementWorkitemsSchemas calls the GET /api/v2/taskmanagement/workitems/schemas endpoint. Get a list of schemas.
 */
export declare function getTaskmanagementWorkitemsSchemas(
  client: GenesysPKCEClient,
  options?: getTaskmanagementWorkitemsSchemasOptions
): Promise<DataSchemaListing>;

/** Options for {@link getTaskmanagementWorkitemsSchemasCoretype}. */
export interface getTaskmanagementWorkitemsSchemasCoretypeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTaskmanagementWorkitemsSchemasCoretype calls the GET /api/v2/taskmanagement/workitems/schemas/coretypes/{coreTypeName} endpoint. Get a specific named core type.
 */
export declare function getTaskmanagementWorkitemsSchemasCoretype(
  client: GenesysPKCEClient,
  coreTypeName: string,
  options?: getTaskmanagementWorkitemsSchemasCoretypeOptions
): Promise<Coretype>;

/** Options for {@link getTaskmanagementWorkitemsSchemasCoretypes}. */
export interface getTaskmanagementWorkitemsSchemasCoretypesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTaskmanagementWorkitemsSchemasCoretypes calls the GET /api/v2/taskmanagement/workitems/schemas/coretypes endpoint. Get the core types from which all schemas are built.
 */
export declare function getTaskmanagementWorkitemsSchemasCoretypes(
  client: GenesysPKCEClient,
  options?: getTaskmanagementWorkitemsSchemasCoretypesOptions
): Promise<CoretypeListing>;

/** Options for {@link getTaskmanagementWorkitemsSchemasLimits}. */
export interface getTaskmanagementWorkitemsSchemasLimitsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTaskmanagementWorkitemsSchemasLimits calls the GET /api/v2/taskmanagement/workitems/schemas/limits endpoint. Get quantitative limits on schemas
 */
export declare function getTaskmanagementWorkitemsSchemasLimits(
  client: GenesysPKCEClient,
  options?: getTaskmanagementWorkitemsSchemasLimitsOptions
): Promise<SchemaQuantityLimits>;

/** Options for {@link getTaskmanagementWorktype}. */
export interface getTaskmanagementWorktypeOptions {
  /**
   * Which fields, if any, to expand.
   * Allowed values: defaultQueue, defaultSkills, defaultLanguage, schema, flow, defaultScript
   */
  expands?: ("defaultQueue" | "defaultSkills" | "defaultLanguage" | "schema" | "flow" | "defaultScript")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTaskmanagementWorktype calls the GET /api/v2/taskmanagement/worktypes/{worktypeId} endpoint. Get a worktype
 */
export declare function getTaskmanagementWorktype(
  client: GenesysPKCEClient,
  worktypeId: string,
  options?: getTaskmanagementWorktypeOptions
): Promise<Worktype>;

/** Options for {@link getTaskmanagementWorktypeFlowsDatebasedRule}. */
export interface getTaskmanagementWorktypeFlowsDatebasedRuleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTaskmanagementWorktypeFlowsDatebasedRule calls the GET /api/v2/taskmanagement/worktypes/{worktypeId}/flows/datebased/rules/{ruleId} endpoint. Get a date based rule
 */
export declare function getTaskmanagementWorktypeFlowsDatebasedRule(
  client: GenesysPKCEClient,
  worktypeId: string,
  ruleId: string,
  options?: getTaskmanagementWorktypeFlowsDatebasedRuleOptions
): Promise<WorkitemDateBasedRule>;

/** Options for {@link getTaskmanagementWorktypeFlowsDatebasedRules}. */
export interface getTaskmanagementWorktypeFlowsDatebasedRulesOptions {
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /**
   * Limit the number of entities to return. It is not guaranteed that the requested number of entities will be filled in a single request. If an `after` key is returned as part of the response it is possible that more entities that match the filter criteria exist. Maximum of 200.
   * Default: 25
   */
  pageSize?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTaskmanagementWorktypeFlowsDatebasedRules calls the GET /api/v2/taskmanagement/worktypes/{worktypeId}/flows/datebased/rules endpoint. Get all date based rules for a worktype
 */
export declare function getTaskmanagementWorktypeFlowsDatebasedRules(
  client: GenesysPKCEClient,
  worktypeId: string,
  options?: getTaskmanagementWorktypeFlowsDatebasedRulesOptions
): Promise<WorkitemDateBasedRuleListing>;

/** Options for {@link getTaskmanagementWorktypeFlowsOnattributechangeRule}. */
export interface getTaskmanagementWorktypeFlowsOnattributechangeRuleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTaskmanagementWorktypeFlowsOnattributechangeRule calls the GET /api/v2/taskmanagement/worktypes/{worktypeId}/flows/onattributechange/rules/{ruleId} endpoint. Get an attribute change rule
 */
export declare function getTaskmanagementWorktypeFlowsOnattributechangeRule(
  client: GenesysPKCEClient,
  worktypeId: string,
  ruleId: string,
  options?: getTaskmanagementWorktypeFlowsOnattributechangeRuleOptions
): Promise<WorkitemOnAttributeChangeRule>;

/** Options for {@link getTaskmanagementWorktypeFlowsOnattributechangeRules}. */
export interface getTaskmanagementWorktypeFlowsOnattributechangeRulesOptions {
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /**
   * Limit the number of entities to return. It is not guaranteed that the requested number of entities will be filled in a single request. If an `after` key is returned as part of the response it is possible that more entities that match the filter criteria exist. Maximum of 200.
   * Default: 25
   */
  pageSize?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTaskmanagementWorktypeFlowsOnattributechangeRules calls the GET /api/v2/taskmanagement/worktypes/{worktypeId}/flows/onattributechange/rules endpoint. Get all attribute-change rules for a worktype
 */
export declare function getTaskmanagementWorktypeFlowsOnattributechangeRules(
  client: GenesysPKCEClient,
  worktypeId: string,
  options?: getTaskmanagementWorktypeFlowsOnattributechangeRulesOptions
): Promise<WorkitemOnAttributeChangeRuleListing>;

/** Options for {@link getTaskmanagementWorktypeFlowsOncreateRule}. */
export interface getTaskmanagementWorktypeFlowsOncreateRuleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTaskmanagementWorktypeFlowsOncreateRule calls the GET /api/v2/taskmanagement/worktypes/{worktypeId}/flows/oncreate/rules/{ruleId} endpoint. Get an on-create rule
 */
export declare function getTaskmanagementWorktypeFlowsOncreateRule(
  client: GenesysPKCEClient,
  worktypeId: string,
  ruleId: string,
  options?: getTaskmanagementWorktypeFlowsOncreateRuleOptions
): Promise<WorkitemOnCreateRule>;

/** Options for {@link getTaskmanagementWorktypeFlowsOncreateRules}. */
export interface getTaskmanagementWorktypeFlowsOncreateRulesOptions {
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /**
   * Limit the number of entities to return. It is not guaranteed that the requested number of entities will be filled in a single request. If an `after` key is returned as part of the response it is possible that more entities that match the filter criteria exist. Maximum of 200.
   * Default: 25
   */
  pageSize?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTaskmanagementWorktypeFlowsOncreateRules calls the GET /api/v2/taskmanagement/worktypes/{worktypeId}/flows/oncreate/rules endpoint. Get all on-create rules for a worktype
 */
export declare function getTaskmanagementWorktypeFlowsOncreateRules(
  client: GenesysPKCEClient,
  worktypeId: string,
  options?: getTaskmanagementWorktypeFlowsOncreateRulesOptions
): Promise<WorkitemOnCreateRuleListing>;

/** Options for {@link getTaskmanagementWorktypeHistory}. */
export interface getTaskmanagementWorktypeHistoryOptions {
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /**
   * Limit the number of entities to return. It is not guaranteed that the requested number of entities will be filled in a single request. If an `after` key is returned as part of the response it is possible that more entities that match the filter criteria exist. Maximum of 200.
   * Default: 25
   */
  pageSize?: number;
  /**
   * Ascending or descending sort order
   * Allowed values: ascending, descending
   * Default: descending
   */
  sortOrder?: "ascending" | "descending";
  /**
   * Comma-separated list of fields. The response will contain only versions created as a result of changes to these fields.
   * Allowed values: name, serviceLevelTarget, defaultWorkbinId, defaultDueDurationSeconds, defaultExpirationSeconds, defaultPriority, defaultLanguageId, defaultSkillIds, defaultQueueId, assignmentEnabled, defaultStatusId, statuses
   */
  fields?: ("name" | "serviceLevelTarget" | "defaultWorkbinId" | "defaultDueDurationSeconds" | "defaultExpirationSeconds" | "defaultPriority" | "defaultLanguageId" | "defaultSkillIds" | "defaultQueueId" | "assignmentEnabled" | "defaultStatusId" | "statuses")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTaskmanagementWorktypeHistory calls the GET /api/v2/taskmanagement/worktypes/{worktypeId}/history endpoint. Get a listing of a worktype's attribute change history
 */
export declare function getTaskmanagementWorktypeHistory(
  client: GenesysPKCEClient,
  worktypeId: string,
  options?: getTaskmanagementWorktypeHistoryOptions
): Promise<WorktypeChangeListing>;

/** Options for {@link getTaskmanagementWorktypeStatus}. */
export interface getTaskmanagementWorktypeStatusOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTaskmanagementWorktypeStatus calls the GET /api/v2/taskmanagement/worktypes/{worktypeId}/statuses/{statusId} endpoint. Get a status
 */
export declare function getTaskmanagementWorktypeStatus(
  client: GenesysPKCEClient,
  worktypeId: string,
  statusId: string,
  options?: getTaskmanagementWorktypeStatusOptions
): Promise<WorkitemStatus>;

/** Options for {@link getTaskmanagementWorktypeStatuses}. */
export interface getTaskmanagementWorktypeStatusesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTaskmanagementWorktypeStatuses calls the GET /api/v2/taskmanagement/worktypes/{worktypeId}/statuses endpoint. Get list of statuses for this worktype.
 */
export declare function getTaskmanagementWorktypeStatuses(
  client: GenesysPKCEClient,
  worktypeId: string,
  options?: getTaskmanagementWorktypeStatusesOptions
): Promise<WorkitemStatusListing>;

/** Options for {@link getTaskmanagementWorktypeVersion}. */
export interface getTaskmanagementWorktypeVersionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTaskmanagementWorktypeVersion calls the GET /api/v2/taskmanagement/worktypes/{worktypeId}/versions/{entityVersion} endpoint. Get a version of a worktype
 */
export declare function getTaskmanagementWorktypeVersion(
  client: GenesysPKCEClient,
  worktypeId: string,
  entityVersion: number,
  options?: getTaskmanagementWorktypeVersionOptions
): Promise<WorktypeVersion>;

/** Options for {@link getTaskmanagementWorktypeVersions}. */
export interface getTaskmanagementWorktypeVersionsOptions {
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /**
   * Limit the number of entities to return. It is not guaranteed that the requested number of entities will be filled in a single request. If an `after` key is returned as part of the response it is possible that more entities that match the filter criteria exist. Maximum of 200.
   * Default: 25
   */
  pageSize?: number;
  /**
   * Ascending or descending sort order
   * Allowed values: ascending, descending
   * Default: descending
   */
  sortOrder?: "ascending" | "descending";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTaskmanagementWorktypeVersions calls the GET /api/v2/taskmanagement/worktypes/{worktypeId}/versions endpoint. Get all versions of a worktype
 */
export declare function getTaskmanagementWorktypeVersions(
  client: GenesysPKCEClient,
  worktypeId: string,
  options?: getTaskmanagementWorktypeVersionsOptions
): Promise<WorktypeVersionListing>;

/** Options for {@link patchTaskmanagementWorkbin}. */
export interface patchTaskmanagementWorkbinOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchTaskmanagementWorkbin calls the PATCH /api/v2/taskmanagement/workbins/{workbinId} endpoint. Update the attributes of a workbin
 */
export declare function patchTaskmanagementWorkbin(
  client: GenesysPKCEClient,
  workbinId: string,
  body: WorkbinUpdate,
  options?: patchTaskmanagementWorkbinOptions
): Promise<Workbin>;

/** Options for {@link patchTaskmanagementWorkitem}. */
export interface patchTaskmanagementWorkitemOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchTaskmanagementWorkitem calls the PATCH /api/v2/taskmanagement/workitems/{workitemId} endpoint. Update the attributes of a workitem
 */
export declare function patchTaskmanagementWorkitem(
  client: GenesysPKCEClient,
  workitemId: string,
  body: WorkitemUpdate,
  options?: patchTaskmanagementWorkitemOptions
): Promise<Workitem>;

/** Options for {@link patchTaskmanagementWorkitemAssignment}. */
export interface patchTaskmanagementWorkitemAssignmentOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchTaskmanagementWorkitemAssignment calls the PATCH /api/v2/taskmanagement/workitems/{workitemId}/assignment endpoint. Attempts to manually assign a specified workitem to a specified user.  Ignores bullseye ring, PAR score, skills, and languages.
 */
export declare function patchTaskmanagementWorkitemAssignment(
  client: GenesysPKCEClient,
  workitemId: string,
  body: WorkitemManualAssign,
  options?: patchTaskmanagementWorkitemAssignmentOptions
): Promise<void>;

/** Options for {@link patchTaskmanagementWorkitemUserWrapups}. */
export interface patchTaskmanagementWorkitemUserWrapupsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchTaskmanagementWorkitemUserWrapups calls the PATCH /api/v2/taskmanagement/workitems/{workitemId}/users/{userId}/wrapups endpoint. Add/Remove a wrapup code for a given user in a workitem.
 */
export declare function patchTaskmanagementWorkitemUserWrapups(
  client: GenesysPKCEClient,
  workitemId: string,
  userId: string,
  body: WorkitemWrapupUpdate,
  options?: patchTaskmanagementWorkitemUserWrapupsOptions
): Promise<void>;

/** Options for {@link patchTaskmanagementWorkitemUsersMeWrapups}. */
export interface patchTaskmanagementWorkitemUsersMeWrapupsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchTaskmanagementWorkitemUsersMeWrapups calls the PATCH /api/v2/taskmanagement/workitems/{workitemId}/users/me/wrapups endpoint. Add/Remove a wrapup code for the current user in a workitem.
 */
export declare function patchTaskmanagementWorkitemUsersMeWrapups(
  client: GenesysPKCEClient,
  workitemId: string,
  body: WorkitemWrapupUpdate,
  options?: patchTaskmanagementWorkitemUsersMeWrapupsOptions
): Promise<void>;

/** Options for {@link patchTaskmanagementWorkitemsBulkAddJob}. */
export interface patchTaskmanagementWorkitemsBulkAddJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchTaskmanagementWorkitemsBulkAddJob calls the PATCH /api/v2/taskmanagement/workitems/bulk/add/jobs/{bulkJobId} endpoint. Update workitem bulk add job.
 */
export declare function patchTaskmanagementWorkitemsBulkAddJob(
  client: GenesysPKCEClient,
  bulkJobId: string,
  body: BulkJobUpdate,
  options?: patchTaskmanagementWorkitemsBulkAddJobOptions
): Promise<BulkJob>;

/** Options for {@link patchTaskmanagementWorkitemsBulkTerminateJob}. */
export interface patchTaskmanagementWorkitemsBulkTerminateJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchTaskmanagementWorkitemsBulkTerminateJob calls the PATCH /api/v2/taskmanagement/workitems/bulk/terminate/jobs/{bulkJobId} endpoint. Update workitem bulk terminate job.
 */
export declare function patchTaskmanagementWorkitemsBulkTerminateJob(
  client: GenesysPKCEClient,
  bulkJobId: string,
  body: BulkJobUpdate,
  options?: patchTaskmanagementWorkitemsBulkTerminateJobOptions
): Promise<BulkJob>;

/** Options for {@link patchTaskmanagementWorktype}. */
export interface patchTaskmanagementWorktypeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchTaskmanagementWorktype calls the PATCH /api/v2/taskmanagement/worktypes/{worktypeId} endpoint. Update the attributes of a worktype
 */
export declare function patchTaskmanagementWorktype(
  client: GenesysPKCEClient,
  worktypeId: string,
  body: WorktypeUpdate,
  options?: patchTaskmanagementWorktypeOptions
): Promise<Worktype>;

/** Options for {@link patchTaskmanagementWorktypeFlowsDatebasedRule}. */
export interface patchTaskmanagementWorktypeFlowsDatebasedRuleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchTaskmanagementWorktypeFlowsDatebasedRule calls the PATCH /api/v2/taskmanagement/worktypes/{worktypeId}/flows/datebased/rules/{ruleId} endpoint. Update the attributes of a date based rule
 */
export declare function patchTaskmanagementWorktypeFlowsDatebasedRule(
  client: GenesysPKCEClient,
  worktypeId: string,
  ruleId: string,
  body: WorkitemDateBasedRuleUpdate,
  options?: patchTaskmanagementWorktypeFlowsDatebasedRuleOptions
): Promise<WorkitemDateBasedRule>;

/** Options for {@link patchTaskmanagementWorktypeFlowsOnattributechangeRule}. */
export interface patchTaskmanagementWorktypeFlowsOnattributechangeRuleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchTaskmanagementWorktypeFlowsOnattributechangeRule calls the PATCH /api/v2/taskmanagement/worktypes/{worktypeId}/flows/onattributechange/rules/{ruleId} endpoint. Update the attributes of a rule
 */
export declare function patchTaskmanagementWorktypeFlowsOnattributechangeRule(
  client: GenesysPKCEClient,
  worktypeId: string,
  ruleId: string,
  body: WorkitemOnAttributeChangeRuleUpdate,
  options?: patchTaskmanagementWorktypeFlowsOnattributechangeRuleOptions
): Promise<WorkitemOnAttributeChangeRule>;

/** Options for {@link patchTaskmanagementWorktypeFlowsOncreateRule}. */
export interface patchTaskmanagementWorktypeFlowsOncreateRuleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchTaskmanagementWorktypeFlowsOncreateRule calls the PATCH /api/v2/taskmanagement/worktypes/{worktypeId}/flows/oncreate/rules/{ruleId} endpoint. Update the attributes of a rule
 */
export declare function patchTaskmanagementWorktypeFlowsOncreateRule(
  client: GenesysPKCEClient,
  worktypeId: string,
  ruleId: string,
  body: WorkitemOnCreateRuleUpdate,
  options?: patchTaskmanagementWorktypeFlowsOncreateRuleOptions
): Promise<WorkitemOnCreateRule>;

/** Options for {@link patchTaskmanagementWorktypeStatus}. */
export interface patchTaskmanagementWorktypeStatusOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchTaskmanagementWorktypeStatus calls the PATCH /api/v2/taskmanagement/worktypes/{worktypeId}/statuses/{statusId} endpoint. Update the attributes of a status
 */
export declare function patchTaskmanagementWorktypeStatus(
  client: GenesysPKCEClient,
  worktypeId: string,
  statusId: string,
  body: WorkitemStatusUpdate,
  options?: patchTaskmanagementWorktypeStatusOptions
): Promise<WorkitemStatus>;

/** Options for {@link postTaskmanagementWorkbins}. */
export interface postTaskmanagementWorkbinsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTaskmanagementWorkbins calls the POST /api/v2/taskmanagement/workbins endpoint. Create a workbin
 */
export declare function postTaskmanagementWorkbins(
  client: GenesysPKCEClient,
  body: WorkbinCreate,
  options?: postTaskmanagementWorkbinsOptions
): Promise<Workbin>;

/** Options for {@link postTaskmanagementWorkbinsQuery}. */
export interface postTaskmanagementWorkbinsQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTaskmanagementWorkbinsQuery calls the POST /api/v2/taskmanagement/workbins/query endpoint. Query for workbins
 */
export declare function postTaskmanagementWorkbinsQuery(
  client: GenesysPKCEClient,
  body: WorkbinQueryRequest,
  options?: postTaskmanagementWorkbinsQueryOptions
): Promise<WorkbinQueryEntityListing>;

/** Options for {@link postTaskmanagementWorkitemAcdCancel}. */
export interface postTaskmanagementWorkitemAcdCancelOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTaskmanagementWorkitemAcdCancel calls the POST /api/v2/taskmanagement/workitems/{workitemId}/acd/cancel endpoint. Cancel the assignment process for a workitem that is currently queued for assignment through ACD.
 */
export declare function postTaskmanagementWorkitemAcdCancel(
  client: GenesysPKCEClient,
  workitemId: string,
  options?: postTaskmanagementWorkitemAcdCancelOptions
): Promise<Workitem>;

/** Options for {@link postTaskmanagementWorkitemDisconnect}. */
export interface postTaskmanagementWorkitemDisconnectOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTaskmanagementWorkitemDisconnect calls the POST /api/v2/taskmanagement/workitems/{workitemId}/disconnect endpoint. Disconnect the assignee of the workitem
 */
export declare function postTaskmanagementWorkitemDisconnect(
  client: GenesysPKCEClient,
  workitemId: string,
  options?: postTaskmanagementWorkitemDisconnectOptions
): Promise<Workitem>;

/** Options for {@link postTaskmanagementWorkitemTerminate}. */
export interface postTaskmanagementWorkitemTerminateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTaskmanagementWorkitemTerminate calls the POST /api/v2/taskmanagement/workitems/{workitemId}/terminate endpoint. Terminate a workitem
 */
export declare function postTaskmanagementWorkitemTerminate(
  client: GenesysPKCEClient,
  workitemId: string,
  body: WorkitemTerminate,
  options?: postTaskmanagementWorkitemTerminateOptions
): Promise<Workitem>;

/** Options for {@link postTaskmanagementWorkitems}. */
export interface postTaskmanagementWorkitemsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTaskmanagementWorkitems calls the POST /api/v2/taskmanagement/workitems endpoint. Create a workitem
 */
export declare function postTaskmanagementWorkitems(
  client: GenesysPKCEClient,
  body: WorkitemCreate,
  options?: postTaskmanagementWorkitemsOptions
): Promise<Workitem>;

/** Options for {@link postTaskmanagementWorkitemsBulkAddJobs}. */
export interface postTaskmanagementWorkitemsBulkAddJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTaskmanagementWorkitemsBulkAddJobs calls the POST /api/v2/taskmanagement/workitems/bulk/add/jobs endpoint. Create a workitem bulk add job.
 */
export declare function postTaskmanagementWorkitemsBulkAddJobs(
  client: GenesysPKCEClient,
  body: BulkJobAddRequest,
  options?: postTaskmanagementWorkitemsBulkAddJobsOptions
): Promise<BulkJob>;

/** Options for {@link postTaskmanagementWorkitemsBulkTerminateJobs}. */
export interface postTaskmanagementWorkitemsBulkTerminateJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTaskmanagementWorkitemsBulkTerminateJobs calls the POST /api/v2/taskmanagement/workitems/bulk/terminate/jobs endpoint. Create a workitem bulk terminate job.
 */
export declare function postTaskmanagementWorkitemsBulkTerminateJobs(
  client: GenesysPKCEClient,
  body: BulkJobTerminateRequest,
  options?: postTaskmanagementWorkitemsBulkTerminateJobsOptions
): Promise<BulkJob>;

/** Options for {@link postTaskmanagementWorkitemsQuery}. */
export interface postTaskmanagementWorkitemsQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTaskmanagementWorkitemsQuery calls the POST /api/v2/taskmanagement/workitems/query endpoint. Query for workitems
 * 
 * This query requires at least one EQ filter on the workbinId, assigneeId, queueId or typeId attributes. A maximum of three filters are allowed.
 */
export declare function postTaskmanagementWorkitemsQuery(
  client: GenesysPKCEClient,
  body: WorkitemQueryPostRequest,
  options?: postTaskmanagementWorkitemsQueryOptions
): Promise<WorkitemPostQueryEntityListing>;

/** Options for {@link postTaskmanagementWorkitemsQueryJobs}. */
export interface postTaskmanagementWorkitemsQueryJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTaskmanagementWorkitemsQueryJobs calls the POST /api/v2/taskmanagement/workitems/query/jobs endpoint. Create a workitem query job
 */
export declare function postTaskmanagementWorkitemsQueryJobs(
  client: GenesysPKCEClient,
  body: WorkitemQueryJobCreate,
  options?: postTaskmanagementWorkitemsQueryJobsOptions
): Promise<WorkitemQueryJobResponse>;

/** Options for {@link postTaskmanagementWorkitemsSchemas}. */
export interface postTaskmanagementWorkitemsSchemasOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTaskmanagementWorkitemsSchemas calls the POST /api/v2/taskmanagement/workitems/schemas endpoint. Create a schema
 */
export declare function postTaskmanagementWorkitemsSchemas(
  client: GenesysPKCEClient,
  body: DataSchema,
  options?: postTaskmanagementWorkitemsSchemasOptions
): Promise<DataSchema>;

/** Options for {@link postTaskmanagementWorktypeFlowsDatebasedRules}. */
export interface postTaskmanagementWorktypeFlowsDatebasedRulesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTaskmanagementWorktypeFlowsDatebasedRules calls the POST /api/v2/taskmanagement/worktypes/{worktypeId}/flows/datebased/rules endpoint. Add a date based rule to a worktype
 */
export declare function postTaskmanagementWorktypeFlowsDatebasedRules(
  client: GenesysPKCEClient,
  worktypeId: string,
  body: WorkitemDateBasedRuleCreate,
  options?: postTaskmanagementWorktypeFlowsDatebasedRulesOptions
): Promise<WorkitemDateBasedRule>;

/** Options for {@link postTaskmanagementWorktypeFlowsOnattributechangeRules}. */
export interface postTaskmanagementWorktypeFlowsOnattributechangeRulesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTaskmanagementWorktypeFlowsOnattributechangeRules calls the POST /api/v2/taskmanagement/worktypes/{worktypeId}/flows/onattributechange/rules endpoint. Add an attribute-change rule to a worktype
 */
export declare function postTaskmanagementWorktypeFlowsOnattributechangeRules(
  client: GenesysPKCEClient,
  worktypeId: string,
  body: WorkitemOnAttributeChangeRuleCreate,
  options?: postTaskmanagementWorktypeFlowsOnattributechangeRulesOptions
): Promise<WorkitemOnAttributeChangeRule>;

/** Options for {@link postTaskmanagementWorktypeFlowsOncreateRules}. */
export interface postTaskmanagementWorktypeFlowsOncreateRulesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTaskmanagementWorktypeFlowsOncreateRules calls the POST /api/v2/taskmanagement/worktypes/{worktypeId}/flows/oncreate/rules endpoint. Add an on-create rule to a worktype
 */
export declare function postTaskmanagementWorktypeFlowsOncreateRules(
  client: GenesysPKCEClient,
  worktypeId: string,
  body: WorkitemOnCreateRuleCreate,
  options?: postTaskmanagementWorktypeFlowsOncreateRulesOptions
): Promise<WorkitemOnCreateRule>;

/** Options for {@link postTaskmanagementWorktypeStatuses}. */
export interface postTaskmanagementWorktypeStatusesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTaskmanagementWorktypeStatuses calls the POST /api/v2/taskmanagement/worktypes/{worktypeId}/statuses endpoint. Add a status to a worktype
 */
export declare function postTaskmanagementWorktypeStatuses(
  client: GenesysPKCEClient,
  worktypeId: string,
  body: WorkitemStatusCreate,
  options?: postTaskmanagementWorktypeStatusesOptions
): Promise<WorkitemStatus>;

/** Options for {@link postTaskmanagementWorktypes}. */
export interface postTaskmanagementWorktypesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTaskmanagementWorktypes calls the POST /api/v2/taskmanagement/worktypes endpoint. Create a worktype
 */
export declare function postTaskmanagementWorktypes(
  client: GenesysPKCEClient,
  body: WorktypeCreate,
  options?: postTaskmanagementWorktypesOptions
): Promise<Worktype>;

/** Options for {@link postTaskmanagementWorktypesQuery}. */
export interface postTaskmanagementWorktypesQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTaskmanagementWorktypesQuery calls the POST /api/v2/taskmanagement/worktypes/query endpoint. Query for worktypes
 * 
 * Optional request field 'expands' may include 'schema' to populate the name on each worktype's schema reference.
 */
export declare function postTaskmanagementWorktypesQuery(
  client: GenesysPKCEClient,
  body: WorktypeQueryRequest,
  options?: postTaskmanagementWorktypesQueryOptions
): Promise<WorktypeQueryEntityListing>;

/** Options for {@link putTaskmanagementWorkitemsSchema}. */
export interface putTaskmanagementWorkitemsSchemaOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putTaskmanagementWorkitemsSchema calls the PUT /api/v2/taskmanagement/workitems/schemas/{schemaId} endpoint. Update a schema
 */
export declare function putTaskmanagementWorkitemsSchema(
  client: GenesysPKCEClient,
  schemaId: string,
  body: DataSchema,
  options?: putTaskmanagementWorkitemsSchemaOptions
): Promise<DataSchema>;

