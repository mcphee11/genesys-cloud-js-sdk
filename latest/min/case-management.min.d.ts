import type { GenesysPKCEClient } from './client.min.js';

export interface Case {
  caseplan?: CaseplanReference;
  creationStatus?: "Pending" | "InProgress" | "Completed" | "Failed";
  customerIntent?: CustomerIntentReference;
  dateClosed?: string;
  dateCreated?: string;
  dateDue?: string;
  dateModified?: string;
  dateStarted?: string;
  description?: string;
  division?: StarrableDivision;
  externalContact?: CaseExternalContactReference;
  externalId?: string;
  failureReason?: FailureReason;
  id?: string;
  modifiedBy?: CaseUserReference;
  owner?: CaseUserReference;
  priority?: "Unknown" | "Urgent" | "High" | "Medium" | "Low";
  reference?: string;
  selfUri?: string;
  status?: "Unknown" | "Open" | "InProgress" | "Terminating" | "Terminated" | "Closed" | "Failed";
  summary?: string;
  ttlSeconds?: number;
  version?: number;
}

export interface CaseAssociation {
  associationType?: "Activity" | "Enquiry" | "Initiation";
  case?: CaseReference;
  conversation?: ConversationReference;
  dateAssociated?: string;
  id?: string;
  name?: string;
  selfUri?: string;
  stage?: StageReference;
  step?: StepReference;
  workitem?: WorkitemReference;
}

export interface CaseAssociationCreate {
  conversationId?: string;
  workitemId?: string;
}

export interface CaseAssociationListing {
  entities?: CaseAssociation[];
  nextUri?: string;
}

export interface CaseAssociationQuery {
  after?: string;
  conversationId?: string;
  pageSize?: number;
  workitemId?: string;
}

export interface CaseAssociationQueryEntityListing {
  after?: string;
  entities?: CaseAssociation[];
}

export interface CaseCreate {
  caseplanId: string;
  conversationId?: string;
  description?: string;
  externalContactId: string;
  externalId?: string;
  intake?: Intake[];
  ownerId?: string;
  summary?: string;
  ttlSeconds?: number;
  workitemId?: string;
}

export interface CaseDateDueUpdate {
  dateDue: string;
}

export interface CaseExternalContactReference {
  firstName?: string;
  id?: string;
  lastName?: string;
  selfUri?: string;
}

export interface CaseListing {
  entities?: Case[];
  nextUri?: string;
}

export interface CaseOwnerUpdate {
  ownerId: string;
}

export interface CasePriorityUpdate {
  priority: "Unknown" | "Urgent" | "High" | "Medium" | "Low";
}

export interface CaseQueryJobCreate {
  attributes?: string[];
  expands?: string[];
  filterGroups?: CaseQueryJobFilterGroup[];
  filters: CaseQueryJobFilter[];
  pageNumber?: number;
  pageSize?: number;
  sort?: CaseQueryJobSort;
}

export interface CaseQueryJobError {
  code?: string;
  message?: string;
}

export interface CaseQueryJobFilter {
  caseSensitive?: boolean;
  name: string;
  operator: "EQ" | "NEQ" | "GT" | "LT" | "GTE" | "LTE" | "IN" | "CONTAINS" | "BETWEEN" | "BEGINS_WITH";
  values: string[];
}

export interface CaseQueryJobFilterGroup {
  filters: CaseQueryJobFilter[];
  operator: "AND" | "OR";
}

export interface CaseQueryJobResponse {
  dateFinished?: string;
  dateStarted?: string;
  error?: CaseQueryJobError;
  id?: string;
  selfUri?: string;
  state?: "Queued" | "Running" | "Succeeded" | "Failed";
}

export interface CaseQueryJobResultsResponse {
  entities?: Case[];
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  total?: number;
}

export interface CaseQueryJobSort {
  ascending?: boolean;
  name?: "dateCreated" | "dateModified" | "dateDue" | "dateDuePlanned" | "dateDuePlannedDeviationSeconds" | "priority";
}

