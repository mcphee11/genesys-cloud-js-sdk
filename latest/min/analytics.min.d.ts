import type { GenesysPKCEClient } from './client.min.js';

export interface ActionAggregateDataContainer {
  data?: StatisticalResponse[];
  group?: Record<string, string>;
}

export interface ActionAggregateQueryClause {
  predicates: ActionAggregateQueryPredicate[];
  type: "and" | "or";
}

export interface ActionAggregateQueryFilter {
  clauses?: ActionAggregateQueryClause[];
  predicates?: ActionAggregateQueryPredicate[];
  type: "and" | "or";
}

export interface ActionAggregateQueryPredicate {
  dimension?: "actionCategory" | "actionId" | "actionName" | "correlationId" | "errorType" | "integrationId" | "integrationName" | "responseStatus";
  operator?: "matches" | "exists" | "notExists";
  range?: NumericRange;
  type?: "dimension" | "property" | "metric";
  value?: string;
}

export interface ActionAggregateQueryResponse {
  results?: ActionAggregateDataContainer[];
}

export interface ActionAggregationQuery {
  alternateTimeDimension?: "eventTime";
  filter?: ActionAggregateQueryFilter;
  flattenMultivaluedDimensions?: boolean;
  granularity?: string;
  groupBy?: string[];
  interval: string;
  metrics: string[];
  timeZone?: string;
  views?: ActionAggregationView[];
}

export interface ActionAggregationView {
  function: "rangeBound";
  name: string;
  range?: AggregationRange;
  target: "tTotalExecution";
}

export interface ActionAsyncAggregateQueryResponse {
  cursor?: string;
  results?: ActionAggregateDataContainer[];
}

export interface ActionAsyncAggregationQuery {
  alternateTimeDimension?: "eventTime";
  filter?: ActionAggregateQueryFilter;
  flattenMultivaluedDimensions?: boolean;
  granularity?: string;
  groupBy?: string[];
  interval: string;
  metrics: string[];
  pageSize?: number;
  timeZone?: string;
  views?: ActionAggregationView[];
}

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface AgentCopilotAggregateDataContainer {
  data?: StatisticalResponse[];
  group?: Record<string, string>;
}

export interface AgentCopilotAggregateQueryClause {
  predicates: AgentCopilotAggregateQueryPredicate[];
  type: "and" | "or";
}

export interface AgentCopilotAggregateQueryFilter {
  clauses?: AgentCopilotAggregateQueryClause[];
  predicates?: AgentCopilotAggregateQueryPredicate[];
  type: "and" | "or";
}

export interface AgentCopilotAggregateQueryPredicate {
  dimension?: string;
  operator?: "matches" | "exists" | "notExists";
  range?: NumericRange;
  type?: "dimension" | "property" | "metric";
  value?: string;
}

export interface AgentCopilotAggregateQueryResponse {
  results?: AgentCopilotAggregateDataContainer[];
}

export interface AgentCopilotAggregationQuery {
  alternateTimeDimension?: "eventTime";
  filter?: AgentCopilotAggregateQueryFilter;
  flattenMultivaluedDimensions?: boolean;
  granularity?: string;
  groupBy?: string[];
  interval: string;
  limit?: number;
  metrics: string[];
  queryType?: "bottomN" | "groupBy" | "topN";
  sortMetric?: AgentCopilotAggregationSort;
  timeZone?: string;
  views?: AgentCopilotAggregationView[];
}

export interface AgentCopilotAggregationSort {
  function: "average" | "count" | "max" | "min" | "sum";
  name: "nCannedResponseSuggestions" | "nDistinctConversations" | "nDistinctSuggestions" | "nKnowledgeAnswerSuggestions" | "nKnowledgeArticleSuggestions" | "nKnowledgeSearchSuggestions" | "nScriptSuggestions";
}

export interface AgentCopilotAggregationView {
  function: "rangeBound";
  name: string;
  range?: AggregationRange;
  target: "nCannedResponseSuggestions" | "nDistinctConversations" | "nDistinctSuggestions" | "nKnowledgeAnswerSuggestions" | "nKnowledgeArticleSuggestions" | "nKnowledgeSearchSuggestions" | "nScriptSuggestions";
}

export interface AgentCopilotAsyncAggregateQueryResponse {
  cursor?: string;
  results?: AgentCopilotAggregateDataContainer[];
}

export interface AgentCopilotAsyncAggregationQuery {
  alternateTimeDimension?: "eventTime";
  filter?: AgentCopilotAggregateQueryFilter;
  flattenMultivaluedDimensions?: boolean;
  granularity?: string;
  groupBy?: string[];
  interval: string;
  limit?: number;
  metrics: string[];
  pageSize?: number;
  queryType?: "bottomN" | "groupBy" | "topN";
  sortMetric?: AgentCopilotAggregationSort;
  timeZone?: string;
  views?: AgentCopilotAggregationView[];
}

export interface AgentStateActivityCategoryCount {
  activityCategory?: "OnQueueWork" | "Break" | "Meal" | "Meeting" | "OffQueueWork" | "TimeOff" | "Training" | "Unavailable" | "Unscheduled" | "Unknown";
  count?: number;
}

export interface AgentStateAdherenceStateCount {
  adherenceState?: "InAdherence" | "OutOfAdherence" | "Unscheduled" | "Unknown" | "Ignored" | "Explained";
  count?: number;
}

export interface AgentStateAgentQueryClause {
  predicates: AgentStateAgentQueryPredicate[];
  type: "and" | "or";
}

export interface AgentStateAgentQueryPredicate {
  dimension: string;
  value: string;
}

export interface AgentStateCountsRequest {
  sessionFilter?: AgentStateSessionFilter;
  userFilter?: AgentStateUserFilter;
  workitemFilter?: AgentStateWorkitemFilter;
}

export interface AgentStateIsOutOfOfficeCount {
  count?: number;
  isOutOfOffice?: boolean;
}

export interface AgentStatePresenceCount {
  count?: number;
  organizationPresenceId?: string;
  systemPresence?: "UNKNOWN" | "AVAILABLE" | "AWAY" | "BUSY" | "OFFLINE" | "IDLE" | "ON_QUEUE" | "MEAL" | "TRAINING" | "MEETING" | "BREAK";
}

export interface AgentStateQueryRequest {
  sessionFilter?: AgentStateSessionFilter;
  sessionOrder?: "asc" | "desc";
  sessionOrderBy?: "segmentStart" | "sessionStart";
  userFilter?: AgentStateUserFilter;
  userOrder?: "asc" | "desc";
  userOrderBy?: string;
  workitemFilter?: AgentStateWorkitemFilter;
  workitemOrder?: "asc" | "desc";
  workitemOrderBy?: "dateDue" | "dateExpires" | "dateStatusChanged" | "priority" | "dateAssignmentStateChanged" | "dateCreated";
}

export interface AgentStateRoutingStatusCount {
  count?: number;
  routingStatus?: "UNKNOWN" | "OFF_QUEUE" | "IDLE" | "INTERACTING" | "NOT_RESPONDING" | "COMMUNICATING";
}

export interface AgentStateSegmentTypeCount {
  count?: number;
  segmentType?: string;
}

export interface AgentStateSessionFilter {
  clauses?: AgentStateSessionQueryClause[];
  predicates?: AgentStateSessionQueryPredicate[];
  type: "and" | "or";
}

export interface AgentStateSessionQueryClause {
  predicates: AgentStateSessionQueryPredicate[];
  type: "and" | "or";
}

export interface AgentStateSessionQueryPredicate {
  dimension: "mediaType" | "originatingDirection" | "requestedLanguageId" | "requestedRoutingSkillId" | "routedQueueId" | "segmentType";
  value: string;
}

export interface AgentStateUserFilter {
  clauses?: AgentStateAgentQueryClause[];
  predicates?: AgentStateAgentQueryPredicate[];
  type: "and" | "or";
}

export interface AgentStateWorkitemAssignmentStateCount {
  assignmentState?: string;
  count?: number;
}

export interface AgentStateWorkitemFilter {
  clauses?: AgentStateWorkitemQueryClause[];
  predicates?: AgentStateWorkitemQueryPredicate[];
  type: "and" | "or";
}

export interface AgentStateWorkitemQueryClause {
  predicates: AgentStateWorkitemQueryPredicate[];
  type: "and" | "or";
}

export interface AgentStateWorkitemQueryPredicate {
  dimension: "workitemId" | "queueId" | "divisionId" | "typeId" | "workbinId" | "statusId" | "statusCategory" | "assignmentState" | "priority";
  value: string;
}

export interface AgentStateWorkitemStatusCategoryCount {
  count?: number;
  statusCategory?: "Open" | "InProgress" | "Waiting" | "Closed" | "Unknown";
}

export interface AgenticVirtualAgentAggregateDataContainer {
  data?: StatisticalResponse[];
  group?: Record<string, string>;
}

export interface AgenticVirtualAgentAggregateQueryClause {
  predicates: AgenticVirtualAgentAggregateQueryPredicate[];
  type: "and" | "or";
}

export interface AgenticVirtualAgentAggregateQueryFilter {
  clauses?: AgenticVirtualAgentAggregateQueryClause[];
  predicates?: AgenticVirtualAgentAggregateQueryPredicate[];
  type: "and" | "or";
}

export interface AgenticVirtualAgentAggregateQueryPredicate {
  dimension?: string;
  operator?: "matches" | "exists" | "notExists";
  range?: NumericRange;
  type?: "dimension" | "property" | "metric";
  value?: string;
}

export interface AgenticVirtualAgentAggregateQueryResponse {
  results?: AgenticVirtualAgentAggregateDataContainer[];
}

export interface AgenticVirtualAgentAggregationQuery {
  alternateTimeDimension?: "eventTime";
  filter?: AgenticVirtualAgentAggregateQueryFilter;
  flattenMultivaluedDimensions?: boolean;
  granularity?: string;
  groupBy?: string[];
  interval: string;
  metrics: string[];
  timeZone?: string;
  views?: AgenticVirtualAgentAggregationView[];
}

export interface AgenticVirtualAgentAggregationView {
  function: "rangeBound";
  name: string;
  range?: AggregationRange;
  target: "nAgenticVirtualAgentTurns" | "tAgenticVirtualAgentSession" | "tAgenticVirtualAgentToolCall";
}

export interface AgenticVirtualAgentAsyncAggregateQueryResponse {
  cursor?: string;
  results?: AgenticVirtualAgentAggregateDataContainer[];
}

export interface AgenticVirtualAgentAsyncAggregationQuery {
  alternateTimeDimension?: "eventTime";
  filter?: AgenticVirtualAgentAggregateQueryFilter;
  flattenMultivaluedDimensions?: boolean;
  granularity?: string;
  groupBy?: string[];
  interval: string;
  metrics: string[];
  pageSize?: number;
  timeZone?: string;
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
  gte?: number;
  lt?: number;
}

export interface AggregationResult {
  count?: number;
  dimension?: string;
  metric?: string;
  results?: AggregationResultEntry[];
  type?: "termFrequency" | "numericRange";
}

export interface AggregationResultEntry {
  count?: number;
  gte?: number;
  lt?: number;
  value?: string;
}

export interface AnalyticsAgentGroup {
  agentGroupId?: string;
  agentGroupType?: "Group" | "SkillGroup" | "Team";
}

export interface AnalyticsAgentStateAgentResponse {
  actualActivityCategory?: "OnQueueWork" | "Break" | "Meal" | "Meeting" | "OffQueueWork" | "TimeOff" | "Training" | "Unavailable" | "Unscheduled" | "Unknown";
  adherenceDate?: string;
  adherenceImpact?: "Positive" | "Negative" | "Neutral" | "Unknown";
  adherenceState?: "InAdherence" | "OutOfAdherence" | "Unscheduled" | "Unknown" | "Ignored" | "Explained";
  businessUnitId?: string;
  divisionId?: string;
  isOutOfOffice?: boolean;
  managementUnitId?: string;
  managerId?: string;
  organizationPresenceId?: string;
  presenceDate?: string;
  routingStatus?: "UNKNOWN" | "OFF_QUEUE" | "IDLE" | "INTERACTING" | "NOT_RESPONDING" | "COMMUNICATING";
  routingStatusDate?: string;
  scheduledActivityCategory?: "OnQueueWork" | "Break" | "Meal" | "Meeting" | "OffQueueWork" | "TimeOff" | "Training" | "Unavailable" | "Unscheduled" | "Unknown";
  scheduledActivityCodeId?: string;
  sessionCount?: number;
  sessions?: AnalyticsAgentStateAgentSessionResult[];
  systemPresence?: "UNKNOWN" | "AVAILABLE" | "AWAY" | "BUSY" | "OFFLINE" | "IDLE" | "ON_QUEUE" | "MEAL" | "TRAINING" | "MEETING" | "BREAK";
  userId?: string;
  userName?: string;
  workitemCount?: number;
  workitems?: AnalyticsAgentStateAgentWorkitemResult[];
}

export interface AnalyticsAgentStateAgentSessionResult {
  conversationId?: string;
  mediaType?: "callback" | "chat" | "cobrowse" | "email" | "internalmessage" | "message" | "screenmonitoring" | "screenshare" | "unknown" | "video" | "voice";
  originatingDirection?: "inbound" | "outbound";
  requestedLanguageId?: string;
  requestedRoutingSkillIds?: string[];
  routedQueueId?: string;
  segmentStart?: string;
  segmentType?: string;
  sessionId?: string;
  sessionStart?: string;
}

export interface AnalyticsAgentStateAgentWorkitemResult {
  assignmentState?: string;
  dateAssignmentStateChanged?: string;
  dateCreated?: string;
  dateDue?: string;
  dateExpires?: string;
  dateStatusChanged?: string;
  divisionId?: string;
  id?: string;
  priority?: number;
  queueId?: string;
  statusCategory?: "Open" | "InProgress" | "Waiting" | "Closed" | "Unknown";
  statusId?: string;
  typeId?: string;
  workbinId?: string;
}

export interface AnalyticsAgentStateCountsResponse {
  actualActivityCategoryCounts?: AgentStateActivityCategoryCount[];
  adherenceStateCounts?: AgentStateAdherenceStateCount[];
  isOutOfOfficeCounts?: AgentStateIsOutOfOfficeCount[];
  presenceCounts?: AgentStatePresenceCount[];
  routingStatusCounts?: AgentStateRoutingStatusCount[];
  scheduledActivityCategoryCounts?: AgentStateActivityCategoryCount[];
  segmentCounts?: AgentStateSegmentTypeCount[];
  workitemAssignmentStateCounts?: AgentStateWorkitemAssignmentStateCount[];
  workitemStatusCategoryCounts?: AgentStateWorkitemStatusCategoryCount[];
}

export interface AnalyticsAgentStateQueryResponse {
  entities?: AnalyticsAgentStateAgentResponse[];
}

export interface AnalyticsConversation {
  accessAttributes?: string[];
  associatedConversationId?: string;
  conferenceStart?: string;
  consultationConversationIds?: string[];
  conversationEnd?: string;
  conversationId?: string;
  conversationInitiator?: string;
  conversationStart?: string;
  customerParticipation?: boolean;
  divisionIds?: string[];
  evaluations?: AnalyticsEvaluation[];
  externalTag?: string;
  inactivityTimeout?: string;
  knowledgeBaseIds?: string[];
  mediaStatsMinConversationMos?: number;
  mediaStatsMinConversationRFactor?: number;
  originatingDirection?: "inbound" | "outbound";
  originatingSocialMediaPublic?: boolean;
  participants?: AnalyticsParticipant[];
  resolutions?: AnalyticsResolution[];
  selfServed?: boolean;
  surveys?: AnalyticsSurvey[];
}

export interface AnalyticsConversationAsyncQueryResponse {
  conversations?: AnalyticsConversation[];
  cursor?: string;
  dataAvailabilityDate?: string;
}

export interface AnalyticsConversationQueryResponse {
  aggregations?: AggregationResult[];
  conversations?: AnalyticsConversationWithoutAttributes[];
  totalHits?: number;
}

export interface AnalyticsConversationSegment {
  audioMuted?: boolean;
  conference?: boolean;
  destinationConversationId?: string;
  destinationSessionId?: string;
  disconnectType?: string;
  errorCode?: string;
  groupId?: string;
  properties?: AnalyticsProperty[];
  q850ResponseCodes?: number[];
  queueId?: string;
  requestedLanguageId?: string;
  requestedRoutingSkillIds?: string[];
  requestedRoutingUserIds?: string[];
  scoredAgents?: AnalyticsScoredAgent[];
  segmentEnd?: string;
  segmentStart?: string;
  segmentType?: string;
  sipResponseCodes?: number[];
  sourceConversationId?: string;
  sourceSessionId?: string;
  subject?: string;
  videoMuted?: boolean;
  wrapUpCode?: string;
  wrapUpNote?: string;
  wrapUpTags?: string[];
}

export interface AnalyticsConversationWithoutAttributes {
  accessAttributes?: string[];
  associatedConversationId?: string;
  conferenceStart?: string;
  consultationConversationIds?: string[];
  conversationEnd?: string;
  conversationId?: string;
  conversationInitiator?: string;
  conversationStart?: string;
  customerParticipation?: boolean;
  divisionIds?: string[];
  evaluations?: AnalyticsEvaluation[];
  externalTag?: string;
  inactivityTimeout?: string;
  knowledgeBaseIds?: string[];
  mediaStatsMinConversationMos?: number;
  mediaStatsMinConversationRFactor?: number;
  originatingDirection?: "inbound" | "outbound";
  originatingSocialMediaPublic?: boolean;
  participants?: AnalyticsParticipantWithoutAttributes[];
  resolutions?: AnalyticsResolution[];
  selfServed?: boolean;
  surveys?: AnalyticsSurvey[];
}

export interface AnalyticsConversationWithoutAttributesMultiGetResponse {
  conversations?: AnalyticsConversationWithoutAttributes[];
}

export interface AnalyticsDataRetentionResponse {
  dateCreated?: string;
  dateModified?: string;
  retentionDays?: number;
}

export interface AnalyticsEvaluation {
  assigneeApplicable?: boolean;
  assigneeId?: string;
  calibrationId?: string;
  contextId?: string;
  deleted?: boolean;
  evaluationId?: string;
  evaluationStatus?: "Finished" | "InProgress" | "InReview" | "Pending" | "Retracted";
  evaluatorId?: string;
  eventTime?: string;
  formId?: string;
  formName?: string;
  oTotalCriticalScore?: number;
  oTotalScore?: number;
  queueId?: string;
  released?: boolean;
  rescored?: boolean;
  systemSubmitted?: boolean;
  userId?: string;
}

