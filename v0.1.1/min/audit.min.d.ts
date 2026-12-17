import type { GenesysPKCEClient } from './client.min.js';

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface AuditLogMessage {
  /**
   * Action that took place.
   */
  action?: string;
  /**
   * Name of the application used to perform the audit's action
   */
  application?: string;
  /**
   * Client associated with this audit message.
   */
  client?: AddressableEntityRef;
  /**
   * Additional context for this message.
   */
  context?: Record<string, string>;
  /**
   * Entity that was impacted.
   */
  entity?: DomainEntityRef;
  /**
   * List of entities that were changed and changes made to those entities.
   */
  entityChanges?: EntityChange[];
  /**
   * Type of the entity that was impacted.
   */
  entityType?: string;
  /**
   * Date and time of when the audit message was logged. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  eventDate?: string;
  /**
   * Id of the audit message.
   */
  id?: string;
  /**
   * Id and action of the audit initiating the transaction
   */
  initiatingAction?: InitiatingAction;
  /**
   * Level of this audit message, USER or SYSTEM.
   * Allowed values: USER, SYSTEM, GENESYS_INTERNAL
   */
  level?: "USER" | "SYSTEM" | "GENESYS_INTERNAL";
  /**
   * Message describing the event being audited.
   */
  message?: MessageInfo;
  /**
   * List of properties that were changed and changes made to those properties.
   */
  propertyChanges?: PropertyChange[];
  /**
   * List of IP addresses of systems that originated or handled the request.
   */
  remoteIp?: string[];
  /**
   * Name of the service that logged this audit message.
   */
  serviceName?: string;
  /**
   * Status of the event being audited
   * Allowed values: SUCCESS, FAILURE, WARNING
   */
  status?: "SUCCESS" | "FAILURE" | "WARNING";
  /**
   * Whether the current audit is the initiator of the transaction
   */
  transactionInitiator?: boolean;
  /**
   * User associated with this audit message.
   */
  user?: DomainEntityRef;
  /**
   * Home Organization Id associated with this audit message.
   */
  userHomeOrgId?: string;
}

export interface AuditQueryEntity {
  /**
   * List of Actions
   */
  actions?: string[];
  /**
   * Name of the Entity
   */
  name?: string;
}

export interface AuditQueryExecutionResultsResponse {
  /**
   * Optional cursor to indicate where to resume the results.
   */
  cursor?: string;
  /**
   * List of audit messages.
   */
  entities?: AuditLogMessage[];
  /**
   * Id of the audit query execution request.
   */
  id?: string;
  /**
   * Number of results in a page.
   */
  pageSize?: number;
}

export interface AuditQueryExecutionStatusResponse {
  /**
   * Filters for the audit query.
   */
  filters?: AuditQueryFilter[];
  /**
   * Id of the audit query execution request.
   */
  id?: string;
  /**
   * Interval for the audit query. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval?: string;
  /**
   * Service name for the audit query.
   */
  serviceName?: string;
  /**
   * Sort parameter for the audit query.
   */
  sort?: AuditQuerySort[];
  /**
   * Start date and time of the audit query execution. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startDate?: string;
  /**
   * Status of the audit query execution request.
   * Allowed values: Queued, Running, Succeeded, Failed, Cancelled
   */
  state?: "Queued" | "Running" | "Succeeded" | "Failed" | "Cancelled";
}

export interface AuditQueryFilter {
  /**
   * Name of the property to filter.
   * Allowed values: UserId, TrusteeOrganizationId, ClientId, Action, EntityType, EntityId
   */
  property: "UserId" | "TrusteeOrganizationId" | "ClientId" | "Action" | "EntityType" | "EntityId";
  /**
   * Value of the property to filter.
   */
  value: string;
}

export interface AuditQueryRequest {
  /**
   * Additional filters for the query.
   */
  filters?: AuditQueryFilter[];
  /**
   * Date and time range of data to query. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ssZ/YYYY-MM-DDThh:mm:ssZ
   */
  interval: string;
  /**
   * Name of the service to query audits for.
   */
  serviceName?: string;
  /**
   * Sort parameter for the query.
   */
  sort?: AuditQuerySort[];
}

export interface AuditQueryService {
  /**
   * List of Entities
   */
  entities?: AuditQueryEntity[];
  /**
   * Name of the Service
   */
  name?: string;
}

export interface AuditQueryServiceMapping {
  /**
   * List of Services
   */
  services?: AuditQueryService[];
}

export interface AuditQuerySort {
  /**
   * Name of the property to sort.
   * Allowed values: Timestamp
   */
  name: "Timestamp";
  /**
   * Sort Order
   * Allowed values: ascending, descending
   */
  sortOrder: "ascending" | "descending";
}

export interface AuditRealtimeQueryRequest {
  /**
   * Additional filters for the query.
   */
  filters?: AuditQueryFilter[];
  /**
   * Date and time range of data to query. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ssZ/YYYY-MM-DDThh:mm:ssZ
   */
  interval: string;
  /**
   * Page number
   */
  pageNumber?: number;
  /**
   * Page size
   */
  pageSize?: number;
  /**
   * Name of the service to query audits for.
   */
  serviceName?: string;
  /**
   * Sort parameter for the query.
   */
  sort?: AuditQuerySort[];
}

export interface AuditRealtimeQueryResultsResponse {
  entities?: AuditLogMessage[];
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  total?: number;
}

