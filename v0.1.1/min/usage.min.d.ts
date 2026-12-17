import type { GenesysPKCEClient } from './client.min.js';

export interface ApiUsageOrganizationQuery {
  /**
   * Date granularity of the results
   * Allowed values: Day, Week, Month
   */
  granularity?: "Day" | "Week" | "Month";
  /**
   * Behaves like a SQL GROUPBY. Allows for multiple levels of grouping as a list of dimensions. Partitions resulting aggregate computations into distinct named subgroups rather than across the entire result set as if it were one group.
   */
  groupBy?: string[];
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * Behaves like a SQL SELECT clause. Enables retrieving only named metrics. If omitted, all metrics that are available will be returned (like SELECT *).
   */
  metrics?: string[];
}

export interface ApiUsageQueryResult {
  /**
   * Cursor tokens to be used for navigating paginated results
   */
  cursors?: Cursors;
  /**
   * Query status
   * Allowed values: Complete, Failed, Running
   */
  queryStatus?: "Complete" | "Failed" | "Running";
  /**
   * Query results
   */
  results?: ApiUsageRow[];
}

export interface ApiUsageRow {
  /**
   * Client Id associated with this query result
   */
  clientId?: string;
  /**
   * Client Name associated with this query result
   */
  clientName?: string;
  /**
   * Date of requests, based on granularity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  date?: string;
  /**
   * HTTP Method associated with this query result
   */
  httpMethod?: string;
  /**
   * Organization Id associated with this query result
   */
  organizationId?: string;
  /**
   * Total number of requests
   */
  requests?: number;
  /**
   * Number of requests resulting in a 2xx HTTP status code
   */
  status200?: number;
  /**
   * Number of requests resulting in a 3xx HTTP status code
   */
  status300?: number;
  /**
   * Number of requests resulting in a 4xx HTTP status code
   */
  status400?: number;
  /**
   * Number of requests resulting in a 429 HTTP status code, this is a subset of the count returned with status400
   */
  status429?: number;
  /**
   * Number of requests resulting in a 5xx HTTP status code
   */
  status500?: number;
  /**
   * Template Uri associated with this query result
   */
  templateUri?: string;
  /**
   * User Id associated with this query result
   */
  userId?: string;
}

export interface ApiUsageSimpleSearch {
  /**
   * Behaves like a SQL WHERE with multiple IN operators. Specifies a list of HTTP methods to be queried.
   */
  httpMethods?: string[];
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * Behaves like a SQL SELECT clause. Enables retrieving only named metrics. If omitted, all metrics that are available will be returned (like SELECT *).
   */
  metrics?: string[];
  /**
   * Behaves like a SQL WHERE with multiple IN operators. Specifies a list of OAuth client names to be queried.
   */
  oauthClientNames?: string[];
  /**
   * Behaves like a SQL WHERE with multiple IN operators. Specifies a list of Template Uris to be queried.
   */
  templateUris?: string[];
}

export interface ClientPublicApiUsage {
  /**
   * The date of the usage. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  date?: string;
  /**
   * The http method of the request(s)
   * Allowed values: GET, POST, PUT, PATCH, DELETE, HEAD
   */
  httpMethod?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE" | "HEAD";
  /**
   * The organizationId that made the request.
   */
  organizationId?: string;
  /**
   * The platform the request(s) is/were made on.
   */
  platform?: string;
  /**
   * The total number of requests.
   */
  requestCount?: number;
  /**
   * The number of requests resulting in a 2xx HTTP status code.
   */
  status200?: number;
  /**
   * The number of requests resulting in a 3xx HTTP status code.
   */
  status300?: number;
  /**
   * The number of requests resulting in a 4xx HTTP status code.
   */
  status400?: number;
  /**
   * The number of requests resulting in a 429 HTTP status code.
   */
  status429?: number;
  /**
   * The number of requests resulting in a 5xx HTTP status code.
   */
  status500?: number;
  /**
   * The templateUri of the request(s).
   */
  templateUri?: string;
}