export interface CaseReference {
  id?: string;
  selfUri?: string;
}

export interface CaseSummaryUpdate {
  summary: string;
}

export interface CaseUserReference {
  id?: string;
  images?: Image[];
  name?: string;
  presence?: UserPresence;
  selfUri?: string;
}

export interface Caseplan {
  customerIntent: CustomerIntentReference;
  dateCreated: string;
  dateModified: string;
  datePublished?: string;
  defaultCaseOwner?: UserReference;
  defaultDueDurationInSeconds: number;
  defaultTtlSeconds: number;
  description?: string;
  division: StarrableDivision;
  id?: string;
  latest: number;
  modifiedBy: UserReference;
  name: string;
  published?: number;
  referencePrefix: string;
  selfUri?: string;
  versionState?: "Copying" | "Draft" | "Published";
}

export interface CaseplanCreate {
  customerIntentId: string;
  dataSchemas?: CaseplanDataSchema[];
  defaultCaseOwnerId?: string;
  defaultDueDurationInSeconds?: number;
  defaultTtlSeconds?: number;
  description?: string;
  divisionId: string;
  intakeSettings?: IntakeSetting[];
  name: string;
  referencePrefix: string;
}

export interface CaseplanCreateResponse {
  customerIntent: CustomerIntentReference;
  dataSchemas?: CaseplanDataSchema[];
  dateCreated: string;
  dateModified: string;
  datePublished?: string;
  defaultCaseOwner?: UserReference;
  defaultDueDurationInSeconds: number;
  defaultTtlSeconds: number;
  description?: string;
  division: StarrableDivision;
  id?: string;
  intakeSettings?: IntakeSetting[];
  latest: number;
  modifiedBy: UserReference;
  name: string;
  published?: number;
  referencePrefix: string;
  selfUri?: string;
  versionState?: "Copying" | "Draft" | "Published";
}

export interface CaseplanDataSchema {
  id: string;
  selfUri?: string;
}

export interface CaseplanDataSchemaListing {
  entities?: CaseplanDataSchema[];
}

export interface CaseplanDataSchemaRequest {
  id: string;
}

export interface CaseplanFilter {
  name: string;
  operator: "EQ" | "IN" | "CONTAINS" | "BEGINS_WITH";
  values: string[];
}

export interface CaseplanListing {
  entities?: Caseplan[];
  nextUri?: string;
}

export interface CaseplanQueryEntityListing {
  after?: string;
  entities?: Caseplan[];
}

export interface CaseplanQueryRequest {
  after?: string;
  attributes?: string[];
  divisionIds?: string[];
  filters?: CaseplanFilter[];
  name?: string;
  nameSearchType?: "BEGINS_WITH" | "CONTAINS";
  pageSize?: number;
}

export interface CaseplanReference {
  id?: string;
  name?: string;
  selfUri?: string;
  version?: number;
}

export interface CaseplanUpdate {
  customerIntentId?: string;
  defaultCaseOwnerId?: string;
  defaultDueDurationInSeconds?: number;
  defaultTtlSeconds?: number;
  description?: string;
  divisionId?: string;
  name?: string;
  referencePrefix?: string;
}

export interface Comment {
  content?: string;
  dateCreated?: string;
  dateModified?: string;
  id?: string;
  modifiedBy?: UserReference;
  selfUri?: string;
  user?: UserReference;
}

export interface CommentCreate {
  content: string;
}

export interface CommentListing {
  entities?: Comment[];
  nextUri?: string;
}

export interface ConversationReference {
  id?: string;
  selfUri?: string;
}

