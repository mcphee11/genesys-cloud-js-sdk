import type { GenesysPKCEClient } from './client.min.js';

export interface AutoStatusTransitionDetail {
  dateOfTransition?: string;
  errorDetails?: TaskManagementErrorDetails;
  nextStatus?: WorkitemStatusReference;
}

export interface BulkJob {
  action?: "TerminateWorkitems" | "AddWorkitems";
  dateFinished?: string;
  dateModified?: string;
  dateStarted?: string;
  failedCount?: number;
  id?: string;
  selfUri?: string;
  state?: "Idle" | "Queued" | "Running" | "Succeeded" | "Failed" | "Cancelled" | "Terminated";
  successfulCount?: number;
  totalCount?: number;
}

export interface BulkJobAddRequest {
  entities: WorkitemCommonCreate[];
}

export interface BulkJobAddResponse {
  errorCount?: number;
  errorIndexes?: number[];
  results?: BulkJobAddResult[];
}

export interface BulkJobAddResult {
  entity?: BulkJobAddWorkitemSummary;
  error?: BulkJobError;
}

export interface BulkJobAddWorkitemSummary {
  id?: string;
  name?: string;
  selfUri?: string;
  type?: WorktypeReference;
  workbin?: WorkbinReference;
}

export interface BulkJobEntity {
  id?: string;
}

export interface BulkJobError {
  code?: string;
  message?: string;
}

export interface BulkJobTerminateRequest {
  entities: BulkJobEntity[];
}

export interface BulkJobTerminateResult {
  entity?: BulkJobTerminateResultEntity;
  error?: BulkJobError;
}

export interface BulkJobTerminateResultEntity {
  id?: string;
  selfUri?: string;
}

export interface BulkJobTerminateResultsResponse {
  errorCount?: number;
  errorIndexes?: number[];
  results?: BulkJobTerminateResult[];
}

