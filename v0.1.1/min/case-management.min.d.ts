import type { GenesysPKCEClient } from './client.min.js';

export interface Case {
  /**
   * The Caseplan the Case was created from.
   */
  caseplan?: CaseplanReference;
  /**
   * The creation status of the Case.
   * Allowed values: Pending, InProgress, Completed, Failed
   */
  creationStatus?: "Pending" | "InProgress" | "Completed" | "Failed";
  /**
   * The customer intent for the Case.
   */
  customerIntent?: CustomerIntentReference;
  /**
   * The completion time of the Case. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateClosed?: string;
  /**
   * The date the Case was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * The due date of the Case. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateDue?: string;
  /**
   * The date the Case was last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The start time of the Case. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateStarted?: string;
  /**
   * The description of the Case.
   */
  description?: string;
  /**
   * The division to which this entity belongs.
   */
  division?: StarrableDivision;
  /**
   * The External Contact associated with the Case.
   */
  externalContact?: CaseExternalContactReference;
  /**
   * The identifier of the Case in an external system.
   */
  externalId?: string;
  /**
   * The reason the Case failed, if applicable.
   */
  failureReason?: FailureReason;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The ID of the User who modified the Case.
   */
  modifiedBy?: CaseUserReference;
  /**
   * The owner of the Case.
   */
  owner?: CaseUserReference;
  /**
   * The priority of the Case.
   * Allowed values: Unknown, Urgent, High, Medium, Low
   */
  priority?: "Unknown" | "Urgent" | "High" | "Medium" | "Low";
  /**
   * The reference identifier of the Case.
   */
  reference?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the Case.
   * Allowed values: Unknown, Open, InProgress, Terminating, Terminated, Closed, Failed
   */
  status?: "Unknown" | "Open" | "InProgress" | "Terminating" | "Terminated" | "Closed" | "Failed";
  /**
   * Overview information for the Case.
   */
  summary?: string;
  /**
   * The time-to-live in seconds for the lifetime of the Case.
   */
  ttlSeconds?: number;
  /**
   * The version of the Case.
   */
  version?: number;
}

/**
 * Represents an association between a Case and an interaction.
 */
export interface CaseAssociation {
  /**
   * The association type.
   * Allowed values: Activity, Enquiry, Initiation
   */
  associationType?: "Activity" | "Enquiry" | "Initiation";
  /**
   * The Case for this association.
   */
  case?: CaseReference;
  /**
   * The associated Conversation.
   */
  conversation?: ConversationReference;
  /**
   * The date of the interaction association. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateAssociated?: string;
  /**
   * The ID of the association.
   */
  id?: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The Stage related to this association.
   */
  stage?: StageReference;
  /**
   * The Step related to this association.
   */
  step?: StepReference;
  /**
   * The associated Workitem.
   */
  workitem?: WorkitemReference;
}

export interface CaseAssociationCreate {
  /**
   * The ID of the Conversation to associate with the Case.
   */
  conversationId?: string;
  /**
   * The ID of the Workitem to associate with the Case.
   */
  workitemId?: string;
}

export interface CaseAssociationListing {
  entities?: CaseAssociation[];
  nextUri?: string;
}

export interface CaseAssociationQuery {
  /**
   * Cursor pointing to the end of the previously returned page of associations.
   */
  after?: string;
  /**
   * The Conversation ID to query by.
   */
  conversationId?: string;
  /**
   * The number of entities to return in the response.
   */
  pageSize?: number;
  /**
   * The Workitem ID to query by.
   */
  workitemId?: string;
}

export interface CaseAssociationQueryEntityListing {
  after?: string;
  entities?: CaseAssociation[];
}

export interface CaseCreate {
  /**
   * The ID of the Caseplan used to create the Case.
   */
  caseplanId: string;
  /**
   * The ID of the Conversation associated with the Case.
   */
  conversationId?: string;
  /**
   * The description of the Case. Maximum length of 512 characters.
   */
  description?: string;
  /**
   * The ID of the External Contact associated with the Case.
   */
  externalContactId: string;
  /**
   * The identifier of the Case in an external system. Minimum length is 1 character. Maximum length of 64 characters.
   */
  externalId?: string;
  /**
   * The intake data for the Case. Maximum of 10 intake objects allowed.
   */
  intake?: Intake[];
  /**
   * The ID of the owner of the Case.
   */
  ownerId?: string;
  /**
   * Overview information for the Case. Valid length between 3 and 512 characters.
   */
  summary?: string;
  /**
   * Epoch timestamp in seconds for the Case time-to-live. Cannot be more than 365 days after the current time.
   */
  ttlSeconds?: number;
  /**
   * The ID of the Workitem associated with the Case.
   */
  workitemId?: string;
}

export interface CaseDateDueUpdate {
  /**
   * The due date of the Case. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateDue: string;
}

export interface CaseExternalContactReference {
  /**
   * The first name of the contact.
   */
  firstName?: string;
  /**
   * The globally unique identifier for the External Contact.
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

export interface CaseListing {
  entities?: Case[];
  nextUri?: string;
}

export interface CaseOwnerUpdate {
  /**
   * The ownerId of the Case.
   */
  ownerId: string;
}

export interface CasePriorityUpdate {
  /**
   * The priority of the Case.
   * Allowed values: Unknown, Urgent, High, Medium, Low
   */
  priority: "Unknown" | "Urgent" | "High" | "Medium" | "Low";
}

export interface CaseQueryJobCreate {
  /**
   * List of entity attributes to be retrieved in the result.
   */
  attributes?: string[];
  /**
   * Attributes to expand on each case in the job results. Expands are stored on the job and enriched by PubAPI when results are fetched.
   */
  expands?: string[];
  /**
   * List of filter groups to be used in the search. The filters within a group are combined using the group operator; groups are combined with each other and with the top-level filters using AND.
   */
  filterGroups?: CaseQueryJobFilterGroup[];
  /**
   * List of filter objects to be used in the search. Use an empty list to run the query with no filters.
   */
  filters: CaseQueryJobFilter[];
  /**
   * The requested page number.
   * Minimum: 1
   */
  pageNumber?: number;
  /**
   * The total page size requested (default 25).
   * Minimum: 1
   * Maximum: 100
   */
  pageSize?: number;
  /**
   * Sort order for results.
   */
  sort?: CaseQueryJobSort;
}

export interface CaseQueryJobError {
  /**
   * System-defined error code for the error.
   */
  code?: string;
  /**
   * Error message for the failed job.
   */
  message?: string;
}