export interface ClientPublicApiUsageQueryRequest {
  /**
   * Specify the granularity to aggregate the data to.
   * Allowed values: Day, Week, Month
   */
  granularity?: "Day" | "Week" | "Month";
  /**
   * Specify how to aggregate the data (by default the data is not aggregated).
   */
  groupBy?: string[];
  /**
   * Specify if you only want a subset of httpMethods represented in the query.
   */
  httpMethods?: string[];
  /**
   * Specify the interval to query on. Start and end are inclusive. Start date cannot be more than a year ago. End date cannot be more than 90 days after the start. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * Specify which metrics you want returned (all will be returned by default).
   */
  metrics?: string[];
  /**
   * Specify if you only want a subset of organizationIds represented in the query.
   */
  organizationIds?: string[];
  /**
   * Specify if you only want a subset of platforms represented in the query.
   */
  platforms?: string[];
  /**
   * Specify how to sort the returned data.
   */
  sortBy?: UsageQuerySortBy[];
  /**
   * Specify if you only want a subset of templateUris represented in the query.
   */
  templateUris?: string[];
}

export interface ClientPublicApiUsageResultsResponse {
  /**
   * The results of the query.
   */
  entities?: ClientPublicApiUsage[];
  /**
   * The reason for the failure. This will only be present if the query is in a FAILURE state but may not be included even if the state is FAILURE
   */
  errorBody?: ErrorBody;
  name?: string;
  /**
   * The uri to get the next set of results. Will only be included if there is another page to retrieve.
   */
  nextUri?: string;
  /**
   * The status of the query.
   * Allowed values: Queued, Running, Succeeded, Failed, Cancelled
   */
  queryStatus: "Queued" | "Running" | "Succeeded" | "Failed" | "Cancelled";
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface ClientUsageQueryResponse {
  /**
   * The jobId of the query.
   */
  id: string;
  name?: string;
  /**
   * The uri to get the results.
   */
  resultsUri?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface Cursors {
  after?: string;
  before?: string;
}

export interface Detail {
  entityId?: string;
  entityName?: string;
  errorCode?: string;
  fieldName?: string;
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

export interface Limit {
  key?: string;
  /**
   * Allowed values: agent.assistant, agentic.intent.classifier, agentic.virtual.agents, ai.inference, analytics.agents, analytics.alerting, analytics.data.extraction, analytics, analytics.realtime, analytics.reporting.settings, anomaly.detection, architect, audiohook, audiohook.monitor, audit, auth.api, authorization, automation.testing, bots, bots.voice, business.rules, callback, case.management, cobrowse, content.management, conversation, copilot, dataactions, datatables, directory, dsar, email, employee.engagement, event.orchestration, external.contacts, external.events.data.ingestion, gamification, gcv, gdpr, groups, guides, historical.adherence, infrastructureascode, integrations, intent.miner, internal.messaging, journey, knowledge, language.understanding, learning, limit.registry, marketplace, mcp.analytics.aggregates, mcp, media.communications, messaging, micro.frontend, multi.org, notifications, onboarding, organization.notice, outbound, platform.api, predictive.routing, presence, quality, recording, response.management, routing, scim, screen.monitoring, sda, search, secondary.automation.testing, skills, social.media, speech.and.text.analytics, speech.integration, supportability, task.management, telephony.configuration, usage, users, users.rules, video, voice.transcription, web.deployments, web.messaging, webchat, webhooks, workforce.management.adherence, workforce.management.agent.availability, workforce.management.forecast, workforce.management, workforce.management.scheduling.preferences, workforce.management.self.schedule, workforce.management.shift.trading, system
   */
  namespace?: string;
  value?: number;
}

export interface OrganizationPublicApiUsage {
  /**
   * The date of the usage. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  date?: string;
  /**
   * The http method of the request(s)
   * Allowed values: GET, POST, PUT, PATCH, DELETE, HEAD
   */
  httpMethod?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE" | "HEAD";
  /**
   * The id of the oauthClient that made the request(s).
   */
  oauthClient?: DomainEntityRef;
  /**
   * The platform the request(s) is/were made on.
   */
  platform?: string;
  /**
   * The total number of requests.
   */
  requestCount?: number;
  /**
   * The number of requests resulting in a 2xx HTTP status code.
   */
  status200?: number;
  /**
   * The number of requests resulting in a 3xx HTTP status code.
   */
  status300?: number;
  /**
   * The number of requests resulting in a 4xx HTTP status code.
   */
  status400?: number;
  /**
   * The number of requests resulting in a 429 HTTP status code.
   */
  status429?: number;
  /**
   * The number of requests resulting in a 5xx HTTP status code.
   */
  status500?: number;
  /**
   * The templateUri of the request(s).
   */
  templateUri?: string;
  /**
   * The id of the user who made the request(s).
   */
  user?: UserReference;
}

export interface OrganizationPublicApiUsageQueryRequest {
  /**
   * Specify the granularity to aggregate the data to.
   * Allowed values: Day, Week, Month
   */
  granularity?: "Day" | "Week" | "Month";
  /**
   * Specify how to aggregate the data (by default the data is not aggregated).
   */
  groupBy?: string[];
  /**
   * Specify if you only want a subset of httpMethods represented in the query.
   */
  httpMethods?: string[];
  /**
   * Specify the interval to query on. Start and end are inclusive. Start date cannot be more than a year ago. End date cannot be more than 90 days after the start. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * Specify which metrics you want returned (all will be returned by default).
   */
  metrics?: string[];
  /**
   * Specify if you only want a subset of oauthClientIds represented in the query.
   */
  oauthClientIds?: string[];
  /**
   * Specify if you only want a subset of platforms represented in the query.
   */
  platforms?: string[];
  /**
   * Specify how to sort the returned data.
   */
  sortBy?: UsageQuerySortBy[];
  /**
   * Specify if you only want a subset of templateUris represented in the query.
   */
  templateUris?: string[];
  /**
   * Specify if you only want a subset of userIds represented in the query.
   */
  userIds?: string[];
}

export interface OrganizationPublicApiUsageResultsResponse {
  /**
   * The results of the query.
   */
  entities?: OrganizationPublicApiUsage[];
  /**
   * The reason for the failure. This will only be present if the query is in a FAILURE state but may not be included even if the state is FAILURE
   */
  errorBody?: ErrorBody;
  name?: string;
  /**
   * The uri to get the next set of results. Will only be included if there is another page to retrieve.
   */
  nextUri?: string;
  /**
   * The status of the query.
   * Allowed values: Queued, Running, Succeeded, Failed, Cancelled
   */
  queryStatus: "Queued" | "Running" | "Succeeded" | "Failed" | "Cancelled";
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface OrganizationUsageQueryResponse {
  /**
   * The jobId of the query.
   */
  id: string;
  name?: string;
  /**
   * The uri to get the results.
   */
  resultsUri?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface UsageExecutionResult {
  /**
   * The id of the query execution
   */
  executionId?: string;
  /**
   * URI where the query results can be retrieved
   */
  resultsUri?: string;
}

export interface UsageQuerySortBy {
  /**
   * The name of the field you want to specify to sort by.
   */
  fieldName?: string;
  /**
   * The order to sort by.
   * Allowed values: Asc, Desc
   */
  order?: "Asc" | "Desc";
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

/** Options for {@link getUsageAggregatesQueryJob}. */
export interface getUsageAggregatesQueryJobOptions {
  /**
   * Page size of the results. Max is 1000.
   * Default: 100
   */
  pageSize?: number;
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUsageAggregatesQueryJob calls the GET /api/v2/usage/aggregates/query/jobs/{jobId} endpoint. Get the status and results of the usage query
 */
export declare function getUsageAggregatesQueryJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getUsageAggregatesQueryJobOptions
): Promise<OrganizationPublicApiUsageResultsResponse>;

/** Options for {@link getUsageClientClientIdAggregatesQueryJob}. */
export interface getUsageClientClientIdAggregatesQueryJobOptions {
  /**
   * Page size of the results. Max is 1000.
   * Default: 100
   */
  pageSize?: number;
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUsageClientClientIdAggregatesQueryJob calls the GET /api/v2/usage/client/{clientId}/aggregates/query/jobs/{jobId} endpoint. Get the status and results of the usage query
 */
export declare function getUsageClientClientIdAggregatesQueryJob(
  client: GenesysPKCEClient,
  clientId: string,
  jobId: string,
  options?: getUsageClientClientIdAggregatesQueryJobOptions
): Promise<ClientPublicApiUsageResultsResponse>;

/** Options for {@link getUsageQueryExecutionIdResults}. */
export interface getUsageQueryExecutionIdResultsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUsageQueryExecutionIdResults calls the GET /api/v2/usage/query/{executionId}/results endpoint. Get the results of a usage query
 * 
 * Deprecated - use GET /api/v2/usage/aggregates/query/jobs/{jobId} instead.
 * @deprecated
 */
export declare function getUsageQueryExecutionIdResults(
  client: GenesysPKCEClient,
  executionId: string,
  options?: getUsageQueryExecutionIdResultsOptions
): Promise<ApiUsageQueryResult>;

/** Options for {@link getUsageSimplesearchExecutionIdResults}. */
export interface getUsageSimplesearchExecutionIdResultsOptions {
  /**
   * The cursor that points to the end of the set of entities that has been returned
   */
  after?: string;
  /**
   * The max number of entities to be returned per request. Maximum page size of 1000
   */
  pageSize?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUsageSimplesearchExecutionIdResults calls the GET /api/v2/usage/simplesearch/{executionId}/results endpoint. Get the results of a usage search. Number of records to be returned is limited to 20,000 results.
 * 
 * Deprecated - use GET /api/v2/usage/aggregates/query/jobs/{jobId} instead.
 * @deprecated
 */
export declare function getUsageSimplesearchExecutionIdResults(
  client: GenesysPKCEClient,
  executionId: string,
  options?: getUsageSimplesearchExecutionIdResultsOptions
): Promise<ApiUsageQueryResult>;

/** Options for {@link postUsageAggregatesQueryJobs}. */
export interface postUsageAggregatesQueryJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postUsageAggregatesQueryJobs calls the POST /api/v2/usage/aggregates/query/jobs endpoint. Query your organization's public api usage.
 * 
 * After calling this method, you will need to save the queryExecutionId from the response and use it in a call to the results endpoint to get the results
 */
export declare function postUsageAggregatesQueryJobs(
  client: GenesysPKCEClient,
  body: OrganizationPublicApiUsageQueryRequest,
  options?: postUsageAggregatesQueryJobsOptions
): Promise<OrganizationUsageQueryResponse>;

/** Options for {@link postUsageClientClientIdAggregatesQueryJobs}. */
export interface postUsageClientClientIdAggregatesQueryJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postUsageClientClientIdAggregatesQueryJobs calls the POST /api/v2/usage/client/{clientId}/aggregates/query/jobs endpoint. Query your client's public api usage.
 * 
 * After calling this method, you will need to save the queryExecutionId from the response and use it in a call to the results endpoint to get the results
 */
export declare function postUsageClientClientIdAggregatesQueryJobs(
  client: GenesysPKCEClient,
  clientId: string,
  body: ClientPublicApiUsageQueryRequest,
  options?: postUsageClientClientIdAggregatesQueryJobsOptions
): Promise<ClientUsageQueryResponse>;

/** Options for {@link postUsageQuery}. */
export interface postUsageQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postUsageQuery calls the POST /api/v2/usage/query endpoint. Query organization API Usage -
 * 
 * Deprecated - use POST /api/v2/usage/aggregates/query/jobs instead. After calling this method, you will then need to poll for the query results based on the returned execution Id
 * @deprecated
 */
export declare function postUsageQuery(
  client: GenesysPKCEClient,
  body: ApiUsageOrganizationQuery,
  options?: postUsageQueryOptions
): Promise<UsageExecutionResult>;

/** Options for {@link postUsageSimplesearch}. */
export interface postUsageSimplesearchOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postUsageSimplesearch calls the POST /api/v2/usage/simplesearch endpoint. Search organization API Usage
 * 
 * Deprecated - use POST /api/v2/usage/aggregates/query/jobs instead. After calling this method, you will then need to poll for the query results based on the returned execution Id. The number of records is limited to 20,000 results
 * @deprecated
 */
export declare function postUsageSimplesearch(
  client: GenesysPKCEClient,
  body: ApiUsageSimpleSearch,
  options?: postUsageSimplesearchOptions
): Promise<UsageExecutionResult>;

