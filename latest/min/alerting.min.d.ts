import type { GenesysPKCEClient } from './client.min.js';

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface AlertListing {
  entities?: CommonAlert[];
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

export interface AlertNotification {
  /**
   * The locale whose language will be used when sending alerts.  Locale should be in theformat language_COUNTRY where language is always lower case and country is always upper case.
   */
  locale?: string;
  /**
   * The notification types the user will receive.
   */
  notificationTypes: string[];
  /**
   * The entity to receive the notification.
   */
  recipient: string;
}

export interface AlertRequest {
  /**
   * The end date of the mute/snooze period. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateEnd?: string;
  /**
   * The start date of the mute/snooze period. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateStart?: string;
  /**
   * The action being taken on the alert.
   * Allowed values: Mute, Snooze, Unread, Close
   */
  type: "Mute" | "Snooze" | "Unread" | "Close";
  /**
   * The fields need for an unread update requests
   */
  unread?: UnreadFields;
  validRequest?: boolean;
}

export interface AlertRuleProperties {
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
  /**
   * The type of rule being alerted.
   * Allowed values: ConversationMetrics, UserPresence, WorkforceManagement, OperationalConsole, Anomaly, Unknown
   * @readonly
   */
  type: "ConversationMetrics" | "UserPresence" | "WorkforceManagement" | "OperationalConsole" | "Anomaly" | "Unknown";
}

export interface AlertSummary {
  /**
   * A summary of the Anomaly event that triggered the alert.
   */
  anomalyEvent?: AnomalyEventSummary;
  /**
   * The id of the conversation that triggered the alert.  Only used for alerts based on instance-based conversation metrics.
   */
  conversation?: AddressableEntityRef;
  /**
   * The entities who violated the rule condition over the duration of the alert.
   */
  entities: AlertSummaryEntity[];
  /**
   * Flag that indicated whether or not the alert is for a rule with a condition for all members of a team.
   */
  entitiesAreTeamMembers: boolean;
  /**
   * The metric type that is monitored.
   * Allowed values: Interval, Instance
   */
  metricType: "Interval" | "Instance";
}

export interface AlertSummaryEntity {
  /**
   * Flag that indicated if the entity is current causing the alert to be triggered
   */
  alerting: boolean;
  /**
   * Specifies the type of entity being evaluated
   * Allowed values: User, Group, Queue, Team, TeamMembers, Organization
   */
  entityType: "User" | "Group" | "Queue" | "Team" | "TeamMembers" | "Organization";
  /**
   * Group id of the entity being monitored
   */
  group?: AddressableEntityRef;
  /**
   * Queue id of the entity being monitored
   */
  queue?: AddressableEntityRef;
  /**
   * Team id of the entity being monitored
   */
  team?: AddressableEntityRef;
  /**
   * User id of the entity being monitored
   */
  user?: AddressableEntityRef;
}

export interface AlertingUnreadStatus {
  /**
   * True is alert is unread, false if it has not been.
   */
  unread: boolean;
}

export interface AnomalyEventSummary {
  /**
   * The reported value of the metric at the time the alert was triggred.
   */
  actualValue: number;
  /**
   * The reported score at the time the alert was triggered.
   */
  anomalyScore: number;
  /**
   * The expected value of the metric.
   */
  expectedValue: number;
  /**
   * The media type that was being monitored by the rule that triggred the alert.
   * Allowed values: Voice, Chat, Email, Callback, Message
   */
  mediaType: "Voice" | "Chat" | "Email" | "Callback" | "Message";
  /**
   * The metric that was being monitored by the rule that triggered the alert.
   */
  metricName: string;
  /**
   * The value type of the metric monitored in the event.
   * Allowed values: Count, Min, Timer, Max, Percentage, Average, Observation
   */
  metricValueType: "Count" | "Min" | "Timer" | "Max" | "Percentage" | "Average" | "Observation";
  /**
   * The queue that was being monitored by the rule that triggered the alert.
   */
  queueName: string;
}

export interface BulkError {
  /**
   * Error code of the bulk operation result.
   */
  code?: string;
  /**
   * Error message of the bulk operation result.
   */
  message?: string;
}

export interface BulkResponse {
  /**
   * The number of errors from the bulk operation.
   */
  errorCount?: number;
  /**
   * An index of where the errors are in the listing.
   */
  errorIndexes?: number[];
  /**
   * A list of the results from the bulk operation.
   */
  results?: BulkResult[];
}

export interface BulkResult {
  /**
   * The result of the operation if it succeeded.
   */
  entity?: Record<string, unknown>;
  /**
   * Error details if the operation failed.
   */
  error?: BulkError;
}

export interface CommonAlert {
  /**
   * Indicates if an alert is currently active.
   */
  active: boolean;
  /**
   * Summary of the alert status of the entities defined in the conditions.  Is set when rule has instance-based or team member based rule predicates
   */
  alertSummary?: AlertSummary;
  /**
   * The conditions that make up the rule.
   */
  conditions: CommonRuleConditions;
  /**
   * The id of the conversation instance that caused the alert to trigger.
   */
  conversationId?: string;
  /**
   * The timestamp of when the alert ended. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateEnd?: string;
  /**
   * Timestamp of when the mute status of the alert should end. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateMutedUntil: string;
  /**
   * Timestamp of when the snooze status of the alert should end. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateSnoozedUntil: string;
  /**
   * The timestamp of when the alert was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateStart: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Flag indicating if the alert is in a muted state.
   */
  muted: boolean;
  name?: string;
  /**
   * The collection of notification methods and the ids of users who were notified by those methods.
   */
  notifications: AlertNotification[];
  /**
   * The properties of the rule that triggered the alert.
   */
  rule: AlertRuleProperties;
  ruleUri?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Flag indicating if the alert is in a snoozed state.
   */
  snoozed: boolean;
  /**
   * Indicates if an alert has not been read.
   */
  unread: boolean;
  /**
   * The user who created the rule that triggered the alert.
   */
  user: UserReference;
  /**
   * The amount of time to wait between notification. Time is in milliseconds.
   */
  waitBetweenNotificationMs: number;
}

export interface CommonAlertBulkUpdateRequest {
  /**
   * The user supplied alert ids to be muted
   */
  alertIds: string[];
  /**
   * The fields need for a mute or snooze requests
   */
  muteSnooze?: MuteSnoozeFields;
  /**
   * The action to take
   * Allowed values: Mute, Snooze, Unread, Close
   */
  type: "Mute" | "Snooze" | "Unread" | "Close";
  /**
   * The fields need for an unread update requests
   */
  unread?: UnreadFields;
}

export interface CommonAllAlertUpdateRequest {
  /**
   * The action to take
   * Allowed values: Mute, Snooze, Unread, Close
   */
  type: "Mute" | "Snooze" | "Unread" | "Close";
  /**
   * The fields need for an unread update requests
   */
  unread?: UnreadFields;
}

export interface CommonRule {
  /**
   * The set of metric conditions that would trigger an alert.
   */
  conditions?: CommonRuleConditions;
  /**
   * The creation date of the rule when the rule was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Timestamp of when the mute status of the rule should end. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateEndMute?: string;
  /**
   * The timestamp of the last update to the rule. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateLastModified?: string;
  /**
   * Timestamp of when the mute status of the rule should start. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateStartMute?: string;
  /**
   * The description of the rule.
   */
  description?: string;
  /**
   * Indicates if the rule is enabled.
   */
  enabled?: boolean;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Indicates if the rule is in alarm state.
   */
  inAlarm?: boolean;
  /**
   * Flag that indicates if the rule is muted.
   */
  muted?: boolean;
  /**
   * Name of the rule
   */
  name: string;
  /**
   * The alert notification types to trigger when alarm state changes as well as the users they will be sent to.
   */
  notifications?: AlertNotification[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Indicates if the alert will send a notification when it is closed.
   */
  sendExitingAlarmNotifications?: boolean;
  /**
   * The type of the rule.
   * Allowed values: ConversationMetrics, UserPresence, WorkforceManagement, OperationalConsole, Anomaly, Unknown
   */
  type: "ConversationMetrics" | "UserPresence" | "WorkforceManagement" | "OperationalConsole" | "Anomaly" | "Unknown";
  /**
   * The entity that created the rule.
   */
  user?: UserReference;
  /**
   * The current version number of the rule.
   */
  version?: number;
  /**
   * The amount of time in milliseconds to wait between notification.
   */
  waitBetweenNotificationMs?: number;
}

export interface CommonRuleBulkDeleteRequest {
  /**
   * The user supplied rule ids to be deleted
   */
  ruleIds: string[];
}

export interface CommonRuleBulkUpdateNotificationsRequest {
  /**
   * The rule properties to be updated
   */
  properties?: ModifiableRuleProperties;
  /**
   * The user supplied rules ids to be updated
   */
  ruleIds: string[];
  /**
   * Collection of alerting notification types to add for all entities in the rules
   */
  typesToAdd?: string[];
  /**
   * Collection of alerting notification types to remove for all entities in the rules
   */
  typesToRemove?: string[];
}

export interface CommonRuleConditions {
  /**
   * The list of predicates groups to be evaluated
   */
  clauses?: CommonRuleConditions[];
  /**
   * The id.
   */
  id?: string;
  /**
   * The list of rule metric predicates to be evaluated.
   */
  predicates: CommonRulePredicate[];
  /**
   * the logic operator performed.
   * Allowed values: And, Or, Not
   */
  type: "And" | "Or" | "Not";
}

export interface CommonRuleContainer {
  entities?: CommonRule[];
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

export interface CommonRulePredicate {
  /**
   * The anomaly detection characteristic being evaluated with respect to the metric.
   * Allowed values: Deviation, Score, Unknown
   */
  characteristic?: "Deviation" | "Score" | "Unknown";
  /**
   * The comparison operator being performed on the metric.
   * Allowed values: Gt, Gte, Lt, Lte, Eq, Ne
   */
  comparisonOperator: "Gt" | "Gte" | "Lt" | "Lte" | "Eq" | "Ne";
  /**
   * The entity whose metric is being represented.
   */
  entity: CommonRulePredicateEntity;
  /**
   * The media type of the conversation the metric describes.
   * Allowed values: Voice, Chat, Email, Callback, Message
   */
  mediaType?: "Voice" | "Chat" | "Email" | "Callback" | "Message";
  /**
   * The metric being evaluated.
   * Allowed values: nAbandon, nConnected, nInteractions, nOffered, nOutbound, nTransferred, serviceLevel, oServiceLevel, oWaiting, tAbandon, tAcw, tAlert, tAnswered, tHandle, tHeldComplete, tTalkComplete, tWait, tTalk, tHeld, tOrganizationPresence, tSystemPresence, tAgentRoutingStatus, oUserRoutingStatuses, oUserPresences, oInteracting, tFlowOut, tAdherenceStatus, nEvents
   */
  metric: string;
  /**
   * The type of metric being evaluated.
   * Allowed values: Interval, Instance
   */
  metricType: "Interval" | "Instance";
  /**
   * The type of metric value being evaluated.
   * Allowed values: Count, Min, Timer, Max, Percentage, Average, Observation
   */
  metricValueType: "Count" | "Min" | "Timer" | "Max" | "Percentage" | "Average" | "Observation";
  /**
   * The status of the entity corresponding to the metric.
   */
  status?: string;
  /**
   * The operational console topic corresponding to the metric.
   */
  topic?: string;
  /**
   * The value the metric will be compared to.
   */
  value: number;
}

export interface CommonRulePredicateEntity {
  /**
   * Specifies the type of entity being evaluated
   * Allowed values: User, Group, Queue, Team, TeamMembers, Organization
   */
  entityType: "User" | "Group" | "Queue" | "Team" | "TeamMembers" | "Organization";
  /**
   * Group id of the entity being monitored
   */
  group?: AddressableEntityRef;
  /**
   * Queue id of the entity being monitored
   */
  queue?: AddressableEntityRef;
  /**
   * Team id of the entity being monitored
   */
  team?: AddressableEntityRef;
  /**
   * User id of the entity being monitored
   */
  user?: AddressableEntityRef;
}

export interface Empty {
}

export interface GetAlertQuery {
  /**
   * The status of the alerts the query will return.
   * Allowed values: Active, Inactive, All
   */
  alertStatus?: "Active" | "Inactive" | "All";
  /**
   * The page number of the queried response
   */
  pageNumber?: number;
  /**
   * The number of entities to return of the queried response.  The max is 25
   */
  pageSize?: number;
  /**
   * The type of query being performed.
   * Allowed values: Info, Count
   */
  queryType: "Info" | "Count";
  /**
   * The rule type of the alerts the query will return
   * Allowed values: Conversation, Presence, WorkforceManagement, OperationalConsole, Anomaly, All
   */
  ruleType: "Conversation" | "Presence" | "WorkforceManagement" | "OperationalConsole" | "Anomaly" | "All";
  /**
   * The field to sort responses by.  The accepted choices are Name and DateStart
   * Allowed values: Name, DateStart
   */
  sortBy?: "Name" | "DateStart";
  /**
   * The order in which response will be sorted.  The accepted choices are Asc and Desc
   * Allowed values: Asc, Desc
   */
  sortOrder?: "Asc" | "Desc";
  /**
   * The view status of the alerts the query will return.
   * Allowed values: Unread, Read, All
   */
  viewedStatus?: "Unread" | "Read" | "All";
}

export interface GetRulesQuery {
  /**
   * The state of the rule the query will return.  The accepted choices are Enabled, Disabled, or All
   * Allowed values: Enabled, Disabled, All
   */
  enabledType?: "Enabled" | "Disabled" | "All";
  /**
   * Specifies how strict the name search needs to be. Expected values are Exact and Contains if querying by name.
   * Allowed values: Exact, Contains, Unknown
   */
  nameSearchType?: "Exact" | "Contains" | "Unknown";
  /**
   * The page number of the queried response
   */
  pageNumber?: number;
  /**
   * The number of entities to return of the queried response.  The max is 25
   */
  pageSize?: number;
  /**
   * The type of query being performed.
   * Allowed values: Info, Count
   */
  queryType: "Info" | "Count";
  /**
   * The name of the rule being queries.
   */
  ruleName?: string;
  /**
   * The rule type of the alerts the query will return
   * Allowed values: Conversation, Presence, WorkforceManagement, OperationalConsole, Anomaly, All
   */
  ruleType: "Conversation" | "Presence" | "WorkforceManagement" | "OperationalConsole" | "Anomaly" | "All";
  /**
   * The field to sort responses by.  The accepted choices are Name and DateStart
   * Allowed values: Name, DateCreated
   */
  sortBy?: "Name" | "DateCreated";
  /**
   * The order in which response will be sorted.  The accepted choices are Asc and Desc
   * Allowed values: Asc, Desc
   */
  sortOrder?: "Asc" | "Desc";
}

export interface ModifiableRuleProperties {
  /**
   * The set of metric conditions that would trigger an alert.
   */
  conditions?: CommonRuleConditions;
  /**
   * Timestamp of when the mute status of the rule should end. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateEndMute?: string;
  /**
   * Timestamp of when the mute status of the rule should start. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateStartMute?: string;
  /**
   * The description of the rule.
   */
  description?: string;
  /**
   * Indicates if the rule is enabled.
   */
  enabled?: boolean;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Flag that indicates if the rule is muted.
   */
  muted?: boolean;
  /**
   * Name of the rule
   */
  name: string;
  /**
   * The alert notification types to trigger when alarm state changes as well as the users they will be sent to.
   */
  notifications?: AlertNotification[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Indicates if the alert will send a notification when it is closed.
   */
  sendExitingAlarmNotifications?: boolean;
  /**
   * The amount of time in milliseconds to wait between notification.
   */
  waitBetweenNotificationMs?: number;
}

export interface MuteSnoozeFields {
  /**
   * The end date of the mute/snooze period. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateEnd: string;
  /**
   * The start date of the mute/snooze period. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateStart: string;
}

export interface UnreadFields {
  /**
   * The new unread state of the alert
   */
  state: boolean;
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

/** Options for {@link deleteAlertingAlert}. */
export interface deleteAlertingAlertOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteAlertingAlert calls the DELETE /api/v2/alerting/alerts/{alertId} endpoint. Delete an alert
 */
export declare function deleteAlertingAlert(
  client: GenesysPKCEClient,
  alertId: string,
  options?: deleteAlertingAlertOptions
): Promise<void>;

/** Options for {@link deleteAlertingAlertsAll}. */
export interface deleteAlertingAlertsAllOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteAlertingAlertsAll calls the DELETE /api/v2/alerting/alerts/all endpoint. Delete all alerts for the user
 */
export declare function deleteAlertingAlertsAll(
  client: GenesysPKCEClient,
  options?: deleteAlertingAlertsAllOptions
): Promise<Empty>;

/** Options for {@link deleteAlertingRule}. */
export interface deleteAlertingRuleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteAlertingRule calls the DELETE /api/v2/alerting/rules/{ruleId} endpoint. Delete a rule.
 */
export declare function deleteAlertingRule(
  client: GenesysPKCEClient,
  ruleId: string,
  options?: deleteAlertingRuleOptions
): Promise<void>;

/** Options for {@link getAlertingAlert}. */
export interface getAlertingAlertOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAlertingAlert calls the GET /api/v2/alerting/alerts/{alertId} endpoint. Get an alert
 */
export declare function getAlertingAlert(
  client: GenesysPKCEClient,
  alertId: string,
  options?: getAlertingAlertOptions
): Promise<CommonAlert>;

/** Options for {@link getAlertingRule}. */
export interface getAlertingRuleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAlertingRule calls the GET /api/v2/alerting/rules/{ruleId} endpoint. Get a rule.
 */
export declare function getAlertingRule(
  client: GenesysPKCEClient,
  ruleId: string,
  options?: getAlertingRuleOptions
): Promise<CommonRule>;

/** Options for {@link patchAlertingAlert}. */
export interface patchAlertingAlertOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchAlertingAlert calls the PATCH /api/v2/alerting/alerts/{alertId} endpoint. Allows an entity to mute/snooze an alert, update the unread status of the alert, or close an alert.
 * 
 * Snoozing an alert temporarily stop it from resending notifications to individualsas well as other services within Genesys Cloud for a given period.  Muting an alert will only block the notifications to individuals. Closing an alert will mark it as closed.
 */
export declare function patchAlertingAlert(
  client: GenesysPKCEClient,
  alertId: string,
  body: AlertRequest,
  options?: patchAlertingAlertOptions
): Promise<CommonAlert>;

/** Options for {@link patchAlertingAlertsAll}. */
export interface patchAlertingAlertsAllOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchAlertingAlertsAll calls the PATCH /api/v2/alerting/alerts/all endpoint. Updates all alerts
 */
export declare function patchAlertingAlertsAll(
  client: GenesysPKCEClient,
  body: CommonAllAlertUpdateRequest,
  options?: patchAlertingAlertsAllOptions
): Promise<Empty>;

/** Options for {@link patchAlertingAlertsBulk}. */
export interface patchAlertingAlertsBulkOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchAlertingAlertsBulk calls the PATCH /api/v2/alerting/alerts/bulk endpoint. Bulk alert updates
 */
export declare function patchAlertingAlertsBulk(
  client: GenesysPKCEClient,
  body: CommonAlertBulkUpdateRequest,
  options?: patchAlertingAlertsBulkOptions
): Promise<BulkResponse>;

/** Options for {@link patchAlertingRulesBulk}. */
export interface patchAlertingRulesBulkOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchAlertingRulesBulk calls the PATCH /api/v2/alerting/rules/bulk endpoint. Bulk update of notification lists
 */
export declare function patchAlertingRulesBulk(
  client: GenesysPKCEClient,
  body: CommonRuleBulkUpdateNotificationsRequest,
  options?: patchAlertingRulesBulkOptions
): Promise<BulkResponse>;

/** Options for {@link postAlertingAlertsQuery}. */
export interface postAlertingAlertsQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAlertingAlertsQuery calls the POST /api/v2/alerting/alerts/query endpoint. Gets a paged list of alerts. The max page size is 50
 */
export declare function postAlertingAlertsQuery(
  client: GenesysPKCEClient,
  body: GetAlertQuery,
  options?: postAlertingAlertsQueryOptions
): Promise<AlertListing>;

/** Options for {@link postAlertingRules}. */
export interface postAlertingRulesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAlertingRules calls the POST /api/v2/alerting/rules endpoint. Create a Rule.
 */
export declare function postAlertingRules(
  client: GenesysPKCEClient,
  body: CommonRule,
  options?: postAlertingRulesOptions
): Promise<CommonRule>;

/** Options for {@link postAlertingRulesBulkRemove}. */
export interface postAlertingRulesBulkRemoveOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAlertingRulesBulkRemove calls the POST /api/v2/alerting/rules/bulk/remove endpoint. Bulk remove rules
 */
export declare function postAlertingRulesBulkRemove(
  client: GenesysPKCEClient,
  body: CommonRuleBulkDeleteRequest,
  options?: postAlertingRulesBulkRemoveOptions
): Promise<BulkResponse>;

/** Options for {@link postAlertingRulesQuery}. */
export interface postAlertingRulesQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAlertingRulesQuery calls the POST /api/v2/alerting/rules/query endpoint. Get a paged list of rules.  The max size of the page is 50 items.
 */
export declare function postAlertingRulesQuery(
  client: GenesysPKCEClient,
  body: GetRulesQuery,
  options?: postAlertingRulesQueryOptions
): Promise<CommonRuleContainer>;

/** Options for {@link putAlertingAlert}. */
export interface putAlertingAlertOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putAlertingAlert calls the PUT /api/v2/alerting/alerts/{alertId} endpoint. Update an alert read status
 */
export declare function putAlertingAlert(
  client: GenesysPKCEClient,
  alertId: string,
  body: AlertingUnreadStatus,
  options?: putAlertingAlertOptions
): Promise<AlertingUnreadStatus>;

/** Options for {@link putAlertingRule}. */
export interface putAlertingRuleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putAlertingRule calls the PUT /api/v2/alerting/rules/{ruleId} endpoint. Update a rule
 */
export declare function putAlertingRule(
  client: GenesysPKCEClient,
  ruleId: string,
  body: ModifiableRuleProperties,
  options?: putAlertingRuleOptions
): Promise<CommonRule>;