export interface CaseQueryJobFilter {
  /**
   * Whether the filter matches letter case exactly. Only valid for 'reference' and 'externalId' filters. Defaults to true.
   */
  caseSensitive?: boolean;
  /**
   * Attribute name. Valid filter names are: 'caseplanId', 'ownerId', 'status', 'priority', 'dateDue', 'externalContactId', 'customerIntentId', 'dateCreated', 'divisionId', 'reference', 'externalId'.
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

export interface CaseQueryJobFilterGroup {
  /**
   * List of filter objects combined using the group operator.
   */
  filters: CaseQueryJobFilter[];
  /**
   * Boolean operator used to combine the filters within this group.
   * Allowed values: AND, OR
   */
  operator: "AND" | "OR";
}

export interface CaseQueryJobResponse {
  /**
   * The date the job finished. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateFinished?: string;
  /**
   * The date the job was started. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateStarted?: string;
  /**
   * The error associated with the query job when the state is Failed.
   */
  error?: CaseQueryJobError;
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
   * The state of the query job.
   * Allowed values: Queued, Running, Succeeded, Failed
   */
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
  /**
   * Whether to sort in ascending order. The default is false.
   */
  ascending?: boolean;
  /**
   * The attribute to sort by. The default is dateDue.
   * Allowed values: dateCreated, dateModified, dateDue, dateDuePlanned, dateDuePlannedDeviationSeconds, priority
   */
  name?: "dateCreated" | "dateModified" | "dateDue" | "dateDuePlanned" | "dateDuePlannedDeviationSeconds" | "priority";
}

