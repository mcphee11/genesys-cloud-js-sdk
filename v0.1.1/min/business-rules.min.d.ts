import type { GenesysPKCEClient } from './client.min.js';

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface BulkAddDecisionTableRowsRequest {
  /**
   * The list of rows to create. Maximum 15 rows per request. RowIndex is not supported for bulk add - all rows will be appended to the end of the table in the order provided.
   */
  rows: CreateDecisionTableRowRequest[];
}

export interface BulkAddDecisionTableRowsResponse {
  /**
   * The list of created decision table rows
   */
  rows: DecisionTableRow[];
  /**
   * The total number of rows successfully created
   */
  totalCreated: number;
}

export interface BulkDeleteDecisionTableRowsRequest {
  /**
   * The set of unique row IDs to be deleted. Maximum 49 rows per request.
   */
  rowIds: string[];
}

export interface BulkUpdateDecisionTableRowsRequest {
  /**
   * The list of rows to update. Maximum 15 rows per request. Each row must have a unique rowId.
   */
  rows: Row[];
}

export interface BulkUpdateDecisionTableRowsResponse {
  /**
   * The list of updated decision table rows
   */
  rows: DecisionTableRow[];
  /**
   * The total number of rows successfully updated
   */
  totalUpdated: number;
}

export interface BusinessRulesDataSchema {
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

export interface BusinessRulesDataSchemaListing {
  entities?: BusinessRulesDataSchema[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface BusinessRulesParentSchemaRef {
  id?: string;
  name?: string;
  selfUri?: string;
  /**
   * DSS schema version number used by this decision table version
   */
  version?: number;
}

/**
 * Request to create a new Business Rules Schema
 */
export interface BusinessRulesSchemaCreateRequest {
  /**
   * A JSON schema defining the extension to the built-in entity type.
   */
  jsonSchema: JsonSchemaWithDefinitions;
}

/**
 * Request to update an existing Business Rules Schema
 */
export interface BusinessRulesSchemaUpdateRequest {
  /**
   * The schema's enabled/disabled status. A disabled schema cannot be assigned to any other entities, but the data on those entities from the schema still exists.
   */
  enabled?: boolean;
  /**
   * A JSON schema defining the extension to the built-in entity type.
   */
  jsonSchema: JsonSchemaWithDefinitions;
  /**
   * The schema's version, a positive integer. Required for updates.
   */
  version: number;
}

export interface Contractual {
  /**
   * The nested contractual definition that is defined by a contract schema, if any.
   */
  contractual?: Contractual;
  /**
   * The contract schema property key that describes the input value of this column.
   */
  schemaPropertyKey: string;
}

export interface CopyDecisionTableRequest {
  /**
   * The description of newly created decision table.
   */
  description?: string;
  /**
   * The name of the newly created decision table. Must be unique
   */
  name: string;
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

export interface CreateDecisionTableColumnsRequest {
  /**
   * The input columns of the decision table.
   */
  inputs: DecisionTableInputColumnRequest[];
  /**
   * The output columns of the decision table.
   */
  outputs: DecisionTableOutputColumnRequest[];
}

export interface CreateDecisionTableImportJobRequest {
  /**
   * Name of the file to import. Must include the file extension.
   */
  fileName: string;
  /**
   * How imported rows are merged with existing rows
   * Allowed values: Append, Replace
   */
  importMode: "Append" | "Replace";
}

export interface CreateDecisionTableRequest {
  /**
   * The column definitions for this decision table.
   */
  columns: CreateDecisionTableColumnsRequest;
  /**
   * The decision table description.
   */
  description?: string;
  /**
   * The ID of the division the decision table belongs to.
   */
  divisionId: string;
  /**
   * The decision table name.
   */
  name: string;
  /**
   * The ID of the rules schema used by the decision table.
   */
  schemaId: string;
}

export interface CreateDecisionTableRowRequest {
  /**
   * The input values of the row. The key for this map is the column ID the row value relates. Column IDs are available from the decision table entity
   */
  inputs: Record<string, DecisionTableRowParameterValue>;
  /**
   * The output values of the row. The key for this map is the column ID the row value relates. Column IDs are available from the decision table entity
   */
  outputs: Record<string, DecisionTableRowParameterValue>;
  /**
   * The absolute position of this row in the decision table. Must be an integerstarting from 1, must be positive and less than or equal to the size of the table. If not provided row will be append to the end of the table.
   */
  rowIndex?: number;
}

export interface CreateDecisionTableSnapshotRequest {
  /**
   * Optional notes for the snapshot
   */
  notes?: string;
  /**
   * Display name for the snapshot
   */
  snapshotName: string;
}

export interface CreateDecisionTableVersionRequest {
  /**
   * The published, superseded, or snapshot version to create the new draft from. When not provided or null, the published version is used. Must be at least 1 when provided.
   * Minimum: 1
   */
  sourceVersion?: number;
}

export interface DecisionTable {
  /**
   * The column definitions of this decision table.
   */
  columns?: DecisionTableColumns;
  /**
   * UTC date time indicating when this decision table was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * UTC date time indicating when this decision table was last updated. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * UTC date time indicating when this decision table was published. Null if never published. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  datePublished?: string;
  /**
   * The decision table description.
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
   * The entity reference to the most recently created decision table version.
   * @readonly
   */
  latest?: DecisionTableVersionEntity;
  /**
   * The status of the most recently created decision table version. Lets clients distinguish e.g. a Draft latest version from a Superseded one without an extra request.
   * Allowed values: Draft, Published, Error, Preparing, Superseded
   * @readonly
   */
  latestVersionStatus?: "Draft" | "Published" | "Error" | "Preparing" | "Superseded";
  name?: string;
  /**
   * The entity reference to the most recently published decision table version. Null if never published.
   * @readonly
   */
  published?: DecisionTableVersionEntity;
  /**
   * The published contract information for this decision table.
   */
  publishedContract?: DecisionTableContract;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Number of snapshotted versions on this decision table.
   * @readonly
   */
  snapshotCount?: number;
}

/**
 * Must provide a valid value for exactly one of the fields in this class.
 */
export interface DecisionTableColumnDefaultRowValue {
  /**
   * A default special value enum for this column.
   * Allowed values: Wildcard, Null, Empty, CurrentTime
   */
  special?: "Wildcard" | "Null" | "Empty" | "CurrentTime";
  /**
   * A default string value for this column, will be cast to appropriate type according to the relevant contract schema property.
   */
  value?: string;
  /**
   * A default list of values for this column, items will be cast to appropriate type according to the relevant contract schema property
   */
  values?: string[];
}

export interface DecisionTableColumns {
  /**
   * The input columns of the decision table.
   */
  inputs?: DecisionTableInputColumn[];
  /**
   * The output columns of the decision table.
   */
  outputs?: DecisionTableOutputColumn[];
}

export interface DecisionTableContract {
  /**
   * JSON schema for execution input data for a decision table
   */
  executionInputSchema?: JsonSchemaDocument;
  /**
   * JSON schema for execution output data for a decision table
   */
  executionOutputSchema?: JsonSchemaDocument;
  /**
   * DSS schema entity defining source properties for the decision table contract schemas
   */
  parentSchema?: BusinessRulesParentSchemaRef;
  /**
   * JSON schema describing required value types for each column in every row in a decision table
   */
  rowAuthoringSchema?: JsonSchemaDocument;
}

export interface DecisionTableExecutionRequest {
  /**
   * The JSON input data for executing the decision table. Must be valid according to the execution input contract defined on the table. In the case of enum decision table columns the enum options key should be provided as the value, not the enum options label as this can be changed. For business rules queue columns both “queue” and “id” keys will be required regardless of the queue attribute key and these do not change.
   */
  inputs: Record<string, Record<string, unknown>>;
}

export interface DecisionTableExecutionResponse {
  /**
   * The output data for each executed row for which output is collected.
   */
  rowExecutionOutputs?: DecisionTableRowExecutionOutput[];
  /**
   * The decision table version entity that was executed.
   */
  table?: DecisionTableVersionEntity;
  /**
   * Top 5 rows matching execution input, excluding the one produced the result.
   */
  topMatchRows?: DecisionTableRowEntityRef[];
  /**
   * Total number of rows that matched execution input and would return results
   */
  totalMatchRowCount?: number;
}

export interface DecisionTableExportJob {
  /**
   * The user who created the export job.
   * @readonly
   */
  createdBy?: AddressableEntityRef;
  /**
   * Date when this export job was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Date when the download link expires. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateDownloadExpires?: string;
  /**
   * Date when this export job was last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * Reference to the download resource for obtaining the exported file.
   * @readonly
   */
  download?: AddressableEntityRef;
  /**
   * Error details if the export job failed.
   * @readonly
   */
  error?: DecisionTableExportJobError;
  /**
   * The type of export that was performed.
   * Allowed values: Template, Populated
   * @readonly
   */
  exportType?: "Template" | "Populated";
  /**
   * Name of the exported file.
   * @readonly
   */
  fileName?: string;
  /**
   * The format of the exported file.
   * Allowed values: Csv
   * @readonly
   */
  format?: "Csv";
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The number of rows exported.
   * @readonly
   */
  rowsExported?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Current status of the export job.
   * Allowed values: Pending, Complete, Failed
   * @readonly
   */
  status?: "Pending" | "Complete" | "Failed";
  /**
   * The version of the decision table that was exported.
   * @readonly
   */
  tableVersion?: number;
  /**
   * Total number of rows to export (set when row loading begins).
   * @readonly
   */
  totalRows?: number;
}

/**
 * Error details when a decision table export job fails
 */
export interface DecisionTableExportJobError {
  /**
   * The error code for this job failure.
   */
  errorCode?: string;
  /**
   * A human-readable error message.
   */
  errorMessage?: string;
  /**
   * Parameters for messageWithParams
   */
  messageParams?: Record<string, string>;
  /**
   * Parameterized message template for the aggregate failure (when applicable)
   */
  messageWithParams?: string;
  /**
   * Validation failures for the export job
   */
  validationErrors?: DecisionTableJobValidationError[];
}

export interface DecisionTableExportJobListing {
  entities?: DecisionTableExportJob[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface DecisionTableExportJobRequest {
  /**
   * The type of export to perform.
   * Allowed values: Template, Populated
   */
  exportType: "Template" | "Populated";
  /**
   * The format of the exported file.
   * Allowed values: Csv
   */
  format: "Csv";
  tableVersion?: number;
}

/**
 * State of a decision table row import job
 */
export interface DecisionTableImportJob {
  /**
   * The user who created the job
   * @readonly
   */
  createdBy?: AddressableEntityRef;
  /**
   * When processing finished, successfully or not. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCompleted?: string;
  /**
   * When the job was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * When upload credentials expire. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateExpires?: string;
  /**
   * When the job was last updated. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * Present when the import job could not be successfully finished
   */
  error?: DecisionTableImportJobError;
  /**
   * Original file name supplied when the job was created, including the file extension
   */
  fileName?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Whether rows are appended to existing rows or rows are replaced
   * Allowed values: Append, Replace
   */
  importMode: "Append" | "Replace";
  /**
   * Row-level metrics populated incrementally during import processing
   */
  rowMetrics?: DecisionTableImportRowMetrics;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Current status of the import job
   * Allowed values: Uploading, Processing, Complete, Failed, Cancelled
   */
  status: "Uploading" | "Processing" | "Complete" | "Failed" | "Cancelled";
  /**
   * The table version to be replaced by this import
   */
  tableVersion?: number;
  /**
   * Headers required when uploading file with data to be imported to uploadUrl
   */
  uploadHeaders?: Record<string, string>;
  /**
   * Pre-signed URL to upload the import file (PUT)
   */
  uploadUrl?: string;
}

/**
 * Error details when a decision table import job fails
 */
export interface DecisionTableImportJobError {
  /**
   * The error code for this job failure.
   */
  errorCode?: string;
  /**
   * A human-readable error message.
   */
  errorMessage?: string;
  /**
   * Parameters for messageWithParams
   */
  messageParams?: Record<string, string>;
  /**
   * Parameterized message template for the aggregate failure (when applicable)
   */
  messageWithParams?: string;
  /**
   * Validation failures for individual rows or the file structure
   */
  validationErrors?: DecisionTableJobValidationError[];
}

export interface DecisionTableImportJobListing {
  entities?: DecisionTableImportJob[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

/**
 * Progress metrics for a decision table import job
 */
export interface DecisionTableImportRowMetrics {
  /**
   * Number of rows that failed during batch create
   */
  rowCreateFailed?: number;
  /**
   * Number of rows that failed during delete
   */
  rowDeleteFailed?: number;
  /**
   * Number of rows that failed to parse
   */
  rowParseFailed?: number;
  /**
   * Number of rows that failed during batch update
   */
  rowUpdateFailed?: number;
  /**
   * Number of rows successfully created so far
   */
  rowsCreated?: number;
  /**
   * Number of rows deleted (Replace mode only)
   */
  rowsDeleted?: number;
  /**
   * Number of rows successfully parsed so far
   */
  rowsParsed?: number;
  /**
   * Number of rows successfully updated so far
   */
  rowsUpdated?: number;
  /**
   * Total number of rows in the import file (set after parsing completes)
   */
  totalRows?: number;
}

export interface DecisionTableInputColumn {
  /**
   * The default row value for this column that will complete the condition expression where no value is provided by a row.
   */
  defaultsTo?: DecisionTableColumnDefaultRowValue;
  /**
   * The input column condition expression, comprising the left side and comparator of a logical condition in the form of left|comparator|right, where each row of the decision table will provide the right side to form a complete condition
   */
  expression: DecisionTableInputColumnExpression;
  /**
   * The id of the column.
   * @readonly
   */
  id?: string;
}

export interface DecisionTableInputColumnExpression {
  /**
   * A comparator used to join the left and right sides of a logical condition.
   * Allowed values: Equals, NotEquals, GreaterThan, GreaterThanOrEquals, LessThan, LessThanOrEquals, StartsWith, NotStartsWith, EndsWith, NotEndsWith, Contains, NotContains, ContainsAny, NotContainsAny, ContainsAll, NotContainsAll, ContainsExactly, NotContainsExactly, ContainsSequence, NotContainsSequence, IsSubset, NotIsSubset, IsSubsequence, NotIsSubsequence
   */
  comparator: string;
  /**
   * A value that is defined by a contract schema and used to form the left side of a logical condition.
   */
  contractual: Contractual;
}

export interface DecisionTableInputColumnRequest {
  /**
   * The default row value for this column that will complete the condition expression where no value is provided by a row.
   */
  defaultsTo?: DecisionTableColumnDefaultRowValue;
  /**
   * The input column condition expression, comprising the left side and comparator of a logical condition in the form of left|comparator|right, where each row of the decision table will provide the right side to form a complete condition
   */
  expression: DecisionTableInputColumnExpression;
}

/**
 * Validation error for a decision table import or export job (e.g. import file row or header, export division checks)
 */
export interface DecisionTableJobValidationError {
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
  /**
   * Row number in the import file when applicable (1-based for data rows; 0 may be used for file-level issues such as headers)
   */
  rowNumber?: number;
  status?: number;
}

export interface DecisionTableListing {
  entities?: DecisionTable[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface DecisionTableOutputColumn {
  /**
   * The default row value for this column that will be used for an output value where no value  is provided by a row.
   */
  defaultsTo?: DecisionTableColumnDefaultRowValue;
  /**
   * The id of the column.
   * @readonly
   */
  id?: string;
  /**
   * The output data of this column that will be provided by each row.
   */
  value: OutputValue;
}

export interface DecisionTableOutputColumnRequest {
  /**
   * The default row value for this column that will be used for an output value where no value  is provided by a row.
   */
  defaultsTo?: DecisionTableColumnDefaultRowValue;
  /**
   * The output data of this column that will be provided by each row.
   */
  value: OutputValue;
}

export interface DecisionTableRow {
  /**
   * The date when this row was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * The date when this row was last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The map input values of the row being created. At least one value must be provided. The key for this map is the column ID the row value relates
   */
  inputs?: Record<string, DecisionTableRowParameterValue>;
  /**
   * The map output values of the row being created. At least one value must be provided. The key for this map is the column ID the row value relates
   */
  outputs?: Record<string, DecisionTableRowParameterValue>;
  /**
   * The absolute index of this row in the decision table, starting at 1
   */
  rowIndex?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The decision table to which this row belongs
   */
  table: DecisionTableVersionEntity;
}

export interface DecisionTableRowEntityRef {
  id?: string;
  selfUri?: string;
}

export interface DecisionTableRowExecutionOutput {
  /**
   * The JSON output produced by this rule. Valid according to the execution output contract. In the case of enum decision table output columns, the enum options key will be provided as the value, not the enum options label as this can be changed. For business rules queue columns both “queue” and “id” keys will always be returned  regardless of the business rules queue attribute key and these do not change.
   */
  outputs: Record<string, Record<string, unknown>>;
  /**
   * Unique rule identifier.
   */
  rowId: string;
  /**
   * Unique rule identifier.
   */
  rowIndex: number;
}

export interface DecisionTableRowListing {
  entities?: DecisionTableRow[];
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

export interface DecisionTableRowParameterValue {
  /**
   * A literal parameter value
   */
  literal?: Literal;
}

export interface DecisionTableSnapshot {
  /**
   * The user who created the snapshot.
   * @readonly
   */
  createdBy?: AddressableEntityRef;
  /**
   * UTC date time when the snapshot was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Snapshot name
   */
  name?: string;
  /**
   * Optional snapshot notes
   */
  notes?: string;
}

export interface DecisionTableVersion {
  /**
   * The column definitions of this decision table version.
   */
  columns?: DecisionTableColumns;
  /**
   * The contract information for this decision table version.
   */
  contract?: DecisionTableContract;
  /**
   * The user who created this decision table version.
   * @readonly
   */
  createdBy?: AddressableEntityRef;
  /**
   * UTC date time indicating when this decision table version was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * UTC date time indicating when this decision table version was last updated. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * UTC date time indicating when this decision table version was published. Null if never published. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  datePublished?: string;
  /**
   * The decision table description.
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
  name?: string;
  /**
   * The user who published this decision table version.
   * @readonly
   */
  publishedBy?: AddressableEntityRef;
  /**
   * Optional note recorded when this version was last published via rollback. Present while Published after rollback; cleared when Superseded. Not set on normal publish.
   * @readonly
   */
  rollbackReason?: string;
  /**
   * The number of rows in this decision table version.
   */
  rowCount?: number;
  /**
   * The rows URI for this decision table version.
   */
  rowsUri?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Snapshot metadata on this version, if one exists.
   */
  snapshot?: DecisionTableSnapshot;
  /**
   * Current status of this decision table version
   * Allowed values: Draft, Published, Error, Preparing, Superseded
   */
  status?: "Draft" | "Published" | "Error" | "Preparing" | "Superseded";
  /**
   * The decision table version.
   */
  version?: number;
}

export interface DecisionTableVersionEntity {
  /**
   * The division to which this entity belongs.
   */
  division?: Division;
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
   * The decision table version.
   */
  version?: number;
}

export interface DecisionTableVersionListing {
  entities?: DecisionTableVersion[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface Definition {
  description?: string;
  items?: Items;
  name?: string;
  pattern?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  title?: string;
  type?: string[];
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

/**
 * A JSON Schema document.
 */
export interface JsonSchemaWithDefinitions {
  $schema?: string;
  additionalProperties?: Record<string, unknown>;
  definitions?: Record<string, Definition>;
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

export interface Literal {
  /**
   * A boolean value
   */
  boolean?: boolean;
  /**
   * A date value, must be in the format of yyyy-MM-dd, e.g. 2024-09-23. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  date?: string;
  /**
   * A date time value, must be in the format of yyyy-MM-dd'T'HH:mm:ss.SSSZ, e.g. 2024-10-02T01:01:01.111Z. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  datetime?: string;
  /**
   * A positive or negative whole number, including zero
   */
  integer?: number;
  /**
   * A positive or negative decimal number, including zero
   */
  number?: number;
  /**
   * A special value enum, such as Wildcard, Null, etc
   * Allowed values: Wildcard, Null, Empty, CurrentTime
   */
  special?: "Wildcard" | "Null" | "Empty" | "CurrentTime";
  /**
   * A string value
   */
  string?: string;
  /**
   * A string list value
   */
  strings?: string[];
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

export interface OutputValue {
  /**
   * The nested output properties of this column that will be provided by each row, if any.
   */
  properties?: OutputValue[];
  /**
   * The contract schema property key that describes the output value of this column.
   */
  schemaPropertyKey: string;
}

export interface PutDecisionTableRowRequest {
  /**
   * The full updated input values of the row. The key for this map is the column ID the row value relates. Column IDs are available from the decision table entity
   */
  inputs?: Record<string, DecisionTableRowParameterValue>;
  /**
   * The full updated output values of the row. The key for this map is the column ID the row value relates. Column IDs are available from the decision table entity
   */
  outputs?: Record<string, DecisionTableRowParameterValue>;
}

export interface RollbackDecisionTableVersionRequest {
  /**
   * Optional note recorded on the target version when rollback succeeds. Present while the version is Published after rollback; cleared when Superseded. Max: 200 characters.
   */
  rollbackReason?: string;
}

export interface Row {
  /**
   * The input values of the row. The key for this map is the column ID the row value relates. Column IDs are available from the decision table entity.
   */
  inputs: Record<string, DecisionTableRowParameterValue>;
  /**
   * The output values of the row. The key for this map is the column ID the row value relates. Column IDs are available from the decision table entity.
   */
  outputs: Record<string, DecisionTableRowParameterValue>;
  /**
   * The ID of the row to update
   */
  rowId: string;
}

export interface RowSearchFilter {
  /**
   * The predicates that each row matches in the search results must match
   */
  predicates: RowSearchPredicate[];
}

export interface RowSearchPredicate {
  /**
   * The decision table column identifier this predicate applies to
   */
  columnId: string;
  /**
   * The search operator for this predicate
   * Allowed values: Equals, StartsWith, GreaterThan, GreaterThanOrEquals, LessThan, LessThanOrEquals, ContainsItem
   */
  operator: "Equals" | "StartsWith" | "GreaterThan" | "GreaterThanOrEquals" | "LessThan" | "LessThanOrEquals" | "ContainsItem";
  /**
   * The special value that will be searched for in rows. Exactly one of 'value' or 'special' can be used.
   * Allowed values: Wildcard, Null, Empty, CurrentTime
   */
  special?: "Wildcard" | "Null" | "Empty" | "CurrentTime";
  /**
   * The value that will be searched for in rows. Exactly one of 'value' or 'special' can be used.
   */
  value?: string;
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

export interface SearchDecisionTableRowsRequest {
  /**
   * The filter criteria for searching decision table rows
   */
  filter: RowSearchFilter;
}

/**
 * Decision table columns will equal the columns contained in this request after the update is performed. If a list of columns types is not provided (i.e. is null) then no update is performed for that column type
 */
export interface UpdateDecisionTableColumnsRequest {
  /**
   * The input columns of the decision table.
   */
  inputs?: DecisionTableInputColumnRequest[];
  /**
   * The output columns of the decision table.
   */
  outputs?: DecisionTableOutputColumnRequest[];
}

export interface UpdateDecisionTableImportJobRequest {
  /**
   * Updated status for the job
   * Allowed values: Uploading, Processing, Complete, Failed, Cancelled
   */
  status: "Uploading" | "Processing" | "Complete" | "Failed" | "Cancelled";
}

export interface UpdateDecisionTableRequest {
  /**
   * The column definitions for this decision table.
   */
  columns?: UpdateDecisionTableColumnsRequest;
  /**
   * The decision table description.
   */
  description?: string;
  /**
   * The decision table name.
   */
  name?: string;
}

export interface UpdateDecisionTableVersionRequest {
  /**
   * An update to a decision table version row index, which moves the row to a new position in the table.
   */
  rowIndexUpdate?: UpdateRowIndexRequest;
}

export interface UpdateRowIndexRequest {
  /**
   * The row UUID.
   */
  rowId: string;
  /**
   * The updated row index. Must be an integer value greater than or equal to 1. Must be less than or equal to x, where x is the number of rows in the decision table version.
   */
  rowIndex: number;
}

export interface ValidationLimits {
  maxItems?: MaxLength;
  maxLength?: MaxLength;
  maximum?: MaxLength;
  minItems?: MinLength;
  minLength?: MinLength;
  minimum?: MinLength;
}

/** Options for {@link deleteBusinessrulesDecisiontable}. */
export interface deleteBusinessrulesDecisiontableOptions {
  /**
   * Force delete decision table (under certain conditions)
   * Default: false
   */
  forceDelete?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteBusinessrulesDecisiontable calls the DELETE /api/v2/businessrules/decisiontables/{tableId} endpoint. Delete a decision table
 */
export declare function deleteBusinessrulesDecisiontable(
  client: GenesysPKCEClient,
  tableId: string,
  options?: deleteBusinessrulesDecisiontableOptions
): Promise<void>;

/** Options for {@link deleteBusinessrulesDecisiontableExport}. */
export interface deleteBusinessrulesDecisiontableExportOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteBusinessrulesDecisiontableExport calls the DELETE /api/v2/businessrules/decisiontables/{tableId}/exports/{exportJobId} endpoint. Delete an export job for a decision table
 */
export declare function deleteBusinessrulesDecisiontableExport(
  client: GenesysPKCEClient,
  tableId: string,
  exportJobId: string,
  options?: deleteBusinessrulesDecisiontableExportOptions
): Promise<void>;

/** Options for {@link deleteBusinessrulesDecisiontableImport}. */
export interface deleteBusinessrulesDecisiontableImportOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteBusinessrulesDecisiontableImport calls the DELETE /api/v2/businessrules/decisiontables/{tableId}/imports/{importJobId} endpoint. Delete decision table row import job
 */
export declare function deleteBusinessrulesDecisiontableImport(
  client: GenesysPKCEClient,
  tableId: string,
  importJobId: string,
  options?: deleteBusinessrulesDecisiontableImportOptions
): Promise<void>;

/** Options for {@link deleteBusinessrulesDecisiontableVersion}. */
export interface deleteBusinessrulesDecisiontableVersionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteBusinessrulesDecisiontableVersion calls the DELETE /api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion} endpoint. Delete a decision table version
 */
export declare function deleteBusinessrulesDecisiontableVersion(
  client: GenesysPKCEClient,
  tableId: string,
  tableVersion: number,
  options?: deleteBusinessrulesDecisiontableVersionOptions
): Promise<void>;

/** Options for {@link deleteBusinessrulesDecisiontableVersionRow}. */
export interface deleteBusinessrulesDecisiontableVersionRowOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteBusinessrulesDecisiontableVersionRow calls the DELETE /api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/rows/{rowId} endpoint. Delete a decision table row
 * 
 * Required permissions depend on table content: if the table or row contains queue references, routing:queue:view is required in each queue's division. Future platform objects will require their associated permissions in the relevant divisions when the table or row contains references to them.
 */
export declare function deleteBusinessrulesDecisiontableVersionRow(
  client: GenesysPKCEClient,
  tableId: string,
  tableVersion: number,
  rowId: string,
  options?: deleteBusinessrulesDecisiontableVersionRowOptions
): Promise<void>;

/** Options for {@link deleteBusinessrulesDecisiontableVersionSnapshot}. */
export interface deleteBusinessrulesDecisiontableVersionSnapshotOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteBusinessrulesDecisiontableVersionSnapshot calls the DELETE /api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/snapshot endpoint. Deletes a decision table version snapshot
 */
export declare function deleteBusinessrulesDecisiontableVersionSnapshot(
  client: GenesysPKCEClient,
  tableId: string,
  tableVersion: number,
  options?: deleteBusinessrulesDecisiontableVersionSnapshotOptions
): Promise<void>;

/** Options for {@link deleteBusinessrulesSchema}. */
export interface deleteBusinessrulesSchemaOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteBusinessrulesSchema calls the DELETE /api/v2/businessrules/schemas/{schemaId} endpoint. Delete a schema
 */
export declare function deleteBusinessrulesSchema(
  client: GenesysPKCEClient,
  schemaId: string,
  options?: deleteBusinessrulesSchemaOptions
): Promise<void>;

/** Options for {@link getBusinessrulesDecisiontable}. */
export interface getBusinessrulesDecisiontableOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getBusinessrulesDecisiontable calls the GET /api/v2/businessrules/decisiontables/{tableId} endpoint. Get a decision table
 */
export declare function getBusinessrulesDecisiontable(
  client: GenesysPKCEClient,
  tableId: string,
  options?: getBusinessrulesDecisiontableOptions
): Promise<DecisionTable>;

/** Options for {@link getBusinessrulesDecisiontableExport}. */
export interface getBusinessrulesDecisiontableExportOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getBusinessrulesDecisiontableExport calls the GET /api/v2/businessrules/decisiontables/{tableId}/exports/{exportJobId} endpoint. Get an export job for a decision table
 */
export declare function getBusinessrulesDecisiontableExport(
  client: GenesysPKCEClient,
  tableId: string,
  exportJobId: string,
  options?: getBusinessrulesDecisiontableExportOptions
): Promise<DecisionTableExportJob>;

/** Options for {@link getBusinessrulesDecisiontableExports}. */
export interface getBusinessrulesDecisiontableExportsOptions {
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /**
   * Number of entities to return. Maximum of 100.
   */
  pageSize?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getBusinessrulesDecisiontableExports calls the GET /api/v2/businessrules/decisiontables/{tableId}/exports endpoint. List export jobs for a decision table
 */
export declare function getBusinessrulesDecisiontableExports(
  client: GenesysPKCEClient,
  tableId: string,
  options?: getBusinessrulesDecisiontableExportsOptions
): Promise<DecisionTableExportJobListing>;

/** Options for {@link getBusinessrulesDecisiontableImport}. */
export interface getBusinessrulesDecisiontableImportOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getBusinessrulesDecisiontableImport calls the GET /api/v2/businessrules/decisiontables/{tableId}/imports/{importJobId} endpoint. Get decision table row import job
 */
export declare function getBusinessrulesDecisiontableImport(
  client: GenesysPKCEClient,
  tableId: string,
  importJobId: string,
  options?: getBusinessrulesDecisiontableImportOptions
): Promise<DecisionTableImportJob>;

/** Options for {@link getBusinessrulesDecisiontableImports}. */
export interface getBusinessrulesDecisiontableImportsOptions {
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /**
   * Number of entities to return. Maximum of 100.
   */
  pageSize?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getBusinessrulesDecisiontableImports calls the GET /api/v2/businessrules/decisiontables/{tableId}/imports endpoint. List decision table row import jobs
 */
export declare function getBusinessrulesDecisiontableImports(
  client: GenesysPKCEClient,
  tableId: string,
  options?: getBusinessrulesDecisiontableImportsOptions
): Promise<DecisionTableImportJobListing>;

/** Options for {@link getBusinessrulesDecisiontableVersion}. */
export interface getBusinessrulesDecisiontableVersionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getBusinessrulesDecisiontableVersion calls the GET /api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion} endpoint. Get a decision table version
 */
export declare function getBusinessrulesDecisiontableVersion(
  client: GenesysPKCEClient,
  tableId: string,
  tableVersion: number,
  options?: getBusinessrulesDecisiontableVersionOptions
): Promise<DecisionTableVersion>;

/** Options for {@link getBusinessrulesDecisiontableVersionRow}. */
export interface getBusinessrulesDecisiontableVersionRowOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getBusinessrulesDecisiontableVersionRow calls the GET /api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/rows/{rowId} endpoint. Get a decision table row
 */
export declare function getBusinessrulesDecisiontableVersionRow(
  client: GenesysPKCEClient,
  tableId: string,
  tableVersion: number,
  rowId: string,
  options?: getBusinessrulesDecisiontableVersionRowOptions
): Promise<DecisionTableRow>;

/** Options for {@link getBusinessrulesDecisiontableVersionRows}. */
export interface getBusinessrulesDecisiontableVersionRowsOptions {
  /**
   * Page number of the entities to return. Defaults to 1.
   */
  pageNumber?: string;
  /**
   * Number of entities to return. Maximum of 100. Defaults to 25.
   */
  pageSize?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getBusinessrulesDecisiontableVersionRows calls the GET /api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/rows endpoint. Get a list of decision table rows.
 */
export declare function getBusinessrulesDecisiontableVersionRows(
  client: GenesysPKCEClient,
  tableId: string,
  tableVersion: number,
  options?: getBusinessrulesDecisiontableVersionRowsOptions
): Promise<DecisionTableRowListing>;

/**
 * getBusinessrulesDecisiontableVersionRowsAllPages calls the GET /api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/rows endpoint for every page and returns all entities. Get a list of decision table rows.
 */
export declare function getBusinessrulesDecisiontableVersionRowsAllPages(
  client: GenesysPKCEClient,
  tableId: string,
  tableVersion: number,
  options?: getBusinessrulesDecisiontableVersionRowsOptions
): Promise<DecisionTableRow[]>;

/** Options for {@link getBusinessrulesDecisiontableVersions}. */
export interface getBusinessrulesDecisiontableVersionsOptions {
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /**
   * Number of entities to return. Maximum of 100.
   */
  pageSize?: string;
  /**
   * Filter by version status. Repeatable.
   * Allowed values: Draft, Published, Error, Preparing, Superseded
   */
  status?: ("Draft" | "Published" | "Error" | "Preparing" | "Superseded")[];
  /**
   * When true, returns only versions that have snapshot metadata.
   */
  hasSnapshot?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getBusinessrulesDecisiontableVersions calls the GET /api/v2/businessrules/decisiontables/{tableId}/versions endpoint. Get a list of decision table versions
 */
export declare function getBusinessrulesDecisiontableVersions(
  client: GenesysPKCEClient,
  tableId: string,
  options?: getBusinessrulesDecisiontableVersionsOptions
): Promise<DecisionTableVersionListing>;

/** Options for {@link getBusinessrulesDecisiontables}. */
export interface getBusinessrulesDecisiontablesOptions {
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /**
   * Number of entities to return. Maximum of 100.
   */
  pageSize?: string;
  /**
   * One or more comma separated divisions to filters decision tables by. If nothing is provided, the decision tables associated with the list of divisions that the user has access to will be returned.
   */
  divisionIds?: string[];
  /**
   * Search for decision tables with a name that contains the given search string. Search is case insensitive and will match any table that contains this string in any part of the name.
   */
  name?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getBusinessrulesDecisiontables calls the GET /api/v2/businessrules/decisiontables endpoint. Get a list of decision tables.
 */
export declare function getBusinessrulesDecisiontables(
  client: GenesysPKCEClient,
  options?: getBusinessrulesDecisiontablesOptions
): Promise<DecisionTableListing>;

/** Options for {@link getBusinessrulesDecisiontablesSearch}. */
export interface getBusinessrulesDecisiontablesSearchOptions {
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /**
   * Number of entities to return. Maximum of 100.
   */
  pageSize?: string;
  /**
   * Search for decision tables that use the schema with this ID. Cannot be combined with name search. Search results will not be paginated if used.
   */
  schemaId?: string;
  /**
   * Search for decision tables with a name that contains the given search string. Search is case insensitive and will match any table that contains this string in any part of the name. Cannot be combined with schema search. Search results will not be paginated if used.
   */
  name?: string;
  /**
   * Filters results to only decision tables that have at least one version in Published status
   */
  withPublishedVersion?: boolean;
  /**
   * Fields to expand in response
   * Allowed values: ExecutionInputSchema, ExecutionOutputSchema
   */
  expand?: ("ExecutionInputSchema" | "ExecutionOutputSchema")[];
  /**
   * Decision table IDs to search for
   */
  ids?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getBusinessrulesDecisiontablesSearch calls the GET /api/v2/businessrules/decisiontables/search endpoint. Search for decision tables.
 */
export declare function getBusinessrulesDecisiontablesSearch(
  client: GenesysPKCEClient,
  options?: getBusinessrulesDecisiontablesSearchOptions
): Promise<DecisionTableListing>;

/** Options for {@link getBusinessrulesSchema}. */
export interface getBusinessrulesSchemaOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getBusinessrulesSchema calls the GET /api/v2/businessrules/schemas/{schemaId} endpoint. Get a schema
 */
export declare function getBusinessrulesSchema(
  client: GenesysPKCEClient,
  schemaId: string,
  options?: getBusinessrulesSchemaOptions
): Promise<BusinessRulesDataSchema>;

/** Options for {@link getBusinessrulesSchemaVersion}. */
export interface getBusinessrulesSchemaVersionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getBusinessrulesSchemaVersion calls the GET /api/v2/businessrules/schemas/{schemaId}/versions/{schemaVersion} endpoint. Get a schema version
 */
export declare function getBusinessrulesSchemaVersion(
  client: GenesysPKCEClient,
  schemaId: string,
  schemaVersion: string,
  options?: getBusinessrulesSchemaVersionOptions
): Promise<BusinessRulesDataSchema>;

/** Options for {@link getBusinessrulesSchemaVersions}. */
export interface getBusinessrulesSchemaVersionsOptions {
  /**
   * The cursor that points to the start of the set of entities that has been returned.
   */
  before?: string;
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /**
   * Number of items per page (must be between 1 and 100)
   */
  pageSize?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getBusinessrulesSchemaVersions calls the GET /api/v2/businessrules/schemas/{schemaId}/versions endpoint. List schema versions
 */
export declare function getBusinessrulesSchemaVersions(
  client: GenesysPKCEClient,
  schemaId: string,
  options?: getBusinessrulesSchemaVersionsOptions
): Promise<BusinessRulesDataSchemaListing>;

/** Options for {@link getBusinessrulesSchemas}. */
export interface getBusinessrulesSchemasOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getBusinessrulesSchemas calls the GET /api/v2/businessrules/schemas endpoint. Get a list of schemas.
 */
export declare function getBusinessrulesSchemas(
  client: GenesysPKCEClient,
  options?: getBusinessrulesSchemasOptions
): Promise<BusinessRulesDataSchemaListing>;

/** Options for {@link getBusinessrulesSchemasCoretype}. */
export interface getBusinessrulesSchemasCoretypeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getBusinessrulesSchemasCoretype calls the GET /api/v2/businessrules/schemas/coretypes/{coreTypeName} endpoint. Get a specific named core type.
 */
export declare function getBusinessrulesSchemasCoretype(
  client: GenesysPKCEClient,
  coreTypeName: string,
  options?: getBusinessrulesSchemasCoretypeOptions
): Promise<Coretype>;

/** Options for {@link getBusinessrulesSchemasCoretypes}. */
export interface getBusinessrulesSchemasCoretypesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getBusinessrulesSchemasCoretypes calls the GET /api/v2/businessrules/schemas/coretypes endpoint. Get the core types from which all schemas are built.
 */
export declare function getBusinessrulesSchemasCoretypes(
  client: GenesysPKCEClient,
  options?: getBusinessrulesSchemasCoretypesOptions
): Promise<CoretypeListing>;

/** Options for {@link patchBusinessrulesDecisiontable}. */
export interface patchBusinessrulesDecisiontableOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchBusinessrulesDecisiontable calls the PATCH /api/v2/businessrules/decisiontables/{tableId} endpoint. Update a decision table
 * 
 * Required permissions depend on table content: if the table or row contains queue references, routing:queue:view is required in each queue's division. Future platform objects will require their associated permissions in the relevant divisions when the table or row contains references to them.
 */
export declare function patchBusinessrulesDecisiontable(
  client: GenesysPKCEClient,
  tableId: string,
  body: UpdateDecisionTableRequest,
  options?: patchBusinessrulesDecisiontableOptions
): Promise<DecisionTable>;

/** Options for {@link patchBusinessrulesDecisiontableImport}. */
export interface patchBusinessrulesDecisiontableImportOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchBusinessrulesDecisiontableImport calls the PATCH /api/v2/businessrules/decisiontables/{tableId}/imports/{importJobId} endpoint. Update decision table row import job
 * 
 * Cancels an in-progress import job by supplying a status of Cancelled. Cancellation is idempotent: cancelling a job that is already Cancelled returns 200 with the cancelled job. Cancelling a job that is still Uploading or Processing returns 200. A job that has already finished (Complete or Failed) can no longer be cancelled.
 */
export declare function patchBusinessrulesDecisiontableImport(
  client: GenesysPKCEClient,
  tableId: string,
  importJobId: string,
  body: UpdateDecisionTableImportJobRequest,
  options?: patchBusinessrulesDecisiontableImportOptions
): Promise<DecisionTableImportJob>;

/** Options for {@link patchBusinessrulesDecisiontableVersion}. */
export interface patchBusinessrulesDecisiontableVersionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchBusinessrulesDecisiontableVersion calls the PATCH /api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion} endpoint. Update a decision table version
 */
export declare function patchBusinessrulesDecisiontableVersion(
  client: GenesysPKCEClient,
  tableId: string,
  tableVersion: number,
  body: UpdateDecisionTableVersionRequest,
  options?: patchBusinessrulesDecisiontableVersionOptions
): Promise<DecisionTableVersion>;

/** Options for {@link postBusinessrulesDecisiontableExecute}. */
export interface postBusinessrulesDecisiontableExecuteOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postBusinessrulesDecisiontableExecute calls the POST /api/v2/businessrules/decisiontables/{tableId}/execute endpoint. Execute a published decision table
 * 
 * Example request payload: {"inputs":{"schemaPropertykey1":"inputValue1","schemaPropertykey2":"inputValue2"}}
 */
export declare function postBusinessrulesDecisiontableExecute(
  client: GenesysPKCEClient,
  tableId: string,
  body: DecisionTableExecutionRequest,
  options?: postBusinessrulesDecisiontableExecuteOptions
): Promise<DecisionTableExecutionResponse>;

/** Options for {@link postBusinessrulesDecisiontableExports}. */
export interface postBusinessrulesDecisiontableExportsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postBusinessrulesDecisiontableExports calls the POST /api/v2/businessrules/decisiontables/{tableId}/exports endpoint. Create an export job for a decision table version
 */
export declare function postBusinessrulesDecisiontableExports(
  client: GenesysPKCEClient,
  tableId: string,
  body: DecisionTableExportJobRequest,
  options?: postBusinessrulesDecisiontableExportsOptions
): Promise<DecisionTableExportJob>;

/** Options for {@link postBusinessrulesDecisiontableImports}. */
export interface postBusinessrulesDecisiontableImportsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postBusinessrulesDecisiontableImports calls the POST /api/v2/businessrules/decisiontables/{tableId}/imports endpoint. Create a decision table row import job
 */
export declare function postBusinessrulesDecisiontableImports(
  client: GenesysPKCEClient,
  tableId: string,
  body: CreateDecisionTableImportJobRequest,
  options?: postBusinessrulesDecisiontableImportsOptions
): Promise<DecisionTableImportJob>;

/** Options for {@link postBusinessrulesDecisiontableVersionCopy}. */
export interface postBusinessrulesDecisiontableVersionCopyOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postBusinessrulesDecisiontableVersionCopy calls the POST /api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/copy endpoint. Copy a decision table version
 */
export declare function postBusinessrulesDecisiontableVersionCopy(
  client: GenesysPKCEClient,
  tableId: string,
  tableVersion: number,
  body: CopyDecisionTableRequest,
  options?: postBusinessrulesDecisiontableVersionCopyOptions
): Promise<DecisionTableVersion>;

/** Options for {@link postBusinessrulesDecisiontableVersionExecute}. */
export interface postBusinessrulesDecisiontableVersionExecuteOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postBusinessrulesDecisiontableVersionExecute calls the POST /api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/execute endpoint. Execute a decision table version
 * 
 * Example request payload: {"inputs":{"schemaPropertykey1":"inputValue1","schemaPropertykey2":"inputValue2"}}
 */
export declare function postBusinessrulesDecisiontableVersionExecute(
  client: GenesysPKCEClient,
  tableId: string,
  tableVersion: number,
  body: DecisionTableExecutionRequest,
  options?: postBusinessrulesDecisiontableVersionExecuteOptions
): Promise<DecisionTableExecutionResponse>;

/** Options for {@link postBusinessrulesDecisiontableVersionRollback}. */
export interface postBusinessrulesDecisiontableVersionRollbackOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postBusinessrulesDecisiontableVersionRollback calls the POST /api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/rollback endpoint. Re-publish a superseded decision table version as the current published version
 */
export declare function postBusinessrulesDecisiontableVersionRollback(
  client: GenesysPKCEClient,
  tableId: string,
  tableVersion: number,
  body: RollbackDecisionTableVersionRequest,
  options?: postBusinessrulesDecisiontableVersionRollbackOptions
): Promise<DecisionTableVersion>;

/** Options for {@link postBusinessrulesDecisiontableVersionRows}. */
export interface postBusinessrulesDecisiontableVersionRowsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postBusinessrulesDecisiontableVersionRows calls the POST /api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/rows endpoint. Create a decision table row
 * 
 * Required permissions depend on table content: if the table or row contains queue references, routing:queue:view is required in each queue's division. Future platform objects will require their associated permissions in the relevant divisions when the table or row contains references to them.
 */
export declare function postBusinessrulesDecisiontableVersionRows(
  client: GenesysPKCEClient,
  tableId: string,
  tableVersion: number,
  body: CreateDecisionTableRowRequest,
  options?: postBusinessrulesDecisiontableVersionRowsOptions
): Promise<DecisionTableRow>;

/** Options for {@link postBusinessrulesDecisiontableVersionRowsBulkAdd}. */
export interface postBusinessrulesDecisiontableVersionRowsBulkAddOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postBusinessrulesDecisiontableVersionRowsBulkAdd calls the POST /api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/rows/bulk/add endpoint. Bulk add decision table rows
 * 
 * Required permissions depend on table content: if the table or row contains queue references, routing:queue:view is required in each queue's division. Future platform objects will require their associated permissions in the relevant divisions when the table or row contains references to them.
 */
export declare function postBusinessrulesDecisiontableVersionRowsBulkAdd(
  client: GenesysPKCEClient,
  tableId: string,
  tableVersion: number,
  body: BulkAddDecisionTableRowsRequest,
  options?: postBusinessrulesDecisiontableVersionRowsBulkAddOptions
): Promise<BulkAddDecisionTableRowsResponse>;

/** Options for {@link postBusinessrulesDecisiontableVersionRowsBulkRemove}. */
export interface postBusinessrulesDecisiontableVersionRowsBulkRemoveOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postBusinessrulesDecisiontableVersionRowsBulkRemove calls the POST /api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/rows/bulk/remove endpoint. Bulk delete decision table rows
 * 
 * Required permissions depend on table content: if the table or row contains queue references, routing:queue:view is required in each queue's division. Future platform objects will require their associated permissions in the relevant divisions when the table or row contains references to them.
 */
export declare function postBusinessrulesDecisiontableVersionRowsBulkRemove(
  client: GenesysPKCEClient,
  tableId: string,
  tableVersion: number,
  body: BulkDeleteDecisionTableRowsRequest,
  options?: postBusinessrulesDecisiontableVersionRowsBulkRemoveOptions
): Promise<void>;

/** Options for {@link postBusinessrulesDecisiontableVersionRowsBulkUpdate}. */
export interface postBusinessrulesDecisiontableVersionRowsBulkUpdateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postBusinessrulesDecisiontableVersionRowsBulkUpdate calls the POST /api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/rows/bulk/update endpoint. Bulk update decision table rows
 * 
 * Required permissions depend on table content: if the table or row contains queue references, routing:queue:view is required in each queue's division. Future platform objects will require their associated permissions in the relevant divisions when the table or row contains references to them.
 */
export declare function postBusinessrulesDecisiontableVersionRowsBulkUpdate(
  client: GenesysPKCEClient,
  tableId: string,
  tableVersion: number,
  body: BulkUpdateDecisionTableRowsRequest,
  options?: postBusinessrulesDecisiontableVersionRowsBulkUpdateOptions
): Promise<BulkUpdateDecisionTableRowsResponse>;

/** Options for {@link postBusinessrulesDecisiontableVersionRowsSearch}. */
export interface postBusinessrulesDecisiontableVersionRowsSearchOptions {
  /**
   * Page number of the entities to return. Defaults to 1.
   */
  pageNumber?: string;
  /**
   * Number of entities to return. Maximum of 100. Defaults to 25.
   */
  pageSize?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postBusinessrulesDecisiontableVersionRowsSearch calls the POST /api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/rows/search endpoint. Search for decision table rows
 */
export declare function postBusinessrulesDecisiontableVersionRowsSearch(
  client: GenesysPKCEClient,
  tableId: string,
  tableVersion: number,
  body: SearchDecisionTableRowsRequest,
  options?: postBusinessrulesDecisiontableVersionRowsSearchOptions
): Promise<DecisionTableRowListing>;

/** Options for {@link postBusinessrulesDecisiontableVersionSnapshot}. */
export interface postBusinessrulesDecisiontableVersionSnapshotOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postBusinessrulesDecisiontableVersionSnapshot calls the POST /api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/snapshot endpoint. Creates a decision table version snapshot
 */
export declare function postBusinessrulesDecisiontableVersionSnapshot(
  client: GenesysPKCEClient,
  tableId: string,
  tableVersion: number,
  body: CreateDecisionTableSnapshotRequest,
  options?: postBusinessrulesDecisiontableVersionSnapshotOptions
): Promise<DecisionTableVersion>;

/** Options for {@link postBusinessrulesDecisiontableVersionSync}. */
export interface postBusinessrulesDecisiontableVersionSyncOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postBusinessrulesDecisiontableVersionSync calls the POST /api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/sync endpoint. Update the Business Rules Schema to the latest version for a given decision table version
 */
export declare function postBusinessrulesDecisiontableVersionSync(
  client: GenesysPKCEClient,
  tableId: string,
  tableVersion: number,
  options?: postBusinessrulesDecisiontableVersionSyncOptions
): Promise<DecisionTableVersion>;

/** Options for {@link postBusinessrulesDecisiontableVersions}. */
export interface postBusinessrulesDecisiontableVersionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postBusinessrulesDecisiontableVersions calls the POST /api/v2/businessrules/decisiontables/{tableId}/versions endpoint. Create a new decision table version. When sourceVersion is not provided, the draft is created from the published version.
 */
export declare function postBusinessrulesDecisiontableVersions(
  client: GenesysPKCEClient,
  tableId: string,
  body: CreateDecisionTableVersionRequest,
  options?: postBusinessrulesDecisiontableVersionsOptions
): Promise<DecisionTableVersion>;

/** Options for {@link postBusinessrulesDecisiontables}. */
export interface postBusinessrulesDecisiontablesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postBusinessrulesDecisiontables calls the POST /api/v2/businessrules/decisiontables endpoint. Create a decision table
 * 
 * Required permissions depend on table content: if the table or row contains queue references, routing:queue:view is required in each queue's division. Future platform objects will require their associated permissions in the relevant divisions when the table or row contains references to them.
 */
export declare function postBusinessrulesDecisiontables(
  client: GenesysPKCEClient,
  body: CreateDecisionTableRequest,
  options?: postBusinessrulesDecisiontablesOptions
): Promise<DecisionTableVersion>;

/** Options for {@link postBusinessrulesSchemas}. */
export interface postBusinessrulesSchemasOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postBusinessrulesSchemas calls the POST /api/v2/businessrules/schemas endpoint. Create a schema
 */
export declare function postBusinessrulesSchemas(
  client: GenesysPKCEClient,
  body: BusinessRulesSchemaCreateRequest,
  options?: postBusinessrulesSchemasOptions
): Promise<BusinessRulesDataSchema>;

/** Options for {@link putBusinessrulesDecisiontableVersionPublish}. */
export interface putBusinessrulesDecisiontableVersionPublishOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putBusinessrulesDecisiontableVersionPublish calls the PUT /api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/publish endpoint. Publish a decision table version
 */
export declare function putBusinessrulesDecisiontableVersionPublish(
  client: GenesysPKCEClient,
  tableId: string,
  tableVersion: number,
  options?: putBusinessrulesDecisiontableVersionPublishOptions
): Promise<DecisionTableVersion>;

/** Options for {@link putBusinessrulesDecisiontableVersionRow}. */
export interface putBusinessrulesDecisiontableVersionRowOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putBusinessrulesDecisiontableVersionRow calls the PUT /api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/rows/{rowId} endpoint. Full update a decision table row
 * 
 * Required permissions depend on table content: if the table or row contains queue references, routing:queue:view is required in each queue's division. Future platform objects will require their associated permissions in the relevant divisions when the table or row contains references to them.
 */
export declare function putBusinessrulesDecisiontableVersionRow(
  client: GenesysPKCEClient,
  tableId: string,
  tableVersion: number,
  rowId: string,
  body: PutDecisionTableRowRequest,
  options?: putBusinessrulesDecisiontableVersionRowOptions
): Promise<DecisionTableRow>;

/** Options for {@link putBusinessrulesSchema}. */
export interface putBusinessrulesSchemaOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putBusinessrulesSchema calls the PUT /api/v2/businessrules/schemas/{schemaId} endpoint. Update a schema
 */
export declare function putBusinessrulesSchema(
  client: GenesysPKCEClient,
  schemaId: string,
  body: BusinessRulesSchemaUpdateRequest,
  options?: putBusinessrulesSchemaOptions
): Promise<BusinessRulesDataSchema>;

