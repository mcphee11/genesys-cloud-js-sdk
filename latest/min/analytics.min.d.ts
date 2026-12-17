import type { GenesysPKCEClient } from './client.min.js';

export interface ActionAggregateDataContainer {
  data?: StatisticalResponse[];
  /**
   * A mapping from dimension to value
   */
  group?: Record<string, string>;
}

export interface ActionAggregateQueryClause {
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates: ActionAggregateQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface ActionAggregateQueryFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: ActionAggregateQueryClause[];
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates?: ActionAggregateQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface ActionAggregateQueryPredicate {
  /**
   * Left hand side for dimension predicates
   * Allowed values: actionCategory, actionId, actionName, correlationId, errorType, integrationId, integrationName, responseStatus
   */
  dimension?: "actionCategory" | "actionId" | "actionName" | "correlationId" | "errorType" | "integrationId" | "integrationName" | "responseStatus";
  /**
   * Optional operator, default is matches
   * Allowed values: matches, exists, notExists
   */
  operator?: "matches" | "exists" | "notExists";
  /**
   * Right hand side for dimension predicates
   */
  range?: NumericRange;
  /**
   * Optional type, can usually be inferred
   * Allowed values: dimension, property, metric
   */
  type?: "dimension" | "property" | "metric";
  /**
   * Right hand side for dimension predicates
   */
  value?: string;
}

export interface ActionAggregateQueryResponse {
  results?: ActionAggregateDataContainer[];
}

export interface ActionAggregationQuery {
  /**
   * Dimension to use as the alternative timestamp for data in the aggregate.  Choosing "eventTime" uses the actual time of the data event.
   * Allowed values: eventTime
   */
  alternateTimeDimension?: "eventTime";
  /**
   * Behaves like a SQL WHERE clause. This is ANDed with the interval parameter. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: ActionAggregateQueryFilter;
  /**
   * Flattens any multivalued dimensions used in response groups (e.g. ['a','b','c']->'a,b,c')
   */
  flattenMultivaluedDimensions?: boolean;
  /**
   * Granularity aggregates metrics into subpartitions within the time interval specified. The default granularity is the same duration as the interval. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  granularity?: string;
  /**
   * Behaves like a SQL GROUPBY. Allows for multiple levels of grouping as a list of dimensions. Partitions resulting aggregate computations into distinct named subgroups rather than across the entire result set as if it were one group.
   */
  groupBy?: string[];
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * Behaves like a SQL SELECT clause. Only named metrics will be retrieved.
   */
  metrics: string[];
  /**
   * Time zone context used to calculate response intervals (this allows resolving DST changes). The interval offset is used even when timeZone is specified. Default is UTC. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Custom derived metric views
   */
  views?: ActionAggregationView[];
}

export interface ActionAggregationView {
  /**
   * Type of view you wish to create
   * Allowed values: rangeBound
   */
  function: "rangeBound";
  /**
   * A unique name for this view. Must be distinct from other views and built-in metric names.
   */
  name: string;
  /**
   * Range of numbers for slicing up data
   */
  range?: AggregationRange;
  /**
   * Target metric name
   * Allowed values: tTotalExecution
   */
  target: "tTotalExecution";
}

export interface ActionAsyncAggregateQueryResponse {
  /**
   * Cursor token to retrieve next page
   */
  cursor?: string;
  results?: ActionAggregateDataContainer[];
}

export interface ActionAsyncAggregationQuery {
  /**
   * Dimension to use as the alternative timestamp for data in the aggregate.  Choosing "eventTime" uses the actual time of the data event.
   * Allowed values: eventTime
   */
  alternateTimeDimension?: "eventTime";
  /**
   * Behaves like a SQL WHERE clause. This is ANDed with the interval parameter. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: ActionAggregateQueryFilter;
  /**
   * Flattens any multivalued dimensions used in response groups (e.g. ['a','b','c']->'a,b,c')
   */
  flattenMultivaluedDimensions?: boolean;
  /**
   * Granularity aggregates metrics into subpartitions within the time interval specified. The default granularity is the same duration as the interval. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  granularity?: string;
  /**
   * Behaves like a SQL GROUPBY. Allows for multiple levels of grouping as a list of dimensions. Partitions resulting aggregate computations into distinct named subgroups rather than across the entire result set as if it were one group.
   */
  groupBy?: string[];
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * Behaves like a SQL SELECT clause. Only named metrics will be retrieved.
   */
  metrics: string[];
  /**
   * The number of results per page
   */
  pageSize?: number;
  /**
   * Time zone context used to calculate response intervals (this allows resolving DST changes). The interval offset is used even when timeZone is specified. Default is UTC. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Custom derived metric views
   */
  views?: ActionAggregationView[];
}

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface AgentCopilotAggregateDataContainer {
  data?: StatisticalResponse[];
  /**
   * A mapping from dimension to value
   */
  group?: Record<string, string>;
}

export interface AgentCopilotAggregateQueryClause {
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates: AgentCopilotAggregateQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface AgentCopilotAggregateQueryFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: AgentCopilotAggregateQueryClause[];
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates?: AgentCopilotAggregateQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface AgentCopilotAggregateQueryPredicate {
  /**
   * Left hand side for dimension predicates
   * Allowed values: agentAssistantId, cannedResponseId, cannedResponseLibraryId, chunkCount, conversationId, engagementType, externalContactId, feedbackRating, hasAnswerHighlight, hasGeneratedAnswer, knowledgeBaseDocumentId, knowledgeBaseDocumentVersionId, knowledgeSettingId, mediaType, messageId, queueId, scriptId, scriptPageId, searchId, state, suggestionId, suggestionType, triggerType, userId, utteranceId
   */
  dimension?: string;
  /**
   * Optional operator, default is matches
   * Allowed values: matches, exists, notExists
   */
  operator?: "matches" | "exists" | "notExists";
  /**
   * Right hand side for dimension predicates
   */
  range?: NumericRange;
  /**
   * Optional type, can usually be inferred
   * Allowed values: dimension, property, metric
   */
  type?: "dimension" | "property" | "metric";
  /**
   * Right hand side for dimension predicates
   */
  value?: string;
}

export interface AgentCopilotAggregateQueryResponse {
  results?: AgentCopilotAggregateDataContainer[];
}

export interface AgentCopilotAggregationQuery {
  /**
   * Dimension to use as the alternative timestamp for data in the aggregate.  Choosing "eventTime" uses the actual time of the data event.
   * Allowed values: eventTime
   */
  alternateTimeDimension?: "eventTime";
  /**
   * Behaves like a SQL WHERE clause. This is ANDed with the interval parameter. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: AgentCopilotAggregateQueryFilter;
  /**
   * Flattens any multivalued dimensions used in response groups (e.g. ['a','b','c']->'a,b,c')
   */
  flattenMultivaluedDimensions?: boolean;
  /**
   * Granularity aggregates metrics into subpartitions within the time interval specified. The default granularity is the same duration as the interval. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  granularity?: string;
  /**
   * Behaves like a SQL GROUPBY. Allows for multiple levels of grouping as a list of dimensions. Partitions resulting aggregate computations into distinct named subgroups rather than across the entire result set as if it were one group.
   */
  groupBy?: string[];
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * How many results you want in an ordered list. Only applicable for topN/bottomN query type.
   */
  limit?: number;
  /**
   * Behaves like a SQL SELECT clause. Only named metrics will be retrieved.
   */
  metrics: string[];
  /**
   * Query type to use. Use groupBy for all matching results, and topN/bottomN for N results ordered by the sortMetric. Default is groupBy.
   * Allowed values: bottomN, groupBy, topN
   */
  queryType?: "bottomN" | "groupBy" | "topN";
  /**
   * Required when requesting multiple metrics. Only applicable for topN/bottomN query type.
   */
  sortMetric?: AgentCopilotAggregationSort;
  /**
   * Time zone context used to calculate response intervals (this allows resolving DST changes). The interval offset is used even when timeZone is specified. Default is UTC. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Custom derived metric views
   */
  views?: AgentCopilotAggregationView[];
}

export interface AgentCopilotAggregationSort {
  /**
   * Aggregation function used for the sort metric.
   * Allowed values: average, count, max, min, sum
   */
  function: "average" | "count" | "max" | "min" | "sum";
  /**
   * Name of the metric used for sorting values.
   * Allowed values: nCannedResponseSuggestions, nDistinctConversations, nDistinctSuggestions, nKnowledgeAnswerSuggestions, nKnowledgeArticleSuggestions, nKnowledgeSearchSuggestions, nScriptSuggestions
   */
  name: "nCannedResponseSuggestions" | "nDistinctConversations" | "nDistinctSuggestions" | "nKnowledgeAnswerSuggestions" | "nKnowledgeArticleSuggestions" | "nKnowledgeSearchSuggestions" | "nScriptSuggestions";
}

export interface AgentCopilotAggregationView {
  /**
   * Type of view you wish to create
   * Allowed values: rangeBound
   */
  function: "rangeBound";
  /**
   * A unique name for this view. Must be distinct from other views and built-in metric names.
   */
  name: string;
  /**
   * Range of numbers for slicing up data
   */
  range?: AggregationRange;
  /**
   * Target metric name
   * Allowed values: nCannedResponseSuggestions, nDistinctConversations, nDistinctSuggestions, nKnowledgeAnswerSuggestions, nKnowledgeArticleSuggestions, nKnowledgeSearchSuggestions, nScriptSuggestions
   */
  target: "nCannedResponseSuggestions" | "nDistinctConversations" | "nDistinctSuggestions" | "nKnowledgeAnswerSuggestions" | "nKnowledgeArticleSuggestions" | "nKnowledgeSearchSuggestions" | "nScriptSuggestions";
}

export interface AgentCopilotAsyncAggregateQueryResponse {
  /**
   * Cursor token to retrieve next page
   */
  cursor?: string;
  results?: AgentCopilotAggregateDataContainer[];
}

export interface AgentCopilotAsyncAggregationQuery {
  /**
   * Dimension to use as the alternative timestamp for data in the aggregate.  Choosing "eventTime" uses the actual time of the data event.
   * Allowed values: eventTime
   */
  alternateTimeDimension?: "eventTime";
  /**
   * Behaves like a SQL WHERE clause. This is ANDed with the interval parameter. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: AgentCopilotAggregateQueryFilter;
  /**
   * Flattens any multivalued dimensions used in response groups (e.g. ['a','b','c']->'a,b,c')
   */
  flattenMultivaluedDimensions?: boolean;
  /**
   * Granularity aggregates metrics into subpartitions within the time interval specified. The default granularity is the same duration as the interval. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  granularity?: string;
  /**
   * Behaves like a SQL GROUPBY. Allows for multiple levels of grouping as a list of dimensions. Partitions resulting aggregate computations into distinct named subgroups rather than across the entire result set as if it were one group.
   */
  groupBy?: string[];
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * How many results you want in an ordered list. Only applicable for topN/bottomN query type.
   */
  limit?: number;
  /**
   * Behaves like a SQL SELECT clause. Only named metrics will be retrieved.
   */
  metrics: string[];
  /**
   * The number of results per page
   */
  pageSize?: number;
  /**
   * Query type to use. Use groupBy for all matching results, and topN/bottomN for N results ordered by the sortMetric. Default is groupBy.
   * Allowed values: bottomN, groupBy, topN
   */
  queryType?: "bottomN" | "groupBy" | "topN";
  /**
   * Required when requesting multiple metrics. Only applicable for topN/bottomN query type.
   */
  sortMetric?: AgentCopilotAggregationSort;
  /**
   * Time zone context used to calculate response intervals (this allows resolving DST changes). The interval offset is used even when timeZone is specified. Default is UTC. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Custom derived metric views
   */
  views?: AgentCopilotAggregationView[];
}

export interface AgentStateActivityCategoryCount {
  /**
   * Activity category
   * Allowed values: OnQueueWork, Break, Meal, Meeting, OffQueueWork, TimeOff, Training, Unavailable, Unscheduled, Unknown
   */
  activityCategory?: "OnQueueWork" | "Break" | "Meal" | "Meeting" | "OffQueueWork" | "TimeOff" | "Training" | "Unavailable" | "Unscheduled" | "Unknown";
  /**
   * Count of users with this activity category
   */
  count?: number;
}

export interface AgentStateAdherenceStateCount {
  /**
   * Adherence state
   * Allowed values: InAdherence, OutOfAdherence, Unscheduled, Unknown, Ignored, Explained
   */
  adherenceState?: "InAdherence" | "OutOfAdherence" | "Unscheduled" | "Unknown" | "Ignored" | "Explained";
  /**
   * Count of users with this adherence state
   */
  count?: number;
}

export interface AgentStateAgentQueryClause {
  /**
   * Describes a <dimension> = <value> filter used to perform matching
   */
  predicates: AgentStateAgentQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface AgentStateAgentQueryPredicate {
  /**
   * Left hand side for dimension predicates
   * Allowed values: activeQueueId, inactiveQueueId, queueId, assignedSkillId, assignedLanguageId, divisionId, userId, managerId, systemPresence, organizationPresenceId, routingStatus, isOutOfOffice, online, teamId, managementUnitId, businessUnitId, adherenceState, adherenceImpact, scheduledActivityCodeId, scheduledActivityCategory, actualActivityCategory
   */
  dimension: string;
  /**
   * Right hand side for dimension predicates
   */
  value: string;
}

export interface AgentStateCountsRequest {
  /**
   * Filters that target session-level data
   */
  sessionFilter?: AgentStateSessionFilter;
  /**
   * Filters that target user-level data
   */
  userFilter?: AgentStateUserFilter;
  /**
   * Filters that target workitem-level data
   */
  workitemFilter?: AgentStateWorkitemFilter;
}

export interface AgentStateIsOutOfOfficeCount {
  /**
   * Count of users with this out of office state
   */
  count?: number;
  /**
   * The out of office state
   */
  isOutOfOffice?: boolean;
}

export interface AgentStatePresenceCount {
  /**
   * Count of users with this system presence and organization presence
   */
  count?: number;
  /**
   * The identifier for the organization presence
   */
  organizationPresenceId?: string;
  /**
   * System presence
   * Allowed values: UNKNOWN, AVAILABLE, AWAY, BUSY, OFFLINE, IDLE, ON_QUEUE, MEAL, TRAINING, MEETING, BREAK
   */
  systemPresence?: "UNKNOWN" | "AVAILABLE" | "AWAY" | "BUSY" | "OFFLINE" | "IDLE" | "ON_QUEUE" | "MEAL" | "TRAINING" | "MEETING" | "BREAK";
}

export interface AgentStateQueryRequest {
  /**
   * Filters that target session-level data
   */
  sessionFilter?: AgentStateSessionFilter;
  /**
   * Search session order direction; default to asc
   * Allowed values: asc, desc
   */
  sessionOrder?: "asc" | "desc";
  /**
   * Search session order dimension names; default to segmentStart
   * Allowed values: segmentStart, sessionStart
   */
  sessionOrderBy?: "segmentStart" | "sessionStart";
  /**
   * Filters that target user-level data
   */
  userFilter?: AgentStateUserFilter;
  /**
   * Search user order direction; default to asc
   * Allowed values: asc, desc
   */
  userOrder?: "asc" | "desc";
  /**
   * Search user order dimension names; default to userName
   * Allowed values: userName, segmentStart, sessionStart, presenceDate, routingStatusDate, systemPresence, routingStatus, organizationPresenceId, adherenceDate, workitemDateDue, workitemDateExpires, workitemDateStatusChanged, workitemDateAssignmentStateChanged, workitemDateCreated
   */
  userOrderBy?: string;
  /**
   * Filters that target workitem-level data
   */
  workitemFilter?: AgentStateWorkitemFilter;
  /**
   * Search workitem order direction; default to asc
   * Allowed values: asc, desc
   */
  workitemOrder?: "asc" | "desc";
  /**
   * Search workitem order dimension names; default to dateCreated
   * Allowed values: dateDue, dateExpires, dateStatusChanged, priority, dateAssignmentStateChanged, dateCreated
   */
  workitemOrderBy?: "dateDue" | "dateExpires" | "dateStatusChanged" | "priority" | "dateAssignmentStateChanged" | "dateCreated";
}

export interface AgentStateRoutingStatusCount {
  /**
   * Count of users with this routing status
   */
  count?: number;
  /**
   * Routing status
   * Allowed values: UNKNOWN, OFF_QUEUE, IDLE, INTERACTING, NOT_RESPONDING, COMMUNICATING
   */
  routingStatus?: "UNKNOWN" | "OFF_QUEUE" | "IDLE" | "INTERACTING" | "NOT_RESPONDING" | "COMMUNICATING";
}

export interface AgentStateSegmentTypeCount {
  /**
   * Count of segment type
   */
  count?: number;
  /**
   * Segment type
   * Allowed values: alert, barging, callback, coaching, contacting, converting, delay, dialing, hold, interact, ivr, monitoring, parked, scheduled, screenmonitoring, sharing, system, transmitting, unknown, uploading, video, voicemail, wrapup
   */
  segmentType?: string;
}

export interface AgentStateSessionFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: AgentStateSessionQueryClause[];
  /**
   * Describes a <dimension> = <value> filter used to perform matching
   */
  predicates?: AgentStateSessionQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface AgentStateSessionQueryClause {
  /**
   * Describes a <dimension> = <value> filter used to perform matching
   */
  predicates: AgentStateSessionQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface AgentStateSessionQueryPredicate {
  /**
   * Left hand side for dimension predicates
   * Allowed values: mediaType, originatingDirection, requestedLanguageId, requestedRoutingSkillId, routedQueueId, segmentType
   */
  dimension: "mediaType" | "originatingDirection" | "requestedLanguageId" | "requestedRoutingSkillId" | "routedQueueId" | "segmentType";
  /**
   * Right hand side for dimension predicates
   */
  value: string;
}

export interface AgentStateUserFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: AgentStateAgentQueryClause[];
  /**
   * Describes a <dimension> = <value> filter used to perform matching
   */
  predicates?: AgentStateAgentQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface AgentStateWorkitemAssignmentStateCount {
  /**
   * Workitem assignment state
   * Allowed values: Unknown, AcdStarted, Alerting, AlertTimeout, AcdCancelled, Terminated, Idle, Declined, Connected, Disconnected, Parked, Held, AcdExpired
   */
  assignmentState?: string;
  /**
   * Count of workitems with this assignment state
   */
  count?: number;
}

export interface AgentStateWorkitemFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: AgentStateWorkitemQueryClause[];
  /**
   * Describes a <dimension> = <value> filter used to perform matching
   */
  predicates?: AgentStateWorkitemQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface AgentStateWorkitemQueryClause {
  /**
   * Describes a <dimension> = <value> filter used to perform matching
   */
  predicates: AgentStateWorkitemQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface AgentStateWorkitemQueryPredicate {
  /**
   * Left hand side for dimension predicates
   * Allowed values: workitemId, queueId, divisionId, typeId, workbinId, statusId, statusCategory, assignmentState, priority
   */
  dimension: "workitemId" | "queueId" | "divisionId" | "typeId" | "workbinId" | "statusId" | "statusCategory" | "assignmentState" | "priority";
  /**
   * Right hand side for dimension predicates
   */
  value: string;
}

export interface AgentStateWorkitemStatusCategoryCount {
  /**
   * Count of workitems with this status category
   */
  count?: number;
  /**
   * Workitem status category
   * Allowed values: Open, InProgress, Waiting, Closed, Unknown
   */
  statusCategory?: "Open" | "InProgress" | "Waiting" | "Closed" | "Unknown";
}

export interface AgenticVirtualAgentAggregateDataContainer {
  data?: StatisticalResponse[];
  /**
   * A mapping from dimension to value
   */
  group?: Record<string, string>;
}

export interface AgenticVirtualAgentAggregateQueryClause {
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates: AgenticVirtualAgentAggregateQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface AgenticVirtualAgentAggregateQueryFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: AgenticVirtualAgentAggregateQueryClause[];
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates?: AgenticVirtualAgentAggregateQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface AgenticVirtualAgentAggregateQueryPredicate {
  /**
   * Left hand side for dimension predicates
   * Allowed values: agentId, agentName, botSessionId, conversationId, externalContactId, guardrailViolationCategory, inputEventType, inputMode, invokingFlowId, knowledgeBaseToolCallCount, knowledgeFabricToolCallCount, mediaType, messageType, nextActionReason, nextActionType, outputMode, sessionId, toolCallId, toolCallName, toolCallType, toolResultCallId, toolResultName, toolResultSuccess, toolResultType, versionNumber
   */
  dimension?: string;
  /**
   * Optional operator, default is matches
   * Allowed values: matches, exists, notExists
   */
  operator?: "matches" | "exists" | "notExists";
  /**
   * Right hand side for dimension predicates
   */
  range?: NumericRange;
  /**
   * Optional type, can usually be inferred
   * Allowed values: dimension, property, metric
   */
  type?: "dimension" | "property" | "metric";
  /**
   * Right hand side for dimension predicates
   */
  value?: string;
}

export interface AgenticVirtualAgentAggregateQueryResponse {
  results?: AgenticVirtualAgentAggregateDataContainer[];
}

export interface AgenticVirtualAgentAggregationQuery {
  /**
   * Dimension to use as the alternative timestamp for data in the aggregate.  Choosing "eventTime" uses the actual time of the data event.
   * Allowed values: eventTime
   */
  alternateTimeDimension?: "eventTime";
  /**
   * Behaves like a SQL WHERE clause. This is ANDed with the interval parameter. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: AgenticVirtualAgentAggregateQueryFilter;
  /**
   * Flattens any multivalued dimensions used in response groups (e.g. ['a','b','c']->'a,b,c')
   */
  flattenMultivaluedDimensions?: boolean;
  /**
   * Granularity aggregates metrics into subpartitions within the time interval specified. The default granularity is the same duration as the interval. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  granularity?: string;
  /**
   * Behaves like a SQL GROUPBY. Allows for multiple levels of grouping as a list of dimensions. Partitions resulting aggregate computations into distinct named subgroups rather than across the entire result set as if it were one group.
   */
  groupBy?: string[];
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * Behaves like a SQL SELECT clause. Only named metrics will be retrieved.
   */
  metrics: string[];
  /**
   * Time zone context used to calculate response intervals (this allows resolving DST changes). The interval offset is used even when timeZone is specified. Default is UTC. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Custom derived metric views
   */
  views?: AgenticVirtualAgentAggregationView[];
}

export interface AgenticVirtualAgentAggregationView {
  /**
   * Type of view you wish to create
   * Allowed values: rangeBound
   */
  function: "rangeBound";
  /**
   * A unique name for this view. Must be distinct from other views and built-in metric names.
   */
  name: string;
  /**
   * Range of numbers for slicing up data
   */
  range?: AggregationRange;
  /**
   * Target metric name
   * Allowed values: nAgenticVirtualAgentTurns, tAgenticVirtualAgentSession, tAgenticVirtualAgentToolCall
   */
  target: "nAgenticVirtualAgentTurns" | "tAgenticVirtualAgentSession" | "tAgenticVirtualAgentToolCall";
}

export interface AgenticVirtualAgentAsyncAggregateQueryResponse {
  /**
   * Cursor token to retrieve next page
   */
  cursor?: string;
  results?: AgenticVirtualAgentAggregateDataContainer[];
}

export interface AgenticVirtualAgentAsyncAggregationQuery {
  /**
   * Dimension to use as the alternative timestamp for data in the aggregate.  Choosing "eventTime" uses the actual time of the data event.
   * Allowed values: eventTime
   */
  alternateTimeDimension?: "eventTime";
  /**
   * Behaves like a SQL WHERE clause. This is ANDed with the interval parameter. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: AgenticVirtualAgentAggregateQueryFilter;
  /**
   * Flattens any multivalued dimensions used in response groups (e.g. ['a','b','c']->'a,b,c')
   */
  flattenMultivaluedDimensions?: boolean;
  /**
   * Granularity aggregates metrics into subpartitions within the time interval specified. The default granularity is the same duration as the interval. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  granularity?: string;
  /**
   * Behaves like a SQL GROUPBY. Allows for multiple levels of grouping as a list of dimensions. Partitions resulting aggregate computations into distinct named subgroups rather than across the entire result set as if it were one group.
   */
  groupBy?: string[];
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * Behaves like a SQL SELECT clause. Only named metrics will be retrieved.
   */
  metrics: string[];
  /**
   * The number of results per page
   */
  pageSize?: number;
  /**
   * Time zone context used to calculate response intervals (this allows resolving DST changes). The interval offset is used even when timeZone is specified. Default is UTC. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Custom derived metric views
   */
  views?: AgenticVirtualAgentAggregationView[];
}

export interface AggregateMetricData {
  metric?: string;
  qualifier?: string;
  stats?: StatisticalSummary;
}

export interface AggregateViewData {
  name?: string;
  stats?: StatisticalSummary;
}

export interface AggregationRange {
  /**
   * Greater than or equal to
   */
  gte?: number;
  /**
   * Less than
   */
  lt?: number;
}

export interface AggregationResult {
  count?: number;
  /**
   * For termFrequency aggregations
   */
  dimension?: string;
  /**
   * For numericRange aggregations
   */
  metric?: string;
  results?: AggregationResultEntry[];
  /**
   * Allowed values: termFrequency, numericRange
   */
  type?: "termFrequency" | "numericRange";
}

export interface AggregationResultEntry {
  count?: number;
  /**
   * For numericRange aggregations
   */
  gte?: number;
  /**
   * For numericRange aggregations
   */
  lt?: number;
  /**
   * For termFrequency aggregations
   */
  value?: string;
}

export interface AnalyticsAgentGroup {
  /**
   * Conditional group routing agent group identifier
   */
  agentGroupId?: string;
  /**
   * Conditional group routing agent group type
   * Allowed values: Group, SkillGroup, Team
   */
  agentGroupType?: "Group" | "SkillGroup" | "Team";
}

export interface AnalyticsAgentStateAgentResponse {
  /**
   * The user's actual activity category
   * Allowed values: OnQueueWork, Break, Meal, Meeting, OffQueueWork, TimeOff, Training, Unavailable, Unscheduled, Unknown
   */
  actualActivityCategory?: "OnQueueWork" | "Break" | "Meal" | "Meeting" | "OffQueueWork" | "TimeOff" | "Training" | "Unavailable" | "Unscheduled" | "Unknown";
  /**
   * The timestamp for when the user's adherence state began. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  adherenceDate?: string;
  /**
   * The user's adherence impact
   * Allowed values: Positive, Negative, Neutral, Unknown
   */
  adherenceImpact?: "Positive" | "Negative" | "Neutral" | "Unknown";
  /**
   * The user's adherence state
   * Allowed values: InAdherence, OutOfAdherence, Unscheduled, Unknown, Ignored, Explained
   */
  adherenceState?: "InAdherence" | "OutOfAdherence" | "Unscheduled" | "Unknown" | "Ignored" | "Explained";
  /**
   * The id of the user's business unit
   */
  businessUnitId?: string;
  /**
   * Division Id
   */
  divisionId?: string;
  /**
   * Whether the user is out of office
   */
  isOutOfOffice?: boolean;
  /**
   * The id of the user's management unit
   */
  managementUnitId?: string;
  /**
   * The user that this user reports to
   */
  managerId?: string;
  /**
   * The identifier for the user's organization presence
   */
  organizationPresenceId?: string;
  /**
   * The timestamp for when the user's presence began. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  presenceDate?: string;
  /**
   * The user's routing status
   * Allowed values: UNKNOWN, OFF_QUEUE, IDLE, INTERACTING, NOT_RESPONDING, COMMUNICATING
   */
  routingStatus?: "UNKNOWN" | "OFF_QUEUE" | "IDLE" | "INTERACTING" | "NOT_RESPONDING" | "COMMUNICATING";
  /**
   * The timestamp for when the user's routing status began. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  routingStatusDate?: string;
  /**
   * The user's scheduled activity category
   * Allowed values: OnQueueWork, Break, Meal, Meeting, OffQueueWork, TimeOff, Training, Unavailable, Unscheduled, Unknown
   */
  scheduledActivityCategory?: "OnQueueWork" | "Break" | "Meal" | "Meeting" | "OffQueueWork" | "TimeOff" | "Training" | "Unavailable" | "Unscheduled" | "Unknown";
  /**
   * The id of the user's scheduled activity code
   */
  scheduledActivityCodeId?: string;
  /**
   * The count of sessions
   */
  sessionCount?: number;
  /**
   * List of sessions
   */
  sessions?: AnalyticsAgentStateAgentSessionResult[];
  /**
   * The user's system presence
   * Allowed values: UNKNOWN, AVAILABLE, AWAY, BUSY, OFFLINE, IDLE, ON_QUEUE, MEAL, TRAINING, MEETING, BREAK
   */
  systemPresence?: "UNKNOWN" | "AVAILABLE" | "AWAY" | "BUSY" | "OFFLINE" | "IDLE" | "ON_QUEUE" | "MEAL" | "TRAINING" | "MEETING" | "BREAK";
  /**
   * User Id - only returned if division is covered by agentStateNames permission
   */
  userId?: string;
  /**
   * User name - only returned if division is covered by agentStateNames permission
   */
  userName?: string;
  /**
   * The count of workitems assigned to the user
   */
  workitemCount?: number;
  /**
   * List of workitems assigned to the user
   */
  workitems?: AnalyticsAgentStateAgentWorkitemResult[];
}

export interface AnalyticsAgentStateAgentSessionResult {
  /**
   * Conversation Id
   */
  conversationId?: string;
  /**
   * Media type
   * Allowed values: callback, chat, cobrowse, email, internalmessage, message, screenmonitoring, screenshare, unknown, video, voice
   */
  mediaType?: "callback" | "chat" | "cobrowse" | "email" | "internalmessage" | "message" | "screenmonitoring" | "screenshare" | "unknown" | "video" | "voice";
  /**
   * Originating direction
   * Allowed values: inbound, outbound
   */
  originatingDirection?: "inbound" | "outbound";
  /**
   * Requested language Id
   */
  requestedLanguageId?: string;
  /**
   * List of requested routing skill Id
   */
  requestedRoutingSkillIds?: string[];
  /**
   * Routed queue Id
   */
  routedQueueId?: string;
  /**
   * Segment start datetime. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  segmentStart?: string;
  /**
   * Segment type
   * Allowed values: alert, barging, callback, coaching, contacting, converting, delay, dialing, hold, interact, ivr, monitoring, parked, scheduled, screenmonitoring, sharing, system, transmitting, unknown, uploading, video, voicemail, wrapup
   */
  segmentType?: string;
  /**
   * Session Id
   */
  sessionId?: string;
  /**
   * Session start datetime. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  sessionStart?: string;
}

export interface AnalyticsAgentStateAgentWorkitemResult {
  /**
   * Assignment state of the workitem
   * Allowed values: Unknown, AcdStarted, Alerting, AlertTimeout, AcdCancelled, Terminated, Idle, Declined, Connected, Disconnected, Parked, Held, AcdExpired
   */
  assignmentState?: string;
  /**
   * Datetime the assignment state of the workitem last changed. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateAssignmentStateChanged?: string;
  /**
   * Creation datetime of the workitem. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Due datetime of the workitem. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateDue?: string;
  /**
   * Expiry datetime of the workitem. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateExpires?: string;
  /**
   * Datetime the status of the workitem last changed. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateStatusChanged?: string;
  /**
   * The Id of the division the workitem belongs to
   */
  divisionId?: string;
  /**
   * Workitem Id
   */
  id?: string;
  /**
   * Priority of the workitem
   */
  priority?: number;
  /**
   * The Id of the queue used for routing the workitem
   */
  queueId?: string;
  /**
   * The category of the current status of the workitem
   * Allowed values: Open, InProgress, Waiting, Closed, Unknown
   */
  statusCategory?: "Open" | "InProgress" | "Waiting" | "Closed" | "Unknown";
  /**
   * The Id of the current status of the workitem
   */
  statusId?: string;
  /**
   * The Id of the worktype of the workitem
   */
  typeId?: string;
  /**
   * The Id of the workbin the workitem is placed in
   */
  workbinId?: string;
}

export interface AnalyticsAgentStateCountsResponse {
  /**
   * List of count by actual activity category
   */
  actualActivityCategoryCounts?: AgentStateActivityCategoryCount[];
  /**
   * List of count by adherence state
   */
  adherenceStateCounts?: AgentStateAdherenceStateCount[];
  /**
   * List of count by out of office states
   */
  isOutOfOfficeCounts?: AgentStateIsOutOfOfficeCount[];
  /**
   * List of count by presences
   */
  presenceCounts?: AgentStatePresenceCount[];
  /**
   * List of count by routing statuses
   */
  routingStatusCounts?: AgentStateRoutingStatusCount[];
  /**
   * List of count by scheduled activity category
   */
  scheduledActivityCategoryCounts?: AgentStateActivityCategoryCount[];
  /**
   * List of count by segment types
   */
  segmentCounts?: AgentStateSegmentTypeCount[];
  /**
   * List of workitem count by assignment state
   */
  workitemAssignmentStateCounts?: AgentStateWorkitemAssignmentStateCount[];
  /**
   * List of workitem count by status category
   */
  workitemStatusCategoryCounts?: AgentStateWorkitemStatusCategoryCount[];
}

export interface AnalyticsAgentStateQueryResponse {
  /**
   * List of agents
   */
  entities?: AnalyticsAgentStateAgentResponse[];
}

export interface AnalyticsConversation {
  /**
   * Set of attributes that limit which users can access the conversation
   */
  accessAttributes?: string[];
  /**
   * ID of the conversation the initiator is signaling this new conversation is associated with
   */
  associatedConversationId?: string;
  /**
   * The start time of a conference call. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  conferenceStart?: string;
  /**
   * Set of conversationIds the initiator has signaled this conversation is associated with
   */
  consultationConversationIds?: string[];
  /**
   * The end time of a conversation. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  conversationEnd?: string;
  /**
   * Unique identifier for the conversation
   */
  conversationId?: string;
  /**
   * Indicates the participant purpose of the participant initiating a message conversation
   * Allowed values: acd, agent, api, botflow, campaign, customer, dialer, external, fax, group, inbound, ivr, manual, outbound, station, user, voicemail, voicesurveyflow, workflow
   */
  conversationInitiator?: string;
  /**
   * The start time of a conversation. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  conversationStart?: string;
  /**
   * Indicates a messaging conversation in which the customer participated by sending at least one message
   */
  customerParticipation?: boolean;
  /**
   * Identifier(s) of division(s) associated with a conversation
   */
  divisionIds?: string[];
  /**
   * Evaluations associated with this conversation
   */
  evaluations?: AnalyticsEvaluation[];
  /**
   * External tag for the conversation
   */
  externalTag?: string;
  /**
   * The time in the future, after which this conversation would be considered inactive. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  inactivityTimeout?: string;
  /**
   * The unique identifier(s) of the knowledge base(s) used
   */
  knowledgeBaseIds?: string[];
  /**
   * The lowest estimated average MOS among all the audio streams belonging to this conversation
   */
  mediaStatsMinConversationMos?: number;
  /**
   * The lowest R-factor value among all of the audio streams belonging to this conversation
   */
  mediaStatsMinConversationRFactor?: number;
  /**
   * The original direction of the conversation
   * Allowed values: inbound, outbound
   */
  originatingDirection?: "inbound" | "outbound";
  /**
   * Indicates that the conversation originated from a public message on social media
   */
  originatingSocialMediaPublic?: boolean;
  /**
   * Participants in the conversation
   */
  participants?: AnalyticsParticipant[];
  /**
   * Resolutions associated with this conversation
   */
  resolutions?: AnalyticsResolution[];
  /**
   * Indicates whether all flow sessions were self serviced
   */
  selfServed?: boolean;
  /**
   * Surveys associated with this conversation
   */
  surveys?: AnalyticsSurvey[];
}

export interface AnalyticsConversationAsyncQueryResponse {
  conversations?: AnalyticsConversation[];
  /**
   * Optional cursor to indicate where to resume the results
   */
  cursor?: string;
  /**
   * Data available up to at least this datetime. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dataAvailabilityDate?: string;
}

export interface AnalyticsConversationQueryResponse {
  aggregations?: AggregationResult[];
  conversations?: AnalyticsConversationWithoutAttributes[];
  totalHits?: number;
}

export interface AnalyticsConversationSegment {
  /**
   * Flag indicating if audio is muted or not (true/false)
   */
  audioMuted?: boolean;
  /**
   * Indicates whether the segment was a conference
   */
  conference?: boolean;
  /**
   * The unique identifier of a new conversation when a conversation is ended for a conference
   */
  destinationConversationId?: string;
  /**
   * The unique identifier of a new session when a session is ended for a conference
   */
  destinationSessionId?: string;
  /**
   * The session disconnect type
   * Allowed values: client, conferenceTransfer, consultTransfer, dndEndpoint, dndTransfer, endpoint, error, forwardTransfer, inactivity, noAnswerTransfer, notAvailableTransfer, other, peer, sessionExpired, spam, system, takeover, timeout, transfer, transportFailure, uncallable
   */
  disconnectType?: string;
  /**
   * A code corresponding to the error that occurred
   */
  errorCode?: string;
  /**
   * Unique identifier for a Genesys Cloud group
   */
  groupId?: string;
  /**
   * Additional segment properties
   */
  properties?: AnalyticsProperty[];
  /**
   * Q.850 response code(s)
   */
  q850ResponseCodes?: number[];
  /**
   * Queue identifier
   */
  queueId?: string;
  /**
   * Unique identifier for the language requested for an interaction
   */
  requestedLanguageId?: string;
  /**
   * Unique identifier(s) for skill(s) requested for an interaction
   */
  requestedRoutingSkillIds?: string[];
  /**
   * Unique identifier(s) for agent(s) requested for an interaction
   */
  requestedRoutingUserIds?: string[];
  /**
   * Scored agents
   */
  scoredAgents?: AnalyticsScoredAgent[];
  /**
   * The end time of a segment. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  segmentEnd?: string;
  /**
   * The start time of a segment. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  segmentStart?: string;
  /**
   * The activity that takes place in the segment, such as hold or interact
   * Allowed values: alert, barging, callback, coaching, contacting, converting, delay, dialing, hold, interact, ivr, monitoring, parked, scheduled, screenmonitoring, sharing, system, transmitting, unknown, uploading, video, voicemail, wrapup
   */
  segmentType?: string;
  /**
   * SIP response code(s)
   */
  sipResponseCodes?: number[];
  /**
   * The unique identifier of the previous conversation when a new conversation is created for a conference
   */
  sourceConversationId?: string;
  /**
   * The unique identifier of the previous session when a new session is created for a conference
   */
  sourceSessionId?: string;
  /**
   * The subject for the initial email that started this conversation
   */
  subject?: string;
  /**
   * Flag indicating if video is muted/paused or not (true/false)
   */
  videoMuted?: boolean;
  /**
   * Wrap up code
   */
  wrapUpCode?: string;
  /**
   * Note entered by an agent during after-call work
   */
  wrapUpNote?: string;
  /**
   * Tag(s) assigned during after-call work
   */
  wrapUpTags?: string[];
}

export interface AnalyticsConversationWithoutAttributes {
  /**
   * Set of attributes that limit which users can access the conversation
   */
  accessAttributes?: string[];
  /**
   * ID of the conversation the initiator is signaling this new conversation is associated with
   */
  associatedConversationId?: string;
  /**
   * The start time of a conference call. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  conferenceStart?: string;
  /**
   * Set of conversationIds the initiator has signaled this conversation is associated with
   */
  consultationConversationIds?: string[];
  /**
   * The end time of a conversation. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  conversationEnd?: string;
  /**
   * Unique identifier for the conversation
   */
  conversationId?: string;
  /**
   * Indicates the participant purpose of the participant initiating a message conversation
   * Allowed values: acd, agent, api, botflow, campaign, customer, dialer, external, fax, group, inbound, ivr, manual, outbound, station, user, voicemail, voicesurveyflow, workflow
   */
  conversationInitiator?: string;
  /**
   * The start time of a conversation. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  conversationStart?: string;
  /**
   * Indicates a messaging conversation in which the customer participated by sending at least one message
   */
  customerParticipation?: boolean;
  /**
   * Identifier(s) of division(s) associated with a conversation
   */
  divisionIds?: string[];
  /**
   * Evaluations associated with this conversation
   */
  evaluations?: AnalyticsEvaluation[];
  /**
   * External tag for the conversation
   */
  externalTag?: string;
  /**
   * The time in the future, after which this conversation would be considered inactive. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  inactivityTimeout?: string;
  /**
   * The unique identifier(s) of the knowledge base(s) used
   */
  knowledgeBaseIds?: string[];
  /**
   * The lowest estimated average MOS among all the audio streams belonging to this conversation
   */
  mediaStatsMinConversationMos?: number;
  /**
   * The lowest R-factor value among all of the audio streams belonging to this conversation
   */
  mediaStatsMinConversationRFactor?: number;
  /**
   * The original direction of the conversation
   * Allowed values: inbound, outbound
   */
  originatingDirection?: "inbound" | "outbound";
  /**
   * Indicates that the conversation originated from a public message on social media
   */
  originatingSocialMediaPublic?: boolean;
  /**
   * Participants in the conversation
   */
  participants?: AnalyticsParticipantWithoutAttributes[];
  /**
   * Resolutions associated with this conversation
   */
  resolutions?: AnalyticsResolution[];
  /**
   * Indicates whether all flow sessions were self serviced
   */
  selfServed?: boolean;
  /**
   * Surveys associated with this conversation
   */
  surveys?: AnalyticsSurvey[];
}

export interface AnalyticsConversationWithoutAttributesMultiGetResponse {
  conversations?: AnalyticsConversationWithoutAttributes[];
}

export interface AnalyticsDataRetentionResponse {
  /**
   * Date and time when the analytics data retention was set. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Date and time when the analytics data retention was last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * Analytics data retention period in days for the organization.
   */
  retentionDays?: number;
}

export interface AnalyticsEvaluation {
  /**
   * Indicates whether an assignee is applicable for the evaluation. Set to false when assignee is not applicable
   */
  assigneeApplicable?: boolean;
  /**
   * UserId of the assignee
   */
  assigneeId?: string;
  /**
   * The calibration ID used for the purpose of training evaluators
   */
  calibrationId?: string;
  /**
   * A unique identifier for an evaluation form, regardless of version
   */
  contextId?: string;
  /**
   * Whether the evaluation has been deleted
   */
  deleted?: boolean;
  /**
   * Unique identifier for the evaluation
   */
  evaluationId?: string;
  /**
   * Status of evaluation
   * Allowed values: Finished, InProgress, InReview, Pending, Retracted
   */
  evaluationStatus?: "Finished" | "InProgress" | "InReview" | "Pending" | "Retracted";
  /**
   * A unique identifier of the user who evaluated the interaction
   */
  evaluatorId?: string;
  /**
   * Specifies when an evaluation occurred. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  eventTime?: string;
  /**
   * ID of the evaluation form used
   */
  formId?: string;
  /**
   * Name of the evaluation form used
   */
  formName?: string;
  oTotalCriticalScore?: number;
  oTotalScore?: number;
  /**
   * The ID of the associated queue
   */
  queueId?: string;
  /**
   * Whether the evaluation has been released
   */
  released?: boolean;
  /**
   * Whether the evaluation has been rescored at least once
   */
  rescored?: boolean;
  /**
   * Whether the evaluation was auto submitted by the system
   */
  systemSubmitted?: boolean;
  /**
   * ID of the agent the evaluation was performed against
   */
  userId?: string;
}

export interface AnalyticsFlow {
  /**
   * Flow ending language, e.g. en-us
   */
  endingLanguage?: string;
  /**
   * The particular entry reason for this flow, e.g. an address, userId, or flowId
   */
  entryReason?: string;
  /**
   * The entry type for this flow, e.g. dnis, dialer, agent, flow, or direct
   * Allowed values: agent, direct, dnis, flow, outbound
   */
  entryType?: "agent" | "direct" | "dnis" | "flow" | "outbound";
  /**
   * The exit reason for this flow, e.g. DISCONNECT
   */
  exitReason?: string;
  /**
   * The unique identifier of this flow
   */
  flowId?: string;
  /**
   * The name of this flow at the time of flow execution
   */
  flowName?: string;
  /**
   * The type of this flow
   * Allowed values: BOT, BUSINESSPROCESS, COMMONMODULE, DIGITALBOT, EMAILSEND, INBOUNDCALL, INBOUNDCHAT, INBOUNDEMAIL, INBOUNDSHORTMESSAGE, INQUEUECALL, INQUEUEEMAIL, INQUEUESHORTMESSAGE, OUTBOUNDCALL, SECURECALL, SPEECH, SURVEYINVITE, VOICE, VOICEMAIL, VOICESURVEY, WORKFLOW, WORKITEM
   */
  flowType?: string;
  /**
   * The version of this flow
   */
  flowVersion?: string;
  /**
   * Flag indicating whether the flow issued a callback
   */
  issuedCallback?: boolean;
  /**
   * Flow outcomes
   */
  outcomes?: AnalyticsFlowOutcome[];
  /**
   * The recognition failure reason causing to exit/disconnect
   */
  recognitionFailureReason?: string;
  /**
   * Flow starting language, e.g. en-us
   */
  startingLanguage?: string;
  /**
   * The address of a flow transfer target, e.g. a phone number, an email address, or a queueId
   */
  transferTargetAddress?: string;
  /**
   * The name of a flow transfer target
   */
  transferTargetName?: string;
  /**
   * The type of transfer for flows that ended with a transfer
   */
  transferType?: string;
}

export interface AnalyticsFlowOutcome {
  /**
   * Combination of unique flow outcome identifier and its value separated by colon
   */
  flowOutcome?: string;
  /**
   * The outcome ending timestamp in ISO 8601 format. This may be null if the outcome did not succeed.
   */
  flowOutcomeEndTimestamp?: string;
  /**
   * Unique identifier of a flow outcome
   */
  flowOutcomeId?: string;
  /**
   * The outcome starting timestamp in ISO 8601 format
   */
  flowOutcomeStartTimestamp?: string;
  /**
   * Flow outcome value, e.g. SUCCESS
   */
  flowOutcomeValue?: string;
}

export interface AnalyticsMediaEndpointStat {
  /**
   * The MIME type(s) of the audio encodings used by the audio streams belonging to this endpoint
   */
  codecs?: string[];
  /**
   * The total number of packets received too late or too early, jitter queue overrun or underrun, for all audio streams belonging to this endpoint
   */
  discardedPackets?: number;
  /**
   * The total number of packets received with the same sequence number as another one recently received (window of 64 packets), for all audio streams belonging to this endpoint
   */
  duplicatePackets?: number;
  /**
   * Specifies when an event occurred. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  eventTime?: string;
  /**
   * The total number of malformed or not RTP packets, unknown payload type, or discarded probation packets for all audio streams belonging to this endpoint
   */
  invalidPackets?: number;
  /**
   * The maximum latency experienced by any audio stream belonging to this endpoint, in milliseconds
   */
  maxLatencyMs?: number;
  /**
   * The lowest estimated average MOS among all the audio streams belonging to this endpoint
   */
  minMos?: number;
  /**
   * The lowest R-factor value among all of the audio streams belonging to this endpoint
   */
  minRFactor?: number;
  /**
   * The total number of packets for which there was no room in the jitter queue when it was received, for all audio streams belonging to this endpoint (also counted in discarded)
   */
  overrunPackets?: number;
  /**
   * The total number of packets received for all audio streams belonging to this endpoint (includes invalid, duplicate, and discarded packets)
   */
  receivedPackets?: number;
  /**
   * The total number of packets received after their timestamp/seqnum has been played out, for all audio streams belonging to this endpoint (also counted in discarded)
   */
  underrunPackets?: number;
}

export interface AnalyticsParticipant {
  /**
   * List of attributes associated to this participant
   */
  attributes?: Record<string, string>;
  /**
   * External contact identifier
   */
  externalContactId?: string;
  /**
   * External organization identifier
   */
  externalOrganizationId?: string;
  /**
   * Reason for which participant flagged conversation
   * Allowed values: general
   */
  flaggedReason?: "general";
  /**
   * Unique identifier for the participant
   */
  participantId?: string;
  /**
   * A human readable name identifying the participant
   */
  participantName?: string;
  /**
   * The participant's purpose
   * Allowed values: acd, agent, api, botflow, campaign, customer, dialer, external, fax, group, inbound, ivr, manual, outbound, station, user, voicemail, voicesurveyflow, workflow
   */
  purpose?: string;
  /**
   * Flag determining if a screen recording was started or not
   */
  screenRecording?: boolean;
  /**
   * List of sessions associated to this participant
   */
  sessions?: AnalyticsSession[];
  /**
   * The team ID the user is a member of
   */
  teamId?: string;
  /**
   * Unique identifier for the user
   */
  userId?: string;
}

export interface AnalyticsParticipantWithoutAttributes {
  /**
   * External contact identifier
   */
  externalContactId?: string;
  /**
   * External organization identifier
   */
  externalOrganizationId?: string;
  /**
   * Reason for which participant flagged conversation
   * Allowed values: general
   */
  flaggedReason?: "general";
  /**
   * Unique identifier for the participant
   */
  participantId?: string;
  /**
   * A human readable name identifying the participant
   */
  participantName?: string;
  /**
   * The participant's purpose
   * Allowed values: acd, agent, api, botflow, campaign, customer, dialer, external, fax, group, inbound, ivr, manual, outbound, station, user, voicemail, voicesurveyflow, workflow
   */
  purpose?: string;
  /**
   * Flag determining if a screen recording was started or not
   */
  screenRecording?: boolean;
  /**
   * List of sessions associated to this participant
   */
  sessions?: AnalyticsSession[];
  /**
   * The team ID the user is a member of
   */
  teamId?: string;
  /**
   * Unique identifier for the user
   */
  userId?: string;
}

export interface AnalyticsProperty {
  /**
   * User-defined rather than intrinsic system-observed values. These are tagged onto segments by other components within PureCloud or by API users directly.  This is the name of the user-defined property.
   */
  property?: string;
  /**
   * Indicates what the data type is (e.g. integer vs string) and therefore how to evaluate what would constitute a match
   * Allowed values: bool, integer, real, date, string, uuid
   */
  propertyType?: "bool" | "integer" | "real" | "date" | "string" | "uuid";
  /**
   * What property value to match against
   */
  value?: string;
}

export interface AnalyticsProposedAgent {
  /**
   * Proposed agent rank for this conversation from predictive routing (lower is better)
   */
  agentRank?: number;
  /**
   * Unique identifier for the agent that was proposed by predictive routing
   */
  proposedAgentId?: string;
}

export interface AnalyticsQueryAggregation {
  /**
   * For use with termFrequency aggregations
   */
  dimension?: string;
  /**
   * For use with numericRange aggregations
   */
  metric?: string;
  /**
   * For use with numericRange aggregations
   */
  ranges?: AggregationRange[];
  /**
   * For use with termFrequency aggregations
   */
  size?: number;
  /**
   * Optional type, can usually be inferred
   * Allowed values: termFrequency, numericRange
   */
  type?: "termFrequency" | "numericRange";
}

export interface AnalyticsReportingSettings {
  /**
   * Indicates whether PII data is masked in My Interaction export and the Analytics/Reporting UI
   */
  myInteractionsPiiMaskingEnabled?: boolean;
  /**
   * Indication of whether or not personal data is masked in data export and the Analytics/Reporting UI
   */
  piiMaskingEnabled?: boolean;
  /**
   * Indication of whether or not to obfuscate export data from the Queue Agent Details view based on User ACL
   */
  queueAgentAccessObfuscation?: boolean;
}

export interface AnalyticsResolution {
  /**
   * Specifies when an event occurred. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  eventTime?: string;
  nNextContactAvoided?: number;
  /**
   * The ID of the last queue on which the conversation was handled.
   */
  queueId?: string;
  /**
   * The ID of the last user who handled the conversation.
   */
  userId?: string;
}

export interface AnalyticsRoutingStatusRecord {
  /**
   * The end time of the record. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endTime?: string;
  /**
   * The user's ACD routing status
   * Allowed values: OFF_QUEUE, IDLE, INTERACTING, NOT_RESPONDING, COMMUNICATING
   */
  routingStatus?: "OFF_QUEUE" | "IDLE" | "INTERACTING" | "NOT_RESPONDING" | "COMMUNICATING";
  /**
   * The start time of the record. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startTime?: string;
}

export interface AnalyticsScoredAgent {
  /**
   * Assigned agent score for this conversation (0 - 100, higher being better)
   */
  agentScore?: number;
  /**
   * Unique identifier for the agent that was scored for this conversation
   */
  scoredAgentId?: string;
}

export interface AnalyticsSession {
  /**
   * ID(s) of Skill(s) that are active on the conversation
   */
  activeSkillIds?: string[];
  /**
   * Marker for an agent that skipped after call work
   */
  acwSkipped?: boolean;
  /**
   * The address that initiated an action
   */
  addressFrom?: string;
  /**
   * The email address for the participant on the other side of the email conversation
   */
  addressOther?: string;
  /**
   * The email address for the participant on this side of the email conversation
   */
  addressSelf?: string;
  /**
   * The address receiving an action
   */
  addressTo?: string;
  /**
   * Unique identifier of the active virtual agent assistant
   */
  agentAssistantId?: string;
  /**
   * Bullseye ring of the targeted agent
   */
  agentBullseyeRing?: number;
  /**
   * Conditional group routing agent groups
   */
  agentGroups?: AnalyticsAgentGroup[];
  /**
   * Flag indicating an agent-owned callback
   */
  agentOwned?: boolean;
  /**
   * Automatic Number Identification (caller's number)
   */
  ani?: string;
  /**
   * ID of the user that manually assigned a conversation
   */
  assignerId?: string;
  /**
   * Flag that indicates that the identity of the customer has been asserted as verified by the provider.
   */
  authenticated?: boolean;
  /**
   * The participantId being barged in on (if someone (e.g. an agent) is being barged in on, this would correspond to one of the other participantIds present in the conversation)
   */
  bargedParticipantId?: string;
  /**
   * Blind carbon copy email address(es)
   */
  bcc?: string[];
  /**
   * Callback phone number(s)
   */
  callbackNumbers?: string[];
  /**
   * Scheduled callback date/time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  callbackScheduledTime?: string;
  /**
   * The name of the user requesting a call back
   */
  callbackUserName?: string;
  /**
   * Carbon copy email address(es)
   */
  cc?: string[];
  /**
   * Flag that indicates that the conversation has been cleared by the customer
   */
  cleared?: boolean;
  /**
   * The participantId being coached (if someone (e.g. an agent) is being coached, this would correspond to one of the other participantIds present in the conversation)
   */
  coachedParticipantId?: string;
  /**
   * Describes side of the cobrowse (sharer or viewer)
   */
  cobrowseRole?: string;
  /**
   * A unique identifier for a Genesys Cloud cobrowse room
   */
  cobrowseRoomId?: string;
  /**
   * Flag that indicates that the push delivery mechanism was used
   */
  deliveryPushed?: boolean;
  /**
   * The email or SMS delivery status
   * Allowed values: DeliveryFailed, DeliveryPushed, DeliverySuccess, Failed, Published, Queued, Read, Received, Sent
   */
  deliveryStatus?: "DeliveryFailed" | "DeliveryPushed" | "DeliverySuccess" | "Failed" | "Published" | "Queued" | "Read" | "Received" | "Sent";
  /**
   * Date and time of the most recent delivery status change. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  deliveryStatusChangeDate?: string;
  /**
   * Destination address(es) of transfers or consults
   */
  destinationAddresses?: string[];
  /**
   * Absolute time when the speech ended. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  detectedSpeechEnd?: string;
  /**
   * Absolute time when the speech started. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  detectedSpeechStart?: string;
  /**
   * The direction of the communication
   * Allowed values: inbound, outbound
   */
  direction?: "inbound" | "outbound";
  /**
   * (Dialer) Analyzer (for example speech.person)
   */
  dispositionAnalyzer?: string;
  /**
   * (Dialer) Result of the analysis (for example disposition.classification.callable.machine)
   */
  dispositionName?: string;
  /**
   * Dialed number identification service (number dialed by the calling party)
   */
  dnis?: string;
  /**
   * Unique identifier of the edge device
   */
  edgeId?: string;
  /**
   * Number of eligible agents for each predictive routing attempt
   */
  eligibleAgentCounts?: number[];
  /**
   * Open Messaging engagement source type
   * Allowed values: AppleMessagesForBusiness, Discord, Email, Facebook, FacebookMessenger, Glassdoor, GoogleBusinessProfile, Instagram, KakaoTalk, Line, LinkedIn, MicrosoftTeams, MobileChat, Other, QQ, Reddit, ServiceNow, SFDC, SMS, Snapchat, Telegram, Threads, Trustpilot, Unspecified, Viber, WebChat, WeChat, Weibo, WhatsApp, X, Yelp, YouTube, Zendesk, OpenMessaging
   */
  engagementSource?: string;
  /**
   * Error code description extracted from the first disconnectReason
   */
  errorCodeDescription?: string;
  /**
   * Extended delivery status
   */
  extendedDeliveryStatus?: string;
  /**
   * IVR flow execution associated with this session
   */
  flow?: AnalyticsFlow;
  /**
   * Type of flow in that occurred when entering ACD.
   */
  flowInType?: string;
  /**
   * Type of flow out that occurred when emitting tFlowOut.
   */
  flowOutType?: string;
  /**
   * Identifier of the journey action.
   */
  journeyActionId?: string;
  /**
   * Identifier of the journey action map that triggered the action.
   */
  journeyActionMapId?: string;
  /**
   * Version of the journey action map that triggered the action.
   */
  journeyActionMapVersion?: number;
  /**
   * Primary identifier of the journey customer in the source where the activities originate from.
   */
  journeyCustomerId?: string;
  /**
   * Type of primary identifier of the journey customer (e.g. cookie).
   */
  journeyCustomerIdType?: string;
  /**
   * Unique identifier of the journey session.
   */
  journeyCustomerSessionId?: string;
  /**
   * Type or category of journey sessions (e.g. web, ticket, delivery, atm).
   */
  journeyCustomerSessionIdType?: string;
  /**
   * Media bridge ID for the conference session consistent across all participants
   */
  mediaBridgeId?: string;
  /**
   * Count of any media (images, files, etc) included in this session
   */
  mediaCount?: number;
  /**
   * MediaEndpointStats associated with this session
   */
  mediaEndpointStats?: AnalyticsMediaEndpointStat[];
  /**
   * The session media type
   * Allowed values: callback, chat, cobrowse, email, internalmessage, message, screenmonitoring, screenshare, unknown, video, voice
   */
  mediaType?: "callback" | "chat" | "cobrowse" | "email" | "internalmessage" | "message" | "screenmonitoring" | "screenshare" | "unknown" | "video" | "voice";
  /**
   * Message type for messaging services. E.g.: sms, facebook, twitter, line
   */
  messageType?: string;
  /**
   * List of metrics for this session
   */
  metrics?: AnalyticsSessionMetric[];
  /**
   * The participantId being monitored (if someone (e.g. an agent) is being monitored, this would correspond to one of the other participantIds present in the conversation)
   */
  monitoredParticipantId?: string;
  /**
   * (Dialer) Unique identifier of the outbound campaign
   */
  outboundCampaignId?: string;
  /**
   * (Dialer) Unique identifier of the contact
   */
  outboundContactId?: string;
  /**
   * (Dialer) Unique identifier of the contact list that this contact belongs to
   */
  outboundContactListId?: string;
  /**
   * This identifies pairs of related sessions on a conversation. E.g. an external session’s peerId will be the session that the call originally connected to, e.g. if an IVR was dialed, the IVR session, which will also have the external session’s ID as its peer. After that point, any transfers of that session to other internal components (acd, agent, etc.) will all spawn new sessions whose peerIds point back to that original external session.
   */
  peerId?: string;
  /**
   * Proposed agents
   */
  proposedAgents?: AnalyticsProposedAgent[];
  /**
   * The original voice protocol call ID, e.g. a SIP call ID
   */
  protocolCallId?: string;
  /**
   * The source provider for the communication.
   */
  provider?: string;
  /**
   * Flag determining if an audio recording was started or not
   */
  recording?: boolean;
  /**
   * Name, phone number, or email address of the remote party.
   */
  remote?: string;
  /**
   * Unique identifier for the remote party
   */
  remoteNameDisplayable?: string;
  /**
   * ID(s) of Skill(s) that have been removed by bullseye routing
   */
  removedSkillIds?: string[];
  /**
   * Routing type(s) for requested/attempted routing methods.
   */
  requestedRoutings?: string[];
  /**
   * Unique identifier for the room
   */
  roomId?: string;
  /**
   * Routing ring for bullseye or preferred agent routing
   */
  routingRing?: number;
  /**
   * Routing rule for preferred, conditional and predictive routing type
   */
  routingRule?: string;
  /**
   * Routing rule type
   * Allowed values: Bullseye, Conditional, Predictive, Preferred
   */
  routingRuleType?: "Bullseye" | "Conditional" | "Predictive" | "Preferred";
  /**
   * The user ID for the participant who is being screen monitored.
   */
  screenMonitoredUserId?: string;
  /**
   * Direct screen share address
   */
  screenShareAddressSelf?: string;
  /**
   * A unique identifier for a Genesys Cloud screen share room
   */
  screenShareRoomId?: string;
  /**
   * A unique identifier for a script
   */
  scriptId?: string;
  /**
   * List of segments for this session
   */
  segments?: AnalyticsConversationSegment[];
  /**
   * Selected agent ID
   */
  selectedAgentId?: string;
  /**
   * Selected agent GPR rank
   */
  selectedAgentRank?: number;
  /**
   * Dialed number for the current session; this can be different from dnis, e.g. if the call was transferred
   */
  sessionDnis?: string;
  /**
   * The unique identifier of this session
   */
  sessionId?: string;
  /**
   * Flag determining if screen share is started or not (true/false)
   */
  sharingScreen?: boolean;
  /**
   * Unique identifier for the skill requested for an interaction
   */
  skillExpressionId?: string;
  /**
   * (Dialer) Whether the agent can skip the dialer contact
   */
  skipEnabled?: boolean;
  /**
   * Whether or not the conversation included a snippet being recorded.
   */
  snippetRecording?: boolean;
  /**
   * The number of seconds before Genesys Cloud begins the call for a call back (0 disables automatic calling)
   */
  timeoutSeconds?: number;
  /**
   * Complete routing method
   * Allowed values: Bullseye, Conditional, Direct, Last, Manual, Predictive, Preferred, Standard, Vip
   */
  usedRouting?: "Bullseye" | "Conditional" | "Direct" | "Last" | "Manual" | "Predictive" | "Preferred" | "Standard" | "Vip";
  /**
   * Direct Video address
   */
  videoAddressSelf?: string;
  /**
   * A unique identifier for a Genesys Cloud video room
   */
  videoRoomId?: string;
  /**
   * Number of waiting interactions for each predictive routing attempt
   */
  waitingInteractionCounts?: number[];
}

export interface AnalyticsSessionMetric {
  /**
   * Metric emission date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  emitDate?: string;
  /**
   * Unique name of this metric
   */
  name?: string;
  /**
   * The metric value
   */
  value?: number;
}

export interface AnalyticsSurvey {
  /**
   * Specifies when an event occurred. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  eventTime?: string;
  oSurveyTotalScore?: number;
  /**
   * The ID of the associated queue
   */
  queueId?: string;
  /**
   * Completion datetime of the survey in ISO 8601 format
   */
  surveyCompletedDate?: string;
  /**
   * Unique identifier for the survey form, regardless of version
   */
  surveyFormContextId?: string;
  /**
   * ID of the survey form used
   */
  surveyFormId?: string;
  /**
   * Name of the survey form used
   */
  surveyFormName?: string;
  /**
   * ID of the survey
   */
  surveyId?: string;
  /**
   * Whether the survey was completed with any required questions unanswered.
   */
  surveyPartialResponse?: boolean;
  /**
   * Score of the survey used with NPS
   */
  surveyPromoterScore?: number;
  /**
   * The status of the survey
   */
  surveyStatus?: string;
  /**
   * The type of the survey
   * Allowed values: Web, Voice, Message
   */
  surveyType?: "Web" | "Voice" | "Message";
  /**
   * ID of the agent the survey was performed against
   */
  userId?: string;
}

export interface AnalyticsUserDetail {
  /**
   * The presence records for the user
   */
  primaryPresence?: AnalyticsUserPresenceRecord[];
  /**
   * The ACD routing status records for the user
   */
  routingStatus?: AnalyticsRoutingStatusRecord[];
  /**
   * The identifier for the user
   */
  userId?: string;
}

export interface AnalyticsUserDetailsAsyncQueryResponse {
  /**
   * Optional cursor to indicate where to resume the results
   */
  cursor?: string;
  /**
   * Data available up to at least this datetime. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dataAvailabilityDate?: string;
  userDetails?: AnalyticsUserDetail[];
}

export interface AnalyticsUserDetailsQueryResponse {
  aggregations?: AggregationResult[];
  totalHits?: number;
  userDetails?: AnalyticsUserDetail[];
}

export interface AnalyticsUserPresenceRecord {
  /**
   * The end time of the record. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endTime?: string;
  /**
   * The identifier for the user's organization presence
   */
  organizationPresenceId?: string;
  /**
   * The start time of the record. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startTime?: string;
  /**
   * The user's system presence
   * Allowed values: AVAILABLE, AWAY, BUSY, OFFLINE, IDLE, ON_QUEUE, MEAL, TRAINING, MEETING, BREAK
   */
  systemPresence?: "AVAILABLE" | "AWAY" | "BUSY" | "OFFLINE" | "IDLE" | "ON_QUEUE" | "MEAL" | "TRAINING" | "MEETING" | "BREAK";
}

export interface AsyncConversationQuery {
  /**
   * Filters that target conversation-level data
   */
  conversationFilters?: ConversationDetailQueryFilter[];
  /**
   * Filters that target evaluations
   */
  evaluationFilters?: EvaluationDetailQueryFilter[];
  /**
   * Specifies the date and time range of data being queried. Results will include all conversations that had activity during the interval. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * Specify number of results to be returned
   */
  limit?: number;
  /**
   * Sort the result set in ascending/descending order. Default is ascending
   * Allowed values: asc, desc, unordered
   */
  order?: "asc" | "desc" | "unordered";
  /**
   * Specify which data element within the result set to use for sorting. The options  to use as a basis for sorting the results: conversationStart, segmentStart, and segmentEnd. If not specified, the default is conversationStart
   * Allowed values: conversationStart, conversationEnd, segmentStart, segmentEnd
   */
  orderBy?: "conversationStart" | "conversationEnd" | "segmentStart" | "segmentEnd";
  /**
   * Filters that target resolutions
   */
  resolutionFilters?: ResolutionDetailQueryFilter[];
  /**
   * Filters that target individual segments within a conversation
   */
  segmentFilters?: SegmentDetailQueryFilter[];
  /**
   * Add a filter to only include conversations that started after the beginning of the interval start date (UTC)
   */
  startOfDayIntervalMatching?: boolean;
  /**
   * Filters that target surveys
   */
  surveyFilters?: SurveyDetailQueryFilter[];
}

export interface AsyncQueryResponse {
  /**
   * Unique identifier for the async query execution. Can be used to check the status of the query and retrieve results.
   */
  jobId?: string;
}

export interface AsyncQueryStatus {
  /**
   * The time at which the query completed. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  completionDate?: string;
  /**
   * The error associated with the current query, if the state is FAILED
   */
  errorMessage?: string;
  /**
   * The time at which results for this query will expire. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  expirationDate?: string;
  /**
   * The current state of the asynchronous query
   * Allowed values: QUEUED, PENDING, FAILED, CANCELLED, FULFILLED, EXPIRED
   */
  state?: "QUEUED" | "PENDING" | "FAILED" | "CANCELLED" | "FULFILLED" | "EXPIRED";
  /**
   * The time at which the query was submitted. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  submissionDate?: string;
}

export interface AsyncUserDetailsQuery {
  /**
   * Specifies the date and time range of data being queried. Conversations MUST have started within this time range to potentially be included within the result set. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * Specify number of results to be returned
   */
  limit?: number;
  /**
   * Sort the result set in ascending/descending order. Default is ascending
   * Allowed values: asc, desc, unordered
   */
  order?: "asc" | "desc" | "unordered";
  /**
   * Filters that target system and organization presence-level data
   */
  presenceFilters?: PresenceDetailQueryFilter[];
  /**
   * Filters that target agent routing status-level data
   */
  routingStatusFilters?: RoutingStatusDetailQueryFilter[];
  /**
   * Filters that target the users to retrieve data for
   */
  userFilters?: UserDetailQueryFilter[];
}

export interface BotAggregateDataContainer {
  data?: StatisticalResponse[];
  /**
   * A mapping from dimension to value
   */
  group?: Record<string, string>;
}

export interface BotAggregateQueryClause {
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates: BotAggregateQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface BotAggregateQueryFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: BotAggregateQueryClause[];
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates?: BotAggregateQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface BotAggregateQueryPredicate {
  /**
   * Left hand side for dimension predicates
   * Allowed values: askActionId, askActionResult, askActionType, botFinalIntent, botFlowSubType, botFlowType, botId, botIntent, botName, botProduct, botProvider, botRecognitionFailureReason, botResult, botSessionId, botSlot, botSlotMechanism, botVersion, conversationId, externalContactId, intermediateIntentName, knowledgeBaseId, languageCode, lastActionId, lastInputActionId, mediaType, messageType, previewMode, selfServed
   */
  dimension?: string;
  /**
   * Optional operator, default is matches
   * Allowed values: matches, exists, notExists
   */
  operator?: "matches" | "exists" | "notExists";
  /**
   * Right hand side for dimension predicates
   */
  range?: NumericRange;
  /**
   * Optional type, can usually be inferred
   * Allowed values: dimension, property, metric
   */
  type?: "dimension" | "property" | "metric";
  /**
   * Right hand side for dimension predicates
   */
  value?: string;
}

export interface BotAggregateQueryResponse {
  results?: BotAggregateDataContainer[];
}

export interface BotAggregationQuery {
  /**
   * Dimension to use as the alternative timestamp for data in the aggregate.  Choosing "eventTime" uses the actual time of the data event.
   * Allowed values: eventTime
   */
  alternateTimeDimension?: "eventTime";
  /**
   * Behaves like a SQL WHERE clause. This is ANDed with the interval parameter. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: BotAggregateQueryFilter;
  /**
   * Flattens any multivalued dimensions used in response groups (e.g. ['a','b','c']->'a,b,c')
   */
  flattenMultivaluedDimensions?: boolean;
  /**
   * Granularity aggregates metrics into subpartitions within the time interval specified. The default granularity is the same duration as the interval. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  granularity?: string;
  /**
   * Behaves like a SQL GROUPBY. Allows for multiple levels of grouping as a list of dimensions. Partitions resulting aggregate computations into distinct named subgroups rather than across the entire result set as if it were one group.
   */
  groupBy?: string[];
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * How many results you want in an ordered list. Only applicable for topN/bottomN query type.
   */
  limit?: number;
  /**
   * Behaves like a SQL SELECT clause. Only named metrics will be retrieved.
   */
  metrics: string[];
  /**
   * Query type to use. Use groupBy for all matching results, and topN/bottomN for N results ordered by the sortMetric. Default is groupBy.
   * Allowed values: bottomN, groupBy, topN
   */
  queryType?: "bottomN" | "groupBy" | "topN";
  /**
   * Required when requesting multiple metrics. Only applicable for topN/bottomN query type.
   */
  sortMetric?: BotAggregationSort;
  /**
   * Time zone context used to calculate response intervals (this allows resolving DST changes). The interval offset is used even when timeZone is specified. Default is UTC. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Custom derived metric views
   */
  views?: BotAggregationView[];
}

export interface BotAggregationSort {
  /**
   * Aggregation function used for the sort metric.
   * Allowed values: average, count, max, min, sum
   */
  function: "average" | "count" | "max" | "min" | "sum";
  /**
   * Name of the metric used for sorting values.
   * Allowed values: nBotSessionTurns, nBotSessions, oBotIntent, oBotSessionCollection, oBotSessionCollectionSelfServed, oBotSessionQuery, oBotSessionQuerySelfServed, oBotSessionTurn, oBotSlot, tBotDisconnect, tBotExit, tBotRecognitionFailure, tBotSession
   */
  name: string;
}

export interface BotAggregationView {
  /**
   * Type of view you wish to create
   * Allowed values: rangeBound
   */
  function: "rangeBound";
  /**
   * A unique name for this view. Must be distinct from other views and built-in metric names.
   */
  name: string;
  /**
   * Range of numbers for slicing up data
   */
  range?: AggregationRange;
  /**
   * Target metric name
   * Allowed values: nBotSessionTurns, nBotSessions, oBotIntent, oBotSessionCollection, oBotSessionCollectionSelfServed, oBotSessionQuery, oBotSessionQuerySelfServed, oBotSessionTurn, oBotSlot, tBotDisconnect, tBotExit, tBotRecognitionFailure, tBotSession
   */
  target: string;
}

export interface BotAsyncAggregateQueryResponse {
  /**
   * Cursor token to retrieve next page
   */
  cursor?: string;
  results?: BotAggregateDataContainer[];
}

export interface BotAsyncAggregationQuery {
  /**
   * Dimension to use as the alternative timestamp for data in the aggregate.  Choosing "eventTime" uses the actual time of the data event.
   * Allowed values: eventTime
   */
  alternateTimeDimension?: "eventTime";
  /**
   * Behaves like a SQL WHERE clause. This is ANDed with the interval parameter. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: BotAggregateQueryFilter;
  /**
   * Flattens any multivalued dimensions used in response groups (e.g. ['a','b','c']->'a,b,c')
   */
  flattenMultivaluedDimensions?: boolean;
  /**
   * Granularity aggregates metrics into subpartitions within the time interval specified. The default granularity is the same duration as the interval. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  granularity?: string;
  /**
   * Behaves like a SQL GROUPBY. Allows for multiple levels of grouping as a list of dimensions. Partitions resulting aggregate computations into distinct named subgroups rather than across the entire result set as if it were one group.
   */
  groupBy?: string[];
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * How many results you want in an ordered list. Only applicable for topN/bottomN query type.
   */
  limit?: number;
  /**
   * Behaves like a SQL SELECT clause. Only named metrics will be retrieved.
   */
  metrics: string[];
  /**
   * The number of results per page
   */
  pageSize?: number;
  /**
   * Query type to use. Use groupBy for all matching results, and topN/bottomN for N results ordered by the sortMetric. Default is groupBy.
   * Allowed values: bottomN, groupBy, topN
   */
  queryType?: "bottomN" | "groupBy" | "topN";
  /**
   * Required when requesting multiple metrics. Only applicable for topN/bottomN query type.
   */
  sortMetric?: BotAggregationSort;
  /**
   * Time zone context used to calculate response intervals (this allows resolving DST changes). The interval offset is used even when timeZone is specified. Default is UTC. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Custom derived metric views
   */
  views?: BotAggregationView[];
}

/**
 * Channel information relevant to a bot flow.
 */
export interface BotChannel {
  /**
   * The input modes for the channel.
   */
  inputModes: string[];
  /**
   * The name of the channel.
   * Allowed values: Chat, Call, Messaging
   */
  name: "Chat" | "Call" | "Messaging";
  /**
   * The output modes for the channel.
   */
  outputModes: string[];
  /**
   * Information about the end user agent calling the bot flow.
   */
  userAgent: TextBotUserAgent;
}

export interface BotFlowSession {
  /**
   * The reason for session termination.
   * Allowed values: Unknown, ExitRequestedByUser, ExitRequestedByBot, ExitError, ExitRecognitionFailure, DisconnectRequestedByUser, DisconnectRequestedByBot, DisconnectSessionExpired, DisconnectError, DisconnectRecognitionFailure, TransferToACD, TransferToUser, TransferToGroup, TransferToNumber, TransferToUserVoicemail, TransferToGroupVoicemail, TransferToACDVoicemail
   */
  botResult?: string;
  /**
   * The category of result for the session.
   * Allowed values: Unknown, UserExit, BotExit, Error, RecognitionFailure, UserDisconnect, BotDisconnect, SessionExpired, Transfer
   */
  botResultCategory?: "Unknown" | "UserExit" | "BotExit" | "Error" | "RecognitionFailure" | "UserDisconnect" | "BotDisconnect" | "SessionExpired" | "Transfer";
  /**
   * Channel-specific information that describes the message channel/provider.
   */
  channel?: BotChannel;
  /**
   * The conversation details, across potentially multiple Bot Flow sessions.
   */
  conversation?: AddressableEntityRef;
  /**
   * Timestamp indicating when the session was completed. Note: The 'interval' query param uses this timestamp to filter the output. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCompleted?: string;
  /**
   * Timestamp indicating when the session was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * The language of the session at the time the session ended
   */
  endLanguage?: string;
  /**
   * The flow associated to this bot session.
   */
  flow?: Entity;
  /**
   * The ID of the bot session.
   */
  id?: string;
  /**
   * The initial language of operation for the session.
   */
  language?: string;
}

export interface CaseManagementAggregateDataContainer {
  data?: StatisticalResponse[];
  /**
   * A mapping from dimension to value
   */
  group?: Record<string, string>;
}

export interface CaseManagementAggregateQueryClause {
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates: CaseManagementAggregateQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface CaseManagementAggregateQueryFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: CaseManagementAggregateQueryClause[];
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates?: CaseManagementAggregateQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface CaseManagementAggregateQueryPredicate {
  /**
   * Left hand side for dimension predicates
   * Allowed values: associationType, caseId, caseplanId, conversationId, customerIntentId, divisionId, ownerId, priority, stageId, status, stepId, workitemId
   */
  dimension?: "associationType" | "caseId" | "caseplanId" | "conversationId" | "customerIntentId" | "divisionId" | "ownerId" | "priority" | "stageId" | "status" | "stepId" | "workitemId";
  /**
   * Optional operator, default is matches
   * Allowed values: matches, exists, notExists
   */
  operator?: "matches" | "exists" | "notExists";
  /**
   * Right hand side for dimension predicates
   */
  range?: NumericRange;
  /**
   * Optional type, can usually be inferred
   * Allowed values: dimension, property, metric
   */
  type?: "dimension" | "property" | "metric";
  /**
   * Right hand side for dimension predicates
   */
  value?: string;
}

export interface CaseManagementAggregateQueryResponse {
  results?: CaseManagementAggregateDataContainer[];
}

export interface CaseManagementAggregationQuery {
  /**
   * Dimension to use as the alternative timestamp for data in the aggregate.  Choosing "eventTime" uses the actual time of the data event.
   * Allowed values: eventTime
   */
  alternateTimeDimension?: "eventTime";
  /**
   * Behaves like a SQL WHERE clause. This is ANDed with the interval parameter. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: CaseManagementAggregateQueryFilter;
  /**
   * Flattens any multivalued dimensions used in response groups (e.g. ['a','b','c']->'a,b,c')
   */
  flattenMultivaluedDimensions?: boolean;
  /**
   * Granularity aggregates metrics into subpartitions within the time interval specified. The default granularity is the same duration as the interval. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  granularity?: string;
  /**
   * Behaves like a SQL GROUPBY. Allows for multiple levels of grouping as a list of dimensions. Partitions resulting aggregate computations into distinct named subgroups rather than across the entire result set as if it were one group.
   */
  groupBy?: string[];
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * Behaves like a SQL SELECT clause. Only named metrics will be retrieved.
   */
  metrics: string[];
  /**
   * Time zone context used to calculate response intervals (this allows resolving DST changes). The interval offset is used even when timeZone is specified. Default is UTC. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Custom derived metric views
   */
  views?: CaseManagementAggregationView[];
}

export interface CaseManagementAggregationView {
  /**
   * Type of view you wish to create
   * Allowed values: rangeBound
   */
  function: "rangeBound";
  /**
   * A unique name for this view. Must be distinct from other views and built-in metric names.
   */
  name: string;
  /**
   * Range of numbers for slicing up data
   */
  range?: AggregationRange;
  /**
   * Target metric name
   * Allowed values: nCaseAssociationsCreated, nCasesDeleted, nCasesOpened, nCasesOverSla, nCasesPurged, nCasesStatusChanged, nCasesTerminated, oCasesServiceLevel, tCasesResolved, tCasesStatus
   */
  target: "nCaseAssociationsCreated" | "nCasesDeleted" | "nCasesOpened" | "nCasesOverSla" | "nCasesPurged" | "nCasesStatusChanged" | "nCasesTerminated" | "oCasesServiceLevel" | "tCasesResolved" | "tCasesStatus";
}

export interface CaseManagementAsyncAggregateQueryResponse {
  /**
   * Cursor token to retrieve next page
   */
  cursor?: string;
  results?: CaseManagementAggregateDataContainer[];
}

export interface CaseManagementAsyncAggregationQuery {
  /**
   * Dimension to use as the alternative timestamp for data in the aggregate.  Choosing "eventTime" uses the actual time of the data event.
   * Allowed values: eventTime
   */
  alternateTimeDimension?: "eventTime";
  /**
   * Behaves like a SQL WHERE clause. This is ANDed with the interval parameter. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: CaseManagementAggregateQueryFilter;
  /**
   * Flattens any multivalued dimensions used in response groups (e.g. ['a','b','c']->'a,b,c')
   */
  flattenMultivaluedDimensions?: boolean;
  /**
   * Granularity aggregates metrics into subpartitions within the time interval specified. The default granularity is the same duration as the interval. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  granularity?: string;
  /**
   * Behaves like a SQL GROUPBY. Allows for multiple levels of grouping as a list of dimensions. Partitions resulting aggregate computations into distinct named subgroups rather than across the entire result set as if it were one group.
   */
  groupBy?: string[];
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * Behaves like a SQL SELECT clause. Only named metrics will be retrieved.
   */
  metrics: string[];
  /**
   * The number of results per page
   */
  pageSize?: number;
  /**
   * Time zone context used to calculate response intervals (this allows resolving DST changes). The interval offset is used even when timeZone is specified. Default is UTC. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Custom derived metric views
   */
  views?: CaseManagementAggregationView[];
}

export interface ChartColumn {
  /**
   * Type of column
   * Allowed values: Default, Topic, SecondaryStatus, CustomCalculation
   */
  columnType?: "Default" | "Topic" | "SecondaryStatus" | "CustomCalculation";
  /**
   * Column Id
   */
  id?: string;
}

export interface ConversationActivityData {
  /**
   * Data for metrics
   */
  data?: ConversationActivityMetricValue[];
  /**
   * Details for active entities
   */
  entities?: ConversationActivityEntityData[];
  /**
   * A mapping from grouping dimension to value
   */
  group?: Record<string, string>;
  /**
   * Flag for a truncated list of entities. If truncated, the first half of the list of entities will contain the oldest entities and the second half the newest entities.
   */
  truncated?: boolean;
}

export interface ConversationActivityEntityData {
  /**
   * Active routing method
   * Allowed values: Bullseye, Conditional, Direct, Last, Manual, Predictive, Preferred, Standard, Vip
   */
  activeRouting?: "Bullseye" | "Conditional" | "Direct" | "Last" | "Manual" | "Predictive" | "Preferred" | "Standard" | "Vip";
  /**
   * The time at which the activity was observed. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  activityDate: string;
  /**
   * The address that initiated an action
   */
  addressFrom?: string;
  /**
   * The address receiving an action
   */
  addressTo?: string;
  /**
   * Automatic Number Identification (caller's number)
   */
  ani?: string;
  /**
   * Unique identifier for the conversation
   */
  conversationId?: string;
  /**
   * Session media type that was converted from in case of a media type conversion
   */
  convertedFrom?: string;
  /**
   * Session media type that was converted to in case of a media type conversion
   */
  convertedTo?: string;
  /**
   * The direction of the communication
   * Allowed values: inbound, outbound
   */
  direction?: "inbound" | "outbound";
  /**
   * Dialed number identification service (number dialed by the calling party)
   */
  dnis?: string;
  /**
   * The session media type
   * Allowed values: callback, chat, cobrowse, email, internalmessage, message, screenmonitoring, screenshare, unknown, video, voice
   */
  mediaType?: "callback" | "chat" | "cobrowse" | "email" | "internalmessage" | "message" | "screenmonitoring" | "screenshare" | "unknown" | "video" | "voice";
  /**
   * Activity metric
   * Allowed values: oAlerting, oInteracting, oLongestInteracting, oLongestWaiting, oWaiting
   */
  metric?: "oAlerting" | "oInteracting" | "oLongestInteracting" | "oLongestWaiting" | "oWaiting";
  /**
   * A human readable name identifying the participant
   */
  participantName?: string;
  /**
   * Queue identifier
   */
  queueId?: string;
  /**
   * Unique identifier for the language requested for an interaction
   */
  requestedLanguageId?: string;
  /**
   * Unique identifier(s) for skill(s) requested for an interaction
   */
  requestedRoutingSkillIds?: string[];
  /**
   * Routing type(s) for requested/attempted routing methods.
   */
  requestedRoutings?: string[];
  /**
   * Routing priority for the current interaction
   */
  routingPriority?: number;
  /**
   * Scored agents
   */
  scoredAgents?: ConversationActivityScoredAgent[];
  /**
   * The unique identifier of this session
   */
  sessionId?: string;
  /**
   * The team ID the user is a member of
   */
  teamId?: string;
  /**
   * Complete routing method
   * Allowed values: Bullseye, Conditional, Direct, Last, Manual, Predictive, Preferred, Standard, Vip
   */
  usedRouting?: "Bullseye" | "Conditional" | "Direct" | "Last" | "Manual" | "Predictive" | "Preferred" | "Standard" | "Vip";
  /**
   * Unique identifier for the user
   */
  userId?: string;
}

export interface ConversationActivityMetricValue {
  /**
   * Calculated metric value
   */
  calculatedMetricValue?: number;
  /**
   * Metric count
   */
  count?: number;
  /**
   * Entity ids for matching entities if details were requested
   */
  entityIds?: string[];
  /**
   * Metric
   * Allowed values: oAlerting, oInteracting, oLongestInteracting, oLongestWaiting, oWaiting
   */
  metric?: "oAlerting" | "oInteracting" | "oLongestInteracting" | "oLongestWaiting" | "oWaiting";
  /**
   * Metric qualifier
   */
  qualifier?: string;
}

export interface ConversationActivityQuery {
  /**
   * Filter to return a subset of observations. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: ConversationActivityQueryFilter;
  /**
   * Dimension(s) to group by
   */
  groupBy: string[];
  /**
   * List of requested metrics
   */
  metrics: ConversationActivityQueryMetric[];
  /**
   * Sort the result set in ascending/descending order. Default is ascending
   * Allowed values: asc, desc, unordered
   */
  order?: "asc" | "desc" | "unordered";
}

export interface ConversationActivityQueryClause {
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates: ConversationActivityQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface ConversationActivityQueryFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: ConversationActivityQueryClause[];
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates?: ConversationActivityQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface ConversationActivityQueryMetric {
  /**
   * Flag for including observation details for this metric in the response
   */
  details?: boolean;
  /**
   * The requested metric
   * Allowed values: oAlerting, oInteracting, oLongestInteracting, oLongestWaiting, oWaiting
   */
  metric: "oAlerting" | "oInteracting" | "oLongestInteracting" | "oLongestWaiting" | "oWaiting";
}

export interface ConversationActivityQueryPredicate {
  /**
   * Left hand side for dimension predicates
   * Allowed values: activeRouting, addressFrom, addressTo, agentScore, ani, conversationId, convertedFrom, convertedTo, direction, dnis, mediaType, participantName, queueId, requestedLanguageId, requestedRouting, requestedRoutingSkillId, routingPriority, scoredAgentId, sessionId, teamId, usedRouting, userId
   */
  dimension?: string;
  /**
   * Optional operator, default is matches
   * Allowed values: matches, exists, notExists
   */
  operator?: "matches" | "exists" | "notExists";
  /**
   * Optional type, can usually be inferred
   * Allowed values: dimension, property, metric
   */
  type?: "dimension" | "property" | "metric";
  /**
   * Right hand side for dimension predicates
   */
  value?: string;
}

export interface ConversationActivityResponse {
  /**
   * Dimension that is used as an entityId
   * Allowed values: activeRouting, addressFrom, addressTo, agentScore, ani, conversationId, convertedFrom, convertedTo, direction, dnis, mediaType, participantName, queueId, requestedLanguageId, requestedRouting, requestedRoutingSkillId, routingPriority, scoredAgentId, sessionId, teamId, usedRouting, userId
   */
  entityIdDimension?: string;
  /**
   * Query results
   */
  results?: ConversationActivityData[];
}

export interface ConversationActivityScoredAgent {
  /**
   * Assigned agent score for this conversation (0 - 100, higher being better)
   */
  agentScore?: number;
  /**
   * Unique identifier for the agent that was scored for this conversation
   */
  scoredAgentId?: string;
}

export interface ConversationAggregateDataContainer {
  data?: StatisticalResponse[];
  /**
   * A mapping from dimension to value
   */
  group?: Record<string, string>;
}

export interface ConversationAggregateQueryClause {
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates: ConversationAggregateQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface ConversationAggregateQueryFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: ConversationAggregateQueryClause[];
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates?: ConversationAggregateQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface ConversationAggregateQueryPredicate {
  /**
   * Left hand side for dimension predicates
   * Allowed values: activeRouting, activeSkillId, addressFrom, addressTo, agentAssistantId, agentBullseyeRing, agentOwned, agentRank, agentScore, ani, assignerId, authenticated, canonicalExternalContactId, conversationId, conversationInitiator, convertedFrom, convertedTo, customerParticipation, deliveryStatus, destinationAddress, direction, disconnectType, divisionId, dnis, edgeId, eligibleAgentCount, errorCode, extendedDeliveryStatus, externalContactId, externalMediaCount, externalOrganizationId, externalTag, firstQueue, flaggedReason, flowInType, flowOutType, groupId, interactionType, journeyActionId, journeyActionMapId, journeyActionMapVersion, journeyCustomerId, journeyCustomerIdType, journeyCustomerSessionId, journeyCustomerSessionIdType, knowledgeBaseId, mediaCount, mediaType, messageType, originatingDirection, originatingSocialMediaPublic, outboundCampaignId, outboundContactId, outboundContactListId, participantName, peerId, proposedAgentId, provider, purpose, queueId, remote, removedSkillId, requestedLanguageId, requestedRouting, requestedRoutingSkillId, roomId, routingPriority, routingRing, routingRule, routingRuleType, scoredAgentId, selectedAgentId, selectedAgentRank, selfServed, sessionDnis, sessionId, skillExpressionId, stationId, teamId, usedRouting, userId, videoPresent, waitingInteractionCount, wrapUpCode
   */
  dimension?: string;
  /**
   * Optional operator, default is matches
   * Allowed values: matches, exists, notExists
   */
  operator?: "matches" | "exists" | "notExists";
  /**
   * Right hand side for dimension predicates
   */
  range?: NumericRange;
  /**
   * Optional type, can usually be inferred
   * Allowed values: dimension, property, metric
   */
  type?: "dimension" | "property" | "metric";
  /**
   * Right hand side for dimension predicates
   */
  value?: string;
}

export interface ConversationAggregateQueryResponse {
  results?: ConversationAggregateDataContainer[];
}

export interface ConversationAggregationQuery {
  /**
   * Dimension to use as the alternative timestamp for data in the aggregate.  Choosing "eventTime" uses the actual time of the data event.
   * Allowed values: eventTime
   */
  alternateTimeDimension?: "eventTime";
  /**
   * Behaves like a SQL WHERE clause. This is ANDed with the interval parameter. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: ConversationAggregateQueryFilter;
  /**
   * Flattens any multivalued dimensions used in response groups (e.g. ['a','b','c']->'a,b,c')
   */
  flattenMultivaluedDimensions?: boolean;
  /**
   * Granularity aggregates metrics into subpartitions within the time interval specified. The default granularity is the same duration as the interval. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  granularity?: string;
  /**
   * Behaves like a SQL GROUPBY. Allows for multiple levels of grouping as a list of dimensions. Partitions resulting aggregate computations into distinct named subgroups rather than across the entire result set as if it were one group.
   */
  groupBy?: string[];
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * How many results you want in an ordered list. Only applicable for topN/bottomN query type.
   */
  limit?: number;
  /**
   * Behaves like a SQL SELECT clause. Only named metrics will be retrieved.
   */
  metrics: string[];
  /**
   * Query type to use. Use groupBy for all matching results, and topN/bottomN for N results ordered by the sortMetric. Default is groupBy.
   * Allowed values: bottomN, groupBy, topN
   */
  queryType?: "bottomN" | "groupBy" | "topN";
  /**
   * Required when requesting multiple metrics. Only applicable for topN/bottomN query type.
   */
  sortMetric?: ConversationAggregationSort;
  /**
   * Time zone context used to calculate response intervals (this allows resolving DST changes). The interval offset is used even when timeZone is specified. Default is UTC. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Custom derived metric views
   */
  views?: ConversationAggregationView[];
}

export interface ConversationAggregationSort {
  /**
   * Aggregation function used for the sort metric.
   * Allowed values: average, count, max, min, sum
   */
  function: "average" | "count" | "max" | "min" | "sum";
  /**
   * Name of the metric used for sorting values.
   * Allowed values: nAgentDeclined, nAlertExpired, nBlindTransferred, nBotInteractions, nCallbackAttempts, nCallbackOverSla, nCallbackScheduled, nCfcOffered, nCobrowseSessions, nConnected, nConsult, nConsultTransferred, nConversations, nError, nOffered, nOutbound, nOutboundAbandoned, nOutboundAttempted, nOutboundConnected, nOverSla, nStateTransitionError, nTakeover, nTransferred, oAudioMessageCount, oExternalAudioMessageCount, oExternalMediaCount, oMediaCount, oMessageCount, oMessageSegmentCount, oMessageTurn, oServiceTarget, oSkillExpressionApplications, tAbandon, tAcd, tActiveCallback, tActiveCallbackComplete, tActiveVideo, tAcw, tAgentResponseTime, tAgentVideoConnected, tAlert, tAnswered, tAverageAgentResponseTime, tAverageCustomerResponseTime, tBarging, tCallbackAbandon, tCallbackConnect, tCallbackNotReached, tCallbackVirtualWait, tCfcAbandon, tCfcAcd, tCfcAnswered, tCfcFlowOut, tCoaching, tCoachingComplete, tConnected, tContacting, tDialing, tFirstConnect, tFirstDial, tFirstEngagement, tFirstResponse, tFlowOut, tHandle, tHeld, tHeldComplete, tIvr, tMonitoring, tMonitoringComplete, tNotResponding, tPark, tParkComplete, tScreenMonitoring, tSnippetRecord, tTalk, tTalkComplete, tTransmitting, tUserResponseTime, tVoicemail
   */
  name: string;
}

export interface ConversationAggregationView {
  /**
   * Type of view you wish to create
   * Allowed values: rangeBound
   */
  function: "rangeBound";
  /**
   * A unique name for this view. Must be distinct from other views and built-in metric names.
   */
  name: string;
  /**
   * Range of numbers for slicing up data
   */
  range?: AggregationRange;
  /**
   * Target metric name
   * Allowed values: nAgentDeclined, nAlertExpired, nBlindTransferred, nBotInteractions, nCallbackAttempts, nCallbackOverSla, nCallbackScheduled, nCfcOffered, nCobrowseSessions, nConnected, nConsult, nConsultTransferred, nConversations, nError, nOffered, nOutbound, nOutboundAbandoned, nOutboundAttempted, nOutboundConnected, nOverSla, nStateTransitionError, nTakeover, nTransferred, oAudioMessageCount, oCallbackServiceLevel, oExternalAudioMessageCount, oExternalMediaCount, oMediaCount, oMessageCount, oMessageSegmentCount, oMessageTurn, oServiceLevel, oServiceTarget, oSkillExpressionApplications, tAbandon, tAcd, tActiveCallback, tActiveCallbackComplete, tActiveVideo, tAcw, tAgentResponseTime, tAgentVideoConnected, tAlert, tAnswered, tAverageAgentResponseTime, tAverageCustomerResponseTime, tBarging, tCallbackAbandon, tCallbackConnect, tCallbackNotReached, tCallbackVirtualWait, tCfcAbandon, tCfcAcd, tCfcAnswered, tCfcFlowOut, tCoaching, tCoachingComplete, tConnected, tContacting, tDialing, tFirstConnect, tFirstDial, tFirstEngagement, tFirstResponse, tFlowOut, tHandle, tHeld, tHeldComplete, tIvr, tMonitoring, tMonitoringComplete, tNotResponding, tPark, tParkComplete, tScreenMonitoring, tShortAbandon, tSnippetRecord, tTalk, tTalkComplete, tTransmitting, tUserResponseTime, tVoicemail, tWait
   */
  target: string;
}

export interface ConversationAsyncAggregateQueryResponse {
  /**
   * Cursor token to retrieve next page
   */
  cursor?: string;
  results?: ConversationAggregateDataContainer[];
}

export interface ConversationAsyncAggregationQuery {
  /**
   * Dimension to use as the alternative timestamp for data in the aggregate.  Choosing "eventTime" uses the actual time of the data event.
   * Allowed values: eventTime
   */
  alternateTimeDimension?: "eventTime";
  /**
   * Behaves like a SQL WHERE clause. This is ANDed with the interval parameter. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: ConversationAggregateQueryFilter;
  /**
   * Flattens any multivalued dimensions used in response groups (e.g. ['a','b','c']->'a,b,c')
   */
  flattenMultivaluedDimensions?: boolean;
  /**
   * Granularity aggregates metrics into subpartitions within the time interval specified. The default granularity is the same duration as the interval. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  granularity?: string;
  /**
   * Behaves like a SQL GROUPBY. Allows for multiple levels of grouping as a list of dimensions. Partitions resulting aggregate computations into distinct named subgroups rather than across the entire result set as if it were one group.
   */
  groupBy?: string[];
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * How many results you want in an ordered list. Only applicable for topN/bottomN query type.
   */
  limit?: number;
  /**
   * Behaves like a SQL SELECT clause. Only named metrics will be retrieved.
   */
  metrics: string[];
  /**
   * The number of results per page
   */
  pageSize?: number;
  /**
   * Query type to use. Use groupBy for all matching results, and topN/bottomN for N results ordered by the sortMetric. Default is groupBy.
   * Allowed values: bottomN, groupBy, topN
   */
  queryType?: "bottomN" | "groupBy" | "topN";
  /**
   * Required when requesting multiple metrics. Only applicable for topN/bottomN query type.
   */
  sortMetric?: ConversationAggregationSort;
  /**
   * Time zone context used to calculate response intervals (this allows resolving DST changes). The interval offset is used even when timeZone is specified. Default is UTC. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Custom derived metric views
   */
  views?: ConversationAggregationView[];
}

export interface ConversationDetailQueryClause {
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates: ConversationDetailQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface ConversationDetailQueryFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: ConversationDetailQueryClause[];
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates?: ConversationDetailQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface ConversationDetailQueryPredicate {
  /**
   * Left hand side for dimension predicates
   * Allowed values: accessAttribute, conversationEnd, conversationId, conversationInitiator, conversationStart, customerParticipation, divisionId, externalTag, mediaStatsMinConversationMos, originatingDirection, originatingSocialMediaPublic
   */
  dimension?: "accessAttribute" | "conversationEnd" | "conversationId" | "conversationInitiator" | "conversationStart" | "customerParticipation" | "divisionId" | "externalTag" | "mediaStatsMinConversationMos" | "originatingDirection" | "originatingSocialMediaPublic";
  /**
   * Left hand side for metric predicates
   * Allowed values: nAgentDeclined, nAlertExpired, nBlindTransferred, nBotInteractions, nCallbackAttempts, nCallbackOverSla, nCallbackScheduled, nCfcOffered, nCobrowseSessions, nConnected, nConsult, nConsultTransferred, nConversations, nError, nFlow, nFlowMilestone, nFlowOutcome, nFlowOutcomeFailed, nOffered, nOutbound, nOutboundAbandoned, nOutboundAttempted, nOutboundConnected, nOverSla, nStateTransitionError, nTakeover, nTransferred, oAudioMessageCount, oExternalAudioMessageCount, oExternalMediaCount, oFlowMilestone, oMediaCount, oMessageCount, oMessageSegmentCount, oMessageTurn, oSkillExpressionApplications, tAbandon, tAcd, tActiveCallback, tActiveCallbackComplete, tActiveVideo, tAcw, tAgentResponseTime, tAgentVideoConnected, tAlert, tAnswered, tAverageAgentResponseTime, tAverageCustomerResponseTime, tBarging, tCallbackAbandon, tCallbackConnect, tCallbackNotReached, tCallbackVirtualWait, tCfcAbandon, tCfcAcd, tCfcAnswered, tCfcFlowOut, tCoaching, tCoachingComplete, tConnected, tContacting, tConversationDuration, tDialing, tFirstConnect, tFirstDial, tFirstEngagement, tFirstResponse, tFlow, tFlowDisconnect, tFlowExit, tFlowOut, tFlowOutcome, tHandle, tHeld, tHeldComplete, tIvr, tMonitoring, tMonitoringComplete, tNotResponding, tPark, tParkComplete, tScreenMonitoring, tShortAbandon, tSnippetRecord, tTalk, tTalkComplete, tTransmitting, tUserResponseTime, tVoicemail
   */
  metric?: string;
  /**
   * Optional operator, default is matches
   * Allowed values: matches, exists, notExists
   */
  operator?: "matches" | "exists" | "notExists";
  /**
   * Right hand side for dimension or metric predicates
   */
  range?: NumericRange;
  /**
   * Optional type, can usually be inferred
   * Allowed values: dimension, property, metric
   */
  type?: "dimension" | "property" | "metric";
  /**
   * Right hand side for dimension or metric predicates
   */
  value?: string;
}

export interface ConversationProperties {
  /**
   * Indicates filtering for WrapUpNotes
   */
  filterWrapUpNotes?: boolean;
  /**
   * Indicates filtering for Acd
   */
  isAcd?: boolean;
  /**
   * Indicates filtering for active
   */
  isActive?: boolean;
  /**
   * Indicates filtering for Cobrowse
   */
  isCobrowse?: boolean;
  /**
   * Indicates filtering for flagged
   */
  isFlagged?: boolean;
  /**
   * Indicates filtering for monitored
   */
  isMonitored?: boolean;
  /**
   * Indicates filtering for Preferred Agent Routing
   */
  isPreferred?: boolean;
  /**
   * Deprecated: Use screenMonitored
   */
  isScreenMonitored?: boolean;
  /**
   * Indicates filtering for screenshare
   */
  isScreenshare?: boolean;
  /**
   * Indicates filtering for Voice mail
   */
  isVoicemail?: boolean;
  /**
   * Indicates filtering for waiting
   */
  isWaiting?: boolean;
  /**
   * Indicates comparison operation, TRUE indicates filters will use AND logic, FALSE indicates OR logic
   */
  matchAll?: boolean;
}

export interface ConversationQuery {
  /**
   * Include faceted search and aggregate roll-ups describing your search results. This does not function as a filter, but rather, summary data about the data matching your filters
   */
  aggregations?: AnalyticsQueryAggregation[];
  /**
   * Filters that target conversation-level data
   */
  conversationFilters?: ConversationDetailQueryFilter[];
  /**
   * Filters that target evaluations
   */
  evaluationFilters?: EvaluationDetailQueryFilter[];
  /**
   * Specifies the date and time range of data being queried. Results will only include conversations that started on a day touched by the interval. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * Sort the result set in ascending/descending order. Default is ascending
   * Allowed values: asc, desc, unordered
   */
  order?: "asc" | "desc" | "unordered";
  /**
   * Specify which data element within the result set to use for sorting. The options  to use as a basis for sorting the results: conversationStart, segmentStart, and segmentEnd. If not specified, the default is conversationStart
   * Allowed values: conversationStart, conversationEnd, segmentStart, segmentEnd
   */
  orderBy?: "conversationStart" | "conversationEnd" | "segmentStart" | "segmentEnd";
  /**
   * Page size and number to control iterating through large result sets. Default page size is 25
   */
  paging?: PagingSpec;
  /**
   * Filters that target resolutions
   */
  resolutionFilters?: ResolutionDetailQueryFilter[];
  /**
   * Filters that target individual segments within a conversation
   */
  segmentFilters?: SegmentDetailQueryFilter[];
  /**
   * Filters that target surveys
   */
  surveyFilters?: SurveyDetailQueryFilter[];
}

export interface CopilotAggregateDataContainer {
  data?: StatisticalResponse[];
  /**
   * A mapping from dimension to value
   */
  group?: Record<string, string>;
}

export interface CopilotAggregateQueryClause {
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates: CopilotAggregateQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface CopilotAggregateQueryFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: CopilotAggregateQueryClause[];
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates?: CopilotAggregateQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface CopilotAggregateQueryPredicate {
  /**
   * Left hand side for dimension predicates
   * Allowed values: agentId, divisionId, sessionId, toolId, toolStatus, toolType, userId
   */
  dimension?: "agentId" | "divisionId" | "sessionId" | "toolId" | "toolStatus" | "toolType" | "userId";
  /**
   * Optional operator, default is matches
   * Allowed values: matches, exists, notExists
   */
  operator?: "matches" | "exists" | "notExists";
  /**
   * Right hand side for dimension predicates
   */
  range?: NumericRange;
  /**
   * Optional type, can usually be inferred
   * Allowed values: dimension, property, metric
   */
  type?: "dimension" | "property" | "metric";
  /**
   * Right hand side for dimension predicates
   */
  value?: string;
}

export interface CopilotAggregateQueryResponse {
  results?: CopilotAggregateDataContainer[];
}

export interface CopilotAggregationQuery {
  /**
   * Dimension to use as the alternative timestamp for data in the aggregate.  Choosing "eventTime" uses the actual time of the data event.
   * Allowed values: eventTime
   */
  alternateTimeDimension?: "eventTime";
  /**
   * Behaves like a SQL WHERE clause. This is ANDed with the interval parameter. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: CopilotAggregateQueryFilter;
  /**
   * Flattens any multivalued dimensions used in response groups (e.g. ['a','b','c']->'a,b,c')
   */
  flattenMultivaluedDimensions?: boolean;
  /**
   * Granularity aggregates metrics into subpartitions within the time interval specified. The default granularity is the same duration as the interval. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  granularity?: string;
  /**
   * Behaves like a SQL GROUPBY. Allows for multiple levels of grouping as a list of dimensions. Partitions resulting aggregate computations into distinct named subgroups rather than across the entire result set as if it were one group.
   */
  groupBy?: string[];
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * Behaves like a SQL SELECT clause. Only named metrics will be retrieved.
   */
  metrics: string[];
  /**
   * Time zone context used to calculate response intervals (this allows resolving DST changes). The interval offset is used even when timeZone is specified. Default is UTC. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Custom derived metric views
   */
  views?: CopilotAggregationView[];
}

export interface CopilotAggregationView {
  /**
   * Type of view you wish to create
   * Allowed values: rangeBound
   */
  function: "rangeBound";
  /**
   * A unique name for this view. Must be distinct from other views and built-in metric names.
   */
  name: string;
  /**
   * Range of numbers for slicing up data
   */
  range?: AggregationRange;
  /**
   * Target metric name
   * Allowed values: nCopilotMessages, nCopilotSessions, nCopilotToolInvocations, nCopilotUsers
   */
  target: "nCopilotMessages" | "nCopilotSessions" | "nCopilotToolInvocations" | "nCopilotUsers";
}

export interface CopilotAsyncAggregateQueryResponse {
  /**
   * Cursor token to retrieve next page
   */
  cursor?: string;
  results?: CopilotAggregateDataContainer[];
}

export interface CopilotAsyncAggregationQuery {
  /**
   * Dimension to use as the alternative timestamp for data in the aggregate.  Choosing "eventTime" uses the actual time of the data event.
   * Allowed values: eventTime
   */
  alternateTimeDimension?: "eventTime";
  /**
   * Behaves like a SQL WHERE clause. This is ANDed with the interval parameter. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: CopilotAggregateQueryFilter;
  /**
   * Flattens any multivalued dimensions used in response groups (e.g. ['a','b','c']->'a,b,c')
   */
  flattenMultivaluedDimensions?: boolean;
  /**
   * Granularity aggregates metrics into subpartitions within the time interval specified. The default granularity is the same duration as the interval. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  granularity?: string;
  /**
   * Behaves like a SQL GROUPBY. Allows for multiple levels of grouping as a list of dimensions. Partitions resulting aggregate computations into distinct named subgroups rather than across the entire result set as if it were one group.
   */
  groupBy?: string[];
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * Behaves like a SQL SELECT clause. Only named metrics will be retrieved.
   */
  metrics: string[];
  /**
   * The number of results per page
   */
  pageSize?: number;
  /**
   * Time zone context used to calculate response intervals (this allows resolving DST changes). The interval offset is used even when timeZone is specified. Default is UTC. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Custom derived metric views
   */
  views?: CopilotAggregationView[];
}

export interface Cursors {
  after?: string;
  before?: string;
}

export interface DashboardConfiguration {
  /**
   * The count of columns for the specific dashboard.
   */
  columns?: number;
  /**
   * The id of user who created the dashboard
   * @readonly
   */
  createdBy?: AddressableEntityRef;
  /**
   * The list of users and teams the dashboard is shared with
   */
  dashboardsSharedWith?: DashboardsSharedWith;
  /**
   * The created date of the dashboard. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated: string;
  /**
   * The deleted date of the dashboard. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateDeleted: string;
  /**
   * The last modified date of the dashboard. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified: string;
  /**
   * The flag indicates if the dashboard is favorited by the user
   */
  favorite?: boolean;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The layout type of the dashboard
   * Allowed values: Grid, Flow
   */
  layoutType?: "Grid" | "Flow";
  /**
   * The name of dashboard configuration.
   */
  name: string;
  /**
   * The flag to indicate if the dashboard is published by an user
   */
  publicDashboard?: boolean;
  /**
   * The flag to indicate if the dashboard has any restricted data for that user
   * @readonly
   */
  restricted?: boolean;
  /**
   * The count of rows for the specific dashboard configuration.
   */
  rows?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The flag to indicate if the dashboard is shared
   */
  shared?: boolean;
  /**
   * List of widgets for dashboard configuration.
   */
  widgets: Widget[];
}

export interface DashboardConfigurationBulkRequest {
  /**
   * The user supplied dashboard configuration ids
   */
  dashboardConfigurationIds: string[];
}

export interface DashboardConfigurationListing {
  entities?: DashboardConfiguration[];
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

export interface DashboardConfigurationQueryRequest {
  /**
   * The user supplied dashboard configuration ids
   */
  dashboardConfigurationIds: string[];
  /**
   * The page number of the queried response
   */
  pageNumber?: number;
  /**
   * The number of entities to return of the queried response. The max is 25
   */
  pageSize?: number;
  /**
   * The order in which response will be sorted
   * Allowed values: Asc, Desc
   */
  sortBy?: "Asc" | "Desc";
}

export interface DashboardUser {
  /**
   * The count of dashboards for the user
   */
  dashboardCount?: number;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * The count of public dashboards for the user
   */
  publicDashboardCount?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The state of the user
   * Allowed values: active, inactive
   */
  state?: "active" | "inactive";
}

export interface DashboardUserListing {
  entities?: DashboardUser[];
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

export interface DashboardsSharedWith {
  /**
   * The list of team ids to share the dashboard with
   */
  teamIds?: string[];
  /**
   * The list of user ids to share the dashboard with
   */
  userIds?: string[];
}

export interface DataAvailabilityResponse {
  /**
   * Date and time before which data is guaranteed to be available in the datalake. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dataAvailabilityDate?: string;
}

export interface DataExtractionFileSchema {
  /**
   * The data schema the file belongs to
   */
  dataSchema?: string;
  /**
   * The date and time when this file was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * The date and time when this file becomes unavailable. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateExpires?: string;
  /**
   * The unique identifier for the file
   */
  id?: string;
}

export interface DataExtractionFileSchemaListing {
  /**
   * The data schemas that are enabled for extraction
   */
  enabledDataSchemas?: string[];
  entities?: DataExtractionFileSchema[];
  errors?: ErrorBody;
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface DataExtractionFileUrl {
  /**
   * The unique identifier for the file
   */
  id?: string;
  /**
   * Cloudfront URL for the file
   */
  signedUrl?: string;
}

export interface DataExtractionFileUrlListing {
  entities?: DataExtractionFileUrl[];
}

export interface Detail {
  entityId?: string;
  entityName?: string;
  errorCode?: string;
  fieldName?: string;
}

export interface DownloadServiceRequest {
  /**
   * List of file names to download
   */
  files: string[];
}

export interface Entity {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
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

export interface EvaluationAggregateDataContainer {
  data?: StatisticalResponse[];
  /**
   * A mapping from dimension to value
   */
  group?: Record<string, string>;
}

export interface EvaluationAggregateQueryClause {
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates: EvaluationAggregateQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface EvaluationAggregateQueryFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: EvaluationAggregateQueryClause[];
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates?: EvaluationAggregateQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface EvaluationAggregateQueryPredicate {
  /**
   * Left hand side for dimension predicates
   * Allowed values: assigneeApplicable, assigneeId, calibrationId, contextId, conversationId, conversationStart, divisionId, evaluationContextId, evaluationCreatedDate, evaluationId, evaluationReleaseDate, evaluatorId, formId, mediaType, queueId, released, rescored, systemSubmitted, teamId, userId
   */
  dimension?: string;
  /**
   * Optional operator, default is matches
   * Allowed values: matches, exists, notExists
   */
  operator?: "matches" | "exists" | "notExists";
  /**
   * Right hand side for dimension predicates
   */
  range?: NumericRange;
  /**
   * Optional type, can usually be inferred
   * Allowed values: dimension, property, metric
   */
  type?: "dimension" | "property" | "metric";
  /**
   * Right hand side for dimension predicates
   */
  value?: string;
}

export interface EvaluationAggregateQueryResponse {
  results?: EvaluationAggregateDataContainer[];
}

export interface EvaluationAggregationQuery {
  /**
   * Dimension to use as the alternative timestamp for data in the aggregate.  Choosing "eventTime" uses the actual time of the data event.
   * Allowed values: conversationStart, evaluationCreatedDate, evaluationReleaseDate, eventTime
   */
  alternateTimeDimension?: "conversationStart" | "evaluationCreatedDate" | "evaluationReleaseDate" | "eventTime";
  /**
   * Behaves like a SQL WHERE clause. This is ANDed with the interval parameter. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: EvaluationAggregateQueryFilter;
  /**
   * Flattens any multivalued dimensions used in response groups (e.g. ['a','b','c']->'a,b,c')
   */
  flattenMultivaluedDimensions?: boolean;
  /**
   * Granularity aggregates metrics into subpartitions within the time interval specified. The default granularity is the same duration as the interval. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  granularity?: string;
  /**
   * Behaves like a SQL GROUPBY. Allows for multiple levels of grouping as a list of dimensions. Partitions resulting aggregate computations into distinct named subgroups rather than across the entire result set as if it were one group.
   */
  groupBy?: string[];
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * Behaves like a SQL SELECT clause. Only named metrics will be retrieved.
   */
  metrics: string[];
  /**
   * Time zone context used to calculate response intervals (this allows resolving DST changes). The interval offset is used even when timeZone is specified. Default is UTC. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Custom derived metric views
   */
  views?: EvaluationAggregationView[];
}

export interface EvaluationAggregationView {
  /**
   * Type of view you wish to create
   * Allowed values: rangeBound
   */
  function: "rangeBound";
  /**
   * A unique name for this view. Must be distinct from other views and built-in metric names.
   */
  name: string;
  /**
   * Range of numbers for slicing up data
   */
  range?: AggregationRange;
  /**
   * Target metric name
   * Allowed values: nEvaluations, nEvaluationsDeleted, nEvaluationsRescored, oTotalCriticalScore, oTotalScore
   */
  target: "nEvaluations" | "nEvaluationsDeleted" | "nEvaluationsRescored" | "oTotalCriticalScore" | "oTotalScore";
}

export interface EvaluationAsyncAggregateQueryResponse {
  /**
   * Cursor token to retrieve next page
   */
  cursor?: string;
  results?: EvaluationAggregateDataContainer[];
}

export interface EvaluationAsyncAggregationQuery {
  /**
   * Dimension to use as the alternative timestamp for data in the aggregate.  Choosing "eventTime" uses the actual time of the data event.
   * Allowed values: conversationStart, evaluationCreatedDate, evaluationReleaseDate, eventTime
   */
  alternateTimeDimension?: "conversationStart" | "evaluationCreatedDate" | "evaluationReleaseDate" | "eventTime";
  /**
   * Behaves like a SQL WHERE clause. This is ANDed with the interval parameter. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: EvaluationAggregateQueryFilter;
  /**
   * Flattens any multivalued dimensions used in response groups (e.g. ['a','b','c']->'a,b,c')
   */
  flattenMultivaluedDimensions?: boolean;
  /**
   * Granularity aggregates metrics into subpartitions within the time interval specified. The default granularity is the same duration as the interval. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  granularity?: string;
  /**
   * Behaves like a SQL GROUPBY. Allows for multiple levels of grouping as a list of dimensions. Partitions resulting aggregate computations into distinct named subgroups rather than across the entire result set as if it were one group.
   */
  groupBy?: string[];
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * Behaves like a SQL SELECT clause. Only named metrics will be retrieved.
   */
  metrics: string[];
  /**
   * The number of results per page
   */
  pageSize?: number;
  /**
   * Time zone context used to calculate response intervals (this allows resolving DST changes). The interval offset is used even when timeZone is specified. Default is UTC. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Custom derived metric views
   */
  views?: EvaluationAggregationView[];
}

export interface EvaluationDetailQueryClause {
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates: EvaluationDetailQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface EvaluationDetailQueryFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: EvaluationDetailQueryClause[];
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates?: EvaluationDetailQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface EvaluationDetailQueryPredicate {
  /**
   * Left hand side for dimension predicates
   * Allowed values: assigneeApplicable, assigneeId, calibrationId, contextId, deleted, evaluationId, evaluationStatus, evaluatorId, eventTime, formId, formName, queueId, released, rescored, systemSubmitted, userId
   */
  dimension?: string;
  /**
   * Left hand side for metric predicates
   * Allowed values: oTotalCriticalScore, oTotalScore
   */
  metric?: "oTotalCriticalScore" | "oTotalScore";
  /**
   * Optional operator, default is matches
   * Allowed values: matches, exists, notExists
   */
  operator?: "matches" | "exists" | "notExists";
  /**
   * Right hand side for dimension or metric predicates
   */
  range?: NumericRange;
  /**
   * Optional type, can usually be inferred
   * Allowed values: dimension, property, metric
   */
  type?: "dimension" | "property" | "metric";
  /**
   * Right hand side for dimension or metric predicates
   */
  value?: string;
}

export interface FlowActivityData {
  /**
   * Data for metrics
   */
  data?: FlowActivityMetricValue[];
  /**
   * Details for active entities
   */
  entities?: FlowActivityEntityData[];
  /**
   * A mapping from grouping dimension to value
   */
  group?: Record<string, string>;
  /**
   * Flag for a truncated list of entities. If truncated, the first half of the list of entities will contain the oldest entities and the second half the newest entities.
   */
  truncated?: boolean;
}

export interface FlowActivityEntityData {
  /**
   * Active routing method
   * Allowed values: Bullseye, Conditional, Direct, Last, Manual, Predictive, Preferred, Standard, Vip
   */
  activeRouting?: "Bullseye" | "Conditional" | "Direct" | "Last" | "Manual" | "Predictive" | "Preferred" | "Standard" | "Vip";
  /**
   * The time at which the activity was observed. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  activityDate: string;
  /**
   * The address that initiated an action
   */
  addressFrom?: string;
  /**
   * The address receiving an action
   */
  addressTo?: string;
  /**
   * Automatic Number Identification (caller's number)
   */
  ani?: string;
  /**
   * Unique identifier for the conversation
   */
  conversationId?: string;
  /**
   * Session media type that was converted from in case of a media type conversion
   */
  convertedFrom?: string;
  /**
   * Session media type that was converted to in case of a media type conversion
   */
  convertedTo?: string;
  /**
   * The direction of the communication
   * Allowed values: inbound, outbound
   */
  direction?: "inbound" | "outbound";
  /**
   * Dialed number identification service (number dialed by the calling party)
   */
  dnis?: string;
  /**
   * The unique identifier of this flow
   */
  flowId?: string;
  /**
   * The type of this flow
   * Allowed values: BOT, BUSINESSPROCESS, COMMONMODULE, DIGITALBOT, EMAILSEND, INBOUNDCALL, INBOUNDCHAT, INBOUNDEMAIL, INBOUNDSHORTMESSAGE, INQUEUECALL, INQUEUEEMAIL, INQUEUESHORTMESSAGE, OUTBOUNDCALL, SECURECALL, SPEECH, SURVEYINVITE, VOICE, VOICEMAIL, VOICESURVEY, WORKFLOW, WORKITEM
   */
  flowType?: string;
  /**
   * The session media type
   * Allowed values: callback, chat, cobrowse, email, internalmessage, message, screenmonitoring, screenshare, unknown, video, voice
   */
  mediaType?: "callback" | "chat" | "cobrowse" | "email" | "internalmessage" | "message" | "screenmonitoring" | "screenshare" | "unknown" | "video" | "voice";
  /**
   * Activity metric
   * Allowed values: oFlow
   */
  metric?: "oFlow";
  /**
   * A human readable name identifying the participant
   */
  participantName?: string;
  /**
   * Queue identifier
   */
  queueId?: string;
  /**
   * Unique identifier for the language requested for an interaction
   */
  requestedLanguageId?: string;
  /**
   * Unique identifier(s) for skill(s) requested for an interaction
   */
  requestedRoutingSkillIds?: string[];
  /**
   * Routing type(s) for requested/attempted routing methods.
   */
  requestedRoutings?: string[];
  /**
   * Routing priority for the current interaction
   */
  routingPriority?: number;
  /**
   * Scored agents
   */
  scoredAgents?: FlowActivityScoredAgent[];
  /**
   * The unique identifier of this session
   */
  sessionId?: string;
  /**
   * The team ID the user is a member of
   */
  teamId?: string;
  /**
   * Complete routing method
   * Allowed values: Bullseye, Conditional, Direct, Last, Manual, Predictive, Preferred, Standard, Vip
   */
  usedRouting?: "Bullseye" | "Conditional" | "Direct" | "Last" | "Manual" | "Predictive" | "Preferred" | "Standard" | "Vip";
  /**
   * Unique identifier for the user
   */
  userId?: string;
}

export interface FlowActivityMetricValue {
  /**
   * Metric count
   */
  count?: number;
  /**
   * Entity ids for matching entities if details were requested
   */
  entityIds?: string[];
  /**
   * Metric
   * Allowed values: oFlow
   */
  metric?: "oFlow";
  /**
   * Metric qualifier
   */
  qualifier?: string;
}

export interface FlowActivityQuery {
  /**
   * Filter to return a subset of observations. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: FlowActivityQueryFilter;
  /**
   * Dimension(s) to group by
   */
  groupBy: string[];
  /**
   * List of requested metrics
   */
  metrics: FlowActivityQueryMetric[];
  /**
   * Sort the result set in ascending/descending order. Default is ascending
   * Allowed values: asc, desc, unordered
   */
  order?: "asc" | "desc" | "unordered";
}

export interface FlowActivityQueryClause {
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates: FlowActivityQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface FlowActivityQueryFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: FlowActivityQueryClause[];
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates?: FlowActivityQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface FlowActivityQueryMetric {
  /**
   * Flag for including observation details for this metric in the response
   */
  details?: boolean;
  /**
   * The requested metric
   * Allowed values: oFlow
   */
  metric: "oFlow";
}

export interface FlowActivityQueryPredicate {
  /**
   * Left hand side for dimension predicates
   * Allowed values: activeRouting, addressFrom, addressTo, agentScore, ani, conversationId, convertedFrom, convertedTo, direction, dnis, flowId, flowType, mediaType, participantName, queueId, requestedLanguageId, requestedRouting, requestedRoutingSkillId, routingPriority, scoredAgentId, sessionId, teamId, usedRouting, userId
   */
  dimension?: string;
  /**
   * Optional operator, default is matches
   * Allowed values: matches, exists, notExists
   */
  operator?: "matches" | "exists" | "notExists";
  /**
   * Optional type, can usually be inferred
   * Allowed values: dimension, property, metric
   */
  type?: "dimension" | "property" | "metric";
  /**
   * Right hand side for dimension predicates
   */
  value?: string;
}

export interface FlowActivityResponse {
  /**
   * Dimension that is used as an entityId
   * Allowed values: activeRouting, addressFrom, addressTo, agentScore, ani, conversationId, convertedFrom, convertedTo, direction, dnis, flowId, flowType, mediaType, participantName, queueId, requestedLanguageId, requestedRouting, requestedRoutingSkillId, routingPriority, scoredAgentId, sessionId, teamId, usedRouting, userId
   */
  entityIdDimension?: string;
  /**
   * Query results
   */
  results?: FlowActivityData[];
}

export interface FlowActivityScoredAgent {
  /**
   * Assigned agent score for this conversation (0 - 100, higher being better)
   */
  agentScore?: number;
  /**
   * Unique identifier for the agent that was scored for this conversation
   */
  scoredAgentId?: string;
}

export interface FlowAggregateDataContainer {
  data?: StatisticalResponse[];
  /**
   * A mapping from dimension to value
   */
  group?: Record<string, string>;
}

export interface FlowAggregateQueryClause {
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates: FlowAggregateQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface FlowAggregateQueryFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: FlowAggregateQueryClause[];
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates?: FlowAggregateQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface FlowAggregateQueryPredicate {
  /**
   * Left hand side for dimension predicates
   * Allowed values: activeRouting, activeSkillId, addressFrom, addressTo, agentAssistantId, agentBullseyeRing, agentOwned, agentRank, agentScore, ani, assignerId, authenticated, canonicalExternalContactId, conversationId, conversationInitiator, convertedFrom, convertedTo, customerParticipation, deliveryStatus, destinationAddress, direction, disconnectType, divisionId, dnis, edgeId, eligibleAgentCount, endingLanguage, entryReason, entryType, errorCode, exitReason, extendedDeliveryStatus, externalContactId, externalMediaCount, externalOrganizationId, externalTag, firstQueue, flaggedReason, flowId, flowInType, flowMilestoneId, flowName, flowOutType, flowOutcome, flowOutcomeId, flowOutcomeValue, flowSubType, flowType, flowVersion, groupId, interactionType, journeyActionId, journeyActionMapId, journeyActionMapVersion, journeyCustomerId, journeyCustomerIdType, journeyCustomerSessionId, journeyCustomerSessionIdType, knowledgeBaseId, mediaCount, mediaType, messageType, originatingDirection, outboundCampaignId, outboundContactId, outboundContactListId, participantName, peerId, proposedAgentId, provider, purpose, queueId, recognitionFailureReason, remote, removedSkillId, requestedLanguageId, requestedRouting, requestedRoutingSkillId, roomId, routingPriority, routingRing, routingRule, routingRuleType, scoredAgentId, selectedAgentId, selectedAgentRank, selfServed, sessionDnis, sessionId, skillExpressionId, startingLanguage, stationId, teamId, transferTargetAddress, transferTargetName, transferType, usedRouting, userId, videoPresent, waitingInteractionCount, wrapUpCode
   */
  dimension?: string;
  /**
   * Optional operator, default is matches
   * Allowed values: matches, exists, notExists
   */
  operator?: "matches" | "exists" | "notExists";
  /**
   * Right hand side for dimension predicates
   */
  range?: NumericRange;
  /**
   * Optional type, can usually be inferred
   * Allowed values: dimension, property, metric
   */
  type?: "dimension" | "property" | "metric";
  /**
   * Right hand side for dimension predicates
   */
  value?: string;
}

export interface FlowAggregateQueryResponse {
  results?: FlowAggregateDataContainer[];
}

export interface FlowAggregationQuery {
  /**
   * Dimension to use as the alternative timestamp for data in the aggregate.  Choosing "eventTime" uses the actual time of the data event.
   * Allowed values: eventTime
   */
  alternateTimeDimension?: "eventTime";
  /**
   * Behaves like a SQL WHERE clause. This is ANDed with the interval parameter. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: FlowAggregateQueryFilter;
  /**
   * Flattens any multivalued dimensions used in response groups (e.g. ['a','b','c']->'a,b,c')
   */
  flattenMultivaluedDimensions?: boolean;
  /**
   * Granularity aggregates metrics into subpartitions within the time interval specified. The default granularity is the same duration as the interval. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  granularity?: string;
  /**
   * Behaves like a SQL GROUPBY. Allows for multiple levels of grouping as a list of dimensions. Partitions resulting aggregate computations into distinct named subgroups rather than across the entire result set as if it were one group.
   */
  groupBy?: string[];
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * Behaves like a SQL SELECT clause. Only named metrics will be retrieved.
   */
  metrics: string[];
  /**
   * Time zone context used to calculate response intervals (this allows resolving DST changes). The interval offset is used even when timeZone is specified. Default is UTC. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Custom derived metric views
   */
  views?: FlowAggregationView[];
}

export interface FlowAggregationView {
  /**
   * Type of view you wish to create
   * Allowed values: rangeBound
   */
  function: "rangeBound";
  /**
   * A unique name for this view. Must be distinct from other views and built-in metric names.
   */
  name: string;
  /**
   * Range of numbers for slicing up data
   */
  range?: AggregationRange;
  /**
   * Target metric name
   * Allowed values: nFlow, nFlowMilestone, nFlowOutcome, nFlowOutcomeFailed, oFlowMilestone, tFlow, tFlowDisconnect, tFlowExit, tFlowOutcome
   */
  target: "nFlow" | "nFlowMilestone" | "nFlowOutcome" | "nFlowOutcomeFailed" | "oFlowMilestone" | "tFlow" | "tFlowDisconnect" | "tFlowExit" | "tFlowOutcome";
}

export interface FlowAsyncAggregateQueryResponse {
  /**
   * Cursor token to retrieve next page
   */
  cursor?: string;
  results?: FlowAggregateDataContainer[];
}

export interface FlowAsyncAggregationQuery {
  /**
   * Dimension to use as the alternative timestamp for data in the aggregate.  Choosing "eventTime" uses the actual time of the data event.
   * Allowed values: eventTime
   */
  alternateTimeDimension?: "eventTime";
  /**
   * Behaves like a SQL WHERE clause. This is ANDed with the interval parameter. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: FlowAggregateQueryFilter;
  /**
   * Flattens any multivalued dimensions used in response groups (e.g. ['a','b','c']->'a,b,c')
   */
  flattenMultivaluedDimensions?: boolean;
  /**
   * Granularity aggregates metrics into subpartitions within the time interval specified. The default granularity is the same duration as the interval. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  granularity?: string;
  /**
   * Behaves like a SQL GROUPBY. Allows for multiple levels of grouping as a list of dimensions. Partitions resulting aggregate computations into distinct named subgroups rather than across the entire result set as if it were one group.
   */
  groupBy?: string[];
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * Behaves like a SQL SELECT clause. Only named metrics will be retrieved.
   */
  metrics: string[];
  /**
   * The number of results per page
   */
  pageSize?: number;
  /**
   * Time zone context used to calculate response intervals (this allows resolving DST changes). The interval offset is used even when timeZone is specified. Default is UTC. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Custom derived metric views
   */
  views?: FlowAggregationView[];
}

export interface FlowExecutionAggregateDataContainer {
  data?: StatisticalResponse[];
  /**
   * A mapping from dimension to value
   */
  group?: Record<string, string>;
}

export interface FlowExecutionAggregateQueryClause {
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates: FlowExecutionAggregateQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface FlowExecutionAggregateQueryFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: FlowExecutionAggregateQueryClause[];
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates?: FlowExecutionAggregateQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface FlowExecutionAggregateQueryPredicate {
  /**
   * Left hand side for dimension predicates
   * Allowed values: divisionId, flowId, flowObjectId, flowVersion
   */
  dimension?: "divisionId" | "flowId" | "flowObjectId" | "flowVersion";
  /**
   * Optional operator, default is matches
   * Allowed values: matches, exists, notExists
   */
  operator?: "matches" | "exists" | "notExists";
  /**
   * Right hand side for dimension predicates
   */
  range?: NumericRange;
  /**
   * Optional type, can usually be inferred
   * Allowed values: dimension, property, metric
   */
  type?: "dimension" | "property" | "metric";
  /**
   * Right hand side for dimension predicates
   */
  value?: string;
}

export interface FlowExecutionAggregateQueryResponse {
  results?: FlowExecutionAggregateDataContainer[];
}

export interface FlowExecutionAggregationQuery {
  /**
   * Dimension to use as the alternative timestamp for data in the aggregate.  Choosing "eventTime" uses the actual time of the data event.
   * Allowed values: eventTime
   */
  alternateTimeDimension?: "eventTime";
  /**
   * Behaves like a SQL WHERE clause. This is ANDed with the interval parameter. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: FlowExecutionAggregateQueryFilter;
  /**
   * Flattens any multivalued dimensions used in response groups (e.g. ['a','b','c']->'a,b,c')
   */
  flattenMultivaluedDimensions?: boolean;
  /**
   * Granularity aggregates metrics into subpartitions within the time interval specified. The default granularity is the same duration as the interval. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  granularity?: string;
  /**
   * Behaves like a SQL GROUPBY. Allows for multiple levels of grouping as a list of dimensions. Partitions resulting aggregate computations into distinct named subgroups rather than across the entire result set as if it were one group.
   */
  groupBy?: string[];
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * Behaves like a SQL SELECT clause. Only named metrics will be retrieved.
   */
  metrics: string[];
  /**
   * Time zone context used to calculate response intervals (this allows resolving DST changes). The interval offset is used even when timeZone is specified. Default is UTC. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Custom derived metric views
   */
  views?: FlowExecutionAggregationView[];
}

export interface FlowExecutionAggregationView {
  /**
   * Type of view you wish to create
   * Allowed values: rangeBound
   */
  function: "rangeBound";
  /**
   * A unique name for this view. Must be distinct from other views and built-in metric names.
   */
  name: string;
  /**
   * Range of numbers for slicing up data
   */
  range?: AggregationRange;
  /**
   * Target metric name
   * Allowed values: nFlowExecutions
   */
  target: "nFlowExecutions";
}

export interface FlowExecutionAsyncAggregateQueryResponse {
  /**
   * Cursor token to retrieve next page
   */
  cursor?: string;
  results?: FlowExecutionAggregateDataContainer[];
}

export interface FlowExecutionAsyncAggregationQuery {
  /**
   * Dimension to use as the alternative timestamp for data in the aggregate.  Choosing "eventTime" uses the actual time of the data event.
   * Allowed values: eventTime
   */
  alternateTimeDimension?: "eventTime";
  /**
   * Behaves like a SQL WHERE clause. This is ANDed with the interval parameter. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: FlowExecutionAggregateQueryFilter;
  /**
   * Flattens any multivalued dimensions used in response groups (e.g. ['a','b','c']->'a,b,c')
   */
  flattenMultivaluedDimensions?: boolean;
  /**
   * Granularity aggregates metrics into subpartitions within the time interval specified. The default granularity is the same duration as the interval. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  granularity?: string;
  /**
   * Behaves like a SQL GROUPBY. Allows for multiple levels of grouping as a list of dimensions. Partitions resulting aggregate computations into distinct named subgroups rather than across the entire result set as if it were one group.
   */
  groupBy?: string[];
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * Behaves like a SQL SELECT clause. Only named metrics will be retrieved.
   */
  metrics: string[];
  /**
   * The number of results per page
   */
  pageSize?: number;
  /**
   * Time zone context used to calculate response intervals (this allows resolving DST changes). The interval offset is used even when timeZone is specified. Default is UTC. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Custom derived metric views
   */
  views?: FlowExecutionAggregationView[];
}

export interface FlowObservationDataContainer {
  data?: ObservationMetricData[];
  /**
   * A mapping from dimension to value
   */
  group?: Record<string, string>;
}

export interface FlowObservationQuery {
  /**
   * Metrics for which to include additional detailed observations
   */
  detailMetrics?: string[];
  /**
   * Filter to return a subset of observations. Expresses boolean logical predicates as well as dimensional filters
   */
  filter: FlowObservationQueryFilter;
  /**
   * Behaves like a SQL SELECT clause. Only named metrics will be retrieved.
   */
  metrics: string[];
}

export interface FlowObservationQueryClause {
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates: FlowObservationQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface FlowObservationQueryFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: FlowObservationQueryClause[];
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates?: FlowObservationQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface FlowObservationQueryPredicate {
  /**
   * Left hand side for dimension predicates
   * Allowed values: flowId, mediaType
   */
  dimension?: "flowId" | "mediaType";
  /**
   * Optional operator, default is matches
   * Allowed values: matches, exists, notExists
   */
  operator?: "matches" | "exists" | "notExists";
  /**
   * Right hand side for dimension predicates
   */
  range?: NumericRange;
  /**
   * Optional type, can usually be inferred
   * Allowed values: dimension, property, metric
   */
  type?: "dimension" | "property" | "metric";
  /**
   * Right hand side for dimension predicates
   */
  value?: string;
}

export interface FlowObservationQueryResponse {
  results?: FlowObservationDataContainer[];
}

export interface JourneyAggregateDataContainer {
  data?: StatisticalResponse[];
  /**
   * A mapping from dimension to value
   */
  group?: Record<string, string>;
}

export interface JourneyAggregateQueryClause {
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates: JourneyAggregateQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface JourneyAggregateQueryFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: JourneyAggregateQueryClause[];
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates?: JourneyAggregateQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface JourneyAggregateQueryPredicate {
  /**
   * Left hand side for dimension predicates
   * Allowed values: containsAllCondition, containsAnyCondition, endsWithCondition, equalCondition, journeyActionId, journeyActionMapId, journeyActionMapVersion, journeyActionMediaType, journeyActionTargetId, journeyActionTemplateId, journeyBlockingActionMapId, journeyBlockingEmergencyScheduleGroupId, journeyBlockingReason, journeyBlockingScheduleGroupId, journeyDeviceCategory, journeyDeviceType, journeyFrequencyCapReason, journeyIpGeolocationCountry, journeyOutcomeId, journeySegmentAssignmentState, journeySegmentId, journeySessionId, journeySessionSegmentId, journeySessionType, notContainsAllCondition, notContainsAnyCondition, notEqualCondition, startsWithCondition, touchpointActionMapId, touchpointAgentId, touchpointAttributionScope, touchpointChannelMessageType, touchpointChannelPlatform, touchpointChannelType, touchpointConversationId, touchpointInteractionType, touchpointQueueId, touchpointRequestedRouting, touchpointUsedRouting, touchpointWrapupCode
   */
  dimension?: string;
  /**
   * Optional operator, default is matches
   * Allowed values: matches, exists, notExists
   */
  operator?: "matches" | "exists" | "notExists";
  /**
   * Right hand side for dimension predicates
   */
  range?: NumericRange;
  /**
   * Optional type, can usually be inferred
   * Allowed values: dimension, property, metric
   */
  type?: "dimension" | "property" | "metric";
  /**
   * Right hand side for dimension predicates
   */
  value?: string;
}

export interface JourneyAggregateQueryResponse {
  results?: JourneyAggregateDataContainer[];
}

export interface JourneyAggregationQuery {
  /**
   * Dimension to use as the alternative timestamp for data in the aggregate.  Choosing "eventTime" uses the actual time of the data event.
   * Allowed values: eventTime
   */
  alternateTimeDimension?: "eventTime";
  /**
   * Behaves like a SQL WHERE clause. This is ANDed with the interval parameter. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: JourneyAggregateQueryFilter;
  /**
   * Flattens any multivalued dimensions used in response groups (e.g. ['a','b','c']->'a,b,c')
   */
  flattenMultivaluedDimensions?: boolean;
  /**
   * Granularity aggregates metrics into subpartitions within the time interval specified. The default granularity is the same duration as the interval. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  granularity?: string;
  /**
   * Behaves like a SQL GROUPBY. Allows for multiple levels of grouping as a list of dimensions. Partitions resulting aggregate computations into distinct named subgroups rather than across the entire result set as if it were one group.
   */
  groupBy?: string[];
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * Behaves like a SQL SELECT clause. Only named metrics will be retrieved.
   */
  metrics: string[];
  /**
   * Time zone context used to calculate response intervals (this allows resolving DST changes). The interval offset is used even when timeZone is specified. Default is UTC. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Custom derived metric views
   */
  views?: JourneyAggregationView[];
}

export interface JourneyAggregationView {
  /**
   * Type of view you wish to create
   * Allowed values: rangeBound
   */
  function: "rangeBound";
  /**
   * A unique name for this view. Must be distinct from other views and built-in metric names.
   */
  name: string;
  /**
   * Range of numbers for slicing up data
   */
  range?: AggregationRange;
  /**
   * Target metric name
   * Allowed values: nDistinctJourneyActions, nDistinctJourneySessions, nJourneyActionsBlocked, nJourneyOutcomesAttributed, nJourneySegmentsAssigned, nJourneySessions, nWebActionsAbandoned, nWebActionsAccepted, nWebActionsEngaged, nWebActionsErrored, nWebActionsFrequencyCapReached, nWebActionsIgnored, nWebActionsOffered, nWebActionsOfferedOutsideSchedule, nWebActionsQualified, nWebActionsQualifiedOutsideSchedule, nWebActionsRejected, nWebActionsStarted, nWebActionsTimedout, oJourneyOutcomeTouchpointValue, oJourneyOutcomeValue
   */
  target: string;
}

export interface JourneyAsyncAggregateQueryResponse {
  /**
   * Cursor token to retrieve next page
   */
  cursor?: string;
  results?: JourneyAggregateDataContainer[];
}

export interface JourneyAsyncAggregationQuery {
  /**
   * Dimension to use as the alternative timestamp for data in the aggregate.  Choosing "eventTime" uses the actual time of the data event.
   * Allowed values: eventTime
   */
  alternateTimeDimension?: "eventTime";
  /**
   * Behaves like a SQL WHERE clause. This is ANDed with the interval parameter. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: JourneyAggregateQueryFilter;
  /**
   * Flattens any multivalued dimensions used in response groups (e.g. ['a','b','c']->'a,b,c')
   */
  flattenMultivaluedDimensions?: boolean;
  /**
   * Granularity aggregates metrics into subpartitions within the time interval specified. The default granularity is the same duration as the interval. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  granularity?: string;
  /**
   * Behaves like a SQL GROUPBY. Allows for multiple levels of grouping as a list of dimensions. Partitions resulting aggregate computations into distinct named subgroups rather than across the entire result set as if it were one group.
   */
  groupBy?: string[];
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * Behaves like a SQL SELECT clause. Only named metrics will be retrieved.
   */
  metrics: string[];
  /**
   * The number of results per page
   */
  pageSize?: number;
  /**
   * Time zone context used to calculate response intervals (this allows resolving DST changes). The interval offset is used even when timeZone is specified. Default is UTC. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Custom derived metric views
   */
  views?: JourneyAggregationView[];
}

export interface KnowledgeAggregateDataContainer {
  data?: StatisticalResponse[];
  /**
   * A mapping from dimension to value
   */
  group?: Record<string, string>;
}

export interface KnowledgeAggregateQueryClause {
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates: KnowledgeAggregateQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface KnowledgeAggregateQueryFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: KnowledgeAggregateQueryClause[];
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates?: KnowledgeAggregateQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface KnowledgeAggregateQueryPredicate {
  /**
   * Left hand side for dimension predicates
   * Allowed values: agentAssistantId, answerGenerationEnabled, appDeploymentId, appType, botFlowId, conversationChannelType, conversationId, documentEngagementType, externalContactId, feedbackCategory, feedbackId, feedbackRating, feedbackRatingType, feedbackRatingValue, feedbackReason, feedbackType, hasComment, hasRetrievedReferences, hasSearch, knowledgeBaseDocumentId, knowledgeBaseDocumentVariationId, knowledgeBaseDocumentVersionId, knowledgeBaseId, knowledgeSettingId, languageCode, mediaType, messageType, presentedDocumentsCount, queryType, queryTypeV3, queueId, searchId, searchQuery, selfServed, sessionId, surfacingMethod, userId
   */
  dimension?: string;
  /**
   * Optional operator, default is matches
   * Allowed values: matches, exists, notExists
   */
  operator?: "matches" | "exists" | "notExists";
  /**
   * Right hand side for dimension predicates
   */
  range?: NumericRange;
  /**
   * Optional type, can usually be inferred
   * Allowed values: dimension, property, metric
   */
  type?: "dimension" | "property" | "metric";
  /**
   * Right hand side for dimension predicates
   */
  value?: string;
}

export interface KnowledgeAggregateQueryResponse {
  results?: KnowledgeAggregateDataContainer[];
}

export interface KnowledgeAggregationQuery {
  /**
   * Dimension to use as the alternative timestamp for data in the aggregate.  Choosing "eventTime" uses the actual time of the data event.
   * Allowed values: eventTime
   */
  alternateTimeDimension?: "eventTime";
  /**
   * Behaves like a SQL WHERE clause. This is ANDed with the interval parameter. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: KnowledgeAggregateQueryFilter;
  /**
   * Flattens any multivalued dimensions used in response groups (e.g. ['a','b','c']->'a,b,c')
   */
  flattenMultivaluedDimensions?: boolean;
  /**
   * Granularity aggregates metrics into subpartitions within the time interval specified. The default granularity is the same duration as the interval. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  granularity?: string;
  /**
   * Behaves like a SQL GROUPBY. Allows for multiple levels of grouping as a list of dimensions. Partitions resulting aggregate computations into distinct named subgroups rather than across the entire result set as if it were one group.
   */
  groupBy?: string[];
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * How many results you want in an ordered list. Only applicable for topN/bottomN query type.
   */
  limit?: number;
  /**
   * Behaves like a SQL SELECT clause. Only named metrics will be retrieved.
   */
  metrics: string[];
  /**
   * Query type to use. Use groupBy for all matching results, and topN/bottomN for N results ordered by the sortMetric. Default is groupBy.
   * Allowed values: bottomN, groupBy, topN
   */
  queryType?: "bottomN" | "groupBy" | "topN";
  /**
   * Required when requesting multiple metrics. Only applicable for topN/bottomN query type.
   */
  sortMetric?: KnowledgeAggregationSort;
  /**
   * Time zone context used to calculate response intervals (this allows resolving DST changes). The interval offset is used even when timeZone is specified. Default is UTC. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Custom derived metric views
   */
  views?: KnowledgeAggregationView[];
}

export interface KnowledgeAggregationSort {
  /**
   * Aggregation function used for the sort metric.
   * Allowed values: average, count, max, min, sum
   */
  function: "average" | "count" | "max" | "min" | "sum";
  /**
   * Name of the metric used for sorting values.
   * Allowed values: nDistinctKnowledgeSessions, nKnowledgeDocumentCopied, nKnowledgeDocumentFeedback, nKnowledgeDocumentPresented, nKnowledgeDocumentSurfaced, nKnowledgeDocumentViewed, nKnowledgeSearch, nKnowledgeSearchAnswered, nKnowledgeSearchFeedback, nKnowledgeSearchUnanswered, nKnowledgeSessions, nKnowledgeV3Search, oKnowledgeDocumentQuery, oKnowledgeDocumentQuerySelfServed, oKnowledgeSearch
   */
  name: string;
}

export interface KnowledgeAggregationView {
  /**
   * Type of view you wish to create
   * Allowed values: rangeBound
   */
  function: "rangeBound";
  /**
   * A unique name for this view. Must be distinct from other views and built-in metric names.
   */
  name: string;
  /**
   * Range of numbers for slicing up data
   */
  range?: AggregationRange;
  /**
   * Target metric name
   * Allowed values: nDistinctKnowledgeSessions, nKnowledgeDocumentCopied, nKnowledgeDocumentFeedback, nKnowledgeDocumentPresented, nKnowledgeDocumentSurfaced, nKnowledgeDocumentViewed, nKnowledgeSearch, nKnowledgeSearchAnswered, nKnowledgeSearchFeedback, nKnowledgeSearchUnanswered, nKnowledgeSessions, nKnowledgeV3Search, oKnowledgeDocumentQuery, oKnowledgeDocumentQuerySelfServed, oKnowledgeSearch
   */
  target: string;
}

export interface KnowledgeAsyncAggregateQueryResponse {
  /**
   * Cursor token to retrieve next page
   */
  cursor?: string;
  results?: KnowledgeAggregateDataContainer[];
}

export interface KnowledgeAsyncAggregationQuery {
  /**
   * Dimension to use as the alternative timestamp for data in the aggregate.  Choosing "eventTime" uses the actual time of the data event.
   * Allowed values: eventTime
   */
  alternateTimeDimension?: "eventTime";
  /**
   * Behaves like a SQL WHERE clause. This is ANDed with the interval parameter. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: KnowledgeAggregateQueryFilter;
  /**
   * Flattens any multivalued dimensions used in response groups (e.g. ['a','b','c']->'a,b,c')
   */
  flattenMultivaluedDimensions?: boolean;
  /**
   * Granularity aggregates metrics into subpartitions within the time interval specified. The default granularity is the same duration as the interval. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  granularity?: string;
  /**
   * Behaves like a SQL GROUPBY. Allows for multiple levels of grouping as a list of dimensions. Partitions resulting aggregate computations into distinct named subgroups rather than across the entire result set as if it were one group.
   */
  groupBy?: string[];
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * How many results you want in an ordered list. Only applicable for topN/bottomN query type.
   */
  limit?: number;
  /**
   * Behaves like a SQL SELECT clause. Only named metrics will be retrieved.
   */
  metrics: string[];
  /**
   * The number of results per page
   */
  pageSize?: number;
  /**
   * Query type to use. Use groupBy for all matching results, and topN/bottomN for N results ordered by the sortMetric. Default is groupBy.
   * Allowed values: bottomN, groupBy, topN
   */
  queryType?: "bottomN" | "groupBy" | "topN";
  /**
   * Required when requesting multiple metrics. Only applicable for topN/bottomN query type.
   */
  sortMetric?: KnowledgeAggregationSort;
  /**
   * Time zone context used to calculate response intervals (this allows resolving DST changes). The interval offset is used even when timeZone is specified. Default is UTC. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Custom derived metric views
   */
  views?: KnowledgeAggregationView[];
}

export interface KnowledgeSource {
  /**
   * Confidence score for this knowledge source.
   */
  confidence?: number;
  /**
   * The name of the knowledge source.
   */
  sourceName?: string;
  /**
   * The retrieved source text content.
   */
  text?: string;
  /**
   * URL of the source document.
   */
  url?: string;
}

export interface KpiAttributionAggregateDataContainer {
  data?: StatisticalResponse[];
  /**
   * A mapping from dimension to value
   */
  group?: Record<string, string>;
}

export interface KpiAttributionAggregateQueryClause {
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates: KpiAttributionAggregateQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface KpiAttributionAggregateQueryFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: KpiAttributionAggregateQueryClause[];
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates?: KpiAttributionAggregateQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface KpiAttributionAggregateQueryPredicate {
  /**
   * Left hand side for dimension predicates
   * Allowed values: conversationId, externalContactId, kpiId, mediaType, queueId, requestedRouting, usedRouting, userId
   */
  dimension?: "conversationId" | "externalContactId" | "kpiId" | "mediaType" | "queueId" | "requestedRouting" | "usedRouting" | "userId";
  /**
   * Optional operator, default is matches
   * Allowed values: matches, exists, notExists
   */
  operator?: "matches" | "exists" | "notExists";
  /**
   * Right hand side for dimension predicates
   */
  range?: NumericRange;
  /**
   * Optional type, can usually be inferred
   * Allowed values: dimension, property, metric
   */
  type?: "dimension" | "property" | "metric";
  /**
   * Right hand side for dimension predicates
   */
  value?: string;
}

export interface KpiAttributionAggregateQueryResponse {
  results?: KpiAttributionAggregateDataContainer[];
}

export interface KpiAttributionAggregationQuery {
  /**
   * Dimension to use as the alternative timestamp for data in the aggregate.  Choosing "eventTime" uses the actual time of the data event.
   * Allowed values: eventTime
   */
  alternateTimeDimension?: "eventTime";
  /**
   * Behaves like a SQL WHERE clause. This is ANDed with the interval parameter. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: KpiAttributionAggregateQueryFilter;
  /**
   * Flattens any multivalued dimensions used in response groups (e.g. ['a','b','c']->'a,b,c')
   */
  flattenMultivaluedDimensions?: boolean;
  /**
   * Granularity aggregates metrics into subpartitions within the time interval specified. The default granularity is the same duration as the interval. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  granularity?: string;
  /**
   * Behaves like a SQL GROUPBY. Allows for multiple levels of grouping as a list of dimensions. Partitions resulting aggregate computations into distinct named subgroups rather than across the entire result set as if it were one group.
   */
  groupBy?: string[];
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * Behaves like a SQL SELECT clause. Only named metrics will be retrieved.
   */
  metrics: string[];
  /**
   * Time zone context used to calculate response intervals (this allows resolving DST changes). The interval offset is used even when timeZone is specified. Default is UTC. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Custom derived metric views
   */
  views?: KpiAttributionAggregationView[];
}

export interface KpiAttributionAggregationView {
  /**
   * Type of view you wish to create
   * Allowed values: rangeBound
   */
  function: "rangeBound";
  /**
   * A unique name for this view. Must be distinct from other views and built-in metric names.
   */
  name: string;
  /**
   * Range of numbers for slicing up data
   */
  range?: AggregationRange;
  /**
   * Target metric name
   * Allowed values: oCustomKpiAttributionValue
   */
  target: "oCustomKpiAttributionValue";
}

export interface KpiAttributionAsyncAggregateQueryResponse {
  /**
   * Cursor token to retrieve next page
   */
  cursor?: string;
  results?: KpiAttributionAggregateDataContainer[];
}

export interface KpiAttributionAsyncAggregationQuery {
  /**
   * Dimension to use as the alternative timestamp for data in the aggregate.  Choosing "eventTime" uses the actual time of the data event.
   * Allowed values: eventTime
   */
  alternateTimeDimension?: "eventTime";
  /**
   * Behaves like a SQL WHERE clause. This is ANDed with the interval parameter. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: KpiAttributionAggregateQueryFilter;
  /**
   * Flattens any multivalued dimensions used in response groups (e.g. ['a','b','c']->'a,b,c')
   */
  flattenMultivaluedDimensions?: boolean;
  /**
   * Granularity aggregates metrics into subpartitions within the time interval specified. The default granularity is the same duration as the interval. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  granularity?: string;
  /**
   * Behaves like a SQL GROUPBY. Allows for multiple levels of grouping as a list of dimensions. Partitions resulting aggregate computations into distinct named subgroups rather than across the entire result set as if it were one group.
   */
  groupBy?: string[];
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * Behaves like a SQL SELECT clause. Only named metrics will be retrieved.
   */
  metrics: string[];
  /**
   * The number of results per page
   */
  pageSize?: number;
  /**
   * Time zone context used to calculate response intervals (this allows resolving DST changes). The interval offset is used even when timeZone is specified. Default is UTC. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Custom derived metric views
   */
  views?: KpiAttributionAggregationView[];
}

export interface Limit {
  key?: string;
  /**
   * Allowed values: agent.assistant, agentic.intent.classifier, agentic.virtual.agents, ai.inference, analytics.agents, analytics.alerting, analytics.data.extraction, analytics, analytics.realtime, analytics.reporting.settings, anomaly.detection, architect, audiohook, audiohook.monitor, audit, auth.api, authorization, automation.testing, bots, bots.voice, business.rules, callback, case.management, cobrowse, content.management, conversation, copilot, dataactions, datatables, directory, dsar, email, employee.engagement, event.orchestration, external.contacts, external.events.data.ingestion, gamification, gcv, gdpr, groups, guides, historical.adherence, infrastructureascode, integrations, intent.miner, internal.messaging, journey, knowledge, language.understanding, learning, limit.registry, marketplace, mcp.analytics.aggregates, mcp, media.communications, messaging, micro.frontend, multi.org, notifications, onboarding, organization.notice, outbound, platform.api, predictive.routing, presence, quality, recording, response.management, routing, scim, screen.monitoring, sda, search, secondary.automation.testing, skills, social.media, speech.and.text.analytics, speech.integration, supportability, task.management, telephony.configuration, usage, users, users.rules, video, voice.transcription, web.deployments, web.messaging, webchat, webhooks, workforce.management.adherence, workforce.management.agent.availability, workforce.management.forecast, workforce.management, workforce.management.scheduling.preferences, workforce.management.self.schedule, workforce.management.shift.trading, system
   */
  namespace?: string;
  value?: number;
}

export interface NumericRange {
  /**
   * Greater than
   */
  gt?: number;
  /**
   * Greater than or equal to
   */
  gte?: number;
  /**
   * Less than
   */
  lt?: number;
  /**
   * Less than or equal to
   */
  lte?: number;
}

export interface ObservationMetricData {
  metric?: string;
  /**
   * List of observations sorted by timestamp in ascending order. This list may be truncated.
   */
  observations?: ObservationValue[];
  qualifier?: string;
  stats?: StatisticalSummary;
  /**
   * Flag for a truncated list of observations. If truncated, the first half of the list of observations will contain the oldest observations and the second half the newest observations.
   */
  truncated?: boolean;
}

export interface ObservationValue {
  /**
   * The address that initiated an action
   */
  addressFrom?: string;
  /**
   * The address receiving an action
   */
  addressTo?: string;
  /**
   * Automatic Number Identification (caller's number)
   */
  ani?: string;
  /**
   * Unique identifier for the conversation
   */
  conversationId?: string;
  /**
   * Session media type that was converted from in case of a media type conversion
   */
  convertedFrom?: string;
  /**
   * Session media type that was converted to in case of a media type conversion
   */
  convertedTo?: string;
  /**
   * The direction of the communication
   * Allowed values: inbound, outbound
   */
  direction?: "inbound" | "outbound";
  /**
   * Dialed number identification service (number dialed by the calling party)
   */
  dnis?: string;
  /**
   * The time at which the observation occurred. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  observationDate: string;
  /**
   * A human readable name identifying the participant
   */
  participantName?: string;
  /**
   * Unique identifier for the language requested for an interaction
   */
  requestedLanguageId?: string;
  /**
   * Unique identifier for a skill requested for an interaction
   */
  requestedRoutingSkillIds?: string[];
  /**
   * All routing types for requested/attempted routing methods
   */
  requestedRoutings?: string[];
  /**
   * Routing priority for the current interaction
   */
  routingPriority?: number;
  scoredAgents?: AnalyticsScoredAgent[];
  /**
   * The unique identifier of this session
   */
  sessionId?: string;
  /**
   * The team id the user is a member of
   */
  teamId?: string;
  /**
   * Complete routing method
   * Allowed values: Bullseye, Conditional, Direct, Last, Manual, Predictive, Preferred, Standard, Vip
   */
  usedRouting?: "Bullseye" | "Conditional" | "Direct" | "Last" | "Manual" | "Predictive" | "Preferred" | "Standard" | "Vip";
  /**
   * Unique identifier for the user
   */
  userId?: string;
}

export interface PagingSpec {
  /**
   * How many pages in
   */
  pageNumber: number;
  /**
   * How many results per page
   */
  pageSize: number;
}

export interface PresenceDetailQueryClause {
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates: PresenceDetailQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface PresenceDetailQueryFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: PresenceDetailQueryClause[];
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates?: PresenceDetailQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface PresenceDetailQueryPredicate {
  /**
   * Left hand side for dimension predicates
   * Allowed values: organizationPresenceId, systemPresence
   */
  dimension?: "organizationPresenceId" | "systemPresence";
  /**
   * Optional operator, default is matches
   * Allowed values: matches, exists, notExists
   */
  operator?: "matches" | "exists" | "notExists";
  /**
   * Right hand side for dimension predicates
   */
  range?: NumericRange;
  /**
   * Optional type, can usually be inferred
   * Allowed values: dimension, property, metric
   */
  type?: "dimension" | "property" | "metric";
  /**
   * Right hand side for dimension predicates
   */
  value?: string;
}

export interface PropertyIndexRequest {
  /**
   * The list of properties to index
   */
  properties: AnalyticsProperty[];
  /**
   * Attach properties to a segment in the indicated session
   */
  sessionId: string;
  /**
   * Attach properties to a segment covering a specific point in time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  targetDate: string;
}

export interface QueueObservationDataContainer {
  data?: ObservationMetricData[];
  /**
   * A mapping from dimension to value
   */
  group?: Record<string, string>;
}

export interface QueueObservationQuery {
  /**
   * Metrics for which to include additional detailed observations
   */
  detailMetrics?: string[];
  /**
   * Filter to return a subset of observations. Expresses boolean logical predicates as well as dimensional filters
   */
  filter: QueueObservationQueryFilter;
  /**
   * Behaves like a SQL SELECT clause. Only named metrics will be retrieved.
   */
  metrics: string[];
}

export interface QueueObservationQueryClause {
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates: QueueObservationQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface QueueObservationQueryFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: QueueObservationQueryClause[];
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates?: QueueObservationQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface QueueObservationQueryPredicate {
  /**
   * Left hand side for dimension predicates
   * Allowed values: mediaType, queueId
   */
  dimension?: "mediaType" | "queueId";
  /**
   * Optional operator, default is matches
   * Allowed values: matches, exists, notExists
   */
  operator?: "matches" | "exists" | "notExists";
  /**
   * Right hand side for dimension predicates
   */
  range?: NumericRange;
  /**
   * Optional type, can usually be inferred
   * Allowed values: dimension, property, metric
   */
  type?: "dimension" | "property" | "metric";
  /**
   * Right hand side for dimension predicates
   */
  value?: string;
}

export interface QueueObservationQueryResponse {
  results?: QueueObservationDataContainer[];
  /**
   * A mapping from system presence to a list of organization presence ids
   */
  systemToOrganizationMappings?: Record<string, string[]>;
}

export interface RateLimitAggregateDataContainer {
  data?: StatisticalResponse[];
  /**
   * A mapping from dimension to value
   */
  group?: Record<string, string>;
}

export interface RateLimitAggregateQueryClause {
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates: RateLimitAggregateQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface RateLimitAggregateQueryFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: RateLimitAggregateQueryClause[];
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates?: RateLimitAggregateQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface RateLimitAggregateQueryPredicate {
  /**
   * Left hand side for dimension predicates
   * Allowed values: correlationId, entityId, limitName, max, namespace, timeUnit, userId
   */
  dimension?: "correlationId" | "entityId" | "limitName" | "max" | "namespace" | "timeUnit" | "userId";
  /**
   * Optional operator, default is matches
   * Allowed values: matches, exists, notExists
   */
  operator?: "matches" | "exists" | "notExists";
  /**
   * Right hand side for dimension predicates
   */
  range?: NumericRange;
  /**
   * Optional type, can usually be inferred
   * Allowed values: dimension, property, metric
   */
  type?: "dimension" | "property" | "metric";
  /**
   * Right hand side for dimension predicates
   */
  value?: string;
}

export interface RateLimitAggregateQueryResponse {
  results?: RateLimitAggregateDataContainer[];
}

export interface RateLimitAggregationQuery {
  /**
   * Dimension to use as the alternative timestamp for data in the aggregate.  Choosing "eventTime" uses the actual time of the data event.
   * Allowed values: eventTime
   */
  alternateTimeDimension?: "eventTime";
  /**
   * Behaves like a SQL WHERE clause. This is ANDed with the interval parameter. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: RateLimitAggregateQueryFilter;
  /**
   * Flattens any multivalued dimensions used in response groups (e.g. ['a','b','c']->'a,b,c')
   */
  flattenMultivaluedDimensions?: boolean;
  /**
   * Granularity aggregates metrics into subpartitions within the time interval specified. The default granularity is the same duration as the interval. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  granularity?: string;
  /**
   * Behaves like a SQL GROUPBY. Allows for multiple levels of grouping as a list of dimensions. Partitions resulting aggregate computations into distinct named subgroups rather than across the entire result set as if it were one group.
   */
  groupBy?: string[];
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * Behaves like a SQL SELECT clause. Only named metrics will be retrieved.
   */
  metrics: string[];
  /**
   * Time zone context used to calculate response intervals (this allows resolving DST changes). The interval offset is used even when timeZone is specified. Default is UTC. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Custom derived metric views
   */
  views?: RateLimitAggregationView[];
}

export interface RateLimitAggregationView {
  /**
   * Type of view you wish to create
   * Allowed values: rangeBound
   */
  function: "rangeBound";
  /**
   * A unique name for this view. Must be distinct from other views and built-in metric names.
   */
  name: string;
  /**
   * Range of numbers for slicing up data
   */
  range?: AggregationRange;
  /**
   * Target metric name
   * Allowed values: oRateLimitRecorded
   */
  target: "oRateLimitRecorded";
}

export interface ReportingExportJobListing {
  entities?: ReportingExportJobResponse[];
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

export interface ReportingExportJobRequest {
  /**
   * The list of columns for which chart is going to be displayed in export
   */
  chartColumns?: ChartColumn[];
  /**
   * The user supplied csv delimiter string value either of type 'comma' or 'semicolon' permitted for the export request
   * Allowed values: SEMICOLON, COMMA
   */
  csvDelimiter?: "SEMICOLON" | "COMMA";
  /**
   * Indicates the duration format for the exports
   * Allowed values: Seconds, Milliseconds, Hhmmss, Hms
   */
  durationFormat?: "Seconds" | "Milliseconds" | "Hhmmss" | "Hms";
  /**
   * Excludes empty rows from the exports
   */
  excludeEmptyRows?: boolean;
  /**
   * The requested format of the exported data
   * Allowed values: CSV, PDF
   */
  exportFormat: "CSV" | "PDF";
  /**
   * Filters to apply to create the view
   */
  filter: ViewFilter;
  /**
   * Indicates if custom participant attributes will be exported
   */
  hasCustomParticipantAttributes?: boolean;
  /**
   * Indicates if durations are formatted in hh:mm:ss format instead of ms
   */
  hasFormatDurations?: boolean;
  /**
   * Indicates if media type will be split in aggregate detail exports
   */
  hasSplitByMedia?: boolean;
  /**
   * Indicates if filters will be split in aggregate detail exports
   */
  hasSplitFilters?: boolean;
  /**
   * Indicates if summary row needs to be present in exports
   */
  hasSummaryRow?: boolean;
  /**
   * Indicates whether to include selected duration format to the column headers
   */
  includeDurationFormatInHeader?: boolean;
  /**
   * The time period used to limit the the exported data. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * The locale used for localization of the exported data, i.e. en-US, es
   */
  locale: string;
  /**
   * The user supplied name of the export request
   */
  name: string;
  /**
   * The Period of the request in which to break down the intervals. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  period: string;
  /**
   * Indicates if the request has been marked as read
   */
  read?: boolean;
  /**
   * The list of email recipients for the exports
   */
  recipientEmails?: string[];
  /**
   * The list of ordered selected columns from the export view by the user
   */
  selectedColumns?: SelectedColumns[];
  /**
   * The requested timezone of the exported data. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone: string;
  /**
   * The type of view export job to be created
   * Allowed values: QUEUE_PERFORMANCE_SUMMARY_VIEW, QUEUE_PERFORMANCE_DETAIL_VIEW, INTERACTION_SEARCH_VIEW, AGENT_PERFORMANCE_SUMMARY_VIEW, AGENT_PERFORMANCE_DETAIL_VIEW, AGENT_STATUS_SUMMARY_VIEW, AGENT_STATUS_DETAIL_VIEW, AGENT_EVALUATION_SUMMARY_VIEW, AGENT_EVALUATION_DETAIL_VIEW, AGENT_QUEUE_DETAIL_VIEW, AGENT_INTERACTION_DETAIL_VIEW, ABANDON_INSIGHTS_VIEW, SKILLS_PERFORMANCE_VIEW, SURVEY_FORM_PERFORMANCE_SUMMARY_VIEW, SURVEY_FORM_PERFORMANCE_DETAIL_VIEW, DNIS_PERFORMANCE_SUMMARY_VIEW, DNIS_PERFORMANCE_DETAIL_VIEW, WRAP_UP_PERFORMANCE_SUMMARY_VIEW, AGENT_WRAP_UP_PERFORMANCE_DETAIL_VIEW, QUEUE_ACTIVITY_SUMMARY_VIEW, QUEUE_ACTIVITY_DETAIL_VIEW, AGENT_QUEUE_ACTIVITY_SUMMARY_VIEW, QUEUE_AGENT_DETAIL_VIEW, QUEUE_INTERACTION_DETAIL_VIEW, AGENT_SCHEDULE_DETAIL_VIEW, IVR_PERFORMANCE_SUMMARY_VIEW, IVR_PERFORMANCE_DETAIL_VIEW, ANSWER_INSIGHTS_VIEW, HANDLE_INSIGHTS_VIEW, TALK_INSIGHTS_VIEW, HOLD_INSIGHTS_VIEW, ACW_INSIGHTS_VIEW, WAIT_INSIGHTS_VIEW, AGENT_WRAP_UP_PERFORMANCE_INTERVAL_DETAIL_VIEW, FLOW_OUTCOME_SUMMARY_VIEW, FLOW_OUTCOME_PERFORMANCE_DETAIL_VIEW, FLOW_OUTCOME_PERFORMANCE_INTERVAL_DETAIL_VIEW, FLOW_DESTINATION_SUMMARY_VIEW, FLOW_DESTINATION_DETAIL_VIEW, API_USAGE_VIEW, SCHEDULED_CALLBACKS_VIEW, CONTENT_SEARCH_VIEW, LANDING_PAGE, DASHBOARD_SUMMARY, DASHBOARD_DETAIL, DASHBOARD_USERS, DASHBOARD_USERS_DETAIL, JOURNEY_ACTION_MAP_SUMMARY_VIEW, JOURNEY_OUTCOME_SUMMARY_VIEW, JOURNEY_SEGMENT_SUMMARY_VIEW, AGENT_DEVELOPMENT_DETAIL_VIEW, AGENT_DEVELOPMENT_DETAIL_ME_VIEW, AGENT_DEVELOPMENT_SUMMARY_VIEW, AGENT_PERFORMANCE_ME_VIEW, AGENT_STATUS_ME_VIEW, AGENT_EVALUATION_ME_VIEW, AGENT_SCORECARD_VIEW, AGENT_SCORECARD_ME_VIEW, AGENT_GAMIFICATION_LEADERSHIP_VIEW, AGENT_SCHEDULE_ME_VIEW, BOT_PERFORMANCE_SUMMARY_VIEW, BOT_PERFORMANCE_DETAIL_VIEW, SCHEDULED_EXPORTS_VIEW, TOPIC_TREND_SUMMARY_VIEW, TOPIC_TREND_DETAIL_VIEW, ACTION_MAP_BLOCKED_CONSTRAINTS_DETAIL_VIEW, ACTION_MAP_BLOCKED_CONSTRAINTS_INTERVAL_DETAIL_VIEW, FLOW_MILESTONE_PERFORMANCE_DETAIL_VIEW, FLOW_MILESTONE_PERFORMANCE_INTERVAL_DETAIL_VIEW, AGENT_TOPIC_SUMMARY_VIEW, AGENT_TOPIC_DETAIL_VIEW, QUEUE_TOPIC_SUMMARY_VIEW, QUEUE_TOPIC_DETAIL_VIEW, FLOW_TOPIC_SUMMARY_VIEW, FLOW_TOPIC_DETAIL_VIEW, AGENT_INTERACTIONS_ME_VIEW, ALERT_RULES_VIEW, CONFIGURE_ALERT_RULE_VIEW, PREDICTIVE_ROUTING_VIEW, PREDICTIVE_ROUTING_QUEUE_OVERVIEW, PREDICTIVE_ROUTING_MODEL_VIEW, PREDICTIVE_ROUTING_IMPACT_VIEW, DATA_ACTIONS_PERFORMANCE_SUMMARY_VIEW, DATA_ACTIONS_PERFORMANCE_DETAIL_VIEW, AGENT_TIMELINE_SUMMARY_VIEW, AGENT_TIMELINE_DETAIL_VIEW, AGENT_LOGIN_LOGOUT_SUMMARY_VIEW, AGENT_LOGIN_LOGOUT_DETAIL_VIEW, CAMPAIGN_PERFORMANCE_SUMMARY_VIEW, CAMPAIGN_PERFORMANCE_DETAIL_VIEW, KNOWLEDGE_PERFORMANCE_VIEW, AGENT_SCORECARD_INSIGHTS_SUMMARY_VIEW, AGENT_SCORECARD_INSIGHTS_DETAIL_VIEW, QUEUE_WRAPUP_DETAIL_VIEW, INTERACTION_DETAIL_VIEW, CAMPAIGN_INTERACTION_DETAIL_VIEW, CAMPAIGN_ATTEMPT_DETAIL_VIEW, WORKITEM_PERFORMANCE_SUMMARY_VIEW, AGENT_ASSIST_PERFORMANCE_VIEW, CONTACT_CENTER_PERFORMANCE_VIEW, QUEUE_ROUTING_PERFORMANCE_VIEW, AGENT_WORKITEM_PERFORMANCE_SUMMARY_VIEW, AGENT_WORKITEM_PERFORMANCE_DETAIL_VIEW, QUEUE_WORKITEM_PERFORMANCE_SUMMARY_VIEW, QUEUE_WORKITEM_PERFORMANCE_DETAIL_VIEW, EMAIL_AGENT_PERFORMANCE_SUMMARY_VIEW, EMAIL_AGENT_PERFORMANCE_DETAIL_VIEW, MESSAGING_AGENT_PERFORMANCE_SUMMARY_VIEW, MESSAGING_AGENT_PERFORMANCE_DETAIL_VIEW, EMAIL_QUEUE_PERFORMANCE_SUMMARY_VIEW, EMAIL_QUEUE_PERFORMANCE_DETAIL_VIEW, MESSAGING_QUEUE_PERFORMANCE_SUMMARY_VIEW, MESSAGING_QUEUE_PERFORMANCE_DETAIL_VIEW, SOCIAL_LISTENING_VIEW, SOCIAL_LISTENING_POSTS_VIEW, AGENT_PERFORMANCE_TIMELINE_DETAIL_VIEW, DASHBOARD_SLIDESHOWS, DASHBOARD_SLIDESHOWS_DETAIL, AGENT_COPILOT_PERFORMANCE_VIEW, AGENT_ASSIGNED_EVALUATION_ME_VIEW, VIRTUAL_AGENT_PERFORMANCE_VIEW, CONTENT_EXPLORATION_VIEW, EVALUATION_PERFORMANCE_SUMMARY_VIEW, EVALUATION_PERFORMANCE_DETAIL_VIEW, EVALUATION_PERFORMANCE_QUESTION_GROUP_DETAIL_VIEW, EVALUATION_PERFORMANCE_QUESTION_DETAIL_VIEW, QUEUE_WORKITEM_ACTIVITY_SUMMARY_VIEW, QUEUE_WORKITEM_ACTIVITY_DETAIL_VIEW, DIGITAL_ADOPTION_VIEW, DIGITAL_INTENT_VIEW, DIGITAL_PERFORMANCE_VIEW, COPILOT_USAGE_VIEW, PREDICTIVE_ROUTING_THROUGHPUT_VIEW, QUEUE_SKILL_EXPRESSION_PERFORMANCE_VIEW, AGENTIC_VIRTUAL_AGENT_PERFORMANCE_VIEW, CALLBACK_QUEUE_PERFORMANCE_SUMMARY_VIEW, CALLBACK_QUEUE_PERFORMANCE_DETAIL_VIEW, CASE_PERFORMANCE_SUMMARY_VIEW, CASE_PERFORMANCE_DETAIL_VIEW, AGENT_CASE_PERFORMANCE_SUMMARY_VIEW, AGENT_CASE_PERFORMANCE_DETAIL_VIEW
   */
  viewType: string;
}

export interface ReportingExportJobResponse {
  /**
   * The list of columns for which chart is going to be displayed in export
   */
  chartColumns?: ChartColumn[];
  /**
   * The created date/time of the request. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  createdDateTime: string;
  /**
   * The user supplied csv delimiter string value either of type 'comma' or 'semicolon' permitted for the export request
   * Allowed values: SEMICOLON, COMMA
   */
  csvDelimiter?: "SEMICOLON" | "COMMA";
  /**
   * The url to download the request if it's status is completed
   */
  downloadUrl?: string;
  /**
   * Indicates the duration format for the exports
   * Allowed values: Seconds, Milliseconds, Hhmmss, Hms
   */
  durationFormat?: "Seconds" | "Milliseconds" | "Hhmmss" | "Hms";
  /**
   * The optional error message in case the export fail to email
   */
  emailErrorDescription?: string;
  /**
   * The status of individual email addresses as a map
   */
  emailStatuses?: Record<string, string>;
  enabled?: boolean;
  /**
   * Excludes empty rows from the exports
   */
  excludeEmptyRows?: boolean;
  /**
   * Indicates whether the export run is allowed to rerun
   */
  exportAllowedToRerun?: boolean;
  /**
   * The error message in case the export request failed
   * Allowed values: FAILED_CONVERTING_EXPORT_JOB, FAILED_NO_DATA_EXPORT_JOB_FOUND, FAILED_GETTING_DATA_FROM_SERVICE, FAILED_GENERATING_TEMP_FILE, FAILED_SAVING_FILE_TO_S3, FAILED_NOTIFYING_SKYWALKER_OF_DOWNLOAD, FAILED_BUILDING_DOWNLOAD_URL_FROM_SKYWALKER_RESPONSE, FAILED_CONVERTING_EXPORT_JOB_TO_QUEUE_PERFORMANCE_JOB, EXPORT_TYPE_NOT_IMPLEMENTED, REACHED_MAXIMUM_ATTEMPT_OF_RETRY, FAILED_LONG_RUNNING_EXPORT, TOO_MANY_REQUESTS_FROM_AN_ORGANIZATION, FAILED_AS_EXPORT_FILE_SIZE_IS_GREATER_THAN_10MB, NOT_AUTHORIZED_TO_VIEW_EXPORT, STATIC_LINK_EXPORT_FAILED, TOO_MANY_SEARCH_CRITERIA, SEARCH_CRITERIA_VALUES_EXCEED_LIMIT, EXPORT_EMAIL_FILE_SIZE_EXCEEDED_LIMIT, CIRCUIT_BREAKER_OPEN_FOR_VIEW_TYPE, BAD_REQUEST_SCHEDULED_RUN
   */
  exportErrorMessagesType?: string;
  /**
   * The requested format of the exported data
   * Allowed values: CSV, PDF
   */
  exportFormat: "CSV" | "PDF";
  /**
   * Filters to apply to create the view
   */
  filter: ViewFilter;
  /**
   * Indicates if custom participant attributes will be exported
   */
  hasCustomParticipantAttributes?: boolean;
  /**
   * Indicates if durations are formatted in hh:mm:ss format instead of ms
   */
  hasFormatDurations?: boolean;
  /**
   * Indicates if media type will be split in aggregate detail exports
   */
  hasSplitByMedia?: boolean;
  /**
   * Indicates if filters will be split in aggregate detail exports
   */
  hasSplitFilters?: boolean;
  /**
   * Indicates if summary row needs to be present in exports
   */
  hasSummaryRow?: boolean;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Indicates whether to include selected duration format to the column headers
   */
  includeDurationFormatInHeader?: boolean;
  /**
   * The time period used to limit the the exported data. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * The locale use for localization of the exported data, i.e. en-us, es-mx
   */
  locale: string;
  /**
   * The last modified date/time of the request. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  modifiedDateTime: string;
  name?: string;
  /**
   * The percentage of the job that has completed processing
   */
  percentageComplete: number;
  /**
   * The Period of the request in which to break down the intervals. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  period: string;
  /**
   * Indicates if the request has been marked as read
   */
  read: boolean;
  /**
   * The list of email recipients for the exports
   */
  recipientEmails?: string[];
  /**
   * The unique run id of the export schedule execute
   */
  runId: string;
  /**
   * The list of ordered selected columns from the export view by the user
   */
  selectedColumns?: SelectedColumns[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The current status of the export request
   * Allowed values: SUBMITTED, RUNNING, CANCELLING, CANCELLED, COMPLETED, COMPLETED_WITH_PARTIAL_RESULTS, FAILED
   */
  status: "SUBMITTED" | "RUNNING" | "CANCELLING" | "CANCELLED" | "COMPLETED" | "COMPLETED_WITH_PARTIAL_RESULTS" | "FAILED";
  /**
   * The requested timezone of the exported data. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone: string;
  /**
   * The type of view export job to be created
   * Allowed values: QUEUE_PERFORMANCE_SUMMARY_VIEW, QUEUE_PERFORMANCE_DETAIL_VIEW, INTERACTION_SEARCH_VIEW, AGENT_PERFORMANCE_SUMMARY_VIEW, AGENT_PERFORMANCE_DETAIL_VIEW, AGENT_STATUS_SUMMARY_VIEW, AGENT_STATUS_DETAIL_VIEW, AGENT_EVALUATION_SUMMARY_VIEW, AGENT_EVALUATION_DETAIL_VIEW, AGENT_QUEUE_DETAIL_VIEW, AGENT_INTERACTION_DETAIL_VIEW, ABANDON_INSIGHTS_VIEW, SKILLS_PERFORMANCE_VIEW, SURVEY_FORM_PERFORMANCE_SUMMARY_VIEW, SURVEY_FORM_PERFORMANCE_DETAIL_VIEW, DNIS_PERFORMANCE_SUMMARY_VIEW, DNIS_PERFORMANCE_DETAIL_VIEW, WRAP_UP_PERFORMANCE_SUMMARY_VIEW, AGENT_WRAP_UP_PERFORMANCE_DETAIL_VIEW, QUEUE_ACTIVITY_SUMMARY_VIEW, QUEUE_ACTIVITY_DETAIL_VIEW, AGENT_QUEUE_ACTIVITY_SUMMARY_VIEW, QUEUE_AGENT_DETAIL_VIEW, QUEUE_INTERACTION_DETAIL_VIEW, AGENT_SCHEDULE_DETAIL_VIEW, IVR_PERFORMANCE_SUMMARY_VIEW, IVR_PERFORMANCE_DETAIL_VIEW, ANSWER_INSIGHTS_VIEW, HANDLE_INSIGHTS_VIEW, TALK_INSIGHTS_VIEW, HOLD_INSIGHTS_VIEW, ACW_INSIGHTS_VIEW, WAIT_INSIGHTS_VIEW, AGENT_WRAP_UP_PERFORMANCE_INTERVAL_DETAIL_VIEW, FLOW_OUTCOME_SUMMARY_VIEW, FLOW_OUTCOME_PERFORMANCE_DETAIL_VIEW, FLOW_OUTCOME_PERFORMANCE_INTERVAL_DETAIL_VIEW, FLOW_DESTINATION_SUMMARY_VIEW, FLOW_DESTINATION_DETAIL_VIEW, API_USAGE_VIEW, SCHEDULED_CALLBACKS_VIEW, CONTENT_SEARCH_VIEW, LANDING_PAGE, DASHBOARD_SUMMARY, DASHBOARD_DETAIL, DASHBOARD_USERS, DASHBOARD_USERS_DETAIL, JOURNEY_ACTION_MAP_SUMMARY_VIEW, JOURNEY_OUTCOME_SUMMARY_VIEW, JOURNEY_SEGMENT_SUMMARY_VIEW, AGENT_DEVELOPMENT_DETAIL_VIEW, AGENT_DEVELOPMENT_DETAIL_ME_VIEW, AGENT_DEVELOPMENT_SUMMARY_VIEW, AGENT_PERFORMANCE_ME_VIEW, AGENT_STATUS_ME_VIEW, AGENT_EVALUATION_ME_VIEW, AGENT_SCORECARD_VIEW, AGENT_SCORECARD_ME_VIEW, AGENT_GAMIFICATION_LEADERSHIP_VIEW, AGENT_SCHEDULE_ME_VIEW, BOT_PERFORMANCE_SUMMARY_VIEW, BOT_PERFORMANCE_DETAIL_VIEW, SCHEDULED_EXPORTS_VIEW, TOPIC_TREND_SUMMARY_VIEW, TOPIC_TREND_DETAIL_VIEW, ACTION_MAP_BLOCKED_CONSTRAINTS_DETAIL_VIEW, ACTION_MAP_BLOCKED_CONSTRAINTS_INTERVAL_DETAIL_VIEW, FLOW_MILESTONE_PERFORMANCE_DETAIL_VIEW, FLOW_MILESTONE_PERFORMANCE_INTERVAL_DETAIL_VIEW, AGENT_TOPIC_SUMMARY_VIEW, AGENT_TOPIC_DETAIL_VIEW, QUEUE_TOPIC_SUMMARY_VIEW, QUEUE_TOPIC_DETAIL_VIEW, FLOW_TOPIC_SUMMARY_VIEW, FLOW_TOPIC_DETAIL_VIEW, AGENT_INTERACTIONS_ME_VIEW, ALERT_RULES_VIEW, CONFIGURE_ALERT_RULE_VIEW, PREDICTIVE_ROUTING_VIEW, PREDICTIVE_ROUTING_QUEUE_OVERVIEW, PREDICTIVE_ROUTING_MODEL_VIEW, PREDICTIVE_ROUTING_IMPACT_VIEW, DATA_ACTIONS_PERFORMANCE_SUMMARY_VIEW, DATA_ACTIONS_PERFORMANCE_DETAIL_VIEW, AGENT_TIMELINE_SUMMARY_VIEW, AGENT_TIMELINE_DETAIL_VIEW, AGENT_LOGIN_LOGOUT_SUMMARY_VIEW, AGENT_LOGIN_LOGOUT_DETAIL_VIEW, CAMPAIGN_PERFORMANCE_SUMMARY_VIEW, CAMPAIGN_PERFORMANCE_DETAIL_VIEW, KNOWLEDGE_PERFORMANCE_VIEW, AGENT_SCORECARD_INSIGHTS_SUMMARY_VIEW, AGENT_SCORECARD_INSIGHTS_DETAIL_VIEW, QUEUE_WRAPUP_DETAIL_VIEW, INTERACTION_DETAIL_VIEW, CAMPAIGN_INTERACTION_DETAIL_VIEW, CAMPAIGN_ATTEMPT_DETAIL_VIEW, WORKITEM_PERFORMANCE_SUMMARY_VIEW, AGENT_ASSIST_PERFORMANCE_VIEW, CONTACT_CENTER_PERFORMANCE_VIEW, QUEUE_ROUTING_PERFORMANCE_VIEW, AGENT_WORKITEM_PERFORMANCE_SUMMARY_VIEW, AGENT_WORKITEM_PERFORMANCE_DETAIL_VIEW, QUEUE_WORKITEM_PERFORMANCE_SUMMARY_VIEW, QUEUE_WORKITEM_PERFORMANCE_DETAIL_VIEW, EMAIL_AGENT_PERFORMANCE_SUMMARY_VIEW, EMAIL_AGENT_PERFORMANCE_DETAIL_VIEW, MESSAGING_AGENT_PERFORMANCE_SUMMARY_VIEW, MESSAGING_AGENT_PERFORMANCE_DETAIL_VIEW, EMAIL_QUEUE_PERFORMANCE_SUMMARY_VIEW, EMAIL_QUEUE_PERFORMANCE_DETAIL_VIEW, MESSAGING_QUEUE_PERFORMANCE_SUMMARY_VIEW, MESSAGING_QUEUE_PERFORMANCE_DETAIL_VIEW, SOCIAL_LISTENING_VIEW, SOCIAL_LISTENING_POSTS_VIEW, AGENT_PERFORMANCE_TIMELINE_DETAIL_VIEW, DASHBOARD_SLIDESHOWS, DASHBOARD_SLIDESHOWS_DETAIL, AGENT_COPILOT_PERFORMANCE_VIEW, AGENT_ASSIGNED_EVALUATION_ME_VIEW, VIRTUAL_AGENT_PERFORMANCE_VIEW, CONTENT_EXPLORATION_VIEW, EVALUATION_PERFORMANCE_SUMMARY_VIEW, EVALUATION_PERFORMANCE_DETAIL_VIEW, EVALUATION_PERFORMANCE_QUESTION_GROUP_DETAIL_VIEW, EVALUATION_PERFORMANCE_QUESTION_DETAIL_VIEW, QUEUE_WORKITEM_ACTIVITY_SUMMARY_VIEW, QUEUE_WORKITEM_ACTIVITY_DETAIL_VIEW, DIGITAL_ADOPTION_VIEW, DIGITAL_INTENT_VIEW, DIGITAL_PERFORMANCE_VIEW, COPILOT_USAGE_VIEW, PREDICTIVE_ROUTING_THROUGHPUT_VIEW, QUEUE_SKILL_EXPRESSION_PERFORMANCE_VIEW, AGENTIC_VIRTUAL_AGENT_PERFORMANCE_VIEW, CALLBACK_QUEUE_PERFORMANCE_SUMMARY_VIEW, CALLBACK_QUEUE_PERFORMANCE_DETAIL_VIEW, CASE_PERFORMANCE_SUMMARY_VIEW, CASE_PERFORMANCE_DETAIL_VIEW, AGENT_CASE_PERFORMANCE_SUMMARY_VIEW, AGENT_CASE_PERFORMANCE_DETAIL_VIEW
   */
  viewType: string;
}

export interface ReportingExportMetadataJobListing {
  entities?: ReportingExportMetadataJobResponse[];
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

export interface ReportingExportMetadataJobResponse {
  /**
   * The list of available column ids for the export metadata
   */
  availableColumnIds?: string[];
  /**
   * The date limitations of the export metadata
   */
  dateLimitations?: string;
  /**
   * The list of dependent column ids for the export metadata
   */
  dependentColumnIds?: Record<string, string[]>;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * The list of required column ids for the export metadata
   */
  requiredColumnIds?: string[];
  /**
   * The list of required filters for the export metadata
   */
  requiredFilters?: string[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The list of supported filters for the export metadata
   */
  supportedFilters?: string[];
  /**
   * The view type of the export metadata
   * Allowed values: QUEUE_PERFORMANCE_SUMMARY_VIEW, QUEUE_PERFORMANCE_DETAIL_VIEW, INTERACTION_SEARCH_VIEW, AGENT_PERFORMANCE_SUMMARY_VIEW, AGENT_PERFORMANCE_DETAIL_VIEW, AGENT_STATUS_SUMMARY_VIEW, AGENT_STATUS_DETAIL_VIEW, AGENT_EVALUATION_SUMMARY_VIEW, AGENT_EVALUATION_DETAIL_VIEW, AGENT_QUEUE_DETAIL_VIEW, AGENT_INTERACTION_DETAIL_VIEW, ABANDON_INSIGHTS_VIEW, SKILLS_PERFORMANCE_VIEW, SURVEY_FORM_PERFORMANCE_SUMMARY_VIEW, SURVEY_FORM_PERFORMANCE_DETAIL_VIEW, DNIS_PERFORMANCE_SUMMARY_VIEW, DNIS_PERFORMANCE_DETAIL_VIEW, WRAP_UP_PERFORMANCE_SUMMARY_VIEW, AGENT_WRAP_UP_PERFORMANCE_DETAIL_VIEW, QUEUE_ACTIVITY_SUMMARY_VIEW, QUEUE_ACTIVITY_DETAIL_VIEW, AGENT_QUEUE_ACTIVITY_SUMMARY_VIEW, QUEUE_AGENT_DETAIL_VIEW, QUEUE_INTERACTION_DETAIL_VIEW, AGENT_SCHEDULE_DETAIL_VIEW, IVR_PERFORMANCE_SUMMARY_VIEW, IVR_PERFORMANCE_DETAIL_VIEW, ANSWER_INSIGHTS_VIEW, HANDLE_INSIGHTS_VIEW, TALK_INSIGHTS_VIEW, HOLD_INSIGHTS_VIEW, ACW_INSIGHTS_VIEW, WAIT_INSIGHTS_VIEW, AGENT_WRAP_UP_PERFORMANCE_INTERVAL_DETAIL_VIEW, FLOW_OUTCOME_SUMMARY_VIEW, FLOW_OUTCOME_PERFORMANCE_DETAIL_VIEW, FLOW_OUTCOME_PERFORMANCE_INTERVAL_DETAIL_VIEW, FLOW_DESTINATION_SUMMARY_VIEW, FLOW_DESTINATION_DETAIL_VIEW, API_USAGE_VIEW, SCHEDULED_CALLBACKS_VIEW, CONTENT_SEARCH_VIEW, LANDING_PAGE, DASHBOARD_SUMMARY, DASHBOARD_DETAIL, DASHBOARD_USERS, DASHBOARD_USERS_DETAIL, JOURNEY_ACTION_MAP_SUMMARY_VIEW, JOURNEY_OUTCOME_SUMMARY_VIEW, JOURNEY_SEGMENT_SUMMARY_VIEW, AGENT_DEVELOPMENT_DETAIL_VIEW, AGENT_DEVELOPMENT_DETAIL_ME_VIEW, AGENT_DEVELOPMENT_SUMMARY_VIEW, AGENT_PERFORMANCE_ME_VIEW, AGENT_STATUS_ME_VIEW, AGENT_EVALUATION_ME_VIEW, AGENT_SCORECARD_VIEW, AGENT_SCORECARD_ME_VIEW, AGENT_GAMIFICATION_LEADERSHIP_VIEW, AGENT_SCHEDULE_ME_VIEW, BOT_PERFORMANCE_SUMMARY_VIEW, BOT_PERFORMANCE_DETAIL_VIEW, SCHEDULED_EXPORTS_VIEW, TOPIC_TREND_SUMMARY_VIEW, TOPIC_TREND_DETAIL_VIEW, ACTION_MAP_BLOCKED_CONSTRAINTS_DETAIL_VIEW, ACTION_MAP_BLOCKED_CONSTRAINTS_INTERVAL_DETAIL_VIEW, FLOW_MILESTONE_PERFORMANCE_DETAIL_VIEW, FLOW_MILESTONE_PERFORMANCE_INTERVAL_DETAIL_VIEW, AGENT_TOPIC_SUMMARY_VIEW, AGENT_TOPIC_DETAIL_VIEW, QUEUE_TOPIC_SUMMARY_VIEW, QUEUE_TOPIC_DETAIL_VIEW, FLOW_TOPIC_SUMMARY_VIEW, FLOW_TOPIC_DETAIL_VIEW, AGENT_INTERACTIONS_ME_VIEW, ALERT_RULES_VIEW, CONFIGURE_ALERT_RULE_VIEW, PREDICTIVE_ROUTING_VIEW, PREDICTIVE_ROUTING_QUEUE_OVERVIEW, PREDICTIVE_ROUTING_MODEL_VIEW, PREDICTIVE_ROUTING_IMPACT_VIEW, DATA_ACTIONS_PERFORMANCE_SUMMARY_VIEW, DATA_ACTIONS_PERFORMANCE_DETAIL_VIEW, AGENT_TIMELINE_SUMMARY_VIEW, AGENT_TIMELINE_DETAIL_VIEW, AGENT_LOGIN_LOGOUT_SUMMARY_VIEW, AGENT_LOGIN_LOGOUT_DETAIL_VIEW, CAMPAIGN_PERFORMANCE_SUMMARY_VIEW, CAMPAIGN_PERFORMANCE_DETAIL_VIEW, KNOWLEDGE_PERFORMANCE_VIEW, AGENT_SCORECARD_INSIGHTS_SUMMARY_VIEW, AGENT_SCORECARD_INSIGHTS_DETAIL_VIEW, QUEUE_WRAPUP_DETAIL_VIEW, INTERACTION_DETAIL_VIEW, CAMPAIGN_INTERACTION_DETAIL_VIEW, CAMPAIGN_ATTEMPT_DETAIL_VIEW, WORKITEM_PERFORMANCE_SUMMARY_VIEW, AGENT_ASSIST_PERFORMANCE_VIEW, CONTACT_CENTER_PERFORMANCE_VIEW, QUEUE_ROUTING_PERFORMANCE_VIEW, AGENT_WORKITEM_PERFORMANCE_SUMMARY_VIEW, AGENT_WORKITEM_PERFORMANCE_DETAIL_VIEW, QUEUE_WORKITEM_PERFORMANCE_SUMMARY_VIEW, QUEUE_WORKITEM_PERFORMANCE_DETAIL_VIEW, EMAIL_AGENT_PERFORMANCE_SUMMARY_VIEW, EMAIL_AGENT_PERFORMANCE_DETAIL_VIEW, MESSAGING_AGENT_PERFORMANCE_SUMMARY_VIEW, MESSAGING_AGENT_PERFORMANCE_DETAIL_VIEW, EMAIL_QUEUE_PERFORMANCE_SUMMARY_VIEW, EMAIL_QUEUE_PERFORMANCE_DETAIL_VIEW, MESSAGING_QUEUE_PERFORMANCE_SUMMARY_VIEW, MESSAGING_QUEUE_PERFORMANCE_DETAIL_VIEW, SOCIAL_LISTENING_VIEW, SOCIAL_LISTENING_POSTS_VIEW, AGENT_PERFORMANCE_TIMELINE_DETAIL_VIEW, DASHBOARD_SLIDESHOWS, DASHBOARD_SLIDESHOWS_DETAIL, AGENT_COPILOT_PERFORMANCE_VIEW, AGENT_ASSIGNED_EVALUATION_ME_VIEW, VIRTUAL_AGENT_PERFORMANCE_VIEW, CONTENT_EXPLORATION_VIEW, EVALUATION_PERFORMANCE_SUMMARY_VIEW, EVALUATION_PERFORMANCE_DETAIL_VIEW, EVALUATION_PERFORMANCE_QUESTION_GROUP_DETAIL_VIEW, EVALUATION_PERFORMANCE_QUESTION_DETAIL_VIEW, QUEUE_WORKITEM_ACTIVITY_SUMMARY_VIEW, QUEUE_WORKITEM_ACTIVITY_DETAIL_VIEW, DIGITAL_ADOPTION_VIEW, DIGITAL_INTENT_VIEW, DIGITAL_PERFORMANCE_VIEW, COPILOT_USAGE_VIEW, PREDICTIVE_ROUTING_THROUGHPUT_VIEW, QUEUE_SKILL_EXPRESSION_PERFORMANCE_VIEW, AGENTIC_VIRTUAL_AGENT_PERFORMANCE_VIEW, CALLBACK_QUEUE_PERFORMANCE_SUMMARY_VIEW, CALLBACK_QUEUE_PERFORMANCE_DETAIL_VIEW, CASE_PERFORMANCE_SUMMARY_VIEW, CASE_PERFORMANCE_DETAIL_VIEW, AGENT_CASE_PERFORMANCE_SUMMARY_VIEW, AGENT_CASE_PERFORMANCE_DETAIL_VIEW
   */
  viewType?: string;
}

export interface ReportingTurn {
  /**
   * The bot flow 'ask' action associated with this reporting turn (e.g. AskForIntent).
   */
  askAction?: ReportingTurnAction;
  /**
   * Result of the bot flow 'ask' action.
   * Allowed values: SuccessCollection, SuccessConfirmationYes, SuccessConfirmationNo, SkippedCollection, PartialCollection, GuardrailsViolation, NoMatchCollection, NoMatchConfirmation, AgentRequestedByUser, ConfirmationRequired, Error, ExpressionError, NoInputCollection, NoInputConfirmation, DisambiguationRequired, SuccessDisambiguation, SuccessDisambiguationNone, NoMatchDisambiguation, NoInputDisambiguation
   */
  askActionResult?: string;
  /**
   * The details related to the invoking and invoked flows of the bot flow session.
   */
  botFlowInvocationEvents?: ReportingTurnBotFlowInvocationEvent[];
  /**
   * The bot prompts associated with this reporting turn.
   */
  botPrompts?: string[];
  /**
   * The conversation details, across potentially multiple Bot Flow sessions.
   */
  conversation?: AddressableEntityRef;
  /**
   * Timestamp indicating when the original turn was completed. Note: The 'interval' query param uses this timestamp to filter the output. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCompleted?: string;
  /**
   * Timestamp indicating when the original turn was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Timestamp indicating the datetime when the input came from the user. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateInputStarted?: string;
  /**
   * The executionFrameId of the ask action within the reportingTurn.
   */
  executionFrameId?: string;
  /**
   * Metadata of any Guardrail events that occurred in the reporting turn.
   */
  guardrailEvents?: ReportingTurnGuardrailEvent[];
  /**
   * The intent and associated slots detected during this reporting turn.
   */
  intent?: ReportingTurnIntent;
  /**
   * The knowledge data captured during this reporting turn.
   */
  knowledge?: ReportingTurnKnowledge;
  /**
   * The knowledge data captured during this reporting turn.
   */
  knowledgeBaseEvents?: ReportingTurnKnowledgeEvents;
  /**
   * The details related to end of bot flow session.
   */
  sessionEndDetails?: SessionEndDetails;
  /**
   * The bot session ID that this reporting turn is grouped under.
   */
  sessionId?: string;
  /**
   * Metadata of tool calls carried out in the reporting turn.
   */
  toolCalls?: ReportingTurnToolCall[];
  /**
   * The chosen user input associated with this reporting turn.
   */
  userInput?: string;
}

export interface ReportingTurnAction {
  /**
   * The ID of the action in the bot flow.
   */
  actionId?: string;
  /**
   * The name of the action in the bot flow.
   */
  actionName?: string;
  /**
   * The number of the action in the bot flow.
   */
  actionNumber?: number;
  /**
   * Allowed values: AskForAuthenticationAction, AddFlowMilestoneAction, AskForNLUIntentAction, AskForBooleanAction, AskForPaymentAction, AskForSlotAction, AskSurveyQuestionAction, AskForNLUNextIntentAction, AssignCustomerSegmentAction, BotState, CallAgenticVirtualAgentAction, CallBotFlowAction, CallDigitalBotFlowAction, CallTaskAction, CallGuideAction, ClearSlotAction, ClearUtilizationLabelAction, DisconnectAction, EndTaskAction, ExitBotFlowAction, UpdateVariableAction, CommunicateAction, DecisionAction, FindEmergencyGroupAction, FindGrammarAction, FindGrammarByIdAction, FindGroupAction, FindLanguageSkillAction, FindQueueAction, FindQueueByIdAction, FindScheduleAction, FindScheduleGroupAction, FindSkillAction, FindSystemPromptAction, FindUserAction, FindUserByIdAction, FindUsersByIdAction, FindUserPromptAction, FindUtilizationLabelAction, FormAction, SwitchAction, DataAction, DataTableLookupAction, GetExternalContactAction, GetExternalOrganizationAction, GetAssignedCustomerSegmentsAction, LoopAction, ExitLoopAction, NextLoopAction, LoopUntilAction, SetActiveIntentAction, SetFlowOutcomeAction, InitializeFlowOutcomeAction, AskForStringAction, SendResponseAction, GetResponseAction, ExtractSecureDataAction, SecureAction, TransferTaskAction, DigitalMenuAction, WaitForInputAction, EvaluateScheduleAction, EvaluateScheduleGroupAction, PromoteExternalContactAction, ShowKnowledgeArticleAction, SendKnowledgeFeedbackAction, SetLocaleAction, ScreenPopAction, SetUtilizationLabelAction, SetWrapupCodeAction, TransferPureMatchAction, TransferUserAction, TransferGroupAction, TransferExternalAction, GetAttributesAction, SetAttributesAction, SendInteractiveApplicationAction, SendRichLinkAction, SendDigitalContentAction, AgenticAskForIntentAction, AgenticAnythingElseAction, CreateConversationAttributeAction, GetConversationAttributeAction, GetConversationAttributesAction, UpdateConversationAttributeAction, FindDivisionAction, FindDivisionsAction, Unknown
   */
  actionType?: string;
}

export interface ReportingTurnBotFlowInvocationEvent {
  /**
   * The action in which the event occurred.
   */
  action?: ReportingTurnAction;
  /**
   * The details relating to the invoking or invoked flow.
   */
  flow?: ReportingTurnFlow;
  /**
   * Represents the type of invocation event which occurred.
   * Allowed values: Call, ReturnTo, ReturnFrom, InitialInvoke
   */
  type?: "Call" | "ReturnTo" | "ReturnFrom" | "InitialInvoke";
}

export interface ReportingTurnFlow {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The name of the flow
   */
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The type of the flow
   * Allowed values: Bot, DigitalBot, InboundCall, SecureCall, InboundShortMessage
   */
  type?: "Bot" | "DigitalBot" | "InboundCall" | "SecureCall" | "InboundShortMessage";
}

export interface ReportingTurnGuardrailEvent {
  /**
   * The attached instruction to the guardrail
   */
  instruction?: string;
  /**
   * The type of guardrail violation
   * Allowed values: Custom, Jailbreak, Harmful, Inappropriate, Unknown
   */
  type?: "Custom" | "Jailbreak" | "Harmful" | "Inappropriate" | "Unknown";
  /**
   * The number of violations allowed before an exit occurs.
   */
  violationsThreshold?: number;
  /**
   * The current amount of violations that have been triggered in the current action.
   */
  violationsTriggered?: number;
}

export interface ReportingTurnIntent {
  /**
   * The confidence score of the intent detected during this reporting turn.
   */
  confidence?: number;
  /**
   * The ID of the intent detected during this reporting turn.
   */
  id?: string;
  /**
   * The name of the intent detected during this reporting turn.
   */
  name?: string;
  /**
   * The slots detected during this reporting turn.
   */
  slots?: ReportingTurnIntentSlot[];
}

export interface ReportingTurnIntentSlot {
  /**
   * The confidence score this slot received during detection.
   */
  confidence?: number;
  /**
   * The name of the slot.
   */
  name?: string;
  /**
   * The NLU entity type of the slot (either builtin or user defined)
   */
  type?: string;
  /**
   * The value of the slot.
   */
  value?: string;
}

export interface ReportingTurnKnowledge {
  /**
   * The knowledge feedback data that was captured during this reporting turn.
   */
  feedback?: ReportingTurnKnowledgeFeedback;
  /**
   * The Knowledge Base ID that the captured knowledge data relates to.
   */
  knowledgeBaseId?: string;
  /**
   * The knowledge search data that was captured during this reporting turn.
   */
  search?: ReportingTurnKnowledgeSearch;
}

export interface ReportingTurnKnowledgeDocument {
  /**
   * The corresponding answer to the question.
   */
  answer?: string;
  /**
   * The confidence score of how well the question matched the search query.
   */
  confidence?: number;
  /**
   * The ID of the knowledge document.
   */
  id?: string;
  /**
   * The the question that was used to match against the search query.
   */
  question?: string;
}

export interface ReportingTurnKnowledgeEvents {
  /**
   * The knowledge feedback data captured during this reporting turn.
   */
  feedback?: ReportingTurnKnowledgeFeedbackEvent[];
  /**
   * The knowledge search data captured during this reporting turn.
   */
  search?: ReportingTurnKnowledgeSearchEvent[];
}

export interface ReportingTurnKnowledgeFeedback {
  /**
   * The list of search documents that the feedback applies to.
   */
  documents?: ReportingTurnKnowledgeDocument[];
  /**
   * The feedback rating for the search (1.0 - 5.0). 1 = Negative, 5 = Positive.
   */
  rating?: number;
  /**
   * The ID of the original knowledge search that this feedback relates to.
   */
  searchId?: string;
}

export interface ReportingTurnKnowledgeFeedbackEvent {
  /**
   * The variation of the document.
   */
  documentVariationId?: string;
  /**
   * The version of the document.
   */
  documentVersionId?: string;
  /**
   * The list of search documents that the feedback applies to.
   */
  documents?: ReportingTurnKnowledgeDocument[];
  /**
   * The feedback rating for the search (1.0 - 5.0). 1 = Negative, 5 = Positive.
   */
  feedbackRating?: number;
  /**
   * The Knowledge Base ID that the captured knowledge data relates to.
   */
  knowledgeBaseId?: string;
  /**
   * The ID of this knowledge search.
   */
  searchId?: string;
}

export interface ReportingTurnKnowledgeMetadata {
  /**
   * The result of the knowledge generation
   * Allowed values: Success, Failure, NotAttempted, NoAnswerGenerated, Timeout, DelegatedToAgenticVirtualAgent, Unknown
   */
  answerGenerationStatus?: "Success" | "Failure" | "NotAttempted" | "NoAnswerGenerated" | "Timeout" | "DelegatedToAgenticVirtualAgent" | "Unknown";
  /**
   * Failure reason if knowledge query failed
   * Allowed values: InternalError, Unknown
   */
  failureReason?: "InternalError" | "Unknown";
  /**
   * The generated answer
   */
  generatedAnswer?: string;
  /**
   * The ID of the knowledge setting or knowledge base
   */
  knowledgeId?: string;
  /**
   * The name of the knowledge setting or knowledge base
   */
  knowledgeName?: string;
  /**
   * The query used in the knowledge query
   */
  query?: string;
  /**
   * The result of the knowledge search
   * Allowed values: Success, Failure, NoResults, Timeout, Unknown
   */
  retrievalStatus?: "Success" | "Failure" | "NoResults" | "Timeout" | "Unknown";
  /**
   * List of the sources retrieved by the knowledge search
   */
  retrievedSources?: KnowledgeSource[];
  /**
   * SearchID used in the attempted search
   */
  searchId?: string;
  /**
   * Highest confidence score of returned knowledgeSources
   */
  topConfidence?: number;
}

export interface ReportingTurnKnowledgeSearch {
  /**
   * The list of search documents captured during this reporting turn.
   */
  documents?: ReportingTurnKnowledgeDocument[];
  /**
   * The search query that was used to search the Knowledge Base documents for a matching question.
   */
  query?: string;
  /**
   * The ID of this knowledge search.
   */
  searchId?: string;
}

export interface ReportingTurnKnowledgeSearchEvent {
  /**
   * The document ID of the search answer.
   */
  answerDocumentId?: string;
  /**
   * The list of search documents that the feedback applies to.
   */
  documents?: ReportingTurnKnowledgeDocument[];
  /**
   * The Knowledge Base ID that the captured knowledge data relates to.
   */
  knowledgeBaseId?: string;
  /**
   * The ID of this knowledge search.
   */
  searchId?: string;
  /**
   * The search query that was used to search the Knowledge Base documents for a matching question.
   */
  searchQuery?: string;
}

export interface ReportingTurnToolCall {
  /**
   * Represents the starting time of the tool call. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateInvoked?: string;
  /**
   * Represents the error returned by the tool in the event of a failure.
   */
  errorText?: string;
  /**
   * Represents various metadata of knowledge calls used by the tool if the tool is configured to use knowledge.
   */
  knowledgeMetadata?: ReportingTurnKnowledgeMetadata;
  /**
   * Represents the time it took the tool call to execute.
   */
  latencyMs?: number;
  /**
   * Represents the origin of the tool call.
   * Allowed values: AvaTool, Unknown
   */
  origin?: "AvaTool" | "Unknown";
  /**
   * Represents whether the tool call was successful or not.
   * Allowed values: Success, Failure, Timeout, Unknown
   */
  status?: "Success" | "Failure" | "Timeout" | "Unknown";
  /**
   * Represents the identifier of the target that the tool is using.
   */
  targetId?: string;
  /**
   * Represents the identifier of the tool called.
   */
  toolId?: string;
  /**
   * Represents the name of the tool used in the event.
   */
  toolName?: string;
  /**
   * Represents the type of tool used in the event.
   * Allowed values: KnowledgeSetting, KnowledgeBase, DataAction, ExternalA2AServer, MCP, Unknown
   */
  toolType?: "KnowledgeSetting" | "KnowledgeBase" | "DataAction" | "ExternalA2AServer" | "MCP" | "Unknown";
}

export interface ReportingTurnsResponse {
  entities?: ReportingTurn[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface ResolutionAggregateDataContainer {
  data?: StatisticalResponse[];
  /**
   * A mapping from dimension to value
   */
  group?: Record<string, string>;
}

export interface ResolutionAggregateQueryClause {
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates: ResolutionAggregateQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface ResolutionAggregateQueryFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: ResolutionAggregateQueryClause[];
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates?: ResolutionAggregateQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface ResolutionAggregateQueryPredicate {
  /**
   * Left hand side for dimension predicates
   * Allowed values: conversationId, externalContactId, mediaType, queueId, requestedRouting, usedRouting, userId, wrapUpDate
   */
  dimension?: "conversationId" | "externalContactId" | "mediaType" | "queueId" | "requestedRouting" | "usedRouting" | "userId" | "wrapUpDate";
  /**
   * Optional operator, default is matches
   * Allowed values: matches, exists, notExists
   */
  operator?: "matches" | "exists" | "notExists";
  /**
   * Right hand side for dimension predicates
   */
  range?: NumericRange;
  /**
   * Optional type, can usually be inferred
   * Allowed values: dimension, property, metric
   */
  type?: "dimension" | "property" | "metric";
  /**
   * Right hand side for dimension predicates
   */
  value?: string;
}

export interface ResolutionAggregateQueryResponse {
  results?: ResolutionAggregateDataContainer[];
}

export interface ResolutionAggregationQuery {
  /**
   * Dimension to use as the alternative timestamp for data in the aggregate.  Choosing "eventTime" uses the actual time of the data event and choosing "wrapUpDate" uses the date when conversation is ended
   * Allowed values: eventTime, wrapUpDate
   */
  alternateTimeDimension?: "eventTime" | "wrapUpDate";
  /**
   * Behaves like a SQL WHERE clause. This is ANDed with the interval parameter. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: ResolutionAggregateQueryFilter;
  /**
   * Flattens any multivalued dimensions used in response groups (e.g. ['a','b','c']->'a,b,c')
   */
  flattenMultivaluedDimensions?: boolean;
  /**
   * Granularity aggregates metrics into subpartitions within the time interval specified. The default granularity is the same duration as the interval. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  granularity?: string;
  /**
   * Behaves like a SQL GROUPBY. Allows for multiple levels of grouping as a list of dimensions. Partitions resulting aggregate computations into distinct named subgroups rather than across the entire result set as if it were one group.
   */
  groupBy?: string[];
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * Behaves like a SQL SELECT clause. Only named metrics will be retrieved.
   */
  metrics: string[];
  /**
   * Time zone context used to calculate response intervals (this allows resolving DST changes). The interval offset is used even when timeZone is specified. Default is UTC. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Custom derived metric views
   */
  views?: ResolutionAggregationView[];
}

export interface ResolutionAggregationView {
  /**
   * Type of view you wish to create
   * Allowed values: rangeBound
   */
  function: "rangeBound";
  /**
   * A unique name for this view. Must be distinct from other views and built-in metric names.
   */
  name: string;
  /**
   * Range of numbers for slicing up data
   */
  range?: AggregationRange;
  /**
   * Target metric name
   * Allowed values: nNextContactAvoided
   */
  target: "nNextContactAvoided";
}

export interface ResolutionAsyncAggregateQueryResponse {
  /**
   * Cursor token to retrieve next page
   */
  cursor?: string;
  results?: ResolutionAggregateDataContainer[];
}

export interface ResolutionAsyncAggregationQuery {
  /**
   * Dimension to use as the alternative timestamp for data in the aggregate.  Choosing "eventTime" uses the actual time of the data event and choosing "wrapUpDate" uses the date when conversation is ended
   * Allowed values: eventTime, wrapUpDate
   */
  alternateTimeDimension?: "eventTime" | "wrapUpDate";
  /**
   * Behaves like a SQL WHERE clause. This is ANDed with the interval parameter. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: ResolutionAggregateQueryFilter;
  /**
   * Flattens any multivalued dimensions used in response groups (e.g. ['a','b','c']->'a,b,c')
   */
  flattenMultivaluedDimensions?: boolean;
  /**
   * Granularity aggregates metrics into subpartitions within the time interval specified. The default granularity is the same duration as the interval. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  granularity?: string;
  /**
   * Behaves like a SQL GROUPBY. Allows for multiple levels of grouping as a list of dimensions. Partitions resulting aggregate computations into distinct named subgroups rather than across the entire result set as if it were one group.
   */
  groupBy?: string[];
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * Behaves like a SQL SELECT clause. Only named metrics will be retrieved.
   */
  metrics: string[];
  /**
   * The number of results per page
   */
  pageSize?: number;
  /**
   * Time zone context used to calculate response intervals (this allows resolving DST changes). The interval offset is used even when timeZone is specified. Default is UTC. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Custom derived metric views
   */
  views?: ResolutionAggregationView[];
}

export interface ResolutionDetailQueryClause {
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates: ResolutionDetailQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface ResolutionDetailQueryFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: ResolutionDetailQueryClause[];
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates?: ResolutionDetailQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface ResolutionDetailQueryPredicate {
  /**
   * Left hand side for metric predicates
   * Allowed values: nNextContactAvoided
   */
  metric?: "nNextContactAvoided";
  /**
   * Optional operator, default is matches
   * Allowed values: matches, exists, notExists
   */
  operator?: "matches" | "exists" | "notExists";
  /**
   * Right hand side for metric predicates
   */
  range?: NumericRange;
  /**
   * Optional type, can usually be inferred
   * Allowed values: dimension, property, metric
   */
  type?: "dimension" | "property" | "metric";
  /**
   * Right hand side for metric predicates
   */
  value?: string;
}

export interface RoutingActivityData {
  /**
   * Data for metrics
   */
  data?: RoutingActivityMetricValue[];
  /**
   * Details for active entities
   */
  entities?: RoutingActivityEntityData[];
  /**
   * A mapping from grouping dimension to value
   */
  group?: Record<string, string>;
  /**
   * Flag for a truncated list of entities. If truncated, the first half of the list of entities will contain the oldest entities and the second half the newest entities.
   */
  truncated?: boolean;
}

export interface RoutingActivityEntityData {
  /**
   * The time at which the activity was observed. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  activityDate: string;
  /**
   * Organization presence identifier
   */
  organizationPresenceId?: string;
  /**
   * Date of the latest presence change. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  presenceDate?: string;
  /**
   * Queue identifier
   */
  queueId?: string;
  /**
   * Queue membership status (e.g. active or inactive)
   */
  queueMembershipStatus?: string;
  /**
   * Agent routing status
   */
  routingStatus?: string;
  /**
   * Date of the latest routing status change. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  routingStatusDate?: string;
  /**
   * System presence
   */
  systemPresence?: string;
  /**
   * The team ID the user is a member of
   */
  teamId?: string;
  /**
   * Unique identifier for the user
   */
  userId?: string;
}

export interface RoutingActivityMetricValue {
  /**
   * Metric count
   */
  count?: number;
  /**
   * Entity ids for matching entities if details were requested
   */
  entityIds?: string[];
  /**
   * Metric
   * Allowed values: oActiveUsers, oMemberUsers, oOffQueueUsers, oOnQueueUsers, oUserPresences, oUserRoutingStatuses
   */
  metric?: "oActiveUsers" | "oMemberUsers" | "oOffQueueUsers" | "oOnQueueUsers" | "oUserPresences" | "oUserRoutingStatuses";
  /**
   * Metric qualifier
   */
  qualifier?: string;
  /**
   * Secondary metric qualifier
   */
  secondaryQualifier?: string;
}

export interface RoutingActivityQuery {
  /**
   * Filter to return a subset of observations. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: RoutingActivityQueryFilter;
  /**
   * Dimension(s) to group by
   */
  groupBy: string[];
  /**
   * List of requested metrics
   */
  metrics: RoutingActivityQueryMetric[];
  /**
   * Sort the result set in ascending/descending order. Default is ascending
   * Allowed values: asc, desc, unordered
   */
  order?: "asc" | "desc" | "unordered";
}

export interface RoutingActivityQueryClause {
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates: RoutingActivityQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface RoutingActivityQueryFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: RoutingActivityQueryClause[];
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates?: RoutingActivityQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface RoutingActivityQueryMetric {
  /**
   * Flag for including observation details for this metric in the response
   */
  details?: boolean;
  /**
   * The requested metric
   * Allowed values: oActiveUsers, oMemberUsers, oOffQueueUsers, oOnQueueUsers, oUserPresences, oUserRoutingStatuses
   */
  metric: "oActiveUsers" | "oMemberUsers" | "oOffQueueUsers" | "oOnQueueUsers" | "oUserPresences" | "oUserRoutingStatuses";
}

export interface RoutingActivityQueryPredicate {
  /**
   * Left hand side for dimension predicates
   * Allowed values: organizationPresenceId, presenceDate, queueId, queueMembershipStatus, routingStatus, routingStatusDate, systemPresence, teamId, userId
   */
  dimension?: "organizationPresenceId" | "presenceDate" | "queueId" | "queueMembershipStatus" | "routingStatus" | "routingStatusDate" | "systemPresence" | "teamId" | "userId";
  /**
   * Optional operator, default is matches
   * Allowed values: matches, exists, notExists
   */
  operator?: "matches" | "exists" | "notExists";
  /**
   * Optional type, can usually be inferred
   * Allowed values: dimension, property, metric
   */
  type?: "dimension" | "property" | "metric";
  /**
   * Right hand side for dimension predicates
   */
  value?: string;
}

export interface RoutingActivityResponse {
  /**
   * Dimension that is used as an entityId
   * Allowed values: organizationPresenceId, presenceDate, queueId, queueMembershipStatus, routingStatus, routingStatusDate, systemPresence, teamId, userId
   */
  entityIdDimension?: "organizationPresenceId" | "presenceDate" | "queueId" | "queueMembershipStatus" | "routingStatus" | "routingStatusDate" | "systemPresence" | "teamId" | "userId";
  /**
   * Query results
   */
  results?: RoutingActivityData[];
}

export interface RoutingStatusDetailQueryClause {
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates: RoutingStatusDetailQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface RoutingStatusDetailQueryFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: RoutingStatusDetailQueryClause[];
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates?: RoutingStatusDetailQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface RoutingStatusDetailQueryPredicate {
  /**
   * Left hand side for dimension predicates
   * Allowed values: routingStatus
   */
  dimension?: "routingStatus";
  /**
   * Optional operator, default is matches
   * Allowed values: matches, exists, notExists
   */
  operator?: "matches" | "exists" | "notExists";
  /**
   * Right hand side for dimension predicates
   */
  range?: NumericRange;
  /**
   * Optional type, can usually be inferred
   * Allowed values: dimension, property, metric
   */
  type?: "dimension" | "property" | "metric";
  /**
   * Right hand side for dimension predicates
   */
  value?: string;
}

export interface SegmentDetailQueryClause {
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates: SegmentDetailQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface SegmentDetailQueryFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: SegmentDetailQueryClause[];
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates?: SegmentDetailQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface SegmentDetailQueryPredicate {
  /**
   * Left hand side for dimension predicates
   * Allowed values: addressFrom, addressTo, agentAssistantId, agentOwned, ani, authenticated, bargedParticipantId, callbackNumber, callbackScheduledTime, canonicalExternalContactId, cleared, coachedParticipantId, conference, deliveryPushed, deliveryStatus, destinationAddress, destinationConversationId, detectedSpeechEnd, detectedSpeechStart, direction, disconnectType, dnis, edgeId, engagementSource, errorCode, exitReason, extendedDeliveryStatus, externalContactId, externalOrganizationId, flaggedReason, flowId, flowName, flowOutType, flowOutcome, flowOutcomeId, flowOutcomeValue, flowVersion, groupId, journeyActionId, journeyActionMapId, journeyCustomerId, journeyCustomerIdType, journeyCustomerSessionId, mediaCount, mediaType, messageType, monitoredParticipantId, outboundCampaignId, outboundContactId, outboundContactListId, participantName, protocolCallId, provider, purpose, queueId, recording, remote, remoteNameDisplayable, requestedLanguageId, requestedRouting, requestedRoutingSkillId, scoredAgentId, screenMonitoredUserId, screenRecording, scriptId, segmentEnd, segmentType, sessionDnis, sipResponseCode, skillExpressionId, snippetRecording, subject, teamId, transferTargetAddress, transferTargetName, transferType, usedRouting, userId, wrapUpCode, wrapUpNote
   */
  dimension?: string;
  /**
   * Left hand side for metric predicates
   * Allowed values: tSegmentDuration
   */
  metric?: "tSegmentDuration";
  /**
   * Optional operator, default is matches
   * Allowed values: matches, exists, notExists
   */
  operator?: "matches" | "exists" | "notExists";
  /**
   * Left hand side for property predicates
   */
  property?: string;
  /**
   * Left hand side for property predicates
   * Allowed values: bool, integer, real, date, string, uuid
   */
  propertyType?: "bool" | "integer" | "real" | "date" | "string" | "uuid";
  /**
   * Right hand side for dimension, metric, or property predicates
   */
  range?: NumericRange;
  /**
   * Optional type, can usually be inferred
   * Allowed values: dimension, property, metric
   */
  type?: "dimension" | "property" | "metric";
  /**
   * Right hand side for dimension, metric, or property predicates
   */
  value?: string;
}

export interface SelectedColumns {
  /**
   * Indicates enum name of the column from the export view
   */
  columnName?: string;
  /**
   * Indicates the order/position of the selected column
   */
  columnOrder?: number;
  /**
   * Optional width of the column in pixels, used by saved table configurations and ignored for exports
   */
  columnWidth?: number;
}

export interface SessionEndDetails {
  /**
   * The reason for termination action. It can be due to an error or normal flow execution
   */
  reason?: string;
  /**
   * The type of termination handling that resulted in the session end. It can be either Exit or Disconnect
   * Allowed values: Disconnect, Exit
   */
  type?: "Disconnect" | "Exit";
}

export interface SessionsResponse {
  entities?: BotFlowSession[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface SocialKeyword {
  /**
   * List of keywords that must be excluded
   */
  excludes?: string[];
  /**
   * List of keywords that must be included
   */
  includes?: string[];
}

export interface SocialNumericRange {
  /**
   * Equals to
   */
  eq?: number;
  /**
   * Greater than
   */
  gt?: number;
  /**
   * Greater than or equal to
   */
  gte?: number;
  /**
   * Less than
   */
  lt?: number;
  /**
   * Less than or equal to
   */
  lte?: number;
}

export interface StatisticalResponse {
  interval?: string;
  metrics?: AggregateMetricData[];
  views?: AggregateViewData[];
}

export interface StatisticalSummary {
  calculatedMetricValue?: number;
  count?: number;
  countNegative?: number;
  countPositive?: number;
  current?: number;
  denominator?: number;
  max?: number;
  min?: number;
  numerator?: number;
  p95?: number;
  p99?: number;
  ratio?: number;
  sum?: number;
  target?: number;
}

export interface SummaryAggregateDataContainer {
  data?: StatisticalResponse[];
  /**
   * A mapping from dimension to value
   */
  group?: Record<string, string>;
}

export interface SummaryAggregateQueryClause {
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates: SummaryAggregateQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface SummaryAggregateQueryFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: SummaryAggregateQueryClause[];
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates?: SummaryAggregateQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface SummaryAggregateQueryPredicate {
  /**
   * Left hand side for dimension predicates
   * Allowed values: conversationId, copied, editedField, errorType, language, mediaType, messageType, presented, queueId, summaryGenerated, summaryId, summaryRating, triggerSourceId, triggerSourceOutcome, triggerSourceType, triggerType, userId, wrapUpCodeRating, wrapUpCodeSuggestionSelected, wrapupCodesEnabled, wrapupCodesGenerated, wrapupCodesSupported
   */
  dimension?: string;
  /**
   * Optional operator, default is matches
   * Allowed values: matches, exists, notExists
   */
  operator?: "matches" | "exists" | "notExists";
  /**
   * Right hand side for dimension predicates
   */
  range?: NumericRange;
  /**
   * Optional type, can usually be inferred
   * Allowed values: dimension, property, metric
   */
  type?: "dimension" | "property" | "metric";
  /**
   * Right hand side for dimension predicates
   */
  value?: string;
}

export interface SummaryAggregateQueryResponse {
  results?: SummaryAggregateDataContainer[];
}

export interface SummaryAggregationQuery {
  /**
   * Dimension to use as the alternative timestamp for data in the aggregate.  Choosing "eventTime" uses the actual time of the data event.
   * Allowed values: eventTime
   */
  alternateTimeDimension?: "eventTime";
  /**
   * Behaves like a SQL WHERE clause. This is ANDed with the interval parameter. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: SummaryAggregateQueryFilter;
  /**
   * Flattens any multivalued dimensions used in response groups (e.g. ['a','b','c']->'a,b,c')
   */
  flattenMultivaluedDimensions?: boolean;
  /**
   * Granularity aggregates metrics into subpartitions within the time interval specified. The default granularity is the same duration as the interval. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  granularity?: string;
  /**
   * Behaves like a SQL GROUPBY. Allows for multiple levels of grouping as a list of dimensions. Partitions resulting aggregate computations into distinct named subgroups rather than across the entire result set as if it were one group.
   */
  groupBy?: string[];
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * How many results you want in an ordered list. Only applicable for topN/bottomN query type.
   */
  limit?: number;
  /**
   * Behaves like a SQL SELECT clause. Only named metrics will be retrieved.
   */
  metrics: string[];
  /**
   * Query type to use. Use groupBy for all matching results, and topN/bottomN for N results ordered by the sortMetric. Default is groupBy.
   * Allowed values: bottomN, groupBy, topN
   */
  queryType?: "bottomN" | "groupBy" | "topN";
  /**
   * Required when requesting multiple metrics. Only applicable for topN/bottomN query type.
   */
  sortMetric?: SummaryAggregationSort;
  /**
   * Time zone context used to calculate response intervals (this allows resolving DST changes). The interval offset is used even when timeZone is specified. Default is UTC. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Custom derived metric views
   */
  views?: SummaryAggregationView[];
}

export interface SummaryAggregationSort {
  /**
   * Aggregation function used for the sort metric.
   * Allowed values: average, count, max, min, sum
   */
  function: "average" | "count" | "max" | "min" | "sum";
  /**
   * Name of the metric used for sorting values.
   * Allowed values: nConversationSummaries, nConversationSummaryEngagements, tConversationSummary
   */
  name: "nConversationSummaries" | "nConversationSummaryEngagements" | "tConversationSummary";
}

export interface SummaryAggregationView {
  /**
   * Type of view you wish to create
   * Allowed values: rangeBound
   */
  function: "rangeBound";
  /**
   * A unique name for this view. Must be distinct from other views and built-in metric names.
   */
  name: string;
  /**
   * Range of numbers for slicing up data
   */
  range?: AggregationRange;
  /**
   * Target metric name
   * Allowed values: nConversationSummaries, nConversationSummaryEngagements, tConversationSummary
   */
  target: "nConversationSummaries" | "nConversationSummaryEngagements" | "tConversationSummary";
}

export interface SummaryAsyncAggregateQueryResponse {
  /**
   * Cursor token to retrieve next page
   */
  cursor?: string;
  results?: SummaryAggregateDataContainer[];
}

export interface SummaryAsyncAggregationQuery {
  /**
   * Dimension to use as the alternative timestamp for data in the aggregate.  Choosing "eventTime" uses the actual time of the data event.
   * Allowed values: eventTime
   */
  alternateTimeDimension?: "eventTime";
  /**
   * Behaves like a SQL WHERE clause. This is ANDed with the interval parameter. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: SummaryAggregateQueryFilter;
  /**
   * Flattens any multivalued dimensions used in response groups (e.g. ['a','b','c']->'a,b,c')
   */
  flattenMultivaluedDimensions?: boolean;
  /**
   * Granularity aggregates metrics into subpartitions within the time interval specified. The default granularity is the same duration as the interval. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  granularity?: string;
  /**
   * Behaves like a SQL GROUPBY. Allows for multiple levels of grouping as a list of dimensions. Partitions resulting aggregate computations into distinct named subgroups rather than across the entire result set as if it were one group.
   */
  groupBy?: string[];
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * How many results you want in an ordered list. Only applicable for topN/bottomN query type.
   */
  limit?: number;
  /**
   * Behaves like a SQL SELECT clause. Only named metrics will be retrieved.
   */
  metrics: string[];
  /**
   * The number of results per page
   */
  pageSize?: number;
  /**
   * Query type to use. Use groupBy for all matching results, and topN/bottomN for N results ordered by the sortMetric. Default is groupBy.
   * Allowed values: bottomN, groupBy, topN
   */
  queryType?: "bottomN" | "groupBy" | "topN";
  /**
   * Required when requesting multiple metrics. Only applicable for topN/bottomN query type.
   */
  sortMetric?: SummaryAggregationSort;
  /**
   * Time zone context used to calculate response intervals (this allows resolving DST changes). The interval offset is used even when timeZone is specified. Default is UTC. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Custom derived metric views
   */
  views?: SummaryAggregationView[];
}

export interface SurveyAggregateDataContainer {
  data?: StatisticalResponse[];
  /**
   * A mapping from dimension to value
   */
  group?: Record<string, string>;
}

export interface SurveyAggregateQueryClause {
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates: SurveyAggregateQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface SurveyAggregateQueryFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: SurveyAggregateQueryClause[];
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates?: SurveyAggregateQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface SurveyAggregateQueryPredicate {
  /**
   * Left hand side for dimension predicates
   * Allowed values: conversationId, divisionId, externalContactId, mediaType, queueId, requestedLanguageId, requestedRoutingSkillId, surveyAnswerId, surveyCreatedDate, surveyErrorReason, surveyFormContextId, surveyFormId, surveyFormName, surveyId, surveyPartialResponse, surveyPreviousStatus, surveyPromoterScore, surveyQuestionGroupId, surveyQuestionId, surveyStatus, surveyType, teamId, userId, wrapUpCode
   */
  dimension?: string;
  /**
   * Optional operator, default is matches
   * Allowed values: matches, exists, notExists
   */
  operator?: "matches" | "exists" | "notExists";
  /**
   * Right hand side for dimension predicates
   */
  range?: NumericRange;
  /**
   * Optional type, can usually be inferred
   * Allowed values: dimension, property, metric
   */
  type?: "dimension" | "property" | "metric";
  /**
   * Right hand side for dimension predicates
   */
  value?: string;
}

export interface SurveyAggregateQueryResponse {
  results?: SurveyAggregateDataContainer[];
}

export interface SurveyAggregationQuery {
  /**
   * Dimension to use as the alternative timestamp for data in the aggregate.  Choosing "eventTime" uses the actual time of the data event.
   * Allowed values: eventTime, surveyCreatedDate
   */
  alternateTimeDimension?: "eventTime" | "surveyCreatedDate";
  /**
   * Behaves like a SQL WHERE clause. This is ANDed with the interval parameter. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: SurveyAggregateQueryFilter;
  /**
   * Flattens any multivalued dimensions used in response groups (e.g. ['a','b','c']->'a,b,c')
   */
  flattenMultivaluedDimensions?: boolean;
  /**
   * Granularity aggregates metrics into subpartitions within the time interval specified. The default granularity is the same duration as the interval. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  granularity?: string;
  /**
   * Behaves like a SQL GROUPBY. Allows for multiple levels of grouping as a list of dimensions. Partitions resulting aggregate computations into distinct named subgroups rather than across the entire result set as if it were one group.
   */
  groupBy?: string[];
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * Behaves like a SQL SELECT clause. Only named metrics will be retrieved.
   */
  metrics: string[];
  /**
   * Time zone context used to calculate response intervals (this allows resolving DST changes). The interval offset is used even when timeZone is specified. Default is UTC. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Custom derived metric views
   */
  views?: SurveyAggregationView[];
}

export interface SurveyAggregationView {
  /**
   * Type of view you wish to create
   * Allowed values: rangeBound
   */
  function: "rangeBound";
  /**
   * A unique name for this view. Must be distinct from other views and built-in metric names.
   */
  name: string;
  /**
   * Range of numbers for slicing up data
   */
  range?: AggregationRange;
  /**
   * Target metric name
   * Allowed values: nSurveyErrors, nSurveyFullResponses, nSurveyNpsDetractors, nSurveyNpsPromoters, nSurveyNpsResponses, nSurveyPartialResponses, nSurveyQuestionGroupResponses, nSurveyQuestionResponses, nSurveyResponses, nSurveysAbandoned, nSurveysDeleted, nSurveysExpired, nSurveysSent, nSurveysStarted, nVoiceSurveys, nWebSurveys, oSurveyQuestionGroupScore, oSurveyQuestionScore, oSurveyTotalScore
   */
  target: string;
}

export interface SurveyAsyncAggregateQueryResponse {
  /**
   * Cursor token to retrieve next page
   */
  cursor?: string;
  results?: SurveyAggregateDataContainer[];
}

export interface SurveyAsyncAggregationQuery {
  /**
   * Dimension to use as the alternative timestamp for data in the aggregate.  Choosing "eventTime" uses the actual time of the data event.
   * Allowed values: eventTime, surveyCreatedDate
   */
  alternateTimeDimension?: "eventTime" | "surveyCreatedDate";
  /**
   * Behaves like a SQL WHERE clause. This is ANDed with the interval parameter. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: SurveyAggregateQueryFilter;
  /**
   * Flattens any multivalued dimensions used in response groups (e.g. ['a','b','c']->'a,b,c')
   */
  flattenMultivaluedDimensions?: boolean;
  /**
   * Granularity aggregates metrics into subpartitions within the time interval specified. The default granularity is the same duration as the interval. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  granularity?: string;
  /**
   * Behaves like a SQL GROUPBY. Allows for multiple levels of grouping as a list of dimensions. Partitions resulting aggregate computations into distinct named subgroups rather than across the entire result set as if it were one group.
   */
  groupBy?: string[];
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * Behaves like a SQL SELECT clause. Only named metrics will be retrieved.
   */
  metrics: string[];
  /**
   * The number of results per page
   */
  pageSize?: number;
  /**
   * Time zone context used to calculate response intervals (this allows resolving DST changes). The interval offset is used even when timeZone is specified. Default is UTC. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Custom derived metric views
   */
  views?: SurveyAggregationView[];
}

export interface SurveyDetailQueryClause {
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates: SurveyDetailQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface SurveyDetailQueryFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: SurveyDetailQueryClause[];
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates?: SurveyDetailQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface SurveyDetailQueryPredicate {
  /**
   * Left hand side for dimension predicates
   * Allowed values: eventTime, queueId, surveyCompletedDate, surveyFormContextId, surveyFormId, surveyId, surveyPartialResponse, surveyPromoterScore, surveyStatus, surveyType, userId
   */
  dimension?: "eventTime" | "queueId" | "surveyCompletedDate" | "surveyFormContextId" | "surveyFormId" | "surveyId" | "surveyPartialResponse" | "surveyPromoterScore" | "surveyStatus" | "surveyType" | "userId";
  /**
   * Left hand side for metric predicates
   * Allowed values: oSurveyTotalScore
   */
  metric?: "oSurveyTotalScore";
  /**
   * Optional operator, default is matches
   * Allowed values: matches, exists, notExists
   */
  operator?: "matches" | "exists" | "notExists";
  /**
   * Right hand side for dimension or metric predicates
   */
  range?: NumericRange;
  /**
   * Optional type, can usually be inferred
   * Allowed values: dimension, property, metric
   */
  type?: "dimension" | "property" | "metric";
  /**
   * Right hand side for dimension or metric predicates
   */
  value?: string;
}

export interface TaskManagementAggregateDataContainer {
  data?: StatisticalResponse[];
  /**
   * A mapping from dimension to value
   */
  group?: Record<string, string>;
}

export interface TaskManagementAggregateQueryClause {
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates: TaskManagementAggregateQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface TaskManagementAggregateQueryFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: TaskManagementAggregateQueryClause[];
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates?: TaskManagementAggregateQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface TaskManagementAggregateQueryPredicate {
  /**
   * Left hand side for dimension predicates
   * Allowed values: assigneeId, caseId, divisionId, externalTag, queueId, reporterId, requestedLanguageId, requestedRouting, requestedRoutingSkillId, statusCategory, statusId, typeId, usedRouting, userId, workbinId, workitemId, wrapUpCode
   */
  dimension?: string;
  /**
   * Optional operator, default is matches
   * Allowed values: matches, exists, notExists
   */
  operator?: "matches" | "exists" | "notExists";
  /**
   * Right hand side for dimension predicates
   */
  range?: NumericRange;
  /**
   * Optional type, can usually be inferred
   * Allowed values: dimension, property, metric
   */
  type?: "dimension" | "property" | "metric";
  /**
   * Right hand side for dimension predicates
   */
  value?: string;
}

export interface TaskManagementAggregateQueryResponse {
  results?: TaskManagementAggregateDataContainer[];
}

export interface TaskManagementAggregationQuery {
  /**
   * Dimension to use as the alternative timestamp for data in the aggregate.  Choosing "eventTime" uses the actual time of the data event.
   * Allowed values: eventTime
   */
  alternateTimeDimension?: "eventTime";
  /**
   * Behaves like a SQL WHERE clause. This is ANDed with the interval parameter. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: TaskManagementAggregateQueryFilter;
  /**
   * Flattens any multivalued dimensions used in response groups (e.g. ['a','b','c']->'a,b,c')
   */
  flattenMultivaluedDimensions?: boolean;
  /**
   * Granularity aggregates metrics into subpartitions within the time interval specified. The default granularity is the same duration as the interval. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  granularity?: string;
  /**
   * Behaves like a SQL GROUPBY. Allows for multiple levels of grouping as a list of dimensions. Partitions resulting aggregate computations into distinct named subgroups rather than across the entire result set as if it were one group.
   */
  groupBy?: string[];
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * Behaves like a SQL SELECT clause. Only named metrics will be retrieved.
   */
  metrics: string[];
  /**
   * Time zone context used to calculate response intervals (this allows resolving DST changes). The interval offset is used even when timeZone is specified. Default is UTC. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Custom derived metric views
   */
  views?: TaskManagementAggregationView[];
}

export interface TaskManagementAggregationView {
  /**
   * Type of view you wish to create
   * Allowed values: rangeBound
   */
  function: "rangeBound";
  /**
   * A unique name for this view. Must be distinct from other views and built-in metric names.
   */
  name: string;
  /**
   * Range of numbers for slicing up data
   */
  range?: AggregationRange;
  /**
   * Target metric name
   * Allowed values: nWorkitemsAcdCancelled, nWorkitemsAcdExpired, nWorkitemsAcdStarted, nWorkitemsAgentTransferred, nWorkitemsCreated, nWorkitemsDeclined, nWorkitemsDeleted, nWorkitemsDisconnected, nWorkitemsOffered, nWorkitemsOverSla, nWorkitemsPurged, nWorkitemsQueueTransferred, nWorkitemsStatusChanged, nWorkitemsTerminated, nWorkitemsTimedout, nWorkitemsTransferred, nWorkitemsWrapupAdded, nWorkitemsWrapupRemoved, oWorkitemsServiceLevel, tWorkitemsAgentFocusComplete, tWorkitemsAlert, tWorkitemsAnswered, tWorkitemsDirectAnswered, tWorkitemsFocus, tWorkitemsFocusComplete, tWorkitemsHandled, tWorkitemsHeld, tWorkitemsHeldComplete, tWorkitemsNotResponding, tWorkitemsParked, tWorkitemsQueueAnswered, tWorkitemsStatus
   */
  target: string;
}

export interface TaskManagementAsyncAggregateQueryResponse {
  /**
   * Cursor token to retrieve next page
   */
  cursor?: string;
  results?: TaskManagementAggregateDataContainer[];
}

export interface TaskManagementAsyncAggregationQuery {
  /**
   * Dimension to use as the alternative timestamp for data in the aggregate.  Choosing "eventTime" uses the actual time of the data event.
   * Allowed values: eventTime
   */
  alternateTimeDimension?: "eventTime";
  /**
   * Behaves like a SQL WHERE clause. This is ANDed with the interval parameter. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: TaskManagementAggregateQueryFilter;
  /**
   * Flattens any multivalued dimensions used in response groups (e.g. ['a','b','c']->'a,b,c')
   */
  flattenMultivaluedDimensions?: boolean;
  /**
   * Granularity aggregates metrics into subpartitions within the time interval specified. The default granularity is the same duration as the interval. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  granularity?: string;
  /**
   * Behaves like a SQL GROUPBY. Allows for multiple levels of grouping as a list of dimensions. Partitions resulting aggregate computations into distinct named subgroups rather than across the entire result set as if it were one group.
   */
  groupBy?: string[];
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * Behaves like a SQL SELECT clause. Only named metrics will be retrieved.
   */
  metrics: string[];
  /**
   * The number of results per page
   */
  pageSize?: number;
  /**
   * Time zone context used to calculate response intervals (this allows resolving DST changes). The interval offset is used even when timeZone is specified. Default is UTC. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Custom derived metric views
   */
  views?: TaskManagementAggregationView[];
}

export interface TaskManagementObservationDataContainer {
  /**
   * The metric for this data point
   * Allowed values: oWorkitemsUnassigned, oWorkitemsAssigned, oWorkitemsConnected, oWorkitemsParked, oWorkitemsHeld, oWorkitemsAcdStarted, oWorkitemsDeclined, oWorkitemsIdle, oWorkitemsDisconnected, oWorkitemsAcdExpired, oWorkitemsDue, oWorkitemsOverDue, oWorkitemOldestUnassigned, oWorkitemOldestAssigned
   */
  metric?: string;
  /**
   * Qualifier for duration based metrics.
   * Allowed values: Hours24, Hours72
   */
  qualifier?: "Hours24" | "Hours72";
  /**
   * The observed statistics for this metric
   */
  stats?: TaskManagementObservationMetricStats;
}

export interface TaskManagementObservationDetailContainer {
  /**
   * Information about assignees referenced in the results. Present when 'assignee' is included in the expands parameter.
   */
  assigneeDetails?: UserReferenceWithName[];
  /**
   * Information about worktypes referenced in the results. Present when 'type' is included in the expands parameter.
   */
  typeDetails?: WorktypeReference[];
}

export interface TaskManagementObservationGroupResult {
  /**
   * The assigneeId for this group. Present when group includes assigneeId.
   */
  assigneeId?: string;
  /**
   * The queueId for this group.
   */
  queueId?: string;
  /**
   * The status category for this group. Present when group includes statusCategory.
   * Allowed values: Open, InProgress, Waiting, Closed, Unknown
   */
  statusCategory?: "Open" | "InProgress" | "Waiting" | "Closed" | "Unknown";
  /**
   * The typeId for this group. Present when group includes typeId.
   */
  typeId?: string;
}

export interface TaskManagementObservationMetricStats {
  /**
   * The observed value for this metric
   */
  count?: number;
  /**
   * The maximum observed value for this metric. Used for `oWorkitemOldestUnassigned` and  `oWorkitemOldestAssigned`
   */
  max?: number;
}

export interface TaskManagementObservationPredicate {
  /**
   * The dimension to filter on
   * Allowed values: queueId, typeId
   */
  dimension: "queueId" | "typeId";
  /**
   * The value to filter by for the specified dimension
   */
  value: string;
}

export interface TaskManagementObservationQuery {
  /**
   * List of properties to expand. Additional details about the objects returned in the results will be included in the response if supplied.
   */
  expands?: string[];
  /**
   * Filter to return a subset of observations.
   */
  filter: TaskManagementObservationQueryFilter;
  /**
   * Dimension(s) to group by. Determines how the results will be grouped in the response.
   */
  groupBy: string[];
  /**
   * List of metrics to be retrieved. Specifies which observational metrics should be included in the response.
   */
  metrics: TaskManagementQueryMetric[];
}

export interface TaskManagementObservationQueryFilter {
  /**
   * List of predicates that define the filter conditions. Each predicate specifies a dimension and value to filter by. A single queueId predicate is always required.
   */
  predicates: TaskManagementObservationPredicate[];
}

export interface TaskManagementObservationQueryResponse {
  /**
   * Cursor tokens to be used for navigating paginated results
   */
  cursors?: Cursors;
  /**
   * Details about entities contained in results. Provides expanded information when requested through the expands parameter.
   */
  details?: TaskManagementObservationDetailContainer;
  /**
   * A URI to the next page in the listing.
   */
  nextUri?: string;
  /**
   * Query results grouped by the specified dimensions supplied in the groupBy parameter. Each result contains metrics for a specific group combination.
   */
  results?: TaskManagementObservationResult[];
}

export interface TaskManagementObservationResult {
  /**
   * The metric data for this group. Contains the actual observation values for each requested metric.
   */
  data?: TaskManagementObservationDataContainer[];
  /**
   * The group dimensions and their values for this result. Represents the combination of groupBy dimensions that define this result set.
   */
  group?: TaskManagementObservationGroupResult;
}

export interface TaskManagementQueryMetric {
  /**
   * The requested metric name
   * Allowed values: oWorkitemsUnassigned, oWorkitemsAssigned, oWorkitemsConnected, oWorkitemsParked, oWorkitemsHeld, oWorkitemsAcdStarted, oWorkitemsDeclined, oWorkitemsIdle, oWorkitemsDisconnected, oWorkitemsAcdExpired, oWorkitemsDue, oWorkitemsOverDue, oWorkitemOldestUnassigned, oWorkitemOldestAssigned
   */
  name: string;
  /**
   * Qualifier for duration based metrics. Required when requesting oWorkitemsDue
   * Allowed values: Hours24, Hours72
   */
  qualifier?: "Hours24" | "Hours72";
}

export interface TeamActivityData {
  /**
   * Data for metrics
   */
  data?: TeamActivityMetricValue[];
  /**
   * Details for active entities
   */
  entities?: TeamActivityEntityData[];
  /**
   * A mapping from grouping dimension to value
   */
  group?: Record<string, string>;
  /**
   * Flag for a truncated list of entities. If truncated, the first half of the list of entities will contain the oldest entities and the second half the newest entities.
   */
  truncated?: boolean;
}

export interface TeamActivityEntityData {
  /**
   * The time at which the activity was observed. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  activityDate: string;
  /**
   * Organization presence identifier
   */
  organizationPresenceId?: string;
  /**
   * Date of the latest presence change. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  presenceDate?: string;
  /**
   * Queue identifier
   */
  queueId?: string;
  /**
   * Queue membership status (e.g. active or inactive)
   */
  queueMembershipStatus?: string;
  /**
   * Agent routing status
   */
  routingStatus?: string;
  /**
   * Date of the latest routing status change. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  routingStatusDate?: string;
  /**
   * System presence
   */
  systemPresence?: string;
  /**
   * The team ID the user is a member of
   */
  teamId?: string;
  /**
   * Unique identifier for the user
   */
  userId?: string;
}

export interface TeamActivityMetricValue {
  /**
   * Metric count
   */
  count?: number;
  /**
   * Entity ids for matching entities if details were requested
   */
  entityIds?: string[];
  /**
   * Metric
   * Allowed values: oTeamOffQueueUsers, oTeamOnQueueUsers, oTeamPresences, oTeamRoutingStatuses
   */
  metric?: "oTeamOffQueueUsers" | "oTeamOnQueueUsers" | "oTeamPresences" | "oTeamRoutingStatuses";
  /**
   * Metric qualifier
   */
  qualifier?: string;
  /**
   * Secondary metric qualifier
   */
  secondaryQualifier?: string;
}

export interface TeamActivityQuery {
  /**
   * Filter to return a subset of observations. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: TeamActivityQueryFilter;
  /**
   * Dimension(s) to group by
   */
  groupBy: string[];
  /**
   * List of requested metrics
   */
  metrics: TeamActivityQueryMetric[];
  /**
   * Sort the result set in ascending/descending order. Default is ascending
   * Allowed values: asc, desc, unordered
   */
  order?: "asc" | "desc" | "unordered";
}

export interface TeamActivityQueryClause {
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates: TeamActivityQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface TeamActivityQueryFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: TeamActivityQueryClause[];
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates?: TeamActivityQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface TeamActivityQueryMetric {
  /**
   * Flag for including observation details for this metric in the response
   */
  details?: boolean;
  /**
   * The requested metric
   * Allowed values: oTeamOffQueueUsers, oTeamOnQueueUsers, oTeamPresences, oTeamRoutingStatuses
   */
  metric: "oTeamOffQueueUsers" | "oTeamOnQueueUsers" | "oTeamPresences" | "oTeamRoutingStatuses";
}

export interface TeamActivityQueryPredicate {
  /**
   * Left hand side for dimension predicates
   * Allowed values: organizationPresenceId, presenceDate, queueId, queueMembershipStatus, routingStatus, routingStatusDate, systemPresence, teamId, userId
   */
  dimension?: "organizationPresenceId" | "presenceDate" | "queueId" | "queueMembershipStatus" | "routingStatus" | "routingStatusDate" | "systemPresence" | "teamId" | "userId";
  /**
   * Optional operator, default is matches
   * Allowed values: matches, exists, notExists
   */
  operator?: "matches" | "exists" | "notExists";
  /**
   * Optional type, can usually be inferred
   * Allowed values: dimension, property, metric
   */
  type?: "dimension" | "property" | "metric";
  /**
   * Right hand side for dimension predicates
   */
  value?: string;
}

export interface TeamActivityResponse {
  /**
   * Dimension that is used as an entityId
   * Allowed values: organizationPresenceId, presenceDate, queueId, queueMembershipStatus, routingStatus, routingStatusDate, systemPresence, teamId, userId
   */
  entityIdDimension?: "organizationPresenceId" | "presenceDate" | "queueId" | "queueMembershipStatus" | "routingStatus" | "routingStatusDate" | "systemPresence" | "teamId" | "userId";
  /**
   * Query results
   */
  results?: TeamActivityData[];
}

/**
 * Information about the caller executing a bot flow.
 */
export interface TextBotUserAgent {
  /**
   * The name of the user agent.
   * Allowed values: Phone, SMS, GenesysWebWidget, FacebookMessenger, WeChat, Whatsapp, AppleBusinessChat, Apple, Telegram, Slack, Signal, Line, Discord, TwitterDirectMessage, Open, Instagram, LinkedIn, Other, Unknown
   */
  name: string;
}

export interface TranscriptAggregateDataContainer {
  data?: StatisticalResponse[];
  /**
   * A mapping from dimension to value
   */
  group?: Record<string, string>;
}

export interface TranscriptAggregateQueryClause {
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates: TranscriptAggregateQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface TranscriptAggregateQueryFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: TranscriptAggregateQueryClause[];
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates?: TranscriptAggregateQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface TranscriptAggregateQueryPredicate {
  /**
   * Left hand side for dimension predicates
   * Allowed values: addressFrom, addressTo, ani, categoryId, channel, conversationDuration, conversationId, direction, divisionId, dnis, flowId, flowVersion, handleTime, mediaType, messageType, queueId, resultsBy, teamId, topicId, userId, wrapUpCode
   */
  dimension?: string;
  /**
   * Optional operator, default is matches
   * Allowed values: matches, exists, notExists
   */
  operator?: "matches" | "exists" | "notExists";
  /**
   * Right hand side for dimension predicates
   */
  range?: NumericRange;
  /**
   * Optional type, can usually be inferred
   * Allowed values: dimension, property, metric
   */
  type?: "dimension" | "property" | "metric";
  /**
   * Right hand side for dimension predicates
   */
  value?: string;
}

export interface TranscriptAggregateQueryResponse {
  results?: TranscriptAggregateDataContainer[];
}

export interface TranscriptAggregationQuery {
  /**
   * Dimension to use as the alternative timestamp for data in the aggregate.  Choosing "eventTime" uses the actual time of the data event.
   * Allowed values: eventTime
   */
  alternateTimeDimension?: "eventTime";
  /**
   * Behaves like a SQL WHERE clause. This is ANDed with the interval parameter. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: TranscriptAggregateQueryFilter;
  /**
   * Flattens any multivalued dimensions used in response groups (e.g. ['a','b','c']->'a,b,c')
   */
  flattenMultivaluedDimensions?: boolean;
  /**
   * Granularity aggregates metrics into subpartitions within the time interval specified. The default granularity is the same duration as the interval. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  granularity?: string;
  /**
   * Behaves like a SQL GROUPBY. Allows for multiple levels of grouping as a list of dimensions. Partitions resulting aggregate computations into distinct named subgroups rather than across the entire result set as if it were one group.
   */
  groupBy?: string[];
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * How many results you want in an ordered list. Only applicable for topN/bottomN query type.
   */
  limit?: number;
  /**
   * Behaves like a SQL SELECT clause. Only named metrics will be retrieved.
   */
  metrics: string[];
  /**
   * Query type to use. Use groupBy for all matching results, and topN/bottomN for N results ordered by the sortMetric. Default is groupBy.
   * Allowed values: bottomN, groupBy, topN
   */
  queryType?: "bottomN" | "groupBy" | "topN";
  /**
   * Required when requesting multiple metrics. Only applicable for topN/bottomN query type.
   */
  sortMetric?: TranscriptAggregationSort;
  /**
   * Time zone context used to calculate response intervals (this allows resolving DST changes). The interval offset is used even when timeZone is specified. Default is UTC. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Custom derived metric views
   */
  views?: TranscriptAggregationView[];
}

export interface TranscriptAggregationSort {
  /**
   * Aggregation function used for the sort metric.
   * Allowed values: average, count, max, min, sum
   */
  function: "average" | "count" | "max" | "min" | "sum";
  /**
   * Name of the metric used for sorting values.
   * Allowed values: nSpeechTextAnalyzedConversations, nTopicCommunications, oCustomerSentiment, oOverTalkSpeechInstances, oSentimentScore, tAgentSpeech, tCustomerSpeech, tOtherAudio, tOverTalkSpeech, tSilence, tTotalSpeechAndSilence
   */
  name: "nSpeechTextAnalyzedConversations" | "nTopicCommunications" | "oCustomerSentiment" | "oOverTalkSpeechInstances" | "oSentimentScore" | "tAgentSpeech" | "tCustomerSpeech" | "tOtherAudio" | "tOverTalkSpeech" | "tSilence" | "tTotalSpeechAndSilence";
}

export interface TranscriptAggregationView {
  /**
   * Type of view you wish to create
   * Allowed values: rangeBound
   */
  function: "rangeBound";
  /**
   * A unique name for this view. Must be distinct from other views and built-in metric names.
   */
  name: string;
  /**
   * Range of numbers for slicing up data
   */
  range?: AggregationRange;
  /**
   * Target metric name
   * Allowed values: nSpeechTextAnalyzedConversations, nTopicCommunications, oCustomerSentiment, oOverTalkSpeechInstances, oSentimentScore, tAgentSpeech, tCustomerSpeech, tOtherAudio, tOverTalkSpeech, tSilence, tTotalSpeechAndSilence
   */
  target: "nSpeechTextAnalyzedConversations" | "nTopicCommunications" | "oCustomerSentiment" | "oOverTalkSpeechInstances" | "oSentimentScore" | "tAgentSpeech" | "tCustomerSpeech" | "tOtherAudio" | "tOverTalkSpeech" | "tSilence" | "tTotalSpeechAndSilence";
}

export interface TranscriptAsyncAggregateQueryResponse {
  /**
   * Cursor token to retrieve next page
   */
  cursor?: string;
  results?: TranscriptAggregateDataContainer[];
}

export interface TranscriptAsyncAggregationQuery {
  /**
   * Dimension to use as the alternative timestamp for data in the aggregate.  Choosing "eventTime" uses the actual time of the data event.
   * Allowed values: eventTime
   */
  alternateTimeDimension?: "eventTime";
  /**
   * Behaves like a SQL WHERE clause. This is ANDed with the interval parameter. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: TranscriptAggregateQueryFilter;
  /**
   * Flattens any multivalued dimensions used in response groups (e.g. ['a','b','c']->'a,b,c')
   */
  flattenMultivaluedDimensions?: boolean;
  /**
   * Granularity aggregates metrics into subpartitions within the time interval specified. The default granularity is the same duration as the interval. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  granularity?: string;
  /**
   * Behaves like a SQL GROUPBY. Allows for multiple levels of grouping as a list of dimensions. Partitions resulting aggregate computations into distinct named subgroups rather than across the entire result set as if it were one group.
   */
  groupBy?: string[];
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * How many results you want in an ordered list. Only applicable for topN/bottomN query type.
   */
  limit?: number;
  /**
   * Behaves like a SQL SELECT clause. Only named metrics will be retrieved.
   */
  metrics: string[];
  /**
   * The number of results per page
   */
  pageSize?: number;
  /**
   * Query type to use. Use groupBy for all matching results, and topN/bottomN for N results ordered by the sortMetric. Default is groupBy.
   * Allowed values: bottomN, groupBy, topN
   */
  queryType?: "bottomN" | "groupBy" | "topN";
  /**
   * Required when requesting multiple metrics. Only applicable for topN/bottomN query type.
   */
  sortMetric?: TranscriptAggregationSort;
  /**
   * Time zone context used to calculate response intervals (this allows resolving DST changes). The interval offset is used even when timeZone is specified. Default is UTC. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Custom derived metric views
   */
  views?: TranscriptAggregationView[];
}

export interface TranscriptTopics {
  /**
   * List of topics which need to be excluded in exact match criteria. This field is not mutually exclusive with includes topic list.
   */
  excludes?: string[];
  /**
   * List of topics which need to be included in exact match criteria. This field is not mutually exclusive with excludes topic list.
   */
  includes?: string[];
}

export interface Transcripts {
  /**
   * List of transcript contents which needs to satisfy contains criteria
   */
  contains?: string[];
  /**
   * List of transcript contents which needs to satisfy does not contain criteria
   */
  doesNotContain?: string[];
  /**
   * List of transcript contents which needs to satisfy exact match criteria
   */
  exactMatch?: string[];
  /**
   * List of words or phrases used to filter out transcripts that contain content similar to any item in this list
   */
  notSimilarTo?: string[];
}

export interface UpdateAnalyticsDataRetentionRequest {
  /**
   * Analytics data retention period in days to set for the organization.
   */
  retentionDays: number;
}

export interface UserActivityData {
  /**
   * Data for metrics
   */
  data?: UserActivityMetricValue[];
  /**
   * Details for active entities
   */
  entities?: UserActivityEntityData[];
  /**
   * A mapping from grouping dimension to value
   */
  group?: Record<string, string>;
  /**
   * Flag for a truncated list of entities. If truncated, the first half of the list of entities will contain the oldest entities and the second half the newest entities.
   */
  truncated?: boolean;
}

export interface UserActivityEntityData {
  /**
   * The time at which the activity was observed. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  activityDate: string;
  /**
   * Organization presence identifier
   */
  organizationPresenceId?: string;
  /**
   * Date of the latest presence change. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  presenceDate?: string;
  /**
   * Queue identifier
   */
  queueId?: string;
  /**
   * Queue membership status (e.g. active or inactive)
   */
  queueMembershipStatus?: string;
  /**
   * Agent routing status
   */
  routingStatus?: string;
  /**
   * Date of the latest routing status change. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  routingStatusDate?: string;
  /**
   * System presence
   */
  systemPresence?: string;
  /**
   * The team ID the user is a member of
   */
  teamId?: string;
  /**
   * Unique identifier for the user
   */
  userId?: string;
}

export interface UserActivityMetricValue {
  /**
   * Metric count
   */
  count?: number;
  /**
   * Entity ids for matching entities if details were requested
   */
  entityIds?: string[];
  /**
   * Metric
   * Allowed values: oActiveQueues, oMemberQueues
   */
  metric?: "oActiveQueues" | "oMemberQueues";
  /**
   * Metric qualifier
   */
  qualifier?: string;
}

export interface UserActivityQuery {
  /**
   * Filter to return a subset of observations. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: UserActivityQueryFilter;
  /**
   * Dimension(s) to group by
   */
  groupBy: string[];
  /**
   * List of requested metrics
   */
  metrics: UserActivityQueryMetric[];
  /**
   * Sort the result set in ascending/descending order. Default is ascending
   * Allowed values: asc, desc, unordered
   */
  order?: "asc" | "desc" | "unordered";
}

export interface UserActivityQueryClause {
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates: UserActivityQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface UserActivityQueryFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: UserActivityQueryClause[];
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates?: UserActivityQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface UserActivityQueryMetric {
  /**
   * Flag for including observation details for this metric in the response
   */
  details?: boolean;
  /**
   * The requested metric
   * Allowed values: oActiveQueues, oMemberQueues
   */
  metric: "oActiveQueues" | "oMemberQueues";
}

export interface UserActivityQueryPredicate {
  /**
   * Left hand side for dimension predicates
   * Allowed values: organizationPresenceId, presenceDate, queueId, queueMembershipStatus, routingStatus, routingStatusDate, systemPresence, teamId, userId
   */
  dimension?: "organizationPresenceId" | "presenceDate" | "queueId" | "queueMembershipStatus" | "routingStatus" | "routingStatusDate" | "systemPresence" | "teamId" | "userId";
  /**
   * Optional operator, default is matches
   * Allowed values: matches, exists, notExists
   */
  operator?: "matches" | "exists" | "notExists";
  /**
   * Optional type, can usually be inferred
   * Allowed values: dimension, property, metric
   */
  type?: "dimension" | "property" | "metric";
  /**
   * Right hand side for dimension predicates
   */
  value?: string;
}

export interface UserActivityResponse {
  /**
   * Dimension that is used as an entityId
   * Allowed values: organizationPresenceId, presenceDate, queueId, queueMembershipStatus, routingStatus, routingStatusDate, systemPresence, teamId, userId
   */
  entityIdDimension?: "organizationPresenceId" | "presenceDate" | "queueId" | "queueMembershipStatus" | "routingStatus" | "routingStatusDate" | "systemPresence" | "teamId" | "userId";
  /**
   * Query results
   */
  results?: UserActivityData[];
}

export interface UserAggregateDataContainer {
  data?: StatisticalResponse[];
  /**
   * A mapping from dimension to value
   */
  group?: Record<string, string>;
}

export interface UserAggregateQueryClause {
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates: UserAggregateQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface UserAggregateQueryFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: UserAggregateQueryClause[];
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates?: UserAggregateQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface UserAggregateQueryPredicate {
  /**
   * Left hand side for dimension predicates
   * Allowed values: userId
   */
  dimension?: "userId";
  /**
   * Optional operator, default is matches
   * Allowed values: matches, exists, notExists
   */
  operator?: "matches" | "exists" | "notExists";
  /**
   * Right hand side for dimension predicates
   */
  range?: NumericRange;
  /**
   * Optional type, can usually be inferred
   * Allowed values: dimension, property, metric
   */
  type?: "dimension" | "property" | "metric";
  /**
   * Right hand side for dimension predicates
   */
  value?: string;
}

export interface UserAggregateQueryResponse {
  results?: UserAggregateDataContainer[];
  /**
   * A mapping from system presence to a list of organization presence ids
   */
  systemToOrganizationMappings?: Record<string, string[]>;
}

export interface UserAggregationQuery {
  /**
   * Dimension to use as the alternative timestamp for data in the aggregate.  Choosing "eventTime" uses the actual time of the data event.
   * Allowed values: eventTime
   */
  alternateTimeDimension?: "eventTime";
  /**
   * Behaves like a SQL WHERE clause. This is ANDed with the interval parameter. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: UserAggregateQueryFilter;
  /**
   * Flattens any multivalued dimensions used in response groups (e.g. ['a','b','c']->'a,b,c')
   */
  flattenMultivaluedDimensions?: boolean;
  /**
   * Granularity aggregates metrics into subpartitions within the time interval specified. The default granularity is the same duration as the interval. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  granularity?: string;
  /**
   * Behaves like a SQL GROUPBY. Allows for multiple levels of grouping as a list of dimensions. Partitions resulting aggregate computations into distinct named subgroups rather than across the entire result set as if it were one group.
   */
  groupBy?: string[];
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * Behaves like a SQL SELECT clause. Only named metrics will be retrieved.
   */
  metrics: string[];
  /**
   * Time zone context used to calculate response intervals (this allows resolving DST changes). The interval offset is used even when timeZone is specified. Default is UTC. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Custom derived metric views
   */
  views?: UserAggregationView[];
}

export interface UserAggregationView {
  /**
   * Type of view you wish to create
   * Allowed values: rangeBound
   */
  function: "rangeBound";
  /**
   * A unique name for this view. Must be distinct from other views and built-in metric names.
   */
  name: string;
  /**
   * Range of numbers for slicing up data
   */
  range?: AggregationRange;
  /**
   * Target metric name
   * Allowed values: tAgentRoutingStatus, tOrganizationPresence, tSystemPresence
   */
  target: "tAgentRoutingStatus" | "tOrganizationPresence" | "tSystemPresence";
}

export interface UserAsyncAggregateQueryResponse {
  /**
   * Cursor token to retrieve next page
   */
  cursor?: string;
  results?: UserAggregateDataContainer[];
  /**
   * A mapping from system presence to a list of organization presence ids
   */
  systemToOrganizationMappings?: Record<string, string[]>;
}

export interface UserAsyncAggregationQuery {
  /**
   * Dimension to use as the alternative timestamp for data in the aggregate.  Choosing "eventTime" uses the actual time of the data event.
   * Allowed values: eventTime
   */
  alternateTimeDimension?: "eventTime";
  /**
   * Behaves like a SQL WHERE clause. This is ANDed with the interval parameter. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: UserAggregateQueryFilter;
  /**
   * Flattens any multivalued dimensions used in response groups (e.g. ['a','b','c']->'a,b,c')
   */
  flattenMultivaluedDimensions?: boolean;
  /**
   * Granularity aggregates metrics into subpartitions within the time interval specified. The default granularity is the same duration as the interval. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  granularity?: string;
  /**
   * Behaves like a SQL GROUPBY. Allows for multiple levels of grouping as a list of dimensions. Partitions resulting aggregate computations into distinct named subgroups rather than across the entire result set as if it were one group.
   */
  groupBy?: string[];
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * Behaves like a SQL SELECT clause. Only named metrics will be retrieved.
   */
  metrics: string[];
  /**
   * The number of results per page
   */
  pageSize?: number;
  /**
   * Time zone context used to calculate response intervals (this allows resolving DST changes). The interval offset is used even when timeZone is specified. Default is UTC. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Custom derived metric views
   */
  views?: UserAggregationView[];
}

export interface UserDetailQueryClause {
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates: UserDetailQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface UserDetailQueryFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: UserDetailQueryClause[];
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates?: UserDetailQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface UserDetailQueryPredicate {
  /**
   * Left hand side for dimension predicates
   * Allowed values: userId
   */
  dimension?: "userId";
  /**
   * Optional operator, default is matches
   * Allowed values: matches, exists, notExists
   */
  operator?: "matches" | "exists" | "notExists";
  /**
   * Right hand side for dimension predicates
   */
  range?: NumericRange;
  /**
   * Optional type, can usually be inferred
   * Allowed values: dimension, property, metric
   */
  type?: "dimension" | "property" | "metric";
  /**
   * Right hand side for dimension predicates
   */
  value?: string;
}

export interface UserDetailsQuery {
  /**
   * Specifies the date and time range of data being queried. Conversations MUST have started within this time range to potentially be included within the result set. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * Sort the result set in ascending/descending order. Default is ascending
   * Allowed values: asc, desc, unordered
   */
  order?: "asc" | "desc" | "unordered";
  /**
   * Page size and number to control iterating through large result sets. Default page size is 25
   */
  paging?: PagingSpec;
  /**
   * Include faceted search and aggregate roll-ups of presence data in your search results. This does not function as a filter, but rather, summary data about the presence results matching your filters
   */
  presenceAggregations?: AnalyticsQueryAggregation[];
  /**
   * Filters that target system and organization presence-level data
   */
  presenceFilters?: PresenceDetailQueryFilter[];
  /**
   * Include faceted search and aggregate roll-ups of agent routing status data in your search results. This does not function as a filter, but rather, summary data about the agent routing status results matching your filters
   */
  routingStatusAggregations?: AnalyticsQueryAggregation[];
  /**
   * Filters that target agent routing status-level data
   */
  routingStatusFilters?: RoutingStatusDetailQueryFilter[];
  /**
   * Filters that target the users to retrieve data for
   */
  userFilters?: UserDetailQueryFilter[];
}

export interface UserObservationDataContainer {
  data?: ObservationMetricData[];
  /**
   * A mapping from dimension to value
   */
  group?: Record<string, string>;
}

export interface UserObservationQuery {
  /**
   * Metrics for which to include additional detailed observations
   */
  detailMetrics?: string[];
  /**
   * Filter to return a subset of observations. Expresses boolean logical predicates as well as dimensional filters
   */
  filter: UserObservationQueryFilter;
  /**
   * Behaves like a SQL SELECT clause. Only named metrics will be retrieved.
   */
  metrics: string[];
}

export interface UserObservationQueryClause {
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates: UserObservationQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface UserObservationQueryFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: UserObservationQueryClause[];
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates?: UserObservationQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface UserObservationQueryPredicate {
  /**
   * Left hand side for dimension predicates
   * Allowed values: userId
   */
  dimension?: "userId";
  /**
   * Optional operator, default is matches
   * Allowed values: matches, exists, notExists
   */
  operator?: "matches" | "exists" | "notExists";
  /**
   * Right hand side for dimension predicates
   */
  range?: NumericRange;
  /**
   * Optional type, can usually be inferred
   * Allowed values: dimension, property, metric
   */
  type?: "dimension" | "property" | "metric";
  /**
   * Right hand side for dimension predicates
   */
  value?: string;
}

export interface UserObservationQueryResponse {
  results?: UserObservationDataContainer[];
}

export interface UserReferenceWithName {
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

export interface ViewFilter {
  /**
   * The abandon durations in milliseconds used to filter the view
   */
  abandonDurationsMilliseconds?: NumericRange[];
  /**
   * Indicates filtering for abandons
   */
  abandoned?: boolean;
  /**
   * The acd durations in milliseconds used to filter the view
   */
  acdDurationMilliseconds?: NumericRange[];
  /**
   * The acd durations in milliseconds used to filter the view
   */
  acdDurationsMilliseconds?: NumericRange[];
  /**
   * The acd percentage used to filter the view
   */
  acdPercentage?: NumericRange;
  /**
   * Deprecated - Please use integrationIds instead
   */
  actionCategoryName?: string;
  /**
   * Filter to indicate for acw state
   */
  acw?: boolean;
  /**
   * The acw durations in milliseconds used to filter the view
   */
  acwDurationsMilliseconds?: NumericRange[];
  /**
   * The address from values are used to filter the view
   */
  addressFroms?: string[];
  /**
   * The address To values are used to filter the view
   */
  addressTos?: string[];
  /**
   * The list of callback owners used to filter interactions
   */
  agentCallbackOwnerIds?: string[];
  /**
   * The agentEmpathyScore is used to filter the view
   */
  agentEmpathyScore?: NumericRange;
  /**
   * The agent talk durations in milliseconds used to filter the view
   */
  agentTalkDurationMilliseconds?: NumericRange[];
  /**
   * The agent talk percentage used to filter the view
   */
  agentTalkPercentage?: NumericRange;
  /**
   * The list of Alert Rule IDs
   */
  alertRuleIds?: string[];
  /**
   * The ani list ids are used to filter the view
   */
  aniList?: string[];
  /**
   * Indicates filtering for answered interactions
   */
  answered?: boolean;
  /**
   * The assigned user language ids are used to filter the view
   */
  assignedLanguageIds?: string[];
  /**
   * The assigned user skill ids are used to filter the view
   */
  assignedSkillIds?: string[];
  /**
   * The assistant ids that are used to filter the view.
   */
  assistantIds?: string[];
  /**
   * Filter to indicate the availability of the dashboard is public or private.
   * Allowed values: Public, Private
   */
  availableDashboard?: "Public" | "Private";
  /**
   * The list of blocked reason used to filter action map constraints views
   */
  blockedReasons?: string[];
  /**
   * The list of bot final intents used to filter bot views
   */
  botFinalIntentList?: string[];
  /**
   * The botFlowTypes is used to filter the view
   */
  botFlowTypes?: string[];
  /**
   * The list of bot IDs used to filter bot views
   */
  botIds?: string[];
  /**
   * The list of bot intents used to filter bot views
   */
  botIntentList?: string[];
  /**
   * The list of bot message types used to filter bot views
   */
  botMessageTypes?: string[];
  /**
   * The list of bot products used to filter bot views
   */
  botProductList?: string[];
  /**
   * The list of bot providers used to filter bot views
   */
  botProviderList?: string[];
  /**
   * The list of bot recognition failure reasons used to filter bot views
   */
  botRecognitionFailureReasonList?: string[];
  /**
   * The list of bot results used to filter bot views
   */
  botResultList?: string[];
  /**
   * The list of bot slots used to filter bot views
   */
  botSlotList?: string[];
  /**
   * The list of bot versions used to filter bot views
   */
  botVersions?: string[];
  /**
   * An interval of time to filter for scheduled callbacks. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  callbackInterval?: string;
  /**
   * A list of callback numbers or substrings of numbers (ex: ["317", "13172222222"])
   */
  callbackNumberList?: string[];
  /**
   * The canonical contact ids are used to filter the view
   */
  canonicalContactIds?: string[];
  /**
   * A list of category ids for filtering
   */
  categoryIds?: string[];
  /**
   * The queue ids are used to for comparison to the primary queue filter in reporting
   */
  comparisonQueueIds?: string[];
  /**
   * Filter to indicate if the conversation has conference
   */
  conferenced?: boolean;
  /**
   * The contact ids are used to filter the view
   */
  contactIds?: string[];
  /**
   * A set of Content Moderation Flags for filtering
   */
  contentModerationFlags?: string[];
  /**
   * The list of conversation ids used to filter the view
   */
  conversationIds?: string[];
  /**
   * The list to filter based on Brands (Bot/User/Agent) or End User who initiated the first message in the conversation
   */
  conversationInitiators?: string[];
  /**
   * A grouping of conversation level filters
   */
  conversationProperties?: ConversationProperties;
  /**
   * The customer sentiment score used to filter the view
   */
  customerSentimentScore?: NumericRange;
  /**
   * The customer sentiment trend used to filter the view
   */
  customerSentimentTrend?: NumericRange;
  /**
   * The customer talk durations in milliseconds used to filter the view
   */
  customerTalkDurationMilliseconds?: NumericRange[];
  /**
   * The customer talk percentage used to filter the view
   */
  customerTalkPercentage?: NumericRange;
  /**
   * The type of dashboard access being filtered
   * Allowed values: OwnedByMe, OwnedByAnyone, NotOwnedByMe
   */
  dashboardAccessFilter?: "OwnedByMe" | "OwnedByAnyone" | "NotOwnedByMe";
  /**
   * The state of dashboard being filtered
   * Allowed values: Active, Deleted
   */
  dashboardState?: "Active" | "Deleted";
  /**
   * The type of dashboard being filtered
   * Allowed values: All, Public, Private, Shared, Favorites
   */
  dashboardType?: "All" | "Public" | "Private" | "Shared" | "Favorites";
  /**
   * The list of Data Action IDs
   */
  dataActionIds?: string[];
  /**
   * Filter to indicate if push notification is sent
   */
  deliveryPushed?: boolean;
  /**
   * Indicates filtering for development activities
   */
  developmentActivityOverdue?: boolean;
  /**
   * The list of development moduleIds used to filter agent development view
   */
  developmentModuleIds?: string[];
  /**
   * Filter for development name
   */
  developmentName?: string;
  /**
   * The list of development roles used to filter agent development view
   */
  developmentRoleList?: string[];
  /**
   * The list of development status used to filter agent development view
   */
  developmentStatusList?: string[];
  /**
   * The list of development types used to filter agent development view
   */
  developmentTypeList?: string[];
  /**
   * The directions are used to filter the view
   */
  directions?: string[];
  /**
   * The divison Ids used to filter the view
   */
  divisionIds?: string[];
  /**
   * The dnis list is used to filter the view
   */
  dnisList?: string[];
  /**
   * The durations in milliseconds used to filter the view
   */
  durationsMilliseconds?: NumericRange[];
  /**
   * The list of email delivery statuses used to filter views
   */
  emailDeliveryStatusList?: string[];
  /**
   * A set of Empathy Score Categories for filtering
   */
  empathyScoreCategories?: string[];
  /**
   * The engagement sources used to filter the view
   */
  engagementSources?: string[];
  /**
   * The evaluated agent ids are used to filter the view
   */
  evaluatedAgentIds?: string[];
  /**
   * Filter to indicate that the user has no assigned evaluation.
   */
  evaluationAssigned?: boolean;
  /**
   * The evaluation assignee ids that are used to filter the view.
   */
  evaluationAssigneeIds?: string[];
  /**
   * The evaluationCriticalScore is used to filter the view
   */
  evaluationCriticalScore?: NumericRange;
  /**
   * The list of Evaluation Form Context IDs
   */
  evaluationFormContextIds?: string[];
  /**
   * The evaluation form ids are used to filter the view
   */
  evaluationFormIds?: string[];
  /**
   * Sets the role when viewing agent evaluations
   * Allowed values: Evaluator, Supervisor
   */
  evaluationRole?: "Evaluator" | "Supervisor";
  /**
   * The evaluationScore is used to filter the view
   */
  evaluationScore?: NumericRange;
  /**
   * The evaluation statuses that are used to filter the view
   */
  evaluationStatuses?: string[];
  /**
   * The evaluator ids are used to filter the view
   */
  evaluatorIds?: string[];
  /**
   * The external contact ids are used to filter the view
   */
  externalContactIds?: string[];
  /**
   * The external org ids are used to filter the view
   */
  externalOrgIds?: string[];
  /**
   * The list of external Tags used to filter conversation data
   */
  externalTags?: string[];
  /**
   * Filter to indicate whether the dashboard is favorite or unfavorite.
   */
  favouriteDashboard?: boolean;
  /**
   * The user ids are used to fetch associated queues for the view
   */
  filterQueuesByUserIds?: string[];
  /**
   * The manager ids used to fetch associated users for the view
   */
  filterUsersByManagerIds?: string[];
  /**
   * The queue ids are used to fetch associated users for the view
   */
  filterUsersByQueueIds?: string[];
  /**
   * The team ids are used to fetch associated users for the view
   */
  filterUsersByTeamIds?: string[];
  /**
   * The list of destination types of the flow
   */
  flowDestinationTypes?: string[];
  /**
   * The list of reasons for the flow to disconnect
   */
  flowDisconnectReasons?: string[];
  /**
   * A list of reasons of flow entry
   */
  flowEntryReasons?: string[];
  /**
   * A list of types of the flow entry
   */
  flowEntryTypes?: string[];
  /**
   * The list of flow Ids
   */
  flowIds?: string[];
  /**
   * The list of flow milestones to filter exports
   */
  flowMilestoneIds?: string[];
  /**
   * A list of flow out types
   */
  flowOutTypes?: string[];
  /**
   * A list of outcome ids of the flow
   */
  flowOutcomeIds?: string[];
  /**
   * A list of outcome values of the flow
   */
  flowOutcomeValues?: string[];
  /**
   * The list of transfer targets used to filter flow data
   */
  flowTransferTargets?: string[];
  /**
   * A list of types of the flow
   */
  flowTypes?: string[];
  /**
   * A list of versions of a flow
   */
  flowVersions?: string[];
  /**
   * A list of directory group ids
   */
  groupIds?: string[];
  /**
   * The handle durations in milliseconds used to filter the view
   */
  handleDurationsMilliseconds?: NumericRange[];
  /**
   * Indicates filtering for agent assist id
   */
  hasAgentAssistId?: boolean;
  /**
   * Indicates if the customer has participated in an initiated conversation
   */
  hasCustomerParticipated?: boolean;
  /**
   * Indicates filtering for evaluation
   */
  hasEvaluation?: boolean;
  /**
   * Filters to indicate if interaction has FAX
   */
  hasFax?: boolean;
  /**
   * Indicates filtering for Journey action map id
   */
  hasJourneyActionMapId?: boolean;
  /**
   * Indicates filtering for journey customer id
   */
  hasJourneyCustomerId?: boolean;
  /**
   * Indicates filtering for Journey visit id
   */
  hasJourneyVisitId?: boolean;
  /**
   * Indicates filtering for presence of MMS media
   */
  hasMedia?: boolean;
  /**
   * Filter to indicate the transcript contains Pci data.
   */
  hasPciData?: boolean;
  /**
   * Filter to indicate the transcript contains Pii data.
   */
  hasPiiData?: boolean;
  /**
   * Indicates filtering for scored evaluation
   */
  hasScoredEvaluation?: boolean;
  /**
   * Deprecated. Use hasPciData or hasPiiData instead.
   */
  hasSensitiveData?: boolean;
  /**
   * The hold durations in milliseconds used to filter the view
   */
  holdDurationsMilliseconds?: NumericRange[];
  /**
   * The list of integration IDs for Data Action
   */
  integrationIds?: string[];
  /**
   * Filter to indicate if interaction was ACD or non-ACD
   */
  isAcdInteraction?: boolean;
  /**
   * Indicates filtering for agent owned callback interactions
   */
  isAgentOwnedCallback?: boolean;
  /**
   * Deprecated - Use hasPciData or hasPiiData instead.
   */
  isAnalyzedForSensitiveData?: boolean;
  /**
   * Filter to indicate if Agent passed assessment or not
   */
  isAssessmentPassed?: boolean;
  /**
   * Indicates filtering for the authenticated chat
   */
  isAuthenticated?: boolean;
  /**
   * Indicates filtering for blind transferred
   */
  isBlindTransferred?: boolean;
  /**
   * Indicates filtering for campaign
   */
  isCampaign?: boolean;
  /**
   * Filter to indicate if the customer cleared the conversation.
   */
  isClearedByCustomer?: boolean;
  /**
   * Indicates filtering for consult transferred
   */
  isConsultTransferred?: boolean;
  /**
   * Indicates filtering for consulted
   */
  isConsulted?: boolean;
  /**
   * Indicates filtering for ended
   */
  isEnded?: boolean;
  /**
   * Indicates filtering for not responding users
   */
  isNotResponding?: boolean;
  /**
   * Filter to indicate if the interactions are parked.
   */
  isParked?: boolean;
  /**
   * Indicates filtering for recorded
   */
  isRecorded?: boolean;
  /**
   * Filter to indicate if the screen is recorded
   */
  isScreenRecorded?: boolean;
  /**
   * Indicates filtering for snippet recorded
   */
  isSnippetRecorded?: boolean;
  /**
   * Indicates filtering for survey
   */
  isSurveyed?: boolean;
  /**
   * The ivr durations in milliseconds used to filter the view
   */
  ivrDurationMilliseconds?: NumericRange[];
  /**
   * The ivr percentage used to filter the view
   */
  ivrPercentage?: NumericRange;
  /**
   * The journey action map ids are used to fetch action maps for the associated view
   */
  journeyActionMapIds?: string[];
  /**
   * The journey action map types are used to filter action map data for the associated view
   */
  journeyActionMapTypes?: string[];
  /**
   * The list of action targets to filter offer constraints
   */
  journeyActionTargetIds?: string[];
  /**
   * The list of blocking action maps to filter offer constraints
   */
  journeyBlockingActionMapIds?: string[];
  /**
   * The list of emergency schedule groups to filter offer constraints
   */
  journeyBlockingEmergencyScheduleGroupIds?: string[];
  /**
   * The list of blocking schedule groups to filter offer constraints
   */
  journeyBlockingScheduleGroupIds?: string[];
  /**
   * The list of frequency cap reasons to filter offer constraints
   */
  journeyFrequencyCapReasons?: string[];
  /**
   * The journey outcome ids are used to fetch outcomes for the associated view
   */
  journeyOutcomeIds?: string[];
  /**
   * The journey segment ids are used to fetch segments for the associated view
   */
  journeySegmentIds?: string[];
  /**
   * The list of url contains all conditions to filter offer constraints
   */
  journeyUrlContainsAllConditions?: string[];
  /**
   * The list of url contains any conditions to filter offer constraints
   */
  journeyUrlContainsAnyConditions?: string[];
  /**
   * The list of url ends with conditions to filter offer constraints
   */
  journeyUrlEndsWithConditions?: string[];
  /**
   * The list of url equal conditions to filter offer constraints
   */
  journeyUrlEqualConditions?: string[];
  /**
   * The list of url not contains all conditions to filter offer constraints
   */
  journeyUrlNotContainsAllConditions?: string[];
  /**
   * The list of url not contains any conditions to filter offer constraints
   */
  journeyUrlNotContainsAnyConditions?: string[];
  /**
   * The list of url not equal conditions to filter offer constraints
   */
  journeyUrlNotEqualConditions?: string[];
  /**
   * The list of url starts with conditions to filter offer constraints
   */
  journeyUrlStartsWithConditions?: string[];
  /**
   * The knowledge base ids that are used to filter the view.
   */
  knowledgeBaseIds?: string[];
  /**
   * The language groups used to filter the view
   */
  languageGroups?: string[];
  /**
   * The language ids are used to filter the view
   */
  languageIds?: string[];
  /**
   * Filter to indicate if the conversation has linked interaction
   */
  linkedInteraction?: boolean;
  /**
   * The location Ids used to filter the view
   */
  locationIds?: string[];
  /**
   * The management unit ids are used to filter the view
   */
  managementUnitIds?: string[];
  /**
   * The media types are used to filter the view
   */
  mediaTypes?: string[];
  /**
   * The message media types used to filter the view
   */
  messageTypes?: string[];
  /**
   * The desired range for mos values
   */
  mos?: NumericRange;
  /**
   * Filter to indicate the dashboard owned by the user.
   */
  myDashboard?: boolean;
  /**
   * The list of orginating directions used to filter the view
   */
  originatingDirections?: string[];
  /**
   * The other (hold/music) durations in milliseconds used to filter the view
   */
  otherDurationMilliseconds?: NumericRange[];
  /**
   * The other (hold/music percentage used to filter the view
   */
  otherPercentage?: NumericRange;
  /**
   * The outbound campaign ids are used to filter the view
   */
  outboundCampaignIds?: string[];
  /**
   * The outbound contact list ids are used to filter the view
   */
  outboundContactListIds?: string[];
  /**
   * The overtalk durations in milliseconds used to filter the view
   */
  overtalkDurationMilliseconds?: NumericRange[];
  /**
   * The overtalk instance range used to filter the view
   */
  overtalkInstances?: NumericRange;
  /**
   * The overtalk percentage used to filter the view
   */
  overtalkPercentage?: NumericRange;
  /**
   * A list of participant purpose requested
   */
  participantPurposes?: string[];
  /**
   * A list of program ids for filtering
   */
  programIds?: string[];
  /**
   * The list of promoter score ranges used to filter the view
   */
  promoterScores?: NumericRange[];
  /**
   * A list of providers
   */
  providerList?: string[];
  /**
   * The queue ids are used to filter the view
   */
  queueIds?: string[];
  /**
   * List of recommendation sources for filtering recommendation details pane
   */
  recommendationSources?: string[];
  /**
   * The list of remote participants used to filter the view
   */
  remoteParticipants?: string[];
  /**
   * The report to user IDs used to filter the view
   */
  reportsTos?: string[];
  /**
   * A list of routing types requested
   */
  requestedRoutingTypes?: string[];
  /**
   * The list of Response codes for Data Action
   */
  responseStatuses?: string[];
  /**
   * The role Ids used to filter the view
   */
  roleIds?: string[];
  /**
   * The list of Screen Monitor User Ids
   */
  screenMonitorUserIds?: string[];
  /**
   * Filter to indicate if the interaction was screen monitored
   */
  screenMonitored?: boolean;
  /**
   * A list of filtered segment types
   */
  segmentTypes?: string[];
  /**
   * A set of Sentiment Score Categories  for filtering
   */
  sentimentScoreCategories?: string[];
  /**
   * A set of Sentiment Trend Categories for filtering
   */
  sentimentTrendCategories?: string[];
  /**
   * The list of session dnis used to filter the view
   */
  sessionDnisList?: string[];
  /**
   * Filter to indicate for if session is expired
   */
  sessionExpired?: boolean;
  /**
   * Indicates filtering for first queue data
   */
  showFirstQueue?: boolean;
  /**
   * The silence durations in milliseconds used to filter the view
   */
  silenceDurationMilliseconds?: NumericRange[];
  /**
   * The silence percentage used to filter the view
   */
  silencePercentage?: NumericRange;
  /**
   * The list of SIP call ids used to filter the view
   */
  sipCallIds?: string[];
  /**
   * The skill groups used to filter the view
   */
  skillGroups?: string[];
  /**
   * The skill ids are used to filter the view
   */
  skillIds?: string[];
  /**
   * List of Dashboard slideshowIds to be filtered
   */
  slideshowIds?: string[];
  /**
   * List of channels for social filtering
   */
  socialChannels?: string[];
  /**
   * Indicates if a social message was public or private
   */
  socialClassifications?: string[];
  /**
   * The list of content Type for social filtering
   */
  socialContentType?: string[];
  /**
   * Filter to indicate if the post has created a conversation
   */
  socialConversationCreated?: boolean;
  /**
   * List of countries for social filtering
   */
  socialCountries?: string[];
  /**
   * The comments range used to filter the view
   */
  socialEngagementComments?: NumericRange;
  /**
   * The likes range used to filter the view
   */
  socialEngagementLikes?: NumericRange;
  /**
   * The reposts range used to filter the view
   */
  socialEngagementReposts?: NumericRange;
  /**
   * The saves range used to filter the view
   */
  socialEngagementSaves?: NumericRange;
  /**
   * The shares range used to filter the view
   */
  socialEngagementShares?: NumericRange;
  /**
   * The views range used to filter the view
   */
  socialEngagementViews?: NumericRange;
  /**
   * The follower range used to filter the view
   */
  socialFollowerRange?: SocialNumericRange;
  /**
   * The list of ingestion ruleIds for social filtering
   */
  socialIngestionRuleIds?: string[];
  /**
   * The list of keywords for social filtering
   */
  socialKeywords?: SocialKeyword[];
  /**
   * List of languages for social filtering
   */
  socialLanguages?: string[];
  /**
   * Filter to indicate if the post is escalated
   */
  socialPostEscalated?: boolean;
  /**
   * The social post types used to filter the view
   */
  socialPostTypes?: string[];
  /**
   * A set of ratings for Google Business Profile
   */
  socialRatings?: number[];
  /**
   * The sentiment of the social post
   */
  socialSentimentCategory?: string[];
  /**
   * A set of Source Types for social filtering
   */
  socialSourceTypes?: string[];
  /**
   * The list of topicIds for social filtering
   */
  socialTopicIds?: string[];
  /**
   * Filter to indicate if the posts from verified user
   */
  socialVerificationStatus?: boolean;
  /**
   * The list of agent errors that are related to station
   */
  stationErrors?: string[];
  /**
   * Filter for Sub Path
   */
  subPath?: string;
  /**
   * The list of survey form context ids used to filter the view
   */
  surveyFormContextIds?: string[];
  /**
   * The survey form ids used to filter the view
   */
  surveyFormIds?: string[];
  /**
   * The survey NPS score used to filter the view
   */
  surveyNpsScore?: NumericRange;
  /**
   * The survey promoter score used to filter the view
   */
  surveyPromoterScore?: NumericRange;
  /**
   * The survey question group score used to filter the view
   */
  surveyQuestionGroupScore?: NumericRange;
  /**
   * The list of Survey Response Status
   */
  surveyResponseStatuses?: string[];
  /**
   * The list of survey score ranges used to filter the view
   */
  surveyScores?: NumericRange[];
  /**
   * The list of survey statuses used to filter the view
   */
  surveyStatuses?: string[];
  /**
   * The survey total score used to filter the view
   */
  surveyTotalScore?: NumericRange;
  /**
   * The surveyTypes is used to filter the view
   */
  surveyTypes?: string[];
  /**
   * Indicates filtering for takeover
   */
  takeover?: boolean;
  /**
   * The talk durations in milliseconds used to filter the view
   */
  talkDurationsMilliseconds?: NumericRange[];
  /**
   * The team ids used to filter the view data
   */
  teamIds?: string[];
  /**
   * A list of timeline categories
   */
  timelineCategories?: string[];
  /**
   * Represents the topics detected in the transcript
   */
  topicIds?: string[];
  /**
   * The transcript durations in milliseconds used to filter the view
   */
  transcriptDurationMilliseconds?: NumericRange[];
  /**
   * A list of transcript languages requested
   */
  transcriptLanguages?: string[];
  /**
   * The list of transcript topics requested in filter
   */
  transcriptTopics?: TranscriptTopics[];
  /**
   * A list of transcript contents requested
   */
  transcripts?: Transcripts[];
  /**
   * Indicates filtering for transfers
   */
  transferred?: boolean;
  /**
   * A list of routing types used
   */
  usedRoutingTypes?: string[];
  /**
   * The user ids are used to filter the view
   */
  userIds?: string[];
  /**
   * The user supplied state value in the view
   * Allowed values: ActiveAndInactive, Active, Inactive, Deleted
   */
  userState?: "ActiveAndInactive" | "Active" | "Inactive" | "Deleted";
  /**
   * Filter to indicate if the conversation has video
   */
  video?: boolean;
  /**
   * A list of metrics selected for the view
   */
  viewMetrics?: string[];
  /**
   * A list of virtual agent ids for filtering.
   */
  virtualAgentIds?: string[];
  /**
   * The list of Workbin IDs
   */
  workbinIds?: string[];
  /**
   * The list of Workitem Assignee IDs
   */
  workitemAssigneeIds?: string[];
  /**
   * The list of Workitem IDs
   */
  workitemIds?: string[];
  /**
   * The list of Workitem Statuses IDs
   */
  workitemStatuses?: string[];
  /**
   * The list of workitem status with worktype
   */
  workitemsStatuses?: WorkitemStatusFilter[];
  /**
   * The list of Worktype IDs
   */
  worktypeIds?: string[];
  /**
   * The wrap up codes are used to filter the view
   */
  wrapUpCodes?: string[];
}

export interface Warning {
  /**
   * The color for the warning configuration in RGB hexadecimal format (for example "#FF0000" represents red).
   */
  color?: string;
  /**
   * The range type for the warning configuration.
   * Allowed values: OVER, UNDER, BETWEEN
   */
  rangeType?: "OVER" | "UNDER" | "BETWEEN";
  /**
   * The value for the warning configuration.
   */
  value?: number;
}

export interface Widget {
  /**
   * The sort order of the interactions in the agent status widget.
   * Allowed values: ascending, descending
   */
  agentInteractionSortOrder?: "ascending" | "descending";
  /**
   * The column number for the specific dashboard widget configuration.
   */
  column?: number;
  /**
   * Indicates whether to display aggregate across all entity and media type combination.
   */
  displayAggregates?: boolean;
  /**
   * Indicates the widget to be displayed as table.
   */
  displayAsTable?: boolean;
  /**
   * The display text for the dashboard widget configuration.
   */
  displayText?: string;
  /**
   * The color of the display text for the dashboard widget configuration in RGB hexadecimal format (for example "#FF0000" represents red).
   */
  displayTextColor?: string;
  /**
   * Indicates the limit of displayed entities.
   */
  entityLimit?: number;
  /**
   * The filters to be applied for dashboard widget configuration
   */
  filter?: ViewFilter;
  /**
   * Indicates whether a widget should take the full width of a dashboard or be shown only in a single slot.
   */
  isFullWidth?: boolean;
  /**
   * The list of media types for the dashboard widget configuration
   */
  mediaTypes?: string[];
  /**
   * The list of metrics for the dashboard widget configuration.
   */
  metrics?: string[];
  /**
   * The list of periods for the dashboard widget configuration
   */
  periods?: string[];
  /**
   * The row number for the specific dashboard widget configuration.
   */
  row?: number;
  /**
   * Indicates the selected segment types used to filter the agent activity in the dashboard.
   */
  selectedSegmentTypes?: string[];
  /**
   * Indicates the selected statuses used to filter the agent widget in the dashboard.
   */
  selectedStatuses?: string[];
  /**
   * Indicates the display to include duration.
   */
  showDuration?: boolean;
  /**
   * Indicates the display be the longest time.
   */
  showLongest?: boolean;
  /**
   * Indicates to show offline agent widget.
   */
  showOfflineAgents?: boolean;
  /**
   * Indicates whether a widget should show the percentage diff between two values.
   */
  showPercentageChange?: boolean;
  /**
   * Indicates whether a widget should show the profile picture of an agent.
   */
  showProfilePicture?: boolean;
  /**
   * Indicates the show time in status of a widget configuration.
   */
  showTimeInStatus?: boolean;
  /**
   * The sort key of the table.
   * Allowed values: Name, Duration
   */
  sortKey?: "Name" | "Duration";
  /**
   * The sort order of the table.
   * Allowed values: ascending, descending
   */
  sortOrder?: "ascending" | "descending";
  /**
   * Indicates that data for each media type should be shown individually.
   */
  splitByMediaType?: boolean;
  /**
   * Indicates each filter to be displayed individually.
   */
  splitFilters?: boolean;
  /**
   * The title for the dashboard widget configuration.
   */
  title?: string;
  /**
   * The type of dashboard widget configuration.
   * Allowed values: METRIC, CHART, PIE, HEAT_MAP, FREE_TEXT, AGENT_STATUS, REALTIME_ADHERENCE, WEB_CONTENT_URL, AGENT_ACTIVITY
   */
  type: "METRIC" | "CHART" | "PIE" | "HEAT_MAP" | "FREE_TEXT" | "AGENT_STATUS" | "REALTIME_ADHERENCE" | "WEB_CONTENT_URL" | "AGENT_ACTIVITY";
  /**
   * List of warnings for dashboard widget configuration
   */
  warnings?: Warning[];
  /**
   * The external web URL for the dashboard widget configuration.
   */
  webContentUrl?: string;
}

export interface WorkitemStatusFilter {
  /**
   * Workitem status ID
   */
  workitemStatusId?: string;
  /**
   * Worktype ID belonging to the selected workitem status
   */
  worktypeId?: string;
}

export interface WorktypeReference {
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

/** Options for {@link deleteAnalyticsActionsAggregatesJob}. */
export interface deleteAnalyticsActionsAggregatesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteAnalyticsActionsAggregatesJob calls the DELETE /api/v2/analytics/actions/aggregates/jobs/{jobId} endpoint. Delete/cancel an async request for action aggregates
 */
export declare function deleteAnalyticsActionsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteAnalyticsActionsAggregatesJobOptions
): Promise<void>;

/** Options for {@link deleteAnalyticsAgentcopilotsAggregatesJob}. */
export interface deleteAnalyticsAgentcopilotsAggregatesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteAnalyticsAgentcopilotsAggregatesJob calls the DELETE /api/v2/analytics/agentcopilots/aggregates/jobs/{jobId} endpoint. Delete/cancel an async request for agent copilot aggregates
 */
export declare function deleteAnalyticsAgentcopilotsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteAnalyticsAgentcopilotsAggregatesJobOptions
): Promise<void>;

/** Options for {@link deleteAnalyticsAgenticvirtualagentsAggregatesJob}. */
export interface deleteAnalyticsAgenticvirtualagentsAggregatesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteAnalyticsAgenticvirtualagentsAggregatesJob calls the DELETE /api/v2/analytics/agenticvirtualagents/aggregates/jobs/{jobId} endpoint. Delete/cancel an async request for agentic virtual agent aggregates
 */
export declare function deleteAnalyticsAgenticvirtualagentsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteAnalyticsAgenticvirtualagentsAggregatesJobOptions
): Promise<void>;

/** Options for {@link deleteAnalyticsBotsAggregatesJob}. */
export interface deleteAnalyticsBotsAggregatesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteAnalyticsBotsAggregatesJob calls the DELETE /api/v2/analytics/bots/aggregates/jobs/{jobId} endpoint. Delete/cancel an async request for bot aggregates
 */
export declare function deleteAnalyticsBotsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteAnalyticsBotsAggregatesJobOptions
): Promise<void>;

/** Options for {@link deleteAnalyticsCasemanagementAggregatesJob}. */
export interface deleteAnalyticsCasemanagementAggregatesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteAnalyticsCasemanagementAggregatesJob calls the DELETE /api/v2/analytics/casemanagement/aggregates/jobs/{jobId} endpoint. Delete/cancel an async request for case management aggregates
 */
export declare function deleteAnalyticsCasemanagementAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteAnalyticsCasemanagementAggregatesJobOptions
): Promise<void>;

/** Options for {@link deleteAnalyticsConversationsAggregatesJob}. */
export interface deleteAnalyticsConversationsAggregatesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteAnalyticsConversationsAggregatesJob calls the DELETE /api/v2/analytics/conversations/aggregates/jobs/{jobId} endpoint. Delete/cancel an async request for conversation aggregates
 */
export declare function deleteAnalyticsConversationsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteAnalyticsConversationsAggregatesJobOptions
): Promise<void>;

/** Options for {@link deleteAnalyticsConversationsDetailsJob}. */
export interface deleteAnalyticsConversationsDetailsJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteAnalyticsConversationsDetailsJob calls the DELETE /api/v2/analytics/conversations/details/jobs/{jobId} endpoint. Delete/cancel an async details job
 */
export declare function deleteAnalyticsConversationsDetailsJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteAnalyticsConversationsDetailsJobOptions
): Promise<void>;

/** Options for {@link deleteAnalyticsCopilotsAggregatesJob}. */
export interface deleteAnalyticsCopilotsAggregatesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteAnalyticsCopilotsAggregatesJob calls the DELETE /api/v2/analytics/copilots/aggregates/jobs/{jobId} endpoint. Delete/cancel an async request for copilot aggregates
 */
export declare function deleteAnalyticsCopilotsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteAnalyticsCopilotsAggregatesJobOptions
): Promise<void>;

/** Options for {@link deleteAnalyticsEvaluationsAggregatesJob}. */
export interface deleteAnalyticsEvaluationsAggregatesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteAnalyticsEvaluationsAggregatesJob calls the DELETE /api/v2/analytics/evaluations/aggregates/jobs/{jobId} endpoint. Delete/cancel an async request for evaluation aggregates
 */
export declare function deleteAnalyticsEvaluationsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteAnalyticsEvaluationsAggregatesJobOptions
): Promise<void>;

/** Options for {@link deleteAnalyticsFlowexecutionsAggregatesJob}. */
export interface deleteAnalyticsFlowexecutionsAggregatesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteAnalyticsFlowexecutionsAggregatesJob calls the DELETE /api/v2/analytics/flowexecutions/aggregates/jobs/{jobId} endpoint. Delete/cancel an async request for flow execution aggregates
 */
export declare function deleteAnalyticsFlowexecutionsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteAnalyticsFlowexecutionsAggregatesJobOptions
): Promise<void>;

/** Options for {@link deleteAnalyticsFlowsAggregatesJob}. */
export interface deleteAnalyticsFlowsAggregatesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteAnalyticsFlowsAggregatesJob calls the DELETE /api/v2/analytics/flows/aggregates/jobs/{jobId} endpoint. Delete/cancel an async request for flow aggregates
 */
export declare function deleteAnalyticsFlowsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteAnalyticsFlowsAggregatesJobOptions
): Promise<void>;

/** Options for {@link deleteAnalyticsJourneysAggregatesJob}. */
export interface deleteAnalyticsJourneysAggregatesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteAnalyticsJourneysAggregatesJob calls the DELETE /api/v2/analytics/journeys/aggregates/jobs/{jobId} endpoint. Delete/cancel an async request for journey aggregates
 */
export declare function deleteAnalyticsJourneysAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteAnalyticsJourneysAggregatesJobOptions
): Promise<void>;

/** Options for {@link deleteAnalyticsKnowledgeAggregatesJob}. */
export interface deleteAnalyticsKnowledgeAggregatesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteAnalyticsKnowledgeAggregatesJob calls the DELETE /api/v2/analytics/knowledge/aggregates/jobs/{jobId} endpoint. Delete/cancel an async request for knowledge aggregates
 */
export declare function deleteAnalyticsKnowledgeAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteAnalyticsKnowledgeAggregatesJobOptions
): Promise<void>;

/** Options for {@link deleteAnalyticsKpiattributionsAggregatesJob}. */
export interface deleteAnalyticsKpiattributionsAggregatesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteAnalyticsKpiattributionsAggregatesJob calls the DELETE /api/v2/analytics/kpiattributions/aggregates/jobs/{jobId} endpoint. Delete/cancel an async request for KPI attribution aggregates
 */
export declare function deleteAnalyticsKpiattributionsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteAnalyticsKpiattributionsAggregatesJobOptions
): Promise<void>;

/** Options for {@link deleteAnalyticsResolutionsAggregatesJob}. */
export interface deleteAnalyticsResolutionsAggregatesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteAnalyticsResolutionsAggregatesJob calls the DELETE /api/v2/analytics/resolutions/aggregates/jobs/{jobId} endpoint. Delete/cancel an async request for resolution aggregates
 */
export declare function deleteAnalyticsResolutionsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteAnalyticsResolutionsAggregatesJobOptions
): Promise<void>;

/** Options for {@link deleteAnalyticsSummariesAggregatesJob}. */
export interface deleteAnalyticsSummariesAggregatesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteAnalyticsSummariesAggregatesJob calls the DELETE /api/v2/analytics/summaries/aggregates/jobs/{jobId} endpoint. Delete/cancel an async request for summary aggregates
 */
export declare function deleteAnalyticsSummariesAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteAnalyticsSummariesAggregatesJobOptions
): Promise<void>;

/** Options for {@link deleteAnalyticsSurveysAggregatesJob}. */
export interface deleteAnalyticsSurveysAggregatesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteAnalyticsSurveysAggregatesJob calls the DELETE /api/v2/analytics/surveys/aggregates/jobs/{jobId} endpoint. Delete/cancel an async request for survey aggregates
 */
export declare function deleteAnalyticsSurveysAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteAnalyticsSurveysAggregatesJobOptions
): Promise<void>;

/** Options for {@link deleteAnalyticsTaskmanagementAggregatesJob}. */
export interface deleteAnalyticsTaskmanagementAggregatesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteAnalyticsTaskmanagementAggregatesJob calls the DELETE /api/v2/analytics/taskmanagement/aggregates/jobs/{jobId} endpoint. Delete/cancel an async request for task management aggregates
 */
export declare function deleteAnalyticsTaskmanagementAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteAnalyticsTaskmanagementAggregatesJobOptions
): Promise<void>;

/** Options for {@link deleteAnalyticsTranscriptsAggregatesJob}. */
export interface deleteAnalyticsTranscriptsAggregatesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteAnalyticsTranscriptsAggregatesJob calls the DELETE /api/v2/analytics/transcripts/aggregates/jobs/{jobId} endpoint. Delete/cancel an async request for transcript aggregates
 */
export declare function deleteAnalyticsTranscriptsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteAnalyticsTranscriptsAggregatesJobOptions
): Promise<void>;

/** Options for {@link deleteAnalyticsUsersAggregatesJob}. */
export interface deleteAnalyticsUsersAggregatesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteAnalyticsUsersAggregatesJob calls the DELETE /api/v2/analytics/users/aggregates/jobs/{jobId} endpoint. Delete/cancel an async request for user aggregates
 */
export declare function deleteAnalyticsUsersAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteAnalyticsUsersAggregatesJobOptions
): Promise<void>;

/** Options for {@link deleteAnalyticsUsersDetailsJob}. */
export interface deleteAnalyticsUsersDetailsJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteAnalyticsUsersDetailsJob calls the DELETE /api/v2/analytics/users/details/jobs/{jobId} endpoint. Delete/cancel an async request
 */
export declare function deleteAnalyticsUsersDetailsJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteAnalyticsUsersDetailsJobOptions
): Promise<void>;

/** Options for {@link getAnalyticsActionsAggregatesJob}. */
export interface getAnalyticsActionsAggregatesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsActionsAggregatesJob calls the GET /api/v2/analytics/actions/aggregates/jobs/{jobId} endpoint. Get status for async query for action aggregates
 */
export declare function getAnalyticsActionsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsActionsAggregatesJobOptions
): Promise<AsyncQueryStatus>;

/** Options for {@link getAnalyticsActionsAggregatesJobResults}. */
export interface getAnalyticsActionsAggregatesJobResultsOptions {
  /**
   * Cursor token to retrieve next page
   */
  cursor?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsActionsAggregatesJobResults calls the GET /api/v2/analytics/actions/aggregates/jobs/{jobId}/results endpoint. Fetch a page of results for an async aggregates query
 */
export declare function getAnalyticsActionsAggregatesJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsActionsAggregatesJobResultsOptions
): Promise<ActionAsyncAggregateQueryResponse>;

/** Options for {@link getAnalyticsAgentStatus}. */
export interface getAnalyticsAgentStatusOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsAgentStatus calls the GET /api/v2/analytics/agents/{userId}/status endpoint. Get an agent and their active sessions by user ID
 */
export declare function getAnalyticsAgentStatus(
  client: GenesysPKCEClient,
  userId: string,
  options?: getAnalyticsAgentStatusOptions
): Promise<AnalyticsAgentStateAgentResponse>;

/** Options for {@link getAnalyticsAgentcopilotsAggregatesJob}. */
export interface getAnalyticsAgentcopilotsAggregatesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsAgentcopilotsAggregatesJob calls the GET /api/v2/analytics/agentcopilots/aggregates/jobs/{jobId} endpoint. Get status for async query for agent copilot aggregates
 */
export declare function getAnalyticsAgentcopilotsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsAgentcopilotsAggregatesJobOptions
): Promise<AsyncQueryStatus>;

/** Options for {@link getAnalyticsAgentcopilotsAggregatesJobResults}. */
export interface getAnalyticsAgentcopilotsAggregatesJobResultsOptions {
  /**
   * Cursor token to retrieve next page
   */
  cursor?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsAgentcopilotsAggregatesJobResults calls the GET /api/v2/analytics/agentcopilots/aggregates/jobs/{jobId}/results endpoint. Fetch a page of results for an async aggregates query
 */
export declare function getAnalyticsAgentcopilotsAggregatesJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsAgentcopilotsAggregatesJobResultsOptions
): Promise<AgentCopilotAsyncAggregateQueryResponse>;

/** Options for {@link getAnalyticsAgenticvirtualagentsAggregatesJob}. */
export interface getAnalyticsAgenticvirtualagentsAggregatesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsAgenticvirtualagentsAggregatesJob calls the GET /api/v2/analytics/agenticvirtualagents/aggregates/jobs/{jobId} endpoint. Get status for async query for agentic virtual agent aggregates
 */
export declare function getAnalyticsAgenticvirtualagentsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsAgenticvirtualagentsAggregatesJobOptions
): Promise<AsyncQueryStatus>;

/** Options for {@link getAnalyticsAgenticvirtualagentsAggregatesJobResults}. */
export interface getAnalyticsAgenticvirtualagentsAggregatesJobResultsOptions {
  /**
   * Cursor token to retrieve next page
   */
  cursor?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsAgenticvirtualagentsAggregatesJobResults calls the GET /api/v2/analytics/agenticvirtualagents/aggregates/jobs/{jobId}/results endpoint. Fetch a page of results for an async agentic virtual agent aggregates query
 */
export declare function getAnalyticsAgenticvirtualagentsAggregatesJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsAgenticvirtualagentsAggregatesJobResultsOptions
): Promise<AgenticVirtualAgentAsyncAggregateQueryResponse>;

/** Options for {@link getAnalyticsBotflowDivisionsReportingturns}. */
export interface getAnalyticsBotflowDivisionsReportingturnsOptions {
  /**
   * The cursor that points to the ID of the last item in the list of entities that has been returned.
   */
  after?: string;
  /**
   * Max number of entities to return. Maximum of 250
   * Default: 50
   */
  pageSize?: string;
  /**
   * Date range filter based on the date the individual resources were completed. UTC is the default if no TZ is supplied, however alternate timezones can be used e.g: '2022-11-22T09:11:11.111+08:00/2022-11-30T07:17:44.586-07'. . Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval?: string;
  /**
   * Optional action ID to get the reporting turns associated to a particular flow action
   */
  actionId?: string;
  /**
   * Optional session ID to get the reporting turns for a particular session. Specifying a session ID alongside an action ID or a language or any ask action results is not allowed.
   */
  sessionId?: string;
  /**
   * Optional language code to get the reporting turns for a particular language
   */
  language?: string;
  /**
   * Optional case-insensitive comma separated list of ask action results to filter the reporting turns.
   * Allowed values: AgentRequestedByUser, ConfirmationRequired, DisambiguationRequired, Error, ExpressionError, NoInputCollection, NoInputConfirmation, NoInputDisambiguation, NoMatchCollection, NoMatchConfirmation, NoMatchDisambiguation, SuccessCollection, SkippedCollection, SuccessConfirmationNo, SuccessConfirmationYes, SuccessDisambiguation, SuccessDisambiguationNone, GuardrailsViolation
   */
  askActionResults?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsBotflowDivisionsReportingturns calls the GET /api/v2/analytics/botflows/{botFlowId}/divisions/reportingturns endpoint. Get Reporting Turns (division aware).
 * 
 * Returns the reporting turns for the specified flow, filtered by the clients divisions and grouped by session, in reverse chronological order from the date the session was created, with the reporting turns from the most recent session appearing at the start of the list. It is expected that the client will URL encode the request URI once only. For pagination, clients should keep sending requests using the value of 'nextUri' in the response, until it's no longer present, only then have all items have been returned. The 'nextUri' value in the response is already URL encoded (so it doesn't need to be encoded again). Note: resources returned by this endpoint are not persisted indefinitely, as they are deleted after approximately, but not before, 10 days.
 */
export declare function getAnalyticsBotflowDivisionsReportingturns(
  client: GenesysPKCEClient,
  botFlowId: string,
  options?: getAnalyticsBotflowDivisionsReportingturnsOptions
): Promise<ReportingTurnsResponse>;

/** Options for {@link getAnalyticsBotflowReportingturns}. */
export interface getAnalyticsBotflowReportingturnsOptions {
  /**
   * The cursor that points to the ID of the last item in the list of entities that has been returned.
   */
  after?: string;
  /**
   * Max number of entities to return. Maximum of 250
   * Default: 50
   */
  pageSize?: string;
  /**
   * Date range filter based on the date the individual resources were completed. UTC is the default if no TZ is supplied, however alternate timezones can be used e.g: '2022-11-22T09:11:11.111+08:00/2022-11-30T07:17:44.586-07'. . Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval?: string;
  /**
   * Optional action ID to get the reporting turns associated to a particular flow action
   */
  actionId?: string;
  /**
   * Optional session ID to get the reporting turns for a particular session. Specifying a session ID alongside an action ID or a language or any ask action results is not allowed.
   */
  sessionId?: string;
  /**
   * Optional language code to get the reporting turns for a particular language
   */
  language?: string;
  /**
   * Optional case-insensitive comma separated list of ask action results to filter the reporting turns.
   * Allowed values: AgentRequestedByUser, ConfirmationRequired, DisambiguationRequired, Error, ExpressionError, NoInputCollection, NoInputConfirmation, NoInputDisambiguation, NoMatchCollection, NoMatchConfirmation, NoMatchDisambiguation, SuccessCollection, SkippedCollection, SuccessConfirmationNo, SuccessConfirmationYes, SuccessDisambiguation, SuccessDisambiguationNone, GuardrailsViolation
   */
  askActionResults?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsBotflowReportingturns calls the GET /api/v2/analytics/botflows/{botFlowId}/reportingturns endpoint. Get Reporting Turns.
 * 
 * Deprecated: Please use GET /analytics/botflows/{botFlowId}/divisions/reportingturns instead. Returns the reporting turns grouped by session, in reverse chronological order from the date the session was created, with the reporting turns from the most recent session appearing at the start of the list. It is expected that the client will URL encode the request URI once only. For pagination, clients should keep sending requests using the value of 'nextUri' in the response, until it's no longer present, only then have all items have been returned. The 'nextUri' value in the response is already URL encoded (so it doesn't need to be encoded again). Note: resources returned by this endpoint are not persisted indefinitely, as they are deleted after approximately, but not before, 10 days.
 * @deprecated
 */
export declare function getAnalyticsBotflowReportingturns(
  client: GenesysPKCEClient,
  botFlowId: string,
  options?: getAnalyticsBotflowReportingturnsOptions
): Promise<ReportingTurnsResponse>;

/** Options for {@link getAnalyticsBotflowSessions}. */
export interface getAnalyticsBotflowSessionsOptions {
  /**
   * The cursor that points to the ID of the last item in the list of entities that has been returned.
   */
  after?: string;
  /**
   * Max number of entities to return. Maximum of 250
   * Default: 50
   */
  pageSize?: string;
  /**
   * Date range filter based on the date the individual resources were completed. UTC is the default if no TZ is supplied, however alternate timezones can be used e.g: '2022-11-22T09:11:11.111+08:00/2022-11-30T07:17:44.586-07'. . Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval?: string;
  /**
   * Optional case-insensitive comma separated list of Bot Result Categories to filter sessions by.
   * Allowed values: Unknown, UserExit, BotExit, Error, RecognitionFailure, UserDisconnect, BotDisconnect, SessionExpired, Transfer
   */
  botResultCategories?: "Unknown" | "UserExit" | "BotExit" | "Error" | "RecognitionFailure" | "UserDisconnect" | "BotDisconnect" | "SessionExpired" | "Transfer";
  /**
   * Optional case-insensitive language code to filter sessions by the language the sessions ended in.
   */
  endLanguage?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsBotflowSessions calls the GET /api/v2/analytics/botflows/{botFlowId}/sessions endpoint. Get Bot Flow Sessions.
 * 
 * Returns the bot flow sessions in reverse chronological order from the date they were created. It is expected that the client will URL encode the request URI once only. For pagination, clients should keep sending requests using the value of 'nextUri' in the response, until it's no longer present, only then have all items have been returned. The 'nextUri' value in the response is already URL encoded (so it doesn't need to be encoded again). Note: resources returned by this endpoint are not persisted indefinitely, as they are deleted after approximately, but not before, 10 days.
 */
export declare function getAnalyticsBotflowSessions(
  client: GenesysPKCEClient,
  botFlowId: string,
  options?: getAnalyticsBotflowSessionsOptions
): Promise<SessionsResponse>;

/** Options for {@link getAnalyticsBotsAggregatesJob}. */
export interface getAnalyticsBotsAggregatesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsBotsAggregatesJob calls the GET /api/v2/analytics/bots/aggregates/jobs/{jobId} endpoint. Get status for async query for bot aggregates
 */
export declare function getAnalyticsBotsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsBotsAggregatesJobOptions
): Promise<AsyncQueryStatus>;

/** Options for {@link getAnalyticsBotsAggregatesJobResults}. */
export interface getAnalyticsBotsAggregatesJobResultsOptions {
  /**
   * Cursor token to retrieve next page
   */
  cursor?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsBotsAggregatesJobResults calls the GET /api/v2/analytics/bots/aggregates/jobs/{jobId}/results endpoint. Fetch a page of results for an async aggregates query
 */
export declare function getAnalyticsBotsAggregatesJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsBotsAggregatesJobResultsOptions
): Promise<BotAsyncAggregateQueryResponse>;

/** Options for {@link getAnalyticsCasemanagementAggregatesJob}. */
export interface getAnalyticsCasemanagementAggregatesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsCasemanagementAggregatesJob calls the GET /api/v2/analytics/casemanagement/aggregates/jobs/{jobId} endpoint. Get status for async query for case management aggregates
 */
export declare function getAnalyticsCasemanagementAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsCasemanagementAggregatesJobOptions
): Promise<AsyncQueryStatus>;

/** Options for {@link getAnalyticsCasemanagementAggregatesJobResults}. */
export interface getAnalyticsCasemanagementAggregatesJobResultsOptions {
  /**
   * Cursor token to retrieve next page
   */
  cursor?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsCasemanagementAggregatesJobResults calls the GET /api/v2/analytics/casemanagement/aggregates/jobs/{jobId}/results endpoint. Fetch a page of results for an async case management query
 */
export declare function getAnalyticsCasemanagementAggregatesJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsCasemanagementAggregatesJobResultsOptions
): Promise<CaseManagementAsyncAggregateQueryResponse>;

/** Options for {@link getAnalyticsConversationDetails}. */
export interface getAnalyticsConversationDetailsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsConversationDetails calls the GET /api/v2/analytics/conversations/{conversationId}/details endpoint. Get a conversation by id
 */
export declare function getAnalyticsConversationDetails(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getAnalyticsConversationDetailsOptions
): Promise<AnalyticsConversationWithoutAttributes>;

/** Options for {@link getAnalyticsConversationsAggregatesJob}. */
export interface getAnalyticsConversationsAggregatesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsConversationsAggregatesJob calls the GET /api/v2/analytics/conversations/aggregates/jobs/{jobId} endpoint. Get status for async query for conversation aggregates
 */
export declare function getAnalyticsConversationsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsConversationsAggregatesJobOptions
): Promise<AsyncQueryStatus>;

/** Options for {@link getAnalyticsConversationsAggregatesJobResults}. */
export interface getAnalyticsConversationsAggregatesJobResultsOptions {
  /**
   * Cursor token to retrieve next page
   */
  cursor?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsConversationsAggregatesJobResults calls the GET /api/v2/analytics/conversations/aggregates/jobs/{jobId}/results endpoint. Fetch a page of results for an async aggregates query
 */
export declare function getAnalyticsConversationsAggregatesJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsConversationsAggregatesJobResultsOptions
): Promise<ConversationAsyncAggregateQueryResponse>;

/** Options for {@link getAnalyticsConversationsDetails}. */
export interface getAnalyticsConversationsDetailsOptions {
  /**
   * Comma-separated conversation ids
   */
  id?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsConversationsDetails calls the GET /api/v2/analytics/conversations/details endpoint. Gets multiple conversations by id
 */
export declare function getAnalyticsConversationsDetails(
  client: GenesysPKCEClient,
  options?: getAnalyticsConversationsDetailsOptions
): Promise<AnalyticsConversationWithoutAttributesMultiGetResponse>;

/** Options for {@link getAnalyticsConversationsDetailsJob}. */
export interface getAnalyticsConversationsDetailsJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsConversationsDetailsJob calls the GET /api/v2/analytics/conversations/details/jobs/{jobId} endpoint. Get status for async query for conversation details
 */
export declare function getAnalyticsConversationsDetailsJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsConversationsDetailsJobOptions
): Promise<AsyncQueryStatus>;

/** Options for {@link getAnalyticsConversationsDetailsJobResults}. */
export interface getAnalyticsConversationsDetailsJobResultsOptions {
  /**
   * Indicates where to resume query results (not required for first page)
   */
  cursor?: string;
  /**
   * The desired maximum number of results
   */
  pageSize?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsConversationsDetailsJobResults calls the GET /api/v2/analytics/conversations/details/jobs/{jobId}/results endpoint. Fetch a page of results for an async details job
 */
export declare function getAnalyticsConversationsDetailsJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsConversationsDetailsJobResultsOptions
): Promise<AnalyticsConversationAsyncQueryResponse>;

/** Options for {@link getAnalyticsConversationsDetailsJobsAvailability}. */
export interface getAnalyticsConversationsDetailsJobsAvailabilityOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsConversationsDetailsJobsAvailability calls the GET /api/v2/analytics/conversations/details/jobs/availability endpoint. Lookup the datalake availability date and time
 */
export declare function getAnalyticsConversationsDetailsJobsAvailability(
  client: GenesysPKCEClient,
  options?: getAnalyticsConversationsDetailsJobsAvailabilityOptions
): Promise<DataAvailabilityResponse>;

/** Options for {@link getAnalyticsCopilotsAggregatesJob}. */
export interface getAnalyticsCopilotsAggregatesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsCopilotsAggregatesJob calls the GET /api/v2/analytics/copilots/aggregates/jobs/{jobId} endpoint. Get status for async query for copilot aggregates
 */
export declare function getAnalyticsCopilotsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsCopilotsAggregatesJobOptions
): Promise<AsyncQueryStatus>;

/** Options for {@link getAnalyticsCopilotsAggregatesJobResults}. */
export interface getAnalyticsCopilotsAggregatesJobResultsOptions {
  /**
   * Cursor token to retrieve next page
   */
  cursor?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsCopilotsAggregatesJobResults calls the GET /api/v2/analytics/copilots/aggregates/jobs/{jobId}/results endpoint. Fetch a page of results for an async aggregates query
 */
export declare function getAnalyticsCopilotsAggregatesJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsCopilotsAggregatesJobResultsOptions
): Promise<CopilotAsyncAggregateQueryResponse>;

/** Options for {@link getAnalyticsDataextractionDownload}. */
export interface getAnalyticsDataextractionDownloadOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsDataextractionDownload calls the GET /api/v2/analytics/dataextraction/downloads/{downloadId} endpoint. Get analytics data warehouse file download
 */
export declare function getAnalyticsDataextractionDownload(
  client: GenesysPKCEClient,
  downloadId: string,
  options?: getAnalyticsDataextractionDownloadOptions
): Promise<void>;

/** Options for {@link getAnalyticsDataextractionDownloadsMetadata}. */
export interface getAnalyticsDataextractionDownloadsMetadataOptions {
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
  /**
   * Data schema like conversations
   */
  dataSchema?: string;
  /**
   * Start DateTime filter. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateStart?: string;
  /**
   * End DateTime filter. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateEnd?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsDataextractionDownloadsMetadata calls the GET /api/v2/analytics/dataextraction/downloads/metadata endpoint. Get metadata on files available for extraction
 */
export declare function getAnalyticsDataextractionDownloadsMetadata(
  client: GenesysPKCEClient,
  options?: getAnalyticsDataextractionDownloadsMetadataOptions
): Promise<DataExtractionFileSchemaListing>;

/** Options for {@link getAnalyticsDataretentionSettings}. */
export interface getAnalyticsDataretentionSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsDataretentionSettings calls the GET /api/v2/analytics/dataretention/settings endpoint. Get analytics data retention setting
 */
export declare function getAnalyticsDataretentionSettings(
  client: GenesysPKCEClient,
  options?: getAnalyticsDataretentionSettingsOptions
): Promise<AnalyticsDataRetentionResponse>;

/** Options for {@link getAnalyticsEvaluationsAggregatesJob}. */
export interface getAnalyticsEvaluationsAggregatesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsEvaluationsAggregatesJob calls the GET /api/v2/analytics/evaluations/aggregates/jobs/{jobId} endpoint. Get status for async query for evaluation aggregates
 */
export declare function getAnalyticsEvaluationsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsEvaluationsAggregatesJobOptions
): Promise<AsyncQueryStatus>;

/** Options for {@link getAnalyticsEvaluationsAggregatesJobResults}. */
export interface getAnalyticsEvaluationsAggregatesJobResultsOptions {
  /**
   * Cursor token to retrieve next page
   */
  cursor?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsEvaluationsAggregatesJobResults calls the GET /api/v2/analytics/evaluations/aggregates/jobs/{jobId}/results endpoint. Fetch a page of results for an async aggregates query
 */
export declare function getAnalyticsEvaluationsAggregatesJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsEvaluationsAggregatesJobResultsOptions
): Promise<EvaluationAsyncAggregateQueryResponse>;

/** Options for {@link getAnalyticsFlowexecutionsAggregatesJob}. */
export interface getAnalyticsFlowexecutionsAggregatesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsFlowexecutionsAggregatesJob calls the GET /api/v2/analytics/flowexecutions/aggregates/jobs/{jobId} endpoint. Get status for async query for flow execution aggregates
 */
export declare function getAnalyticsFlowexecutionsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsFlowexecutionsAggregatesJobOptions
): Promise<AsyncQueryStatus>;

/** Options for {@link getAnalyticsFlowexecutionsAggregatesJobResults}. */
export interface getAnalyticsFlowexecutionsAggregatesJobResultsOptions {
  /**
   * Cursor token to retrieve next page
   */
  cursor?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsFlowexecutionsAggregatesJobResults calls the GET /api/v2/analytics/flowexecutions/aggregates/jobs/{jobId}/results endpoint. Fetch a page of results for an async aggregates query
 */
export declare function getAnalyticsFlowexecutionsAggregatesJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsFlowexecutionsAggregatesJobResultsOptions
): Promise<FlowExecutionAsyncAggregateQueryResponse>;

/** Options for {@link getAnalyticsFlowsAggregatesJob}. */
export interface getAnalyticsFlowsAggregatesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsFlowsAggregatesJob calls the GET /api/v2/analytics/flows/aggregates/jobs/{jobId} endpoint. Get status for async query for Flow aggregates
 */
export declare function getAnalyticsFlowsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsFlowsAggregatesJobOptions
): Promise<AsyncQueryStatus>;

/** Options for {@link getAnalyticsFlowsAggregatesJobResults}. */
export interface getAnalyticsFlowsAggregatesJobResultsOptions {
  /**
   * Cursor token to retrieve next page
   */
  cursor?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsFlowsAggregatesJobResults calls the GET /api/v2/analytics/flows/aggregates/jobs/{jobId}/results endpoint. Fetch a page of results for an async aggregates query
 */
export declare function getAnalyticsFlowsAggregatesJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsFlowsAggregatesJobResultsOptions
): Promise<FlowAsyncAggregateQueryResponse>;

/** Options for {@link getAnalyticsJourneysAggregatesJob}. */
export interface getAnalyticsJourneysAggregatesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsJourneysAggregatesJob calls the GET /api/v2/analytics/journeys/aggregates/jobs/{jobId} endpoint. Get status for async query for journey aggregates
 */
export declare function getAnalyticsJourneysAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsJourneysAggregatesJobOptions
): Promise<AsyncQueryStatus>;

/** Options for {@link getAnalyticsJourneysAggregatesJobResults}. */
export interface getAnalyticsJourneysAggregatesJobResultsOptions {
  /**
   * Cursor token to retrieve next page
   */
  cursor?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsJourneysAggregatesJobResults calls the GET /api/v2/analytics/journeys/aggregates/jobs/{jobId}/results endpoint. Fetch a page of results for an async aggregates query
 */
export declare function getAnalyticsJourneysAggregatesJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsJourneysAggregatesJobResultsOptions
): Promise<JourneyAsyncAggregateQueryResponse>;

/** Options for {@link getAnalyticsKnowledgeAggregatesJob}. */
export interface getAnalyticsKnowledgeAggregatesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsKnowledgeAggregatesJob calls the GET /api/v2/analytics/knowledge/aggregates/jobs/{jobId} endpoint. Get status for async query for knowledge aggregates
 */
export declare function getAnalyticsKnowledgeAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsKnowledgeAggregatesJobOptions
): Promise<AsyncQueryStatus>;

/** Options for {@link getAnalyticsKnowledgeAggregatesJobResults}. */
export interface getAnalyticsKnowledgeAggregatesJobResultsOptions {
  /**
   * Cursor token to retrieve next page
   */
  cursor?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsKnowledgeAggregatesJobResults calls the GET /api/v2/analytics/knowledge/aggregates/jobs/{jobId}/results endpoint. Fetch a page of results for an async aggregates query
 */
export declare function getAnalyticsKnowledgeAggregatesJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsKnowledgeAggregatesJobResultsOptions
): Promise<KnowledgeAsyncAggregateQueryResponse>;

/** Options for {@link getAnalyticsKpiattributionsAggregatesJob}. */
export interface getAnalyticsKpiattributionsAggregatesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsKpiattributionsAggregatesJob calls the GET /api/v2/analytics/kpiattributions/aggregates/jobs/{jobId} endpoint. Get status for async query for KPI attribution aggregates
 */
export declare function getAnalyticsKpiattributionsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsKpiattributionsAggregatesJobOptions
): Promise<AsyncQueryStatus>;

/** Options for {@link getAnalyticsKpiattributionsAggregatesJobResults}. */
export interface getAnalyticsKpiattributionsAggregatesJobResultsOptions {
  /**
   * Cursor token to retrieve next page
   */
  cursor?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsKpiattributionsAggregatesJobResults calls the GET /api/v2/analytics/kpiattributions/aggregates/jobs/{jobId}/results endpoint. Fetch a page of results for an async KPI attribution aggregates query
 */
export declare function getAnalyticsKpiattributionsAggregatesJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsKpiattributionsAggregatesJobResultsOptions
): Promise<KpiAttributionAsyncAggregateQueryResponse>;

/** Options for {@link getAnalyticsReportingDashboardsUser}. */
export interface getAnalyticsReportingDashboardsUserOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsReportingDashboardsUser calls the GET /api/v2/analytics/reporting/dashboards/users/{userId} endpoint. Get dashboards summary for a user
 */
export declare function getAnalyticsReportingDashboardsUser(
  client: GenesysPKCEClient,
  userId: string,
  options?: getAnalyticsReportingDashboardsUserOptions
): Promise<DashboardUser>;

/** Options for {@link getAnalyticsReportingDashboardsUsers}. */
export interface getAnalyticsReportingDashboardsUsersOptions {
  /**
   * Default: asc
   */
  sortBy?: string;
  /**
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Default: 25
   */
  pageSize?: number;
  /**
   * A list of user IDs to fetch by bulk
   */
  id?: string[];
  /**
   * Only list users of this state
   * Allowed values: active, inactive
   */
  state?: "active" | "inactive";
  /**
   * Only list users with deleted dashboards
   */
  deletedOnly?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsReportingDashboardsUsers calls the GET /api/v2/analytics/reporting/dashboards/users endpoint. Get dashboards summary for users in a org
 */
export declare function getAnalyticsReportingDashboardsUsers(
  client: GenesysPKCEClient,
  options?: getAnalyticsReportingDashboardsUsersOptions
): Promise<DashboardUserListing>;

/**
 * getAnalyticsReportingDashboardsUsersAllPages calls the GET /api/v2/analytics/reporting/dashboards/users endpoint for every page and returns all entities. Get dashboards summary for users in a org
 */
export declare function getAnalyticsReportingDashboardsUsersAllPages(
  client: GenesysPKCEClient,
  options?: getAnalyticsReportingDashboardsUsersOptions
): Promise<DashboardUser[]>;

/** Options for {@link getAnalyticsReportingExports}. */
export interface getAnalyticsReportingExportsOptions {
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Page size
   * Default: 25
   */
  pageSize?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsReportingExports calls the GET /api/v2/analytics/reporting/exports endpoint. Get all view export requests for a user
 */
export declare function getAnalyticsReportingExports(
  client: GenesysPKCEClient,
  options?: getAnalyticsReportingExportsOptions
): Promise<ReportingExportJobListing>;

/**
 * getAnalyticsReportingExportsAllPages calls the GET /api/v2/analytics/reporting/exports endpoint for every page and returns all entities. Get all view export requests for a user
 */
export declare function getAnalyticsReportingExportsAllPages(
  client: GenesysPKCEClient,
  options?: getAnalyticsReportingExportsOptions
): Promise<ReportingExportJobResponse[]>;

/** Options for {@link getAnalyticsReportingExportsMetadata}. */
export interface getAnalyticsReportingExportsMetadataOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsReportingExportsMetadata calls the GET /api/v2/analytics/reporting/exports/metadata endpoint. Get all export metadata
 */
export declare function getAnalyticsReportingExportsMetadata(
  client: GenesysPKCEClient,
  options?: getAnalyticsReportingExportsMetadataOptions
): Promise<ReportingExportMetadataJobListing>;

/** Options for {@link getAnalyticsReportingSettings}. */
export interface getAnalyticsReportingSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsReportingSettings calls the GET /api/v2/analytics/reporting/settings endpoint. Get AnalyticsReportingSettings for an organization
 */
export declare function getAnalyticsReportingSettings(
  client: GenesysPKCEClient,
  options?: getAnalyticsReportingSettingsOptions
): Promise<AnalyticsReportingSettings>;

/** Options for {@link getAnalyticsReportingSettingsDashboardsQuery}. */
export interface getAnalyticsReportingSettingsDashboardsQueryOptions {
  /**
   * name of the dashboard
   */
  name?: string;
  /**
   * List dashboard of given state
   * Allowed values: Active, Deleted
   * Default: Active
   */
  dashboardState?: "Active" | "Deleted";
  /**
   * Default: desc
   */
  sortBy?: string;
  /**
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Default: 9
   */
  pageSize?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsReportingSettingsDashboardsQuery calls the GET /api/v2/analytics/reporting/settings/dashboards/query endpoint. Get list of dashboard configurations
 */
export declare function getAnalyticsReportingSettingsDashboardsQuery(
  client: GenesysPKCEClient,
  dashboardType: "All" | "Public" | "Private" | "Shared" | "Favorites",
  dashboardAccessFilter: "OwnedByMe" | "OwnedByAnyone" | "NotOwnedByMe",
  options?: getAnalyticsReportingSettingsDashboardsQueryOptions
): Promise<DashboardConfigurationListing>;

/**
 * getAnalyticsReportingSettingsDashboardsQueryAllPages calls the GET /api/v2/analytics/reporting/settings/dashboards/query endpoint for every page and returns all entities. Get list of dashboard configurations
 */
export declare function getAnalyticsReportingSettingsDashboardsQueryAllPages(
  client: GenesysPKCEClient,
  dashboardType: "All" | "Public" | "Private" | "Shared" | "Favorites",
  dashboardAccessFilter: "OwnedByMe" | "OwnedByAnyone" | "NotOwnedByMe",
  options?: getAnalyticsReportingSettingsDashboardsQueryOptions
): Promise<DashboardConfiguration[]>;

/** Options for {@link getAnalyticsReportingSettingsUserDashboards}. */
export interface getAnalyticsReportingSettingsUserDashboardsOptions {
  /**
   * Default: asc
   */
  sortBy?: string;
  /**
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Default: 50
   */
  pageSize?: number;
  /**
   * If true, retrieve only public dashboards
   */
  publicOnly?: boolean;
  /**
   * If true, retrieve only favorite dashboards
   */
  favoriteOnly?: boolean;
  /**
   * If true, retrieve only deleted dashboards that are still recoverable
   */
  deletedOnly?: boolean;
  /**
   * retrieve dashboards that match with given name
   */
  name?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsReportingSettingsUserDashboards calls the GET /api/v2/analytics/reporting/settings/users/{userId}/dashboards endpoint. Get list of dashboards for an user
 */
export declare function getAnalyticsReportingSettingsUserDashboards(
  client: GenesysPKCEClient,
  userId: string,
  options?: getAnalyticsReportingSettingsUserDashboardsOptions
): Promise<DashboardConfigurationListing>;

/**
 * getAnalyticsReportingSettingsUserDashboardsAllPages calls the GET /api/v2/analytics/reporting/settings/users/{userId}/dashboards endpoint for every page and returns all entities. Get list of dashboards for an user
 */
export declare function getAnalyticsReportingSettingsUserDashboardsAllPages(
  client: GenesysPKCEClient,
  userId: string,
  options?: getAnalyticsReportingSettingsUserDashboardsOptions
): Promise<DashboardConfiguration[]>;

/** Options for {@link getAnalyticsResolutionsAggregatesJob}. */
export interface getAnalyticsResolutionsAggregatesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsResolutionsAggregatesJob calls the GET /api/v2/analytics/resolutions/aggregates/jobs/{jobId} endpoint. Get status for async query for resolution aggregates
 */
export declare function getAnalyticsResolutionsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsResolutionsAggregatesJobOptions
): Promise<AsyncQueryStatus>;

/** Options for {@link getAnalyticsResolutionsAggregatesJobResults}. */
export interface getAnalyticsResolutionsAggregatesJobResultsOptions {
  /**
   * Cursor token to retrieve next page
   */
  cursor?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsResolutionsAggregatesJobResults calls the GET /api/v2/analytics/resolutions/aggregates/jobs/{jobId}/results endpoint. Fetch a page of results for an async aggregates query
 */
export declare function getAnalyticsResolutionsAggregatesJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsResolutionsAggregatesJobResultsOptions
): Promise<ResolutionAsyncAggregateQueryResponse>;

/** Options for {@link getAnalyticsSummariesAggregatesJob}. */
export interface getAnalyticsSummariesAggregatesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsSummariesAggregatesJob calls the GET /api/v2/analytics/summaries/aggregates/jobs/{jobId} endpoint. Get status for async query for summary aggregates
 */
export declare function getAnalyticsSummariesAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsSummariesAggregatesJobOptions
): Promise<AsyncQueryStatus>;

/** Options for {@link getAnalyticsSummariesAggregatesJobResults}. */
export interface getAnalyticsSummariesAggregatesJobResultsOptions {
  /**
   * Cursor token to retrieve next page
   */
  cursor?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsSummariesAggregatesJobResults calls the GET /api/v2/analytics/summaries/aggregates/jobs/{jobId}/results endpoint. Fetch a page of results for an async aggregates query
 */
export declare function getAnalyticsSummariesAggregatesJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsSummariesAggregatesJobResultsOptions
): Promise<SummaryAsyncAggregateQueryResponse>;

/** Options for {@link getAnalyticsSurveysAggregatesJob}. */
export interface getAnalyticsSurveysAggregatesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsSurveysAggregatesJob calls the GET /api/v2/analytics/surveys/aggregates/jobs/{jobId} endpoint. Get status for async query for survey aggregates
 */
export declare function getAnalyticsSurveysAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsSurveysAggregatesJobOptions
): Promise<AsyncQueryStatus>;

/** Options for {@link getAnalyticsSurveysAggregatesJobResults}. */
export interface getAnalyticsSurveysAggregatesJobResultsOptions {
  /**
   * Cursor token to retrieve next page
   */
  cursor?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsSurveysAggregatesJobResults calls the GET /api/v2/analytics/surveys/aggregates/jobs/{jobId}/results endpoint. Fetch a page of results for an async aggregates query
 */
export declare function getAnalyticsSurveysAggregatesJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsSurveysAggregatesJobResultsOptions
): Promise<SurveyAsyncAggregateQueryResponse>;

/** Options for {@link getAnalyticsTaskmanagementAggregatesJob}. */
export interface getAnalyticsTaskmanagementAggregatesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsTaskmanagementAggregatesJob calls the GET /api/v2/analytics/taskmanagement/aggregates/jobs/{jobId} endpoint. Get status for async query for task management aggregates
 */
export declare function getAnalyticsTaskmanagementAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsTaskmanagementAggregatesJobOptions
): Promise<AsyncQueryStatus>;

/** Options for {@link getAnalyticsTaskmanagementAggregatesJobResults}. */
export interface getAnalyticsTaskmanagementAggregatesJobResultsOptions {
  /**
   * Cursor token to retrieve next page
   */
  cursor?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsTaskmanagementAggregatesJobResults calls the GET /api/v2/analytics/taskmanagement/aggregates/jobs/{jobId}/results endpoint. Fetch a page of results for an async task management query
 */
export declare function getAnalyticsTaskmanagementAggregatesJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsTaskmanagementAggregatesJobResultsOptions
): Promise<TaskManagementAsyncAggregateQueryResponse>;

/** Options for {@link getAnalyticsTranscriptsAggregatesJob}. */
export interface getAnalyticsTranscriptsAggregatesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsTranscriptsAggregatesJob calls the GET /api/v2/analytics/transcripts/aggregates/jobs/{jobId} endpoint. Get status for async query for transcript aggregates
 */
export declare function getAnalyticsTranscriptsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsTranscriptsAggregatesJobOptions
): Promise<AsyncQueryStatus>;

/** Options for {@link getAnalyticsTranscriptsAggregatesJobResults}. */
export interface getAnalyticsTranscriptsAggregatesJobResultsOptions {
  /**
   * Cursor token to retrieve next page
   */
  cursor?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsTranscriptsAggregatesJobResults calls the GET /api/v2/analytics/transcripts/aggregates/jobs/{jobId}/results endpoint. Fetch a page of results for an async aggregates query
 */
export declare function getAnalyticsTranscriptsAggregatesJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsTranscriptsAggregatesJobResultsOptions
): Promise<TranscriptAsyncAggregateQueryResponse>;

/** Options for {@link getAnalyticsUsersAggregatesJob}. */
export interface getAnalyticsUsersAggregatesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsUsersAggregatesJob calls the GET /api/v2/analytics/users/aggregates/jobs/{jobId} endpoint. Get status for async query for user aggregates
 */
export declare function getAnalyticsUsersAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsUsersAggregatesJobOptions
): Promise<AsyncQueryStatus>;

/** Options for {@link getAnalyticsUsersAggregatesJobResults}. */
export interface getAnalyticsUsersAggregatesJobResultsOptions {
  /**
   * Cursor token to retrieve next page
   */
  cursor?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsUsersAggregatesJobResults calls the GET /api/v2/analytics/users/aggregates/jobs/{jobId}/results endpoint. Fetch a page of results for an async aggregates query
 */
export declare function getAnalyticsUsersAggregatesJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsUsersAggregatesJobResultsOptions
): Promise<UserAsyncAggregateQueryResponse>;

/** Options for {@link getAnalyticsUsersDetailsJob}. */
export interface getAnalyticsUsersDetailsJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsUsersDetailsJob calls the GET /api/v2/analytics/users/details/jobs/{jobId} endpoint. Get status for async query for user details
 */
export declare function getAnalyticsUsersDetailsJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsUsersDetailsJobOptions
): Promise<AsyncQueryStatus>;

/** Options for {@link getAnalyticsUsersDetailsJobResults}. */
export interface getAnalyticsUsersDetailsJobResultsOptions {
  /**
   * Indicates where to resume query results (not required for first page)
   */
  cursor?: string;
  /**
   * The desired maximum number of results
   */
  pageSize?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsUsersDetailsJobResults calls the GET /api/v2/analytics/users/details/jobs/{jobId}/results endpoint. Fetch a page of results for an async query
 */
export declare function getAnalyticsUsersDetailsJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsUsersDetailsJobResultsOptions
): Promise<AnalyticsUserDetailsAsyncQueryResponse>;

/** Options for {@link getAnalyticsUsersDetailsJobsAvailability}. */
export interface getAnalyticsUsersDetailsJobsAvailabilityOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAnalyticsUsersDetailsJobsAvailability calls the GET /api/v2/analytics/users/details/jobs/availability endpoint. Lookup the datalake availability date and time
 */
export declare function getAnalyticsUsersDetailsJobsAvailability(
  client: GenesysPKCEClient,
  options?: getAnalyticsUsersDetailsJobsAvailabilityOptions
): Promise<DataAvailabilityResponse>;

/** Options for {@link patchAnalyticsReportingSettings}. */
export interface patchAnalyticsReportingSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchAnalyticsReportingSettings calls the PATCH /api/v2/analytics/reporting/settings endpoint. Patch AnalyticsReportingSettings values for an organization
 */
export declare function patchAnalyticsReportingSettings(
  client: GenesysPKCEClient,
  body: AnalyticsReportingSettings,
  options?: patchAnalyticsReportingSettingsOptions
): Promise<AnalyticsReportingSettings>;

/** Options for {@link postAnalyticsActionsAggregatesJobs}. */
export interface postAnalyticsActionsAggregatesJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsActionsAggregatesJobs calls the POST /api/v2/analytics/actions/aggregates/jobs endpoint. Query for action aggregates asynchronously
 */
export declare function postAnalyticsActionsAggregatesJobs(
  client: GenesysPKCEClient,
  body: ActionAsyncAggregationQuery,
  options?: postAnalyticsActionsAggregatesJobsOptions
): Promise<AsyncQueryResponse>;

/** Options for {@link postAnalyticsActionsAggregatesQuery}. */
export interface postAnalyticsActionsAggregatesQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsActionsAggregatesQuery calls the POST /api/v2/analytics/actions/aggregates/query endpoint. Query for action aggregates
 */
export declare function postAnalyticsActionsAggregatesQuery(
  client: GenesysPKCEClient,
  body: ActionAggregationQuery,
  options?: postAnalyticsActionsAggregatesQueryOptions
): Promise<ActionAggregateQueryResponse>;

/** Options for {@link postAnalyticsAgentcopilotsAggregatesJobs}. */
export interface postAnalyticsAgentcopilotsAggregatesJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsAgentcopilotsAggregatesJobs calls the POST /api/v2/analytics/agentcopilots/aggregates/jobs endpoint. Query for agent copilot aggregates asynchronously
 */
export declare function postAnalyticsAgentcopilotsAggregatesJobs(
  client: GenesysPKCEClient,
  body: AgentCopilotAsyncAggregationQuery,
  options?: postAnalyticsAgentcopilotsAggregatesJobsOptions
): Promise<AsyncQueryResponse>;

/** Options for {@link postAnalyticsAgentcopilotsAggregatesQuery}. */
export interface postAnalyticsAgentcopilotsAggregatesQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsAgentcopilotsAggregatesQuery calls the POST /api/v2/analytics/agentcopilots/aggregates/query endpoint. Query for agent copilot aggregates
 */
export declare function postAnalyticsAgentcopilotsAggregatesQuery(
  client: GenesysPKCEClient,
  body: AgentCopilotAggregationQuery,
  options?: postAnalyticsAgentcopilotsAggregatesQueryOptions
): Promise<AgentCopilotAggregateQueryResponse>;

/** Options for {@link postAnalyticsAgenticvirtualagentsAggregatesJobs}. */
export interface postAnalyticsAgenticvirtualagentsAggregatesJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsAgenticvirtualagentsAggregatesJobs calls the POST /api/v2/analytics/agenticvirtualagents/aggregates/jobs endpoint. Query for agentic virtual agent aggregates asynchronously
 */
export declare function postAnalyticsAgenticvirtualagentsAggregatesJobs(
  client: GenesysPKCEClient,
  body: AgenticVirtualAgentAsyncAggregationQuery,
  options?: postAnalyticsAgenticvirtualagentsAggregatesJobsOptions
): Promise<AsyncQueryResponse>;

/** Options for {@link postAnalyticsAgenticvirtualagentsAggregatesQuery}. */
export interface postAnalyticsAgenticvirtualagentsAggregatesQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsAgenticvirtualagentsAggregatesQuery calls the POST /api/v2/analytics/agenticvirtualagents/aggregates/query endpoint. Query for agentic virtual agent aggregates
 */
export declare function postAnalyticsAgenticvirtualagentsAggregatesQuery(
  client: GenesysPKCEClient,
  body: AgenticVirtualAgentAggregationQuery,
  options?: postAnalyticsAgenticvirtualagentsAggregatesQueryOptions
): Promise<AgenticVirtualAgentAggregateQueryResponse>;

/** Options for {@link postAnalyticsAgentsStatusCounts}. */
export interface postAnalyticsAgentsStatusCountsOptions {
  /**
   * Include to choose which groupings to count by and return. If not included it will return only counts grouped by segmentType
   * Allowed values: segmentType, presence, routingStatus, isOutOfOffice, adherenceState, scheduledActivityCategory, actualActivityCategory, workitemStatusCategory, workitemAssignmentState
   */
  groupBy?: ("segmentType" | "presence" | "routingStatus" | "isOutOfOffice" | "adherenceState" | "scheduledActivityCategory" | "actualActivityCategory" | "workitemStatusCategory" | "workitemAssignmentState")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsAgentsStatusCounts calls the POST /api/v2/analytics/agents/status/counts endpoint. Count agents by different groupings
 */
export declare function postAnalyticsAgentsStatusCounts(
  client: GenesysPKCEClient,
  body: AgentStateCountsRequest,
  options?: postAnalyticsAgentsStatusCountsOptions
): Promise<AnalyticsAgentStateCountsResponse>;

/** Options for {@link postAnalyticsAgentsStatusQuery}. */
export interface postAnalyticsAgentsStatusQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsAgentsStatusQuery calls the POST /api/v2/analytics/agents/status/query endpoint. Retrieve the top 50 agents matching the query filters
 */
export declare function postAnalyticsAgentsStatusQuery(
  client: GenesysPKCEClient,
  body: AgentStateQueryRequest,
  options?: postAnalyticsAgentsStatusQueryOptions
): Promise<AnalyticsAgentStateQueryResponse>;

/** Options for {@link postAnalyticsBotsAggregatesJobs}. */
export interface postAnalyticsBotsAggregatesJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsBotsAggregatesJobs calls the POST /api/v2/analytics/bots/aggregates/jobs endpoint. Query for bot aggregates asynchronously
 */
export declare function postAnalyticsBotsAggregatesJobs(
  client: GenesysPKCEClient,
  body: BotAsyncAggregationQuery,
  options?: postAnalyticsBotsAggregatesJobsOptions
): Promise<AsyncQueryResponse>;

/** Options for {@link postAnalyticsBotsAggregatesQuery}. */
export interface postAnalyticsBotsAggregatesQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsBotsAggregatesQuery calls the POST /api/v2/analytics/bots/aggregates/query endpoint. Query for bot aggregates
 */
export declare function postAnalyticsBotsAggregatesQuery(
  client: GenesysPKCEClient,
  body: BotAggregationQuery,
  options?: postAnalyticsBotsAggregatesQueryOptions
): Promise<BotAggregateQueryResponse>;

/** Options for {@link postAnalyticsCasemanagementAggregatesJobs}. */
export interface postAnalyticsCasemanagementAggregatesJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsCasemanagementAggregatesJobs calls the POST /api/v2/analytics/casemanagement/aggregates/jobs endpoint. Query for case management aggregates asynchronously
 */
export declare function postAnalyticsCasemanagementAggregatesJobs(
  client: GenesysPKCEClient,
  body: CaseManagementAsyncAggregationQuery,
  options?: postAnalyticsCasemanagementAggregatesJobsOptions
): Promise<AsyncQueryResponse>;

/** Options for {@link postAnalyticsCasemanagementAggregatesQuery}. */
export interface postAnalyticsCasemanagementAggregatesQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsCasemanagementAggregatesQuery calls the POST /api/v2/analytics/casemanagement/aggregates/query endpoint. Query for case management aggregates
 */
export declare function postAnalyticsCasemanagementAggregatesQuery(
  client: GenesysPKCEClient,
  body: CaseManagementAggregationQuery,
  options?: postAnalyticsCasemanagementAggregatesQueryOptions
): Promise<CaseManagementAggregateQueryResponse>;

/** Options for {@link postAnalyticsConversationDetailsProperties}. */
export interface postAnalyticsConversationDetailsPropertiesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsConversationDetailsProperties calls the POST /api/v2/analytics/conversations/{conversationId}/details/properties endpoint. Index conversation properties
 */
export declare function postAnalyticsConversationDetailsProperties(
  client: GenesysPKCEClient,
  conversationId: string,
  body: PropertyIndexRequest,
  options?: postAnalyticsConversationDetailsPropertiesOptions
): Promise<PropertyIndexRequest>;

/** Options for {@link postAnalyticsConversationsActivityQuery}. */
export interface postAnalyticsConversationsActivityQueryOptions {
  /**
   * The desired page size
   */
  pageSize?: number;
  /**
   * The desired page number
   */
  pageNumber?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsConversationsActivityQuery calls the POST /api/v2/analytics/conversations/activity/query endpoint. Query for conversation activity observations
 */
export declare function postAnalyticsConversationsActivityQuery(
  client: GenesysPKCEClient,
  body: ConversationActivityQuery,
  options?: postAnalyticsConversationsActivityQueryOptions
): Promise<ConversationActivityResponse>;

/** Options for {@link postAnalyticsConversationsAggregatesJobs}. */
export interface postAnalyticsConversationsAggregatesJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsConversationsAggregatesJobs calls the POST /api/v2/analytics/conversations/aggregates/jobs endpoint. Query for conversation aggregates asynchronously
 */
export declare function postAnalyticsConversationsAggregatesJobs(
  client: GenesysPKCEClient,
  body: ConversationAsyncAggregationQuery,
  options?: postAnalyticsConversationsAggregatesJobsOptions
): Promise<AsyncQueryResponse>;

/** Options for {@link postAnalyticsConversationsAggregatesQuery}. */
export interface postAnalyticsConversationsAggregatesQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsConversationsAggregatesQuery calls the POST /api/v2/analytics/conversations/aggregates/query endpoint. Query for conversation aggregates
 */
export declare function postAnalyticsConversationsAggregatesQuery(
  client: GenesysPKCEClient,
  body: ConversationAggregationQuery,
  options?: postAnalyticsConversationsAggregatesQueryOptions
): Promise<ConversationAggregateQueryResponse>;

/** Options for {@link postAnalyticsConversationsDetailsJobs}. */
export interface postAnalyticsConversationsDetailsJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsConversationsDetailsJobs calls the POST /api/v2/analytics/conversations/details/jobs endpoint. Query for conversation details asynchronously
 */
export declare function postAnalyticsConversationsDetailsJobs(
  client: GenesysPKCEClient,
  body: AsyncConversationQuery,
  options?: postAnalyticsConversationsDetailsJobsOptions
): Promise<AsyncQueryResponse>;

/** Options for {@link postAnalyticsConversationsDetailsQuery}. */
export interface postAnalyticsConversationsDetailsQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsConversationsDetailsQuery calls the POST /api/v2/analytics/conversations/details/query endpoint. Query for conversation details
 */
export declare function postAnalyticsConversationsDetailsQuery(
  client: GenesysPKCEClient,
  body: ConversationQuery,
  options?: postAnalyticsConversationsDetailsQueryOptions
): Promise<AnalyticsConversationQueryResponse>;

/** Options for {@link postAnalyticsCopilotsAggregatesJobs}. */
export interface postAnalyticsCopilotsAggregatesJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsCopilotsAggregatesJobs calls the POST /api/v2/analytics/copilots/aggregates/jobs endpoint. Query for copilot aggregates asynchronously
 */
export declare function postAnalyticsCopilotsAggregatesJobs(
  client: GenesysPKCEClient,
  body: CopilotAsyncAggregationQuery,
  options?: postAnalyticsCopilotsAggregatesJobsOptions
): Promise<AsyncQueryResponse>;

/** Options for {@link postAnalyticsCopilotsAggregatesQuery}. */
export interface postAnalyticsCopilotsAggregatesQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsCopilotsAggregatesQuery calls the POST /api/v2/analytics/copilots/aggregates/query endpoint. Query for copilot aggregates
 */
export declare function postAnalyticsCopilotsAggregatesQuery(
  client: GenesysPKCEClient,
  body: CopilotAggregationQuery,
  options?: postAnalyticsCopilotsAggregatesQueryOptions
): Promise<CopilotAggregateQueryResponse>;

/** Options for {@link postAnalyticsDataextractionDownloadsBulk}. */
export interface postAnalyticsDataextractionDownloadsBulkOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsDataextractionDownloadsBulk calls the POST /api/v2/analytics/dataextraction/downloads/bulk endpoint. Get download URLs for analytics data warehouse files
 */
export declare function postAnalyticsDataextractionDownloadsBulk(
  client: GenesysPKCEClient,
  body: DownloadServiceRequest,
  options?: postAnalyticsDataextractionDownloadsBulkOptions
): Promise<DataExtractionFileUrlListing>;

/** Options for {@link postAnalyticsEvaluationsAggregatesJobs}. */
export interface postAnalyticsEvaluationsAggregatesJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsEvaluationsAggregatesJobs calls the POST /api/v2/analytics/evaluations/aggregates/jobs endpoint. Query for evaluation aggregates asynchronously
 */
export declare function postAnalyticsEvaluationsAggregatesJobs(
  client: GenesysPKCEClient,
  body: EvaluationAsyncAggregationQuery,
  options?: postAnalyticsEvaluationsAggregatesJobsOptions
): Promise<AsyncQueryResponse>;

/** Options for {@link postAnalyticsEvaluationsAggregatesQuery}. */
export interface postAnalyticsEvaluationsAggregatesQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsEvaluationsAggregatesQuery calls the POST /api/v2/analytics/evaluations/aggregates/query endpoint. Query for evaluation aggregates
 */
export declare function postAnalyticsEvaluationsAggregatesQuery(
  client: GenesysPKCEClient,
  body: EvaluationAggregationQuery,
  options?: postAnalyticsEvaluationsAggregatesQueryOptions
): Promise<EvaluationAggregateQueryResponse>;

/** Options for {@link postAnalyticsFlowexecutionsAggregatesJobs}. */
export interface postAnalyticsFlowexecutionsAggregatesJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsFlowexecutionsAggregatesJobs calls the POST /api/v2/analytics/flowexecutions/aggregates/jobs endpoint. Query for flow execution aggregates asynchronously
 */
export declare function postAnalyticsFlowexecutionsAggregatesJobs(
  client: GenesysPKCEClient,
  body: FlowExecutionAsyncAggregationQuery,
  options?: postAnalyticsFlowexecutionsAggregatesJobsOptions
): Promise<AsyncQueryResponse>;

/** Options for {@link postAnalyticsFlowexecutionsAggregatesQuery}. */
export interface postAnalyticsFlowexecutionsAggregatesQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsFlowexecutionsAggregatesQuery calls the POST /api/v2/analytics/flowexecutions/aggregates/query endpoint. Query for flow execution aggregates
 */
export declare function postAnalyticsFlowexecutionsAggregatesQuery(
  client: GenesysPKCEClient,
  body: FlowExecutionAggregationQuery,
  options?: postAnalyticsFlowexecutionsAggregatesQueryOptions
): Promise<FlowExecutionAggregateQueryResponse>;

/** Options for {@link postAnalyticsFlowsActivityQuery}. */
export interface postAnalyticsFlowsActivityQueryOptions {
  /**
   * The desired page size
   */
  pageSize?: number;
  /**
   * The desired page number
   */
  pageNumber?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsFlowsActivityQuery calls the POST /api/v2/analytics/flows/activity/query endpoint. Query for flow activity observations
 */
export declare function postAnalyticsFlowsActivityQuery(
  client: GenesysPKCEClient,
  body: FlowActivityQuery,
  options?: postAnalyticsFlowsActivityQueryOptions
): Promise<FlowActivityResponse>;

/** Options for {@link postAnalyticsFlowsAggregatesJobs}. */
export interface postAnalyticsFlowsAggregatesJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsFlowsAggregatesJobs calls the POST /api/v2/analytics/flows/aggregates/jobs endpoint. Query for flow aggregates asynchronously
 */
export declare function postAnalyticsFlowsAggregatesJobs(
  client: GenesysPKCEClient,
  body: FlowAsyncAggregationQuery,
  options?: postAnalyticsFlowsAggregatesJobsOptions
): Promise<AsyncQueryResponse>;

/** Options for {@link postAnalyticsFlowsAggregatesQuery}. */
export interface postAnalyticsFlowsAggregatesQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsFlowsAggregatesQuery calls the POST /api/v2/analytics/flows/aggregates/query endpoint. Query for flow aggregates
 */
export declare function postAnalyticsFlowsAggregatesQuery(
  client: GenesysPKCEClient,
  body: FlowAggregationQuery,
  options?: postAnalyticsFlowsAggregatesQueryOptions
): Promise<FlowAggregateQueryResponse>;

/** Options for {@link postAnalyticsFlowsObservationsQuery}. */
export interface postAnalyticsFlowsObservationsQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsFlowsObservationsQuery calls the POST /api/v2/analytics/flows/observations/query endpoint. Query for flow observations
 */
export declare function postAnalyticsFlowsObservationsQuery(
  client: GenesysPKCEClient,
  body: FlowObservationQuery,
  options?: postAnalyticsFlowsObservationsQueryOptions
): Promise<FlowObservationQueryResponse>;

/** Options for {@link postAnalyticsJourneysAggregatesJobs}. */
export interface postAnalyticsJourneysAggregatesJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsJourneysAggregatesJobs calls the POST /api/v2/analytics/journeys/aggregates/jobs endpoint. Query for journey aggregates asynchronously
 */
export declare function postAnalyticsJourneysAggregatesJobs(
  client: GenesysPKCEClient,
  body: JourneyAsyncAggregationQuery,
  options?: postAnalyticsJourneysAggregatesJobsOptions
): Promise<AsyncQueryResponse>;

/** Options for {@link postAnalyticsJourneysAggregatesQuery}. */
export interface postAnalyticsJourneysAggregatesQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsJourneysAggregatesQuery calls the POST /api/v2/analytics/journeys/aggregates/query endpoint. Query for journey aggregates
 */
export declare function postAnalyticsJourneysAggregatesQuery(
  client: GenesysPKCEClient,
  body: JourneyAggregationQuery,
  options?: postAnalyticsJourneysAggregatesQueryOptions
): Promise<JourneyAggregateQueryResponse>;

/** Options for {@link postAnalyticsKnowledgeAggregatesJobs}. */
export interface postAnalyticsKnowledgeAggregatesJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsKnowledgeAggregatesJobs calls the POST /api/v2/analytics/knowledge/aggregates/jobs endpoint. Query for knowledge aggregates asynchronously
 */
export declare function postAnalyticsKnowledgeAggregatesJobs(
  client: GenesysPKCEClient,
  body: KnowledgeAsyncAggregationQuery,
  options?: postAnalyticsKnowledgeAggregatesJobsOptions
): Promise<AsyncQueryResponse>;

/** Options for {@link postAnalyticsKnowledgeAggregatesQuery}. */
export interface postAnalyticsKnowledgeAggregatesQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsKnowledgeAggregatesQuery calls the POST /api/v2/analytics/knowledge/aggregates/query endpoint. Query for knowledge aggregates
 */
export declare function postAnalyticsKnowledgeAggregatesQuery(
  client: GenesysPKCEClient,
  body: KnowledgeAggregationQuery,
  options?: postAnalyticsKnowledgeAggregatesQueryOptions
): Promise<KnowledgeAggregateQueryResponse>;

/** Options for {@link postAnalyticsKpiattributionsAggregatesJobs}. */
export interface postAnalyticsKpiattributionsAggregatesJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsKpiattributionsAggregatesJobs calls the POST /api/v2/analytics/kpiattributions/aggregates/jobs endpoint. Query for KPI attribution aggregates asynchronously
 */
export declare function postAnalyticsKpiattributionsAggregatesJobs(
  client: GenesysPKCEClient,
  body: KpiAttributionAsyncAggregationQuery,
  options?: postAnalyticsKpiattributionsAggregatesJobsOptions
): Promise<AsyncQueryResponse>;

/** Options for {@link postAnalyticsKpiattributionsAggregatesQuery}. */
export interface postAnalyticsKpiattributionsAggregatesQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsKpiattributionsAggregatesQuery calls the POST /api/v2/analytics/kpiattributions/aggregates/query endpoint. Query for KPI attribution aggregates
 */
export declare function postAnalyticsKpiattributionsAggregatesQuery(
  client: GenesysPKCEClient,
  body: KpiAttributionAggregationQuery,
  options?: postAnalyticsKpiattributionsAggregatesQueryOptions
): Promise<KpiAttributionAggregateQueryResponse>;

/** Options for {@link postAnalyticsQueuesObservationsQuery}. */
export interface postAnalyticsQueuesObservationsQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsQueuesObservationsQuery calls the POST /api/v2/analytics/queues/observations/query endpoint. Query for queue observations
 */
export declare function postAnalyticsQueuesObservationsQuery(
  client: GenesysPKCEClient,
  body: QueueObservationQuery,
  options?: postAnalyticsQueuesObservationsQueryOptions
): Promise<QueueObservationQueryResponse>;

/** Options for {@link postAnalyticsRatelimitsAggregatesQuery}. */
export interface postAnalyticsRatelimitsAggregatesQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsRatelimitsAggregatesQuery calls the POST /api/v2/analytics/ratelimits/aggregates/query endpoint. Query for limits rate limit aggregates. Data populated when limits reach 90% of the maximum. Not a source of truth for limits hit but a best effort estimate.
 * 
 * The 'max' property can be used to determine estimated rate limit value hit. See https://developer.genesys.cloud/organization/organization/limits#available-limits for limits that are trackable (Operational Events Enabled).
 */
export declare function postAnalyticsRatelimitsAggregatesQuery(
  client: GenesysPKCEClient,
  body: RateLimitAggregationQuery,
  options?: postAnalyticsRatelimitsAggregatesQueryOptions
): Promise<RateLimitAggregateQueryResponse>;

/** Options for {@link postAnalyticsReportingDashboardsUsersBulkRemove}. */
export interface postAnalyticsReportingDashboardsUsersBulkRemoveOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsReportingDashboardsUsersBulkRemove calls the POST /api/v2/analytics/reporting/dashboards/users/bulk/remove endpoint. Bulk soft delete dashboards owned by other user(s)
 */
export declare function postAnalyticsReportingDashboardsUsersBulkRemove(
  client: GenesysPKCEClient,
  body: string[],
  options?: postAnalyticsReportingDashboardsUsersBulkRemoveOptions
): Promise<void>;

/** Options for {@link postAnalyticsReportingExports}. */
export interface postAnalyticsReportingExportsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsReportingExports calls the POST /api/v2/analytics/reporting/exports endpoint. Generate a view export request
 * 
 * This API creates a reporting export but the desired way to export analytics data is to use the analytics query APIs instead
 */
export declare function postAnalyticsReportingExports(
  client: GenesysPKCEClient,
  body: ReportingExportJobRequest,
  options?: postAnalyticsReportingExportsOptions
): Promise<ReportingExportJobResponse>;

/** Options for {@link postAnalyticsReportingSettingsDashboardsBulkRemove}. */
export interface postAnalyticsReportingSettingsDashboardsBulkRemoveOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsReportingSettingsDashboardsBulkRemove calls the POST /api/v2/analytics/reporting/settings/dashboards/bulk/remove endpoint. Bulk soft delete dashboard configurations
 */
export declare function postAnalyticsReportingSettingsDashboardsBulkRemove(
  client: GenesysPKCEClient,
  body: DashboardConfigurationBulkRequest,
  options?: postAnalyticsReportingSettingsDashboardsBulkRemoveOptions
): Promise<void>;

/** Options for {@link postAnalyticsReportingSettingsDashboardsQuery}. */
export interface postAnalyticsReportingSettingsDashboardsQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsReportingSettingsDashboardsQuery calls the POST /api/v2/analytics/reporting/settings/dashboards/query endpoint. Query dashboard configurations
 */
export declare function postAnalyticsReportingSettingsDashboardsQuery(
  client: GenesysPKCEClient,
  body: DashboardConfigurationQueryRequest,
  options?: postAnalyticsReportingSettingsDashboardsQueryOptions
): Promise<DashboardConfigurationListing>;

/** Options for {@link postAnalyticsResolutionsAggregatesJobs}. */
export interface postAnalyticsResolutionsAggregatesJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsResolutionsAggregatesJobs calls the POST /api/v2/analytics/resolutions/aggregates/jobs endpoint. Query for resolution aggregates asynchronously
 */
export declare function postAnalyticsResolutionsAggregatesJobs(
  client: GenesysPKCEClient,
  body: ResolutionAsyncAggregationQuery,
  options?: postAnalyticsResolutionsAggregatesJobsOptions
): Promise<AsyncQueryResponse>;

/** Options for {@link postAnalyticsResolutionsAggregatesQuery}. */
export interface postAnalyticsResolutionsAggregatesQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsResolutionsAggregatesQuery calls the POST /api/v2/analytics/resolutions/aggregates/query endpoint. Query for resolution aggregates
 */
export declare function postAnalyticsResolutionsAggregatesQuery(
  client: GenesysPKCEClient,
  body: ResolutionAggregationQuery,
  options?: postAnalyticsResolutionsAggregatesQueryOptions
): Promise<ResolutionAggregateQueryResponse>;

/** Options for {@link postAnalyticsRoutingActivityQuery}. */
export interface postAnalyticsRoutingActivityQueryOptions {
  /**
   * The desired page size
   */
  pageSize?: number;
  /**
   * The desired page number
   */
  pageNumber?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsRoutingActivityQuery calls the POST /api/v2/analytics/routing/activity/query endpoint. Query for user activity observations
 */
export declare function postAnalyticsRoutingActivityQuery(
  client: GenesysPKCEClient,
  body: RoutingActivityQuery,
  options?: postAnalyticsRoutingActivityQueryOptions
): Promise<RoutingActivityResponse>;

/** Options for {@link postAnalyticsSummariesAggregatesJobs}. */
export interface postAnalyticsSummariesAggregatesJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsSummariesAggregatesJobs calls the POST /api/v2/analytics/summaries/aggregates/jobs endpoint. Query for summary aggregates asynchronously
 */
export declare function postAnalyticsSummariesAggregatesJobs(
  client: GenesysPKCEClient,
  body: SummaryAsyncAggregationQuery,
  options?: postAnalyticsSummariesAggregatesJobsOptions
): Promise<AsyncQueryResponse>;

/** Options for {@link postAnalyticsSummariesAggregatesQuery}. */
export interface postAnalyticsSummariesAggregatesQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsSummariesAggregatesQuery calls the POST /api/v2/analytics/summaries/aggregates/query endpoint. Query for summary aggregates
 */
export declare function postAnalyticsSummariesAggregatesQuery(
  client: GenesysPKCEClient,
  body: SummaryAggregationQuery,
  options?: postAnalyticsSummariesAggregatesQueryOptions
): Promise<SummaryAggregateQueryResponse>;

/** Options for {@link postAnalyticsSurveysAggregatesJobs}. */
export interface postAnalyticsSurveysAggregatesJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsSurveysAggregatesJobs calls the POST /api/v2/analytics/surveys/aggregates/jobs endpoint. Query for survey aggregates asynchronously
 */
export declare function postAnalyticsSurveysAggregatesJobs(
  client: GenesysPKCEClient,
  body: SurveyAsyncAggregationQuery,
  options?: postAnalyticsSurveysAggregatesJobsOptions
): Promise<AsyncQueryResponse>;

/** Options for {@link postAnalyticsSurveysAggregatesQuery}. */
export interface postAnalyticsSurveysAggregatesQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsSurveysAggregatesQuery calls the POST /api/v2/analytics/surveys/aggregates/query endpoint. Query for survey aggregates
 */
export declare function postAnalyticsSurveysAggregatesQuery(
  client: GenesysPKCEClient,
  body: SurveyAggregationQuery,
  options?: postAnalyticsSurveysAggregatesQueryOptions
): Promise<SurveyAggregateQueryResponse>;

/** Options for {@link postAnalyticsTaskmanagementAggregatesJobs}. */
export interface postAnalyticsTaskmanagementAggregatesJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsTaskmanagementAggregatesJobs calls the POST /api/v2/analytics/taskmanagement/aggregates/jobs endpoint. Query for task management aggregates asynchronously
 */
export declare function postAnalyticsTaskmanagementAggregatesJobs(
  client: GenesysPKCEClient,
  body: TaskManagementAsyncAggregationQuery,
  options?: postAnalyticsTaskmanagementAggregatesJobsOptions
): Promise<AsyncQueryResponse>;

/** Options for {@link postAnalyticsTaskmanagementAggregatesQuery}. */
export interface postAnalyticsTaskmanagementAggregatesQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsTaskmanagementAggregatesQuery calls the POST /api/v2/analytics/taskmanagement/aggregates/query endpoint. Query for task management aggregates
 */
export declare function postAnalyticsTaskmanagementAggregatesQuery(
  client: GenesysPKCEClient,
  body: TaskManagementAggregationQuery,
  options?: postAnalyticsTaskmanagementAggregatesQueryOptions
): Promise<TaskManagementAggregateQueryResponse>;

/** Options for {@link postAnalyticsTaskmanagementMetricsQuery}. */
export interface postAnalyticsTaskmanagementMetricsQueryOptions {
  /**
   * The cursor that points to the end of the set of entities that has been returned. Used for pagination.
   */
  after?: string;
  /**
   * Limit the number of entities to return. It is not guaranteed that the requested number of entities will be filled in a single request. If an `after` key is returned as part of the response it is possible that more entities that match the filter criteria exist. Maximum of 200.
   */
  pageSize?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsTaskmanagementMetricsQuery calls the POST /api/v2/analytics/taskmanagement/metrics/query endpoint. Query for task management observations
 */
export declare function postAnalyticsTaskmanagementMetricsQuery(
  client: GenesysPKCEClient,
  body: TaskManagementObservationQuery,
  options?: postAnalyticsTaskmanagementMetricsQueryOptions
): Promise<TaskManagementObservationQueryResponse>;

/** Options for {@link postAnalyticsTeamsActivityQuery}. */
export interface postAnalyticsTeamsActivityQueryOptions {
  /**
   * The desired page size
   */
  pageSize?: number;
  /**
   * The desired page number
   */
  pageNumber?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsTeamsActivityQuery calls the POST /api/v2/analytics/teams/activity/query endpoint. Query for team activity observations
 */
export declare function postAnalyticsTeamsActivityQuery(
  client: GenesysPKCEClient,
  body: TeamActivityQuery,
  options?: postAnalyticsTeamsActivityQueryOptions
): Promise<TeamActivityResponse>;

/** Options for {@link postAnalyticsTranscriptsAggregatesJobs}. */
export interface postAnalyticsTranscriptsAggregatesJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsTranscriptsAggregatesJobs calls the POST /api/v2/analytics/transcripts/aggregates/jobs endpoint. Query for transcript aggregates asynchronously
 */
export declare function postAnalyticsTranscriptsAggregatesJobs(
  client: GenesysPKCEClient,
  body: TranscriptAsyncAggregationQuery,
  options?: postAnalyticsTranscriptsAggregatesJobsOptions
): Promise<AsyncQueryResponse>;

/** Options for {@link postAnalyticsTranscriptsAggregatesQuery}. */
export interface postAnalyticsTranscriptsAggregatesQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsTranscriptsAggregatesQuery calls the POST /api/v2/analytics/transcripts/aggregates/query endpoint. Query for transcript aggregates
 */
export declare function postAnalyticsTranscriptsAggregatesQuery(
  client: GenesysPKCEClient,
  body: TranscriptAggregationQuery,
  options?: postAnalyticsTranscriptsAggregatesQueryOptions
): Promise<TranscriptAggregateQueryResponse>;

/** Options for {@link postAnalyticsUsersActivityQuery}. */
export interface postAnalyticsUsersActivityQueryOptions {
  /**
   * The desired page size
   */
  pageSize?: number;
  /**
   * The desired page number
   */
  pageNumber?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsUsersActivityQuery calls the POST /api/v2/analytics/users/activity/query endpoint. Query for user activity observations
 */
export declare function postAnalyticsUsersActivityQuery(
  client: GenesysPKCEClient,
  body: UserActivityQuery,
  options?: postAnalyticsUsersActivityQueryOptions
): Promise<UserActivityResponse>;

/** Options for {@link postAnalyticsUsersAggregatesJobs}. */
export interface postAnalyticsUsersAggregatesJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsUsersAggregatesJobs calls the POST /api/v2/analytics/users/aggregates/jobs endpoint. Query for user aggregates asynchronously
 */
export declare function postAnalyticsUsersAggregatesJobs(
  client: GenesysPKCEClient,
  body: UserAsyncAggregationQuery,
  options?: postAnalyticsUsersAggregatesJobsOptions
): Promise<AsyncQueryResponse>;

/** Options for {@link postAnalyticsUsersAggregatesQuery}. */
export interface postAnalyticsUsersAggregatesQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsUsersAggregatesQuery calls the POST /api/v2/analytics/users/aggregates/query endpoint. Query for user aggregates
 */
export declare function postAnalyticsUsersAggregatesQuery(
  client: GenesysPKCEClient,
  body: UserAggregationQuery,
  options?: postAnalyticsUsersAggregatesQueryOptions
): Promise<UserAggregateQueryResponse>;

/** Options for {@link postAnalyticsUsersDetailsJobs}. */
export interface postAnalyticsUsersDetailsJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsUsersDetailsJobs calls the POST /api/v2/analytics/users/details/jobs endpoint. Query for user details asynchronously
 */
export declare function postAnalyticsUsersDetailsJobs(
  client: GenesysPKCEClient,
  body: AsyncUserDetailsQuery,
  options?: postAnalyticsUsersDetailsJobsOptions
): Promise<AsyncQueryResponse>;

/** Options for {@link postAnalyticsUsersDetailsQuery}. */
export interface postAnalyticsUsersDetailsQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsUsersDetailsQuery calls the POST /api/v2/analytics/users/details/query endpoint. Query for user details
 */
export declare function postAnalyticsUsersDetailsQuery(
  client: GenesysPKCEClient,
  body: UserDetailsQuery,
  options?: postAnalyticsUsersDetailsQueryOptions
): Promise<AnalyticsUserDetailsQueryResponse>;

/** Options for {@link postAnalyticsUsersObservationsQuery}. */
export interface postAnalyticsUsersObservationsQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAnalyticsUsersObservationsQuery calls the POST /api/v2/analytics/users/observations/query endpoint. Query for user observations
 */
export declare function postAnalyticsUsersObservationsQuery(
  client: GenesysPKCEClient,
  body: UserObservationQuery,
  options?: postAnalyticsUsersObservationsQueryOptions
): Promise<UserObservationQueryResponse>;

/** Options for {@link putAnalyticsDataretentionSettings}. */
export interface putAnalyticsDataretentionSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putAnalyticsDataretentionSettings calls the PUT /api/v2/analytics/dataretention/settings endpoint. Update analytics data retention setting
 */
export declare function putAnalyticsDataretentionSettings(
  client: GenesysPKCEClient,
  body: UpdateAnalyticsDataRetentionRequest,
  options?: putAnalyticsDataretentionSettingsOptions
): Promise<AnalyticsDataRetentionResponse>;