export interface CaseReference {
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

export interface CaseSummaryUpdate {
  /**
   * Overview information for the Case. Valid length between 3 and 512 characters.
   */
  summary: string;
}

export interface CaseUserReference {
  /**
   * The globally unique identifier for the object.
   */
  id?: string;
  /**
   * Profile images for the user
   * @readonly
   */
  images?: Image[];
  name?: string;
  /**
   * Active presence
   * @readonly
   */
  presence?: UserPresence;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface Caseplan {
  /**
   * The customer intent for Cases created from this Caseplan.
   */
  customerIntent: CustomerIntentReference;
  /**
   * The Caseplan creation date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated: string;
  /**
   * The Caseplan modification date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified: string;
  /**
   * The Caseplan publication date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  datePublished?: string;
  /**
   * The default Case owner for Cases created from the Caseplan.
   */
  defaultCaseOwner?: UserReference;
  /**
   * The default due duration in seconds for Cases created from the Caseplan.
   */
  defaultDueDurationInSeconds: number;
  /**
   * The default TTL in seconds for Cases created from the Caseplan.
   */
  defaultTtlSeconds: number;
  /**
   * The description of the Caseplan.
   */
  description?: string;
  /**
   * The division to which this Caseplan belongs.
   */
  division: StarrableDivision;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The latest version of the Caseplan.
   */
  latest: number;
  /**
   * The ID of the User who modified the Caseplan.
   */
  modifiedBy: UserReference;
  /**
   * The name of the Caseplan.
   */
  name: string;
  /**
   * The published version of the Caseplan.
   */
  published?: number;
  /**
   * The prefix used when creating the reference for Cases from the Caseplan.
   */
  referencePrefix: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The version state of the Caseplan.
   * Allowed values: Copying, Draft, Published
   */
  versionState?: "Copying" | "Draft" | "Published";
}

export interface CaseplanCreate {
  /**
   * The ID of the customer intent associated with this Caseplan.
   */
  customerIntentId: string;
  /**
   * The schemas that define all data for Cases from this Caseplan. The schema must be defined in the TaskManagement namespace. Omit or leave null to create a draft Caseplan without a schema; assign a schema before publish.
   */
  dataSchemas?: CaseplanDataSchema[];
  /**
   * The ID of the default owner of a Case created from the Caseplan.
   */
  defaultCaseOwnerId?: string;
  /**
   * The default due duration in seconds for Cases created from the Caseplan. Valid range is between 1 and 31536000 seconds.
   * Maximum: 3.1536e+07
   */
  defaultDueDurationInSeconds?: number;
  /**
   * The default TTL in seconds for Cases created from the Caseplan. Valid range is between 86400 and 31536000 seconds.
   * Minimum: 86400
   * Maximum: 3.1536e+07
   */
  defaultTtlSeconds?: number;
  /**
   * The description of the Caseplan. Maximum length of 512 characters.
   */
  description?: string;
  /**
   * The ID of the division the Caseplan belongs to. Use '*' for divisionless Caseplans.
   */
  divisionId: string;
  /**
   * The intake format when collecting data for a Case from this Caseplan. There can be a maximum of 10 IntakeSettings defined for a Caseplan.
   */
  intakeSettings?: IntakeSetting[];
  /**
   * The name of the Caseplan. Valid length between 3 and 256 characters.
   */
  name: string;
  /**
   * The prefix of the Caseplan reference. Valid length between 2 and 8 alphanumeric characters.
   */
  referencePrefix: string;
}

export interface CaseplanCreateResponse {
  /**
   * The customer intent for Cases created from this Caseplan.
   */
  customerIntent: CustomerIntentReference;
  /**
   * The schemas that define all data for Cases from this Caseplan.
   */
  dataSchemas?: CaseplanDataSchema[];
  /**
   * The Caseplan creation date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated: string;
  /**
   * The Caseplan modification date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified: string;
  /**
   * The Caseplan publication date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  datePublished?: string;
  /**
   * The default Case owner for Cases created from the Caseplan.
   */
  defaultCaseOwner?: UserReference;
  /**
   * The default due duration in seconds for Cases created from the Caseplan.
   */
  defaultDueDurationInSeconds: number;
  /**
   * The default TTL in seconds for Cases created from the Caseplan.
   */
  defaultTtlSeconds: number;
  /**
   * The description of the Caseplan.
   */
  description?: string;
  /**
   * The division to which this Caseplan belongs.
   */
  division: StarrableDivision;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The intake format when collecting data for a Case from this Caseplan.
   */
  intakeSettings?: IntakeSetting[];
  /**
   * The latest version of the Caseplan.
   */
  latest: number;
  /**
   * The ID of the User who modified the Caseplan.
   */
  modifiedBy: UserReference;
  /**
   * The name of the Caseplan.
   */
  name: string;
  /**
   * The published version of the Caseplan.
   */
  published?: number;
  /**
   * The prefix used when creating the reference for Cases from the Caseplan.
   */
  referencePrefix: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The version state of the Caseplan.
   * Allowed values: Copying, Draft, Published
   */
  versionState?: "Copying" | "Draft" | "Published";
}

export interface CaseplanDataSchema {
  /**
   * The schema ID.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface CaseplanDataSchemaListing {
  entities?: CaseplanDataSchema[];
}

export interface CaseplanDataSchemaRequest {
  /**
   * The schema ID.
   */
  id: string;
}

export interface CaseplanFilter {
  /**
   * Attribute name. Valid values: id, name, divisionId, published. The published filter requires the EQ operator and exactly one value: 'true' (Caseplans that have a published version) or 'false' (Caseplans that have never been published).
   */
  name: string;
  /**
   * Filter operator.
   * Allowed values: EQ, IN, CONTAINS, BEGINS_WITH
   */
  operator: "EQ" | "IN" | "CONTAINS" | "BEGINS_WITH";
  /**
   * List of values to be used in the filter.
   */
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
  /**
   * Cursor for pagination. Use the "after" value from the previous response.
   */
  after?: string;
  /**
   * List of entity attributes to be retrieved in the result.
   */
  attributes?: string[];
  /**
   * Divisions to filter by. Accepts a list of UUIDs and/or '*'.
   */
  divisionIds?: string[];
  /**
   * List of filter objects to be used in the search. Valid filter names are: 'id', 'name', 'divisionId', 'published'. Multiple filters are combined with AND logic.
   */
  filters?: CaseplanFilter[];
  /**
   * Filter by Caseplan name (case-insensitive, partial match). Omitting name returns all Caseplans (subject to pagination).
   */
  name?: string;
  /**
   * Type of name search to perform. Default is BEGINS_WITH.
   * Allowed values: BEGINS_WITH, CONTAINS
   */
  nameSearchType?: "BEGINS_WITH" | "CONTAINS";
  /**
   * Number of results per page. Maximum is 200. Default is 25.
   * Minimum: 1
   * Maximum: 200
   */
  pageSize?: number;
}

export interface CaseplanReference {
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
   * The version of the Caseplan.
   */
  version?: number;
}

export interface CaseplanUpdate {
  /**
   * The ID of the customer intent associated with this Caseplan.
   */
  customerIntentId?: string;
  /**
   * The ID of the default owner of a Case created from the Caseplan. Must be a valid UUID.
   */
  defaultCaseOwnerId?: string;
  /**
   * The default due duration in seconds for Cases created from the Caseplan. Valid range is between 1 and 31536000 seconds.
   * Maximum: 3.1536e+07
   */
  defaultDueDurationInSeconds?: number;
  /**
   * The default TTL in seconds for Cases created from the Caseplan. Valid range is between 86400 and 31536000 seconds.
   * Minimum: 86400
   * Maximum: 3.1536e+07
   */
  defaultTtlSeconds?: number;
  /**
   * The description of the Caseplan. Maximum length of 512 characters.
   */
  description?: string;
  /**
   * The ID of the division the Caseplan belongs to. If divisionId is null or '*', the Caseplan will be divisionless.
   */
  divisionId?: string;
  /**
   * The name of the Caseplan. Valid length between 3 and 256 characters.
   */
  name?: string;
  /**
   * The reference of the Caseplan. Valid length between 2 and 8 alphanumeric characters.
   */
  referencePrefix?: string;
}

export interface Comment {
  /**
   * The comment body.
   */
  content?: string;
  /**
   * The date the comment was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * The date the comment was last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The User who last modified the comment.
   */
  modifiedBy?: UserReference;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The User who authored the comment.
   */
  user?: UserReference;
}

export interface CommentCreate {
  /**
   * Comment body, which cannot be empty and has a maximum length of 4,096 characters.
   */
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
  /**
   * The ID of the customer intent.
   */
  id?: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface Empty {
}

export interface FailureReason {
  /**
   * System-defined failure code.
   */
  code?: string;
  /**
   * Human-readable description of the failure
   */
  message?: string;
}

export interface Image {
  imageUri?: string;
  /**
   * Height and/or width of image. ex: 640x480 or x128
   */
  resolution?: string;
}

export interface Intake {
  /**
   * The intake data containing key-value pairs.
   */
  data?: Record<string, Record<string, unknown>>;
}

export interface IntakeSetting {
  /**
   * The display order for this property.
   */
  displayOrder: number;
  /**
   * The property name for this intake setting.
   */
  property: string;
  /**
   * Whether this property is required for intake.
   */
  required: boolean;
}

export interface IntakeSettingsListing {
  entities?: IntakeSetting[];
}

export interface IntakeSettingsUpdate {
  /**
   * The intake settings for the Caseplan.
   */
  intakeSettings?: IntakeSetting[];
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

export interface Stage {
  /**
   * The parent Case of the Stage.
   */
  case?: CaseReference;
  /**
   * The Stage completion date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCompleted?: string;
  /**
   * The Stage creation date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * The Stage modification date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The Stage start date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateStarted?: string;
  /**
   * The description of the Stage.
   */
  description?: string;
  /**
   * The reason the Stage failed, if applicable.
   */
  failureReason?: FailureReason;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The ID of the User who modified the Stage.
   */
  modifiedBy?: UserReference;
  /**
   * The name of the Stage.
   */
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The Status of the Stage.
   * Allowed values: Unknown, InProgress, Open, Completed, Terminated, Failed
   */
  status?: "Unknown" | "InProgress" | "Open" | "Completed" | "Terminated" | "Failed";
  /**
   * The version of the Stage.
   */
  version?: number;
}

export interface StageListing {
  entities?: Stage[];
  nextUri?: string;
}

export interface StageReference {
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

export interface Stageplan {
  /**
   * The Caseplan of the Stageplan.
   */
  caseplan?: CaseplanReference;
  /**
   * The Stageplan creation date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * The Stageplan modification date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The description of the Stageplan.
   */
  description?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The ID of the User who modified the Stageplan.
   */
  modifiedBy?: UserReference;
  /**
   * The name of the Stageplan.
   */
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface StageplanCreate {
  /**
   * The ID of the Stageplan to place the new Stageplan after. Omit or null to place at the front.
   */
  after?: string;
  /**
   * The description of the Stageplan. Maximum length of 512 characters.
   */
  description?: string;
  /**
   * The name of the Stageplan. Valid length between 3 and 256 characters.
   */
  name: string;
}

export interface StageplanListing {
  entities?: Stageplan[];
  nextUri?: string;
}

export interface StageplanReference {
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

export interface StageplanReposition {
  /**
   * The ID of the Stageplan to place this Stageplan after. Omit or null to move to the front.
   */
  after?: string;
}

export interface StageplanUpdate {
  /**
   * The description of the Stageplan. Maximum length of 512 characters.
   */
  description?: string;
  /**
   * The name of the Stageplan. Valid length between 3 and 256 characters.
   */
  name?: string;
}

export interface StarrableDivision {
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

export interface Step {
  /**
   * The parent Case of the Step.
   */
  case?: CaseReference;
  /**
   * The Step completion date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCompleted?: string;
  /**
   * The Step creation date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * The Step modification date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The Step start date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateStarted?: string;
  /**
   * The description of the Step.
   */
  description?: string;
  /**
   * The reason the Step failed, if applicable.
   */
  failureReason?: FailureReason;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The ID of the User who modified the Step.
   */
  modifiedBy?: UserReference;
  /**
   * The name of the Step.
   */
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The parent Stage of the Step.
   */
  stage?: StageReference;
  /**
   * The Status of the Step.
   * Allowed values: Unknown, InProgress, Open, Completed, Terminated, Failed
   */
  status?: "Unknown" | "InProgress" | "Open" | "Completed" | "Terminated" | "Failed";
  /**
   * The version of the Step.
   */
  version?: number;
  /**
   * The workitem activity linked to this step. Present only for workitem-type steps that have been activated.
   * @readonly
   */
  workitemActivity?: WorkitemActivityReference;
}

export interface StepListing {
  entities?: Step[];
  nextUri?: string;
}

export interface StepReference {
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

export interface Stepplan {
  /**
   * The activity type of the Stepplan.
   * Allowed values: Unknown, None, Workitem
   */
  activityType?: "Unknown" | "None" | "Workitem";
  /**
   * The Caseplan of the Stepplan.
   */
  caseplan?: CaseplanReference;
  /**
   * The Stepplan creation date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * The Stepplan modification date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The description of the Stepplan.
   */
  description?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The ID of the User who modified the Stepplan.
   */
  modifiedBy?: UserReference;
  /**
   * The name of the Stepplan.
   */
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The Stageplan of the Stepplan.
   */
  stageplan?: StageplanReference;
  /**
   * The Workitem settings of the Stepplan.
   */
  workitemSettings?: WorkitemSettingsResponse;
}

export interface StepplanListing {
  entities?: Stepplan[];
  nextUri?: string;
}

export interface StepplanUpdate {
  /**
   * The activity type of the Stepplan.
   * Allowed values: Unknown, None, Workitem
   */
  activityType?: "Unknown" | "None" | "Workitem";
  /**
   * The description of the Stepplan. Maximum length of 512 characters.
   */
  description?: string;
  /**
   * The name of the Stepplan. Valid length between 3 and 256 characters.
   */
  name?: string;
  /**
   * The Workitem settings of the Stepplan.
   */
  workitemSettings?: WorkitemSettings;
}

export interface StepplansWorktypeReference {
  /**
   * The Worktype ID.
   */
  id?: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface TerminateJob {
  /**
   * The ID of the User who created this Job.
   */
  createdBy?: UserReference;
  /**
   * The Job creation date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * The Job modification date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The type of the Job.
   * Allowed values: Unknown, Terminate
   */
  jobType?: "Unknown" | "Terminate";
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the Job.
   * Allowed values: Unknown, Queued, InProgress, Succeeded, Failed
   */
  status?: "Unknown" | "Queued" | "InProgress" | "Succeeded" | "Failed";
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

export interface WorkitemActivityReference {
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

export interface WorkitemSettings {
  /**
   * The UUID of the Worktype.
   */
  worktypeId?: string;
}

export interface WorkitemSettingsResponse {
  /**
   * The Worktype information for the Workitem settings.
   */
  worktype?: StepplansWorktypeReference;
}

/** Options for {@link deleteCasemanagementCase}. */
export interface deleteCasemanagementCaseOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteCasemanagementCase calls the DELETE /api/v2/casemanagement/cases/{caseId} endpoint. Delete a Case.
 */
export declare function deleteCasemanagementCase(
  client: GenesysPKCEClient,
  caseId: string,
  options?: deleteCasemanagementCaseOptions
): Promise<Empty>;

/** Options for {@link deleteCasemanagementCaseCommentsMeCommentId}. */
export interface deleteCasemanagementCaseCommentsMeCommentIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteCasemanagementCaseCommentsMeCommentId calls the DELETE /api/v2/casemanagement/cases/{caseId}/comments/me/{commentId} endpoint. Delete my Comment.
 */
export declare function deleteCasemanagementCaseCommentsMeCommentId(
  client: GenesysPKCEClient,
  caseId: string,
  commentId: string,
  options?: deleteCasemanagementCaseCommentsMeCommentIdOptions
): Promise<Empty>;

/** Options for {@link deleteCasemanagementCaseplan}. */
export interface deleteCasemanagementCaseplanOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteCasemanagementCaseplan calls the DELETE /api/v2/casemanagement/caseplans/{caseplanId} endpoint. Delete a Caseplan.
 */
export declare function deleteCasemanagementCaseplan(
  client: GenesysPKCEClient,
  caseplanId: string,
  options?: deleteCasemanagementCaseplanOptions
): Promise<Empty>;

/** Options for {@link deleteCasemanagementCaseplanDataschema}. */
export interface deleteCasemanagementCaseplanDataschemaOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteCasemanagementCaseplanDataschema calls the DELETE /api/v2/casemanagement/caseplans/{caseplanId}/dataschemas/{schemaKeyName} endpoint. Remove a data schema from a draft Caseplan.
 */
export declare function deleteCasemanagementCaseplanDataschema(
  client: GenesysPKCEClient,
  caseplanId: string,
  schemaKeyName: string,
  options?: deleteCasemanagementCaseplanDataschemaOptions
): Promise<Empty>;

/** Options for {@link deleteCasemanagementCaseplanStageplan}. */
export interface deleteCasemanagementCaseplanStageplanOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteCasemanagementCaseplanStageplan calls the DELETE /api/v2/casemanagement/caseplans/{caseplanId}/stageplans/{stageplanId} endpoint. Delete a Stageplan from a draft Caseplan.
 */
export declare function deleteCasemanagementCaseplanStageplan(
  client: GenesysPKCEClient,
  caseplanId: string,
  stageplanId: string,
  options?: deleteCasemanagementCaseplanStageplanOptions
): Promise<Empty>;

/** Options for {@link getCasemanagementCase}. */
export interface getCasemanagementCaseOptions {
  /**
   * Attributes to expand. Comma-separated if more than one.
   * Allowed values: caseplan, owner, modifiedBy, externalContact, customerIntent
   */
  expands?: ("caseplan" | "owner" | "modifiedBy" | "externalContact" | "customerIntent")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getCasemanagementCase calls the GET /api/v2/casemanagement/cases/{caseId} endpoint. Get a Case.
 */
export declare function getCasemanagementCase(
  client: GenesysPKCEClient,
  caseId: string,
  options?: getCasemanagementCaseOptions
): Promise<Case>;

/** Options for {@link getCasemanagementCaseAssociation}. */
export interface getCasemanagementCaseAssociationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getCasemanagementCaseAssociation calls the GET /api/v2/casemanagement/cases/{caseId}/associations/{associationId} endpoint. Get a Case Association.
 */
export declare function getCasemanagementCaseAssociation(
  client: GenesysPKCEClient,
  caseId: string,
  associationId: string,
  options?: getCasemanagementCaseAssociationOptions
): Promise<CaseAssociation>;

/** Options for {@link getCasemanagementCaseAssociations}. */
export interface getCasemanagementCaseAssociationsOptions {
  /**
   * Cursor that points to the end of the previously returned page.
   */
  after?: string;
  /**
   * Number of entities to return. Maximum is 200.
   */
  pageSize?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getCasemanagementCaseAssociations calls the GET /api/v2/casemanagement/cases/{caseId}/associations endpoint. Get a list of Case associations for the Case.
 */
export declare function getCasemanagementCaseAssociations(
  client: GenesysPKCEClient,
  caseId: string,
  options?: getCasemanagementCaseAssociationsOptions
): Promise<CaseAssociationListing>;

/** Options for {@link getCasemanagementCaseComment}. */
export interface getCasemanagementCaseCommentOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getCasemanagementCaseComment calls the GET /api/v2/casemanagement/cases/{caseId}/comments/{commentId} endpoint. Get a Comment.
 */
export declare function getCasemanagementCaseComment(
  client: GenesysPKCEClient,
  caseId: string,
  commentId: string,
  options?: getCasemanagementCaseCommentOptions
): Promise<Comment>;

/** Options for {@link getCasemanagementCaseComments}. */
export interface getCasemanagementCaseCommentsOptions {
  /**
   * Cursor pointing to the end of the previously returned page of comments.
   */
  after?: string;
  /**
   * Number of comments to return. Maximum is 100.
   */
  pageSize?: number;
  /**
   * Ascending or descending sort order.
   * Allowed values: asc, desc
   * Default: desc
   */
  sortOrder?: "asc" | "desc";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getCasemanagementCaseComments calls the GET /api/v2/casemanagement/cases/{caseId}/comments endpoint. Get comments for a Case.
 */
export declare function getCasemanagementCaseComments(
  client: GenesysPKCEClient,
  caseId: string,
  options?: getCasemanagementCaseCommentsOptions
): Promise<CommentListing>;

/** Options for {@link getCasemanagementCaseStage}. */
export interface getCasemanagementCaseStageOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getCasemanagementCaseStage calls the GET /api/v2/casemanagement/cases/{caseId}/stages/{stageId} endpoint. Get a Stage.
 */
export declare function getCasemanagementCaseStage(
  client: GenesysPKCEClient,
  caseId: string,
  stageId: string,
  options?: getCasemanagementCaseStageOptions
): Promise<Stage>;

/** Options for {@link getCasemanagementCaseStageStep}. */
export interface getCasemanagementCaseStageStepOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getCasemanagementCaseStageStep calls the GET /api/v2/casemanagement/cases/{caseId}/stages/{stageId}/steps/{stepId} endpoint. Get a Step.
 */
export declare function getCasemanagementCaseStageStep(
  client: GenesysPKCEClient,
  caseId: string,
  stageId: string,
  stepId: string,
  options?: getCasemanagementCaseStageStepOptions
): Promise<Step>;

/** Options for {@link getCasemanagementCaseStageSteps}. */
export interface getCasemanagementCaseStageStepsOptions {
  /**
   * Cursor that points to the end of the previously returned page.
   */
  after?: string;
  /**
   * Number of entities to return. Maximum is 200.
   */
  pageSize?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getCasemanagementCaseStageSteps calls the GET /api/v2/casemanagement/cases/{caseId}/stages/{stageId}/steps endpoint. Get a list of Steps.
 */
export declare function getCasemanagementCaseStageSteps(
  client: GenesysPKCEClient,
  caseId: string,
  stageId: string,
  options?: getCasemanagementCaseStageStepsOptions
): Promise<StepListing>;

/** Options for {@link getCasemanagementCaseStages}. */
export interface getCasemanagementCaseStagesOptions {
  /**
   * Cursor that points to the end of the previously returned page.
   */
  after?: string;
  /**
   * Number of entities to return. Maximum is 200.
   */
  pageSize?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getCasemanagementCaseStages calls the GET /api/v2/casemanagement/cases/{caseId}/stages endpoint. Get a list of Stages.
 */
export declare function getCasemanagementCaseStages(
  client: GenesysPKCEClient,
  caseId: string,
  options?: getCasemanagementCaseStagesOptions
): Promise<StageListing>;

/** Options for {@link getCasemanagementCaseTerminateJob}. */
export interface getCasemanagementCaseTerminateJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getCasemanagementCaseTerminateJob calls the GET /api/v2/casemanagement/cases/{caseId}/terminate/jobs/{jobId} endpoint. Get a Terminate Job for a Case.
 */
export declare function getCasemanagementCaseTerminateJob(
  client: GenesysPKCEClient,
  caseId: string,
  jobId: string,
  options?: getCasemanagementCaseTerminateJobOptions
): Promise<TerminateJob>;

/** Options for {@link getCasemanagementCaseplan}. */
export interface getCasemanagementCaseplanOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getCasemanagementCaseplan calls the GET /api/v2/casemanagement/caseplans/{caseplanId} endpoint. Get a Caseplan.
 */
export declare function getCasemanagementCaseplan(
  client: GenesysPKCEClient,
  caseplanId: string,
  options?: getCasemanagementCaseplanOptions
): Promise<Caseplan>;

/** Options for {@link getCasemanagementCaseplanVersion}. */
export interface getCasemanagementCaseplanVersionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getCasemanagementCaseplanVersion calls the GET /api/v2/casemanagement/caseplans/{caseplanId}/versions/{versionId} endpoint. Get a Caseplan version.
 */
export declare function getCasemanagementCaseplanVersion(
  client: GenesysPKCEClient,
  caseplanId: string,
  versionId: string,
  options?: getCasemanagementCaseplanVersionOptions
): Promise<Caseplan>;

/** Options for {@link getCasemanagementCaseplanVersionDataschemas}. */
export interface getCasemanagementCaseplanVersionDataschemasOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getCasemanagementCaseplanVersionDataschemas calls the GET /api/v2/casemanagement/caseplans/{caseplanId}/versions/{versionId}/dataschemas endpoint. Get the data schemas for a Caseplan version.
 */
export declare function getCasemanagementCaseplanVersionDataschemas(
  client: GenesysPKCEClient,
  caseplanId: string,
  versionId: string,
  options?: getCasemanagementCaseplanVersionDataschemasOptions
): Promise<CaseplanDataSchemaListing>;

/** Options for {@link getCasemanagementCaseplanVersionIntakesettings}. */
export interface getCasemanagementCaseplanVersionIntakesettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getCasemanagementCaseplanVersionIntakesettings calls the GET /api/v2/casemanagement/caseplans/{caseplanId}/versions/{versionId}/intakesettings endpoint. Get the intake settings for a Caseplan version.
 */
export declare function getCasemanagementCaseplanVersionIntakesettings(
  client: GenesysPKCEClient,
  caseplanId: string,
  versionId: string,
  options?: getCasemanagementCaseplanVersionIntakesettingsOptions
): Promise<IntakeSettingsListing>;

/** Options for {@link getCasemanagementCaseplanVersionStageplan}. */
export interface getCasemanagementCaseplanVersionStageplanOptions {
  /**
   * Fields to expand.
   * Allowed values: caseplan
   */
  expands?: ("caseplan")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getCasemanagementCaseplanVersionStageplan calls the GET /api/v2/casemanagement/caseplans/{caseplanId}/versions/{versionId}/stageplans/{stageplanId} endpoint. Get a Stageplan.
 */
export declare function getCasemanagementCaseplanVersionStageplan(
  client: GenesysPKCEClient,
  caseplanId: string,
  versionId: string,
  stageplanId: string,
  options?: getCasemanagementCaseplanVersionStageplanOptions
): Promise<Stageplan>;

/** Options for {@link getCasemanagementCaseplanVersionStageplanStepplan}. */
export interface getCasemanagementCaseplanVersionStageplanStepplanOptions {
  /**
   * Fields to expand.
   * Allowed values: stageplan, caseplan, worktype
   */
  expands?: ("stageplan" | "caseplan" | "worktype")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getCasemanagementCaseplanVersionStageplanStepplan calls the GET /api/v2/casemanagement/caseplans/{caseplanId}/versions/{versionId}/stageplans/{stageplanId}/stepplans/{stepplanId} endpoint. Get a Stepplan.
 */
export declare function getCasemanagementCaseplanVersionStageplanStepplan(
  client: GenesysPKCEClient,
  caseplanId: string,
  versionId: string,
  stageplanId: string,
  stepplanId: string,
  options?: getCasemanagementCaseplanVersionStageplanStepplanOptions
): Promise<Stepplan>;

/** Options for {@link getCasemanagementCaseplanVersionStageplanStepplans}. */
export interface getCasemanagementCaseplanVersionStageplanStepplansOptions {
  /**
   * Cursor that points to the end of the previously returned page.
   */
  after?: string;
  /**
   * Number of entities to return. Maximum is 200.
   */
  pageSize?: number;
  /**
   * Fields to expand.
   * Allowed values: caseplan, stageplan, worktype
   */
  expands?: ("caseplan" | "stageplan" | "worktype")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getCasemanagementCaseplanVersionStageplanStepplans calls the GET /api/v2/casemanagement/caseplans/{caseplanId}/versions/{versionId}/stageplans/{stageplanId}/stepplans endpoint. Get a list of Stepplans.
 */
export declare function getCasemanagementCaseplanVersionStageplanStepplans(
  client: GenesysPKCEClient,
  caseplanId: string,
  versionId: string,
  stageplanId: string,
  options?: getCasemanagementCaseplanVersionStageplanStepplansOptions
): Promise<StepplanListing>;

/** Options for {@link getCasemanagementCaseplanVersionStageplans}. */
export interface getCasemanagementCaseplanVersionStageplansOptions {
  /**
   * Cursor that points to the end of the previously returned page.
   */
  after?: string;
  /**
   * Number of entities to return. Maximum is 200.
   */
  pageSize?: number;
  /**
   * Fields to expand.
   * Allowed values: caseplan
   */
  expands?: ("caseplan")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getCasemanagementCaseplanVersionStageplans calls the GET /api/v2/casemanagement/caseplans/{caseplanId}/versions/{versionId}/stageplans endpoint. Get a list of Stageplans.
 */
export declare function getCasemanagementCaseplanVersionStageplans(
  client: GenesysPKCEClient,
  caseplanId: string,
  versionId: string,
  options?: getCasemanagementCaseplanVersionStageplansOptions
): Promise<StageplanListing>;

/** Options for {@link getCasemanagementCaseplans}. */
export interface getCasemanagementCaseplansOptions {
  /**
   * Cursor that points to the end of the previously returned set of Caseplans.
   */
  after?: string;
  /**
   * Number of Caseplans to return. Maximum is 200.
   */
  pageSize?: number;
  /**
   * Filter by customer intent.
   */
  customerIntentId?: string;
  /**
   * Filter by divisions.
   */
  divisionIds?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getCasemanagementCaseplans calls the GET /api/v2/casemanagement/caseplans endpoint. Get a list of Caseplans.
 */
export declare function getCasemanagementCaseplans(
  client: GenesysPKCEClient,
  options?: getCasemanagementCaseplansOptions
): Promise<CaseplanListing>;

/** Options for {@link getCasemanagementCasesExternalcontact}. */
export interface getCasemanagementCasesExternalcontactOptions {
  /**
   * Cursor pointing to the end of the previously returned page of Cases.
   */
  after?: string;
  /**
   * Number of Cases to return (maximum 200).
   */
  pageSize?: number;
  /**
   * Filter by divisions.
   */
  divisionIds?: string;
  /**
   * Fields to expand.
   * Allowed values: caseplan
   */
  expands?: ("caseplan")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getCasemanagementCasesExternalcontact calls the GET /api/v2/casemanagement/cases/externalcontacts/{externalContactId} endpoint. Get a list of Cases for an External Contact.
 */
export declare function getCasemanagementCasesExternalcontact(
  client: GenesysPKCEClient,
  externalContactId: string,
  options?: getCasemanagementCasesExternalcontactOptions
): Promise<CaseListing>;

/** Options for {@link getCasemanagementCasesQueryJob}. */
export interface getCasemanagementCasesQueryJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getCasemanagementCasesQueryJob calls the GET /api/v2/casemanagement/cases/query/jobs/{jobId} endpoint. Get a case query job by id
 */
export declare function getCasemanagementCasesQueryJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getCasemanagementCasesQueryJobOptions
): Promise<CaseQueryJobResponse>;

/** Options for {@link getCasemanagementCasesQueryJobResults}. */
export interface getCasemanagementCasesQueryJobResultsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getCasemanagementCasesQueryJobResults calls the GET /api/v2/casemanagement/cases/query/jobs/{jobId}/results endpoint. Get results for a case query job
 */
export declare function getCasemanagementCasesQueryJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getCasemanagementCasesQueryJobResultsOptions
): Promise<CaseQueryJobResultsResponse>;

/** Options for {@link getCasemanagementCasesReference}. */
export interface getCasemanagementCasesReferenceOptions {
  /**
   * Attributes to expand. Comma-separated if more than one.
   * Allowed values: caseplan, owner, modifiedBy, externalContact, customerIntent
   */
  expands?: ("caseplan" | "owner" | "modifiedBy" | "externalContact" | "customerIntent")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getCasemanagementCasesReference calls the GET /api/v2/casemanagement/cases/references/{referenceId} endpoint. Get a Case by reference.
 */
export declare function getCasemanagementCasesReference(
  client: GenesysPKCEClient,
  referenceId: string,
  options?: getCasemanagementCasesReferenceOptions
): Promise<Case>;

/** Options for {@link patchCasemanagementCaseDatedue}. */
export interface patchCasemanagementCaseDatedueOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchCasemanagementCaseDatedue calls the PATCH /api/v2/casemanagement/cases/{caseId}/datedue endpoint. Update the due date of a Case.
 */
export declare function patchCasemanagementCaseDatedue(
  client: GenesysPKCEClient,
  caseId: string,
  body: CaseDateDueUpdate,
  options?: patchCasemanagementCaseDatedueOptions
): Promise<Case>;

/** Options for {@link patchCasemanagementCaseOwner}. */
export interface patchCasemanagementCaseOwnerOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchCasemanagementCaseOwner calls the PATCH /api/v2/casemanagement/cases/{caseId}/owner endpoint. Update the ownerId of a Case
 */
export declare function patchCasemanagementCaseOwner(
  client: GenesysPKCEClient,
  caseId: string,
  body: CaseOwnerUpdate,
  options?: patchCasemanagementCaseOwnerOptions
): Promise<Case>;

/** Options for {@link patchCasemanagementCasePriority}. */
export interface patchCasemanagementCasePriorityOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchCasemanagementCasePriority calls the PATCH /api/v2/casemanagement/cases/{caseId}/priority endpoint. Update priority of a Case.
 */
export declare function patchCasemanagementCasePriority(
  client: GenesysPKCEClient,
  caseId: string,
  body: CasePriorityUpdate,
  options?: patchCasemanagementCasePriorityOptions
): Promise<Case>;

/** Options for {@link patchCasemanagementCaseSummary}. */
export interface patchCasemanagementCaseSummaryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchCasemanagementCaseSummary calls the PATCH /api/v2/casemanagement/cases/{caseId}/summary endpoint. Update summary of a Case.
 */
export declare function patchCasemanagementCaseSummary(
  client: GenesysPKCEClient,
  caseId: string,
  body: CaseSummaryUpdate,
  options?: patchCasemanagementCaseSummaryOptions
): Promise<Case>;

/** Options for {@link patchCasemanagementCaseplan}. */
export interface patchCasemanagementCaseplanOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchCasemanagementCaseplan calls the PATCH /api/v2/casemanagement/caseplans/{caseplanId} endpoint. Update the attributes of a Caseplan.
 */
export declare function patchCasemanagementCaseplan(
  client: GenesysPKCEClient,
  caseplanId: string,
  body: CaseplanUpdate,
  options?: patchCasemanagementCaseplanOptions
): Promise<Caseplan>;

/** Options for {@link patchCasemanagementCaseplanStageplan}. */
export interface patchCasemanagementCaseplanStageplanOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchCasemanagementCaseplanStageplan calls the PATCH /api/v2/casemanagement/caseplans/{caseplanId}/stageplans/{stageplanId} endpoint. Update the attributes of a Stageplan.
 */
export declare function patchCasemanagementCaseplanStageplan(
  client: GenesysPKCEClient,
  caseplanId: string,
  stageplanId: string,
  body: StageplanUpdate,
  options?: patchCasemanagementCaseplanStageplanOptions
): Promise<Stageplan>;

/** Options for {@link patchCasemanagementCaseplanStageplanStepplan}. */
export interface patchCasemanagementCaseplanStageplanStepplanOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchCasemanagementCaseplanStageplanStepplan calls the PATCH /api/v2/casemanagement/caseplans/{caseplanId}/stageplans/{stageplanId}/stepplans/{stepplanId} endpoint. Update the attributes of a Stepplan.
 */
export declare function patchCasemanagementCaseplanStageplanStepplan(
  client: GenesysPKCEClient,
  caseplanId: string,
  stageplanId: string,
  stepplanId: string,
  body: StepplanUpdate,
  options?: patchCasemanagementCaseplanStageplanStepplanOptions
): Promise<Stepplan>;

/** Options for {@link postCasemanagementCaseAssociations}. */
export interface postCasemanagementCaseAssociationsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postCasemanagementCaseAssociations calls the POST /api/v2/casemanagement/cases/{caseId}/associations endpoint. Create a Case association.
 */
export declare function postCasemanagementCaseAssociations(
  client: GenesysPKCEClient,
  caseId: string,
  body: CaseAssociationCreate,
  options?: postCasemanagementCaseAssociationsOptions
): Promise<CaseAssociation>;

/** Options for {@link postCasemanagementCaseComments}. */
export interface postCasemanagementCaseCommentsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postCasemanagementCaseComments calls the POST /api/v2/casemanagement/cases/{caseId}/comments endpoint. Add a comment to a Case.
 */
export declare function postCasemanagementCaseComments(
  client: GenesysPKCEClient,
  caseId: string,
  body: CommentCreate,
  options?: postCasemanagementCaseCommentsOptions
): Promise<Comment>;

/** Options for {@link postCasemanagementCaseTerminateJobs}. */
export interface postCasemanagementCaseTerminateJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postCasemanagementCaseTerminateJobs calls the POST /api/v2/casemanagement/cases/{caseId}/terminate/jobs endpoint. Create a Terminate Job for a Case.
 */
export declare function postCasemanagementCaseTerminateJobs(
  client: GenesysPKCEClient,
  caseId: string,
  options?: postCasemanagementCaseTerminateJobsOptions
): Promise<TerminateJob>;

/** Options for {@link postCasemanagementCaseplanDataschemas}. */
export interface postCasemanagementCaseplanDataschemasOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postCasemanagementCaseplanDataschemas calls the POST /api/v2/casemanagement/caseplans/{caseplanId}/dataschemas endpoint. Add a data schema to a draft Caseplan.
 */
export declare function postCasemanagementCaseplanDataschemas(
  client: GenesysPKCEClient,
  caseplanId: string,
  body: CaseplanDataSchemaRequest,
  options?: postCasemanagementCaseplanDataschemasOptions
): Promise<CaseplanDataSchema>;

/** Options for {@link postCasemanagementCaseplanPublish}. */
export interface postCasemanagementCaseplanPublishOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postCasemanagementCaseplanPublish calls the POST /api/v2/casemanagement/caseplans/{caseplanId}/publish endpoint. Publish Caseplan.
 */
export declare function postCasemanagementCaseplanPublish(
  client: GenesysPKCEClient,
  caseplanId: string,
  options?: postCasemanagementCaseplanPublishOptions
): Promise<Caseplan>;

/** Options for {@link postCasemanagementCaseplanStageplanReposition}. */
export interface postCasemanagementCaseplanStageplanRepositionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postCasemanagementCaseplanStageplanReposition calls the POST /api/v2/casemanagement/caseplans/{caseplanId}/stageplans/{stageplanId}/reposition endpoint. Reposition a Stageplan within a draft Caseplan.
 */
export declare function postCasemanagementCaseplanStageplanReposition(
  client: GenesysPKCEClient,
  caseplanId: string,
  stageplanId: string,
  body: StageplanReposition,
  options?: postCasemanagementCaseplanStageplanRepositionOptions
): Promise<Empty>;

/** Options for {@link postCasemanagementCaseplanStageplans}. */
export interface postCasemanagementCaseplanStageplansOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postCasemanagementCaseplanStageplans calls the POST /api/v2/casemanagement/caseplans/{caseplanId}/stageplans endpoint. Create a Stageplan on a draft Caseplan.
 */
export declare function postCasemanagementCaseplanStageplans(
  client: GenesysPKCEClient,
  caseplanId: string,
  body: StageplanCreate,
  options?: postCasemanagementCaseplanStageplansOptions
): Promise<Stageplan>;

/** Options for {@link postCasemanagementCaseplanVersions}. */
export interface postCasemanagementCaseplanVersionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postCasemanagementCaseplanVersions calls the POST /api/v2/casemanagement/caseplans/{caseplanId}/versions endpoint. Create Caseplan version.
 */
export declare function postCasemanagementCaseplanVersions(
  client: GenesysPKCEClient,
  caseplanId: string,
  options?: postCasemanagementCaseplanVersionsOptions
): Promise<Caseplan>;

/** Options for {@link postCasemanagementCaseplans}. */
export interface postCasemanagementCaseplansOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postCasemanagementCaseplans calls the POST /api/v2/casemanagement/caseplans endpoint. Create a Caseplan.
 */
export declare function postCasemanagementCaseplans(
  client: GenesysPKCEClient,
  body: CaseplanCreate,
  options?: postCasemanagementCaseplansOptions
): Promise<CaseplanCreateResponse>;

/** Options for {@link postCasemanagementCaseplansQuery}. */
export interface postCasemanagementCaseplansQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postCasemanagementCaseplansQuery calls the POST /api/v2/casemanagement/caseplans/query endpoint. Query for Caseplans.
 * 
 * This endpoint supports two filtering modes. The recommended approach uses 'filters' (generic filter model) and 'attributes' (field projection). During the migration period, the legacy fields 'name', 'nameSearchType', and 'divisionIds' remain available as an alternative.
 */
export declare function postCasemanagementCaseplansQuery(
  client: GenesysPKCEClient,
  body: CaseplanQueryRequest,
  options?: postCasemanagementCaseplansQueryOptions
): Promise<CaseplanQueryEntityListing>;

/** Options for {@link postCasemanagementCases}. */
export interface postCasemanagementCasesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postCasemanagementCases calls the POST /api/v2/casemanagement/cases endpoint. Create a Case.
 */
export declare function postCasemanagementCases(
  client: GenesysPKCEClient,
  body: CaseCreate,
  options?: postCasemanagementCasesOptions
): Promise<Case>;

/** Options for {@link postCasemanagementCasesAssociationsQuery}. */
export interface postCasemanagementCasesAssociationsQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postCasemanagementCasesAssociationsQuery calls the POST /api/v2/casemanagement/cases/associations/query endpoint. Query for Case associations by interaction.
 */
export declare function postCasemanagementCasesAssociationsQuery(
  client: GenesysPKCEClient,
  body: CaseAssociationQuery,
  options?: postCasemanagementCasesAssociationsQueryOptions
): Promise<CaseAssociationQueryEntityListing>;

/** Options for {@link postCasemanagementCasesQueryJobs}. */
export interface postCasemanagementCasesQueryJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postCasemanagementCasesQueryJobs calls the POST /api/v2/casemanagement/cases/query/jobs endpoint. Create a Case query job.
 */
export declare function postCasemanagementCasesQueryJobs(
  client: GenesysPKCEClient,
  body: CaseQueryJobCreate,
  options?: postCasemanagementCasesQueryJobsOptions
): Promise<CaseQueryJobResponse>;

/** Options for {@link putCasemanagementCaseplanDataschema}. */
export interface putCasemanagementCaseplanDataschemaOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putCasemanagementCaseplanDataschema calls the PUT /api/v2/casemanagement/caseplans/{caseplanId}/dataschemas/{schemaKeyName} endpoint. Update a data schema on a draft Caseplan.
 */
export declare function putCasemanagementCaseplanDataschema(
  client: GenesysPKCEClient,
  caseplanId: string,
  schemaKeyName: string,
  body: CaseplanDataSchemaRequest,
  options?: putCasemanagementCaseplanDataschemaOptions
): Promise<CaseplanDataSchema>;

/** Options for {@link putCasemanagementCaseplanIntakesettings}. */
export interface putCasemanagementCaseplanIntakesettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putCasemanagementCaseplanIntakesettings calls the PUT /api/v2/casemanagement/caseplans/{caseplanId}/intakesettings endpoint. Update the intake settings for a Caseplan.
 */
export declare function putCasemanagementCaseplanIntakesettings(
  client: GenesysPKCEClient,
  caseplanId: string,
  body: IntakeSettingsUpdate,
  options?: putCasemanagementCaseplanIntakesettingsOptions
): Promise<IntakeSettingsListing>;