export interface BulkJobUpdate {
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

export interface DataSchema {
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

export interface DataSchemaListing {
  entities?: DataSchema[];
  selfUri?: string;
  total?: number;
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

export interface ExternalContactReference {
  firstName?: string;
  id?: string;
  lastName?: string;
  selfUri?: string;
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

export interface MaxLength {
  max: number;
  min: number;
}

export interface MinLength {
  max: number;
  min: number;
}

export interface Schema {
  description?: string;
  items?: Items;
  pattern?: string;
  title?: string;
  type?: string[];
}

export interface SchemaQuantityLimits {
  id?: string;
  maxFieldDescriptionCharacters?: number;
  maxFieldNameCharacters?: number;
  maxFieldTitleCharacters?: number;
  maxNumberOfFieldsPerOrg?: number;
  maxNumberOfFieldsPerSchema?: number;
  maxNumberOfSchemasPerOrg?: number;
  maxSchemaDescriptionCharacters?: number;
  maxSchemaNameCharacters?: number;
  minFieldDescriptionCharacters?: number;
  minFieldNameCharacters?: number;
  minFieldTitleCharacters?: number;
  minSchemaDescriptionCharacters?: number;
  minSchemaNameCharacters?: number;
  name?: string;
  selfUri?: string;
}

export interface TaskManagementErrorDetails {
  code?: string;
  message?: string;
}

export interface UserReference {
  id?: string;
  selfUri?: string;
}

export interface UserReferenceWithName {
  id?: string;
  name?: string;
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
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  division?: Division;
  id?: string;
  modifiedBy?: UserReference;
  name?: string;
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
  description?: string;
  divisionId?: string;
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
  count?: number;
  entities?: Workbin[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface WorkbinQueryRequest {
  after?: string;
  attributes?: string[];
  filters: WorkitemFilter[];
  pageSize?: number;
  select?: "Count";
  sort?: WorkbinQuerySort;
}

export interface WorkbinQuerySort {
  ascending?: boolean;
  name?: "dateModified" | "name";
}

export interface WorkbinReference {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface WorkbinUpdate {
  description?: string;
  name?: string;
}

export interface WorkbinVersion {
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  division?: Division;
  id?: string;
  modifiedBy?: UserReference;
  name?: string;
  selfUri?: string;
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
  alertTimeoutSeconds?: number;
  assignee?: UserReferenceWithName;
  assignmentState?: string;
  autoStatusTransition?: boolean;
  autoStatusTransitionDetail?: AutoStatusTransitionDetail;
  customFields?: Record<string, Record<string, unknown>>;
  dateAssignmentStateChanged?: string;
  dateClosed?: string;
  dateCreated?: string;
  dateDue?: string;
  dateExpires?: string;
  dateModified?: string;
  dateStatusChanged?: string;
  description?: string;
  division?: Division;
  durationSeconds?: number;
  externalContact?: ExternalContactReference;
  externalTag?: string;
  id?: string;
  language?: WorkitemLanguageReference;
  modifiedBy?: UserReference;
  name?: string;
  preferredAgents?: UserReference[];
  priority?: number;
  queue?: WorkitemQueueReference;
  reporter?: UserReferenceWithName;
  schema?: WorkitemSchema;
  scoredAgents?: WorkitemScoredAgent[];
  script?: WorkitemScriptReference;
  selfUri?: string;
  skills?: WorkitemRoutingSkillReference[];
  status?: WorkitemStatusReference;
  statusCategory?: "Open" | "InProgress" | "Waiting" | "Closed" | "Unknown";
  ttl?: number;
  type?: WorktypeReference;
  utilizationLabel?: WorkitemUtilizationLabelReference;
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
  assigneeId?: string;
  autoStatusTransition?: boolean;
  customFields?: Record<string, Record<string, unknown>>;
  dateDue?: string;
  dateExpires?: string;
  description?: string;
  durationSeconds?: number;
  externalContactId?: string;
  externalTag?: string;
  languageId?: string;
  name: string;
  priority?: number;
  queueId?: string;
  scriptId?: string;
  skillIds?: string[];
  statusId?: string;
  ttl?: number;
  typeId: string;
  workbinId?: string;
}

export interface WorkitemCreate {
  assigneeId?: string;
  autoStatusTransition?: boolean;
  customFields?: Record<string, Record<string, unknown>>;
  dateDue?: string;
  dateExpires?: string;
  description?: string;
  durationSeconds?: number;
  externalContactId?: string;
  externalTag?: string;
  languageId?: string;
  name: string;
  preferredAgentIds?: string[];
  priority?: number;
  queueId?: string;
  scoredAgents?: WorkitemScoredAgentRequest[];
  scriptId?: string;
  skillIds?: string[];
  statusId?: string;
  ttl?: number;
  typeId: string;
  utilizationLabelId?: string;
  workbinId?: string;
  wrapupCode?: string;
}

export interface WorkitemDateBasedCondition {
  attribute: "dateDue" | "dateExpires" | "ttl" | "dateCreated";
  relativeMinutesToInvocation: number;
}

export interface WorkitemDateBasedConditionUpdate {
  attribute?: "dateDue" | "dateExpires" | "ttl" | "dateCreated";
  relativeMinutesToInvocation?: number;
}

export interface WorkitemDateBasedRule {
  action?: WorkitemRuleAction;
  condition?: WorkitemDateBasedCondition;
  id?: string;
  name?: string;
  selfUri?: string;
  type?: "OnCreate" | "OnAttributeChange" | "Date";
  worktype?: WorktypeReference;
}

export interface WorkitemDateBasedRuleCreate {
  condition: WorkitemDateBasedCondition;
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
  condition?: WorkitemDateBasedConditionUpdate;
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
  name: string;
  operator: "EQ" | "NEQ" | "GT" | "LT" | "GTE" | "LTE" | "IN" | "CONTAINS" | "BETWEEN" | "BEGINS_WITH";
  type: "String" | "Int";
  values: string[];
}

export interface WorkitemFlowReference {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface WorkitemLanguageReference {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface WorkitemManualAssign {
  id: string;
}

export interface WorkitemOnAttributeChangeCondition {
  attribute: "statusId" | "priority" | "assignmentState";
  newValue?: string;
  oldValue?: string;
  operator?: "EQ" | "GT" | "LT" | "GTE" | "LTE";
}

export interface WorkitemOnAttributeChangeConditionGroup {
  conditions: WorkitemOnAttributeChangeCondition[];
  operator: "And" | "Or";
}

export interface WorkitemOnAttributeChangeConditionUpdate {
  attribute: "statusId" | "priority" | "assignmentState";
  newValue?: string;
  oldValue?: string;
  operator?: "EQ" | "GT" | "LT" | "GTE" | "LTE";
}

export interface WorkitemOnAttributeChangeMatch {
  groups: WorkitemOnAttributeChangeConditionGroup[];
  operator: "And" | "Or";
}

export interface WorkitemOnAttributeChangeRule {
  action?: WorkitemRuleAction;
  condition?: WorkitemOnAttributeChangeCondition;
  id?: string;
  match?: WorkitemOnAttributeChangeMatch;
  name?: string;
  selfUri?: string;
  type?: "OnCreate" | "OnAttributeChange" | "Date";
  worktype?: WorktypeReference;
}

export interface WorkitemOnAttributeChangeRuleCreate {
  condition?: WorkitemOnAttributeChangeCondition;
  match?: WorkitemOnAttributeChangeMatch;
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
  condition?: WorkitemOnAttributeChangeConditionUpdate;
  match?: WorkitemOnAttributeChangeMatch;
  name?: string;
}

export interface WorkitemOnCreateRule {
  action?: WorkitemRuleAction;
  id?: string;
  name?: string;
  selfUri?: string;
  type?: "OnCreate" | "OnAttributeChange" | "Date";
  worktype?: WorktypeReference;
}

export interface WorkitemOnCreateRuleCreate {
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
  attributes?: string[];
  dateIntervalEnd?: string;
  dateIntervalStart?: string;
  expands?: string[];
  filters: WorkitemQueryJobFilter[];
  pageNumber?: number;
  pageSize?: number;
  queryFilters?: WorkitemQueryJobQueryFilters[];
  sort?: WorkitemQueryJobSort;
}

export interface WorkitemQueryJobError {
  code?: string;
  message?: string;
}

export interface WorkitemQueryJobFilter {
  name: string;
  operator: "EQ" | "NEQ" | "GT" | "LT" | "GTE" | "LTE" | "IN" | "CONTAINS" | "BETWEEN" | "BEGINS_WITH";
  values: string[];
}

export interface WorkitemQueryJobQueryFilters {
  criteria: WorkitemQueryJobQueryFiltersCriteria[];
  name: "customFields";
  operator?: "AND" | "OR";
}

export interface WorkitemQueryJobQueryFiltersCriteria {
  operator?: "AND" | "OR";
  predicates: WorkitemQueryJobQueryFiltersPredicate[];
}

export interface WorkitemQueryJobQueryFiltersPredicate {
  name: string;
  operator: "EQ" | "NEQ" | "GT" | "LT" | "GTE" | "LTE" | "IN" | "CONTAINS" | "BETWEEN" | "BEGINS_WITH" | "EXISTS";
  values?: Record<string, unknown>[];
}

export interface WorkitemQueryJobResponse {
  dateFinished?: string;
  dateStarted?: string;
  error?: WorkitemQueryJobError;
  id?: string;
  selfUri?: string;
  state?: "Queued" | "Running" | "Succeeded" | "Failed";
}

export interface WorkitemQueryJobSort {
  ascending?: boolean;
  customField?: string;
  name?: "dateDue" | "dateCreated" | "priority" | "customFields";
}

export interface WorkitemQueryPostRequest {
  after?: string;
  attributes?: string[];
  expands?: string[];
  filters: WorkitemFilter[];
  pageSize?: number;
  select?: "Count";
  sort?: WorkitemQuerySort;
}

export interface WorkitemQuerySort {
  ascending?: boolean;
  name?: "dateDue" | "priority";
}

export interface WorkitemQueueReference {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface WorkitemReference {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface WorkitemRoutingSkillReference {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface WorkitemRuleAction {
  type?: "LaunchFlow";
}

export interface WorkitemRuleSettings {
  flowRulesEnabled?: boolean;
}

export interface WorkitemSchema {
  id?: string;
  name?: string;
  selfUri?: string;
  version: number;
}

export interface WorkitemScoredAgent {
  agent?: UserReference;
  score?: number;
}

export interface WorkitemScoredAgentDelta {
  id?: string;
  score?: number;
}

export interface WorkitemScoredAgentRequest {
  id?: string;
  score?: number;
}

export interface WorkitemScriptReference {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface WorkitemStatus {
  autoTerminateWorkitem?: boolean;
  category?: "Open" | "InProgress" | "Waiting" | "Closed" | "Unknown";
  defaultDestinationStatus?: WorkitemStatusReference;
  description?: string;
  destinationStatuses?: WorkitemStatusReference[];
  id?: string;
  name?: string;
  selfUri?: string;
  statusTransitionDelaySeconds?: number;
  statusTransitionTime?: string;
  worktype?: WorktypeReference;
}

export interface WorkitemStatusCreate {
  autoTerminateWorkitem?: boolean;
  category: "Open" | "InProgress" | "Waiting" | "Closed" | "Unknown";
  defaultDestinationStatusId?: string;
  description?: string;
  destinationStatusIds?: string[];
  name: string;
  statusTransitionDelaySeconds?: number;
  statusTransitionTime?: string;
}

export interface WorkitemStatusListing {
  entities?: WorkitemStatus[];
  selfUri?: string;
  total?: number;
}

export interface WorkitemStatusReference {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface WorkitemStatusUpdate {
  autoTerminateWorkitem?: boolean;
  defaultDestinationStatusId?: string;
  description?: string;
  destinationStatusIds?: string[];
  name?: string;
  statusTransitionDelaySeconds?: number;
  statusTransitionTime?: string;
}

export interface WorkitemTerminate {
  statusId?: string;
}

export interface WorkitemUpdate {
  assigneeId?: string;
  assignmentOperation?: "AgentAssignmentAlerting" | "QueueAssignmentAlerting";
  assignmentState?: string;
  autoStatusTransition?: boolean;
  customFields?: Record<string, Record<string, unknown>>;
  dateClosed?: string;
  dateDue?: string;
  dateExpires?: string;
  description?: string;
  durationSeconds?: number;
  externalContactId?: string;
  externalTag?: string;
  languageId?: string;
  name?: string;
  preferredAgentIds?: string[];
  priority?: number;
  queueId?: string;
  scoredAgents?: WorkitemScoredAgentRequest[];
  scriptId?: string;
  skillIds?: string[];
  statusId?: string;
  ttl?: number;
  utilizationLabelId?: string;
  workbinId?: string;
}

export interface WorkitemUtilizationLabelReference {
  id?: string;
  selfUri?: string;
}

export interface WorkitemVersion {
  alertTimeoutSeconds?: number;
  assignee?: UserReferenceWithName;
  assignmentState?: string;
  autoStatusTransition?: boolean;
  autoStatusTransitionDetail?: AutoStatusTransitionDetail;
  customFields?: Record<string, Record<string, unknown>>;
  dateAssignmentStateChanged?: string;
  dateClosed?: string;
  dateCreated?: string;
  dateDue?: string;
  dateExpires?: string;
  dateModified?: string;
  dateStatusChanged?: string;
  description?: string;
  division?: Division;
  durationSeconds?: number;
  externalContact?: ExternalContactReference;
  externalTag?: string;
  id?: string;
  language?: WorkitemLanguageReference;
  modifiedBy?: UserReference;
  name?: string;
  preferredAgents?: UserReference[];
  priority?: number;
  queue?: WorkitemQueueReference;
  reporter?: UserReferenceWithName;
  schema?: WorkitemSchema;
  scoredAgents?: WorkitemScoredAgent[];
  script?: WorkitemScriptReference;
  selfUri?: string;
  skills?: WorkitemRoutingSkillReference[];
  status?: WorkitemStatusReference;
  statusCategory?: "Open" | "InProgress" | "Waiting" | "Closed" | "Unknown";
  ttl?: number;
  type?: WorktypeReference;
  utilizationLabel?: WorkitemUtilizationLabelReference;
  version?: number;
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
  dateModified?: string;
  modifiedBy?: UserReference;
  user?: UserReference;
  workitem?: WorkitemReference;
  wrapupCode?: WrapupIdReference;
}

export interface WorkitemWrapupEntityListing {
  entities?: WorkitemWrapup[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface WorkitemWrapupUpdate {
  action: "Add" | "Remove";
  wrapupCode: string;
}

export interface WorkitemsAttributeChangeBoolean {
  newValue?: boolean;
  oldValue?: boolean;
}

export interface WorkitemsAttributeChangeInstant {
  newValue?: string;
  oldValue?: string;
}

export interface WorkitemsAttributeChangeInteger {
  newValue?: number;
  oldValue?: number;
}

export interface WorkitemsAttributeChangeList {
  newValue?: Record<string, unknown>[];
  oldValue?: Record<string, unknown>[];
}

export interface WorkitemsAttributeChangeListWorkitemScoredAgentDelta {
  newValue?: WorkitemScoredAgentDelta[];
  oldValue?: WorkitemScoredAgentDelta[];
}

export interface WorkitemsAttributeChangeMap {
  newValue?: Record<string, Record<string, unknown>>;
  oldValue?: Record<string, Record<string, unknown>>;
}

export interface WorkitemsAttributeChangeString {
  newValue?: string;
  oldValue?: string;
}

export interface WorkitemsAttributeChangeWorkitemRuleSettings {
  newValue?: WorkitemRuleSettings;
  oldValue?: WorkitemRuleSettings;
}

export interface WorkitemsAttributeChangeWorkitemStatusCategory {
  newValue?: "Open" | "InProgress" | "Waiting" | "Closed" | "Unknown";
  oldValue?: "Open" | "InProgress" | "Waiting" | "Closed" | "Unknown";
}

export interface WorkitemsAttributeChangeWrapupDelta {
  newValue?: WrapupDelta;
  oldValue?: WrapupDelta;
}

export interface WorkitemsChangeWorkbinDelta {
  delta?: WorkbinDelta;
  modifiedBy?: UserReference;
  version?: number;
}

export interface WorkitemsChangeWorkitemDelta {
  delta?: WorkitemDelta;
  modifiedBy?: UserReference;
  version?: number;
}

export interface WorkitemsChangeWorktypeDelta {
  delta?: WorktypeDelta;
  modifiedBy?: UserReference;
  version?: number;
}

export interface Worktype {
  assignmentEnabled?: boolean;
  dateCreated?: string;
  dateModified?: string;
  defaultDueDurationSeconds?: number;
  defaultDurationSeconds?: number;
  defaultExpirationSeconds?: number;
  defaultLanguage?: WorkitemLanguageReference;
  defaultPriority?: number;
  defaultQueue?: WorkitemQueueReference;
  defaultScript?: WorkitemScriptReference;
  defaultSkills?: WorkitemRoutingSkillReference[];
  defaultStatus?: WorkitemStatusReference;
  defaultTtlSeconds?: number;
  defaultWorkbin?: WorkbinReference;
  description?: string;
  division?: Division;
  flow?: WorkitemFlowReference;
  id?: string;
  modifiedBy?: UserReference;
  name?: string;
  ruleSettings?: WorkitemRuleSettings;
  schema?: WorkitemSchema;
  selfUri?: string;
  serviceLevelTarget?: number;
  statuses?: WorkitemStatus[];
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
  assignmentEnabled?: boolean;
  defaultDueDurationSeconds?: number;
  defaultDurationSeconds?: number;
  defaultExpirationSeconds?: number;
  defaultLanguageId?: string;
  defaultPriority?: number;
  defaultQueueId?: string;
  defaultScriptId?: string;
  defaultSkillIds?: string[];
  defaultTtlSeconds?: number;
  defaultWorkbinId: string;
  description?: string;
  disableDefaultStatusCreation?: boolean;
  divisionId?: string;
  name: string;
  ruleSettings?: WorkitemRuleSettings;
  schemaId?: string;
  schemaVersion?: number;
  serviceLevelTarget?: number;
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
  count?: number;
  entities?: Worktype[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface WorktypeQueryRequest {
  after?: string;
  attributes?: string[];
  expands?: "schema";
  filters: WorkitemFilter[];
  pageSize?: number;
  select?: "Count";
  sort?: WorktypeQuerySort;
}

export interface WorktypeQuerySort {
  ascending?: boolean;
  name?: "dateModified" | "name";
}

export interface WorktypeReference {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface WorktypeUpdate {
  assignmentEnabled?: boolean;
  defaultDueDurationSeconds?: number;
  defaultDurationSeconds?: number;
  defaultExpirationSeconds?: number;
  defaultLanguageId?: string;
  defaultPriority?: number;
  defaultQueueId?: string;
  defaultScriptId?: string;
  defaultSkillIds?: string[];
  defaultStatusId?: string;
  defaultTtlSeconds?: number;
  defaultWorkbinId?: string;
  description?: string;
  name?: string;
  ruleSettings?: WorkitemRuleSettings;
  schemaId?: string;
  schemaVersion?: number;
  serviceLevelTarget?: number;
  unassignedDivisionContactsEnabled?: boolean;
}

export interface WorktypeVersion {
  assignmentEnabled?: boolean;
  dateCreated?: string;
  dateModified?: string;
  defaultDueDurationSeconds?: number;
  defaultDurationSeconds?: number;
  defaultExpirationSeconds?: number;
  defaultLanguage?: WorkitemLanguageReference;
  defaultPriority?: number;
  defaultQueue?: WorkitemQueueReference;
  defaultScript?: WorkitemScriptReference;
  defaultSkills?: WorkitemRoutingSkillReference[];
  defaultStatus?: WorkitemStatusReference;
  defaultTtlSeconds?: number;
  defaultWorkbin?: WorkbinReference;
  description?: string;
  division?: Division;
  flow?: WorkitemFlowReference;
  id?: string;
  modifiedBy?: UserReference;
  name?: string;
  ruleSettings?: WorkitemRuleSettings;
  schema?: WorkitemSchema;
  selfUri?: string;
  serviceLevelTarget?: number;
  statuses?: WorkitemStatus[];
  unassignedDivisionContactsEnabled?: boolean;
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
  action?: "Add" | "Remove";
  code?: string;
  userId?: string;
}

export interface WrapupIdReference {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface deleteTaskmanagementWorkbinOptions {
  signal?: AbortSignal;
}
export declare function deleteTaskmanagementWorkbin(
  client: GenesysPKCEClient,
  workbinId: string,
  options?: deleteTaskmanagementWorkbinOptions
): Promise<void>;

export interface deleteTaskmanagementWorkitemOptions {
  signal?: AbortSignal;
}
export declare function deleteTaskmanagementWorkitem(
  client: GenesysPKCEClient,
  workitemId: string,
  options?: deleteTaskmanagementWorkitemOptions
): Promise<void>;

export interface deleteTaskmanagementWorkitemsBulkAddJobOptions {
  signal?: AbortSignal;
}
export declare function deleteTaskmanagementWorkitemsBulkAddJob(
  client: GenesysPKCEClient,
  bulkJobId: string,
  options?: deleteTaskmanagementWorkitemsBulkAddJobOptions
): Promise<void>;

export interface deleteTaskmanagementWorkitemsBulkTerminateJobOptions {
  signal?: AbortSignal;
}
export declare function deleteTaskmanagementWorkitemsBulkTerminateJob(
  client: GenesysPKCEClient,
  bulkJobId: string,
  options?: deleteTaskmanagementWorkitemsBulkTerminateJobOptions
): Promise<void>;

export interface deleteTaskmanagementWorkitemsSchemaOptions {
  signal?: AbortSignal;
}
export declare function deleteTaskmanagementWorkitemsSchema(
  client: GenesysPKCEClient,
  schemaId: string,
  options?: deleteTaskmanagementWorkitemsSchemaOptions
): Promise<void>;

export interface deleteTaskmanagementWorktypeOptions {
  signal?: AbortSignal;
}
export declare function deleteTaskmanagementWorktype(
  client: GenesysPKCEClient,
  worktypeId: string,
  options?: deleteTaskmanagementWorktypeOptions
): Promise<void>;

export interface deleteTaskmanagementWorktypeFlowsDatebasedRuleOptions {
  signal?: AbortSignal;
}
export declare function deleteTaskmanagementWorktypeFlowsDatebasedRule(
  client: GenesysPKCEClient,
  worktypeId: string,
  ruleId: string,
  options?: deleteTaskmanagementWorktypeFlowsDatebasedRuleOptions
): Promise<void>;

export interface deleteTaskmanagementWorktypeFlowsOnattributechangeRuleOptions {
  signal?: AbortSignal;
}
export declare function deleteTaskmanagementWorktypeFlowsOnattributechangeRule(
  client: GenesysPKCEClient,
  worktypeId: string,
  ruleId: string,
  options?: deleteTaskmanagementWorktypeFlowsOnattributechangeRuleOptions
): Promise<void>;

export interface deleteTaskmanagementWorktypeFlowsOncreateRuleOptions {
  signal?: AbortSignal;
}
export declare function deleteTaskmanagementWorktypeFlowsOncreateRule(
  client: GenesysPKCEClient,
  worktypeId: string,
  ruleId: string,
  options?: deleteTaskmanagementWorktypeFlowsOncreateRuleOptions
): Promise<void>;

export interface deleteTaskmanagementWorktypeStatusOptions {
  signal?: AbortSignal;
}
export declare function deleteTaskmanagementWorktypeStatus(
  client: GenesysPKCEClient,
  worktypeId: string,
  statusId: string,
  options?: deleteTaskmanagementWorktypeStatusOptions
): Promise<void>;

export interface getTaskmanagementWorkbinOptions {
  signal?: AbortSignal;
}
export declare function getTaskmanagementWorkbin(
  client: GenesysPKCEClient,
  workbinId: string,
  options?: getTaskmanagementWorkbinOptions
): Promise<Workbin>;

export interface getTaskmanagementWorkbinHistoryOptions {
  after?: string;
  pageSize?: number;
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getTaskmanagementWorkbinHistory(
  client: GenesysPKCEClient,
  workbinId: string,
  options?: getTaskmanagementWorkbinHistoryOptions
): Promise<WorkbinChangeListing>;

export interface getTaskmanagementWorkbinVersionOptions {
  signal?: AbortSignal;
}
export declare function getTaskmanagementWorkbinVersion(
  client: GenesysPKCEClient,
  workbinId: string,
  entityVersion: number,
  options?: getTaskmanagementWorkbinVersionOptions
): Promise<WorkbinVersion>;

export interface getTaskmanagementWorkbinVersionsOptions {
  after?: string;
  pageSize?: number;
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getTaskmanagementWorkbinVersions(
  client: GenesysPKCEClient,
  workbinId: string,
  options?: getTaskmanagementWorkbinVersionsOptions
): Promise<WorkbinVersionListing>;

export interface getTaskmanagementWorkitemOptions {
  expands?: string[];
  signal?: AbortSignal;
}
export declare function getTaskmanagementWorkitem(
  client: GenesysPKCEClient,
  workitemId: string,
  options?: getTaskmanagementWorkitemOptions
): Promise<Workitem>;

export interface getTaskmanagementWorkitemHistoryOptions {
  after?: string;
  pageSize?: number;
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getTaskmanagementWorkitemHistory(
  client: GenesysPKCEClient,
  workitemId: string,
  options?: getTaskmanagementWorkitemHistoryOptions
): Promise<WorkitemChangeListing>;

export interface getTaskmanagementWorkitemUserWrapupsOptions {
  expands?: string;
  after?: string;
  pageSize?: number;
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getTaskmanagementWorkitemUserWrapups(
  client: GenesysPKCEClient,
  workitemId: string,
  userId: string,
  options?: getTaskmanagementWorkitemUserWrapupsOptions
): Promise<WorkitemWrapupEntityListing>;

export interface getTaskmanagementWorkitemVersionOptions {
  signal?: AbortSignal;
}
export declare function getTaskmanagementWorkitemVersion(
  client: GenesysPKCEClient,
  workitemId: string,
  entityVersion: number,
  options?: getTaskmanagementWorkitemVersionOptions
): Promise<WorkitemVersion>;

export interface getTaskmanagementWorkitemVersionsOptions {
  after?: string;
  pageSize?: number;
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getTaskmanagementWorkitemVersions(
  client: GenesysPKCEClient,
  workitemId: string,
  options?: getTaskmanagementWorkitemVersionsOptions
): Promise<WorkitemVersionListing>;

export interface getTaskmanagementWorkitemWrapupsOptions {
  expands?: string;
  after?: string;
  pageSize?: number;
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getTaskmanagementWorkitemWrapups(
  client: GenesysPKCEClient,
  workitemId: string,
  options?: getTaskmanagementWorkitemWrapupsOptions
): Promise<WorkitemWrapupEntityListing>;

export interface getTaskmanagementWorkitemsBulkAddJobOptions {
  signal?: AbortSignal;
}
export declare function getTaskmanagementWorkitemsBulkAddJob(
  client: GenesysPKCEClient,
  bulkJobId: string,
  options?: getTaskmanagementWorkitemsBulkAddJobOptions
): Promise<BulkJob>;

export interface getTaskmanagementWorkitemsBulkAddJobResultsOptions {
  signal?: AbortSignal;
}
export declare function getTaskmanagementWorkitemsBulkAddJobResults(
  client: GenesysPKCEClient,
  bulkJobId: string,
  options?: getTaskmanagementWorkitemsBulkAddJobResultsOptions
): Promise<BulkJobAddResponse>;

export interface getTaskmanagementWorkitemsBulkJobsUsersMeOptions {
  after?: string;
  pageSize?: number;
  sortOrder?: string;
  action?: string;
  signal?: AbortSignal;
}
export declare function getTaskmanagementWorkitemsBulkJobsUsersMe(
  client: GenesysPKCEClient,
  options?: getTaskmanagementWorkitemsBulkJobsUsersMeOptions
): Promise<BulkJobsListing>;

export interface getTaskmanagementWorkitemsBulkTerminateJobOptions {
  signal?: AbortSignal;
}
export declare function getTaskmanagementWorkitemsBulkTerminateJob(
  client: GenesysPKCEClient,
  bulkJobId: string,
  options?: getTaskmanagementWorkitemsBulkTerminateJobOptions
): Promise<BulkJob>;

export interface getTaskmanagementWorkitemsBulkTerminateJobResultsOptions {
  signal?: AbortSignal;
}
export declare function getTaskmanagementWorkitemsBulkTerminateJobResults(
  client: GenesysPKCEClient,
  bulkJobId: string,
  options?: getTaskmanagementWorkitemsBulkTerminateJobResultsOptions
): Promise<BulkJobTerminateResultsResponse>;

export interface getTaskmanagementWorkitemsQueryJobOptions {
  signal?: AbortSignal;
}
export declare function getTaskmanagementWorkitemsQueryJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getTaskmanagementWorkitemsQueryJobOptions
): Promise<WorkitemQueryJobResponse>;

export interface getTaskmanagementWorkitemsQueryJobResultsOptions {
  signal?: AbortSignal;
}
export declare function getTaskmanagementWorkitemsQueryJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getTaskmanagementWorkitemsQueryJobResultsOptions
): Promise<WorkitemPagedEntityListing>;

export interface getTaskmanagementWorkitemsSchemaOptions {
  signal?: AbortSignal;
}
export declare function getTaskmanagementWorkitemsSchema(
  client: GenesysPKCEClient,
  schemaId: string,
  options?: getTaskmanagementWorkitemsSchemaOptions
): Promise<DataSchema>;

export interface getTaskmanagementWorkitemsSchemaVersionOptions {
  signal?: AbortSignal;
}
export declare function getTaskmanagementWorkitemsSchemaVersion(
  client: GenesysPKCEClient,
  schemaId: string,
  versionId: string,
  options?: getTaskmanagementWorkitemsSchemaVersionOptions
): Promise<DataSchema>;

export interface getTaskmanagementWorkitemsSchemaVersionsOptions {
  signal?: AbortSignal;
}
export declare function getTaskmanagementWorkitemsSchemaVersions(
  client: GenesysPKCEClient,
  schemaId: string,
  options?: getTaskmanagementWorkitemsSchemaVersionsOptions
): Promise<DataSchemaListing>;

export interface getTaskmanagementWorkitemsSchemasOptions {
  signal?: AbortSignal;
}
export declare function getTaskmanagementWorkitemsSchemas(
  client: GenesysPKCEClient,
  options?: getTaskmanagementWorkitemsSchemasOptions
): Promise<DataSchemaListing>;

export interface getTaskmanagementWorkitemsSchemasCoretypeOptions {
  signal?: AbortSignal;
}
export declare function getTaskmanagementWorkitemsSchemasCoretype(
  client: GenesysPKCEClient,
  coreTypeName: string,
  options?: getTaskmanagementWorkitemsSchemasCoretypeOptions
): Promise<Coretype>;

export interface getTaskmanagementWorkitemsSchemasCoretypesOptions {
  signal?: AbortSignal;
}
export declare function getTaskmanagementWorkitemsSchemasCoretypes(
  client: GenesysPKCEClient,
  options?: getTaskmanagementWorkitemsSchemasCoretypesOptions
): Promise<CoretypeListing>;

export interface getTaskmanagementWorkitemsSchemasLimitsOptions {
  signal?: AbortSignal;
}
export declare function getTaskmanagementWorkitemsSchemasLimits(
  client: GenesysPKCEClient,
  options?: getTaskmanagementWorkitemsSchemasLimitsOptions
): Promise<SchemaQuantityLimits>;

export interface getTaskmanagementWorktypeOptions {
  expands?: string[];
  signal?: AbortSignal;
}
export declare function getTaskmanagementWorktype(
  client: GenesysPKCEClient,
  worktypeId: string,
  options?: getTaskmanagementWorktypeOptions
): Promise<Worktype>;

export interface getTaskmanagementWorktypeFlowsDatebasedRuleOptions {
  signal?: AbortSignal;
}
export declare function getTaskmanagementWorktypeFlowsDatebasedRule(
  client: GenesysPKCEClient,
  worktypeId: string,
  ruleId: string,
  options?: getTaskmanagementWorktypeFlowsDatebasedRuleOptions
): Promise<WorkitemDateBasedRule>;

export interface getTaskmanagementWorktypeFlowsDatebasedRulesOptions {
  after?: string;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getTaskmanagementWorktypeFlowsDatebasedRules(
  client: GenesysPKCEClient,
  worktypeId: string,
  options?: getTaskmanagementWorktypeFlowsDatebasedRulesOptions
): Promise<WorkitemDateBasedRuleListing>;

export interface getTaskmanagementWorktypeFlowsOnattributechangeRuleOptions {
  signal?: AbortSignal;
}
export declare function getTaskmanagementWorktypeFlowsOnattributechangeRule(
  client: GenesysPKCEClient,
  worktypeId: string,
  ruleId: string,
  options?: getTaskmanagementWorktypeFlowsOnattributechangeRuleOptions
): Promise<WorkitemOnAttributeChangeRule>;

export interface getTaskmanagementWorktypeFlowsOnattributechangeRulesOptions {
  after?: string;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getTaskmanagementWorktypeFlowsOnattributechangeRules(
  client: GenesysPKCEClient,
  worktypeId: string,
  options?: getTaskmanagementWorktypeFlowsOnattributechangeRulesOptions
): Promise<WorkitemOnAttributeChangeRuleListing>;

export interface getTaskmanagementWorktypeFlowsOncreateRuleOptions {
  signal?: AbortSignal;
}
export declare function getTaskmanagementWorktypeFlowsOncreateRule(
  client: GenesysPKCEClient,
  worktypeId: string,
  ruleId: string,
  options?: getTaskmanagementWorktypeFlowsOncreateRuleOptions
): Promise<WorkitemOnCreateRule>;

export interface getTaskmanagementWorktypeFlowsOncreateRulesOptions {
  after?: string;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getTaskmanagementWorktypeFlowsOncreateRules(
  client: GenesysPKCEClient,
  worktypeId: string,
  options?: getTaskmanagementWorktypeFlowsOncreateRulesOptions
): Promise<WorkitemOnCreateRuleListing>;

export interface getTaskmanagementWorktypeHistoryOptions {
  after?: string;
  pageSize?: number;
  sortOrder?: string;
  fields?: string[];
  signal?: AbortSignal;
}
export declare function getTaskmanagementWorktypeHistory(
  client: GenesysPKCEClient,
  worktypeId: string,
  options?: getTaskmanagementWorktypeHistoryOptions
): Promise<WorktypeChangeListing>;

export interface getTaskmanagementWorktypeStatusOptions {
  signal?: AbortSignal;
}
export declare function getTaskmanagementWorktypeStatus(
  client: GenesysPKCEClient,
  worktypeId: string,
  statusId: string,
  options?: getTaskmanagementWorktypeStatusOptions
): Promise<WorkitemStatus>;

export interface getTaskmanagementWorktypeStatusesOptions {
  signal?: AbortSignal;
}
export declare function getTaskmanagementWorktypeStatuses(
  client: GenesysPKCEClient,
  worktypeId: string,
  options?: getTaskmanagementWorktypeStatusesOptions
): Promise<WorkitemStatusListing>;

export interface getTaskmanagementWorktypeVersionOptions {
  signal?: AbortSignal;
}
export declare function getTaskmanagementWorktypeVersion(
  client: GenesysPKCEClient,
  worktypeId: string,
  entityVersion: number,
  options?: getTaskmanagementWorktypeVersionOptions
): Promise<WorktypeVersion>;

export interface getTaskmanagementWorktypeVersionsOptions {
  after?: string;
  pageSize?: number;
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getTaskmanagementWorktypeVersions(
  client: GenesysPKCEClient,
  worktypeId: string,
  options?: getTaskmanagementWorktypeVersionsOptions
): Promise<WorktypeVersionListing>;

export interface patchTaskmanagementWorkbinOptions {
  signal?: AbortSignal;
}
export declare function patchTaskmanagementWorkbin(
  client: GenesysPKCEClient,
  workbinId: string,
  body: WorkbinUpdate,
  options?: patchTaskmanagementWorkbinOptions
): Promise<Workbin>;

export interface patchTaskmanagementWorkitemOptions {
  signal?: AbortSignal;
}
export declare function patchTaskmanagementWorkitem(
  client: GenesysPKCEClient,
  workitemId: string,
  body: WorkitemUpdate,
  options?: patchTaskmanagementWorkitemOptions
): Promise<Workitem>;

export interface patchTaskmanagementWorkitemAssignmentOptions {
  signal?: AbortSignal;
}
export declare function patchTaskmanagementWorkitemAssignment(
  client: GenesysPKCEClient,
  workitemId: string,
  body: WorkitemManualAssign,
  options?: patchTaskmanagementWorkitemAssignmentOptions
): Promise<void>;

export interface patchTaskmanagementWorkitemUserWrapupsOptions {
  signal?: AbortSignal;
}
export declare function patchTaskmanagementWorkitemUserWrapups(
  client: GenesysPKCEClient,
  workitemId: string,
  userId: string,
  body: WorkitemWrapupUpdate,
  options?: patchTaskmanagementWorkitemUserWrapupsOptions
): Promise<void>;

export interface patchTaskmanagementWorkitemUsersMeWrapupsOptions {
  signal?: AbortSignal;
}
export declare function patchTaskmanagementWorkitemUsersMeWrapups(
  client: GenesysPKCEClient,
  workitemId: string,
  body: WorkitemWrapupUpdate,
  options?: patchTaskmanagementWorkitemUsersMeWrapupsOptions
): Promise<void>;

export interface patchTaskmanagementWorkitemsBulkAddJobOptions {
  signal?: AbortSignal;
}
export declare function patchTaskmanagementWorkitemsBulkAddJob(
  client: GenesysPKCEClient,
  bulkJobId: string,
  body: BulkJobUpdate,
  options?: patchTaskmanagementWorkitemsBulkAddJobOptions
): Promise<BulkJob>;

export interface patchTaskmanagementWorkitemsBulkTerminateJobOptions {
  signal?: AbortSignal;
}
export declare function patchTaskmanagementWorkitemsBulkTerminateJob(
  client: GenesysPKCEClient,
  bulkJobId: string,
  body: BulkJobUpdate,
  options?: patchTaskmanagementWorkitemsBulkTerminateJobOptions
): Promise<BulkJob>;

export interface patchTaskmanagementWorktypeOptions {
  signal?: AbortSignal;
}
export declare function patchTaskmanagementWorktype(
  client: GenesysPKCEClient,
  worktypeId: string,
  body: WorktypeUpdate,
  options?: patchTaskmanagementWorktypeOptions
): Promise<Worktype>;

export interface patchTaskmanagementWorktypeFlowsDatebasedRuleOptions {
  signal?: AbortSignal;
}
export declare function patchTaskmanagementWorktypeFlowsDatebasedRule(
  client: GenesysPKCEClient,
  worktypeId: string,
  ruleId: string,
  body: WorkitemDateBasedRuleUpdate,
  options?: patchTaskmanagementWorktypeFlowsDatebasedRuleOptions
): Promise<WorkitemDateBasedRule>;

export interface patchTaskmanagementWorktypeFlowsOnattributechangeRuleOptions {
  signal?: AbortSignal;
}
export declare function patchTaskmanagementWorktypeFlowsOnattributechangeRule(
  client: GenesysPKCEClient,
  worktypeId: string,
  ruleId: string,
  body: WorkitemOnAttributeChangeRuleUpdate,
  options?: patchTaskmanagementWorktypeFlowsOnattributechangeRuleOptions
): Promise<WorkitemOnAttributeChangeRule>;

export interface patchTaskmanagementWorktypeFlowsOncreateRuleOptions {
  signal?: AbortSignal;
}
export declare function patchTaskmanagementWorktypeFlowsOncreateRule(
  client: GenesysPKCEClient,
  worktypeId: string,
  ruleId: string,
  body: WorkitemOnCreateRuleUpdate,
  options?: patchTaskmanagementWorktypeFlowsOncreateRuleOptions
): Promise<WorkitemOnCreateRule>;

export interface patchTaskmanagementWorktypeStatusOptions {
  signal?: AbortSignal;
}
export declare function patchTaskmanagementWorktypeStatus(
  client: GenesysPKCEClient,
  worktypeId: string,
  statusId: string,
  body: WorkitemStatusUpdate,
  options?: patchTaskmanagementWorktypeStatusOptions
): Promise<WorkitemStatus>;

export interface postTaskmanagementWorkbinsOptions {
  signal?: AbortSignal;
}
export declare function postTaskmanagementWorkbins(
  client: GenesysPKCEClient,
  body: WorkbinCreate,
  options?: postTaskmanagementWorkbinsOptions
): Promise<Workbin>;

export interface postTaskmanagementWorkbinsQueryOptions {
  signal?: AbortSignal;
}
export declare function postTaskmanagementWorkbinsQuery(
  client: GenesysPKCEClient,
  body: WorkbinQueryRequest,
  options?: postTaskmanagementWorkbinsQueryOptions
): Promise<WorkbinQueryEntityListing>;

export interface postTaskmanagementWorkitemAcdCancelOptions {
  signal?: AbortSignal;
}
export declare function postTaskmanagementWorkitemAcdCancel(
  client: GenesysPKCEClient,
  workitemId: string,
  options?: postTaskmanagementWorkitemAcdCancelOptions
): Promise<Workitem>;

export interface postTaskmanagementWorkitemDisconnectOptions {
  signal?: AbortSignal;
}
export declare function postTaskmanagementWorkitemDisconnect(
  client: GenesysPKCEClient,
  workitemId: string,
  options?: postTaskmanagementWorkitemDisconnectOptions
): Promise<Workitem>;

export interface postTaskmanagementWorkitemTerminateOptions {
  signal?: AbortSignal;
}
export declare function postTaskmanagementWorkitemTerminate(
  client: GenesysPKCEClient,
  workitemId: string,
  body: WorkitemTerminate,
  options?: postTaskmanagementWorkitemTerminateOptions
): Promise<Workitem>;

export interface postTaskmanagementWorkitemsOptions {
  signal?: AbortSignal;
}
export declare function postTaskmanagementWorkitems(
  client: GenesysPKCEClient,
  body: WorkitemCreate,
  options?: postTaskmanagementWorkitemsOptions
): Promise<Workitem>;

export interface postTaskmanagementWorkitemsBulkAddJobsOptions {
  signal?: AbortSignal;
}
export declare function postTaskmanagementWorkitemsBulkAddJobs(
  client: GenesysPKCEClient,
  body: BulkJobAddRequest,
  options?: postTaskmanagementWorkitemsBulkAddJobsOptions
): Promise<BulkJob>;

export interface postTaskmanagementWorkitemsBulkTerminateJobsOptions {
  signal?: AbortSignal;
}
export declare function postTaskmanagementWorkitemsBulkTerminateJobs(
  client: GenesysPKCEClient,
  body: BulkJobTerminateRequest,
  options?: postTaskmanagementWorkitemsBulkTerminateJobsOptions
): Promise<BulkJob>;

export interface postTaskmanagementWorkitemsQueryOptions {
  signal?: AbortSignal;
}
export declare function postTaskmanagementWorkitemsQuery(
  client: GenesysPKCEClient,
  body: WorkitemQueryPostRequest,
  options?: postTaskmanagementWorkitemsQueryOptions
): Promise<WorkitemPostQueryEntityListing>;

export interface postTaskmanagementWorkitemsQueryJobsOptions {
  signal?: AbortSignal;
}
export declare function postTaskmanagementWorkitemsQueryJobs(
  client: GenesysPKCEClient,
  body: WorkitemQueryJobCreate,
  options?: postTaskmanagementWorkitemsQueryJobsOptions
): Promise<WorkitemQueryJobResponse>;

export interface postTaskmanagementWorkitemsSchemasOptions {
  signal?: AbortSignal;
}
export declare function postTaskmanagementWorkitemsSchemas(
  client: GenesysPKCEClient,
  body: DataSchema,
  options?: postTaskmanagementWorkitemsSchemasOptions
): Promise<DataSchema>;

export interface postTaskmanagementWorktypeFlowsDatebasedRulesOptions {
  signal?: AbortSignal;
}
export declare function postTaskmanagementWorktypeFlowsDatebasedRules(
  client: GenesysPKCEClient,
  worktypeId: string,
  body: WorkitemDateBasedRuleCreate,
  options?: postTaskmanagementWorktypeFlowsDatebasedRulesOptions
): Promise<WorkitemDateBasedRule>;

export interface postTaskmanagementWorktypeFlowsOnattributechangeRulesOptions {
  signal?: AbortSignal;
}
export declare function postTaskmanagementWorktypeFlowsOnattributechangeRules(
  client: GenesysPKCEClient,
  worktypeId: string,
  body: WorkitemOnAttributeChangeRuleCreate,
  options?: postTaskmanagementWorktypeFlowsOnattributechangeRulesOptions
): Promise<WorkitemOnAttributeChangeRule>;

export interface postTaskmanagementWorktypeFlowsOncreateRulesOptions {
  signal?: AbortSignal;
}
export declare function postTaskmanagementWorktypeFlowsOncreateRules(
  client: GenesysPKCEClient,
  worktypeId: string,
  body: WorkitemOnCreateRuleCreate,
  options?: postTaskmanagementWorktypeFlowsOncreateRulesOptions
): Promise<WorkitemOnCreateRule>;

export interface postTaskmanagementWorktypeStatusesOptions {
  signal?: AbortSignal;
}
export declare function postTaskmanagementWorktypeStatuses(
  client: GenesysPKCEClient,
  worktypeId: string,
  body: WorkitemStatusCreate,
  options?: postTaskmanagementWorktypeStatusesOptions
): Promise<WorkitemStatus>;

export interface postTaskmanagementWorktypesOptions {
  signal?: AbortSignal;
}
export declare function postTaskmanagementWorktypes(
  client: GenesysPKCEClient,
  body: WorktypeCreate,
  options?: postTaskmanagementWorktypesOptions
): Promise<Worktype>;

export interface postTaskmanagementWorktypesQueryOptions {
  signal?: AbortSignal;
}
export declare function postTaskmanagementWorktypesQuery(
  client: GenesysPKCEClient,
  body: WorktypeQueryRequest,
  options?: postTaskmanagementWorktypesQueryOptions
): Promise<WorktypeQueryEntityListing>;

export interface putTaskmanagementWorkitemsSchemaOptions {
  signal?: AbortSignal;
}
export declare function putTaskmanagementWorkitemsSchema(
  client: GenesysPKCEClient,
  schemaId: string,
  body: DataSchema,
  options?: putTaskmanagementWorkitemsSchemaOptions
): Promise<DataSchema>;

