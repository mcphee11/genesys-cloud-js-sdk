import type { GenesysPKCEClient } from './client.min.js';

export interface ApiUsageOrganizationQuery {
  granularity?: "Day" | "Week" | "Month";
  groupBy?: string[];
  interval: string;
  metrics?: string[];
}

export interface ApiUsageQueryResult {
  cursors?: Cursors;
  queryStatus?: "Complete" | "Failed" | "Running";
  results?: ApiUsageRow[];
}

export interface ApiUsageRow {
  clientId?: string;
  clientName?: string;
  date?: string;
  httpMethod?: string;
  organizationId?: string;
  requests?: number;
  status200?: number;
  status300?: number;
  status400?: number;
  status429?: number;
  status500?: number;
  templateUri?: string;
  userId?: string;
}

export interface ApiUsageSimpleSearch {
  httpMethods?: string[];
  interval: string;
  metrics?: string[];
  oauthClientNames?: string[];
  templateUris?: string[];
}

export interface ClientPublicApiUsage {
  date?: string;
  httpMethod?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE" | "HEAD";
  organizationId?: string;
  platform?: string;
  requestCount?: number;
  status200?: number;
  status300?: number;
  status400?: number;
  status429?: number;
  status500?: number;
  templateUri?: string;
}

export interface ClientPublicApiUsageQueryRequest {
  granularity?: "Day" | "Week" | "Month";
  groupBy?: string[];
  httpMethods?: string[];
  interval: string;
  metrics?: string[];
  organizationIds?: string[];
  platforms?: string[];
  sortBy?: UsageQuerySortBy[];
  templateUris?: string[];
}

export interface ClientPublicApiUsageResultsResponse {
  entities?: ClientPublicApiUsage[];
  errorBody?: ErrorBody;
  name?: string;
  nextUri?: string;
  queryStatus: "Queued" | "Running" | "Succeeded" | "Failed" | "Cancelled";
  selfUri?: string;
}

export interface ClientUsageQueryResponse {
  id: string;
  name?: string;
  resultsUri?: string;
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
  namespace?: string;
  value?: number;
}

export interface OrganizationPublicApiUsage {
  date?: string;
  httpMethod?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE" | "HEAD";
  oauthClient?: DomainEntityRef;
  platform?: string;
  requestCount?: number;
  status200?: number;
  status300?: number;
  status400?: number;
  status429?: number;
  status500?: number;
  templateUri?: string;
  user?: UserReference;
}

export interface OrganizationPublicApiUsageQueryRequest {
  granularity?: "Day" | "Week" | "Month";
  groupBy?: string[];
  httpMethods?: string[];
  interval: string;
  metrics?: string[];
  oauthClientIds?: string[];
  platforms?: string[];
  sortBy?: UsageQuerySortBy[];
  templateUris?: string[];
  userIds?: string[];
}

export interface OrganizationPublicApiUsageResultsResponse {
  entities?: OrganizationPublicApiUsage[];
  errorBody?: ErrorBody;
  name?: string;
  nextUri?: string;
  queryStatus: "Queued" | "Running" | "Succeeded" | "Failed" | "Cancelled";
  selfUri?: string;
}

export interface OrganizationUsageQueryResponse {
  id: string;
  name?: string;
  resultsUri?: string;
  selfUri?: string;
}

export interface UsageExecutionResult {
  executionId?: string;
  resultsUri?: string;
}

export interface UsageQuerySortBy {
  fieldName?: string;
  order?: "Asc" | "Desc";
}

export interface UserReference {
  id?: string;
  selfUri?: string;
}

export interface getUsageAggregatesQueryJobOptions {
  pageSize?: number;
  after?: string;
  signal?: AbortSignal;
}
export declare function getUsageAggregatesQueryJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getUsageAggregatesQueryJobOptions
): Promise<OrganizationPublicApiUsageResultsResponse>;

export interface getUsageClientClientIdAggregatesQueryJobOptions {
  pageSize?: number;
  after?: string;
  signal?: AbortSignal;
}
export declare function getUsageClientClientIdAggregatesQueryJob(
  client: GenesysPKCEClient,
  clientId: string,
  jobId: string,
  options?: getUsageClientClientIdAggregatesQueryJobOptions
): Promise<ClientPublicApiUsageResultsResponse>;

export interface getUsageQueryExecutionIdResultsOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getUsageQueryExecutionIdResults(
  client: GenesysPKCEClient,
  executionId: string,
  options?: getUsageQueryExecutionIdResultsOptions
): Promise<ApiUsageQueryResult>;

export interface getUsageSimplesearchExecutionIdResultsOptions {
  after?: string;
  pageSize?: number;
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getUsageSimplesearchExecutionIdResults(
  client: GenesysPKCEClient,
  executionId: string,
  options?: getUsageSimplesearchExecutionIdResultsOptions
): Promise<ApiUsageQueryResult>;

export interface postUsageAggregatesQueryJobsOptions {
  signal?: AbortSignal;
}
export declare function postUsageAggregatesQueryJobs(
  client: GenesysPKCEClient,
  body: OrganizationPublicApiUsageQueryRequest,
  options?: postUsageAggregatesQueryJobsOptions
): Promise<OrganizationUsageQueryResponse>;

export interface postUsageClientClientIdAggregatesQueryJobsOptions {
  signal?: AbortSignal;
}
export declare function postUsageClientClientIdAggregatesQueryJobs(
  client: GenesysPKCEClient,
  clientId: string,
  body: ClientPublicApiUsageQueryRequest,
  options?: postUsageClientClientIdAggregatesQueryJobsOptions
): Promise<ClientUsageQueryResponse>;

export interface postUsageQueryOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function postUsageQuery(
  client: GenesysPKCEClient,
  body: ApiUsageOrganizationQuery,
  options?: postUsageQueryOptions
): Promise<UsageExecutionResult>;

export interface postUsageSimplesearchOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function postUsageSimplesearch(
  client: GenesysPKCEClient,
  body: ApiUsageSimpleSearch,
  options?: postUsageSimplesearchOptions
): Promise<UsageExecutionResult>;