export interface AnalyticsFlow {
  endingLanguage?: string;
  entryReason?: string;
  entryType?: "agent" | "direct" | "dnis" | "flow" | "outbound";
  exitReason?: string;
  flowId?: string;
  flowName?: string;
  flowType?: string;
  flowVersion?: string;
  issuedCallback?: boolean;
  outcomes?: AnalyticsFlowOutcome[];
  recognitionFailureReason?: string;
  startingLanguage?: string;
  transferTargetAddress?: string;
  transferTargetName?: string;
  transferType?: string;
}

export interface AnalyticsFlowOutcome {
  flowOutcome?: string;
  flowOutcomeEndTimestamp?: string;
  flowOutcomeId?: string;
  flowOutcomeStartTimestamp?: string;
  flowOutcomeValue?: string;
}

export interface AnalyticsMediaEndpointStat {
  codecs?: string[];
  discardedPackets?: number;
  duplicatePackets?: number;
  eventTime?: string;
  invalidPackets?: number;
  maxLatencyMs?: number;
  minMos?: number;
  minRFactor?: number;
  overrunPackets?: number;
  receivedPackets?: number;
  underrunPackets?: number;
}

export interface AnalyticsParticipant {
  attributes?: Record<string, string>;
  externalContactId?: string;
  externalOrganizationId?: string;
  flaggedReason?: "general";
  participantId?: string;
  participantName?: string;
  purpose?: string;
  screenRecording?: boolean;
  sessions?: AnalyticsSession[];
  teamId?: string;
  userId?: string;
}

export interface AnalyticsParticipantWithoutAttributes {
  externalContactId?: string;
  externalOrganizationId?: string;
  flaggedReason?: "general";
  participantId?: string;
  participantName?: string;
  purpose?: string;
  screenRecording?: boolean;
  sessions?: AnalyticsSession[];
  teamId?: string;
  userId?: string;
}

export interface AnalyticsProperty {
  property?: string;
  propertyType?: "bool" | "integer" | "real" | "date" | "string" | "uuid";
  value?: string;
}

export interface AnalyticsProposedAgent {
  agentRank?: number;
  proposedAgentId?: string;
}

export interface AnalyticsQueryAggregation {
  dimension?: string;
  metric?: string;
  ranges?: AggregationRange[];
  size?: number;
  type?: "termFrequency" | "numericRange";
}

export interface AnalyticsReportingSettings {
  myInteractionsPiiMaskingEnabled?: boolean;
  piiMaskingEnabled?: boolean;
  queueAgentAccessObfuscation?: boolean;
}

export interface AnalyticsResolution {
  eventTime?: string;
  nNextContactAvoided?: number;
  queueId?: string;
  userId?: string;
}

export interface AnalyticsRoutingStatusRecord {
  endTime?: string;
  routingStatus?: "OFF_QUEUE" | "IDLE" | "INTERACTING" | "NOT_RESPONDING" | "COMMUNICATING";
  startTime?: string;
}

export interface AnalyticsScoredAgent {
  agentScore?: number;
  scoredAgentId?: string;
}

export interface AnalyticsSession {
  activeSkillIds?: string[];
  acwSkipped?: boolean;
  addressFrom?: string;
  addressOther?: string;
  addressSelf?: string;
  addressTo?: string;
  agentAssistantId?: string;
  agentBullseyeRing?: number;
  agentGroups?: AnalyticsAgentGroup[];
  agentOwned?: boolean;
  ani?: string;
  assignerId?: string;
  authenticated?: boolean;
  bargedParticipantId?: string;
  bcc?: string[];
  callbackNumbers?: string[];
  callbackScheduledTime?: string;
  callbackUserName?: string;
  cc?: string[];
  cleared?: boolean;
  coachedParticipantId?: string;
  cobrowseRole?: string;
  cobrowseRoomId?: string;
  deliveryPushed?: boolean;
  deliveryStatus?: "DeliveryFailed" | "DeliveryPushed" | "DeliverySuccess" | "Failed" | "Published" | "Queued" | "Read" | "Received" | "Sent";
  deliveryStatusChangeDate?: string;
  destinationAddresses?: string[];
  detectedSpeechEnd?: string;
  detectedSpeechStart?: string;
  direction?: "inbound" | "outbound";
  dispositionAnalyzer?: string;
  dispositionName?: string;
  dnis?: string;
  edgeId?: string;
  eligibleAgentCounts?: number[];
  engagementSource?: string;
  errorCodeDescription?: string;
  extendedDeliveryStatus?: string;
  flow?: AnalyticsFlow;
  flowInType?: string;
  flowOutType?: string;
  journeyActionId?: string;
  journeyActionMapId?: string;
  journeyActionMapVersion?: number;
  journeyCustomerId?: string;
  journeyCustomerIdType?: string;
  journeyCustomerSessionId?: string;
  journeyCustomerSessionIdType?: string;
  mediaBridgeId?: string;
  mediaCount?: number;
  mediaEndpointStats?: AnalyticsMediaEndpointStat[];
  mediaType?: "callback" | "chat" | "cobrowse" | "email" | "internalmessage" | "message" | "screenmonitoring" | "screenshare" | "unknown" | "video" | "voice";
  messageType?: string;
  metrics?: AnalyticsSessionMetric[];
  monitoredParticipantId?: string;
  outboundCampaignId?: string;
  outboundContactId?: string;
  outboundContactListId?: string;
  peerId?: string;
  proposedAgents?: AnalyticsProposedAgent[];
  protocolCallId?: string;
  provider?: string;
  recording?: boolean;
  remote?: string;
  remoteNameDisplayable?: string;
  removedSkillIds?: string[];
  requestedRoutings?: string[];
  roomId?: string;
  routingRing?: number;
  routingRule?: string;
  routingRuleType?: "Bullseye" | "Conditional" | "Predictive" | "Preferred";
  screenMonitoredUserId?: string;
  screenShareAddressSelf?: string;
  screenShareRoomId?: string;
  scriptId?: string;
  segments?: AnalyticsConversationSegment[];
  selectedAgentId?: string;
  selectedAgentRank?: number;
  sessionDnis?: string;
  sessionId?: string;
  sharingScreen?: boolean;
  skillExpressionId?: string;
  skipEnabled?: boolean;
  snippetRecording?: boolean;
  timeoutSeconds?: number;
  usedRouting?: "Bullseye" | "Conditional" | "Direct" | "Last" | "Manual" | "Predictive" | "Preferred" | "Standard" | "Vip";
  videoAddressSelf?: string;
  videoRoomId?: string;
  waitingInteractionCounts?: number[];
}

export interface AnalyticsSessionMetric {
  emitDate?: string;
  name?: string;
  value?: number;
}

export interface AnalyticsSurvey {
  eventTime?: string;
  oSurveyTotalScore?: number;
  queueId?: string;
  surveyCompletedDate?: string;
  surveyFormContextId?: string;
  surveyFormId?: string;
  surveyFormName?: string;
  surveyId?: string;
  surveyPartialResponse?: boolean;
  surveyPromoterScore?: number;
  surveyStatus?: string;
  surveyType?: "Web" | "Voice" | "Message";
  userId?: string;
}

export interface AnalyticsUserDetail {
  primaryPresence?: AnalyticsUserPresenceRecord[];
  routingStatus?: AnalyticsRoutingStatusRecord[];
  userId?: string;
}

export interface AnalyticsUserDetailsAsyncQueryResponse {
  cursor?: string;
  dataAvailabilityDate?: string;
  userDetails?: AnalyticsUserDetail[];
}

export interface AnalyticsUserDetailsQueryResponse {
  aggregations?: AggregationResult[];
  totalHits?: number;
  userDetails?: AnalyticsUserDetail[];
}

export interface AnalyticsUserPresenceRecord {
  endTime?: string;
  organizationPresenceId?: string;
  startTime?: string;
  systemPresence?: "AVAILABLE" | "AWAY" | "BUSY" | "OFFLINE" | "IDLE" | "ON_QUEUE" | "MEAL" | "TRAINING" | "MEETING" | "BREAK";
}

export interface AsyncConversationQuery {
  conversationFilters?: ConversationDetailQueryFilter[];
  evaluationFilters?: EvaluationDetailQueryFilter[];
  interval: string;
  limit?: number;
  order?: "asc" | "desc" | "unordered";
  orderBy?: "conversationStart" | "conversationEnd" | "segmentStart" | "segmentEnd";
  resolutionFilters?: ResolutionDetailQueryFilter[];
  segmentFilters?: SegmentDetailQueryFilter[];
  startOfDayIntervalMatching?: boolean;
  surveyFilters?: SurveyDetailQueryFilter[];
}

export interface AsyncQueryResponse {
  jobId?: string;
}

export interface AsyncQueryStatus {
  completionDate?: string;
  errorMessage?: string;
  expirationDate?: string;
  state?: "QUEUED" | "PENDING" | "FAILED" | "CANCELLED" | "FULFILLED" | "EXPIRED";
  submissionDate?: string;
}

export interface AsyncUserDetailsQuery {
  interval: string;
  limit?: number;
  order?: "asc" | "desc" | "unordered";
  presenceFilters?: PresenceDetailQueryFilter[];
  routingStatusFilters?: RoutingStatusDetailQueryFilter[];
  userFilters?: UserDetailQueryFilter[];
}

export interface BotAggregateDataContainer {
  data?: StatisticalResponse[];
  group?: Record<string, string>;
}

export interface BotAggregateQueryClause {
  predicates: BotAggregateQueryPredicate[];
  type: "and" | "or";
}

export interface BotAggregateQueryFilter {
  clauses?: BotAggregateQueryClause[];
  predicates?: BotAggregateQueryPredicate[];
  type: "and" | "or";
}

export interface BotAggregateQueryPredicate {
  dimension?: string;
  operator?: "matches" | "exists" | "notExists";
  range?: NumericRange;
  type?: "dimension" | "property" | "metric";
  value?: string;
}

export interface BotAggregateQueryResponse {
  results?: BotAggregateDataContainer[];
}

export interface BotAggregationQuery {
  alternateTimeDimension?: "eventTime";
  filter?: BotAggregateQueryFilter;
  flattenMultivaluedDimensions?: boolean;
  granularity?: string;
  groupBy?: string[];
  interval: string;
  limit?: number;
  metrics: string[];
  queryType?: "bottomN" | "groupBy" | "topN";
  sortMetric?: BotAggregationSort;
  timeZone?: string;
  views?: BotAggregationView[];
}

export interface BotAggregationSort {
  function: "average" | "count" | "max" | "min" | "sum";
  name: string;
}

export interface BotAggregationView {
  function: "rangeBound";
  name: string;
  range?: AggregationRange;
  target: string;
}

export interface BotAsyncAggregateQueryResponse {
  cursor?: string;
  results?: BotAggregateDataContainer[];
}

export interface BotAsyncAggregationQuery {
  alternateTimeDimension?: "eventTime";
  filter?: BotAggregateQueryFilter;
  flattenMultivaluedDimensions?: boolean;
  granularity?: string;
  groupBy?: string[];
  interval: string;
  limit?: number;
  metrics: string[];
  pageSize?: number;
  queryType?: "bottomN" | "groupBy" | "topN";
  sortMetric?: BotAggregationSort;
  timeZone?: string;
  views?: BotAggregationView[];
}

export interface BotChannel {
  inputModes: string[];
  name: "Chat" | "Call" | "Messaging";
  outputModes: string[];
  userAgent: TextBotUserAgent;
}

export interface BotFlowSession {
  botResult?: string;
  botResultCategory?: "Unknown" | "UserExit" | "BotExit" | "Error" | "RecognitionFailure" | "UserDisconnect" | "BotDisconnect" | "SessionExpired" | "Transfer";
  channel?: BotChannel;
  conversation?: AddressableEntityRef;
  dateCompleted?: string;
  dateCreated?: string;
  endLanguage?: string;
  flow?: Entity;
  id?: string;
  language?: string;
}

export interface CaseManagementAggregateDataContainer {
  data?: StatisticalResponse[];
  group?: Record<string, string>;
}

export interface CaseManagementAggregateQueryClause {
  predicates: CaseManagementAggregateQueryPredicate[];
  type: "and" | "or";
}

export interface CaseManagementAggregateQueryFilter {
  clauses?: CaseManagementAggregateQueryClause[];
  predicates?: CaseManagementAggregateQueryPredicate[];
  type: "and" | "or";
}

export interface CaseManagementAggregateQueryPredicate {
  dimension?: "associationType" | "caseId" | "caseplanId" | "conversationId" | "customerIntentId" | "divisionId" | "ownerId" | "priority" | "stageId" | "status" | "stepId" | "workitemId";
  operator?: "matches" | "exists" | "notExists";
  range?: NumericRange;
  type?: "dimension" | "property" | "metric";
  value?: string;
}

export interface CaseManagementAggregateQueryResponse {
  results?: CaseManagementAggregateDataContainer[];
}

export interface CaseManagementAggregationQuery {
  alternateTimeDimension?: "eventTime";
  filter?: CaseManagementAggregateQueryFilter;
  flattenMultivaluedDimensions?: boolean;
  granularity?: string;
  groupBy?: string[];
  interval: string;
  metrics: string[];
  timeZone?: string;
  views?: CaseManagementAggregationView[];
}

export interface CaseManagementAggregationView {
  function: "rangeBound";
  name: string;
  range?: AggregationRange;
  target: "nCaseAssociationsCreated" | "nCasesDeleted" | "nCasesOpened" | "nCasesOverSla" | "nCasesPurged" | "nCasesStatusChanged" | "nCasesTerminated" | "oCasesServiceLevel" | "tCasesResolved" | "tCasesStatus";
}

export interface CaseManagementAsyncAggregateQueryResponse {
  cursor?: string;
  results?: CaseManagementAggregateDataContainer[];
}

export interface CaseManagementAsyncAggregationQuery {
  alternateTimeDimension?: "eventTime";
  filter?: CaseManagementAggregateQueryFilter;
  flattenMultivaluedDimensions?: boolean;
  granularity?: string;
  groupBy?: string[];
  interval: string;
  metrics: string[];
  pageSize?: number;
  timeZone?: string;
  views?: CaseManagementAggregationView[];
}

export interface ChartColumn {
  columnType?: "Default" | "Topic" | "SecondaryStatus" | "CustomCalculation";
  id?: string;
}

export interface ConversationActivityData {
  data?: ConversationActivityMetricValue[];
  entities?: ConversationActivityEntityData[];
  group?: Record<string, string>;
  truncated?: boolean;
}

export interface ConversationActivityEntityData {
  activeRouting?: "Bullseye" | "Conditional" | "Direct" | "Last" | "Manual" | "Predictive" | "Preferred" | "Standard" | "Vip";
  activityDate: string;
  addressFrom?: string;
  addressTo?: string;
  ani?: string;
  conversationId?: string;
  convertedFrom?: string;
  convertedTo?: string;
  direction?: "inbound" | "outbound";
  dnis?: string;
  mediaType?: "callback" | "chat" | "cobrowse" | "email" | "internalmessage" | "message" | "screenmonitoring" | "screenshare" | "unknown" | "video" | "voice";
  metric?: "oAlerting" | "oInteracting" | "oLongestInteracting" | "oLongestWaiting" | "oWaiting";
  participantName?: string;
  queueId?: string;
  requestedLanguageId?: string;
  requestedRoutingSkillIds?: string[];
  requestedRoutings?: string[];
  routingPriority?: number;
  scoredAgents?: ConversationActivityScoredAgent[];
  sessionId?: string;
  teamId?: string;
  usedRouting?: "Bullseye" | "Conditional" | "Direct" | "Last" | "Manual" | "Predictive" | "Preferred" | "Standard" | "Vip";
  userId?: string;
}

export interface ConversationActivityMetricValue {
  calculatedMetricValue?: number;
  count?: number;
  entityIds?: string[];
  metric?: "oAlerting" | "oInteracting" | "oLongestInteracting" | "oLongestWaiting" | "oWaiting";
  qualifier?: string;
}

export interface ConversationActivityQuery {
  filter?: ConversationActivityQueryFilter;
  groupBy: string[];
  metrics: ConversationActivityQueryMetric[];
  order?: "asc" | "desc" | "unordered";
}

export interface ConversationActivityQueryClause {
  predicates: ConversationActivityQueryPredicate[];
  type: "and" | "or";
}

export interface ConversationActivityQueryFilter {
  clauses?: ConversationActivityQueryClause[];
  predicates?: ConversationActivityQueryPredicate[];
  type: "and" | "or";
}

export interface ConversationActivityQueryMetric {
  details?: boolean;
  metric: "oAlerting" | "oInteracting" | "oLongestInteracting" | "oLongestWaiting" | "oWaiting";
}

export interface ConversationActivityQueryPredicate {
  dimension?: string;
  operator?: "matches" | "exists" | "notExists";
  type?: "dimension" | "property" | "metric";
  value?: string;
}

export interface ConversationActivityResponse {
  entityIdDimension?: string;
  results?: ConversationActivityData[];
}

export interface ConversationActivityScoredAgent {
  agentScore?: number;
  scoredAgentId?: string;
}

export interface ConversationAggregateDataContainer {
  data?: StatisticalResponse[];
  group?: Record<string, string>;
}

export interface ConversationAggregateQueryClause {
  predicates: ConversationAggregateQueryPredicate[];
  type: "and" | "or";
}

export interface ConversationAggregateQueryFilter {
  clauses?: ConversationAggregateQueryClause[];
  predicates?: ConversationAggregateQueryPredicate[];
  type: "and" | "or";
}

export interface ConversationAggregateQueryPredicate {
  dimension?: string;
  operator?: "matches" | "exists" | "notExists";
  range?: NumericRange;
  type?: "dimension" | "property" | "metric";
  value?: string;
}

export interface ConversationAggregateQueryResponse {
  results?: ConversationAggregateDataContainer[];
}

export interface ConversationAggregationQuery {
  alternateTimeDimension?: "eventTime";
  filter?: ConversationAggregateQueryFilter;
  flattenMultivaluedDimensions?: boolean;
  granularity?: string;
  groupBy?: string[];
  interval: string;
  limit?: number;
  metrics: string[];
  queryType?: "bottomN" | "groupBy" | "topN";
  sortMetric?: ConversationAggregationSort;
  timeZone?: string;
  views?: ConversationAggregationView[];
}

export interface ConversationAggregationSort {
  function: "average" | "count" | "max" | "min" | "sum";
  name: string;
}

export interface ConversationAggregationView {
  function: "rangeBound";
  name: string;
  range?: AggregationRange;
  target: string;
}

