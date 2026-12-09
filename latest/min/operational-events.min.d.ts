import type { GenesysPKCEClient } from './client.min.js';

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface EventAggregatesQueryRequest {
  interval: string;
}

export interface EventAggregatesResponse {
  eventDefinitionAggregates?: EventDefinitionAggregates[];
  interval?: string;
}

export interface EventDefinition {
  description?: string;
  id?: string;
  name?: string;
}

export interface EventDefinitionAggregates {
  eventCount?: number;
  eventDefinition?: AddressableEntityRef;
}

export interface EventDefinitionListing {
  entities?: EventDefinition[];
}

export interface EventQueryRequest {
  eventDefinitionIds?: string[];
  interval: string;
  searchTerm?: string;
  sortOrder?: "ASC" | "DESC";
}

export interface EventQueryResponse {
  entities?: OperationalEvent[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface OperationalEvent {
  conversation?: AddressableEntityRef;
  currentValue?: string;
  dateCreated?: string;
  dateModified?: string;
  entityId?: string;
  entityModifiedBy?: string;
  entityName?: string;
  entityToken?: string;
  entityVersion?: string;
  errorCode?: string;
  eventDefinition?: AddressableEntityRef;
  externalContactId?: string;
  parentEntityId?: string;
  phoneNumber?: string;
  previousValue?: string;
  referenceId?: string;
  referenceType?: "Unknown" | "Salesforce";
}

export interface getUsageEventsDefinitionOptions {
  signal?: AbortSignal;
}
export declare function getUsageEventsDefinition(
  client: GenesysPKCEClient,
  eventDefinitionId: string,
  options?: getUsageEventsDefinitionOptions
): Promise<EventDefinition>;

export interface getUsageEventsDefinitionsOptions {
  signal?: AbortSignal;
}
export declare function getUsageEventsDefinitions(
  client: GenesysPKCEClient,
  options?: getUsageEventsDefinitionsOptions
): Promise<EventDefinitionListing>;

export interface postUsageEventsAggregatesQueryOptions {
  signal?: AbortSignal;
}
export declare function postUsageEventsAggregatesQuery(
  client: GenesysPKCEClient,
  body: EventAggregatesQueryRequest,
  options?: postUsageEventsAggregatesQueryOptions
): Promise<EventAggregatesResponse>;

export interface postUsageEventsQueryOptions {
  before?: string;
  after?: string;
  pageSize?: string;
  signal?: AbortSignal;
}
export declare function postUsageEventsQuery(
  client: GenesysPKCEClient,
  body: EventQueryRequest,
  options?: postUsageEventsQueryOptions
): Promise<EventQueryResponse>;

