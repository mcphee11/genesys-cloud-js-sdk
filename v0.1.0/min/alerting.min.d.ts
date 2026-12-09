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
  locale?: string;
  notificationTypes: string[];
  recipient: string;
}

export interface AlertRequest {
  dateEnd?: string;
  dateStart?: string;
  type: "Mute" | "Snooze" | "Unread" | "Close";
  unread?: UnreadFields;
  validRequest?: boolean;
}

export interface AlertRuleProperties {
  id?: string;
  name?: string;
  type: "ConversationMetrics" | "UserPresence" | "WorkforceManagement" | "OperationalConsole" | "Anomaly" | "Unknown";
}

export interface AlertSummary {
  anomalyEvent?: AnomalyEventSummary;
  conversation?: AddressableEntityRef;
  entities: AlertSummaryEntity[];
  entitiesAreTeamMembers: boolean;
  metricType: "Interval" | "Instance";
}

export interface AlertSummaryEntity {
  alerting: boolean;
  entityType: "User" | "Group" | "Queue" | "Team" | "TeamMembers" | "Organization";
  group?: AddressableEntityRef;
  queue?: AddressableEntityRef;
  team?: AddressableEntityRef;
  user?: AddressableEntityRef;
}

export interface AlertingUnreadStatus {
  unread: boolean;
}

export interface AnomalyEventSummary {
  actualValue: number;
  anomalyScore: number;
  expectedValue: number;
  mediaType: "Voice" | "Chat" | "Email" | "Callback" | "Message";
  metricName: string;
  metricValueType: "Count" | "Min" | "Timer" | "Max" | "Percentage" | "Average" | "Observation";
  queueName: string;
}

export interface BulkError {
  code?: string;
  message?: string;
}

export interface BulkResponse {
  errorCount?: number;
  errorIndexes?: number[];
  results?: BulkResult[];
}

export interface BulkResult {
  entity?: Record<string, unknown>;
  error?: BulkError;
}

export interface CommonAlert {
  active: boolean;
  alertSummary?: AlertSummary;
  conditions: CommonRuleConditions;
  conversationId?: string;
  dateEnd?: string;
  dateMutedUntil: string;
  dateSnoozedUntil: string;
  dateStart: string;
  id?: string;
  muted: boolean;
  name?: string;
  notifications: AlertNotification[];
  rule: AlertRuleProperties;
  ruleUri?: string;
  selfUri?: string;
  snoozed: boolean;
  unread: boolean;
  user: UserReference;
  waitBetweenNotificationMs: number;
}

export interface CommonAlertBulkUpdateRequest {
  alertIds: string[];
  muteSnooze?: MuteSnoozeFields;
  type: "Mute" | "Snooze" | "Unread" | "Close";
  unread?: UnreadFields;
}

export interface CommonAllAlertUpdateRequest {
  type: "Mute" | "Snooze" | "Unread" | "Close";
  unread?: UnreadFields;
}

export interface CommonRule {
  conditions?: CommonRuleConditions;
  dateCreated?: string;
  dateEndMute?: string;
  dateLastModified?: string;
  dateStartMute?: string;
  description?: string;
  enabled?: boolean;
  id?: string;
  inAlarm?: boolean;
  muted?: boolean;
  name: string;
  notifications?: AlertNotification[];
  selfUri?: string;
  sendExitingAlarmNotifications?: boolean;
  type: "ConversationMetrics" | "UserPresence" | "WorkforceManagement" | "OperationalConsole" | "Anomaly" | "Unknown";
  user?: UserReference;
  version?: number;
  waitBetweenNotificationMs?: number;
}

export interface CommonRuleBulkDeleteRequest {
  ruleIds: string[];
}

export interface CommonRuleBulkUpdateNotificationsRequest {
  properties?: ModifiableRuleProperties;
  ruleIds: string[];
  typesToAdd?: string[];
  typesToRemove?: string[];
}

export interface CommonRuleConditions {
  clauses?: CommonRuleConditions[];
  id?: string;
  predicates: CommonRulePredicate[];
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
  characteristic?: "Deviation" | "Score" | "Unknown";
  comparisonOperator: "Gt" | "Gte" | "Lt" | "Lte" | "Eq" | "Ne";
  entity: CommonRulePredicateEntity;
  mediaType?: "Voice" | "Chat" | "Email" | "Callback" | "Message";
  metric: string;
  metricType: "Interval" | "Instance";
  metricValueType: "Count" | "Min" | "Timer" | "Max" | "Percentage" | "Average" | "Observation";
  status?: string;
  topic?: string;
  value: number;
}

export interface CommonRulePredicateEntity {
  entityType: "User" | "Group" | "Queue" | "Team" | "TeamMembers" | "Organization";
  group?: AddressableEntityRef;
  queue?: AddressableEntityRef;
  team?: AddressableEntityRef;
  user?: AddressableEntityRef;
}

export interface Empty {
}

export interface GetAlertQuery {
  alertStatus?: "Active" | "Inactive" | "All";
  pageNumber?: number;
  pageSize?: number;
  queryType: "Info" | "Count";
  ruleType: "Conversation" | "Presence" | "WorkforceManagement" | "OperationalConsole" | "Anomaly" | "All";
  sortBy?: "Name" | "DateStart";
  sortOrder?: "Asc" | "Desc";
  viewedStatus?: "Unread" | "Read" | "All";
}

