import type { GenesysPKCEClient } from './client.min.js';

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface BulkAddDecisionTableRowsRequest {
  rows: CreateDecisionTableRowRequest[];
}

export interface BulkAddDecisionTableRowsResponse {
  rows: DecisionTableRow[];
  totalCreated: number;
}

export interface BulkDeleteDecisionTableRowsRequest {
  rowIds: string[];
}

export interface BulkUpdateDecisionTableRowsRequest {
  rows: Row[];
}

export interface BulkUpdateDecisionTableRowsResponse {
  rows: DecisionTableRow[];
  totalUpdated: number;
}

export interface BusinessRulesDataSchema {
  appliesTo?: string[];
  createdBy?: DomainEntityRef;
  dateCreated?: string;
  enabled?: boolean;
  id?: string;
  jsonSchema: JsonSchemaDocument;
  name?: string;
  selfUri?: string;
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
  version?: number;
}

export interface BusinessRulesSchemaCreateRequest {
  jsonSchema: JsonSchemaWithDefinitions;
}

export interface BusinessRulesSchemaUpdateRequest {
  enabled?: boolean;
  jsonSchema: JsonSchemaWithDefinitions;
  version: number;
}

export interface Contractual {
  contractual?: Contractual;
  schemaPropertyKey: string;
}

export interface CopyDecisionTableRequest {
  description?: string;
  name: string;
}

export interface Coretype {
  current?: boolean;
  dateCreated?: string;
  id?: string;
  itemValidationFields?: string[];
  itemValidationLimits?: ItemValidationLimits;
  name?: string;
  schema?: Schema;
  selfUri?: string;
  validationFields?: string[];
  validationLimits?: ValidationLimits;
  version?: number;
}

export interface CoretypeListing {
  entities?: Coretype[];
  selfUri?: string;
  total?: number;
}

export interface CreateDecisionTableColumnsRequest {
  inputs: DecisionTableInputColumnRequest[];
  outputs: DecisionTableOutputColumnRequest[];
}

export interface CreateDecisionTableImportJobRequest {
  fileName: string;
  importMode: "Append" | "Replace";
}

export interface CreateDecisionTableRequest {
  columns: CreateDecisionTableColumnsRequest;
  description?: string;
  divisionId: string;
  name: string;
  schemaId: string;
}

export interface CreateDecisionTableRowRequest {
  inputs: Record<string, DecisionTableRowParameterValue>;
  outputs: Record<string, DecisionTableRowParameterValue>;
  rowIndex?: number;
}

export interface CreateDecisionTableSnapshotRequest {
  notes?: string;
  snapshotName: string;
}

export interface CreateDecisionTableVersionRequest {
  sourceVersion?: number;
}

export interface DecisionTable {
  columns?: DecisionTableColumns;
  dateCreated?: string;
  dateModified?: string;
  datePublished?: string;
  description?: string;
  division?: Division;
  id?: string;
  latest?: DecisionTableVersionEntity;
  latestVersionStatus?: "Draft" | "Published" | "Error" | "Preparing" | "Superseded";
  name?: string;
  published?: DecisionTableVersionEntity;
  publishedContract?: DecisionTableContract;
  selfUri?: string;
  snapshotCount?: number;
}

export interface DecisionTableColumnDefaultRowValue {
  special?: "Wildcard" | "Null" | "Empty" | "CurrentTime";
  value?: string;
  values?: string[];
}

export interface DecisionTableColumns {
  inputs?: DecisionTableInputColumn[];
  outputs?: DecisionTableOutputColumn[];
}

export interface DecisionTableContract {
  executionInputSchema?: JsonSchemaDocument;
  executionOutputSchema?: JsonSchemaDocument;
  parentSchema?: BusinessRulesParentSchemaRef;
  rowAuthoringSchema?: JsonSchemaDocument;
}

export interface DecisionTableExecutionRequest {
  inputs: Record<string, Record<string, unknown>>;
}

export interface DecisionTableExecutionResponse {
  rowExecutionOutputs?: DecisionTableRowExecutionOutput[];
  table?: DecisionTableVersionEntity;
  topMatchRows?: DecisionTableRowEntityRef[];
  totalMatchRowCount?: number;
}