export interface ConversationAsyncAggregateQueryResponse {
  cursor?: string;
  results?: ConversationAggregateDataContainer[];
}

export interface ConversationAsyncAggregationQuery {
  alternateTimeDimension?: "eventTime";
  filter?: ConversationAggregateQueryFilter;
  flattenMultivaluedDimensions?: boolean;
  granularity?: string;
  groupBy?: string[];
  interval: string;
  limit?: number;
  metrics: string[];
  pageSize?: number;
  queryType?: "bottomN" | "groupBy" | "topN";
  sortMetric?: ConversationAggregationSort;
  timeZone?: string;
  views?: ConversationAggregationView[];
}

export interface ConversationDetailQueryClause {
  predicates: ConversationDetailQueryPredicate[];
  type: "and" | "or";
}

export interface ConversationDetailQueryFilter {
  clauses?: ConversationDetailQueryClause[];
  predicates?: ConversationDetailQueryPredicate[];
  type: "and" | "or";
}

export interface ConversationDetailQueryPredicate {
  dimension?: "accessAttribute" | "conversationEnd" | "conversationId" | "conversationInitiator" | "conversationStart" | "customerParticipation" | "divisionId" | "externalTag" | "mediaStatsMinConversationMos" | "originatingDirection" | "originatingSocialMediaPublic";
  metric?: string;
  operator?: "matches" | "exists" | "notExists";
  range?: NumericRange;
  type?: "dimension" | "property" | "metric";
  value?: string;
}

export interface ConversationProperties {
  filterWrapUpNotes?: boolean;
  isAcd?: boolean;
  isActive?: boolean;
  isCobrowse?: boolean;
  isFlagged?: boolean;
  isMonitored?: boolean;
  isPreferred?: boolean;
  isScreenMonitored?: boolean;
  isScreenshare?: boolean;
  isVoicemail?: boolean;
  isWaiting?: boolean;
  matchAll?: boolean;
}

export interface ConversationQuery {
  aggregations?: AnalyticsQueryAggregation[];
  conversationFilters?: ConversationDetailQueryFilter[];
  evaluationFilters?: EvaluationDetailQueryFilter[];
  interval: string;
  order?: "asc" | "desc" | "unordered";
  orderBy?: "conversationStart" | "conversationEnd" | "segmentStart" | "segmentEnd";
  paging?: PagingSpec;
  resolutionFilters?: ResolutionDetailQueryFilter[];
  segmentFilters?: SegmentDetailQueryFilter[];
  surveyFilters?: SurveyDetailQueryFilter[];
}

export interface CopilotAggregateDataContainer {
  data?: StatisticalResponse[];
  group?: Record<string, string>;
}

export interface CopilotAggregateQueryClause {
  predicates: CopilotAggregateQueryPredicate[];
  type: "and" | "or";
}

export interface CopilotAggregateQueryFilter {
  clauses?: CopilotAggregateQueryClause[];
  predicates?: CopilotAggregateQueryPredicate[];
  type: "and" | "or";
}

export interface CopilotAggregateQueryPredicate {
  dimension?: "agentId" | "divisionId" | "sessionId" | "toolId" | "toolStatus" | "toolType" | "userId";
  operator?: "matches" | "exists" | "notExists";
  range?: NumericRange;
  type?: "dimension" | "property" | "metric";
  value?: string;
}

export interface CopilotAggregateQueryResponse {
  results?: CopilotAggregateDataContainer[];
}

export interface CopilotAggregationQuery {
  alternateTimeDimension?: "eventTime";
  filter?: CopilotAggregateQueryFilter;
  flattenMultivaluedDimensions?: boolean;
  granularity?: string;
  groupBy?: string[];
  interval: string;
  metrics: string[];
  timeZone?: string;
  views?: CopilotAggregationView[];
}

export interface CopilotAggregationView {
  function: "rangeBound";
  name: string;
  range?: AggregationRange;
  target: "nCopilotMessages" | "nCopilotSessions" | "nCopilotToolInvocations" | "nCopilotUsers";
}

export interface CopilotAsyncAggregateQueryResponse {
  cursor?: string;
  results?: CopilotAggregateDataContainer[];
}

export interface CopilotAsyncAggregationQuery {
  alternateTimeDimension?: "eventTime";
  filter?: CopilotAggregateQueryFilter;
  flattenMultivaluedDimensions?: boolean;
  granularity?: string;
  groupBy?: string[];
  interval: string;
  metrics: string[];
  pageSize?: number;
  timeZone?: string;
  views?: CopilotAggregationView[];
}

export interface Cursors {
  after?: string;
  before?: string;
}

export interface DashboardConfiguration {
  columns?: number;
  createdBy?: AddressableEntityRef;
  dashboardsSharedWith?: DashboardsSharedWith;
  dateCreated: string;
  dateDeleted: string;
  dateModified: string;
  favorite?: boolean;
  id?: string;
  layoutType?: "Grid" | "Flow";
  name: string;
  publicDashboard?: boolean;
  restricted?: boolean;
  rows?: number;
  selfUri?: string;
  shared?: boolean;
  widgets: Widget[];
}

export interface DashboardConfigurationBulkRequest {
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
  dashboardConfigurationIds: string[];
  pageNumber?: number;
  pageSize?: number;
  sortBy?: "Asc" | "Desc";
}

export interface DashboardUser {
  dashboardCount?: number;
  id?: string;
  name?: string;
  publicDashboardCount?: number;
  selfUri?: string;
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
  teamIds?: string[];
  userIds?: string[];
}

export interface DataAvailabilityResponse {
  dataAvailabilityDate?: string;
}

export interface DataExtractionFileSchema {
  dataSchema?: string;
  dateCreated?: string;
  dateExpires?: string;
  id?: string;
}