export interface CustomerIntentReference {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface Empty {
}

export interface FailureReason {
  code?: string;
  message?: string;
}

export interface Image {
  imageUri?: string;
  resolution?: string;
}

export interface Intake {
  data?: Record<string, Record<string, unknown>>;
}

export interface IntakeSetting {
  displayOrder: number;
  property: string;
  required: boolean;
}

export interface IntakeSettingsListing {
  entities?: IntakeSetting[];
}

export interface IntakeSettingsUpdate {
  intakeSettings?: IntakeSetting[];
}

export interface PresenceDefinition {
  id?: string;
  selfUri?: string;
  systemPresence?: string;
}

export interface Stage {
  case?: CaseReference;
  dateCompleted?: string;
  dateCreated?: string;
  dateModified?: string;
  dateStarted?: string;
  description?: string;
  failureReason?: FailureReason;
  id?: string;
  modifiedBy?: UserReference;
  name?: string;
  selfUri?: string;
  status?: "Unknown" | "InProgress" | "Open" | "Completed" | "Terminated" | "Failed";
  version?: number;
}

export interface StageListing {
  entities?: Stage[];
  nextUri?: string;
}

export interface StageReference {
  id?: string;
  selfUri?: string;
}

export interface Stageplan {
  caseplan?: CaseplanReference;
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  id?: string;
  modifiedBy?: UserReference;
  name?: string;
  selfUri?: string;
}

export interface StageplanCreate {
  after?: string;
  description?: string;
  name: string;
}

export interface StageplanListing {
  entities?: Stageplan[];
  nextUri?: string;
}

export interface StageplanReference {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface StageplanReposition {
  after?: string;
}

export interface StageplanUpdate {
  description?: string;
  name?: string;
}

export interface StarrableDivision {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface Step {
  case?: CaseReference;
  dateCompleted?: string;
  dateCreated?: string;
  dateModified?: string;
  dateStarted?: string;
  description?: string;
  failureReason?: FailureReason;
  id?: string;
  modifiedBy?: UserReference;
  name?: string;
  selfUri?: string;
  stage?: StageReference;
  status?: "Unknown" | "InProgress" | "Open" | "Completed" | "Terminated" | "Failed";
  version?: number;
  workitemActivity?: WorkitemActivityReference;
}

export interface StepListing {
  entities?: Step[];
  nextUri?: string;
}

export interface StepReference {
  id?: string;
  selfUri?: string;
}

export interface Stepplan {
  activityType?: "Unknown" | "None" | "Workitem";
  caseplan?: CaseplanReference;
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  id?: string;
  modifiedBy?: UserReference;
  name?: string;
  selfUri?: string;
  stageplan?: StageplanReference;
  workitemSettings?: WorkitemSettingsResponse;
}

export interface StepplanListing {
  entities?: Stepplan[];
  nextUri?: string;
}

export interface StepplanUpdate {
  activityType?: "Unknown" | "None" | "Workitem";
  description?: string;
  name?: string;
  workitemSettings?: WorkitemSettings;
}

export interface StepplansWorktypeReference {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface TerminateJob {
  createdBy?: UserReference;
  dateCreated?: string;
  dateModified?: string;
  id?: string;
  jobType?: "Unknown" | "Terminate";
  selfUri?: string;
  status?: "Unknown" | "Queued" | "InProgress" | "Succeeded" | "Failed";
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

export interface WorkitemActivityReference {
  id?: string;
  selfUri?: string;
}

export interface WorkitemReference {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface WorkitemSettings {
  worktypeId?: string;
}

export interface WorkitemSettingsResponse {
  worktype?: StepplansWorktypeReference;
}

export interface deleteCasemanagementCaseOptions {
  signal?: AbortSignal;
}
export declare function deleteCasemanagementCase(
  client: GenesysPKCEClient,
  caseId: string,
  options?: deleteCasemanagementCaseOptions
): Promise<Empty>;

export interface deleteCasemanagementCaseCommentsMeCommentIdOptions {
  signal?: AbortSignal;
}
export declare function deleteCasemanagementCaseCommentsMeCommentId(
  client: GenesysPKCEClient,
  caseId: string,
  commentId: string,
  options?: deleteCasemanagementCaseCommentsMeCommentIdOptions
): Promise<Empty>;

export interface deleteCasemanagementCaseplanOptions {
  signal?: AbortSignal;
}
export declare function deleteCasemanagementCaseplan(
  client: GenesysPKCEClient,
  caseplanId: string,
  options?: deleteCasemanagementCaseplanOptions
): Promise<Empty>;

export interface deleteCasemanagementCaseplanDataschemaOptions {
  signal?: AbortSignal;
}
export declare function deleteCasemanagementCaseplanDataschema(
  client: GenesysPKCEClient,
  caseplanId: string,
  schemaKeyName: string,
  options?: deleteCasemanagementCaseplanDataschemaOptions
): Promise<Empty>;

export interface deleteCasemanagementCaseplanStageplanOptions {
  signal?: AbortSignal;
}
export declare function deleteCasemanagementCaseplanStageplan(
  client: GenesysPKCEClient,
  caseplanId: string,
  stageplanId: string,
  options?: deleteCasemanagementCaseplanStageplanOptions
): Promise<Empty>;

export interface getCasemanagementCaseOptions {
  expands?: string[];
  signal?: AbortSignal;
}
export declare function getCasemanagementCase(
  client: GenesysPKCEClient,
  caseId: string,
  options?: getCasemanagementCaseOptions
): Promise<Case>;

export interface getCasemanagementCaseAssociationOptions {
  signal?: AbortSignal;
}
export declare function getCasemanagementCaseAssociation(
  client: GenesysPKCEClient,
  caseId: string,
  associationId: string,
  options?: getCasemanagementCaseAssociationOptions
): Promise<CaseAssociation>;

export interface getCasemanagementCaseAssociationsOptions {
  after?: string;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getCasemanagementCaseAssociations(
  client: GenesysPKCEClient,
  caseId: string,
  options?: getCasemanagementCaseAssociationsOptions
): Promise<CaseAssociationListing>;

export interface getCasemanagementCaseCommentOptions {
  signal?: AbortSignal;
}
export declare function getCasemanagementCaseComment(
  client: GenesysPKCEClient,
  caseId: string,
  commentId: string,
  options?: getCasemanagementCaseCommentOptions
): Promise<Comment>;

export interface getCasemanagementCaseCommentsOptions {
  after?: string;
  pageSize?: number;
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getCasemanagementCaseComments(
  client: GenesysPKCEClient,
  caseId: string,
  options?: getCasemanagementCaseCommentsOptions
): Promise<CommentListing>;

export interface getCasemanagementCaseStageOptions {
  signal?: AbortSignal;
}
export declare function getCasemanagementCaseStage(
  client: GenesysPKCEClient,
  caseId: string,
  stageId: string,
  options?: getCasemanagementCaseStageOptions
): Promise<Stage>;

export interface getCasemanagementCaseStageStepOptions {
  signal?: AbortSignal;
}
export declare function getCasemanagementCaseStageStep(
  client: GenesysPKCEClient,
  caseId: string,
  stageId: string,
  stepId: string,
  options?: getCasemanagementCaseStageStepOptions
): Promise<Step>;

export interface getCasemanagementCaseStageStepsOptions {
  after?: string;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getCasemanagementCaseStageSteps(
  client: GenesysPKCEClient,
  caseId: string,
  stageId: string,
  options?: getCasemanagementCaseStageStepsOptions
): Promise<StepListing>;

export interface getCasemanagementCaseStagesOptions {
  after?: string;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getCasemanagementCaseStages(
  client: GenesysPKCEClient,
  caseId: string,
  options?: getCasemanagementCaseStagesOptions
): Promise<StageListing>;

export interface getCasemanagementCaseTerminateJobOptions {
  signal?: AbortSignal;
}
export declare function getCasemanagementCaseTerminateJob(
  client: GenesysPKCEClient,
  caseId: string,
  jobId: string,
  options?: getCasemanagementCaseTerminateJobOptions
): Promise<TerminateJob>;

export interface getCasemanagementCaseplanOptions {
  signal?: AbortSignal;
}
export declare function getCasemanagementCaseplan(
  client: GenesysPKCEClient,
  caseplanId: string,
  options?: getCasemanagementCaseplanOptions
): Promise<Caseplan>;

export interface getCasemanagementCaseplanVersionOptions {
  signal?: AbortSignal;
}
export declare function getCasemanagementCaseplanVersion(
  client: GenesysPKCEClient,
  caseplanId: string,
  versionId: string,
  options?: getCasemanagementCaseplanVersionOptions
): Promise<Caseplan>;

export interface getCasemanagementCaseplanVersionDataschemasOptions {
  signal?: AbortSignal;
}
export declare function getCasemanagementCaseplanVersionDataschemas(
  client: GenesysPKCEClient,
  caseplanId: string,
  versionId: string,
  options?: getCasemanagementCaseplanVersionDataschemasOptions
): Promise<CaseplanDataSchemaListing>;

export interface getCasemanagementCaseplanVersionIntakesettingsOptions {
  signal?: AbortSignal;
}
export declare function getCasemanagementCaseplanVersionIntakesettings(
  client: GenesysPKCEClient,
  caseplanId: string,
  versionId: string,
  options?: getCasemanagementCaseplanVersionIntakesettingsOptions
): Promise<IntakeSettingsListing>;

export interface getCasemanagementCaseplanVersionStageplanOptions {
  expands?: string[];
  signal?: AbortSignal;
}
export declare function getCasemanagementCaseplanVersionStageplan(
  client: GenesysPKCEClient,
  caseplanId: string,
  versionId: string,
  stageplanId: string,
  options?: getCasemanagementCaseplanVersionStageplanOptions
): Promise<Stageplan>;

export interface getCasemanagementCaseplanVersionStageplanStepplanOptions {
  expands?: string[];
  signal?: AbortSignal;
}
export declare function getCasemanagementCaseplanVersionStageplanStepplan(
  client: GenesysPKCEClient,
  caseplanId: string,
  versionId: string,
  stageplanId: string,
  stepplanId: string,
  options?: getCasemanagementCaseplanVersionStageplanStepplanOptions
): Promise<Stepplan>;

export interface getCasemanagementCaseplanVersionStageplanStepplansOptions {
  after?: string;
  pageSize?: number;
  expands?: string[];
  signal?: AbortSignal;
}
export declare function getCasemanagementCaseplanVersionStageplanStepplans(
  client: GenesysPKCEClient,
  caseplanId: string,
  versionId: string,
  stageplanId: string,
  options?: getCasemanagementCaseplanVersionStageplanStepplansOptions
): Promise<StepplanListing>;

export interface getCasemanagementCaseplanVersionStageplansOptions {
  after?: string;
  pageSize?: number;
  expands?: string[];
  signal?: AbortSignal;
}
export declare function getCasemanagementCaseplanVersionStageplans(
  client: GenesysPKCEClient,
  caseplanId: string,
  versionId: string,
  options?: getCasemanagementCaseplanVersionStageplansOptions
): Promise<StageplanListing>;

export interface getCasemanagementCaseplansOptions {
  after?: string;
  pageSize?: number;
  customerIntentId?: string;
  divisionIds?: string;
  signal?: AbortSignal;
}
export declare function getCasemanagementCaseplans(
  client: GenesysPKCEClient,
  options?: getCasemanagementCaseplansOptions
): Promise<CaseplanListing>;

export interface getCasemanagementCasesExternalcontactOptions {
  after?: string;
  pageSize?: number;
  divisionIds?: string;
  expands?: string[];
  signal?: AbortSignal;
}
export declare function getCasemanagementCasesExternalcontact(
  client: GenesysPKCEClient,
  externalContactId: string,
  options?: getCasemanagementCasesExternalcontactOptions
): Promise<CaseListing>;

export interface getCasemanagementCasesQueryJobOptions {
  signal?: AbortSignal;
}
export declare function getCasemanagementCasesQueryJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getCasemanagementCasesQueryJobOptions
): Promise<CaseQueryJobResponse>;

export interface getCasemanagementCasesQueryJobResultsOptions {
  signal?: AbortSignal;
}
export declare function getCasemanagementCasesQueryJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getCasemanagementCasesQueryJobResultsOptions
): Promise<CaseQueryJobResultsResponse>;

export interface getCasemanagementCasesReferenceOptions {
  expands?: string[];
  signal?: AbortSignal;
}
export declare function getCasemanagementCasesReference(
  client: GenesysPKCEClient,
  referenceId: string,
  options?: getCasemanagementCasesReferenceOptions
): Promise<Case>;

export interface patchCasemanagementCaseDatedueOptions {
  signal?: AbortSignal;
}
export declare function patchCasemanagementCaseDatedue(
  client: GenesysPKCEClient,
  caseId: string,
  body: CaseDateDueUpdate,
  options?: patchCasemanagementCaseDatedueOptions
): Promise<Case>;

export interface patchCasemanagementCaseOwnerOptions {
  signal?: AbortSignal;
}
export declare function patchCasemanagementCaseOwner(
  client: GenesysPKCEClient,
  caseId: string,
  body: CaseOwnerUpdate,
  options?: patchCasemanagementCaseOwnerOptions
): Promise<Case>;

export interface patchCasemanagementCasePriorityOptions {
  signal?: AbortSignal;
}
export declare function patchCasemanagementCasePriority(
  client: GenesysPKCEClient,
  caseId: string,
  body: CasePriorityUpdate,
  options?: patchCasemanagementCasePriorityOptions
): Promise<Case>;

export interface patchCasemanagementCaseSummaryOptions {
  signal?: AbortSignal;
}
export declare function patchCasemanagementCaseSummary(
  client: GenesysPKCEClient,
  caseId: string,
  body: CaseSummaryUpdate,
  options?: patchCasemanagementCaseSummaryOptions
): Promise<Case>;

export interface patchCasemanagementCaseplanOptions {
  signal?: AbortSignal;
}
export declare function patchCasemanagementCaseplan(
  client: GenesysPKCEClient,
  caseplanId: string,
  body: CaseplanUpdate,
  options?: patchCasemanagementCaseplanOptions
): Promise<Caseplan>;

export interface patchCasemanagementCaseplanStageplanOptions {
  signal?: AbortSignal;
}
export declare function patchCasemanagementCaseplanStageplan(
  client: GenesysPKCEClient,
  caseplanId: string,
  stageplanId: string,
  body: StageplanUpdate,
  options?: patchCasemanagementCaseplanStageplanOptions
): Promise<Stageplan>;

export interface patchCasemanagementCaseplanStageplanStepplanOptions {
  signal?: AbortSignal;
}
export declare function patchCasemanagementCaseplanStageplanStepplan(
  client: GenesysPKCEClient,
  caseplanId: string,
  stageplanId: string,
  stepplanId: string,
  body: StepplanUpdate,
  options?: patchCasemanagementCaseplanStageplanStepplanOptions
): Promise<Stepplan>;

export interface postCasemanagementCaseAssociationsOptions {
  signal?: AbortSignal;
}
export declare function postCasemanagementCaseAssociations(
  client: GenesysPKCEClient,
  caseId: string,
  body: CaseAssociationCreate,
  options?: postCasemanagementCaseAssociationsOptions
): Promise<CaseAssociation>;

export interface postCasemanagementCaseCommentsOptions {
  signal?: AbortSignal;
}
export declare function postCasemanagementCaseComments(
  client: GenesysPKCEClient,
  caseId: string,
  body: CommentCreate,
  options?: postCasemanagementCaseCommentsOptions
): Promise<Comment>;

export interface postCasemanagementCaseTerminateJobsOptions {
  signal?: AbortSignal;
}
export declare function postCasemanagementCaseTerminateJobs(
  client: GenesysPKCEClient,
  caseId: string,
  options?: postCasemanagementCaseTerminateJobsOptions
): Promise<TerminateJob>;

export interface postCasemanagementCaseplanDataschemasOptions {
  signal?: AbortSignal;
}
export declare function postCasemanagementCaseplanDataschemas(
  client: GenesysPKCEClient,
  caseplanId: string,
  body: CaseplanDataSchemaRequest,
  options?: postCasemanagementCaseplanDataschemasOptions
): Promise<CaseplanDataSchema>;

export interface postCasemanagementCaseplanPublishOptions {
  signal?: AbortSignal;
}
export declare function postCasemanagementCaseplanPublish(
  client: GenesysPKCEClient,
  caseplanId: string,
  options?: postCasemanagementCaseplanPublishOptions
): Promise<Caseplan>;

export interface postCasemanagementCaseplanStageplanRepositionOptions {
  signal?: AbortSignal;
}
export declare function postCasemanagementCaseplanStageplanReposition(
  client: GenesysPKCEClient,
  caseplanId: string,
  stageplanId: string,
  body: StageplanReposition,
  options?: postCasemanagementCaseplanStageplanRepositionOptions
): Promise<Empty>;

export interface postCasemanagementCaseplanStageplansOptions {
  signal?: AbortSignal;
}
export declare function postCasemanagementCaseplanStageplans(
  client: GenesysPKCEClient,
  caseplanId: string,
  body: StageplanCreate,
  options?: postCasemanagementCaseplanStageplansOptions
): Promise<Stageplan>;

export interface postCasemanagementCaseplanVersionsOptions {
  signal?: AbortSignal;
}
export declare function postCasemanagementCaseplanVersions(
  client: GenesysPKCEClient,
  caseplanId: string,
  options?: postCasemanagementCaseplanVersionsOptions
): Promise<Caseplan>;

export interface postCasemanagementCaseplansOptions {
  signal?: AbortSignal;
}
export declare function postCasemanagementCaseplans(
  client: GenesysPKCEClient,
  body: CaseplanCreate,
  options?: postCasemanagementCaseplansOptions
): Promise<CaseplanCreateResponse>;

export interface postCasemanagementCaseplansQueryOptions {
  signal?: AbortSignal;
}
export declare function postCasemanagementCaseplansQuery(
  client: GenesysPKCEClient,
  body: CaseplanQueryRequest,
  options?: postCasemanagementCaseplansQueryOptions
): Promise<CaseplanQueryEntityListing>;

export interface postCasemanagementCasesOptions {
  signal?: AbortSignal;
}
export declare function postCasemanagementCases(
  client: GenesysPKCEClient,
  body: CaseCreate,
  options?: postCasemanagementCasesOptions
): Promise<Case>;

export interface postCasemanagementCasesAssociationsQueryOptions {
  signal?: AbortSignal;
}
export declare function postCasemanagementCasesAssociationsQuery(
  client: GenesysPKCEClient,
  body: CaseAssociationQuery,
  options?: postCasemanagementCasesAssociationsQueryOptions
): Promise<CaseAssociationQueryEntityListing>;

export interface postCasemanagementCasesQueryJobsOptions {
  signal?: AbortSignal;
}
export declare function postCasemanagementCasesQueryJobs(
  client: GenesysPKCEClient,
  body: CaseQueryJobCreate,
  options?: postCasemanagementCasesQueryJobsOptions
): Promise<CaseQueryJobResponse>;

export interface putCasemanagementCaseplanDataschemaOptions {
  signal?: AbortSignal;
}
export declare function putCasemanagementCaseplanDataschema(
  client: GenesysPKCEClient,
  caseplanId: string,
  schemaKeyName: string,
  body: CaseplanDataSchemaRequest,
  options?: putCasemanagementCaseplanDataschemaOptions
): Promise<CaseplanDataSchema>;

export interface putCasemanagementCaseplanIntakesettingsOptions {
  signal?: AbortSignal;
}
export declare function putCasemanagementCaseplanIntakesettings(
  client: GenesysPKCEClient,
  caseplanId: string,
  body: IntakeSettingsUpdate,
  options?: putCasemanagementCaseplanIntakesettingsOptions
): Promise<IntakeSettingsListing>;

