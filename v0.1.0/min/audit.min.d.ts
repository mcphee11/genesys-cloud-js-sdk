import type { GenesysPKCEClient } from './client.min.js';

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface AuditLogMessage {
  action?: string;
  application?: string;
  client?: AddressableEntityRef;
  context?: Record<string, string>;
  entity?: DomainEntityRef;
  entityChanges?: EntityChange[];
  entityType?: string;
  eventDate?: string;
  id?: string;
  initiatingAction?: InitiatingAction;
  level?: "USER" | "SYSTEM" | "GENESYS_INTERNAL";
  message?: MessageInfo;
  propertyChanges?: PropertyChange[];
  remoteIp?: string[];
  serviceName?: string;
  status?: "SUCCESS" | "FAILURE" | "WARNING";
  transactionInitiator?: boolean;
  user?: DomainEntityRef;
  userHomeOrgId?: string;
}

export interface AuditQueryEntity {
  actions?: string[];
  name?: string;
}

export interface AuditQueryExecutionResultsResponse {
  cursor?: string;
  entities?: AuditLogMessage[];
  id?: string;
  pageSize?: number;
}

export interface AuditQueryExecutionStatusResponse {
  filters?: AuditQueryFilter[];
  id?: string;
  interval?: string;
  serviceName?: string;
  sort?: AuditQuerySort[];
  startDate?: string;
  state?: "Queued" | "Running" | "Succeeded" | "Failed" | "Cancelled";
}

export interface AuditQueryFilter {
  property: "UserId" | "TrusteeOrganizationId" | "ClientId" | "Action" | "EntityType" | "EntityId";
  value: string;
}

export interface AuditQueryRequest {
  filters?: AuditQueryFilter[];
  interval: string;
  serviceName?: string;
  sort?: AuditQuerySort[];
}

export interface AuditQueryService {
  entities?: AuditQueryEntity[];
  name?: string;
}

export interface AuditQueryServiceMapping {
  services?: AuditQueryService[];
}

export interface AuditQuerySort {
  name: "Timestamp";
  sortOrder: "ascending" | "descending";
}

export interface AuditRealtimeQueryRequest {
  filters?: AuditQueryFilter[];
  interval: string;
  pageNumber?: number;
  pageSize?: number;
  serviceName?: string;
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
  auditId: string;
  sort?: AuditQuerySort[];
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
  entityId?: string;
  entityName?: string;
  entityType?: string;
  newValues?: string[];
  oldValues?: string[];
}

export interface InitiatingAction {
  actionContext?: string;
  transactionId?: string;
}

export interface MessageInfo {
  localizableMessageCode?: string;
  message?: string;
  messageParams?: Record<string, string>;
  messageWithParams?: string;
}

export interface PropertyChange {
  newValues?: string[];
  oldValues?: string[];
  property?: string;
}

export interface getAuditsQueryRealtimeServicemappingOptions {
  signal?: AbortSignal;
}
export declare function getAuditsQueryRealtimeServicemapping(
  client: GenesysPKCEClient,
  options?: getAuditsQueryRealtimeServicemappingOptions
): Promise<AuditQueryServiceMapping>;

export interface getAuditsQueryServicemappingOptions {
  signal?: AbortSignal;
}
export declare function getAuditsQueryServicemapping(
  client: GenesysPKCEClient,
  options?: getAuditsQueryServicemappingOptions
): Promise<AuditQueryServiceMapping>;

export interface getAuditsQueryTransactionIdOptions {
  signal?: AbortSignal;
}
export declare function getAuditsQueryTransactionId(
  client: GenesysPKCEClient,
  transactionId: string,
  options?: getAuditsQueryTransactionIdOptions
): Promise<AuditQueryExecutionStatusResponse>;

export interface getAuditsQueryTransactionIdResultsOptions {
  cursor?: string;
  pageSize?: number;
  expand?: string[];
  allowRedirect?: boolean;
  signal?: AbortSignal;
}
export declare function getAuditsQueryTransactionIdResults(
  client: GenesysPKCEClient,
  transactionId: string,
  options?: getAuditsQueryTransactionIdResultsOptions
): Promise<AuditQueryExecutionResultsResponse>;

export interface postAuditsQueryOptions {
  signal?: AbortSignal;
}
export declare function postAuditsQuery(
  client: GenesysPKCEClient,
  body: AuditQueryRequest,
  options?: postAuditsQueryOptions
): Promise<AuditQueryExecutionStatusResponse>;

export interface postAuditsQueryRealtimeOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function postAuditsQueryRealtime(
  client: GenesysPKCEClient,
  body: AuditRealtimeQueryRequest,
  options?: postAuditsQueryRealtimeOptions
): Promise<AuditRealtimeQueryResultsResponse>;

export interface postAuditsQueryRealtimeRelatedOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function postAuditsQueryRealtimeRelated(
  client: GenesysPKCEClient,
  body: AuditRealtimeRelatedRequest,
  options?: postAuditsQueryRealtimeRelatedOptions
): Promise<AuditRealtimeRelatedResultsResponse>;

