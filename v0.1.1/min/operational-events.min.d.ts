import type { GenesysPKCEClient } from './client.min.js';

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface EventAggregatesQueryRequest {
  /**
   * Date and time range to query. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
}

export interface EventAggregatesResponse {
  /**
   * Aggregates by event definition
   */
  eventDefinitionAggregates?: EventDefinitionAggregates[];
  /**
   * Interval for returned aggregates. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval?: string;
}

export interface EventDefinition {
  /**
   * description
   * @readonly
   */
  description?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The name of the object.
   * @readonly
   */
  name?: string;
}

export interface EventDefinitionAggregates {
  /**
   * How many events have occurred.
   */
  eventCount?: number;
  /**
   * Event definition.
   */
  eventDefinition?: AddressableEntityRef;
}

export interface EventDefinitionListing {
  entities?: EventDefinition[];
}

export interface EventQueryRequest {
  /**
   * Filter events by a list of event definition ids
   */
  eventDefinitionIds?: string[];
  /**
   * Date and time range to query. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * Only return events that contain the search term
   */
  searchTerm?: string;
  /**
   * Order of results. Default order is DESC.
   * Allowed values: ASC, DESC
   */
  sortOrder?: "ASC" | "DESC";
}

export interface EventQueryResponse {
  entities?: OperationalEvent[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface OperationalEvent {
  /**
   * The link to a conversation
   */
  conversation?: AddressableEntityRef;
  /**
   * The changed value following the event
   */
  currentValue?: string;
  /**
   * The date when the event created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * The date and time the entity affected by the event was last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The unique identifier for the entity
   */
  entityId?: string;
  /**
   * The unique identifier of the user who last modified the entity affected by the event.
   */
  entityModifiedBy?: string;
  /**
   * The name for the entity
   */
  entityName?: string;
  /**
   * A token representing the entity
   */
  entityToken?: string;
  /**
   * The version of the entity in the providing service
   */
  entityVersion?: string;
  /**
   * The error code of the entity in the providing service associated to the event
   */
  errorCode?: string;
  /**
   * The event that occurred.
   */
  eventDefinition?: AddressableEntityRef;
  /**
   * The external contact ID associated with the event
   */
  externalContactId?: string;
  /**
   * The unique identifier for the parent of the entity
   */
  parentEntityId?: string;
  /**
   * The phone number associated with the event
   */
  phoneNumber?: string;
  /**
   * The value prior to the event
   */
  previousValue?: string;
  /**
   * The identifier of an external record that provides additional information or context related to the event
   */
  referenceId?: string;
  /**
   * The type of external record that referenceId refers to
   * Allowed values: Unknown, Salesforce
   */
  referenceType?: "Unknown" | "Salesforce";
}

/** Options for {@link getUsageEventsDefinition}. */
export interface getUsageEventsDefinitionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUsageEventsDefinition calls the GET /api/v2/usage/events/definitions/{eventDefinitionId} endpoint. Get an operational event definition by its id
 */
export declare function getUsageEventsDefinition(
  client: GenesysPKCEClient,
  eventDefinitionId: string,
  options?: getUsageEventsDefinitionOptions
): Promise<EventDefinition>;

/** Options for {@link getUsageEventsDefinitions}. */
export interface getUsageEventsDefinitionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUsageEventsDefinitions calls the GET /api/v2/usage/events/definitions endpoint. Get all operational event definitions
 */
export declare function getUsageEventsDefinitions(
  client: GenesysPKCEClient,
  options?: getUsageEventsDefinitionsOptions
): Promise<EventDefinitionListing>;

/** Options for {@link postUsageEventsAggregatesQuery}. */
export interface postUsageEventsAggregatesQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postUsageEventsAggregatesQuery calls the POST /api/v2/usage/events/aggregates/query endpoint. Get aggregates for operational events in a timeframe.
 */
export declare function postUsageEventsAggregatesQuery(
  client: GenesysPKCEClient,
  body: EventAggregatesQueryRequest,
  options?: postUsageEventsAggregatesQueryOptions
): Promise<EventAggregatesResponse>;

/** Options for {@link postUsageEventsQuery}. */
export interface postUsageEventsQueryOptions {
  /**
   * The cursor that points to the start of the set of entities that has been returned.
   */
  before?: string;
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /**
   * Number of entities to return. Maximum of 200.
   */
  pageSize?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postUsageEventsQuery calls the POST /api/v2/usage/events/query endpoint. Query operational events in a timeframe.
 */
export declare function postUsageEventsQuery(
  client: GenesysPKCEClient,
  body: EventQueryRequest,
  options?: postUsageEventsQueryOptions
): Promise<EventQueryResponse>;