export interface DecisionTableExportJob {
  createdBy?: AddressableEntityRef;
  dateCreated?: string;
  dateDownloadExpires?: string;
  dateModified?: string;
  download?: AddressableEntityRef;
  error?: DecisionTableExportJobError;
  exportType?: "Template" | "Populated";
  fileName?: string;
  format?: "Csv";
  id?: string;
  rowsExported?: number;
  selfUri?: string;
  status?: "Pending" | "Complete" | "Failed";
  tableVersion?: number;
  totalRows?: number;
}

export interface DecisionTableExportJobError {
  errorCode?: string;
  errorMessage?: string;
  messageParams?: Record<string, string>;
  messageWithParams?: string;
  validationErrors?: DecisionTableJobValidationError[];
}

export interface DecisionTableExportJobListing {
  entities?: DecisionTableExportJob[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface DecisionTableExportJobRequest {
  exportType: "Template" | "Populated";
  format: "Csv";
  tableVersion?: number;
}

export interface DecisionTableImportJob {
  createdBy?: AddressableEntityRef;
  dateCompleted?: string;
  dateCreated?: string;
  dateExpires?: string;
  dateModified?: string;
  error?: DecisionTableImportJobError;
  fileName?: string;
  id?: string;
  importMode: "Append" | "Replace";
  rowMetrics?: DecisionTableImportRowMetrics;
  selfUri?: string;
  status: "Uploading" | "Processing" | "Complete" | "Failed" | "Cancelled";
  tableVersion?: number;
  uploadHeaders?: Record<string, string>;
  uploadUrl?: string;
}

export interface DecisionTableImportJobError {
  errorCode?: string;
  errorMessage?: string;
  messageParams?: Record<string, string>;
  messageWithParams?: string;
  validationErrors?: DecisionTableJobValidationError[];
}

export interface DecisionTableImportJobListing {
  entities?: DecisionTableImportJob[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface DecisionTableImportRowMetrics {
  rowCreateFailed?: number;
  rowDeleteFailed?: number;
  rowParseFailed?: number;
  rowUpdateFailed?: number;
  rowsCreated?: number;
  rowsDeleted?: number;
  rowsParsed?: number;
  rowsUpdated?: number;
  totalRows?: number;
}

export interface DecisionTableInputColumn {
  defaultsTo?: DecisionTableColumnDefaultRowValue;
  expression: DecisionTableInputColumnExpression;
  id?: string;
}

export interface DecisionTableInputColumnExpression {
  comparator: string;
  contractual: Contractual;
}

export interface DecisionTableInputColumnRequest {
  defaultsTo?: DecisionTableColumnDefaultRowValue;
  expression: DecisionTableInputColumnExpression;
}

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
  defaultsTo?: DecisionTableColumnDefaultRowValue;
  id?: string;
  value: OutputValue;
}

export interface DecisionTableOutputColumnRequest {
  defaultsTo?: DecisionTableColumnDefaultRowValue;
  value: OutputValue;
}

export interface DecisionTableRow {
  dateCreated?: string;
  dateModified?: string;
  id?: string;
  inputs?: Record<string, DecisionTableRowParameterValue>;
  outputs?: Record<string, DecisionTableRowParameterValue>;
  rowIndex?: number;
  selfUri?: string;
  table: DecisionTableVersionEntity;
}

export interface DecisionTableRowEntityRef {
  id?: string;
  selfUri?: string;
}

export interface DecisionTableRowExecutionOutput {
  outputs: Record<string, Record<string, unknown>>;
  rowId: string;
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
  literal?: Literal;
}

export interface DecisionTableSnapshot {
  createdBy?: AddressableEntityRef;
  dateCreated?: string;
  name?: string;
  notes?: string;
}

export interface DecisionTableVersion {
  columns?: DecisionTableColumns;
  contract?: DecisionTableContract;
  createdBy?: AddressableEntityRef;
  dateCreated?: string;
  dateModified?: string;
  datePublished?: string;
  description?: string;
  division?: Division;
  id?: string;
  name?: string;
  publishedBy?: AddressableEntityRef;
  rollbackReason?: string;
  rowCount?: number;
  rowsUri?: string;
  selfUri?: string;
  snapshot?: DecisionTableSnapshot;
  status?: "Draft" | "Published" | "Error" | "Preparing" | "Superseded";
  version?: number;
}

export interface DecisionTableVersionEntity {
  division?: Division;
  id?: string;
  name?: string;
  selfUri?: string;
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
  id?: string;
  name?: string;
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
  maxLength: MaxLength;
  minLength: MinLength;
}

export interface Items {
  pattern?: string;
  type?: string;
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
  namespace?: string;
  value?: number;
}

export interface Literal {
  boolean?: boolean;
  date?: string;
  datetime?: string;
  integer?: number;
  number?: number;
  special?: "Wildcard" | "Null" | "Empty" | "CurrentTime";
  string?: string;
  strings?: string[];
}

export interface MaxLength {
  max: number;
  min: number;
}

export interface MinLength {
  max: number;
  min: number;
}

export interface OutputValue {
  properties?: OutputValue[];
  schemaPropertyKey: string;
}

export interface PutDecisionTableRowRequest {
  inputs?: Record<string, DecisionTableRowParameterValue>;
  outputs?: Record<string, DecisionTableRowParameterValue>;
}

export interface RollbackDecisionTableVersionRequest {
  rollbackReason?: string;
}

export interface Row {
  inputs: Record<string, DecisionTableRowParameterValue>;
  outputs: Record<string, DecisionTableRowParameterValue>;
  rowId: string;
}

export interface RowSearchFilter {
  predicates: RowSearchPredicate[];
}

export interface RowSearchPredicate {
  columnId: string;
  operator: "Equals" | "StartsWith" | "GreaterThan" | "GreaterThanOrEquals" | "LessThan" | "LessThanOrEquals" | "ContainsItem";
  special?: "Wildcard" | "Null" | "Empty" | "CurrentTime";
  value?: string;
}

export interface Schema {
  description?: string;
  items?: Items;
  pattern?: string;
  title?: string;
  type?: string[];
}

export interface SearchDecisionTableRowsRequest {
  filter: RowSearchFilter;
}

export interface UpdateDecisionTableColumnsRequest {
  inputs?: DecisionTableInputColumnRequest[];
  outputs?: DecisionTableOutputColumnRequest[];
}

export interface UpdateDecisionTableImportJobRequest {
  status: "Uploading" | "Processing" | "Complete" | "Failed" | "Cancelled";
}

export interface UpdateDecisionTableRequest {
  columns?: UpdateDecisionTableColumnsRequest;
  description?: string;
  name?: string;
}

export interface UpdateDecisionTableVersionRequest {
  rowIndexUpdate?: UpdateRowIndexRequest;
}

export interface UpdateRowIndexRequest {
  rowId: string;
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

export interface deleteBusinessrulesDecisiontableOptions {
  forceDelete?: boolean;
  signal?: AbortSignal;
}
export declare function deleteBusinessrulesDecisiontable(
  client: GenesysPKCEClient,
  tableId: string,
  options?: deleteBusinessrulesDecisiontableOptions
): Promise<void>;

export interface deleteBusinessrulesDecisiontableExportOptions {
  signal?: AbortSignal;
}
export declare function deleteBusinessrulesDecisiontableExport(
  client: GenesysPKCEClient,
  tableId: string,
  exportJobId: string,
  options?: deleteBusinessrulesDecisiontableExportOptions
): Promise<void>;

export interface deleteBusinessrulesDecisiontableImportOptions {
  signal?: AbortSignal;
}
export declare function deleteBusinessrulesDecisiontableImport(
  client: GenesysPKCEClient,
  tableId: string,
  importJobId: string,
  options?: deleteBusinessrulesDecisiontableImportOptions
): Promise<void>;

export interface deleteBusinessrulesDecisiontableVersionOptions {
  signal?: AbortSignal;
}
export declare function deleteBusinessrulesDecisiontableVersion(
  client: GenesysPKCEClient,
  tableId: string,
  tableVersion: number,
  options?: deleteBusinessrulesDecisiontableVersionOptions
): Promise<void>;

export interface deleteBusinessrulesDecisiontableVersionRowOptions {
  signal?: AbortSignal;
}
export declare function deleteBusinessrulesDecisiontableVersionRow(
  client: GenesysPKCEClient,
  tableId: string,
  tableVersion: number,
  rowId: string,
  options?: deleteBusinessrulesDecisiontableVersionRowOptions
): Promise<void>;

export interface deleteBusinessrulesDecisiontableVersionSnapshotOptions {
  signal?: AbortSignal;
}
export declare function deleteBusinessrulesDecisiontableVersionSnapshot(
  client: GenesysPKCEClient,
  tableId: string,
  tableVersion: number,
  options?: deleteBusinessrulesDecisiontableVersionSnapshotOptions
): Promise<void>;

export interface deleteBusinessrulesSchemaOptions {
  signal?: AbortSignal;
}
export declare function deleteBusinessrulesSchema(
  client: GenesysPKCEClient,
  schemaId: string,
  options?: deleteBusinessrulesSchemaOptions
): Promise<void>;

export interface getBusinessrulesDecisiontableOptions {
  signal?: AbortSignal;
}
export declare function getBusinessrulesDecisiontable(
  client: GenesysPKCEClient,
  tableId: string,
  options?: getBusinessrulesDecisiontableOptions
): Promise<DecisionTable>;

export interface getBusinessrulesDecisiontableExportOptions {
  signal?: AbortSignal;
}
export declare function getBusinessrulesDecisiontableExport(
  client: GenesysPKCEClient,
  tableId: string,
  exportJobId: string,
  options?: getBusinessrulesDecisiontableExportOptions
): Promise<DecisionTableExportJob>;

export interface getBusinessrulesDecisiontableExportsOptions {
  after?: string;
  pageSize?: string;
  signal?: AbortSignal;
}
export declare function getBusinessrulesDecisiontableExports(
  client: GenesysPKCEClient,
  tableId: string,
  options?: getBusinessrulesDecisiontableExportsOptions
): Promise<DecisionTableExportJobListing>;

export interface getBusinessrulesDecisiontableImportOptions {
  signal?: AbortSignal;
}
export declare function getBusinessrulesDecisiontableImport(
  client: GenesysPKCEClient,
  tableId: string,
  importJobId: string,
  options?: getBusinessrulesDecisiontableImportOptions
): Promise<DecisionTableImportJob>;

export interface getBusinessrulesDecisiontableImportsOptions {
  after?: string;
  pageSize?: string;
  signal?: AbortSignal;
}
export declare function getBusinessrulesDecisiontableImports(
  client: GenesysPKCEClient,
  tableId: string,
  options?: getBusinessrulesDecisiontableImportsOptions
): Promise<DecisionTableImportJobListing>;

export interface getBusinessrulesDecisiontableVersionOptions {
  signal?: AbortSignal;
}
export declare function getBusinessrulesDecisiontableVersion(
  client: GenesysPKCEClient,
  tableId: string,
  tableVersion: number,
  options?: getBusinessrulesDecisiontableVersionOptions
): Promise<DecisionTableVersion>;

export interface getBusinessrulesDecisiontableVersionRowOptions {
  signal?: AbortSignal;
}
export declare function getBusinessrulesDecisiontableVersionRow(
  client: GenesysPKCEClient,
  tableId: string,
  tableVersion: number,
  rowId: string,
  options?: getBusinessrulesDecisiontableVersionRowOptions
): Promise<DecisionTableRow>;

export interface getBusinessrulesDecisiontableVersionRowsOptions {
  pageNumber?: string;
  pageSize?: string;
  signal?: AbortSignal;
}
export declare function getBusinessrulesDecisiontableVersionRows(
  client: GenesysPKCEClient,
  tableId: string,
  tableVersion: number,
  options?: getBusinessrulesDecisiontableVersionRowsOptions
): Promise<DecisionTableRowListing>;

export declare function getBusinessrulesDecisiontableVersionRowsAllPages(
  client: GenesysPKCEClient,
  tableId: string,
  tableVersion: number,
  options?: getBusinessrulesDecisiontableVersionRowsOptions
): Promise<DecisionTableRow[]>;

export interface getBusinessrulesDecisiontableVersionsOptions {
  after?: string;
  pageSize?: string;
  status?: string[];
  hasSnapshot?: boolean;
  signal?: AbortSignal;
}
export declare function getBusinessrulesDecisiontableVersions(
  client: GenesysPKCEClient,
  tableId: string,
  options?: getBusinessrulesDecisiontableVersionsOptions
): Promise<DecisionTableVersionListing>;

export interface getBusinessrulesDecisiontablesOptions {
  after?: string;
  pageSize?: string;
  divisionIds?: string[];
  name?: string;
  signal?: AbortSignal;
}
export declare function getBusinessrulesDecisiontables(
  client: GenesysPKCEClient,
  options?: getBusinessrulesDecisiontablesOptions
): Promise<DecisionTableListing>;

export interface getBusinessrulesDecisiontablesSearchOptions {
  after?: string;
  pageSize?: string;
  schemaId?: string;
  name?: string;
  withPublishedVersion?: boolean;
  expand?: string[];
  ids?: string[];
  signal?: AbortSignal;
}
export declare function getBusinessrulesDecisiontablesSearch(
  client: GenesysPKCEClient,
  options?: getBusinessrulesDecisiontablesSearchOptions
): Promise<DecisionTableListing>;

export interface getBusinessrulesSchemaOptions {
  signal?: AbortSignal;
}
export declare function getBusinessrulesSchema(
  client: GenesysPKCEClient,
  schemaId: string,
  options?: getBusinessrulesSchemaOptions
): Promise<BusinessRulesDataSchema>;

export interface getBusinessrulesSchemaVersionOptions {
  signal?: AbortSignal;
}
export declare function getBusinessrulesSchemaVersion(
  client: GenesysPKCEClient,
  schemaId: string,
  schemaVersion: string,
  options?: getBusinessrulesSchemaVersionOptions
): Promise<BusinessRulesDataSchema>;

export interface getBusinessrulesSchemaVersionsOptions {
  before?: string;
  after?: string;
  pageSize?: string;
  signal?: AbortSignal;
}
export declare function getBusinessrulesSchemaVersions(
  client: GenesysPKCEClient,
  schemaId: string,
  options?: getBusinessrulesSchemaVersionsOptions
): Promise<BusinessRulesDataSchemaListing>;

export interface getBusinessrulesSchemasOptions {
  signal?: AbortSignal;
}
export declare function getBusinessrulesSchemas(
  client: GenesysPKCEClient,
  options?: getBusinessrulesSchemasOptions
): Promise<BusinessRulesDataSchemaListing>;

export interface getBusinessrulesSchemasCoretypeOptions {
  signal?: AbortSignal;
}
export declare function getBusinessrulesSchemasCoretype(
  client: GenesysPKCEClient,
  coreTypeName: string,
  options?: getBusinessrulesSchemasCoretypeOptions
): Promise<Coretype>;

export interface getBusinessrulesSchemasCoretypesOptions {
  signal?: AbortSignal;
}
export declare function getBusinessrulesSchemasCoretypes(
  client: GenesysPKCEClient,
  options?: getBusinessrulesSchemasCoretypesOptions
): Promise<CoretypeListing>;

export interface patchBusinessrulesDecisiontableOptions {
  signal?: AbortSignal;
}
export declare function patchBusinessrulesDecisiontable(
  client: GenesysPKCEClient,
  tableId: string,
  body: UpdateDecisionTableRequest,
  options?: patchBusinessrulesDecisiontableOptions
): Promise<DecisionTable>;

export interface patchBusinessrulesDecisiontableImportOptions {
  signal?: AbortSignal;
}
export declare function patchBusinessrulesDecisiontableImport(
  client: GenesysPKCEClient,
  tableId: string,
  importJobId: string,
  body: UpdateDecisionTableImportJobRequest,
  options?: patchBusinessrulesDecisiontableImportOptions
): Promise<DecisionTableImportJob>;

export interface patchBusinessrulesDecisiontableVersionOptions {
  signal?: AbortSignal;
}
export declare function patchBusinessrulesDecisiontableVersion(
  client: GenesysPKCEClient,
  tableId: string,
  tableVersion: number,
  body: UpdateDecisionTableVersionRequest,
  options?: patchBusinessrulesDecisiontableVersionOptions
): Promise<DecisionTableVersion>;

export interface postBusinessrulesDecisiontableExecuteOptions {
  signal?: AbortSignal;
}
export declare function postBusinessrulesDecisiontableExecute(
  client: GenesysPKCEClient,
  tableId: string,
  body: DecisionTableExecutionRequest,
  options?: postBusinessrulesDecisiontableExecuteOptions
): Promise<DecisionTableExecutionResponse>;

export interface postBusinessrulesDecisiontableExportsOptions {
  signal?: AbortSignal;
}
export declare function postBusinessrulesDecisiontableExports(
  client: GenesysPKCEClient,
  tableId: string,
  body: DecisionTableExportJobRequest,
  options?: postBusinessrulesDecisiontableExportsOptions
): Promise<DecisionTableExportJob>;

export interface postBusinessrulesDecisiontableImportsOptions {
  signal?: AbortSignal;
}
export declare function postBusinessrulesDecisiontableImports(
  client: GenesysPKCEClient,
  tableId: string,
  body: CreateDecisionTableImportJobRequest,
  options?: postBusinessrulesDecisiontableImportsOptions
): Promise<DecisionTableImportJob>;

export interface postBusinessrulesDecisiontableVersionCopyOptions {
  signal?: AbortSignal;
}
export declare function postBusinessrulesDecisiontableVersionCopy(
  client: GenesysPKCEClient,
  tableId: string,
  tableVersion: number,
  body: CopyDecisionTableRequest,
  options?: postBusinessrulesDecisiontableVersionCopyOptions
): Promise<DecisionTableVersion>;

export interface postBusinessrulesDecisiontableVersionExecuteOptions {
  signal?: AbortSignal;
}
export declare function postBusinessrulesDecisiontableVersionExecute(
  client: GenesysPKCEClient,
  tableId: string,
  tableVersion: number,
  body: DecisionTableExecutionRequest,
  options?: postBusinessrulesDecisiontableVersionExecuteOptions
): Promise<DecisionTableExecutionResponse>;

export interface postBusinessrulesDecisiontableVersionRollbackOptions {
  signal?: AbortSignal;
}
export declare function postBusinessrulesDecisiontableVersionRollback(
  client: GenesysPKCEClient,
  tableId: string,
  tableVersion: number,
  body: RollbackDecisionTableVersionRequest,
  options?: postBusinessrulesDecisiontableVersionRollbackOptions
): Promise<DecisionTableVersion>;

export interface postBusinessrulesDecisiontableVersionRowsOptions {
  signal?: AbortSignal;
}
export declare function postBusinessrulesDecisiontableVersionRows(
  client: GenesysPKCEClient,
  tableId: string,
  tableVersion: number,
  body: CreateDecisionTableRowRequest,
  options?: postBusinessrulesDecisiontableVersionRowsOptions
): Promise<DecisionTableRow>;

export interface postBusinessrulesDecisiontableVersionRowsBulkAddOptions {
  signal?: AbortSignal;
}
export declare function postBusinessrulesDecisiontableVersionRowsBulkAdd(
  client: GenesysPKCEClient,
  tableId: string,
  tableVersion: number,
  body: BulkAddDecisionTableRowsRequest,
  options?: postBusinessrulesDecisiontableVersionRowsBulkAddOptions
): Promise<BulkAddDecisionTableRowsResponse>;

export interface postBusinessrulesDecisiontableVersionRowsBulkRemoveOptions {
  signal?: AbortSignal;
}
export declare function postBusinessrulesDecisiontableVersionRowsBulkRemove(
  client: GenesysPKCEClient,
  tableId: string,
  tableVersion: number,
  body: BulkDeleteDecisionTableRowsRequest,
  options?: postBusinessrulesDecisiontableVersionRowsBulkRemoveOptions
): Promise<void>;

export interface postBusinessrulesDecisiontableVersionRowsBulkUpdateOptions {
  signal?: AbortSignal;
}
export declare function postBusinessrulesDecisiontableVersionRowsBulkUpdate(
  client: GenesysPKCEClient,
  tableId: string,
  tableVersion: number,
  body: BulkUpdateDecisionTableRowsRequest,
  options?: postBusinessrulesDecisiontableVersionRowsBulkUpdateOptions
): Promise<BulkUpdateDecisionTableRowsResponse>;

export interface postBusinessrulesDecisiontableVersionRowsSearchOptions {
  pageNumber?: string;
  pageSize?: string;
  signal?: AbortSignal;
}
export declare function postBusinessrulesDecisiontableVersionRowsSearch(
  client: GenesysPKCEClient,
  tableId: string,
  tableVersion: number,
  body: SearchDecisionTableRowsRequest,
  options?: postBusinessrulesDecisiontableVersionRowsSearchOptions
): Promise<DecisionTableRowListing>;

export interface postBusinessrulesDecisiontableVersionSnapshotOptions {
  signal?: AbortSignal;
}
export declare function postBusinessrulesDecisiontableVersionSnapshot(
  client: GenesysPKCEClient,
  tableId: string,
  tableVersion: number,
  body: CreateDecisionTableSnapshotRequest,
  options?: postBusinessrulesDecisiontableVersionSnapshotOptions
): Promise<DecisionTableVersion>;

export interface postBusinessrulesDecisiontableVersionSyncOptions {
  signal?: AbortSignal;
}
export declare function postBusinessrulesDecisiontableVersionSync(
  client: GenesysPKCEClient,
  tableId: string,
  tableVersion: number,
  options?: postBusinessrulesDecisiontableVersionSyncOptions
): Promise<DecisionTableVersion>;

export interface postBusinessrulesDecisiontableVersionsOptions {
  signal?: AbortSignal;
}
export declare function postBusinessrulesDecisiontableVersions(
  client: GenesysPKCEClient,
  tableId: string,
  body: CreateDecisionTableVersionRequest,
  options?: postBusinessrulesDecisiontableVersionsOptions
): Promise<DecisionTableVersion>;

export interface postBusinessrulesDecisiontablesOptions {
  signal?: AbortSignal;
}
export declare function postBusinessrulesDecisiontables(
  client: GenesysPKCEClient,
  body: CreateDecisionTableRequest,
  options?: postBusinessrulesDecisiontablesOptions
): Promise<DecisionTableVersion>;

export interface postBusinessrulesSchemasOptions {
  signal?: AbortSignal;
}
export declare function postBusinessrulesSchemas(
  client: GenesysPKCEClient,
  body: BusinessRulesSchemaCreateRequest,
  options?: postBusinessrulesSchemasOptions
): Promise<BusinessRulesDataSchema>;

export interface putBusinessrulesDecisiontableVersionPublishOptions {
  signal?: AbortSignal;
}
export declare function putBusinessrulesDecisiontableVersionPublish(
  client: GenesysPKCEClient,
  tableId: string,
  tableVersion: number,
  options?: putBusinessrulesDecisiontableVersionPublishOptions
): Promise<DecisionTableVersion>;

export interface putBusinessrulesDecisiontableVersionRowOptions {
  signal?: AbortSignal;
}
export declare function putBusinessrulesDecisiontableVersionRow(
  client: GenesysPKCEClient,
  tableId: string,
  tableVersion: number,
  rowId: string,
  body: PutDecisionTableRowRequest,
  options?: putBusinessrulesDecisiontableVersionRowOptions
): Promise<DecisionTableRow>;

export interface putBusinessrulesSchemaOptions {
  signal?: AbortSignal;
}
export declare function putBusinessrulesSchema(
  client: GenesysPKCEClient,
  schemaId: string,
  body: BusinessRulesSchemaUpdateRequest,
  options?: putBusinessrulesSchemaOptions
): Promise<BusinessRulesDataSchema>;