export interface GetRulesQuery {
  enabledType?: "Enabled" | "Disabled" | "All";
  nameSearchType?: "Exact" | "Contains" | "Unknown";
  pageNumber?: number;
  pageSize?: number;
  queryType: "Info" | "Count";
  ruleName?: string;
  ruleType: "Conversation" | "Presence" | "WorkforceManagement" | "OperationalConsole" | "Anomaly" | "All";
  sortBy?: "Name" | "DateCreated";
  sortOrder?: "Asc" | "Desc";
}

export interface ModifiableRuleProperties {
  conditions?: CommonRuleConditions;
  dateEndMute?: string;
  dateStartMute?: string;
  description?: string;
  enabled?: boolean;
  id?: string;
  muted?: boolean;
  name: string;
  notifications?: AlertNotification[];
  selfUri?: string;
  sendExitingAlarmNotifications?: boolean;
  waitBetweenNotificationMs?: number;
}

export interface MuteSnoozeFields {
  dateEnd: string;
  dateStart: string;
}

export interface UnreadFields {
  state: boolean;
}

export interface UserReference {
  id?: string;
  selfUri?: string;
}

export interface deleteAlertingAlertOptions {
  signal?: AbortSignal;
}
export declare function deleteAlertingAlert(
  client: GenesysPKCEClient,
  alertId: string,
  options?: deleteAlertingAlertOptions
): Promise<void>;

export interface deleteAlertingAlertsAllOptions {
  signal?: AbortSignal;
}
export declare function deleteAlertingAlertsAll(
  client: GenesysPKCEClient,
  options?: deleteAlertingAlertsAllOptions
): Promise<Empty>;

export interface deleteAlertingRuleOptions {
  signal?: AbortSignal;
}
export declare function deleteAlertingRule(
  client: GenesysPKCEClient,
  ruleId: string,
  options?: deleteAlertingRuleOptions
): Promise<void>;

export interface getAlertingAlertOptions {
  signal?: AbortSignal;
}
export declare function getAlertingAlert(
  client: GenesysPKCEClient,
  alertId: string,
  options?: getAlertingAlertOptions
): Promise<CommonAlert>;

export interface getAlertingRuleOptions {
  signal?: AbortSignal;
}
export declare function getAlertingRule(
  client: GenesysPKCEClient,
  ruleId: string,
  options?: getAlertingRuleOptions
): Promise<CommonRule>;

export interface patchAlertingAlertOptions {
  signal?: AbortSignal;
}
export declare function patchAlertingAlert(
  client: GenesysPKCEClient,
  alertId: string,
  body: AlertRequest,
  options?: patchAlertingAlertOptions
): Promise<CommonAlert>;

export interface patchAlertingAlertsAllOptions {
  signal?: AbortSignal;
}
export declare function patchAlertingAlertsAll(
  client: GenesysPKCEClient,
  body: CommonAllAlertUpdateRequest,
  options?: patchAlertingAlertsAllOptions
): Promise<Empty>;

export interface patchAlertingAlertsBulkOptions {
  signal?: AbortSignal;
}
export declare function patchAlertingAlertsBulk(
  client: GenesysPKCEClient,
  body: CommonAlertBulkUpdateRequest,
  options?: patchAlertingAlertsBulkOptions
): Promise<BulkResponse>;

export interface patchAlertingRulesBulkOptions {
  signal?: AbortSignal;
}
export declare function patchAlertingRulesBulk(
  client: GenesysPKCEClient,
  body: CommonRuleBulkUpdateNotificationsRequest,
  options?: patchAlertingRulesBulkOptions
): Promise<BulkResponse>;

export interface postAlertingAlertsQueryOptions {
  signal?: AbortSignal;
}
export declare function postAlertingAlertsQuery(
  client: GenesysPKCEClient,
  body: GetAlertQuery,
  options?: postAlertingAlertsQueryOptions
): Promise<AlertListing>;

export interface postAlertingRulesOptions {
  signal?: AbortSignal;
}
export declare function postAlertingRules(
  client: GenesysPKCEClient,
  body: CommonRule,
  options?: postAlertingRulesOptions
): Promise<CommonRule>;

export interface postAlertingRulesBulkRemoveOptions {
  signal?: AbortSignal;
}
export declare function postAlertingRulesBulkRemove(
  client: GenesysPKCEClient,
  body: CommonRuleBulkDeleteRequest,
  options?: postAlertingRulesBulkRemoveOptions
): Promise<BulkResponse>;

export interface postAlertingRulesQueryOptions {
  signal?: AbortSignal;
}
export declare function postAlertingRulesQuery(
  client: GenesysPKCEClient,
  body: GetRulesQuery,
  options?: postAlertingRulesQueryOptions
): Promise<CommonRuleContainer>;

export interface putAlertingAlertOptions {
  signal?: AbortSignal;
}
export declare function putAlertingAlert(
  client: GenesysPKCEClient,
  alertId: string,
  body: AlertingUnreadStatus,
  options?: putAlertingAlertOptions
): Promise<AlertingUnreadStatus>;

export interface putAlertingRuleOptions {
  signal?: AbortSignal;
}
export declare function putAlertingRule(
  client: GenesysPKCEClient,
  ruleId: string,
  body: ModifiableRuleProperties,
  options?: putAlertingRuleOptions
): Promise<CommonRule>;