export interface DataExtractionFileSchemaListing {
  enabledDataSchemas?: string[];
  entities?: DataExtractionFileSchema[];
  errors?: ErrorBody;
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface DataExtractionFileUrl {
  id?: string;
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
  files: string[];
}

export interface Entity {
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
  group?: Record<string, string>;
}

export interface EvaluationAggregateQueryClause {
  predicates: EvaluationAggregateQueryPredicate[];
  type: "and" | "or";
}

export interface EvaluationAggregateQueryFilter {
  clauses?: EvaluationAggregateQueryClause[];
  predicates?: EvaluationAggregateQueryPredicate[];
  type: "and" | "or";
}

export interface EvaluationAggregateQueryPredicate {
  dimension?: string;
  operator?: "matches" | "exists" | "notExists";
  range?: NumericRange;
  type?: "dimension" | "property" | "metric";
  value?: string;
}

export interface EvaluationAggregateQueryResponse {
  results?: EvaluationAggregateDataContainer[];
}

export interface EvaluationAggregationQuery {
  alternateTimeDimension?: "conversationStart" | "evaluationCreatedDate" | "evaluationReleaseDate" | "eventTime";
  filter?: EvaluationAggregateQueryFilter;
  flattenMultivaluedDimensions?: boolean;
  granularity?: string;
  groupBy?: string[];
  interval: string;
  metrics: string[];
  timeZone?: string;
  views?: EvaluationAggregationView[];
}

export interface EvaluationAggregationView {
  function: "rangeBound";
  name: string;
  range?: AggregationRange;
  target: "nEvaluations" | "nEvaluationsDeleted" | "nEvaluationsRescored" | "oTotalCriticalScore" | "oTotalScore";
}

export interface EvaluationAsyncAggregateQueryResponse {
  cursor?: string;
  results?: EvaluationAggregateDataContainer[];
}

export interface EvaluationAsyncAggregationQuery {
  alternateTimeDimension?: "conversationStart" | "evaluationCreatedDate" | "evaluationReleaseDate" | "eventTime";
  filter?: EvaluationAggregateQueryFilter;
  flattenMultivaluedDimensions?: boolean;
  granularity?: string;
  groupBy?: string[];
  interval: string;
  metrics: string[];
  pageSize?: number;
  timeZone?: string;
  views?: EvaluationAggregationView[];
}

export interface EvaluationDetailQueryClause {
  predicates: EvaluationDetailQueryPredicate[];
  type: "and" | "or";
}

export interface EvaluationDetailQueryFilter {
  clauses?: EvaluationDetailQueryClause[];
  predicates?: EvaluationDetailQueryPredicate[];
  type: "and" | "or";
}

export interface EvaluationDetailQueryPredicate {
  dimension?: string;
  metric?: "oTotalCriticalScore" | "oTotalScore";
  operator?: "matches" | "exists" | "notExists";
  range?: NumericRange;
  type?: "dimension" | "property" | "metric";
  value?: string;
}

export interface FlowActivityData {
  data?: FlowActivityMetricValue[];
  entities?: FlowActivityEntityData[];
  group?: Record<string, string>;
  truncated?: boolean;
}

export interface FlowActivityEntityData {
  activeRouting?: "Bullseye" | "Conditional" | "Direct" | "Last" | "Manual" | "Predictive" | "Preferred" | "Standard" | "Vip";
  activityDate: string;
  addressFrom?: string;
  addressTo?: string;
  ani?: string;
  conversationId?: string;
  convertedFrom?: string;
  convertedTo?: string;
  direction?: "inbound" | "outbound";
  dnis?: string;
  flowId?: string;
  flowType?: string;
  mediaType?: "callback" | "chat" | "cobrowse" | "email" | "internalmessage" | "message" | "screenmonitoring" | "screenshare" | "unknown" | "video" | "voice";
  metric?: "oFlow";
  participantName?: string;
  queueId?: string;
  requestedLanguageId?: string;
  requestedRoutingSkillIds?: string[];
  requestedRoutings?: string[];
  routingPriority?: number;
  scoredAgents?: FlowActivityScoredAgent[];
  sessionId?: string;
  teamId?: string;
  usedRouting?: "Bullseye" | "Conditional" | "Direct" | "Last" | "Manual" | "Predictive" | "Preferred" | "Standard" | "Vip";
  userId?: string;
}

export interface FlowActivityMetricValue {
  count?: number;
  entityIds?: string[];
  metric?: "oFlow";
  qualifier?: string;
}

export interface FlowActivityQuery {
  filter?: FlowActivityQueryFilter;
  groupBy: string[];
  metrics: FlowActivityQueryMetric[];
  order?: "asc" | "desc" | "unordered";
}

export interface FlowActivityQueryClause {
  predicates: FlowActivityQueryPredicate[];
  type: "and" | "or";
}

export interface FlowActivityQueryFilter {
  clauses?: FlowActivityQueryClause[];
  predicates?: FlowActivityQueryPredicate[];
  type: "and" | "or";
}

export interface FlowActivityQueryMetric {
  details?: boolean;
  metric: "oFlow";
}

export interface FlowActivityQueryPredicate {
  dimension?: string;
  operator?: "matches" | "exists" | "notExists";
  type?: "dimension" | "property" | "metric";
  value?: string;
}

export interface FlowActivityResponse {
  entityIdDimension?: string;
  results?: FlowActivityData[];
}

export interface FlowActivityScoredAgent {
  agentScore?: number;
  scoredAgentId?: string;
}

export interface FlowAggregateDataContainer {
  data?: StatisticalResponse[];
  group?: Record<string, string>;
}

export interface FlowAggregateQueryClause {
  predicates: FlowAggregateQueryPredicate[];
  type: "and" | "or";
}

export interface FlowAggregateQueryFilter {
  clauses?: FlowAggregateQueryClause[];
  predicates?: FlowAggregateQueryPredicate[];
  type: "and" | "or";
}

export interface FlowAggregateQueryPredicate {
  dimension?: string;
  operator?: "matches" | "exists" | "notExists";
  range?: NumericRange;
  type?: "dimension" | "property" | "metric";
  value?: string;
}

export interface FlowAggregateQueryResponse {
  results?: FlowAggregateDataContainer[];
}

export interface FlowAggregationQuery {
  alternateTimeDimension?: "eventTime";
  filter?: FlowAggregateQueryFilter;
  flattenMultivaluedDimensions?: boolean;
  granularity?: string;
  groupBy?: string[];
  interval: string;
  metrics: string[];
  timeZone?: string;
  views?: FlowAggregationView[];
}

export interface FlowAggregationView {
  function: "rangeBound";
  name: string;
  range?: AggregationRange;
  target: "nFlow" | "nFlowMilestone" | "nFlowOutcome" | "nFlowOutcomeFailed" | "oFlowMilestone" | "tFlow" | "tFlowDisconnect" | "tFlowExit" | "tFlowOutcome";
}

export interface FlowAsyncAggregateQueryResponse {
  cursor?: string;
  results?: FlowAggregateDataContainer[];
}

export interface FlowAsyncAggregationQuery {
  alternateTimeDimension?: "eventTime";
  filter?: FlowAggregateQueryFilter;
  flattenMultivaluedDimensions?: boolean;
  granularity?: string;
  groupBy?: string[];
  interval: string;
  metrics: string[];
  pageSize?: number;
  timeZone?: string;
  views?: FlowAggregationView[];
}

export interface FlowExecutionAggregateDataContainer {
  data?: StatisticalResponse[];
  group?: Record<string, string>;
}

export interface FlowExecutionAggregateQueryClause {
  predicates: FlowExecutionAggregateQueryPredicate[];
  type: "and" | "or";
}

export interface FlowExecutionAggregateQueryFilter {
  clauses?: FlowExecutionAggregateQueryClause[];
  predicates?: FlowExecutionAggregateQueryPredicate[];
  type: "and" | "or";
}

export interface FlowExecutionAggregateQueryPredicate {
  dimension?: "divisionId" | "flowId" | "flowObjectId" | "flowVersion";
  operator?: "matches" | "exists" | "notExists";
  range?: NumericRange;
  type?: "dimension" | "property" | "metric";
  value?: string;
}

export interface FlowExecutionAggregateQueryResponse {
  results?: FlowExecutionAggregateDataContainer[];
}

export interface FlowExecutionAggregationQuery {
  alternateTimeDimension?: "eventTime";
  filter?: FlowExecutionAggregateQueryFilter;
  flattenMultivaluedDimensions?: boolean;
  granularity?: string;
  groupBy?: string[];
  interval: string;
  metrics: string[];
  timeZone?: string;
  views?: FlowExecutionAggregationView[];
}

export interface FlowExecutionAggregationView {
  function: "rangeBound";
  name: string;
  range?: AggregationRange;
  target: "nFlowExecutions";
}

export interface FlowExecutionAsyncAggregateQueryResponse {
  cursor?: string;
  results?: FlowExecutionAggregateDataContainer[];
}

export interface FlowExecutionAsyncAggregationQuery {
  alternateTimeDimension?: "eventTime";
  filter?: FlowExecutionAggregateQueryFilter;
  flattenMultivaluedDimensions?: boolean;
  granularity?: string;
  groupBy?: string[];
  interval: string;
  metrics: string[];
  pageSize?: number;
  timeZone?: string;
  views?: FlowExecutionAggregationView[];
}

export interface FlowObservationDataContainer {
  data?: ObservationMetricData[];
  group?: Record<string, string>;
}

export interface FlowObservationQuery {
  detailMetrics?: string[];
  filter: FlowObservationQueryFilter;
  metrics: string[];
}

export interface FlowObservationQueryClause {
  predicates: FlowObservationQueryPredicate[];
  type: "and" | "or";
}

export interface FlowObservationQueryFilter {
  clauses?: FlowObservationQueryClause[];
  predicates?: FlowObservationQueryPredicate[];
  type: "and" | "or";
}

export interface FlowObservationQueryPredicate {
  dimension?: "flowId" | "mediaType";
  operator?: "matches" | "exists" | "notExists";
  range?: NumericRange;
  type?: "dimension" | "property" | "metric";
  value?: string;
}

export interface FlowObservationQueryResponse {
  results?: FlowObservationDataContainer[];
}

export interface JourneyAggregateDataContainer {
  data?: StatisticalResponse[];
  group?: Record<string, string>;
}

export interface JourneyAggregateQueryClause {
  predicates: JourneyAggregateQueryPredicate[];
  type: "and" | "or";
}

export interface JourneyAggregateQueryFilter {
  clauses?: JourneyAggregateQueryClause[];
  predicates?: JourneyAggregateQueryPredicate[];
  type: "and" | "or";
}

export interface JourneyAggregateQueryPredicate {
  dimension?: string;
  operator?: "matches" | "exists" | "notExists";
  range?: NumericRange;
  type?: "dimension" | "property" | "metric";
  value?: string;
}

export interface JourneyAggregateQueryResponse {
  results?: JourneyAggregateDataContainer[];
}

export interface JourneyAggregationQuery {
  alternateTimeDimension?: "eventTime";
  filter?: JourneyAggregateQueryFilter;
  flattenMultivaluedDimensions?: boolean;
  granularity?: string;
  groupBy?: string[];
  interval: string;
  metrics: string[];
  timeZone?: string;
  views?: JourneyAggregationView[];
}

export interface JourneyAggregationView {
  function: "rangeBound";
  name: string;
  range?: AggregationRange;
  target: string;
}

export interface JourneyAsyncAggregateQueryResponse {
  cursor?: string;
  results?: JourneyAggregateDataContainer[];
}

export interface JourneyAsyncAggregationQuery {
  alternateTimeDimension?: "eventTime";
  filter?: JourneyAggregateQueryFilter;
  flattenMultivaluedDimensions?: boolean;
  granularity?: string;
  groupBy?: string[];
  interval: string;
  metrics: string[];
  pageSize?: number;
  timeZone?: string;
  views?: JourneyAggregationView[];
}

export interface KnowledgeAggregateDataContainer {
  data?: StatisticalResponse[];
  group?: Record<string, string>;
}

export interface KnowledgeAggregateQueryClause {
  predicates: KnowledgeAggregateQueryPredicate[];
  type: "and" | "or";
}

export interface KnowledgeAggregateQueryFilter {
  clauses?: KnowledgeAggregateQueryClause[];
  predicates?: KnowledgeAggregateQueryPredicate[];
  type: "and" | "or";
}

export interface KnowledgeAggregateQueryPredicate {
  dimension?: string;
  operator?: "matches" | "exists" | "notExists";
  range?: NumericRange;
  type?: "dimension" | "property" | "metric";
  value?: string;
}

export interface KnowledgeAggregateQueryResponse {
  results?: KnowledgeAggregateDataContainer[];
}

export interface KnowledgeAggregationQuery {
  alternateTimeDimension?: "eventTime";
  filter?: KnowledgeAggregateQueryFilter;
  flattenMultivaluedDimensions?: boolean;
  granularity?: string;
  groupBy?: string[];
  interval: string;
  limit?: number;
  metrics: string[];
  queryType?: "bottomN" | "groupBy" | "topN";
  sortMetric?: KnowledgeAggregationSort;
  timeZone?: string;
  views?: KnowledgeAggregationView[];
}

export interface KnowledgeAggregationSort {
  function: "average" | "count" | "max" | "min" | "sum";
  name: string;
}

export interface KnowledgeAggregationView {
  function: "rangeBound";
  name: string;
  range?: AggregationRange;
  target: string;
}

export interface KnowledgeAsyncAggregateQueryResponse {
  cursor?: string;
  results?: KnowledgeAggregateDataContainer[];
}

export interface KnowledgeAsyncAggregationQuery {
  alternateTimeDimension?: "eventTime";
  filter?: KnowledgeAggregateQueryFilter;
  flattenMultivaluedDimensions?: boolean;
  granularity?: string;
  groupBy?: string[];
  interval: string;
  limit?: number;
  metrics: string[];
  pageSize?: number;
  queryType?: "bottomN" | "groupBy" | "topN";
  sortMetric?: KnowledgeAggregationSort;
  timeZone?: string;
  views?: KnowledgeAggregationView[];
}

export interface KnowledgeSource {
  confidence?: number;
  sourceName?: string;
  text?: string;
  url?: string;
}

export interface KpiAttributionAggregateDataContainer {
  data?: StatisticalResponse[];
  group?: Record<string, string>;
}

export interface KpiAttributionAggregateQueryClause {
  predicates: KpiAttributionAggregateQueryPredicate[];
  type: "and" | "or";
}

export interface KpiAttributionAggregateQueryFilter {
  clauses?: KpiAttributionAggregateQueryClause[];
  predicates?: KpiAttributionAggregateQueryPredicate[];
  type: "and" | "or";
}

export interface KpiAttributionAggregateQueryPredicate {
  dimension?: "conversationId" | "externalContactId" | "kpiId" | "mediaType" | "queueId" | "requestedRouting" | "usedRouting" | "userId";
  operator?: "matches" | "exists" | "notExists";
  range?: NumericRange;
  type?: "dimension" | "property" | "metric";
  value?: string;
}

export interface KpiAttributionAggregateQueryResponse {
  results?: KpiAttributionAggregateDataContainer[];
}

export interface KpiAttributionAggregationQuery {
  alternateTimeDimension?: "eventTime";
  filter?: KpiAttributionAggregateQueryFilter;
  flattenMultivaluedDimensions?: boolean;
  granularity?: string;
  groupBy?: string[];
  interval: string;
  metrics: string[];
  timeZone?: string;
  views?: KpiAttributionAggregationView[];
}

export interface KpiAttributionAggregationView {
  function: "rangeBound";
  name: string;
  range?: AggregationRange;
  target: "oCustomKpiAttributionValue";
}

export interface KpiAttributionAsyncAggregateQueryResponse {
  cursor?: string;
  results?: KpiAttributionAggregateDataContainer[];
}

export interface KpiAttributionAsyncAggregationQuery {
  alternateTimeDimension?: "eventTime";
  filter?: KpiAttributionAggregateQueryFilter;
  flattenMultivaluedDimensions?: boolean;
  granularity?: string;
  groupBy?: string[];
  interval: string;
  metrics: string[];
  pageSize?: number;
  timeZone?: string;
  views?: KpiAttributionAggregationView[];
}

export interface Limit {
  key?: string;
  namespace?: string;
  value?: number;
}

export interface NumericRange {
  gt?: number;
  gte?: number;
  lt?: number;
  lte?: number;
}

export interface ObservationMetricData {
  metric?: string;
  observations?: ObservationValue[];
  qualifier?: string;
  stats?: StatisticalSummary;
  truncated?: boolean;
}

export interface ObservationValue {
  addressFrom?: string;
  addressTo?: string;
  ani?: string;
  conversationId?: string;
  convertedFrom?: string;
  convertedTo?: string;
  direction?: "inbound" | "outbound";
  dnis?: string;
  observationDate: string;
  participantName?: string;
  requestedLanguageId?: string;
  requestedRoutingSkillIds?: string[];
  requestedRoutings?: string[];
  routingPriority?: number;
  scoredAgents?: AnalyticsScoredAgent[];
  sessionId?: string;
  teamId?: string;
  usedRouting?: "Bullseye" | "Conditional" | "Direct" | "Last" | "Manual" | "Predictive" | "Preferred" | "Standard" | "Vip";
  userId?: string;
}

export interface PagingSpec {
  pageNumber: number;
  pageSize: number;
}

export interface PresenceDetailQueryClause {
  predicates: PresenceDetailQueryPredicate[];
  type: "and" | "or";
}

export interface PresenceDetailQueryFilter {
  clauses?: PresenceDetailQueryClause[];
  predicates?: PresenceDetailQueryPredicate[];
  type: "and" | "or";
}

export interface PresenceDetailQueryPredicate {
  dimension?: "organizationPresenceId" | "systemPresence";
  operator?: "matches" | "exists" | "notExists";
  range?: NumericRange;
  type?: "dimension" | "property" | "metric";
  value?: string;
}

export interface PropertyIndexRequest {
  properties: AnalyticsProperty[];
  sessionId: string;
  targetDate: string;
}

export interface QueueObservationDataContainer {
  data?: ObservationMetricData[];
  group?: Record<string, string>;
}

export interface QueueObservationQuery {
  detailMetrics?: string[];
  filter: QueueObservationQueryFilter;
  metrics: string[];
}

export interface QueueObservationQueryClause {
  predicates: QueueObservationQueryPredicate[];
  type: "and" | "or";
}

export interface QueueObservationQueryFilter {
  clauses?: QueueObservationQueryClause[];
  predicates?: QueueObservationQueryPredicate[];
  type: "and" | "or";
}

export interface QueueObservationQueryPredicate {
  dimension?: "mediaType" | "queueId";
  operator?: "matches" | "exists" | "notExists";
  range?: NumericRange;
  type?: "dimension" | "property" | "metric";
  value?: string;
}

export interface QueueObservationQueryResponse {
  results?: QueueObservationDataContainer[];
  systemToOrganizationMappings?: Record<string, string[]>;
}

export interface RateLimitAggregateDataContainer {
  data?: StatisticalResponse[];
  group?: Record<string, string>;
}

export interface RateLimitAggregateQueryClause {
  predicates: RateLimitAggregateQueryPredicate[];
  type: "and" | "or";
}

export interface RateLimitAggregateQueryFilter {
  clauses?: RateLimitAggregateQueryClause[];
  predicates?: RateLimitAggregateQueryPredicate[];
  type: "and" | "or";
}

export interface RateLimitAggregateQueryPredicate {
  dimension?: "correlationId" | "entityId" | "limitName" | "max" | "namespace" | "timeUnit" | "userId";
  operator?: "matches" | "exists" | "notExists";
  range?: NumericRange;
  type?: "dimension" | "property" | "metric";
  value?: string;
}

export interface RateLimitAggregateQueryResponse {
  results?: RateLimitAggregateDataContainer[];
}

export interface RateLimitAggregationQuery {
  alternateTimeDimension?: "eventTime";
  filter?: RateLimitAggregateQueryFilter;
  flattenMultivaluedDimensions?: boolean;
  granularity?: string;
  groupBy?: string[];
  interval: string;
  metrics: string[];
  timeZone?: string;
  views?: RateLimitAggregationView[];
}

export interface RateLimitAggregationView {
  function: "rangeBound";
  name: string;
  range?: AggregationRange;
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
  chartColumns?: ChartColumn[];
  csvDelimiter?: "SEMICOLON" | "COMMA";
  durationFormat?: "Seconds" | "Milliseconds" | "Hhmmss" | "Hms";
  excludeEmptyRows?: boolean;
  exportFormat: "CSV" | "PDF";
  filter: ViewFilter;
  hasCustomParticipantAttributes?: boolean;
  hasFormatDurations?: boolean;
  hasSplitByMedia?: boolean;
  hasSplitFilters?: boolean;
  hasSummaryRow?: boolean;
  includeDurationFormatInHeader?: boolean;
  interval: string;
  locale: string;
  name: string;
  period: string;
  read?: boolean;
  recipientEmails?: string[];
  selectedColumns?: SelectedColumns[];
  timeZone: string;
  viewType: string;
}

export interface ReportingExportJobResponse {
  chartColumns?: ChartColumn[];
  createdDateTime: string;
  csvDelimiter?: "SEMICOLON" | "COMMA";
  downloadUrl?: string;
  durationFormat?: "Seconds" | "Milliseconds" | "Hhmmss" | "Hms";
  emailErrorDescription?: string;
  emailStatuses?: Record<string, string>;
  enabled?: boolean;
  excludeEmptyRows?: boolean;
  exportAllowedToRerun?: boolean;
  exportErrorMessagesType?: string;
  exportFormat: "CSV" | "PDF";
  filter: ViewFilter;
  hasCustomParticipantAttributes?: boolean;
  hasFormatDurations?: boolean;
  hasSplitByMedia?: boolean;
  hasSplitFilters?: boolean;
  hasSummaryRow?: boolean;
  id?: string;
  includeDurationFormatInHeader?: boolean;
  interval: string;
  locale: string;
  modifiedDateTime: string;
  name?: string;
  percentageComplete: number;
  period: string;
  read: boolean;
  recipientEmails?: string[];
  runId: string;
  selectedColumns?: SelectedColumns[];
  selfUri?: string;
  status: "SUBMITTED" | "RUNNING" | "CANCELLING" | "CANCELLED" | "COMPLETED" | "COMPLETED_WITH_PARTIAL_RESULTS" | "FAILED";
  timeZone: string;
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
  availableColumnIds?: string[];
  dateLimitations?: string;
  dependentColumnIds?: Record<string, string[]>;
  id?: string;
  name?: string;
  requiredColumnIds?: string[];
  requiredFilters?: string[];
  selfUri?: string;
  supportedFilters?: string[];
  viewType?: string;
}

export interface ReportingTurn {
  askAction?: ReportingTurnAction;
  askActionResult?: string;
  botFlowInvocationEvents?: ReportingTurnBotFlowInvocationEvent[];
  botPrompts?: string[];
  conversation?: AddressableEntityRef;
  dateCompleted?: string;
  dateCreated?: string;
  dateInputStarted?: string;
  executionFrameId?: string;
  guardrailEvents?: ReportingTurnGuardrailEvent[];
  intent?: ReportingTurnIntent;
  knowledge?: ReportingTurnKnowledge;
  knowledgeBaseEvents?: ReportingTurnKnowledgeEvents;
  sessionEndDetails?: SessionEndDetails;
  sessionId?: string;
  toolCalls?: ReportingTurnToolCall[];
  userInput?: string;
}

export interface ReportingTurnAction {
  actionId?: string;
  actionName?: string;
  actionNumber?: number;
  actionType?: string;
}

export interface ReportingTurnBotFlowInvocationEvent {
  action?: ReportingTurnAction;
  flow?: ReportingTurnFlow;
  type?: "Call" | "ReturnTo" | "ReturnFrom" | "InitialInvoke";
}

export interface ReportingTurnFlow {
  id?: string;
  name?: string;
  selfUri?: string;
  type?: "Bot" | "DigitalBot" | "InboundCall" | "SecureCall" | "InboundShortMessage";
}

export interface ReportingTurnGuardrailEvent {
  instruction?: string;
  type?: "Custom" | "Jailbreak" | "Harmful" | "Inappropriate" | "Unknown";
  violationsThreshold?: number;
  violationsTriggered?: number;
}

export interface ReportingTurnIntent {
  confidence?: number;
  id?: string;
  name?: string;
  slots?: ReportingTurnIntentSlot[];
}

export interface ReportingTurnIntentSlot {
  confidence?: number;
  name?: string;
  type?: string;
  value?: string;
}

export interface ReportingTurnKnowledge {
  feedback?: ReportingTurnKnowledgeFeedback;
  knowledgeBaseId?: string;
  search?: ReportingTurnKnowledgeSearch;
}

export interface ReportingTurnKnowledgeDocument {
  answer?: string;
  confidence?: number;
  id?: string;
  question?: string;
}

export interface ReportingTurnKnowledgeEvents {
  feedback?: ReportingTurnKnowledgeFeedbackEvent[];
  search?: ReportingTurnKnowledgeSearchEvent[];
}

export interface ReportingTurnKnowledgeFeedback {
  documents?: ReportingTurnKnowledgeDocument[];
  rating?: number;
  searchId?: string;
}

export interface ReportingTurnKnowledgeFeedbackEvent {
  documentVariationId?: string;
  documentVersionId?: string;
  documents?: ReportingTurnKnowledgeDocument[];
  feedbackRating?: number;
  knowledgeBaseId?: string;
  searchId?: string;
}

export interface ReportingTurnKnowledgeMetadata {
  answerGenerationStatus?: "Success" | "Failure" | "NotAttempted" | "NoAnswerGenerated" | "Timeout" | "DelegatedToAgenticVirtualAgent" | "Unknown";
  failureReason?: "InternalError" | "Unknown";
  generatedAnswer?: string;
  knowledgeId?: string;
  knowledgeName?: string;
  query?: string;
  retrievalStatus?: "Success" | "Failure" | "NoResults" | "Timeout" | "Unknown";
  retrievedSources?: KnowledgeSource[];
  searchId?: string;
  topConfidence?: number;
}

export interface ReportingTurnKnowledgeSearch {
  documents?: ReportingTurnKnowledgeDocument[];
  query?: string;
  searchId?: string;
}

export interface ReportingTurnKnowledgeSearchEvent {
  answerDocumentId?: string;
  documents?: ReportingTurnKnowledgeDocument[];
  knowledgeBaseId?: string;
  searchId?: string;
  searchQuery?: string;
}

export interface ReportingTurnToolCall {
  dateInvoked?: string;
  errorText?: string;
  knowledgeMetadata?: ReportingTurnKnowledgeMetadata;
  latencyMs?: number;
  origin?: "AvaTool" | "Unknown";
  status?: "Success" | "Failure" | "Timeout" | "Unknown";
  targetId?: string;
  toolId?: string;
  toolName?: string;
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
  group?: Record<string, string>;
}

export interface ResolutionAggregateQueryClause {
  predicates: ResolutionAggregateQueryPredicate[];
  type: "and" | "or";
}

export interface ResolutionAggregateQueryFilter {
  clauses?: ResolutionAggregateQueryClause[];
  predicates?: ResolutionAggregateQueryPredicate[];
  type: "and" | "or";
}

export interface ResolutionAggregateQueryPredicate {
  dimension?: "conversationId" | "externalContactId" | "mediaType" | "queueId" | "requestedRouting" | "usedRouting" | "userId" | "wrapUpDate";
  operator?: "matches" | "exists" | "notExists";
  range?: NumericRange;
  type?: "dimension" | "property" | "metric";
  value?: string;
}

export interface ResolutionAggregateQueryResponse {
  results?: ResolutionAggregateDataContainer[];
}

export interface ResolutionAggregationQuery {
  alternateTimeDimension?: "eventTime" | "wrapUpDate";
  filter?: ResolutionAggregateQueryFilter;
  flattenMultivaluedDimensions?: boolean;
  granularity?: string;
  groupBy?: string[];
  interval: string;
  metrics: string[];
  timeZone?: string;
  views?: ResolutionAggregationView[];
}

export interface ResolutionAggregationView {
  function: "rangeBound";
  name: string;
  range?: AggregationRange;
  target: "nNextContactAvoided";
}

export interface ResolutionAsyncAggregateQueryResponse {
  cursor?: string;
  results?: ResolutionAggregateDataContainer[];
}

export interface ResolutionAsyncAggregationQuery {
  alternateTimeDimension?: "eventTime" | "wrapUpDate";
  filter?: ResolutionAggregateQueryFilter;
  flattenMultivaluedDimensions?: boolean;
  granularity?: string;
  groupBy?: string[];
  interval: string;
  metrics: string[];
  pageSize?: number;
  timeZone?: string;
  views?: ResolutionAggregationView[];
}

export interface ResolutionDetailQueryClause {
  predicates: ResolutionDetailQueryPredicate[];
  type: "and" | "or";
}

export interface ResolutionDetailQueryFilter {
  clauses?: ResolutionDetailQueryClause[];
  predicates?: ResolutionDetailQueryPredicate[];
  type: "and" | "or";
}

export interface ResolutionDetailQueryPredicate {
  metric?: "nNextContactAvoided";
  operator?: "matches" | "exists" | "notExists";
  range?: NumericRange;
  type?: "dimension" | "property" | "metric";
  value?: string;
}

export interface RoutingActivityData {
  data?: RoutingActivityMetricValue[];
  entities?: RoutingActivityEntityData[];
  group?: Record<string, string>;
  truncated?: boolean;
}

export interface RoutingActivityEntityData {
  activityDate: string;
  organizationPresenceId?: string;
  presenceDate?: string;
  queueId?: string;
  queueMembershipStatus?: string;
  routingStatus?: string;
  routingStatusDate?: string;
  systemPresence?: string;
  teamId?: string;
  userId?: string;
}

export interface RoutingActivityMetricValue {
  count?: number;
  entityIds?: string[];
  metric?: "oActiveUsers" | "oMemberUsers" | "oOffQueueUsers" | "oOnQueueUsers" | "oUserPresences" | "oUserRoutingStatuses";
  qualifier?: string;
  secondaryQualifier?: string;
}

export interface RoutingActivityQuery {
  filter?: RoutingActivityQueryFilter;
  groupBy: string[];
  metrics: RoutingActivityQueryMetric[];
  order?: "asc" | "desc" | "unordered";
}

export interface RoutingActivityQueryClause {
  predicates: RoutingActivityQueryPredicate[];
  type: "and" | "or";
}

export interface RoutingActivityQueryFilter {
  clauses?: RoutingActivityQueryClause[];
  predicates?: RoutingActivityQueryPredicate[];
  type: "and" | "or";
}

export interface RoutingActivityQueryMetric {
  details?: boolean;
  metric: "oActiveUsers" | "oMemberUsers" | "oOffQueueUsers" | "oOnQueueUsers" | "oUserPresences" | "oUserRoutingStatuses";
}

export interface RoutingActivityQueryPredicate {
  dimension?: "organizationPresenceId" | "presenceDate" | "queueId" | "queueMembershipStatus" | "routingStatus" | "routingStatusDate" | "systemPresence" | "teamId" | "userId";
  operator?: "matches" | "exists" | "notExists";
  type?: "dimension" | "property" | "metric";
  value?: string;
}

export interface RoutingActivityResponse {
  entityIdDimension?: "organizationPresenceId" | "presenceDate" | "queueId" | "queueMembershipStatus" | "routingStatus" | "routingStatusDate" | "systemPresence" | "teamId" | "userId";
  results?: RoutingActivityData[];
}

export interface RoutingStatusDetailQueryClause {
  predicates: RoutingStatusDetailQueryPredicate[];
  type: "and" | "or";
}

export interface RoutingStatusDetailQueryFilter {
  clauses?: RoutingStatusDetailQueryClause[];
  predicates?: RoutingStatusDetailQueryPredicate[];
  type: "and" | "or";
}

export interface RoutingStatusDetailQueryPredicate {
  dimension?: "routingStatus";
  operator?: "matches" | "exists" | "notExists";
  range?: NumericRange;
  type?: "dimension" | "property" | "metric";
  value?: string;
}

export interface SegmentDetailQueryClause {
  predicates: SegmentDetailQueryPredicate[];
  type: "and" | "or";
}

export interface SegmentDetailQueryFilter {
  clauses?: SegmentDetailQueryClause[];
  predicates?: SegmentDetailQueryPredicate[];
  type: "and" | "or";
}

export interface SegmentDetailQueryPredicate {
  dimension?: string;
  metric?: "tSegmentDuration";
  operator?: "matches" | "exists" | "notExists";
  property?: string;
  propertyType?: "bool" | "integer" | "real" | "date" | "string" | "uuid";
  range?: NumericRange;
  type?: "dimension" | "property" | "metric";
  value?: string;
}

export interface SelectedColumns {
  columnName?: string;
  columnOrder?: number;
  columnWidth?: number;
}

export interface SessionEndDetails {
  reason?: string;
  type?: "Disconnect" | "Exit";
}

export interface SessionsResponse {
  entities?: BotFlowSession[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface SocialKeyword {
  excludes?: string[];
  includes?: string[];
}

export interface SocialNumericRange {
  eq?: number;
  gt?: number;
  gte?: number;
  lt?: number;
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
  group?: Record<string, string>;
}

export interface SummaryAggregateQueryClause {
  predicates: SummaryAggregateQueryPredicate[];
  type: "and" | "or";
}

export interface SummaryAggregateQueryFilter {
  clauses?: SummaryAggregateQueryClause[];
  predicates?: SummaryAggregateQueryPredicate[];
  type: "and" | "or";
}

export interface SummaryAggregateQueryPredicate {
  dimension?: string;
  operator?: "matches" | "exists" | "notExists";
  range?: NumericRange;
  type?: "dimension" | "property" | "metric";
  value?: string;
}

export interface SummaryAggregateQueryResponse {
  results?: SummaryAggregateDataContainer[];
}

export interface SummaryAggregationQuery {
  alternateTimeDimension?: "eventTime";
  filter?: SummaryAggregateQueryFilter;
  flattenMultivaluedDimensions?: boolean;
  granularity?: string;
  groupBy?: string[];
  interval: string;
  limit?: number;
  metrics: string[];
  queryType?: "bottomN" | "groupBy" | "topN";
  sortMetric?: SummaryAggregationSort;
  timeZone?: string;
  views?: SummaryAggregationView[];
}

export interface SummaryAggregationSort {
  function: "average" | "count" | "max" | "min" | "sum";
  name: "nConversationSummaries" | "nConversationSummaryEngagements" | "tConversationSummary";
}

export interface SummaryAggregationView {
  function: "rangeBound";
  name: string;
  range?: AggregationRange;
  target: "nConversationSummaries" | "nConversationSummaryEngagements" | "tConversationSummary";
}

export interface SummaryAsyncAggregateQueryResponse {
  cursor?: string;
  results?: SummaryAggregateDataContainer[];
}

export interface SummaryAsyncAggregationQuery {
  alternateTimeDimension?: "eventTime";
  filter?: SummaryAggregateQueryFilter;
  flattenMultivaluedDimensions?: boolean;
  granularity?: string;
  groupBy?: string[];
  interval: string;
  limit?: number;
  metrics: string[];
  pageSize?: number;
  queryType?: "bottomN" | "groupBy" | "topN";
  sortMetric?: SummaryAggregationSort;
  timeZone?: string;
  views?: SummaryAggregationView[];
}

export interface SurveyAggregateDataContainer {
  data?: StatisticalResponse[];
  group?: Record<string, string>;
}

export interface SurveyAggregateQueryClause {
  predicates: SurveyAggregateQueryPredicate[];
  type: "and" | "or";
}

export interface SurveyAggregateQueryFilter {
  clauses?: SurveyAggregateQueryClause[];
  predicates?: SurveyAggregateQueryPredicate[];
  type: "and" | "or";
}

export interface SurveyAggregateQueryPredicate {
  dimension?: string;
  operator?: "matches" | "exists" | "notExists";
  range?: NumericRange;
  type?: "dimension" | "property" | "metric";
  value?: string;
}

export interface SurveyAggregateQueryResponse {
  results?: SurveyAggregateDataContainer[];
}

export interface SurveyAggregationQuery {
  alternateTimeDimension?: "eventTime" | "surveyCreatedDate";
  filter?: SurveyAggregateQueryFilter;
  flattenMultivaluedDimensions?: boolean;
  granularity?: string;
  groupBy?: string[];
  interval: string;
  metrics: string[];
  timeZone?: string;
  views?: SurveyAggregationView[];
}

export interface SurveyAggregationView {
  function: "rangeBound";
  name: string;
  range?: AggregationRange;
  target: string;
}

export interface SurveyAsyncAggregateQueryResponse {
  cursor?: string;
  results?: SurveyAggregateDataContainer[];
}

export interface SurveyAsyncAggregationQuery {
  alternateTimeDimension?: "eventTime" | "surveyCreatedDate";
  filter?: SurveyAggregateQueryFilter;
  flattenMultivaluedDimensions?: boolean;
  granularity?: string;
  groupBy?: string[];
  interval: string;
  metrics: string[];
  pageSize?: number;
  timeZone?: string;
  views?: SurveyAggregationView[];
}

export interface SurveyDetailQueryClause {
  predicates: SurveyDetailQueryPredicate[];
  type: "and" | "or";
}

export interface SurveyDetailQueryFilter {
  clauses?: SurveyDetailQueryClause[];
  predicates?: SurveyDetailQueryPredicate[];
  type: "and" | "or";
}

export interface SurveyDetailQueryPredicate {
  dimension?: "eventTime" | "queueId" | "surveyCompletedDate" | "surveyFormContextId" | "surveyFormId" | "surveyId" | "surveyPartialResponse" | "surveyPromoterScore" | "surveyStatus" | "surveyType" | "userId";
  metric?: "oSurveyTotalScore";
  operator?: "matches" | "exists" | "notExists";
  range?: NumericRange;
  type?: "dimension" | "property" | "metric";
  value?: string;
}

export interface TaskManagementAggregateDataContainer {
  data?: StatisticalResponse[];
  group?: Record<string, string>;
}

export interface TaskManagementAggregateQueryClause {
  predicates: TaskManagementAggregateQueryPredicate[];
  type: "and" | "or";
}

export interface TaskManagementAggregateQueryFilter {
  clauses?: TaskManagementAggregateQueryClause[];
  predicates?: TaskManagementAggregateQueryPredicate[];
  type: "and" | "or";
}

export interface TaskManagementAggregateQueryPredicate {
  dimension?: string;
  operator?: "matches" | "exists" | "notExists";
  range?: NumericRange;
  type?: "dimension" | "property" | "metric";
  value?: string;
}

export interface TaskManagementAggregateQueryResponse {
  results?: TaskManagementAggregateDataContainer[];
}

export interface TaskManagementAggregationQuery {
  alternateTimeDimension?: "eventTime";
  filter?: TaskManagementAggregateQueryFilter;
  flattenMultivaluedDimensions?: boolean;
  granularity?: string;
  groupBy?: string[];
  interval: string;
  metrics: string[];
  timeZone?: string;
  views?: TaskManagementAggregationView[];
}

export interface TaskManagementAggregationView {
  function: "rangeBound";
  name: string;
  range?: AggregationRange;
  target: string;
}

export interface TaskManagementAsyncAggregateQueryResponse {
  cursor?: string;
  results?: TaskManagementAggregateDataContainer[];
}

export interface TaskManagementAsyncAggregationQuery {
  alternateTimeDimension?: "eventTime";
  filter?: TaskManagementAggregateQueryFilter;
  flattenMultivaluedDimensions?: boolean;
  granularity?: string;
  groupBy?: string[];
  interval: string;
  metrics: string[];
  pageSize?: number;
  timeZone?: string;
  views?: TaskManagementAggregationView[];
}

export interface TaskManagementObservationDataContainer {
  metric?: string;
  qualifier?: "Hours24" | "Hours72";
  stats?: TaskManagementObservationMetricStats;
}

export interface TaskManagementObservationDetailContainer {
  assigneeDetails?: UserReferenceWithName[];
  typeDetails?: WorktypeReference[];
}

export interface TaskManagementObservationGroupResult {
  assigneeId?: string;
  queueId?: string;
  statusCategory?: "Open" | "InProgress" | "Waiting" | "Closed" | "Unknown";
  typeId?: string;
}

export interface TaskManagementObservationMetricStats {
  count?: number;
  max?: number;
}

export interface TaskManagementObservationPredicate {
  dimension: "queueId" | "typeId";
  value: string;
}

export interface TaskManagementObservationQuery {
  expands?: string[];
  filter: TaskManagementObservationQueryFilter;
  groupBy: string[];
  metrics: TaskManagementQueryMetric[];
}

export interface TaskManagementObservationQueryFilter {
  predicates: TaskManagementObservationPredicate[];
}

export interface TaskManagementObservationQueryResponse {
  cursors?: Cursors;
  details?: TaskManagementObservationDetailContainer;
  nextUri?: string;
  results?: TaskManagementObservationResult[];
}

export interface TaskManagementObservationResult {
  data?: TaskManagementObservationDataContainer[];
  group?: TaskManagementObservationGroupResult;
}

export interface TaskManagementQueryMetric {
  name: string;
  qualifier?: "Hours24" | "Hours72";
}

export interface TeamActivityData {
  data?: TeamActivityMetricValue[];
  entities?: TeamActivityEntityData[];
  group?: Record<string, string>;
  truncated?: boolean;
}

export interface TeamActivityEntityData {
  activityDate: string;
  organizationPresenceId?: string;
  presenceDate?: string;
  queueId?: string;
  queueMembershipStatus?: string;
  routingStatus?: string;
  routingStatusDate?: string;
  systemPresence?: string;
  teamId?: string;
  userId?: string;
}

export interface TeamActivityMetricValue {
  count?: number;
  entityIds?: string[];
  metric?: "oTeamOffQueueUsers" | "oTeamOnQueueUsers" | "oTeamPresences" | "oTeamRoutingStatuses";
  qualifier?: string;
  secondaryQualifier?: string;
}

export interface TeamActivityQuery {
  filter?: TeamActivityQueryFilter;
  groupBy: string[];
  metrics: TeamActivityQueryMetric[];
  order?: "asc" | "desc" | "unordered";
}

export interface TeamActivityQueryClause {
  predicates: TeamActivityQueryPredicate[];
  type: "and" | "or";
}

export interface TeamActivityQueryFilter {
  clauses?: TeamActivityQueryClause[];
  predicates?: TeamActivityQueryPredicate[];
  type: "and" | "or";
}

export interface TeamActivityQueryMetric {
  details?: boolean;
  metric: "oTeamOffQueueUsers" | "oTeamOnQueueUsers" | "oTeamPresences" | "oTeamRoutingStatuses";
}

export interface TeamActivityQueryPredicate {
  dimension?: "organizationPresenceId" | "presenceDate" | "queueId" | "queueMembershipStatus" | "routingStatus" | "routingStatusDate" | "systemPresence" | "teamId" | "userId";
  operator?: "matches" | "exists" | "notExists";
  type?: "dimension" | "property" | "metric";
  value?: string;
}

export interface TeamActivityResponse {
  entityIdDimension?: "organizationPresenceId" | "presenceDate" | "queueId" | "queueMembershipStatus" | "routingStatus" | "routingStatusDate" | "systemPresence" | "teamId" | "userId";
  results?: TeamActivityData[];
}

export interface TextBotUserAgent {
  name: string;
}

export interface TranscriptAggregateDataContainer {
  data?: StatisticalResponse[];
  group?: Record<string, string>;
}

export interface TranscriptAggregateQueryClause {
  predicates: TranscriptAggregateQueryPredicate[];
  type: "and" | "or";
}

export interface TranscriptAggregateQueryFilter {
  clauses?: TranscriptAggregateQueryClause[];
  predicates?: TranscriptAggregateQueryPredicate[];
  type: "and" | "or";
}

export interface TranscriptAggregateQueryPredicate {
  dimension?: string;
  operator?: "matches" | "exists" | "notExists";
  range?: NumericRange;
  type?: "dimension" | "property" | "metric";
  value?: string;
}

export interface TranscriptAggregateQueryResponse {
  results?: TranscriptAggregateDataContainer[];
}

export interface TranscriptAggregationQuery {
  alternateTimeDimension?: "eventTime";
  filter?: TranscriptAggregateQueryFilter;
  flattenMultivaluedDimensions?: boolean;
  granularity?: string;
  groupBy?: string[];
  interval: string;
  limit?: number;
  metrics: string[];
  queryType?: "bottomN" | "groupBy" | "topN";
  sortMetric?: TranscriptAggregationSort;
  timeZone?: string;
  views?: TranscriptAggregationView[];
}

export interface TranscriptAggregationSort {
  function: "average" | "count" | "max" | "min" | "sum";
  name: "nSpeechTextAnalyzedConversations" | "nTopicCommunications" | "oCustomerSentiment" | "oOverTalkSpeechInstances" | "oSentimentScore" | "tAgentSpeech" | "tCustomerSpeech" | "tOtherAudio" | "tOverTalkSpeech" | "tSilence" | "tTotalSpeechAndSilence";
}

export interface TranscriptAggregationView {
  function: "rangeBound";
  name: string;
  range?: AggregationRange;
  target: "nSpeechTextAnalyzedConversations" | "nTopicCommunications" | "oCustomerSentiment" | "oOverTalkSpeechInstances" | "oSentimentScore" | "tAgentSpeech" | "tCustomerSpeech" | "tOtherAudio" | "tOverTalkSpeech" | "tSilence" | "tTotalSpeechAndSilence";
}

export interface TranscriptAsyncAggregateQueryResponse {
  cursor?: string;
  results?: TranscriptAggregateDataContainer[];
}

export interface TranscriptAsyncAggregationQuery {
  alternateTimeDimension?: "eventTime";
  filter?: TranscriptAggregateQueryFilter;
  flattenMultivaluedDimensions?: boolean;
  granularity?: string;
  groupBy?: string[];
  interval: string;
  limit?: number;
  metrics: string[];
  pageSize?: number;
  queryType?: "bottomN" | "groupBy" | "topN";
  sortMetric?: TranscriptAggregationSort;
  timeZone?: string;
  views?: TranscriptAggregationView[];
}

export interface TranscriptTopics {
  excludes?: string[];
  includes?: string[];
}

export interface Transcripts {
  contains?: string[];
  doesNotContain?: string[];
  exactMatch?: string[];
  notSimilarTo?: string[];
}

export interface UpdateAnalyticsDataRetentionRequest {
  retentionDays: number;
}

export interface UserActivityData {
  data?: UserActivityMetricValue[];
  entities?: UserActivityEntityData[];
  group?: Record<string, string>;
  truncated?: boolean;
}

export interface UserActivityEntityData {
  activityDate: string;
  organizationPresenceId?: string;
  presenceDate?: string;
  queueId?: string;
  queueMembershipStatus?: string;
  routingStatus?: string;
  routingStatusDate?: string;
  systemPresence?: string;
  teamId?: string;
  userId?: string;
}

export interface UserActivityMetricValue {
  count?: number;
  entityIds?: string[];
  metric?: "oActiveQueues" | "oMemberQueues";
  qualifier?: string;
}

export interface UserActivityQuery {
  filter?: UserActivityQueryFilter;
  groupBy: string[];
  metrics: UserActivityQueryMetric[];
  order?: "asc" | "desc" | "unordered";
}

export interface UserActivityQueryClause {
  predicates: UserActivityQueryPredicate[];
  type: "and" | "or";
}

export interface UserActivityQueryFilter {
  clauses?: UserActivityQueryClause[];
  predicates?: UserActivityQueryPredicate[];
  type: "and" | "or";
}

export interface UserActivityQueryMetric {
  details?: boolean;
  metric: "oActiveQueues" | "oMemberQueues";
}

export interface UserActivityQueryPredicate {
  dimension?: "organizationPresenceId" | "presenceDate" | "queueId" | "queueMembershipStatus" | "routingStatus" | "routingStatusDate" | "systemPresence" | "teamId" | "userId";
  operator?: "matches" | "exists" | "notExists";
  type?: "dimension" | "property" | "metric";
  value?: string;
}

export interface UserActivityResponse {
  entityIdDimension?: "organizationPresenceId" | "presenceDate" | "queueId" | "queueMembershipStatus" | "routingStatus" | "routingStatusDate" | "systemPresence" | "teamId" | "userId";
  results?: UserActivityData[];
}

export interface UserAggregateDataContainer {
  data?: StatisticalResponse[];
  group?: Record<string, string>;
}

export interface UserAggregateQueryClause {
  predicates: UserAggregateQueryPredicate[];
  type: "and" | "or";
}

export interface UserAggregateQueryFilter {
  clauses?: UserAggregateQueryClause[];
  predicates?: UserAggregateQueryPredicate[];
  type: "and" | "or";
}

export interface UserAggregateQueryPredicate {
  dimension?: "userId";
  operator?: "matches" | "exists" | "notExists";
  range?: NumericRange;
  type?: "dimension" | "property" | "metric";
  value?: string;
}

export interface UserAggregateQueryResponse {
  results?: UserAggregateDataContainer[];
  systemToOrganizationMappings?: Record<string, string[]>;
}

export interface UserAggregationQuery {
  alternateTimeDimension?: "eventTime";
  filter?: UserAggregateQueryFilter;
  flattenMultivaluedDimensions?: boolean;
  granularity?: string;
  groupBy?: string[];
  interval: string;
  metrics: string[];
  timeZone?: string;
  views?: UserAggregationView[];
}

export interface UserAggregationView {
  function: "rangeBound";
  name: string;
  range?: AggregationRange;
  target: "tAgentRoutingStatus" | "tOrganizationPresence" | "tSystemPresence";
}

export interface UserAsyncAggregateQueryResponse {
  cursor?: string;
  results?: UserAggregateDataContainer[];
  systemToOrganizationMappings?: Record<string, string[]>;
}

export interface UserAsyncAggregationQuery {
  alternateTimeDimension?: "eventTime";
  filter?: UserAggregateQueryFilter;
  flattenMultivaluedDimensions?: boolean;
  granularity?: string;
  groupBy?: string[];
  interval: string;
  metrics: string[];
  pageSize?: number;
  timeZone?: string;
  views?: UserAggregationView[];
}

export interface UserDetailQueryClause {
  predicates: UserDetailQueryPredicate[];
  type: "and" | "or";
}

export interface UserDetailQueryFilter {
  clauses?: UserDetailQueryClause[];
  predicates?: UserDetailQueryPredicate[];
  type: "and" | "or";
}

export interface UserDetailQueryPredicate {
  dimension?: "userId";
  operator?: "matches" | "exists" | "notExists";
  range?: NumericRange;
  type?: "dimension" | "property" | "metric";
  value?: string;
}

export interface UserDetailsQuery {
  interval: string;
  order?: "asc" | "desc" | "unordered";
  paging?: PagingSpec;
  presenceAggregations?: AnalyticsQueryAggregation[];
  presenceFilters?: PresenceDetailQueryFilter[];
  routingStatusAggregations?: AnalyticsQueryAggregation[];
  routingStatusFilters?: RoutingStatusDetailQueryFilter[];
  userFilters?: UserDetailQueryFilter[];
}

export interface UserObservationDataContainer {
  data?: ObservationMetricData[];
  group?: Record<string, string>;
}

export interface UserObservationQuery {
  detailMetrics?: string[];
  filter: UserObservationQueryFilter;
  metrics: string[];
}

export interface UserObservationQueryClause {
  predicates: UserObservationQueryPredicate[];
  type: "and" | "or";
}

export interface UserObservationQueryFilter {
  clauses?: UserObservationQueryClause[];
  predicates?: UserObservationQueryPredicate[];
  type: "and" | "or";
}

export interface UserObservationQueryPredicate {
  dimension?: "userId";
  operator?: "matches" | "exists" | "notExists";
  range?: NumericRange;
  type?: "dimension" | "property" | "metric";
  value?: string;
}

export interface UserObservationQueryResponse {
  results?: UserObservationDataContainer[];
}

export interface UserReferenceWithName {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface ViewFilter {
  abandonDurationsMilliseconds?: NumericRange[];
  abandoned?: boolean;
  acdDurationMilliseconds?: NumericRange[];
  acdDurationsMilliseconds?: NumericRange[];
  acdPercentage?: NumericRange;
  actionCategoryName?: string;
  acw?: boolean;
  acwDurationsMilliseconds?: NumericRange[];
  addressFroms?: string[];
  addressTos?: string[];
  agentCallbackOwnerIds?: string[];
  agentEmpathyScore?: NumericRange;
  agentTalkDurationMilliseconds?: NumericRange[];
  agentTalkPercentage?: NumericRange;
  alertRuleIds?: string[];
  aniList?: string[];
  answered?: boolean;
  assignedLanguageIds?: string[];
  assignedSkillIds?: string[];
  assistantIds?: string[];
  availableDashboard?: "Public" | "Private";
  blockedReasons?: string[];
  botFinalIntentList?: string[];
  botFlowTypes?: string[];
  botIds?: string[];
  botIntentList?: string[];
  botMessageTypes?: string[];
  botProductList?: string[];
  botProviderList?: string[];
  botRecognitionFailureReasonList?: string[];
  botResultList?: string[];
  botSlotList?: string[];
  botVersions?: string[];
  callbackInterval?: string;
  callbackNumberList?: string[];
  canonicalContactIds?: string[];
  categoryIds?: string[];
  comparisonQueueIds?: string[];
  conferenced?: boolean;
  contactIds?: string[];
  contentModerationFlags?: string[];
  conversationIds?: string[];
  conversationInitiators?: string[];
  conversationProperties?: ConversationProperties;
  customerSentimentScore?: NumericRange;
  customerSentimentTrend?: NumericRange;
  customerTalkDurationMilliseconds?: NumericRange[];
  customerTalkPercentage?: NumericRange;
  dashboardAccessFilter?: "OwnedByMe" | "OwnedByAnyone" | "NotOwnedByMe";
  dashboardState?: "Active" | "Deleted";
  dashboardType?: "All" | "Public" | "Private" | "Shared" | "Favorites";
  dataActionIds?: string[];
  deliveryPushed?: boolean;
  developmentActivityOverdue?: boolean;
  developmentModuleIds?: string[];
  developmentName?: string;
  developmentRoleList?: string[];
  developmentStatusList?: string[];
  developmentTypeList?: string[];
  directions?: string[];
  divisionIds?: string[];
  dnisList?: string[];
  durationsMilliseconds?: NumericRange[];
  emailDeliveryStatusList?: string[];
  empathyScoreCategories?: string[];
  engagementSources?: string[];
  evaluatedAgentIds?: string[];
  evaluationAssigned?: boolean;
  evaluationAssigneeIds?: string[];
  evaluationCriticalScore?: NumericRange;
  evaluationFormContextIds?: string[];
  evaluationFormIds?: string[];
  evaluationRole?: "Evaluator" | "Supervisor";
  evaluationScore?: NumericRange;
  evaluationStatuses?: string[];
  evaluatorIds?: string[];
  externalContactIds?: string[];
  externalOrgIds?: string[];
  externalTags?: string[];
  favouriteDashboard?: boolean;
  filterQueuesByUserIds?: string[];
  filterUsersByManagerIds?: string[];
  filterUsersByQueueIds?: string[];
  filterUsersByTeamIds?: string[];
  flowDestinationTypes?: string[];
  flowDisconnectReasons?: string[];
  flowEntryReasons?: string[];
  flowEntryTypes?: string[];
  flowIds?: string[];
  flowMilestoneIds?: string[];
  flowOutTypes?: string[];
  flowOutcomeIds?: string[];
  flowOutcomeValues?: string[];
  flowTransferTargets?: string[];
  flowTypes?: string[];
  flowVersions?: string[];
  groupIds?: string[];
  handleDurationsMilliseconds?: NumericRange[];
  hasAgentAssistId?: boolean;
  hasCustomerParticipated?: boolean;
  hasEvaluation?: boolean;
  hasFax?: boolean;
  hasJourneyActionMapId?: boolean;
  hasJourneyCustomerId?: boolean;
  hasJourneyVisitId?: boolean;
  hasMedia?: boolean;
  hasPciData?: boolean;
  hasPiiData?: boolean;
  hasScoredEvaluation?: boolean;
  hasSensitiveData?: boolean;
  holdDurationsMilliseconds?: NumericRange[];
  integrationIds?: string[];
  isAcdInteraction?: boolean;
  isAgentOwnedCallback?: boolean;
  isAnalyzedForSensitiveData?: boolean;
  isAssessmentPassed?: boolean;
  isAuthenticated?: boolean;
  isBlindTransferred?: boolean;
  isCampaign?: boolean;
  isClearedByCustomer?: boolean;
  isConsultTransferred?: boolean;
  isConsulted?: boolean;
  isEnded?: boolean;
  isNotResponding?: boolean;
  isParked?: boolean;
  isRecorded?: boolean;
  isScreenRecorded?: boolean;
  isSnippetRecorded?: boolean;
  isSurveyed?: boolean;
  ivrDurationMilliseconds?: NumericRange[];
  ivrPercentage?: NumericRange;
  journeyActionMapIds?: string[];
  journeyActionMapTypes?: string[];
  journeyActionTargetIds?: string[];
  journeyBlockingActionMapIds?: string[];
  journeyBlockingEmergencyScheduleGroupIds?: string[];
  journeyBlockingScheduleGroupIds?: string[];
  journeyFrequencyCapReasons?: string[];
  journeyOutcomeIds?: string[];
  journeySegmentIds?: string[];
  journeyUrlContainsAllConditions?: string[];
  journeyUrlContainsAnyConditions?: string[];
  journeyUrlEndsWithConditions?: string[];
  journeyUrlEqualConditions?: string[];
  journeyUrlNotContainsAllConditions?: string[];
  journeyUrlNotContainsAnyConditions?: string[];
  journeyUrlNotEqualConditions?: string[];
  journeyUrlStartsWithConditions?: string[];
  knowledgeBaseIds?: string[];
  languageGroups?: string[];
  languageIds?: string[];
  linkedInteraction?: boolean;
  locationIds?: string[];
  managementUnitIds?: string[];
  mediaTypes?: string[];
  messageTypes?: string[];
  mos?: NumericRange;
  myDashboard?: boolean;
  originatingDirections?: string[];
  otherDurationMilliseconds?: NumericRange[];
  otherPercentage?: NumericRange;
  outboundCampaignIds?: string[];
  outboundContactListIds?: string[];
  overtalkDurationMilliseconds?: NumericRange[];
  overtalkInstances?: NumericRange;
  overtalkPercentage?: NumericRange;
  participantPurposes?: string[];
  programIds?: string[];
  promoterScores?: NumericRange[];
  providerList?: string[];
  queueIds?: string[];
  recommendationSources?: string[];
  remoteParticipants?: string[];
  reportsTos?: string[];
  requestedRoutingTypes?: string[];
  responseStatuses?: string[];
  roleIds?: string[];
  screenMonitorUserIds?: string[];
  screenMonitored?: boolean;
  segmentTypes?: string[];
  sentimentScoreCategories?: string[];
  sentimentTrendCategories?: string[];
  sessionDnisList?: string[];
  sessionExpired?: boolean;
  showFirstQueue?: boolean;
  silenceDurationMilliseconds?: NumericRange[];
  silencePercentage?: NumericRange;
  sipCallIds?: string[];
  skillGroups?: string[];
  skillIds?: string[];
  slideshowIds?: string[];
  socialChannels?: string[];
  socialClassifications?: string[];
  socialContentType?: string[];
  socialConversationCreated?: boolean;
  socialCountries?: string[];
  socialEngagementComments?: NumericRange;
  socialEngagementLikes?: NumericRange;
  socialEngagementReposts?: NumericRange;
  socialEngagementSaves?: NumericRange;
  socialEngagementShares?: NumericRange;
  socialEngagementViews?: NumericRange;
  socialFollowerRange?: SocialNumericRange;
  socialIngestionRuleIds?: string[];
  socialKeywords?: SocialKeyword[];
  socialLanguages?: string[];
  socialPostEscalated?: boolean;
  socialPostTypes?: string[];
  socialRatings?: number[];
  socialSentimentCategory?: string[];
  socialSourceTypes?: string[];
  socialTopicIds?: string[];
  socialVerificationStatus?: boolean;
  stationErrors?: string[];
  subPath?: string;
  surveyFormContextIds?: string[];
  surveyFormIds?: string[];
  surveyNpsScore?: NumericRange;
  surveyPromoterScore?: NumericRange;
  surveyQuestionGroupScore?: NumericRange;
  surveyResponseStatuses?: string[];
  surveyScores?: NumericRange[];
  surveyStatuses?: string[];
  surveyTotalScore?: NumericRange;
  surveyTypes?: string[];
  takeover?: boolean;
  talkDurationsMilliseconds?: NumericRange[];
  teamIds?: string[];
  timelineCategories?: string[];
  topicIds?: string[];
  transcriptDurationMilliseconds?: NumericRange[];
  transcriptLanguages?: string[];
  transcriptTopics?: TranscriptTopics[];
  transcripts?: Transcripts[];
  transferred?: boolean;
  usedRoutingTypes?: string[];
  userIds?: string[];
  userState?: "ActiveAndInactive" | "Active" | "Inactive" | "Deleted";
  video?: boolean;
  viewMetrics?: string[];
  virtualAgentIds?: string[];
  workbinIds?: string[];
  workitemAssigneeIds?: string[];
  workitemIds?: string[];
  workitemStatuses?: string[];
  workitemsStatuses?: WorkitemStatusFilter[];
  worktypeIds?: string[];
  wrapUpCodes?: string[];
}

export interface Warning {
  color?: string;
  rangeType?: "OVER" | "UNDER" | "BETWEEN";
  value?: number;
}

export interface Widget {
  agentInteractionSortOrder?: "ascending" | "descending";
  column?: number;
  displayAggregates?: boolean;
  displayAsTable?: boolean;
  displayText?: string;
  displayTextColor?: string;
  entityLimit?: number;
  filter?: ViewFilter;
  isFullWidth?: boolean;
  mediaTypes?: string[];
  metrics?: string[];
  periods?: string[];
  row?: number;
  selectedSegmentTypes?: string[];
  selectedStatuses?: string[];
  showDuration?: boolean;
  showLongest?: boolean;
  showOfflineAgents?: boolean;
  showPercentageChange?: boolean;
  showProfilePicture?: boolean;
  showTimeInStatus?: boolean;
  sortKey?: "Name" | "Duration";
  sortOrder?: "ascending" | "descending";
  splitByMediaType?: boolean;
  splitFilters?: boolean;
  title?: string;
  type: "METRIC" | "CHART" | "PIE" | "HEAT_MAP" | "FREE_TEXT" | "AGENT_STATUS" | "REALTIME_ADHERENCE" | "WEB_CONTENT_URL" | "AGENT_ACTIVITY";
  warnings?: Warning[];
  webContentUrl?: string;
}

export interface WorkitemStatusFilter {
  workitemStatusId?: string;
  worktypeId?: string;
}

export interface WorktypeReference {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface deleteAnalyticsActionsAggregatesJobOptions {
  signal?: AbortSignal;
}
export declare function deleteAnalyticsActionsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteAnalyticsActionsAggregatesJobOptions
): Promise<void>;

export interface deleteAnalyticsAgentcopilotsAggregatesJobOptions {
  signal?: AbortSignal;
}
export declare function deleteAnalyticsAgentcopilotsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteAnalyticsAgentcopilotsAggregatesJobOptions
): Promise<void>;

export interface deleteAnalyticsAgenticvirtualagentsAggregatesJobOptions {
  signal?: AbortSignal;
}
export declare function deleteAnalyticsAgenticvirtualagentsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteAnalyticsAgenticvirtualagentsAggregatesJobOptions
): Promise<void>;

export interface deleteAnalyticsBotsAggregatesJobOptions {
  signal?: AbortSignal;
}
export declare function deleteAnalyticsBotsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteAnalyticsBotsAggregatesJobOptions
): Promise<void>;

export interface deleteAnalyticsCasemanagementAggregatesJobOptions {
  signal?: AbortSignal;
}
export declare function deleteAnalyticsCasemanagementAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteAnalyticsCasemanagementAggregatesJobOptions
): Promise<void>;