export interface AuditRealtimeRelatedRequest {
  /**
   * The id of the audit of which related audits will be retrieved.
   */
  auditId: string;
  /**
   * Sort parameter for the query.
   */
  sort?: AuditQuerySort[];
  /**
   * The id of the trustor org to which the audit belongs. Used when searching for audits performed by a trustee user within a trustor org.
   */
  trustorOrgId?: string;
}

export interface AuditRealtimeRelatedResultsResponse {
  entities?: AuditLogMessage[];
}

export interface DomainEntityRef {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface EntityChange {
  /**
   * Id of the entity that was changed
   */
  entityId?: string;
  /**
   * Name of the entity that was changed
   */
  entityName?: string;
  /**
   * Type of the entity that was changed
   */
  entityType?: string;
  /**
   * New values for the entity.
   */
  newValues?: string[];
  /**
   * Previous values for the entity.
   */
  oldValues?: string[];
}

export interface InitiatingAction {
  /**
   * Action of the audit initiating the transaction
   */
  actionContext?: string;
  /**
   * Id of the audit initiating the transaction
   */
  transactionId?: string;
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

export interface PropertyChange {
  /**
   * New values for the property.
   */
  newValues?: string[];
  /**
   * Previous values for the property.
   */
  oldValues?: string[];
  /**
   * The property that was changed
   */
  property?: string;
}

/** Options for {@link getAuditsQueryRealtimeServicemapping}. */
export interface getAuditsQueryRealtimeServicemappingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAuditsQueryRealtimeServicemapping calls the GET /api/v2/audits/query/realtime/servicemapping endpoint. Get service mapping information used in realtime audits.
 */
export declare function getAuditsQueryRealtimeServicemapping(
  client: GenesysPKCEClient,
  options?: getAuditsQueryRealtimeServicemappingOptions
): Promise<AuditQueryServiceMapping>;

/** Options for {@link getAuditsQueryServicemapping}. */
export interface getAuditsQueryServicemappingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAuditsQueryServicemapping calls the GET /api/v2/audits/query/servicemapping endpoint. Get service mapping information used in audits.
 */
export declare function getAuditsQueryServicemapping(
  client: GenesysPKCEClient,
  options?: getAuditsQueryServicemappingOptions
): Promise<AuditQueryServiceMapping>;

/** Options for {@link getAuditsQueryTransactionId}. */
export interface getAuditsQueryTransactionIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAuditsQueryTransactionId calls the GET /api/v2/audits/query/{transactionId} endpoint. Get status of audit query execution
 */
export declare function getAuditsQueryTransactionId(
  client: GenesysPKCEClient,
  transactionId: string,
  options?: getAuditsQueryTransactionIdOptions
): Promise<AuditQueryExecutionStatusResponse>;

/** Options for {@link getAuditsQueryTransactionIdResults}. */
export interface getAuditsQueryTransactionIdResultsOptions {
  /**
   * Indicates where to resume query results (not required for first page)
   */
  cursor?: string;
  /**
   * Indicates maximum number of results in response. Default page size is 25 results. The maximum page size is 500.
   * Default: 25
   */
  pageSize?: number;
  /**
   * Which fields, if any, to expand
   * Allowed values: user
   */
  expand?: ("user")[];
  /**
   * Result sets with large amounts of data will respond with a download url
   */
  allowRedirect?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAuditsQueryTransactionIdResults calls the GET /api/v2/audits/query/{transactionId}/results endpoint. Get results of audit query
 */
export declare function getAuditsQueryTransactionIdResults(
  client: GenesysPKCEClient,
  transactionId: string,
  options?: getAuditsQueryTransactionIdResultsOptions
): Promise<AuditQueryExecutionResultsResponse>;

/** Options for {@link postAuditsQuery}. */
export interface postAuditsQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAuditsQuery calls the POST /api/v2/audits/query endpoint. Create audit query execution
 * 
 * Use /api/v2/audits/query/servicemapping endpoint for a list of valid values
 */
export declare function postAuditsQuery(
  client: GenesysPKCEClient,
  body: AuditQueryRequest,
  options?: postAuditsQueryOptions
): Promise<AuditQueryExecutionStatusResponse>;

/** Options for {@link postAuditsQueryRealtime}. */
export interface postAuditsQueryRealtimeOptions {
  /**
   * Which fields, if any, to expand
   * Allowed values: user
   */
  expand?: ("user")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAuditsQueryRealtime calls the POST /api/v2/audits/query/realtime endpoint. This endpoint will only retrieve 14 days worth of audits for certain services. Please use /query to get a full list and older audits.
 * 
 * Use /api/v2/audits/query/realtime/servicemapping endpoint for a list of valid values
 */
export declare function postAuditsQueryRealtime(
  client: GenesysPKCEClient,
  body: AuditRealtimeQueryRequest,
  options?: postAuditsQueryRealtimeOptions
): Promise<AuditRealtimeQueryResultsResponse>;

/** Options for {@link postAuditsQueryRealtimeRelated}. */
export interface postAuditsQueryRealtimeRelatedOptions {
  /**
   * Which fields, if any, to expand
   * Allowed values: user
   */
  expand?: ("user")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAuditsQueryRealtimeRelated calls the POST /api/v2/audits/query/realtime/related endpoint. Often a single action results in multiple audits. The endpoint retrieves all audits created by the same action as the given audit id.
 */
export declare function postAuditsQueryRealtimeRelated(
  client: GenesysPKCEClient,
  body: AuditRealtimeRelatedRequest,
  options?: postAuditsQueryRealtimeRelatedOptions
): Promise<AuditRealtimeRelatedResultsResponse>;