export interface deleteAnalyticsConversationsAggregatesJobOptions {
  signal?: AbortSignal;
}
export declare function deleteAnalyticsConversationsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteAnalyticsConversationsAggregatesJobOptions
): Promise<void>;

export interface deleteAnalyticsConversationsDetailsJobOptions {
  signal?: AbortSignal;
}
export declare function deleteAnalyticsConversationsDetailsJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteAnalyticsConversationsDetailsJobOptions
): Promise<void>;

export interface deleteAnalyticsCopilotsAggregatesJobOptions {
  signal?: AbortSignal;
}
export declare function deleteAnalyticsCopilotsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteAnalyticsCopilotsAggregatesJobOptions
): Promise<void>;

export interface deleteAnalyticsEvaluationsAggregatesJobOptions {
  signal?: AbortSignal;
}
export declare function deleteAnalyticsEvaluationsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteAnalyticsEvaluationsAggregatesJobOptions
): Promise<void>;

export interface deleteAnalyticsFlowexecutionsAggregatesJobOptions {
  signal?: AbortSignal;
}
export declare function deleteAnalyticsFlowexecutionsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteAnalyticsFlowexecutionsAggregatesJobOptions
): Promise<void>;

export interface deleteAnalyticsFlowsAggregatesJobOptions {
  signal?: AbortSignal;
}
export declare function deleteAnalyticsFlowsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteAnalyticsFlowsAggregatesJobOptions
): Promise<void>;

export interface deleteAnalyticsJourneysAggregatesJobOptions {
  signal?: AbortSignal;
}
export declare function deleteAnalyticsJourneysAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteAnalyticsJourneysAggregatesJobOptions
): Promise<void>;

export interface deleteAnalyticsKnowledgeAggregatesJobOptions {
  signal?: AbortSignal;
}
export declare function deleteAnalyticsKnowledgeAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteAnalyticsKnowledgeAggregatesJobOptions
): Promise<void>;

export interface deleteAnalyticsKpiattributionsAggregatesJobOptions {
  signal?: AbortSignal;
}
export declare function deleteAnalyticsKpiattributionsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteAnalyticsKpiattributionsAggregatesJobOptions
): Promise<void>;

export interface deleteAnalyticsResolutionsAggregatesJobOptions {
  signal?: AbortSignal;
}
export declare function deleteAnalyticsResolutionsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteAnalyticsResolutionsAggregatesJobOptions
): Promise<void>;

export interface deleteAnalyticsSummariesAggregatesJobOptions {
  signal?: AbortSignal;
}
export declare function deleteAnalyticsSummariesAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteAnalyticsSummariesAggregatesJobOptions
): Promise<void>;

export interface deleteAnalyticsSurveysAggregatesJobOptions {
  signal?: AbortSignal;
}
export declare function deleteAnalyticsSurveysAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteAnalyticsSurveysAggregatesJobOptions
): Promise<void>;

export interface deleteAnalyticsTaskmanagementAggregatesJobOptions {
  signal?: AbortSignal;
}
export declare function deleteAnalyticsTaskmanagementAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteAnalyticsTaskmanagementAggregatesJobOptions
): Promise<void>;

export interface deleteAnalyticsTranscriptsAggregatesJobOptions {
  signal?: AbortSignal;
}
export declare function deleteAnalyticsTranscriptsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteAnalyticsTranscriptsAggregatesJobOptions
): Promise<void>;

export interface deleteAnalyticsUsersAggregatesJobOptions {
  signal?: AbortSignal;
}
export declare function deleteAnalyticsUsersAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteAnalyticsUsersAggregatesJobOptions
): Promise<void>;

export interface deleteAnalyticsUsersDetailsJobOptions {
  signal?: AbortSignal;
}
export declare function deleteAnalyticsUsersDetailsJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteAnalyticsUsersDetailsJobOptions
): Promise<void>;

export interface getAnalyticsActionsAggregatesJobOptions {
  signal?: AbortSignal;
}
export declare function getAnalyticsActionsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsActionsAggregatesJobOptions
): Promise<AsyncQueryStatus>;

export interface getAnalyticsActionsAggregatesJobResultsOptions {
  cursor?: string;
  signal?: AbortSignal;
}
export declare function getAnalyticsActionsAggregatesJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsActionsAggregatesJobResultsOptions
): Promise<ActionAsyncAggregateQueryResponse>;

export interface getAnalyticsAgentStatusOptions {
  signal?: AbortSignal;
}
export declare function getAnalyticsAgentStatus(
  client: GenesysPKCEClient,
  userId: string,
  options?: getAnalyticsAgentStatusOptions
): Promise<AnalyticsAgentStateAgentResponse>;

export interface getAnalyticsAgentcopilotsAggregatesJobOptions {
  signal?: AbortSignal;
}
export declare function getAnalyticsAgentcopilotsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsAgentcopilotsAggregatesJobOptions
): Promise<AsyncQueryStatus>;

export interface getAnalyticsAgentcopilotsAggregatesJobResultsOptions {
  cursor?: string;
  signal?: AbortSignal;
}
export declare function getAnalyticsAgentcopilotsAggregatesJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsAgentcopilotsAggregatesJobResultsOptions
): Promise<AgentCopilotAsyncAggregateQueryResponse>;

export interface getAnalyticsAgenticvirtualagentsAggregatesJobOptions {
  signal?: AbortSignal;
}
export declare function getAnalyticsAgenticvirtualagentsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsAgenticvirtualagentsAggregatesJobOptions
): Promise<AsyncQueryStatus>;

export interface getAnalyticsAgenticvirtualagentsAggregatesJobResultsOptions {
  cursor?: string;
  signal?: AbortSignal;
}
export declare function getAnalyticsAgenticvirtualagentsAggregatesJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsAgenticvirtualagentsAggregatesJobResultsOptions
): Promise<AgenticVirtualAgentAsyncAggregateQueryResponse>;

export interface getAnalyticsBotflowDivisionsReportingturnsOptions {
  after?: string;
  pageSize?: string;
  interval?: string;
  actionId?: string;
  sessionId?: string;
  language?: string;
  askActionResults?: string;
  signal?: AbortSignal;
}
export declare function getAnalyticsBotflowDivisionsReportingturns(
  client: GenesysPKCEClient,
  botFlowId: string,
  options?: getAnalyticsBotflowDivisionsReportingturnsOptions
): Promise<ReportingTurnsResponse>;

export interface getAnalyticsBotflowReportingturnsOptions {
  after?: string;
  pageSize?: string;
  interval?: string;
  actionId?: string;
  sessionId?: string;
  language?: string;
  askActionResults?: string;
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getAnalyticsBotflowReportingturns(
  client: GenesysPKCEClient,
  botFlowId: string,
  options?: getAnalyticsBotflowReportingturnsOptions
): Promise<ReportingTurnsResponse>;

export interface getAnalyticsBotflowSessionsOptions {
  after?: string;
  pageSize?: string;
  interval?: string;
  botResultCategories?: string;
  endLanguage?: string;
  signal?: AbortSignal;
}
export declare function getAnalyticsBotflowSessions(
  client: GenesysPKCEClient,
  botFlowId: string,
  options?: getAnalyticsBotflowSessionsOptions
): Promise<SessionsResponse>;

export interface getAnalyticsBotsAggregatesJobOptions {
  signal?: AbortSignal;
}
export declare function getAnalyticsBotsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsBotsAggregatesJobOptions
): Promise<AsyncQueryStatus>;

export interface getAnalyticsBotsAggregatesJobResultsOptions {
  cursor?: string;
  signal?: AbortSignal;
}
export declare function getAnalyticsBotsAggregatesJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsBotsAggregatesJobResultsOptions
): Promise<BotAsyncAggregateQueryResponse>;

export interface getAnalyticsCasemanagementAggregatesJobOptions {
  signal?: AbortSignal;
}
export declare function getAnalyticsCasemanagementAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsCasemanagementAggregatesJobOptions
): Promise<AsyncQueryStatus>;

export interface getAnalyticsCasemanagementAggregatesJobResultsOptions {
  cursor?: string;
  signal?: AbortSignal;
}
export declare function getAnalyticsCasemanagementAggregatesJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsCasemanagementAggregatesJobResultsOptions
): Promise<CaseManagementAsyncAggregateQueryResponse>;

export interface getAnalyticsConversationDetailsOptions {
  signal?: AbortSignal;
}
export declare function getAnalyticsConversationDetails(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getAnalyticsConversationDetailsOptions
): Promise<AnalyticsConversationWithoutAttributes>;

export interface getAnalyticsConversationsAggregatesJobOptions {
  signal?: AbortSignal;
}
export declare function getAnalyticsConversationsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsConversationsAggregatesJobOptions
): Promise<AsyncQueryStatus>;

export interface getAnalyticsConversationsAggregatesJobResultsOptions {
  cursor?: string;
  signal?: AbortSignal;
}
export declare function getAnalyticsConversationsAggregatesJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsConversationsAggregatesJobResultsOptions
): Promise<ConversationAsyncAggregateQueryResponse>;

export interface getAnalyticsConversationsDetailsOptions {
  id?: string[];
  signal?: AbortSignal;
}
export declare function getAnalyticsConversationsDetails(
  client: GenesysPKCEClient,
  options?: getAnalyticsConversationsDetailsOptions
): Promise<AnalyticsConversationWithoutAttributesMultiGetResponse>;

export interface getAnalyticsConversationsDetailsJobOptions {
  signal?: AbortSignal;
}
export declare function getAnalyticsConversationsDetailsJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsConversationsDetailsJobOptions
): Promise<AsyncQueryStatus>;

export interface getAnalyticsConversationsDetailsJobResultsOptions {
  cursor?: string;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getAnalyticsConversationsDetailsJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsConversationsDetailsJobResultsOptions
): Promise<AnalyticsConversationAsyncQueryResponse>;

export interface getAnalyticsConversationsDetailsJobsAvailabilityOptions {
  signal?: AbortSignal;
}
export declare function getAnalyticsConversationsDetailsJobsAvailability(
  client: GenesysPKCEClient,
  options?: getAnalyticsConversationsDetailsJobsAvailabilityOptions
): Promise<DataAvailabilityResponse>;

export interface getAnalyticsCopilotsAggregatesJobOptions {
  signal?: AbortSignal;
}
export declare function getAnalyticsCopilotsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsCopilotsAggregatesJobOptions
): Promise<AsyncQueryStatus>;

export interface getAnalyticsCopilotsAggregatesJobResultsOptions {
  cursor?: string;
  signal?: AbortSignal;
}
export declare function getAnalyticsCopilotsAggregatesJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsCopilotsAggregatesJobResultsOptions
): Promise<CopilotAsyncAggregateQueryResponse>;

export interface getAnalyticsDataextractionDownloadOptions {
  signal?: AbortSignal;
}
export declare function getAnalyticsDataextractionDownload(
  client: GenesysPKCEClient,
  downloadId: string,
  options?: getAnalyticsDataextractionDownloadOptions
): Promise<void>;

export interface getAnalyticsDataextractionDownloadsMetadataOptions {
  before?: string;
  after?: string;
  pageSize?: string;
  dataSchema?: string;
  dateStart?: string;
  dateEnd?: string;
  signal?: AbortSignal;
}
export declare function getAnalyticsDataextractionDownloadsMetadata(
  client: GenesysPKCEClient,
  options?: getAnalyticsDataextractionDownloadsMetadataOptions
): Promise<DataExtractionFileSchemaListing>;

export interface getAnalyticsDataretentionSettingsOptions {
  signal?: AbortSignal;
}
export declare function getAnalyticsDataretentionSettings(
  client: GenesysPKCEClient,
  options?: getAnalyticsDataretentionSettingsOptions
): Promise<AnalyticsDataRetentionResponse>;

export interface getAnalyticsEvaluationsAggregatesJobOptions {
  signal?: AbortSignal;
}
export declare function getAnalyticsEvaluationsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsEvaluationsAggregatesJobOptions
): Promise<AsyncQueryStatus>;

export interface getAnalyticsEvaluationsAggregatesJobResultsOptions {
  cursor?: string;
  signal?: AbortSignal;
}
export declare function getAnalyticsEvaluationsAggregatesJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsEvaluationsAggregatesJobResultsOptions
): Promise<EvaluationAsyncAggregateQueryResponse>;

export interface getAnalyticsFlowexecutionsAggregatesJobOptions {
  signal?: AbortSignal;
}
export declare function getAnalyticsFlowexecutionsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsFlowexecutionsAggregatesJobOptions
): Promise<AsyncQueryStatus>;

export interface getAnalyticsFlowexecutionsAggregatesJobResultsOptions {
  cursor?: string;
  signal?: AbortSignal;
}
export declare function getAnalyticsFlowexecutionsAggregatesJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsFlowexecutionsAggregatesJobResultsOptions
): Promise<FlowExecutionAsyncAggregateQueryResponse>;

export interface getAnalyticsFlowsAggregatesJobOptions {
  signal?: AbortSignal;
}
export declare function getAnalyticsFlowsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsFlowsAggregatesJobOptions
): Promise<AsyncQueryStatus>;

export interface getAnalyticsFlowsAggregatesJobResultsOptions {
  cursor?: string;
  signal?: AbortSignal;
}
export declare function getAnalyticsFlowsAggregatesJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsFlowsAggregatesJobResultsOptions
): Promise<FlowAsyncAggregateQueryResponse>;

export interface getAnalyticsJourneysAggregatesJobOptions {
  signal?: AbortSignal;
}
export declare function getAnalyticsJourneysAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsJourneysAggregatesJobOptions
): Promise<AsyncQueryStatus>;

export interface getAnalyticsJourneysAggregatesJobResultsOptions {
  cursor?: string;
  signal?: AbortSignal;
}
export declare function getAnalyticsJourneysAggregatesJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsJourneysAggregatesJobResultsOptions
): Promise<JourneyAsyncAggregateQueryResponse>;

export interface getAnalyticsKnowledgeAggregatesJobOptions {
  signal?: AbortSignal;
}
export declare function getAnalyticsKnowledgeAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsKnowledgeAggregatesJobOptions
): Promise<AsyncQueryStatus>;

export interface getAnalyticsKnowledgeAggregatesJobResultsOptions {
  cursor?: string;
  signal?: AbortSignal;
}
export declare function getAnalyticsKnowledgeAggregatesJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsKnowledgeAggregatesJobResultsOptions
): Promise<KnowledgeAsyncAggregateQueryResponse>;

export interface getAnalyticsKpiattributionsAggregatesJobOptions {
  signal?: AbortSignal;
}
export declare function getAnalyticsKpiattributionsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsKpiattributionsAggregatesJobOptions
): Promise<AsyncQueryStatus>;

export interface getAnalyticsKpiattributionsAggregatesJobResultsOptions {
  cursor?: string;
  signal?: AbortSignal;
}
export declare function getAnalyticsKpiattributionsAggregatesJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsKpiattributionsAggregatesJobResultsOptions
): Promise<KpiAttributionAsyncAggregateQueryResponse>;

export interface getAnalyticsReportingDashboardsUserOptions {
  signal?: AbortSignal;
}
export declare function getAnalyticsReportingDashboardsUser(
  client: GenesysPKCEClient,
  userId: string,
  options?: getAnalyticsReportingDashboardsUserOptions
): Promise<DashboardUser>;

export interface getAnalyticsReportingDashboardsUsersOptions {
  sortBy?: string;
  pageNumber?: number;
  pageSize?: number;
  id?: string[];
  state?: string;
  deletedOnly?: boolean;
  signal?: AbortSignal;
}
export declare function getAnalyticsReportingDashboardsUsers(
  client: GenesysPKCEClient,
  options?: getAnalyticsReportingDashboardsUsersOptions
): Promise<DashboardUserListing>;

export declare function getAnalyticsReportingDashboardsUsersAllPages(
  client: GenesysPKCEClient,
  options?: getAnalyticsReportingDashboardsUsersOptions
): Promise<DashboardUser[]>;

export interface getAnalyticsReportingExportsOptions {
  pageNumber?: number;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getAnalyticsReportingExports(
  client: GenesysPKCEClient,
  options?: getAnalyticsReportingExportsOptions
): Promise<ReportingExportJobListing>;

export declare function getAnalyticsReportingExportsAllPages(
  client: GenesysPKCEClient,
  options?: getAnalyticsReportingExportsOptions
): Promise<ReportingExportJobResponse[]>;

export interface getAnalyticsReportingExportsMetadataOptions {
  signal?: AbortSignal;
}
export declare function getAnalyticsReportingExportsMetadata(
  client: GenesysPKCEClient,
  options?: getAnalyticsReportingExportsMetadataOptions
): Promise<ReportingExportMetadataJobListing>;

export interface getAnalyticsReportingSettingsOptions {
  signal?: AbortSignal;
}
export declare function getAnalyticsReportingSettings(
  client: GenesysPKCEClient,
  options?: getAnalyticsReportingSettingsOptions
): Promise<AnalyticsReportingSettings>;

export interface getAnalyticsReportingSettingsDashboardsQueryOptions {
  name?: string;
  dashboardState?: string;
  sortBy?: string;
  pageNumber?: number;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getAnalyticsReportingSettingsDashboardsQuery(
  client: GenesysPKCEClient,
  dashboardType: string,
  dashboardAccessFilter: string,
  options?: getAnalyticsReportingSettingsDashboardsQueryOptions
): Promise<DashboardConfigurationListing>;

export declare function getAnalyticsReportingSettingsDashboardsQueryAllPages(
  client: GenesysPKCEClient,
  dashboardType: string,
  dashboardAccessFilter: string,
  options?: getAnalyticsReportingSettingsDashboardsQueryOptions
): Promise<DashboardConfiguration[]>;

export interface getAnalyticsReportingSettingsUserDashboardsOptions {
  sortBy?: string;
  pageNumber?: number;
  pageSize?: number;
  publicOnly?: boolean;
  favoriteOnly?: boolean;
  deletedOnly?: boolean;
  name?: string;
  signal?: AbortSignal;
}
export declare function getAnalyticsReportingSettingsUserDashboards(
  client: GenesysPKCEClient,
  userId: string,
  options?: getAnalyticsReportingSettingsUserDashboardsOptions
): Promise<DashboardConfigurationListing>;

export declare function getAnalyticsReportingSettingsUserDashboardsAllPages(
  client: GenesysPKCEClient,
  userId: string,
  options?: getAnalyticsReportingSettingsUserDashboardsOptions
): Promise<DashboardConfiguration[]>;

export interface getAnalyticsResolutionsAggregatesJobOptions {
  signal?: AbortSignal;
}
export declare function getAnalyticsResolutionsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsResolutionsAggregatesJobOptions
): Promise<AsyncQueryStatus>;

export interface getAnalyticsResolutionsAggregatesJobResultsOptions {
  cursor?: string;
  signal?: AbortSignal;
}
export declare function getAnalyticsResolutionsAggregatesJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsResolutionsAggregatesJobResultsOptions
): Promise<ResolutionAsyncAggregateQueryResponse>;

export interface getAnalyticsSummariesAggregatesJobOptions {
  signal?: AbortSignal;
}
export declare function getAnalyticsSummariesAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsSummariesAggregatesJobOptions
): Promise<AsyncQueryStatus>;

export interface getAnalyticsSummariesAggregatesJobResultsOptions {
  cursor?: string;
  signal?: AbortSignal;
}
export declare function getAnalyticsSummariesAggregatesJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsSummariesAggregatesJobResultsOptions
): Promise<SummaryAsyncAggregateQueryResponse>;

export interface getAnalyticsSurveysAggregatesJobOptions {
  signal?: AbortSignal;
}
export declare function getAnalyticsSurveysAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsSurveysAggregatesJobOptions
): Promise<AsyncQueryStatus>;

export interface getAnalyticsSurveysAggregatesJobResultsOptions {
  cursor?: string;
  signal?: AbortSignal;
}
export declare function getAnalyticsSurveysAggregatesJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsSurveysAggregatesJobResultsOptions
): Promise<SurveyAsyncAggregateQueryResponse>;

export interface getAnalyticsTaskmanagementAggregatesJobOptions {
  signal?: AbortSignal;
}
export declare function getAnalyticsTaskmanagementAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsTaskmanagementAggregatesJobOptions
): Promise<AsyncQueryStatus>;

export interface getAnalyticsTaskmanagementAggregatesJobResultsOptions {
  cursor?: string;
  signal?: AbortSignal;
}
export declare function getAnalyticsTaskmanagementAggregatesJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsTaskmanagementAggregatesJobResultsOptions
): Promise<TaskManagementAsyncAggregateQueryResponse>;

export interface getAnalyticsTranscriptsAggregatesJobOptions {
  signal?: AbortSignal;
}
export declare function getAnalyticsTranscriptsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsTranscriptsAggregatesJobOptions
): Promise<AsyncQueryStatus>;

export interface getAnalyticsTranscriptsAggregatesJobResultsOptions {
  cursor?: string;
  signal?: AbortSignal;
}
export declare function getAnalyticsTranscriptsAggregatesJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsTranscriptsAggregatesJobResultsOptions
): Promise<TranscriptAsyncAggregateQueryResponse>;

export interface getAnalyticsUsersAggregatesJobOptions {
  signal?: AbortSignal;
}
export declare function getAnalyticsUsersAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsUsersAggregatesJobOptions
): Promise<AsyncQueryStatus>;

export interface getAnalyticsUsersAggregatesJobResultsOptions {
  cursor?: string;
  signal?: AbortSignal;
}
export declare function getAnalyticsUsersAggregatesJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsUsersAggregatesJobResultsOptions
): Promise<UserAsyncAggregateQueryResponse>;

export interface getAnalyticsUsersDetailsJobOptions {
  signal?: AbortSignal;
}
export declare function getAnalyticsUsersDetailsJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsUsersDetailsJobOptions
): Promise<AsyncQueryStatus>;

export interface getAnalyticsUsersDetailsJobResultsOptions {
  cursor?: string;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getAnalyticsUsersDetailsJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getAnalyticsUsersDetailsJobResultsOptions
): Promise<AnalyticsUserDetailsAsyncQueryResponse>;

export interface getAnalyticsUsersDetailsJobsAvailabilityOptions {
  signal?: AbortSignal;
}
export declare function getAnalyticsUsersDetailsJobsAvailability(
  client: GenesysPKCEClient,
  options?: getAnalyticsUsersDetailsJobsAvailabilityOptions
): Promise<DataAvailabilityResponse>;

export interface patchAnalyticsReportingSettingsOptions {
  signal?: AbortSignal;
}
export declare function patchAnalyticsReportingSettings(
  client: GenesysPKCEClient,
  body: AnalyticsReportingSettings,
  options?: patchAnalyticsReportingSettingsOptions
): Promise<AnalyticsReportingSettings>;

export interface postAnalyticsActionsAggregatesJobsOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsActionsAggregatesJobs(
  client: GenesysPKCEClient,
  body: ActionAsyncAggregationQuery,
  options?: postAnalyticsActionsAggregatesJobsOptions
): Promise<AsyncQueryResponse>;

export interface postAnalyticsActionsAggregatesQueryOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsActionsAggregatesQuery(
  client: GenesysPKCEClient,
  body: ActionAggregationQuery,
  options?: postAnalyticsActionsAggregatesQueryOptions
): Promise<ActionAggregateQueryResponse>;

export interface postAnalyticsAgentcopilotsAggregatesJobsOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsAgentcopilotsAggregatesJobs(
  client: GenesysPKCEClient,
  body: AgentCopilotAsyncAggregationQuery,
  options?: postAnalyticsAgentcopilotsAggregatesJobsOptions
): Promise<AsyncQueryResponse>;

export interface postAnalyticsAgentcopilotsAggregatesQueryOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsAgentcopilotsAggregatesQuery(
  client: GenesysPKCEClient,
  body: AgentCopilotAggregationQuery,
  options?: postAnalyticsAgentcopilotsAggregatesQueryOptions
): Promise<AgentCopilotAggregateQueryResponse>;

export interface postAnalyticsAgenticvirtualagentsAggregatesJobsOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsAgenticvirtualagentsAggregatesJobs(
  client: GenesysPKCEClient,
  body: AgenticVirtualAgentAsyncAggregationQuery,
  options?: postAnalyticsAgenticvirtualagentsAggregatesJobsOptions
): Promise<AsyncQueryResponse>;

export interface postAnalyticsAgenticvirtualagentsAggregatesQueryOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsAgenticvirtualagentsAggregatesQuery(
  client: GenesysPKCEClient,
  body: AgenticVirtualAgentAggregationQuery,
  options?: postAnalyticsAgenticvirtualagentsAggregatesQueryOptions
): Promise<AgenticVirtualAgentAggregateQueryResponse>;

export interface postAnalyticsAgentsStatusCountsOptions {
  groupBy?: string[];
  signal?: AbortSignal;
}
export declare function postAnalyticsAgentsStatusCounts(
  client: GenesysPKCEClient,
  body: AgentStateCountsRequest,
  options?: postAnalyticsAgentsStatusCountsOptions
): Promise<AnalyticsAgentStateCountsResponse>;

export interface postAnalyticsAgentsStatusQueryOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsAgentsStatusQuery(
  client: GenesysPKCEClient,
  body: AgentStateQueryRequest,
  options?: postAnalyticsAgentsStatusQueryOptions
): Promise<AnalyticsAgentStateQueryResponse>;

export interface postAnalyticsBotsAggregatesJobsOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsBotsAggregatesJobs(
  client: GenesysPKCEClient,
  body: BotAsyncAggregationQuery,
  options?: postAnalyticsBotsAggregatesJobsOptions
): Promise<AsyncQueryResponse>;

export interface postAnalyticsBotsAggregatesQueryOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsBotsAggregatesQuery(
  client: GenesysPKCEClient,
  body: BotAggregationQuery,
  options?: postAnalyticsBotsAggregatesQueryOptions
): Promise<BotAggregateQueryResponse>;

export interface postAnalyticsCasemanagementAggregatesJobsOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsCasemanagementAggregatesJobs(
  client: GenesysPKCEClient,
  body: CaseManagementAsyncAggregationQuery,
  options?: postAnalyticsCasemanagementAggregatesJobsOptions
): Promise<AsyncQueryResponse>;

export interface postAnalyticsCasemanagementAggregatesQueryOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsCasemanagementAggregatesQuery(
  client: GenesysPKCEClient,
  body: CaseManagementAggregationQuery,
  options?: postAnalyticsCasemanagementAggregatesQueryOptions
): Promise<CaseManagementAggregateQueryResponse>;

export interface postAnalyticsConversationDetailsPropertiesOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsConversationDetailsProperties(
  client: GenesysPKCEClient,
  conversationId: string,
  body: PropertyIndexRequest,
  options?: postAnalyticsConversationDetailsPropertiesOptions
): Promise<PropertyIndexRequest>;

export interface postAnalyticsConversationsActivityQueryOptions {
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function postAnalyticsConversationsActivityQuery(
  client: GenesysPKCEClient,
  body: ConversationActivityQuery,
  options?: postAnalyticsConversationsActivityQueryOptions
): Promise<ConversationActivityResponse>;

export interface postAnalyticsConversationsAggregatesJobsOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsConversationsAggregatesJobs(
  client: GenesysPKCEClient,
  body: ConversationAsyncAggregationQuery,
  options?: postAnalyticsConversationsAggregatesJobsOptions
): Promise<AsyncQueryResponse>;

export interface postAnalyticsConversationsAggregatesQueryOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsConversationsAggregatesQuery(
  client: GenesysPKCEClient,
  body: ConversationAggregationQuery,
  options?: postAnalyticsConversationsAggregatesQueryOptions
): Promise<ConversationAggregateQueryResponse>;

export interface postAnalyticsConversationsDetailsJobsOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsConversationsDetailsJobs(
  client: GenesysPKCEClient,
  body: AsyncConversationQuery,
  options?: postAnalyticsConversationsDetailsJobsOptions
): Promise<AsyncQueryResponse>;

export interface postAnalyticsConversationsDetailsQueryOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsConversationsDetailsQuery(
  client: GenesysPKCEClient,
  body: ConversationQuery,
  options?: postAnalyticsConversationsDetailsQueryOptions
): Promise<AnalyticsConversationQueryResponse>;

export interface postAnalyticsCopilotsAggregatesJobsOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsCopilotsAggregatesJobs(
  client: GenesysPKCEClient,
  body: CopilotAsyncAggregationQuery,
  options?: postAnalyticsCopilotsAggregatesJobsOptions
): Promise<AsyncQueryResponse>;

export interface postAnalyticsCopilotsAggregatesQueryOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsCopilotsAggregatesQuery(
  client: GenesysPKCEClient,
  body: CopilotAggregationQuery,
  options?: postAnalyticsCopilotsAggregatesQueryOptions
): Promise<CopilotAggregateQueryResponse>;

export interface postAnalyticsDataextractionDownloadsBulkOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsDataextractionDownloadsBulk(
  client: GenesysPKCEClient,
  body: DownloadServiceRequest,
  options?: postAnalyticsDataextractionDownloadsBulkOptions
): Promise<DataExtractionFileUrlListing>;

export interface postAnalyticsEvaluationsAggregatesJobsOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsEvaluationsAggregatesJobs(
  client: GenesysPKCEClient,
  body: EvaluationAsyncAggregationQuery,
  options?: postAnalyticsEvaluationsAggregatesJobsOptions
): Promise<AsyncQueryResponse>;

export interface postAnalyticsEvaluationsAggregatesQueryOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsEvaluationsAggregatesQuery(
  client: GenesysPKCEClient,
  body: EvaluationAggregationQuery,
  options?: postAnalyticsEvaluationsAggregatesQueryOptions
): Promise<EvaluationAggregateQueryResponse>;

export interface postAnalyticsFlowexecutionsAggregatesJobsOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsFlowexecutionsAggregatesJobs(
  client: GenesysPKCEClient,
  body: FlowExecutionAsyncAggregationQuery,
  options?: postAnalyticsFlowexecutionsAggregatesJobsOptions
): Promise<AsyncQueryResponse>;

export interface postAnalyticsFlowexecutionsAggregatesQueryOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsFlowexecutionsAggregatesQuery(
  client: GenesysPKCEClient,
  body: FlowExecutionAggregationQuery,
  options?: postAnalyticsFlowexecutionsAggregatesQueryOptions
): Promise<FlowExecutionAggregateQueryResponse>;

export interface postAnalyticsFlowsActivityQueryOptions {
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function postAnalyticsFlowsActivityQuery(
  client: GenesysPKCEClient,
  body: FlowActivityQuery,
  options?: postAnalyticsFlowsActivityQueryOptions
): Promise<FlowActivityResponse>;

export interface postAnalyticsFlowsAggregatesJobsOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsFlowsAggregatesJobs(
  client: GenesysPKCEClient,
  body: FlowAsyncAggregationQuery,
  options?: postAnalyticsFlowsAggregatesJobsOptions
): Promise<AsyncQueryResponse>;

export interface postAnalyticsFlowsAggregatesQueryOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsFlowsAggregatesQuery(
  client: GenesysPKCEClient,
  body: FlowAggregationQuery,
  options?: postAnalyticsFlowsAggregatesQueryOptions
): Promise<FlowAggregateQueryResponse>;

export interface postAnalyticsFlowsObservationsQueryOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsFlowsObservationsQuery(
  client: GenesysPKCEClient,
  body: FlowObservationQuery,
  options?: postAnalyticsFlowsObservationsQueryOptions
): Promise<FlowObservationQueryResponse>;

export interface postAnalyticsJourneysAggregatesJobsOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsJourneysAggregatesJobs(
  client: GenesysPKCEClient,
  body: JourneyAsyncAggregationQuery,
  options?: postAnalyticsJourneysAggregatesJobsOptions
): Promise<AsyncQueryResponse>;

export interface postAnalyticsJourneysAggregatesQueryOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsJourneysAggregatesQuery(
  client: GenesysPKCEClient,
  body: JourneyAggregationQuery,
  options?: postAnalyticsJourneysAggregatesQueryOptions
): Promise<JourneyAggregateQueryResponse>;

export interface postAnalyticsKnowledgeAggregatesJobsOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsKnowledgeAggregatesJobs(
  client: GenesysPKCEClient,
  body: KnowledgeAsyncAggregationQuery,
  options?: postAnalyticsKnowledgeAggregatesJobsOptions
): Promise<AsyncQueryResponse>;

export interface postAnalyticsKnowledgeAggregatesQueryOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsKnowledgeAggregatesQuery(
  client: GenesysPKCEClient,
  body: KnowledgeAggregationQuery,
  options?: postAnalyticsKnowledgeAggregatesQueryOptions
): Promise<KnowledgeAggregateQueryResponse>;

export interface postAnalyticsKpiattributionsAggregatesJobsOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsKpiattributionsAggregatesJobs(
  client: GenesysPKCEClient,
  body: KpiAttributionAsyncAggregationQuery,
  options?: postAnalyticsKpiattributionsAggregatesJobsOptions
): Promise<AsyncQueryResponse>;

export interface postAnalyticsKpiattributionsAggregatesQueryOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsKpiattributionsAggregatesQuery(
  client: GenesysPKCEClient,
  body: KpiAttributionAggregationQuery,
  options?: postAnalyticsKpiattributionsAggregatesQueryOptions
): Promise<KpiAttributionAggregateQueryResponse>;

export interface postAnalyticsQueuesObservationsQueryOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsQueuesObservationsQuery(
  client: GenesysPKCEClient,
  body: QueueObservationQuery,
  options?: postAnalyticsQueuesObservationsQueryOptions
): Promise<QueueObservationQueryResponse>;

export interface postAnalyticsRatelimitsAggregatesQueryOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsRatelimitsAggregatesQuery(
  client: GenesysPKCEClient,
  body: RateLimitAggregationQuery,
  options?: postAnalyticsRatelimitsAggregatesQueryOptions
): Promise<RateLimitAggregateQueryResponse>;

export interface postAnalyticsReportingDashboardsUsersBulkRemoveOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsReportingDashboardsUsersBulkRemove(
  client: GenesysPKCEClient,
  body: string[],
  options?: postAnalyticsReportingDashboardsUsersBulkRemoveOptions
): Promise<void>;

export interface postAnalyticsReportingExportsOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsReportingExports(
  client: GenesysPKCEClient,
  body: ReportingExportJobRequest,
  options?: postAnalyticsReportingExportsOptions
): Promise<ReportingExportJobResponse>;

export interface postAnalyticsReportingSettingsDashboardsBulkRemoveOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsReportingSettingsDashboardsBulkRemove(
  client: GenesysPKCEClient,
  body: DashboardConfigurationBulkRequest,
  options?: postAnalyticsReportingSettingsDashboardsBulkRemoveOptions
): Promise<void>;

export interface postAnalyticsReportingSettingsDashboardsQueryOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsReportingSettingsDashboardsQuery(
  client: GenesysPKCEClient,
  body: DashboardConfigurationQueryRequest,
  options?: postAnalyticsReportingSettingsDashboardsQueryOptions
): Promise<DashboardConfigurationListing>;

export interface postAnalyticsResolutionsAggregatesJobsOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsResolutionsAggregatesJobs(
  client: GenesysPKCEClient,
  body: ResolutionAsyncAggregationQuery,
  options?: postAnalyticsResolutionsAggregatesJobsOptions
): Promise<AsyncQueryResponse>;

export interface postAnalyticsResolutionsAggregatesQueryOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsResolutionsAggregatesQuery(
  client: GenesysPKCEClient,
  body: ResolutionAggregationQuery,
  options?: postAnalyticsResolutionsAggregatesQueryOptions
): Promise<ResolutionAggregateQueryResponse>;

export interface postAnalyticsRoutingActivityQueryOptions {
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function postAnalyticsRoutingActivityQuery(
  client: GenesysPKCEClient,
  body: RoutingActivityQuery,
  options?: postAnalyticsRoutingActivityQueryOptions
): Promise<RoutingActivityResponse>;

export interface postAnalyticsSummariesAggregatesJobsOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsSummariesAggregatesJobs(
  client: GenesysPKCEClient,
  body: SummaryAsyncAggregationQuery,
  options?: postAnalyticsSummariesAggregatesJobsOptions
): Promise<AsyncQueryResponse>;

export interface postAnalyticsSummariesAggregatesQueryOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsSummariesAggregatesQuery(
  client: GenesysPKCEClient,
  body: SummaryAggregationQuery,
  options?: postAnalyticsSummariesAggregatesQueryOptions
): Promise<SummaryAggregateQueryResponse>;

export interface postAnalyticsSurveysAggregatesJobsOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsSurveysAggregatesJobs(
  client: GenesysPKCEClient,
  body: SurveyAsyncAggregationQuery,
  options?: postAnalyticsSurveysAggregatesJobsOptions
): Promise<AsyncQueryResponse>;

export interface postAnalyticsSurveysAggregatesQueryOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsSurveysAggregatesQuery(
  client: GenesysPKCEClient,
  body: SurveyAggregationQuery,
  options?: postAnalyticsSurveysAggregatesQueryOptions
): Promise<SurveyAggregateQueryResponse>;

export interface postAnalyticsTaskmanagementAggregatesJobsOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsTaskmanagementAggregatesJobs(
  client: GenesysPKCEClient,
  body: TaskManagementAsyncAggregationQuery,
  options?: postAnalyticsTaskmanagementAggregatesJobsOptions
): Promise<AsyncQueryResponse>;

export interface postAnalyticsTaskmanagementAggregatesQueryOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsTaskmanagementAggregatesQuery(
  client: GenesysPKCEClient,
  body: TaskManagementAggregationQuery,
  options?: postAnalyticsTaskmanagementAggregatesQueryOptions
): Promise<TaskManagementAggregateQueryResponse>;

export interface postAnalyticsTaskmanagementMetricsQueryOptions {
  after?: string;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function postAnalyticsTaskmanagementMetricsQuery(
  client: GenesysPKCEClient,
  body: TaskManagementObservationQuery,
  options?: postAnalyticsTaskmanagementMetricsQueryOptions
): Promise<TaskManagementObservationQueryResponse>;

export interface postAnalyticsTeamsActivityQueryOptions {
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function postAnalyticsTeamsActivityQuery(
  client: GenesysPKCEClient,
  body: TeamActivityQuery,
  options?: postAnalyticsTeamsActivityQueryOptions
): Promise<TeamActivityResponse>;

export interface postAnalyticsTranscriptsAggregatesJobsOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsTranscriptsAggregatesJobs(
  client: GenesysPKCEClient,
  body: TranscriptAsyncAggregationQuery,
  options?: postAnalyticsTranscriptsAggregatesJobsOptions
): Promise<AsyncQueryResponse>;

export interface postAnalyticsTranscriptsAggregatesQueryOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsTranscriptsAggregatesQuery(
  client: GenesysPKCEClient,
  body: TranscriptAggregationQuery,
  options?: postAnalyticsTranscriptsAggregatesQueryOptions
): Promise<TranscriptAggregateQueryResponse>;

export interface postAnalyticsUsersActivityQueryOptions {
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function postAnalyticsUsersActivityQuery(
  client: GenesysPKCEClient,
  body: UserActivityQuery,
  options?: postAnalyticsUsersActivityQueryOptions
): Promise<UserActivityResponse>;

export interface postAnalyticsUsersAggregatesJobsOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsUsersAggregatesJobs(
  client: GenesysPKCEClient,
  body: UserAsyncAggregationQuery,
  options?: postAnalyticsUsersAggregatesJobsOptions
): Promise<AsyncQueryResponse>;

export interface postAnalyticsUsersAggregatesQueryOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsUsersAggregatesQuery(
  client: GenesysPKCEClient,
  body: UserAggregationQuery,
  options?: postAnalyticsUsersAggregatesQueryOptions
): Promise<UserAggregateQueryResponse>;

export interface postAnalyticsUsersDetailsJobsOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsUsersDetailsJobs(
  client: GenesysPKCEClient,
  body: AsyncUserDetailsQuery,
  options?: postAnalyticsUsersDetailsJobsOptions
): Promise<AsyncQueryResponse>;

export interface postAnalyticsUsersDetailsQueryOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsUsersDetailsQuery(
  client: GenesysPKCEClient,
  body: UserDetailsQuery,
  options?: postAnalyticsUsersDetailsQueryOptions
): Promise<AnalyticsUserDetailsQueryResponse>;

export interface postAnalyticsUsersObservationsQueryOptions {
  signal?: AbortSignal;
}
export declare function postAnalyticsUsersObservationsQuery(
  client: GenesysPKCEClient,
  body: UserObservationQuery,
  options?: postAnalyticsUsersObservationsQueryOptions
): Promise<UserObservationQueryResponse>;

export interface putAnalyticsDataretentionSettingsOptions {
  signal?: AbortSignal;
}
export declare function putAnalyticsDataretentionSettings(
  client: GenesysPKCEClient,
  body: UpdateAnalyticsDataRetentionRequest,
  options?: putAnalyticsDataretentionSettingsOptions
): Promise<AnalyticsDataRetentionResponse>;

