import type { GenesysPKCEClient } from './client.min.js';

export interface ActivityCode {
  agentTimeOffSelectable?: boolean;
  category?: "OnQueueWork" | "Break" | "Meal" | "Meeting" | "OffQueueWork" | "TimeOff" | "Training" | "Unavailable";
  countsAsPaidTime?: boolean;
  countsAsWorkTime?: boolean;
  id: string;
  isActive?: boolean;
  isDefault?: boolean;
  lengthInMinutes?: number;
  metadata: WfmVersionedEntityMetadata;
  name?: string;
  selfUri?: string;
}

export interface ActivityCodeContainer {
  activityCodes?: Record<string, ActivityCode>;
  metadata: WfmVersionedEntityMetadata;
}

export interface ActivityCodeReference {
  id: string;
  selfUri?: string;
}

export interface ActivityCodeStyle {
  backgroundColor: string;
  textColorTheme: "Dark" | "Light";
}

export interface ActivityCodeSummary {
  id: string;
  name?: string;
  secondaryPresences?: SecondaryPresence[];
  selfUri?: string;
}

export interface ActivityCodesReference {
  ids?: string[];
  selfUri?: string;
}

export interface ActivityPlanAbandonRateImpactOverride {
  increaseByPercent: number;
}

export interface ActivityPlanAsaImpactOverride {
  increaseByPercent: number;
}

export interface ActivityPlanDeletionOccurrenceIds {
  ids: string[];
}

export interface ActivityPlanDeletionSessionIds {
  ids: string[];
}

export interface ActivityPlanDeletionSessionUserIds {
  ids: string[];
}

export interface ActivityPlanJobException {
  exceptionType: "UnscheduledAttendees" | "SessionsNotDeleted" | "InvalidUserIds" | "InvalidFacilitatorId" | "RuleError" | "InvalidOccurrence" | "NoScheduleFound" | "SessionUsersNotRemoved";
  occurrences: ActivityPlanOccurrenceReference[];
}

export interface ActivityPlanJobListing {
  entities?: ActivityPlanJobResponse[];
}

export interface ActivityPlanJobResponse {
  activityPlan: ActivityPlanStructureWithOccurrenceSessionsUsersReference;
  error?: ErrorBody;
  exceptions: ActivityPlanJobException[];
  id: string;
  occurrence?: ActivityPlanOccurrenceReference;
  selfUri?: string;
  status: "Processing" | "Complete" | "Error";
  type: "RunPlan" | "DeleteActivityPlan" | "DeleteOccurrence" | "DeleteOccurrences" | "DeleteSessions" | "DeleteSessionUsers" | "RunOccurrence" | "CreateSession" | "EditSession";
}

export interface ActivityPlanListItem {
  activityCode: ActivityCodeReference;
  createdBy: UserReference;
  createdDate: string;
  description: string;
  id: string;
  initialSchedulePeriod?: SchedulingPeriodBase;
  lastRunBy?: UserReference;
  lastRunDate?: string;
  managementUnits?: ManagementUnitReference[];
  modifiedBy: UserReference;
  modifiedDate: string;
  name: string;
  optimizationObjective: "FavorServiceGoals" | "FavorSchedulingAll";
  recurrenceSettings?: RecurrenceSettings;
  selfUri?: string;
  state: "Active" | "Inactive";
  type: "Individual" | "Group";
}

export interface ActivityPlanListing {
  entities?: ActivityPlanListItem[];
}

export interface ActivityPlanOccurrenceListItem {
  affectedScheduleIndexes: number[];
  createdBy: UserReference;
  edited?: boolean;
  facilitated: boolean;
  id: string;
  runDate: string;
  scheduledAttendeesCount: number;
  selfUri?: string;
  sessionCount: number;
  sessionDateRange: RequiredDateRange;
  unscheduledAttendeesCount: number;
  violationCount?: number;
}

export interface ActivityPlanOccurrenceListing {
  entities?: ActivityPlanOccurrenceListItem[];
  schedules: BuScheduleSummary[];
}

export interface ActivityPlanOccurrenceReference {
  id: string;
  selfUri?: string;
}

export interface ActivityPlanOccurrenceResponse {
  affectedSchedules: BuScheduleSummary[];
  createdBy: UserReference;
  edited?: boolean;
  facilitated: boolean;
  id: string;
  runDate: string;
  selfUri?: string;
  sessionDateRange: RequiredDateRange;
  sessions: ActivityPlanOccurrenceSessionWithAttendees[];
  unscheduledAttendees: ActivityPlanUnscheduledAttendee[];
  violations?: ActivityPlanOccurrenceViolation[];
}

export interface ActivityPlanOccurrenceSessionWithAttendees {
  attendees?: UserReference[];
  edited?: boolean;
  id: string;
  selfUri?: string;
  violations?: ActivityPlanSessionViolation[];
}

export interface ActivityPlanOccurrenceSessionsUsersStructureReference {
  id: string;
  selfUri?: string;
  sessions: ActivityPlanSessionStructureReference[];
}

export interface ActivityPlanOccurrenceViolation {
  details?: ActivityPlanViolationDetails;
  type: "MaxSessions" | "MaxSimultaneousSessions" | "MinimumOccurrenceTime" | "RecurrenceEnds";
}

export interface ActivityPlanOccurrencesDeletionJobResponse {
  activityPlan: ActivityPlanStructureWithOccurrencesReference;
  error?: ErrorBody;
  exceptions: ActivityPlanJobException[];
  id: string;
  selfUri?: string;
  status: "Processing" | "Complete" | "Error";
}

export interface ActivityPlanReference {
  id: string;
  selfUri?: string;
}

export interface ActivityPlanResponse {
  activityCode: ActivityCodeReference;
  attendeesSearchRule?: UserSearchRule;
  countsAsPaidTime: boolean;
  createdBy: UserReference;
  createdDate: string;
  description: string;
  facilitated: boolean;
  facilitatorsSearchRule?: UserSearchRule;
  fixedAvailability?: FixedAvailability[];
  groupSettings?: GroupSettings;
  id: string;
  initialSchedulePeriod: SchedulingPeriod;
  lastRunBy?: UserReference;
  lastRunDate?: string;
  lengthMinutes: number;
  managementUnits?: ManagementUnitReference[];
  modifiedBy: UserReference;
  modifiedDate: string;
  name: string;
  optimizationObjective: "FavorServiceGoals" | "FavorSchedulingAll";
  recurrenceSettings?: RecurrenceSettings;
  selfUri?: string;
  serviceGoalImpactOverrides?: ActivityPlanServiceGoalImpactOverrides;
  startTimeIncrementMinutes?: number;
  state: "Active" | "Inactive";
  transitionTimeMinutes: number;
  type: "Individual" | "Group";
}

export interface ActivityPlanRunJobResponse {
  activityPlan: ActivityPlanReference;
  error?: ErrorBody;
  exceptions: ActivityPlanJobException[];
  id: string;
  selfUri?: string;
  status: "Processing" | "Complete" | "Error";
}

export interface ActivityPlanServiceGoalImpactOverrides {
  abandonRate: ActivityPlanAbandonRateImpactOverride;
  averageSpeedOfAnswer: ActivityPlanAsaImpactOverride;
  serviceLevel: ActivityPlanServiceLevelImpactOverride;
}

export interface ActivityPlanServiceLevelImpactOverride {
  decreaseByPercent: number;
}

export interface ActivityPlanSessionStructureReference {
  id: string;
  selfUri?: string;
  users?: UserReference[];
}

export interface ActivityPlanSessionViolation {
  details?: ActivityPlanViolationDetails;
  type: string;
}

export interface ActivityPlanStructureWithOccurrenceSessionsUsersReference {
  id: string;
  occurrences: ActivityPlanOccurrenceSessionsUsersStructureReference[];
  selfUri?: string;
}

export interface ActivityPlanStructureWithOccurrencesReference {
  id: string;
  occurrences: ActivityPlanOccurrenceReference[];
  selfUri?: string;
}

export interface ActivityPlanUnscheduledAttendee {
  id?: string;
  selfUri?: string;
}

export interface ActivityPlanViolationDetails {
  actual: string;
  expected: string;
}

export interface AddAdherenceAdjustmentAdminRequest {
  lengthMinutes: number;
  reasonCodeId: string;
  startDate: string;
  status?: "Approved" | "Denied" | "Pending";
  submitterNotes?: string;
}

export interface AddAdherenceAdjustmentAgentRequest {
  lengthMinutes: number;
  reasonCodeId: string;
  startDate: string;
  submitterNotes?: string;
}

export interface AddAdherenceExplanationAdminRequest {
  lengthMinutes: number;
  notes?: string;
  startDate: string;
  status?: "Pending" | "Approved" | "Denied";
  type: "Late";
}

export interface AddAdherenceExplanationAgentRequest {
  lengthMinutes: number;
  notes?: string;
  startDate: string;
  type: "Late";
}

export interface AddOpportunityBody {
  activityCodeId: string;
  approvalType: "Automatic" | "Manual";
  capacity: number;
  deadlineDate: string;
  description?: string;
  endDate: string;
  name: string;
  openDate?: string;
  startDate: string;
}

export interface AddShiftTradeJobRequest {
  acceptableIntervals?: RequiredDateRange[];
  expirationDate?: string;
  initiatingShift: InitiatingShiftRequestItem;
  reviewNote?: string;
  target?: ShiftTradeTargetRequestItem;
}

export interface AddShiftTradeRequest {
  acceptableIntervals?: string[];
  expiration?: string;
  initiatingShiftId: string;
  receivingUserId?: string;
  scheduleId: string;
}

export interface AddWorkPlanRotationAgentRequest {
  dateRange: DateRangeWithOptionalEnd;
  position: number;
  userId: string;
}

export interface AddWorkPlanRotationRequest {
  agents?: AddWorkPlanRotationAgentRequest[];
  dateRange: DateRangeWithOptionalEnd;
  name: string;
  pattern: WorkPlanPatternRequest;
}

export interface AdherenceAdjustment {
  agent: UserReference;
  businessUnit: BusinessUnitReference;
  expired: boolean;
  id: string;
  lengthMinutes: number;
  managementUnit: ManagementUnitReference;
  metadata: WfmVersionedEntityMetadata;
  reasonCode: AdherenceAdjustmentsReasonCodeReference;
  reviewedBy?: UserReference;
  reviewedDate?: string;
  reviewerNotes?: string;
  selfUri?: string;
  startDate: string;
  status: "Approved" | "Denied" | "Pending";
  submitterNotes?: string;
}

export interface AdherenceAdjustmentsListing {
  entities?: AdherenceAdjustment[];
}

export interface AdherenceAdjustmentsReasonCode {
  id: string;
  metadata: WfmVersionedEntityMetadata;
  name?: string;
  selfUri?: string;
  state: "Active" | "Deleted" | "Inactive";
}

export interface AdherenceAdjustmentsReasonCodeReference {
  id: string;
  selfUri?: string;
}

export interface AdherenceAdjustmentsReasonCodesListing {
  entities?: AdherenceAdjustmentsReasonCode[];
}

export interface AdherenceExplanationAsyncResponse {
  job?: AdherenceExplanationJobReference;
}

export interface AdherenceExplanationJob {
  adherenceExplanation?: AdherenceExplanationResponse;
  agentQueryResponseTemplate?: AdherenceExplanationListingAgentQueryResponse;
  buQueryResponseTemplate?: AdherenceExplanationListingBuQueryResponse;
  downloadUrl?: string;
  error?: ErrorBody;
  id?: string;
  selfUri?: string;
  status?: "Processing" | "Complete" | "Error";
  type?: "AddExplanation" | "UpdateExplanation" | "QueryAgentExplanations" | "QueryBuExplanations";
}

export interface AdherenceExplanationJobReference {
  id?: string;
  selfUri?: string;
  status?: "Processing" | "Complete" | "Error";
  type?: "AddExplanation" | "UpdateExplanation" | "QueryAgentExplanations" | "QueryBuExplanations";
}

export interface AdherenceExplanationListing {
  entities?: AdherenceExplanationResponse[];
}

export interface AdherenceExplanationListingAgentQueryResponse {
  entities?: AdherenceExplanationResponse[];
}

export interface AdherenceExplanationListingBuQueryResponse {
  entities?: AdherenceExplanationResponse[];
}

export interface AdherenceExplanationNotification {
  agent?: UserReference;
  businessUnit?: BusinessUnitReference;
  id?: string;
  lengthMinutes?: number;
  managementUnit?: ManagementUnitReference;
  notes?: string;
  selfUri?: string;
  startDate?: string;
  status?: "Pending" | "Approved" | "Denied";
  type?: "Late";
}

export interface AdherenceExplanationResponse {
  agent: UserReference;
  businessUnit: BusinessUnitReference;
  id?: string;
  lengthMinutes: number;
  managementUnit: ManagementUnitReference;
  notes?: string;
  reviewedBy?: UserReference;
  reviewedDate?: string;
  selfUri?: string;
  startDate: string;
  status: "Pending" | "Approved" | "Denied";
  type: "Late";
}

export interface AdherenceSettings {
  adherenceExceptionThresholdSeconds?: number;
  adherenceTargetPercent?: number;
  ignoredActivityCategories?: IgnoredActivityCategories;
  ignoredActivityCodeIds?: IgnoredActivityCodeIds;
  nonOnQueueActivitiesEquivalent?: boolean;
  severeAlertThresholdMinutes?: number;
  trackOnQueueActivity?: boolean;
}

export interface AdminAgentScheduleBidBiddingPreference {
  agent: UserReference;
  agentScheduleBidPreferencePriorities: AgentScheduleBiddingPreferencePriority[];
  assignedScheduleSetId?: string;
  endDate?: string;
  overriddenScheduleSetId?: string;
  overrideReason?: "UnableToBid" | "ChangeOfCircumstance" | "NewHire" | "EmployeeMove";
  submitted: boolean;
}

export interface AdminAgentScheduleBidPreferenceResponse {
  downloadUrl?: string;
  result?: AdminAgentScheduleSetPreferences;
}

export interface AdminAgentScheduleSetPreferences {
  agentsScheduleBidPreferences: AdminAgentScheduleBidBiddingPreference[];
  bid?: ScheduleBidReference;
  bidGroup?: ScheduleBidGroupReference;
  id: string;
  selfUri?: string;
}

export interface AdminAgentWorkPlanBiddingPreference {
  agent: UserReference;
  assignedWorkPlan?: WorkPlanReference;
  overriddenWorkPlan?: WorkPlanReference;
  overrideReason?: "UnableToBid" | "ChangeOfCircumstance" | "NewHire" | "EmployeeMove";
  priorities?: number[];
  submitted: boolean;
}

export interface AdminAgentWorkPlanPreferenceResponse {
  agentWorkPlanBidPreferences: AdminAgentWorkPlanBiddingPreference[];
  id: string;
  selfUri?: string;
  workPlans: WorkPlanReference[];
}

export interface AdminBulkUpdateAlternativeShiftTradeState {
  metadata: WfmVersionedEntityMetadata;
  state: "Approved" | "Denied";
  tradeId: string;
}

export interface AdminBulkUpdateAlternativeShiftTradeStateRequest {
  entities?: AdminBulkUpdateAlternativeShiftTradeState[];
  managementUnitId: string;
}

export interface AdminTimeOffRequestPatch {
  activityCodeId?: string;
  dailyDurationMinutes?: number;
  durationMinutes?: number[];
  fullDayEarliestStartOffsetMinutes?: ListWrapperInteger;
  fullDayLatestEndOffsetMinutes?: ListWrapperInteger;
  fullDayManagementUnitDates?: string[];
  metadata: WfmVersionedEntityMetadata;
  notes?: string;
  paid?: boolean;
  partialDayStartDateTimes?: string[];
  payableMinutes?: number[];
  status?: "PENDING" | "APPROVED" | "DENIED";
}

export interface AgentAddOpportunityEnrollment {
  opportunityId: string;
}

export interface AgentAdherenceDayMetrics {
  actualLengthSeconds: number;
  adherencePercentage?: number;
  adherenceScheduleSeconds: number;
  conformanceActualSeconds?: number;
  conformancePercentage?: number;
  conformanceScheduleSeconds?: number;
  dayStartOffsetSeconds: number;
  exceptionCount: number;
  exceptionDurationSeconds: number;
  impactSeconds: number;
  scheduleLengthSeconds: number;
}

export interface AgentAdherenceScheduledActivity {
  activityCodeId: string;
  endOffsetSeconds: number;
  startOffsetSeconds: number;
}

export interface AgentAssignedScheduleSetList {
  agentAssignedShiftSets: AgentAssignedShiftSet[];
}

export interface AgentAssignedShiftSet {
  agents: AssignedAgentDetails[];
  effectiveWorkPlan: ShiftSetEffectiveWorkPlan;
  id: string;
  shifts: ScheduleBidScheduledShift[];
}

export interface AgentBidScheduleSetOverrideRequest {
  agentId: string;
  overrideReason?: "UnableToBid" | "ChangeOfCircumstance" | "NewHire" | "EmployeeMove";
  overrideScheduleSetId?: string;
}

export interface AgentBidWorkPlanOverrideRequest {
  agentId: string;
  overrideReason?: "UnableToBid" | "ChangeOfCircumstance" | "NewHire" | "EmployeeMove";
  overrideWorkPlanId?: string;
}

export interface AgentBulkAddOpportunityEnrollment {
  id?: string;
  opportunityId: string;
}

export interface AgentBulkAddOpportunityEnrollmentResult {
  enrollment: AgentBulkAddOpportunityEnrollment;
  error?: BulkOpportunitiesError;
  status: "Complete" | "Error";
}

export interface AgentBulkAddOpportunityEnrollmentsRequest {
  enrollments: AgentAddOpportunityEnrollment[];
}

export interface AgentBulkAddOpportunityEnrollmentsResponse {
  errorCount: number;
  results: AgentBulkAddOpportunityEnrollmentResult[];
}

export interface AgentBulkStatusUpdateOpportunityEnrollmentsRequest {
  enrollmentIds: string[];
  status: "Withdrawn";
}

export interface AgentBulkStatusUpdateOpportunityEnrollmentsResponse {
  errorCount: number;
  results: BulkOpportunitiesEnrollmentResult[];
}

export interface AgentBusinessUnitOpportunities {
  id?: string;
  opportunities: AgentQueryOpportunityResult[];
  selfUri?: string;
}

export interface AgentCountRange {
  maximum: number;
  minimum: number;
}

export interface AgentEffectiveBid {
  downloadTemplate?: AgentAssignedScheduleSetList;
  downloadUrl: string;
  effectiveDate: string;
  endDate?: string;
  id: string;
  name?: string;
  selfUri?: string;
}

export interface AgentIntegrationAssociationRequest {
  agentExternalId: string;
  integrationId: string;
  locked: boolean;
}

export interface AgentIntegrationAssociationResponse {
  agentExternalId: string;
  integration: WfmIntegrationReference;
  locked: boolean;
}

export interface AgentIntegrationsRequest {
  associatedIntegrations: AgentIntegrationAssociationRequest[];
  selectedIntegrationId?: string;
}

export interface AgentIntegrationsResponse {
  agent: UserReference;
  associatedIntegrations: AgentIntegrationAssociationResponse[];
  selectedIntegration?: WfmIntegrationReference;
  userSelected?: boolean;
}

export interface AgentManagementUnitReference {
  businessUnit?: BusinessUnitReference;
  managementUnit?: ManagementUnitReference;
  user?: UserReference;
}

export interface AgentMuQueryResponse {
  downloadUrl?: string;
  error?: ErrorBody;
  operationId: string;
  result?: AgentMuScheduleResult;
  status: "Processing" | "Complete" | "Canceled" | "Error";
}

export interface AgentMuScheduleItem {
  agent: UserReference;
  fullDayTimeOffMarkerDates: string[];
  shifts: AgentMuScheduleShift[];
}

export interface AgentMuScheduleQuery {
  endDate: string;
  startDate: string;
}

export interface AgentMuScheduleResult {
  agentSchedules: AgentMuScheduleItem[];
  referenceStartDate: string;
  visibilityRange?: ScheduleVisibilityRange;
}

export interface AgentMuScheduleShift {
  activities: AgentScheduleShiftActivity[];
  lengthMinutes: number;
  startOffsetMinutes: number;
}

export interface AgentOpportunityEnrollmentResult {
  denialCode?: "ManuallyDenied" | "AutomaticallyClosed" | "ManuallyClosed" | "CapacityFull" | "ScheduleConflict";
  id?: string;
  metadata: WfmVersionedEntityMetadata;
  reviewNote?: string;
  schedule?: BuScheduleReference;
  scheduleChangeConstraintEvaluation?: OpportunityScheduleChangeConstraintEvaluation;
  shiftActivityRuleEvaluation?: OpportunityShiftActivityRuleEvaluation;
  status: "Pending" | "Approved" | "Denied" | "Withdrawn" | "Processing";
  systemMessageCode?: string;
}

export interface AgentPossibleWorkShiftsRequest {
  weekCount: number;
  weekStartDate: string;
}

export interface AgentPossibleWorkShiftsResponse {
  pattern?: number[];
  schedulerIntervalLengthMinutes?: number;
  timeZone?: string;
  weekStartDate?: string;
  weeklyPossibleWorkShifts?: PossibleWorkShiftsForWeek[];
}

export interface AgentQueryAdherenceAdjustmentsRequest {
  endDate: string;
  reasonCodeIds?: string[];
  startDate: string;
  statuses?: string[];
  submitterIds?: string[];
}

export interface AgentQueryAdherenceExplanationsRequest {
  endDate: string;
  startDate: string;
}

export interface AgentQueryAdherenceExplanationsResponse {
  downloadUrl?: string;
  job?: AdherenceExplanationJobReference;
  result?: AdherenceExplanationListingAgentQueryResponse;
}

export interface AgentQueryOpportunities {
  businessUnits: AgentBusinessUnitOpportunities[];
  nextStartDate?: string;
}

export interface AgentQueryOpportunitiesResponse {
  downloadUrl?: string;
  result?: AgentQueryOpportunities;
}

export interface AgentQueryOpportunityResult {
  activityCodeId: string;
  capacity: number;
  deadlineDate: string;
  description?: string;
  endDate: string;
  enrollment?: AgentOpportunityEnrollmentResult;
  enrollmentCounts: PendingAndApprovedOpportunityEnrollmentCounts;
  id?: string;
  metadata: WfmVersionedEntityMetadata;
  name: string;
  startDate: string;
  status: "Draft" | "Published" | "Open" | "Pending" | "Closed";
}

export interface AgentQueueTimeRequest {
  agentId: string;
  onQueueActivityCodeIds?: string[];
  onQueueLengthMinutesPerInterval: number[];
  startOffsetMinutes: number[];
}

export interface AgentScheduleBid {
  bidType: "WorkPlanBid" | "ScheduleBid";
  bidWindowEndDate: string;
  bidWindowStartDate: string;
  effectiveDate: string;
  id: string;
  name?: string;
  selfUri?: string;
  status: "Draft" | "Locked" | "Optimized" | "Scheduled" | "Open" | "Closed" | "Processed" | "Published";
}

export interface AgentScheduleBidScheduleSetResponse {
  downloadTemplate?: BidGroupScheduleSet;
  downloadUrl: string;
}

export interface AgentScheduleBiddingPreferencePriority {
  priority?: number;
  scheduleSetId: string;
}

export interface AgentScheduleBiddingPreferenceResponse {
  agentScheduleBidPreferences: AgentScheduleBiddingPreferencePriority[];
  assignedScheduleSetId?: string;
  id?: string;
  overriddenScheduleSetId?: string;
  overrideReason?: "UnableToBid" | "ChangeOfCircumstance" | "NewHire" | "EmployeeMove";
  selfUri?: string;
  submitted: boolean;
}

export interface AgentScheduleBids {
  agentScheduleBids: AgentScheduleBid[];
  businessUnit: BusinessUnitReference;
  id?: string;
  selfUri?: string;
}

export interface AgentScheduleShiftActivity {
  activityCategory: "OnQueueWork" | "Break" | "Meal" | "Meeting" | "OffQueueWork" | "TimeOff" | "Training" | "Unavailable";
  lengthMinutes: number;
  startOffsetMinutes: number;
}

export interface AgentScheduleUnavailableTime {
  notes?: string;
  timeSpan: WfmTimeSpan;
}

export interface AgentTimeOffRequestPatch {
  fullDayEarliestStartOffsetMinutes?: ListWrapperInteger;
  fullDayLatestEndOffsetMinutes?: ListWrapperInteger;
  markedAsRead?: boolean;
  notes?: string;
  status?: "CANCELED";
}

export interface AgentUpdateAlternativeShiftTradeRequest {
  metadata: WfmVersionedEntityMetadata;
  reviewNote?: string;
  state?: "Canceled";
}

export interface AgentWorkPlan {
  constrainWeeklyPaidTime: boolean;
  flexibleWeeklyPaidTime: boolean;
  id: string;
  name?: string;
  optionalDays?: SetWrapperDayOfWeek;
  selfUri?: string;
  shifts: AgentWorkPlanShift[];
  weeklyExactPaidMinutes: number;
  weeklyMaximumPaidMinutes: number;
  weeklyMinimumPaidMinutes: number;
}

export interface AgentWorkPlanActivity {
  countsAsPaidTime: boolean;
  lengthMinutes: number;
}

export interface AgentWorkPlanBid {
  bidType?: "WorkPlanBid" | "ScheduleBid";
  bidWindowEndDate: string;
  bidWindowStartDate: string;
  effectiveDate: string;
  id: string;
  name?: string;
  selfUri?: string;
  status: "Draft" | "Locked" | "Optimized" | "Scheduled" | "Open" | "Closed" | "Processed" | "Published";
  workPlanFieldsVisibleToAgents: string[];
}

export interface AgentWorkPlanBiddingPreference {
  priority?: number;
  workPlan: WorkPlanReference;
}

export interface AgentWorkPlanBiddingPreferenceRequest {
  priority?: number;
  workPlanId: string;
}

export interface AgentWorkPlanBiddingPreferenceResponse {
  agentWorkPlanBidPreferences: AgentWorkPlanBiddingPreference[];
  assignedWorkPlan?: WorkPlanReference;
  id?: string;
  overriddenWorkPlan?: WorkPlanReference;
  overrideReason?: "UnableToBid" | "ChangeOfCircumstance" | "NewHire" | "EmployeeMove";
  selfUri?: string;
  submitted: boolean;
}

export interface AgentWorkPlanBids {
  agentWorkPlanBids: AgentWorkPlanBid[];
  businessUnit?: BusinessUnitReference;
  id?: string;
  selfUri?: string;
}

export interface AgentWorkPlanListResponse {
  entities?: AgentWorkPlan[];
  managementUnit: ManagementUnitReference;
}

export interface AgentWorkPlanShift {
  activities: AgentWorkPlanActivity[];
  constrainLatestStopTime: boolean;
  days: SetWrapperDayOfWeek;
  earliestStartTimeMinutesFromMidnight: number;
  earliestStopTimeMinutesFromMidnight: number;
  exactPaidTimeMinutes: number;
  exactStartTimeMinutesFromMidnight: number;
  flexiblePaidTime: boolean;
  flexibleStartTime: boolean;
  latestStartTimeMinutesFromMidnight: number;
  latestStopTimeMinutesFromMidnight: number;
  maximumPaidTimeMinutes: number;
  minimumPaidTimeMinutes: number;
}

export interface AgentWorkPlans {
  user: UserReference;
  workPlanLookupKeysPerWeek: number[];
}

export interface AgentsBidAssignedScheduleSetOverrideRequest {
  agentScheduleSetOverrides: AgentBidScheduleSetOverrideRequest[];
}

export interface AgentsBidAssignedWorkPlanOverrideRequest {
  agentWorkPlanOverrides: AgentBidWorkPlanOverrideRequest[];
}

export interface AgentsEffectiveScheduleSetResponse {
  effectiveBids: AgentEffectiveBid[];
}

export interface AgentsIntegrationsListing {
  entities?: AgentIntegrationsResponse[];
}

export interface AgentsWorkPlansResponse {
  downloadUrl?: string;
  result?: MuAgentsWorkPlansResult;
}

export interface AggregatedExportJobRequest {
  dateEnd?: string;
  dateStart?: string;
  delimiter?: string;
  granularity?: "FifteenMinutes" | "ThirtyMinutes" | "SixtyMinutes" | "Day" | "Week";
  planningGroupIds?: string[];
  timeZone?: string;
}

export interface AggregatedExportSnapshotJobRequest {
  dateEnd?: string;
  dateStart?: string;
  delimiter?: string;
  granularity?: "FifteenMinutes" | "ThirtyMinutes" | "SixtyMinutes" | "Day" | "Week";
  planningGroupIds?: string[];
  snapshotId: "OneDayAgo" | "OneWeekAgo" | "OneMonthAgo" | "ThreeMonthsAgo" | "SixMonthsAgo" | "OneYearAgo" | "EighteenMonthsAgo" | "TwoYearsAgo";
  timeZone?: string;
}

export interface AggregatedHistoricalExportJobResponse {
  id?: string;
  selfUri?: string;
}

export interface AggregatedHistoricalExportJobStatus {
  downloadUrl?: string;
  error?: CsvExportErrorDetails;
  id: string;
  selfUri?: string;
  status: "Processing" | "Complete" | "Error";
}

export interface AggregatedSessionExportJobResponse {
  id?: string;
  selfUri?: string;
}

export interface AggregatedSessionExportJobStatus {
  downloadUrl?: string;
  error?: CsvExportErrorDetails;
  id: string;
  selfUri?: string;
  status: "Processing" | "Complete" | "Error";
}

export interface AggregatedSnapshotExportJobResponse {
  id?: string;
  selfUri?: string;
}

export interface AggregatedSnapshotExportJobStatus {
  downloadUrl?: string;
  error?: CsvExportErrorDetails;
  id: string;
  selfUri?: string;
  status: "Processing" | "Complete" | "Error";
}

export interface AlternativeShiftAgentScheduledShift {
  activities: BuAgentScheduleActivity[];
  dayIndex: number;
  lengthMinutes: number;
  referenceKey: string;
  startDate: string;
}

export interface AlternativeShiftAsyncResponse {
  job: AlternativeShiftJobReference;
}

export interface AlternativeShiftBuSettingsResponse {
  enabledGranularities: string[];
  metadata: WfmVersionedEntityMetadata;
  minMinutesBeforeStartTime: number;
  retainedActivityCategories: string[];
}

export interface AlternativeShiftBulkUpdateTradesResponseTemplate {
  entities?: AlternativeShiftTradeBulkUpdateTemplateItem[];
}

export interface AlternativeShiftJobReference {
  id?: string;
  selfUri?: string;
  status: "Processing" | "Complete" | "Error";
  type: "ListOffers" | "SearchOffers" | "ListUserTrades" | "SearchTrades" | "BulkUpdateTrades";
}

export interface AlternativeShiftJobResponse {
  bulkUpdateTradesResults?: AlternativeShiftBulkUpdateTradesResponseTemplate;
  downloadUrl?: string;
  error?: ErrorBody;
  id?: string;
  selfUri?: string;
  status: "Processing" | "Complete" | "Error";
  type: "ListOffers" | "SearchOffers" | "ListUserTrades" | "SearchTrades" | "BulkUpdateTrades";
  viewOffersResults?: AlternativeShiftOffersViewResponseTemplate;
  viewTradesResults?: AlternativeShiftTradesViewResponseTemplate;
}

export interface AlternativeShiftNotification {
  granularity: "Daily";
  id?: string;
  initiatingShiftDate: string;
  initiatingUser: UserReference;
  newState?: "Canceled" | "Denied" | "Expired" | "Submitted" | "Approved";
  receivingShiftDate?: string;
  receivingUser?: UserReference;
  selfUri?: string;
  weekDate: string;
}

export interface AlternativeShiftOffersRequest {
  queryWeekDate: string;
  schedule: AlternativeShiftScheduleLookup;
}

export interface AlternativeShiftOffersViewResponseTemplate {
  agentId: string;
  alternativeDays: AlternativeShiftAgentScheduledShift[];
  businessUnitId: string;
  jobId: string;
  managementUnitId: string;
  offerWeekDate: string;
  schedule: AlternativeShiftScheduleLookup;
  shifts: AlternativeShiftAgentScheduledShift[];
}

export interface AlternativeShiftScheduleLookup {
  id: string;
  weekDate: string;
}

export interface AlternativeShiftSearchOffersRequest {
  acceptableIntervals?: string[];
  initiatingShift: InitiatingAlternativeShift;
  queryWeekDate: string;
  schedule: AlternativeShiftScheduleLookup;
}

export interface AlternativeShiftTradeBulkUpdateTemplateItem {
  adminDateReviewed?: string;
  adminReviewedBy?: UserReference;
  failureReason?: "TransitionNotAllowed" | "NotAuthorized";
  metadata: WfmVersionedEntityMetadata;
  state: "Canceled" | "Denied" | "Expired" | "Submitted" | "Approved";
  tradeId: string;
}

export interface AlternativeShiftTradeListing {
  entities?: AlternativeShiftTradeResponse[];
}

export interface AlternativeShiftTradeResponse {
  adminDateReviewed?: string;
  adminReviewedBy?: UserReference;
  existingShifts: AlternativeShiftAgentScheduledShift[];
  expirationDate?: string;
  id?: string;
  managementUnit: ManagementUnitReference;
  metadata: WfmVersionedEntityMetadata;
  offeredShifts: AlternativeShiftAgentScheduledShift[];
  processingStatus?: "Error" | "WaitingForScheduleUpdate" | "ScheduleUpdating" | "ScheduleUpdated" | "WaitingForReview" | "Reviewing";
  reviewNote?: string;
  schedule: AlternativeShiftScheduleLookup;
  selfUri?: string;
  shiftOfferJobId: string;
  state: "Canceled" | "Denied" | "Expired" | "Submitted" | "Approved";
  systemDateReviewed?: string;
  user: UserReference;
  violations: string[];
  weekDate?: string;
}

export interface AlternativeShiftTradesViewResponseTemplate {
  entities?: AlternativeShiftTradeResponse[];
}

export interface AssignedAgentDetails {
  endDate?: string;
  id: string;
}

export interface AsyncForecastOperationResult {
  operationId?: string;
  progress?: number;
  result?: BuShortTermForecast;
  status?: "Processing" | "Complete" | "Canceled" | "Error";
}

export interface AsyncIntradayResponse {
  operationId?: string;
  result?: BuIntradayResponse;
  status?: "Processing" | "Complete" | "Canceled" | "Error";
}

export interface AvailabilityRange {
  earliestStartMinutesFromMidnight: number;
  latestEndMinutesFromMidnight: number;
}

export interface AvailableTimeOffRange {
  availableMinutesPerInterval?: number[];
  granularity?: "Daily" | "FifteenMinutes";
  startDate?: string;
  timeOffLimit?: TimeOffLimitReference;
  waitlistEnabled?: boolean;
  waitlistedRequestsPerInterval?: number[];
}

export interface AvailableTimeOffRequest {
  activityCodeId: string;
  dateRanges?: LocalDateRange[];
  supportedGranularities?: string[];
}

export interface AvailableTimeOffResponse {
  values?: AvailableTimeOffRange[];
}

export interface BidGroupScheduleSet {
  shiftSets: ShiftSet[];
}

export interface BidGroupWorkPlanRequest {
  agentCountRange?: AgentCountRange;
  overrideAgentCount?: number;
  suggestedAgentCount?: number;
  workPlanId: string;
}

export interface BidGroupWorkPlanResponse {
  agentCountRange?: AgentCountRange;
  id?: string;
  managementUnit?: ManagementUnitReference;
  overrideAgentCount?: number;
  selfUri?: string;
  suggestedAgentCount?: number;
}

export interface BidGroupWorkPlanRotationRequest {
  agentCount: number;
  workPlanRotationId: string;
}

export interface BidGroupWorkPlanRotationResponse {
  agentCount: number;
  id: string;
  managementUnit: ManagementUnitReference;
  selfUri?: string;
}

export interface BuAbandonRate {
  include: boolean;
  percent?: number;
}

export interface BuActivitySettingsRequest {
  defaultActivityCodeId?: string;
}

export interface BuActivitySettingsResponse {
  defaultActivityCode?: ActivityCodeReference;
}

export interface BuAdherenceAdjustmentsQueryJob {
  downloadUrl?: string;
  error?: ErrorBody;
  id: string;
  result?: AdherenceAdjustmentsListing;
  selfUri?: string;
  status?: "Processing" | "Complete" | "Error";
}

export interface BuAdherenceAdjustmentsQueryJobsReference {
  createdDate: string;
  id: string;
  selfUri?: string;
  status: "Processing" | "Complete" | "Error";
}

export interface BuAdherenceAdjustmentsQueryJobsReferenceListing {
  entities?: BuAdherenceAdjustmentsQueryJobsReference[];
}

export interface BuAdherenceAdjustmentsSettings {
  metadata: WfmVersionedEntityMetadata;
  submissionRangeConstraintDays: number;
}

export interface BuAgentScheduleActivity {
  activityCodeId: string;
  description: string;
  externalActivityId?: string;
  externalActivityType?: "ActivityPlan" | "Coaching" | "Learning" | "Opportunity";
  lengthMinutes: number;
  paid?: boolean;
  payableMinutes?: number;
  startDate: string;
  timeOffRequestId?: string;
  timeOffRequestSyncVersion?: number;
}

export interface BuAgentScheduleHistoryChange {
  deletes?: BuAgentScheduleHistoryDeletedChange;
  fullDayTimeOffMarkers?: BuFullDayTimeOffMarker[];
  metadata?: BuAgentScheduleHistoryChangeMetadata;
  shifts?: BuAgentScheduleShift[];
}

export interface BuAgentScheduleHistoryChangeMetadata {
  dateModified?: string;
  modifiedBy?: UserReference;
}

export interface BuAgentScheduleHistoryDeletedChange {
  agentSchedule?: boolean;
  fullDayTimeOffMarkerDates?: string[];
  shiftIds?: string[];
}

export interface BuAgentScheduleHistoryDroppedChange {
  deletes?: BuAgentScheduleHistoryDeletedChange;
  fullDayTimeOffMarkerDates?: string[];
  metadata?: BuAgentScheduleHistoryChangeMetadata;
  shiftIds?: string[];
}

export interface BuAgentScheduleHistoryResponse {
  basePublishedSchedule?: BuAgentScheduleHistoryChange;
  changes?: BuAgentScheduleHistoryChange[];
  droppedChanges?: BuAgentScheduleHistoryDroppedChange[];
  priorPublishedSchedules?: BuScheduleReference[];
}

export interface BuAgentSchedulePublishedScheduleReference {
  id?: string;
  selfUri?: string;
  weekCount?: number;
  weekDate?: string;
}

export interface BuAgentScheduleQueryResponse {
  fullDayTimeOffMarkers?: BuFullDayTimeOffMarker[];
  metadata?: WfmVersionedEntityMetadata;
  shifts?: BuAgentScheduleShift[];
  user?: UserReference;
  workPlan?: WorkPlanReference;
  workPlansPerWeek?: WorkPlanReference[];
}

export interface BuAgentScheduleRescheduleResponse {
  fullDayTimeOffMarkers?: BuFullDayTimeOffMarker[];
  shifts?: BuAgentScheduleShift[];
  user?: UserReference;
  workPlan?: WorkPlanReference;
  workPlansPerWeek?: WorkPlanReference[];
}

export interface BuAgentScheduleSearchResponse {
  fullDayTimeOffMarkers?: BuFullDayTimeOffMarker[];
  shifts?: BuAgentScheduleShift[];
  user?: UserReference;
  workPlansPerWeek?: WorkPlanReference[];
}

export interface BuAgentScheduleShift {
  activities?: BuAgentScheduleActivity[];
  id?: string;
  lengthMinutes?: number;
  manuallyEdited?: boolean;
  schedule?: BuScheduleReference;
  startDate?: string;
  workPlanId?: string;
  workPlanShiftId?: string;
}

export interface BuAgentScheduleShiftRequest {
  activities?: BuAgentScheduleActivity[];
  id?: string;
  lengthMinutes?: number;
  manuallyEdited?: boolean;
  schedule?: BuScheduleReference;
  startDate?: string;
  workPlanId?: ValueWrapperString;
  workPlanShiftId?: ValueWrapperString;
}

export interface BuAgentScheduleUpdate {
  shiftStartDates?: string[];
  type?: "Added" | "Edited" | "Deleted";
}

export interface BuAgentSchedulesQueryResponse {
  agentSchedules?: BuAgentScheduleQueryResponse[];
  businessUnitTimeZone?: string;
}

export interface BuAgentSchedulesSearchResponseBuAgentScheduleSearchResponse {
  agentSchedules?: BuAgentScheduleSearchResponse[];
  businessUnitTimeZone?: string;
  publishedSchedules?: BuAgentSchedulePublishedScheduleReference[];
}

export interface BuAlternativeShiftJobResponse {
  bulkUpdateTradesResults?: AlternativeShiftBulkUpdateTradesResponseTemplate;
  downloadUrl?: string;
  error?: ErrorBody;
  id: string;
  selfUri?: string;
  status: "Processing" | "Complete" | "Error";
  type: "ListOffers" | "SearchOffers" | "ListUserTrades" | "SearchTrades" | "BulkUpdateTrades";
  viewOffersResults?: AlternativeShiftOffersViewResponseTemplate;
  viewTradesResults?: AlternativeShiftTradesViewResponseTemplate;
}

export interface BuAsyncAgentSchedulesQueryResponse {
  downloadUrl?: string;
  operationId?: string;
  progress?: number;
  result?: BuAgentSchedulesQueryResponse;
  status?: "Processing" | "Complete" | "Canceled" | "Error";
}

export interface BuAsyncAgentSchedulesSearchResponse {
  downloadUrl?: string;
  operationId?: string;
  progress?: number;
  result?: BuAgentSchedulesSearchResponseBuAgentScheduleSearchResponse;
  status?: "Processing" | "Complete" | "Canceled" | "Error";
}

export interface BuAsyncScheduleResponse {
  operationId?: string;
  result?: BuScheduleMetadata;
  status?: "Processing" | "Complete" | "Canceled" | "Error";
}

export interface BuAsyncScheduleRunResponse {
  operationId?: string;
  result?: BuScheduleRun;
  status?: "Processing" | "Complete" | "Canceled" | "Error";
}

export interface BuAverageSpeedOfAnswer {
  include: boolean;
  seconds?: number;
}

export interface BuConvertTimeOffGranularityLimitJobListing {
  entities?: BuConvertTimeOffLimitGranularityJobResponse[];
}

export interface BuConvertTimeOffLimitGranularityJobProgress {
  dateEarliestComplete?: string;
  dateLatestComplete?: string;
  numberOfDaysComplete?: number;
  percentageComplete?: number;
}

export interface BuConvertTimeOffLimitGranularityJobRequest {
  fullDayTimeOffStartTime?: string;
  granularity: "Daily" | "FifteenMinutes";
}

export interface BuConvertTimeOffLimitGranularityJobResponse {
  error?: ErrorBody;
  id: string;
  progress?: BuConvertTimeOffLimitGranularityJobProgress;
  selfUri?: string;
  status: "Complete" | "Error" | "Processing";
  timeOffLimit: BuTimeOffLimitReference;
}

export interface BuCopyScheduleRequest {
  description: string;
  includeForecast?: boolean;
  weekDate: string;
}

export interface BuCreateBlankScheduleRequest {
  description: string;
  shortTermForecast?: BuShortTermForecastReference;
  weekCount: number;
}

export interface BuCreateTimeOffLimitRequest {
  fullDayTimeOffStartTime?: string;
  granularity?: "Daily" | "FifteenMinutes";
  managementUnitId?: string;
  staffingGroupId?: string;
}

export interface BuCreateTimeOffPlanRequest {
  activityCodeIds?: string[];
  autoApprovalRule?: "Never" | "Always" | "CheckLimits" | "CheckActivityCodes" | "CheckLimitsAndActivityCodes";
  autoPublishApprovedTimeOffRequests?: boolean;
  businessUnitAssociation?: CreateTimeOffPlanBusinessUnitAssociation;
  countAgainstTimeOffLimits?: boolean;
  daysBeforeStartToExpireFromWaitlist?: number;
  enabled?: boolean;
  hrisTimeOffType?: HrisTimeOffType;
  managementUnitAssociation?: CreateTimeOffPlanManagementUnitAssociation;
  name: string;
  overrideDates?: OverrideDate[];
  restrictedActivityCodeIds?: string[];
}

export interface BuCurrentAgentScheduleSearchResponse {
  agentSchedules?: BuScheduleSearchAgentScheduleResponse[];
  businessUnitTimeZone?: string;
  endDate?: string;
  publishedSchedules?: BuAgentSchedulePublishedScheduleReference[];
  startDate?: string;
  updates?: BuAgentScheduleUpdate[];
  visibilityRange?: ScheduleVisibilityRange;
}

export interface BuForecastGenerationPlanningGroupResult {
  metricResults?: BuForecastTimeSeriesResult[];
  planningGroupId?: string;
}

export interface BuForecastGenerationResult {
  planningGroupResults?: BuForecastGenerationPlanningGroupResult[];
}

export interface BuForecastModificationResponse {
  displayGranularity: string;
  enabled: boolean;
  endIntervalIndex?: number;
  granularity: string;
  legacyMetric?: "AverageAfterCallWorkTimeSeconds" | "AverageHandleTimeSeconds" | "AverageTalkTimeSeconds" | "Offered";
  metric: "Offered" | "AverageHandleTimeSeconds";
  planningGroupIds: string[];
  secondaryGranularity?: string;
  secondaryValues?: WfmForecastModificationIntervalOffsetValue[];
  startIntervalIndex?: number;
  type: "MinimumPerInterval" | "MaximumPerInterval" | "SetValuePerInterval" | "ChangeValuePerInterval" | "ChangePercentPerInterval" | "SetValueOverRange" | "ChangeValueOverRange" | "SetValuesForIntervalSet" | "SetMultiGranularityValuesForIntervalSet";
  value?: number;
  values: WfmForecastModificationIntervalOffsetValue[];
}

export interface BuForecastResult {
  planningGroups?: ForecastPlanningGroupData[];
  referenceStartDate?: string;
  weekCount?: number;
  weekNumber?: number;
}

export interface BuForecastResultResponse {
  downloadUrl?: string;
  result?: BuForecastResult;
}

export interface BuForecastStaffingRequirementsResult {
  downloadUrl: string;
  downloadUrlExpirationDate: string;
  planningGroupStaffingRequirements?: StaffingRequirementsPlanningGroupData[];
  weekNumber: number;
}

export interface BuForecastStaffingRequirementsResultResponse {
  businessUnitId: string;
  forecast: BuShortTermForecastReference;
  intervalLengthMinutes: number;
  referenceStartDate: string;
  results?: BuForecastStaffingRequirementsResult[];
  state: "Processing" | "Complete" | "Error";
  weekCount: number;
}

export interface BuForecastTimeSeriesResult {
  forecastType?: "LongTerm" | "ShortTerm";
  forecastingMethod?: string;
  metric?: "Offered" | "AverageHandleTimeSeconds";
}

export interface BuFullDayTimeOffMarker {
  activityCodeId?: string;
  businessUnitDate?: string;
  delete?: boolean;
  description?: string;
  endOffsetMinutes?: number;
  lengthMinutes?: number;
  paid?: boolean;
  payableMinutes?: number;
  startOffsetMinutes?: number;
  timeOffRequestId?: string;
  timeOffRequestSyncVersion?: number;
}

export interface BuGenerateScheduleRequest {
  description: string;
  options?: SchedulingOptionsRequest;
  shortTermForecast?: BuShortTermForecastReference;
  weekCount: number;
}

export interface BuGetCurrentAgentScheduleRequest {
  endDate: string;
  startDate: string;
}

export interface BuHeadcountForecastBuPlanningGroupHeadcountForecastResult {
  entities?: BuPlanningGroupHeadcountForecastResult[];
  referenceStartDate?: string;
}

export interface BuHeadcountForecastBuPlanningGroupHeadcountForecastUploadSchema {
  entities?: BuPlanningGroupHeadcountForecastUploadSchema[];
  referenceStartDate?: string;
}

export interface BuHeadcountForecastResponse {
  downloadUrl?: string;
  result?: BuHeadcountForecastBuPlanningGroupHeadcountForecastResult;
}

export interface BuImportAgentScheduleUploadSchema {
  fullDayTimeOffMarkers?: BuFullDayTimeOffMarker[];
  shifts?: BuAgentScheduleShiftRequest[];
  userId: string;
  workPlanId?: ValueWrapperString;
  workPlanIdsPerWeek?: ListWrapperString;
}

export interface BuImportShortTermForecastSchema {
  canUseForScheduling?: boolean;
  description: string;
  longTermPlanningGroups?: LongTermForecastPlanningGroupData[];
  planningGroups: ForecastPlanningGroupData[];
  weekCount: number;
}

export interface BuImportTimeOffLimitValue {
  importDateTime: string;
  importMinutes?: number;
}

export interface BuImportTimeOffLimitValuesRequest {
  uploadKey: string;
}

export interface BuImportTimeOffLimitValuesSchema {
  limitValues: BuImportTimeOffLimitValue[];
  metadata: WfmVersionedEntityMetadata;
}

export interface BuImportTimeOffLimitValuesUploadResponse {
  headers?: Record<string, string>;
  uploadBodySchema?: BuImportTimeOffLimitValuesSchema;
  uploadKey?: string;
  url?: string;
}

export interface BuIntradayDataGroup {
  forecastDataPerInterval?: BuIntradayForecastData[];
  forecastDataSummary?: BuIntradayForecastData;
  mediaType?: "Voice" | "Chat" | "Email" | "Callback" | "Message" | "Workitem";
  performancePredictionDataPerInterval?: IntradayPerformancePredictionData[];
  performancePredictionDataSummary?: IntradayPerformancePredictionData;
  scheduleDataPerInterval?: BuIntradayScheduleData[];
  scheduleDataSummary?: BuIntradayScheduleData;
}

export interface BuIntradayForecastData {
  averageHandleTimeSeconds?: number;
  offered?: number;
}

export interface BuIntradayResponse {
  categories?: string[];
  endDate?: string;
  intervalLengthMinutes?: number;
  intradayDataGroupings?: BuIntradayDataGroup[];
  noDataReason?: "NoPublishedSchedule" | "NoSourceForecast";
  schedule?: BuScheduleReference;
  shortTermForecast?: BuShortTermForecastReference;
  startDate?: string;
}

export interface BuIntradayScheduleData {
  onQueueTimeSeconds?: number;
}

export interface BuListAlternativeShiftTradesResponse {
  job?: BuAlternativeShiftJobResponse;
  result?: AlternativeShiftTradeListing;
}

export interface BuManagementUnitScheduleSummary {
  agentCount?: number;
  agents?: UserReference[];
  endDate?: string;
  managementUnit?: ManagementUnitReference;
  startDate?: string;
}

export interface BuNotificationSettingsRequest {
  scheduling?: BuScheduleNotificationsSettingsRequest;
}

export interface BuNotificationSettingsResponse {
  scheduling?: BuScheduleNotificationsSettingsResponse;
}

export interface BuPlanningGroupHeadcountForecastResult {
  planningGroup?: PlanningGroupReference;
  requiredPerInterval?: number[];
  requiredWithoutShrinkagePerInterval?: number[];
}

export interface BuPlanningGroupHeadcountForecastUploadSchema {
  planningGroupId: string;
  requiredPerInterval?: number[];
  requiredWithoutShrinkagePerInterval?: number[];
}

export interface BuQueryAdherenceAdjustmentsRequest {
  endDate: string;
  managementUnitIds?: string[];
  reasonCodeIds?: string[];
  startDate: string;
  statuses?: string[];
  submitterIds?: string[];
  userIds?: string[];
}

export interface BuQueryAdherenceExplanationsRequest {
  agentIds?: string[];
  endDate: string;
  managementUnitIds?: string[];
  startDate: string;
}

export interface BuQueryAdherenceExplanationsResponse {
  downloadUrl?: string;
  job?: AdherenceExplanationJobReference;
  result?: AdherenceExplanationListingBuQueryResponse;
}

export interface BuQueryAgentSchedulesRequest {
  managementUnitId: string;
  teamIds?: string[];
  userIds?: string[];
}

export interface BuRescheduleAgentScheduleResult {
  downloadResult?: MuRescheduleResultWrapper;
  downloadUrl?: string;
  managementUnit?: ManagementUnitReference;
}

export interface BuRescheduleRequest {
  activityCodeIds?: string[];
  activitySmoothingType?: "ReduceConcurrentActivitiesAcrossBu" | "ReduceConcurrentActivitiesAcrossMu" | "ConsistentServiceLevel";
  agentIds?: string[];
  doNotChangeDailyPaidTime: boolean;
  doNotChangeManuallyEditedShifts: boolean;
  doNotChangeShiftStartTimes: boolean;
  doNotChangeWeeklyPaidTime: boolean;
  endDate?: string;
  induceScheduleVariability?: boolean;
  managementUnitIds: string[];
  startDate?: string;
  useUnavailableTimesSnapshot?: boolean;
}

export interface BuRescheduleResult {
  agentSchedules?: BuRescheduleAgentScheduleResult[];
  generationResults?: ScheduleGenerationResult;
  generationResultsDownloadUrl?: string;
  headcountForecast?: BuHeadcountForecastBuPlanningGroupHeadcountForecastResult;
  headcountForecastDownloadUrl?: string;
}

export interface BuScheduleListItem {
  description?: string;
  generationResults?: ScheduleGenerationResultSummary;
  id?: string;
  metadata?: WfmVersionedEntityMetadata;
  published?: boolean;
  selfUri?: string;
  shortTermForecast?: BuShortTermForecastReference;
  weekCount?: number;
  weekDate?: string;
}

export interface BuScheduleListing {
  entities?: BuScheduleListItem[];
}

export interface BuScheduleMetadata {
  description?: string;
  generationResults?: ScheduleGenerationResultSummary;
  id?: string;
  managementUnits?: BuManagementUnitScheduleSummary[];
  metadata?: WfmVersionedEntityMetadata;
  published?: boolean;
  selfUri?: string;
  shortTermForecast?: BuShortTermForecastReference;
  weekCount?: number;
  weekDate?: string;
}

export interface BuScheduleNotificationsCategorySettings {
  activityCategory: "OnQueueWork" | "Break" | "Meal" | "Meeting" | "OffQueueWork" | "TimeOff" | "Training" | "Unavailable";
  earlyReminderEnabled: boolean;
  onTimeReminderEnabled: boolean;
}

export interface BuScheduleNotificationsSettingsRequest {
  activityCategorySettings?: BuScheduleNotificationsCategorySettings[];
  earlyReminderMinutes?: number;
}

export interface BuScheduleNotificationsSettingsResponse {
  activityCategorySettings: BuScheduleNotificationsCategorySettings[];
  earlyReminderMinutes: number;
}

export interface BuScheduleReference {
  id?: string;
  selfUri?: string;
  weekDate?: string;
}

export interface BuScheduleReferenceForMuRoute {
  businessUnit?: BusinessUnitReference;
  id?: string;
  selfUri?: string;
  weekDate?: string;
}

export interface BuScheduleRun {
  id: string;
  intradayRescheduling?: boolean;
  messageCount?: number;
  messageSeverityCounts?: SchedulerMessageSeverityCount[];
  percentComplete?: number;
  reschedulingOptions?: ReschedulingOptionsRunResponse;
  reschedulingResultExpiration?: string;
  schedule?: BuScheduleReference;
  scheduleDescription?: string;
  schedulerRunId?: string;
  schedulingCanceledBy?: UserReference;
  schedulingCompletedTime?: string;
  schedulingStartTime?: string;
  schedulingStartedBy?: UserReference;
  selfUri?: string;
  state?: "None" | "Queued" | "Scheduling" | "Canceled" | "Failed" | "Complete";
  targetWeek?: string;
  weekCount?: number;
}

export interface BuScheduleRunListing {
  entities?: BuScheduleRun[];
}

export interface BuScheduleSearchAgentScheduleResponse {
  fullDayTimeOffMarkers?: BuFullDayTimeOffMarker[];
  shifts?: BuAgentScheduleShift[];
  user?: UserReference;
  workPlansPerWeek?: WorkPlanReference[];
}

export interface BuScheduleSummary {
  id?: string;
  published: boolean;
  selfUri?: string;
  weekCount: number;
  weekDate?: string;
}

export interface BuSchedulerSettingsRequest {
  consistentServiceLevelSmoothing?: boolean;
  metadata: WfmVersionedEntityMetadata;
}

export interface BuSchedulerSettingsResponse {
  consistentServiceLevelSmoothing: boolean;
  metadata: WfmVersionedEntityMetadata;
}

export interface BuSchedulingSettingsRequest {
  activitySmoothingType?: "ReduceConcurrentActivitiesAcrossBu" | "ReduceConcurrentActivitiesAcrossMu" | "ConsistentServiceLevel";
  allowWorkPlanPerMinuteGranularity?: boolean;
  enableTimeOffFullDayEstimation?: boolean;
  induceScheduleVariability?: boolean;
  messageSeverities?: SchedulerMessageTypeSeverity[];
  serviceGoalImpact?: WfmServiceGoalImpactSettings;
  syncTimeOffProperties?: SetWrapperSyncTimeOffProperty;
}

export interface BuSchedulingSettingsResponse {
  activitySmoothingType: "ReduceConcurrentActivitiesAcrossBu" | "ReduceConcurrentActivitiesAcrossMu" | "ConsistentServiceLevel";
  allowWorkPlanPerMinuteGranularity: boolean;
  enableTimeOffFullDayEstimation: boolean;
  induceScheduleVariability: boolean;
  messageSeverities: SchedulerMessageTypeSeverity[];
  serviceGoalImpact: WfmServiceGoalImpactSettings;
  syncTimeOffProperties: string[];
}

export interface BuSearchAgentSchedulesRequest {
  endDate: string;
  startDate: string;
  userIds?: string[];
}

export interface BuServiceLevel {
  include: boolean;
  percent?: number;
  seconds?: number;
}

export interface BuSetTimeOffLimitValuesRequest {
  metadata: WfmVersionedEntityMetadata;
  values?: BuTimeOffLimitRange[];
}

export interface BuShortTermForecast {
  canUseForScheduling?: boolean;
  creationMethod?: "Import" | "ImportedHistoricalWeightedAverage" | "HistoricalWeightedAverage" | "Advanced";
  description?: string;
  generationResults?: BuForecastGenerationResult;
  id: string;
  legacy?: boolean;
  metadata?: WfmVersionedEntityMetadata;
  modifications?: BuForecastModificationResponse[];
  planningGroups?: ForecastPlanningGroupsResponse;
  planningGroupsVersion?: number;
  referenceStartDate?: string;
  selfUri?: string;
  sourceDays?: ForecastSourceDayPointer[];
  timeZone?: string;
  weekCount?: number;
  weekDate?: string;
}

export interface BuShortTermForecastListItem {
  canUseForScheduling?: boolean;
  creationMethod?: "Import" | "ImportedHistoricalWeightedAverage" | "HistoricalWeightedAverage" | "Advanced";
  description?: string;
  id: string;
  legacy?: boolean;
  metadata?: WfmVersionedEntityMetadata;
  selfUri?: string;
  weekCount?: number;
  weekDate?: string;
}

export interface BuShortTermForecastListing {
  entities?: BuShortTermForecastListItem[];
}

export interface BuShortTermForecastReference {
  description?: string;
  id?: string;
  selfUri?: string;
  weekDate: string;
}

export interface BuShortTermForecastWeekReference {
  description?: string;
  id: string;
  selfUri?: string;
  weekDate: string;
  weekNumber: number;
}

export interface BuShortTermForecastingSettings {
  defaultHistoryWeeks?: number;
}

export interface BuTimeOffLimitListing {
  entities?: BuTimeOffLimitResponse[];
}

export interface BuTimeOffLimitRange {
  limitMinutesPerDay?: number[];
  limitMinutesPerFifteenMinutes?: number[];
  startDate: string;
}

export interface BuTimeOffLimitReference {
  id: string;
  selfUri?: string;
}

export interface BuTimeOffLimitResponse {
  fullDayTimeOffStartTime?: string;
  granularity?: "Daily" | "FifteenMinutes";
  id: string;
  managementUnit?: ManagementUnitReference;
  metadata: WfmVersionedEntityMetadata;
  selfUri?: string;
  staffingGroup?: StaffingGroupReference;
}

export interface BuTimeOffLimitValueRange {
  allocatedMinutesPerInterval: number[];
  granularity: "Daily" | "FifteenMinutes";
  id: string;
  limitMinutesPerInterval: number[];
  metadata: WfmVersionedEntityMetadata;
  selfUri?: string;
  startDate: string;
  timeOffLimit: BuTimeOffLimitReference;
  waitlistedMinutesPerInterval: number[];
  waitlistedRequestsPerInterval: number[];
}

export interface BuTimeOffLimitValues {
  startDate: string;
  valuesPerDay?: TimeOffLimitValues;
  valuesPerFifteenMinutes?: TimeOffLimitValues;
}

export interface BuTimeOffLimitValuesForGranularityResponse {
  granularity: "Daily" | "FifteenMinutes";
  limitValues?: BuTimeOffLimitValues[];
  metadata: WfmVersionedEntityMetadata;
  timeOffLimit: BuTimeOffLimitReference;
}

export interface BuTimeOffLimitValuesImportUploadUrlRequest {
  contentLengthBytes: number;
}

export interface BuTimeOffLimitValuesResponse {
  values?: BuTimeOffLimitValueRange[];
}

export interface BuTimeOffPlanListing {
  downloadUrl?: string;
  entities?: BuTimeOffPlanResponse[];
}

export interface BuTimeOffPlanResponse {
  activityCodeIds: string[];
  autoApprovalRule: "Never" | "Always" | "CheckLimits" | "CheckActivityCodes" | "CheckLimitsAndActivityCodes";
  autoPublishApprovedTimeOffRequests?: boolean;
  businessUnitAssociation?: TimeOffPlanBusinessUnitAssociation;
  countAgainstTimeOffLimits: boolean;
  daysBeforeStartToExpireFromWaitlist: number;
  enabled: boolean;
  hrisTimeOffType?: HrisTimeOffType;
  id: string;
  managementUnitAssociation?: TimeOffPlanManagementUnitAssociation;
  metadata: WfmVersionedEntityMetadata;
  name: string;
  overrideDates?: OverrideDate[];
  restrictedActivityCodes?: ActivityCodesReference;
  selfUri?: string;
  timeOffLimits?: BuTimeOffLimitReference[];
}

export interface BuUpdateAgentScheduleShift {
  activities?: BuAgentScheduleActivity[];
  delete?: boolean;
  id?: string;
  lengthMinutes?: number;
  manuallyEdited?: boolean;
  schedule?: BuScheduleReference;
  startDate?: string;
  workPlanId?: ValueWrapperString;
  workPlanShiftId?: ValueWrapperString;
}

export interface BuUpdateAgentScheduleUploadSchema {
  delete?: boolean;
  fullDayTimeOffMarkers?: BuFullDayTimeOffMarker[];
  metadata?: WfmVersionedEntityMetadata;
  shifts?: BuUpdateAgentScheduleShift[];
  userId: string;
  workPlanId?: ValueWrapperString;
  workPlanIdsPerWeek?: ListWrapperString;
}

export interface BuUpdateTimeOffPlanRequest {
  activityCodeIds?: SetWrapperString;
  autoApprovalRule?: "Never" | "Always" | "CheckLimits" | "CheckActivityCodes" | "CheckLimitsAndActivityCodes";
  autoPublishApprovedTimeOffRequests?: boolean;
  businessUnitAssociation?: UpdateTimeOffPlanBusinessUnitAssociation;
  countAgainstTimeOffLimits?: boolean;
  daysBeforeStartToExpireFromWaitlist?: number;
  enabled?: boolean;
  hrisTimeOffType?: ValueWrapperHrisTimeOffType;
  managementUnitAssociation?: UpdateTimeOffPlanManagementUnitAssociation;
  metadata: WfmVersionedEntityMetadata;
  name?: string;
  overrideDates?: ListWrapperOverrideDate;
  restrictedActivityCodeIds?: SetWrapperString;
}

export interface BuUserListing {
  managementUnits: ManagementUnitUserListing[];
}

export interface BulkAddOpportunitiesRequest {
  agentIds?: string[];
  opportunities: AddOpportunityBody[];
}

export interface BulkAddOpportunitiesResponse {
  opportunities: OpportunityResult[];
}

export interface BulkOpportunitiesEnrollmentResult {
  enrollment: OpportunityEnrollment;
  error?: BulkOpportunitiesError;
  status: "Complete" | "Error";
}

export interface BulkOpportunitiesError {
  errorCode: string;
}

export interface BulkOpportunitiesExternalActivitiesRequest {
  ids: string[];
}

export interface BulkOpportunitiesReferenceResult {
  error?: BulkOpportunitiesError;
  opportunity: OpportunityReference;
  status: "Complete" | "Error";
}

export interface BulkOpportunitiesRequest {
  ids: string[];
}

export interface BulkOpportunitiesStatusUpdateRequest {
  opportunityIds: string[];
  status: "Closed";
}

export interface BulkOpportunitiesStatusUpdateResponse {
  errorCount: number;
  results: BulkOpportunitiesReferenceResult[];
}

export interface BulkOpportunityEnrollmentsStatusUpdateRequest {
  enrollmentIds: string[];
  reviewNote?: string;
  status: "Approved" | "Denied";
}

export interface BulkPublishOpportunitiesResponse {
  errorCount: number;
  results: BulkOpportunitiesReferenceResult[];
}

export interface BulkRemoveOpportunitiesResponse {
  errorCount: number;
  results: BulkRemoveOpportunitiesResult[];
}

export interface BulkRemoveOpportunitiesResult {
  error?: BulkOpportunitiesError;
  opportunityId: string;
  status: "Complete" | "Error";
}

export interface BulkShiftTradeStateUpdateRequest {
  entities: BulkUpdateShiftTradeStateRequestItem[];
}

export interface BulkUpdateActivityCodeRequest {
  entities?: BulkUpdateActivityCodeRequestItem[];
}

export interface BulkUpdateActivityCodeRequestItem {
  agentTimeOffSelectable?: boolean;
  category?: "OnQueueWork" | "Break" | "Meal" | "Meeting" | "OffQueueWork" | "TimeOff" | "Training" | "Unavailable";
  countsAsPaidTime?: boolean;
  countsAsWorkTime?: boolean;
  countsTowardShrinkage?: boolean;
  id: string;
  interruptible?: boolean;
  lengthInMinutes?: number;
  metadata: WfmVersionedEntityMetadata;
  name?: string;
  plannedShrinkage?: boolean;
  planningGroupIds?: ListWrapperString;
  style?: ValueWrapperActivityCodeStyle;
}

export interface BulkUpdateActivityCodeResponse {
  entities?: BusinessUnitActivityCode[];
}

export interface BulkUpdateAgentUnavailableTimesResponse {
  error?: ErrorBody;
  results: BulkUpdateAgentUnavailableTimesResultItem[];
}

export interface BulkUpdateAgentUnavailableTimesResultItem {
  status: "Complete" | "Error" | "Skipped";
  unavailableTime?: TargetUnavailableTime;
}

export interface BulkUpdateOpportunityEnrollmentsStatusResponse {
  errorCount: number;
  results: BulkOpportunitiesEnrollmentResult[];
}

export interface BulkUpdateShiftTradeListJobRequest {
  entities: BulkUpdateShiftTradeStateRequestItem[];
  managementUnitIds: string[];
  weekDates: string[];
}

export interface BulkUpdateShiftTradeStateRequestItem {
  id?: string;
  metadata: WfmVersionedEntityMetadata;
  state: "Unmatched" | "Matched" | "Approved" | "Denied" | "Expired" | "Canceled";
}

export interface BulkUpdateShiftTradeStateResponse {
  operationId?: string;
  result?: BulkUpdateShiftTradeStateResult;
  status?: "Processing" | "Complete" | "Canceled" | "Error";
}

export interface BulkUpdateShiftTradeStateResult {
  entities?: BulkUpdateShiftTradeStateResultItem[];
}

export interface BulkUpdateShiftTradeStateResultItem {
  failureReason?: "InitiatingAgentScheduleNotFound" | "InitiatingAgentShiftHasExternalActivities" | "InitiatingAgentShiftNotFound" | "InitiatingExternalActivityOutsideReceivingShift" | "ReceivingAgentNotFound" | "ReceivingAgentScheduleNotFound" | "ReceivingAgentShiftHasExternalActivities" | "ReceivingAgentShiftNotFound" | "ReceivingExternalActivityOutsideInitiatingShift" | "ScheduleNotPublished" | "TransitionNotAllowed";
  id?: string;
  metadata?: WfmVersionedEntityMetadata;
  reviewedBy?: UserReference;
  reviewedDate?: string;
  state?: "Unmatched" | "Matched" | "Approved" | "Denied" | "Expired" | "Canceled";
}

export interface BusinessUnitActivityCode {
  active?: boolean;
  agentTimeOffSelectable?: boolean;
  category?: "OnQueueWork" | "Break" | "Meal" | "Meeting" | "OffQueueWork" | "TimeOff" | "Training" | "Unavailable";
  countsAsPaidTime?: boolean;
  countsAsWorkTime?: boolean;
  countsTowardShrinkage?: boolean;
  defaultCode?: boolean;
  id: string;
  interruptible?: boolean;
  lengthInMinutes?: number;
  metadata?: WfmVersionedEntityMetadata;
  name?: string;
  plannedShrinkage?: boolean;
  planningGroups?: PlanningGroupReference[];
  secondaryPresences?: SecondaryPresence[];
  selfUri?: string;
  style?: ActivityCodeStyle;
}

export interface BusinessUnitActivityCodeListing {
  downloadUrl?: string;
  entities?: BusinessUnitActivityCode[];
}

export interface BusinessUnitListItem {
  authorized?: boolean;
  division?: DivisionReference;
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface BusinessUnitListing {
  entities?: BusinessUnitListItem[];
}

export interface BusinessUnitReference {
  id?: string;
  selfUri?: string;
}

export interface BusinessUnitResponse {
  division?: DivisionReference;
  id?: string;
  name?: string;
  selfUri?: string;
  settings?: BusinessUnitSettingsResponse;
}

export interface BusinessUnitSettingsResponse {
  coaching?: BuActivitySettingsResponse;
  learning?: BuActivitySettingsResponse;
  metadata: WfmVersionedEntityMetadata;
  notifications?: BuNotificationSettingsResponse;
  scheduling?: BuSchedulingSettingsResponse;
  shortTermForecasting?: BuShortTermForecastingSettings;
  startDayOfWeek: "Sunday" | "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday";
  timeZone: string;
}

export interface CalendarUrlResponse {
  calendarUrl?: string;
  selfUri?: string;
}

export interface CapacityPlanDeleteRequest {
  capacityPlanIds: string[];
}

export interface CapacityPlanForecastActualValues {
  averageHandleTimeSecondsPerInterval: number[];
  offeredPerInterval: number[];
}

export interface CapacityPlanForecastDistribution {
  dayOfWeek: "Sunday" | "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday";
  distributionPerInterval: number[];
}

export interface CapacityPlanForecastDistributionValues {
  averageHandleTimeDistributions: CapacityPlanForecastDistribution[];
  offeredDistributions: CapacityPlanForecastDistribution[];
}

export interface CapacityPlanForecastImportSchema {
  businessUnitStartDate: string;
  granularity: "Hourly" | "Daily";
  planningGroups: CapacityPlanForecastPlanningGroup[];
}

export interface CapacityPlanForecastImportUpload {
  headers?: Record<string, string>;
  uploadBodySchema?: CapacityPlanForecastImportSchema;
  uploadKey?: string;
  url?: string;
}

export interface CapacityPlanForecastImportUploadRequest {
  dailyForecast: UploadUrlRequestBody;
  hourlyForecast: UploadUrlRequestBody;
}

export interface CapacityPlanForecastImportUploadResponse {
  dailyForecast: CapacityPlanForecastImportUpload;
  hourlyForecast: CapacityPlanForecastImportUpload;
}

export interface CapacityPlanForecastInputsResponse {
  businessUnit: BusinessUnitReference;
  capacityPlan: CapacityPlanReference;
  downloadTemplate?: CapacityPlanForecastInputsTemplate;
  downloadUrl: string;
}

export interface CapacityPlanForecastInputsTemplate {
  capacityPlanForecastSummary: CapacityPlanForecastMetrics;
  granularity: "Weekly" | "Monthly";
  months?: string[];
  planningGroupsForecastData: ForecastInputPlanningGroupData[];
  referenceBusinessUnitDate: string;
}

export interface CapacityPlanForecastMetrics {
  averageHandleTime: number[];
  volume: number[];
}

export interface CapacityPlanForecastPlanningGroup {
  actual?: CapacityPlanForecastActualValues;
  distribution?: CapacityPlanForecastDistributionValues;
  planningGroupId: string;
}

export interface CapacityPlanImportedForecast {
  weekCount: number;
  weekDate: string;
}

export interface CapacityPlanImportedForecastRequest {
  dailyForecastUploadKey: string;
  hourlyForecastUploadKey: string;
}

export interface CapacityPlanListItem {
  endBusinessUnitDate: string;
  id: string;
  metadata: CapacityPlanMetadata;
  name?: string;
  selfUri?: string;
  startBusinessUnitDate: string;
}

export interface CapacityPlanMetadata {
  createdBy?: UserReference;
  createdDate?: string;
  modifiedBy: UserReference;
  modifiedDate: string;
  version: number;
}

export interface CapacityPlanMetricsSummary {
  attritionFullTimeEquivalentCount: number[];
  attritionPercentage: number[];
  endOfMonthPlannedFullTimeEquivalentCount?: number[];
  extraTimeUnderTimeFullTimeEquivalentCount: number[];
  netFullTimeEquivalentCount: number[];
  newHireFullTimeEquivalentCount: number[];
  plannedFullTimeEquivalentCount: number[];
  requiredStaffFullTimeEquivalentCount: number[];
  shrinkageFullTimeEquivalentCount: number[];
  shrinkagePercentage: number[];
  staffingOverUnderFullTimeEquivalentCount: number[];
  startingFullTimeEquivalentCount: number[];
  transfersFullTimeEquivalentCount: number[];
}

export interface CapacityPlanReference {
  id: string;
  name?: string;
  selfUri?: string;
}

export interface CapacityPlanRequest {
  description?: string;
  endBusinessUnitDate: string;
  forecast?: BuShortTermForecastReference;
  fullTimeEquivalentWeeklyHours: number;
  importedForecast?: CapacityPlanImportedForecastRequest;
  name: string;
  staffingGroupAllocations: CreateStaffingGroupAllocation[];
  startBusinessUnitDate: string;
}

export interface CapacityPlanResponse {
  description?: string;
  endBusinessUnitDate: string;
  forecast?: BuShortTermForecastReference;
  fullTimeEquivalentWeeklyHours: number;
  id: string;
  importedForecast?: CapacityPlanImportedForecast;
  metadata: CapacityPlanMetadata;
  name?: string;
  selfUri?: string;
  startBusinessUnitDate: string;
}

export interface CapacityPlanStaffingGroupAllocationsResponse {
  capacityPlan: CapacityPlanReference;
  downloadTemplate?: StaffingGroupAllocationsResponseTemplate;
  downloadUrl: string;
  fullTimeEquivalentWeeklyHours: number;
}

export interface CapacityPlanStaffingGroupMetricChangeHistoryListResponse {
  entities?: StaffingGroupMetricChangeResponse[];
}

export interface CapacityPlanStaffingGroupMetricChangeResponse {
  createdBy: UserReference;
  createdDate: string;
  metric: "StartingWeeklyFullTimeEquivalentCount" | "NewHiresFullTimeEquivalentCount" | "AttritionPercentage" | "ShrinkagePercentage" | "TransfersFullTimeEquivalentCount" | "ExtraTimeUnderTimeFullTimeEquivalentCount";
  notes?: string;
  numberOfWeeks: number;
  staffingGroups: StaffingGroupReference[];
  transfersFullTimeEquivalent?: TransfersFullTimeEquivalent;
  value: number;
  version: number;
  weekStartNumber: number;
}

export interface CapacityPlanStaffingRequirementResult {
  businessUnit: BusinessUnitReference;
  capacityPlan: CapacityPlanReference;
  downloadTemplate?: StaffingRequirementResultResponseTemplate;
  downloadUrl?: string;
  errorCode?: "TimedOut" | "NoData" | "ClientDataInvalid" | "ConfigurationInvalid" | "RequirementsFailed";
  granularity: "Weekly" | "Monthly";
  referenceBusinessUnitDate: string;
  status: "Processing" | "Complete" | "Canceled" | "Error";
}

export interface CapacityPlanningPlanningGroupAllocation {
  overUnderFullTimeEquivalentCount: number[];
  planningGroupId: string;
  requiredStaffFullTimeEquivalentCount: number[];
  staffingGroupFullTimeEquivalentContributions: StaffingGroupFullTimeEquivalentContribution[];
  totalPlannedFullTimeEquivalentCount: number[];
}

export interface CapacityPlansListResponse {
  entities?: CapacityPlanListItem[];
}

export interface ConstraintConflictMessage {
  conflictedConstraintMessages?: WorkPlanConstraintMessage[];
  message?: WorkPlanConstraintConflictMessage;
}

export interface CopyBuForecastRequest {
  description: string;
  weekDate: string;
}

export interface CopyCapacityPlanRequest {
  description?: string;
  endBusinessUnitDate: string;
  forecast?: ValueWrapperBuShortTermForecastReference;
  importedForecast?: ValueWrapperCapacityPlanImportedForecastRequest;
  name: string;
  startBusinessUnitDate: string;
}

export interface CopyScheduleBid {
  name: string;
}

export interface CopyWorkPlan {
  name: string;
}

export interface CopyWorkPlanBid {
  name: string;
}

export interface CopyWorkPlanRotationRequest {
  name: string;
}

export interface CreateActivityCodeRequest {
  agentTimeOffSelectable?: boolean;
  category: "OnQueueWork" | "Break" | "Meal" | "Meeting" | "OffQueueWork" | "TimeOff" | "Training" | "Unavailable";
  countsAsPaidTime?: boolean;
  countsAsWorkTime?: boolean;
  countsTowardShrinkage?: boolean;
  interruptible?: boolean;
  lengthInMinutes?: number;
  name: string;
  plannedShrinkage?: boolean;
  planningGroupIds?: string[];
  secondaryPresences?: SecondaryPresence[];
  style?: ActivityCodeStyle;
}

export interface CreateActivityPlanRequest {
  activityCodeId: string;
  attendeesSearchRule?: UserSearchRule;
  countsAsPaidTime: boolean;
  description?: string;
  facilitated?: boolean;
  facilitatorsSearchRule?: UserSearchRule;
  fixedAvailability?: FixedAvailability[];
  groupSettings?: GroupSettings;
  initialSchedulePeriod: SchedulingPeriod;
  lengthMinutes: number;
  managementUnitIds?: string[];
  name: string;
  optimizationObjective: "FavorServiceGoals" | "FavorSchedulingAll";
  recurrenceSettings?: RecurrenceSettings;
  serviceGoalImpactOverrides?: ActivityPlanServiceGoalImpactOverrides;
  startTimeIncrementMinutes?: number;
  state: "Active" | "Inactive";
  transitionTimeMinutes: number;
  type: "Individual" | "Group";
}

export interface CreateAdherenceAdjustmentsReasonCodeRequest {
  name: string;
  state: "Active" | "Inactive";
}

export interface CreateAdherenceAdjustmentsReasonCodesBulkRequest {
  reasonCodes: CreateAdherenceAdjustmentsReasonCodeRequest[];
}

export interface CreateAdminTimeOffRequest {
  activityCodeId: string;
  dailyDurationMinutes?: number;
  durationMinutes?: number[];
  fullDayEarliestStartOffsetMinutes?: number[];
  fullDayLatestEndOffsetMinutes?: number[];
  fullDayManagementUnitDates?: string[];
  notes?: string;
  paid?: boolean;
  partialDayStartDateTimes?: string[];
  payableMinutes?: number[];
  status: "PENDING" | "APPROVED";
  users: UserReference[];
}

export interface CreateAgentTimeOffRequest {
  activityCodeId: string;
  dailyDurationMinutes?: number;
  durationMinutes?: number[];
  fullDayEarliestStartOffsetMinutes?: number[];
  fullDayLatestEndOffsetMinutes?: number[];
  fullDayManagementUnitDates?: string[];
  notes?: string;
  partialDayStartDateTimes?: string[];
  payableMinutes?: number[];
}

export interface CreateAlternativeShiftTradeRequest {
  alternativeShiftTradeGranularity: "Daily";
  dropShiftReferenceKeys?: string[];
  expirationDate?: string;
  jobId: string;
  pickupShiftReferenceKeys?: string[];
  reviewNote?: string;
}

export interface CreateBusinessUnitRequest {
  divisionId: string;
  name: string;
  settings: CreateBusinessUnitSettingsRequest;
}

export interface CreateBusinessUnitSettingsRequest {
  coaching?: BuActivitySettingsRequest;
  learning?: BuActivitySettingsRequest;
  notifications?: BuNotificationSettingsRequest;
  scheduling?: BuSchedulingSettingsRequest;
  shortTermForecasting?: BuShortTermForecastingSettings;
  startDayOfWeek: "Sunday" | "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday";
  timeZone: string;
}

export interface CreateCapacityPlanStaffingGroupMetricChangeRequest {
  metric: "StartingWeeklyFullTimeEquivalentCount" | "NewHiresFullTimeEquivalentCount" | "AttritionPercentage" | "ShrinkagePercentage" | "TransfersFullTimeEquivalentCount" | "ExtraTimeUnderTimeFullTimeEquivalentCount";
  notes?: string;
  numberOfWeeks: number;
  staffingGroupIds: string[];
  transfersFullTimeEquivalent?: TransfersFullTimeEquivalent;
  value: number;
  version: number;
  weekStartNumber: number;
}

export interface CreateManagementUnitApiRequest {
  businessUnitId: string;
  divisionId?: string;
  name: string;
  settings?: CreateManagementUnitSettingsRequest;
  startDayOfWeek?: "Sunday" | "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday";
  timeZone?: string;
}

export interface CreateManagementUnitSettingsRequest {
  adherence?: AdherenceSettings;
  scheduling?: SchedulingSettingsRequest;
  shiftTrading?: ShiftTradeSettings;
  shortTermForecasting?: ShortTermForecastingSettings;
  timeOff?: TimeOffSettingsRequest;
}

export interface CreatePlanningGroupRequest {
  name: string;
  routePaths: RoutePathRequest[];
  serviceGoalTemplateId: string;
}

export interface CreateScheduleBid {
  agentRankingType: "HireDate" | "Performance";
  bidWindowEndDate: string;
  bidWindowStartDate: string;
  effectiveDate: string;
  endOverridesAndRotations?: boolean;
  forecast?: BuShortTermForecastWeekReference;
  name: string;
  rankingTiebreakerType: "HireDate" | "Performance" | "Custom" | "RandomlyAssign";
  weeksToSchedule: number;
}

export interface CreateServiceGoalTemplate {
  abandonRate?: BuAbandonRate;
  averageSpeedOfAnswer?: BuAverageSpeedOfAnswer;
  impactOverride?: ServiceGoalTemplateImpactOverride;
  name: string;
  serviceLevel?: BuServiceLevel;
}

export interface CreateStaffingGroupAllocation {
  initialAttritionPercentage: number;
  initialShrinkagePercentage: number;
  staffingGroupId: string;
  startingWeeklyFullTimeEquivalentCount: number;
}

export interface CreateStaffingGroupRequest {
  managementUnitId?: string;
  name: string;
  planningGroupIds?: string[];
  userIds?: string[];
}

export interface CreateTimeOffLimitRequest {
  defaultLimitMinutes?: number;
  granularity?: "Daily" | "FifteenMinutes";
}

export interface CreateTimeOffPlanBusinessUnitAssociation {
  managementUnitIds?: string[];
  staffingGroupIds?: string[];
}

export interface CreateTimeOffPlanManagementUnitAssociation {
  managementUnitId: string;
  staffingGroupIds?: string[];
}

export interface CreateTimeOffPlanRequest {
  active: boolean;
  activityCodeIds?: string[];
  autoApprovalRule: "Never" | "Always" | "CheckLimits" | "CheckActivityCodes" | "CheckLimitsAndActivityCodes";
  daysBeforeStartToExpireFromWaitlist?: number;
  hrisTimeOffType?: HrisTimeOffType;
  name: string;
  timeOffLimitIds?: string[];
}

export interface CreateWorkPlan {
  agents?: UserReference[];
  constrainMaximumConsecutiveWorkingDays?: boolean;
  constrainMaximumConsecutiveWorkingWeekends?: boolean;
  constrainMaximumWorkingWeekendsPerPlanningPeriod?: boolean;
  constrainMinimumTimeBetweenShifts?: boolean;
  constrainPaidTimeGranularity?: boolean;
  constrainWeeklyPaidTime?: boolean;
  enabled?: boolean;
  flexibleWeeklyPaidTime?: boolean;
  maximumConsecutiveWorkingDays?: number;
  maximumConsecutiveWorkingWeekends?: number;
  maximumDays?: number;
  maximumDaysOffPerPlanningPeriod?: number;
  maximumPaidMinutesPerPlanningPeriod?: number;
  maximumWorkingWeekendsPerPlanningPeriod?: number;
  minimumConsecutiveNonWorkingMinutesPerWeek?: number;
  minimumDaysOffPerPlanningPeriod?: number;
  minimumPaidMinutesPerPlanningPeriod?: number;
  minimumShiftStartDistanceMinutes?: number;
  minimumTimeBetweenShiftsMinutes?: number;
  minimumWorkingDaysPerWeek?: number;
  name: string;
  optionalDays?: SetWrapperDayOfWeek;
  paidTimeGranularityMinutes?: number;
  shiftStartVariancePeriod?: "Weekly" | "PlanningPeriod";
  shiftStartVarianceType?: "ShiftStart" | "ShiftStartAndPaidDuration";
  shiftStartVariances?: ListWrapperShiftStartVariance;
  shifts?: CreateWorkPlanShift[];
  weeklyExactPaidMinutes?: number;
  weeklyMaximumPaidMinutes?: number;
  weeklyMinimumPaidMinutes?: number;
}

export interface CreateWorkPlanActivity {
  activityCodeId?: string;
  countsAsContiguousWorkTime?: boolean;
  countsAsPaidTime?: boolean;
  description?: string;
  earliestStartTimeMinutes?: number;
  exactStartTimeMinutes?: number;
  flexibleStartTime?: boolean;
  latestStartTimeMinutes?: number;
  lengthMinutes?: number;
  maximumLengthFromShiftEndMinutes?: number;
  minimumLengthFromShiftEndMinutes?: number;
  minimumLengthFromShiftStartMinutes?: number;
  startTimeIncrementMinutes?: number;
  startTimeIsRelativeToShiftStart?: boolean;
}

export interface CreateWorkPlanBid {
  agentRankingType: "HireDate" | "Performance";
  bidWindowEndDate: string;
  bidWindowStartDate: string;
  effectiveDate: string;
  endOverridesAndRotations?: boolean;
  forecast?: BuShortTermForecastWeekReference;
  name: string;
  rankingTiebreakerType: "HireDate" | "Performance" | "Custom" | "RandomlyAssign";
  workPlanFieldsVisibleToAgents: string[];
}

export interface CreateWorkPlanShift {
  activities?: CreateWorkPlanActivity[];
  constrainContiguousWorkTime?: boolean;
  constrainDayOff?: boolean;
  constrainEarliestStopTime?: boolean;
  constrainLatestStopTime?: boolean;
  constrainStopTime?: boolean;
  dayOffRule?: "NextDayOff" | "PreviousDayOff";
  days?: SetWrapperDayOfWeek;
  earliestStartTimeMinutesFromMidnight?: number;
  earliestStopTimeMinutesFromMidnight?: number;
  exactPaidTimeMinutes?: number;
  exactStartTimeMinutesFromMidnight?: number;
  flexiblePaidTime?: boolean;
  flexibleStartTime?: boolean;
  latestStartTimeMinutesFromMidnight?: number;
  latestStopTimeMinutesFromMidnight?: number;
  maximumContiguousWorkTimeMinutes?: number;
  maximumPaidTimeMinutes?: number;
  minimumContiguousWorkTimeMinutes?: number;
  minimumPaidTimeMinutes?: number;
  name: string;
  planningPeriodConstraints?: PlanningPeriodShiftConstraints;
  startIncrementMinutes?: number;
}

export interface CsvExportErrorDetails {
  errorCode: string;
  errorMessage: string;
}

export interface CurrentAgentAdherenceAdjustment {
  agent: UserReference;
  businessUnit: BusinessUnitReference;
  expired: boolean;
  id: string;
  lengthMinutes: number;
  managementUnit: ManagementUnitReference;
  metadata: WfmVersionedEntityMetadata;
  reasonCode: AdherenceAdjustmentsReasonCodeReference;
  reviewedBy?: UserReference;
  reviewedDate?: string;
  reviewerNotes?: string;
  selfUri?: string;
  startDate: string;
  status: "Approved" | "Denied" | "Pending";
  submitterNotes?: string;
}

export interface CurrentAgentCursorAdherenceAdjustmentsListing {
  entities?: CurrentAgentAdherenceAdjustment[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface CurrentUserScheduleRequestBody {
  endDate: string;
  loadFullWeeks?: boolean;
  startDate: string;
}

export interface CurrentUserTimeOffIntegrationStatusRequest {
  timeOffRequestIds: string[];
}

export interface CursorAdherenceAdjustmentsListing {
  entities?: AdherenceAdjustment[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface DailyPossibleShift {
  dayOfWeek?: "Sunday" | "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday";
  earliestShiftStartMinutesFromMidnight?: number;
  intervalScheduleProbabilities?: number[];
  maximumPaidTimeMinutes?: number;
  minimumPaidTimeMinutes?: number;
  required?: boolean;
}

export interface DateRange {
  endDate?: string;
  startDate?: string;
}

export interface DateRangeWithOptionalEnd {
  endBusinessUnitDate?: string;
  startBusinessUnitDate: string;
}

export interface DayOfWeekMinimums {
  daysOfWeek: string[];
  minimumValue: number;
}

export interface DecisionMetricsData {
  metadata?: WfmEntityMetadata;
  performanceRank?: number;
  tieBreakerValue?: number;
  user: UserReference;
}

export interface DecisionMetricsJobReference {
  id: string;
  selfUri?: string;
}

export interface DecisionMetricsResponse {
  entities?: DecisionMetricsData[];
}

export interface DecisionMetricsUpdateError {
  errors: string[];
  user: UserReference;
}

export interface DecisionMetricsUpdateJobRequest {
  uploadKey: string;
}

export interface DecisionMetricsUpdateJobResponse {
  job: DecisionMetricsJobReference;
  metadata: WfmEntityMetadata;
  status: "Processing" | "Complete" | "Error";
  updateErrors: DecisionMetricsUpdateError[];
  uploadKey: string;
}

export interface DecisionMetricsUploadData {
  performanceRank?: ValueWrapperInteger;
  tieBreakerValue?: ValueWrapperInteger;
  userId: string;
}

export interface DecisionMetricsUploadResponse {
  headers?: Record<string, string>;
  uploadBodySchema?: DecisionMetricsUploadSchema;
  uploadKey?: string;
  url?: string;
}

export interface DecisionMetricsUploadSchema {
  userMetrics: DecisionMetricsUploadData[];
}

export interface DeletableUserReference {
  delete?: boolean;
  id?: string;
  selfUri?: string;
}

export interface Detail {
  entityId?: string;
  entityName?: string;
  errorCode?: string;
  fieldName?: string;
}

export interface DivisionReference {
  id?: string;
  selfUri?: string;
}

export interface EntityListing {
  entities?: Record<string, unknown>[];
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

export interface EstimateAvailableFullDayTimeOffRequest {
  date: string;
  requestedDurationMinutes?: number;
}

export interface EstimateAvailableFullDayTimeOffResponse {
  date: string;
  durationMinutes: number;
  earliestStartOffsetMinutes?: number;
  flexible: boolean;
  latestEndOffsetMinutes?: number;
  overrideDateType?: "Blocked" | "ManualReview";
  payableMinutes: number;
}

export interface EstimateAvailablePartialDayTimeOffRequest {
  date: string;
  requestedDurationMinutes?: number;
}

export interface EstimateAvailablePartialDayTimeOffResponse {
  date: string;
  durationMinutes: number;
  flexible: boolean;
  overrideDateType?: "Blocked" | "ManualReview";
  payableMinutes: number;
}

export interface EstimateAvailableTimeOffRequest {
  activityCodeId: string;
  fullDayDates?: EstimateAvailableFullDayTimeOffRequest[];
  paid: boolean;
  partialDayDates?: EstimateAvailablePartialDayTimeOffRequest[];
}

export interface EstimateAvailableTimeOffResponse {
  activityCodeId: string;
  fullDayDates?: EstimateAvailableFullDayTimeOffResponse[];
  paid: boolean;
  partialDayDates?: EstimateAvailablePartialDayTimeOffResponse[];
  user: UserReference;
}

export interface EvaluateShiftTradeListJobRequest {
  managementUnitIds: string[];
  weekDates: string[];
}

export interface EvaluateShiftTradeListJobResponseItem {
  entities?: EvaluatedShiftTradeResponseItem[];
}

export interface EvaluateTimeOffAutoApproval {
  metadata: WfmVersionedEntityMetadata;
  timeOffRequestId: string;
  userId: string;
}

export interface EvaluateTimeOffJobReference {
  id?: string;
  selfUri?: string;
  status: "Canceled" | "Complete" | "Error" | "Processing" | "Stopped";
}

export interface EvaluateTimeOffJobResponse {
  job: EvaluateTimeOffJobReference;
}

export interface EvaluateTimeOffRequest {
  entities: EvaluateTimeOffAutoApproval[];
}

export interface EvaluateTimeOffResponse {
  error?: ErrorBody;
  id?: string;
  result: TimeOffRequestBulkEvaluateResult;
  selfUri?: string;
  status: "Canceled" | "Complete" | "Error" | "Processing" | "Stopped";
}

export interface EvaluatedShiftTradeResponseItem {
  matchReview?: ShiftTradeMatchReviewResponse;
  trade: ShiftTradeResponseItem;
}

export interface FixedAvailability {
  availabilityRange?: AvailabilityRange;
  dateRange?: RequiredLocalDateRange;
  daysOfWeek?: string[];
}

export interface ForecastAbandonRateResponse {
  percent?: number;
}

export interface ForecastAverageSpeedOfAnswerResponse {
  seconds?: number;
}

export interface ForecastInputPlanningGroupData {
  capacityPlanForecastMetrics: CapacityPlanForecastMetrics;
  planningGroupId: string;
}

export interface ForecastMetadata {
  dateCreated?: string;
  dateStart?: string;
  forecastId?: string;
  intervalLengthInMinutes?: string;
  source?: "AutomaticBestMethod" | "MainForecast";
  timeZone?: string;
}

export interface ForecastPlanningGroupData {
  averageHandleTimeSecondsPerInterval: number[];
  offeredPerInterval: number[];
  planningGroupId: string;
}

export interface ForecastPlanningGroupResponse {
  id?: string;
  name?: string;
  routePaths?: RoutePathResponse[];
  serviceGoalTemplate?: ForecastServiceGoalTemplateResponse;
}

export interface ForecastPlanningGroupsResponse {
  businessUnitServiceGoalImpact?: WfmServiceGoalImpactSettings;
  entities?: ForecastPlanningGroupResponse[];
}

export interface ForecastServiceGoalTemplateImpactOverrideResponse {
  abandonRate?: WfmServiceGoalImpact;
  averageSpeedOfAnswer?: WfmServiceGoalImpact;
  serviceLevel?: WfmServiceGoalImpact;
}

export interface ForecastServiceGoalTemplateResponse {
  abandonRate?: ForecastAbandonRateResponse;
  averageSpeedOfAnswer?: ForecastAverageSpeedOfAnswerResponse;
  impactOverride?: ForecastServiceGoalTemplateImpactOverrideResponse;
  serviceLevel?: ForecastServiceLevelResponse;
}

export interface ForecastServiceLevelResponse {
  percent?: number;
  seconds?: number;
}

export interface ForecastSourceDayPointer {
  dataKey?: string;
  date?: string;
  dayOfWeek?: "Sunday" | "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "EighthDay";
  fileName?: string;
  weight?: number;
}

export interface GenerateBuForecastRequest {
  canUseForScheduling?: boolean;
  description: string;
  weekCount?: number;
}

export interface GetAgentsWorkPlansRequest {
  agentIds: string[];
  startDate: string;
  weekCount: number;
}

export interface GroupSettings {
  maximumConcurrentSessions?: number;
  maximumGroupSize?: number;
  maximumTotalSessions?: number;
  minimumGroupSize?: number;
}

export interface HeadcountForecast {
  required: HeadcountInterval[];
  requiredWithoutShrinkage: HeadcountInterval[];
}

export interface HeadcountInterval {
  interval: string;
  value: number;
}

export interface HistoricalAdherenceActuals {
  actualActivityCategory?: "OnQueueWork" | "Break" | "Meal" | "Meeting" | "OffQueueWork" | "TimeOff" | "Training" | "Unavailable" | "Unscheduled";
  actualSecondaryPresenceLookupId?: string;
  endOffsetSeconds?: number;
  startOffsetSeconds?: number;
}

export interface HistoricalAdherenceDayMetrics {
  actualLengthSecs?: number;
  adherencePercentage?: number;
  adherenceScheduleSecs?: number;
  conformanceActualSecs?: number;
  conformancePercentage?: number;
  conformanceScheduleSecs?: number;
  dayStartOffsetSecs?: number;
  exceptionCount?: number;
  exceptionDurationSecs?: number;
  impactSeconds?: number;
  scheduleLengthSecs?: number;
}

export interface HistoricalAdherenceExceptionInfo {
  actualActivityCategory?: "OnQueueWork" | "Break" | "Meal" | "Meeting" | "OffQueueWork" | "TimeOff" | "Training" | "Unavailable" | "Unscheduled";
  actualActivityCodeId?: string;
  endOffsetSeconds?: number;
  impact?: "Positive" | "Negative" | "Neutral" | "Unknown";
  routingStatus?: "OFF_QUEUE" | "IDLE" | "INTERACTING" | "NOT_RESPONDING" | "COMMUNICATING";
  scheduledActivityCategory?: "OnQueueWork" | "Break" | "Meal" | "Meeting" | "OffQueueWork" | "TimeOff" | "Training" | "Unavailable" | "Unscheduled";
  scheduledActivityCodeId?: string;
  scheduledSecondaryPresenceLookupIds?: string[];
  secondaryPresenceLookupId?: string;
  startOffsetSeconds?: number;
  systemPresence?: "Available" | "Away" | "Busy" | "Offline" | "Idle" | "OnQueue" | "Meal" | "Training" | "Meeting" | "Break";
}

export interface HistoricalAdherenceQueryResult {
  actuals?: HistoricalAdherenceActuals[];
  actualsEndDate?: string;
  adherencePercentage?: number;
  conformancePercentage?: number;
  dayMetrics?: HistoricalAdherenceDayMetrics[];
  endDate?: string;
  exceptionInfo?: HistoricalAdherenceExceptionInfo[];
  impact?: "Positive" | "Negative" | "Neutral" | "Unknown";
  managementUnitId?: string;
  startDate?: string;
  userId?: string;
}

export interface HistoricalDataDeleteEntity {
  requestId?: string;
  status?: "InProgress" | "Success";
}

export interface HistoricalDataDisallowedDeleteEntity {
  reason?: "InvalidRequest" | "ValidationInProgress" | "DeleteInProgress" | "RequestIdNotFound";
  requestId?: string;
}

export interface HistoricalDataJobEntityStatus {
  id?: string;
  selfUri?: string;
  state?: "Processing" | "Complete" | "Error";
}

export interface HistoricalImportDeleteFilesJobRequest {
  requestIds: string[];
}

export interface HistoricalImportDeleteFilesJobResponse {
  disallowedEntities?: HistoricalDataDisallowedDeleteEntity[];
  entities?: HistoricalDataDeleteEntity[];
  id?: string;
  selfUri?: string;
  state?: "Processing" | "Complete" | "Error";
}

export interface HistoricalImportOverallDeleteStatusResponse {
  entities?: HistoricalDataJobEntityStatus[];
  status?: "Processing" | "Complete";
}

export interface HistoricalImportStatus {
  active?: boolean;
  dateCreated?: string;
  dateImportEnded?: string;
  dateImportStarted?: string;
  dateModified?: string;
  error?: string;
  fileName?: string;
  fileSize?: number;
  requestId?: string;
  status?: "Initiated" | "InProgress" | "Pending" | "Success" | "Failed" | "Cancelled" | "Purged" | "PurgePending";
  type?: "Csv" | "Json";
}

export interface HistoricalImportStatusJobResponse {
  id?: string;
  importStatusResult?: HistoricalImportStatus;
  selfUri?: string;
}

export interface HistoricalImportStatusListing {
  downloadUrl?: string;
  entities?: HistoricalImportStatus[];
}

export interface HistoricalShrinkageActivityCategoryResponse {
  activityCategory?: "OnQueueWork" | "Break" | "Meal" | "Meeting" | "OffQueueWork" | "TimeOff" | "Training" | "Unavailable" | "Unscheduled";
  shrinkageForActivityCategory?: HistoricalShrinkageAggregateResponse;
  shrinkageForActivityCodes?: HistoricalShrinkageActivityCodeResponse[];
}

export interface HistoricalShrinkageActivityCodeResponse {
  activityCodeId?: string;
  shrinkageForActivityCode?: HistoricalShrinkageAggregateResponse;
}

export interface HistoricalShrinkageAggregateResponse {
  actualShrinkagePercent?: number;
  actualShrinkageSeconds?: number;
  paidShrinkageSeconds?: number;
  plannedShrinkageSeconds?: number;
  scheduledShrinkagePercent?: number;
  scheduledShrinkageSeconds?: number;
  unpaidShrinkageSeconds?: number;
  unplannedShrinkageSeconds?: number;
}

export interface HistoricalShrinkageResult {
  aggregatedShrinkage?: HistoricalShrinkageAggregateResponse;
  businessUnitIds?: string[];
  endDate?: string;
  shrinkageForActivityCategories?: HistoricalShrinkageActivityCategoryResponse[];
  startDate?: string;
  totalLoggedInDurationSeconds?: number;
  totalScheduledDurationSeconds?: number;
}

export interface HistoricalShrinkageResultListing {
  entities?: HistoricalShrinkageResult[];
}

export interface HrisTimeOffType {
  hrisIntegrationId: string;
  id: string;
  name: string;
  secondaryId?: string;
}

export interface HrisTimeOffTypeResponse {
  id: string;
  name: string;
  secondaryId?: string;
}

export interface HrisTimeOffTypesJobReference {
  id?: string;
  selfUri?: string;
  status?: "Processing" | "Complete" | "Error";
}

export interface HrisTimeOffTypesJobResponse {
  entities?: HrisTimeOffTypeResponse[];
  status?: "Processing" | "Complete" | "Error";
}

export interface HrisTimeOffTypesResponse {
  entities?: HrisTimeOffTypeResponse[];
  job?: HrisTimeOffTypesJobReference;
}

export interface IgnoredActivityCategories {
  values?: string[];
}

export interface IgnoredActivityCodeIds {
  values?: string[];
}

export interface ImportForecastResponse {
  operationId?: string;
  result?: BuShortTermForecast;
  status?: "Processing" | "Complete" | "Canceled" | "Error";
}

export interface ImportForecastUploadResponse {
  headers?: Record<string, string>;
  uploadBodySchema?: BuImportShortTermForecastSchema;
  uploadKey?: string;
  url?: string;
}

export interface ImportScheduleUploadResponse {
  headers?: Record<string, string>;
  uploadBodySchema?: ImportScheduleUploadSchema;
  uploadKey?: string;
  url?: string;
}

export interface ImportScheduleUploadSchema {
  agentSchedules?: BuImportAgentScheduleUploadSchema[];
  description: string;
  headcountForecast?: BuHeadcountForecastBuPlanningGroupHeadcountForecastUploadSchema;
  published?: boolean;
  shortTermForecast?: BuShortTermForecastReference;
  weekCount: number;
}

export interface InitiatingAlternativeShift {
  id: string;
  startDate: string;
}

export interface InitiatingShiftRequestItem {
  id: string;
  schedule: BuScheduleReference;
  weekDate: string;
}

export interface IntradayPerformancePredictionData {
  averageSpeedOfAnswerSeconds?: number;
  occupancyPercent?: number;
  serviceLevelPercent?: number;
}

export interface IntradayPlanningGroupRequest {
  businessUnitDate: string;
  categories: string[];
  intervalLengthMinutes?: number;
  planningGroupIds?: string[];
}

export interface LanguageReference {
  id?: string;
  selfUri?: string;
}

export interface Limit {
  key?: string;
  namespace?: string;
  value?: number;
}

export interface ListAlternativeShiftTradesResponse {
  job?: AlternativeShiftJobResponse;
  result?: AlternativeShiftTradeListing;
}

export interface ListWrapperAgentWorkPlanField {
  values?: string[];
}

export interface ListWrapperAlternativeShiftBuSettingsActivityCategory {
  values?: string[];
}

export interface ListWrapperAlternativeShiftBuSettingsGranularity {
  values?: string[];
}

export interface ListWrapperBidGroupWorkPlanRequest {
  values?: BidGroupWorkPlanRequest[];
}

export interface ListWrapperBidGroupWorkPlanRotationRequest {
  values?: BidGroupWorkPlanRotationRequest[];
}

export interface ListWrapperFixedAvailability {
  values?: FixedAvailability[];
}

export interface ListWrapperInteger {
  values?: number[];
}

export interface ListWrapperInterval {
  values?: string[];
}

export interface ListWrapperOverrideDate {
  values?: OverrideDate[];
}

export interface ListWrapperPlanningGroupMinimumsRequest {
  values?: PlanningGroupMinimumsRequest[];
}

export interface ListWrapperRequiredDateRange {
  values?: RequiredDateRange[];
}

export interface ListWrapperScheduleSetRequest {
  values?: ScheduleSetRequest[];
}

export interface ListWrapperSecondaryPresence {
  values?: SecondaryPresence[];
}

export interface ListWrapperShiftStartVariance {
  values?: ShiftStartVariance[];
}

export interface ListWrapperString {
  values?: string[];
}

export interface LocalDateRange {
  endDate?: string;
  startDate?: string;
}

export interface LongTermForecastPlanningGroupData {
  averageHandleTimeSecondsPerDay: number[];
  offeredPerDay: number[];
  planningGroupId: string;
}

export interface LongTermForecastResult {
  planningGroups?: LongTermForecastPlanningGroupData[];
  referenceStartDate?: string;
  weekCount?: number;
}

export interface LongTermForecastResultResponse {
  downloadUrl?: string;
  result?: LongTermForecastResult;
}

export interface LongTermRequirements {
  dateGenerationStarted: string;
  forecastMetadata: ForecastMetadata;
  months?: string[];
  requirementResults: PlanningGroupRequirementOutput[];
}

export interface LongTermRequirementsErrorDetail {
  description: string;
  internalErrorCode: "TimedOut" | "NoData" | "ClientDataInvalid" | "ConfigurationInvalid" | "RequirementsFailed";
}

export interface LongTermRequirementsResponse {
  downloadUrl?: string;
  errorCode?: "TimedOut" | "NoData" | "ClientDataInvalid" | "ConfigurationInvalid" | "RequirementsFailed";
  longTermRequirements?: LongTermRequirements;
  status: "Processing" | "Complete" | "Canceled" | "Error";
}

export interface LongTermRequirementsServiceGoal {
  abandonRateGoalPercent: number;
  serviceLevelGoalPercent: number;
  serviceLevelObjectiveSeconds: number;
  targetAsaSec: number;
  useAbandonRateGoal: boolean;
  useAsaTarget: boolean;
  useServiceLevelTarget: boolean;
}

export interface LongTermRequirementsServiceGoalDetail {
  id: string;
  serviceGoals: LongTermRequirementsServiceGoal;
}

export interface ManagementUnit {
  businessUnit?: BusinessUnitReference;
  dateModified?: string;
  division?: DivisionReference;
  id?: string;
  metadata?: WfmVersionedEntityMetadata;
  modifiedBy?: UserReference;
  name?: string;
  selfUri?: string;
  settings?: ManagementUnitSettingsResponse;
  startDayOfWeek?: "Sunday" | "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday";
  timeZone?: string;
  version?: number;
}

export interface ManagementUnitAvailabilitySettingsResponse {
  enabled: boolean;
}

export interface ManagementUnitListing {
  entities?: ManagementUnit[];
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

export interface ManagementUnitReference {
  id?: string;
  selfUri?: string;
}

export interface ManagementUnitSettingsRequest {
  adherence?: AdherenceSettings;
  metadata: WfmVersionedEntityMetadata;
  scheduling?: SchedulingSettingsRequest;
  shiftTrading?: ShiftTradeSettings;
  shortTermForecasting?: ShortTermForecastingSettings;
  timeOff?: TimeOffSettingsRequest;
}

export interface ManagementUnitSettingsResponse {
  adherence?: AdherenceSettings;
  metadata: WfmVersionedEntityMetadata;
  scheduling?: SchedulingSettingsResponse;
  shiftTrading?: ShiftTradeSettings;
  shortTermForecasting?: ShortTermForecastingSettings;
  timeOff?: TimeOffSettingsResponse;
}

export interface ManagementUnitUserListing {
  managementUnit: ManagementUnitReference;
  users: UserReference[];
}

export interface MatchShiftTradeJobRequest {
  metadata: WfmVersionedEntityMetadata;
  receivingSchedule: ReceivingScheduleLookup;
  receivingShiftId?: string;
  weekDate: string;
}

export interface MatchShiftTradeRequest {
  metadata: WfmVersionedEntityMetadata;
  receivingScheduleId: string;
  receivingShiftId?: string;
}

export interface MatchShiftTradeResponse {
  adminReviewViolations?: ShiftTradeMatchViolation[];
  trade?: ShiftTradeResponse;
  unevaluatedRules?: string[];
  violations?: ShiftTradeMatchViolation[];
}

export interface MinimumStaffingRequest {
  applicableIntervals?: "AllIntervals" | "VolumeOnlyIntervals";
  enabled?: boolean;
  minimumValue?: number;
  planningGroupOverrides?: ListWrapperPlanningGroupMinimumsRequest;
}

export interface MinimumStaffingResponse {
  applicableIntervals: "AllIntervals" | "VolumeOnlyIntervals";
  enabled: boolean;
  metadata: WfmVersionedEntityMetadata;
  minimumValue: number;
  planningGroupOverrides: PlanningGroupMinimumsResponse[];
}

export interface MonthlyPlanningPeriodSettings {
  startDate: string;
}

export interface MoveAgentResponse {
  result?: "AlreadyMoved" | "DestinationBusinessUnitAgentLimitExceeded" | "DestinationManagementUnitAgentLimitExceeded" | "DestinationManagementUnitDoesNotExist" | "MoveSuccessful" | "MovingToDifferentManagementUnit" | "NothingToDo" | "SourceManagementUnitNotAuthorized";
  user?: UserReference;
}

export interface MoveAgentsRequest {
  destinationManagementUnitId?: string;
  userIds: string[];
}

export interface MoveAgentsResponse {
  destinationManagementUnit?: ManagementUnitReference;
  requestingUser?: UserReference;
  results?: MoveAgentResponse[];
}

export interface MoveManagementUnitRequest {
  businessUnitId: string;
}

export interface MoveManagementUnitResponse {
  businessUnit?: BusinessUnitReference;
  status?: "Processing" | "Complete" | "Canceled" | "Error";
}

export interface MuAgentQueueTimeRequest {
  agentOnQueueTimes: AgentQueueTimeRequest[];
  managementUnitId: string;
}

export interface MuAgentsWorkPlansResult {
  entities?: AgentWorkPlans[];
  referenceStartWeekDate: string;
  workPlanLookup: Record<string, WorkPlanReference>;
}

export interface MuRescheduleResultWrapper {
  agentSchedules?: BuAgentScheduleRescheduleResponse[];
}

export interface NotificationsResponse {
  entities?: WfmUserNotification[];
}

export interface OpportunitiesResultWithPagination {
  nextStartDate?: string;
  opportunities: OpportunityResult[];
}

export interface OpportunityEnrollment {
  id?: string;
}

export interface OpportunityEnrollmentCounts {
  approved: number;
  denied: number;
  pending: number;
  withdrawn: number;
}

export interface OpportunityReference {
  id: string;
  selfUri?: string;
}

export interface OpportunityResult {
  activityCodeId: string;
  agentCount: number;
  approvalType: "Automatic" | "Manual";
  capacity: number;
  closedDate?: string;
  deadlineDate: string;
  description?: string;
  endDate: string;
  enrollmentCounts: OpportunityEnrollmentCounts;
  enrollmentProcessingCount: number;
  id: string;
  metadata: WfmVersionedEntityMetadata;
  name: string;
  openDate?: string;
  publishedDate?: string;
  selfUri?: string;
  startDate: string;
  status: "Draft" | "Published" | "Open" | "Pending" | "Closed";
  systemMessageCode?: string;
}

export interface OpportunityResultWithAgentIds {
  activityCodeId: string;
  agentCount: number;
  agentIds?: string[];
  approvalType: "Automatic" | "Manual";
  capacity: number;
  closedDate?: string;
  deadlineDate: string;
  description?: string;
  endDate: string;
  enrollmentCounts: OpportunityEnrollmentCounts;
  enrollmentProcessingCount: number;
  id: string;
  metadata: WfmVersionedEntityMetadata;
  name: string;
  openDate?: string;
  publishedDate?: string;
  selfUri?: string;
  startDate: string;
  status: "Draft" | "Published" | "Open" | "Pending" | "Closed";
  systemMessageCode?: string;
}

export interface OpportunityScheduleChangeConstraintEvaluation {
  evaluationState: "Evaluated" | "Missing";
  missingAssociationBehavior?: "AllowProcessing" | "BlockProcessing";
  outcome?: "Passed" | "Rejected" | "Violated";
}

export interface OpportunityShiftActivityRuleEvaluation {
  evaluationState: "Evaluated" | "Missing";
  missingAssociationBehavior?: "AllowProcessing" | "BlockProcessing";
  outcome?: "PassedAfterReschedule" | "PassedReschedulingNotNeeded" | "ViolatedAfterReschedule";
}

export interface OverrideDate {
  date: string;
  type: "Blocked" | "ManualReview";
}

export interface PatchBuReschedulingOptionsManagementUnitRequest {
  applied?: boolean;
  managementUnitId: string;
}

export interface PatchBuReschedulingOptionsRequest {
  managementUnits?: PatchBuReschedulingOptionsManagementUnitRequest[];
}

export interface PatchBuScheduleRunRequest {
  reschedulingOptions?: PatchBuReschedulingOptionsRequest;
}

export interface PatchOpportunityRequest {
  activityCodeId?: string;
  agentIds?: ListWrapperString;
  approvalType?: "Automatic" | "Manual";
  capacity?: number;
  deadlineDate?: string;
  description?: ValueWrapperString;
  endDate?: string;
  metadata: WfmVersionedEntityMetadata;
  name?: string;
  openDate?: ValueWrapperInstant;
  startDate?: string;
}

export interface PatchShiftTradeRequest {
  acceptableIntervals?: ListWrapperInterval;
  expiration?: ValueWrapperDate;
  metadata: WfmVersionedEntityMetadata;
  receivingUserId?: ValueWrapperString;
}

export interface PendingAndApprovedOpportunityEnrollmentCounts {
  approved: number;
  pending: number;
}

export interface PerformancePredictionOutputs {
  calculationIntervalLengthMinutes: number;
  calculationStartDate: string;
  planningGroupResults: PlanningGroupOutputs[];
}

export interface PerformancePredictionRecalculationResponse {
  downloadResult?: PerformancePredictionOutputs;
  downloadUrl?: string;
  operationId: string;
  state: "Processing" | "Complete" | "Error";
}

export interface PerformancePredictionRecalculationUploadResponse {
  headers?: Record<string, string>;
  uploadBodySchema?: PerformancePredictionUploadSchema;
  uploadKey?: string;
  url?: string;
}

export interface PerformancePredictionResponse {
  downloadResult?: PerformancePredictionOutputs;
  downloadUrl?: string;
  id: string;
  scheduleId: string;
  selfUri?: string;
  state: "Processing" | "Complete" | "Error";
  weekDate: string;
}

export interface PerformancePredictionUploadSchema {
  calculationStartDate: string;
  onQueueTimes: MuAgentQueueTimeRequest[];
}

export interface PlanningGroup {
  id: string;
  metadata?: WfmVersionedEntityMetadata;
  name?: string;
  routePaths?: RoutePathResponse[];
  selfUri?: string;
  serviceGoalTemplate?: ServiceGoalTemplateReference;
}

export interface PlanningGroupList {
  entities?: PlanningGroup[];
  metadata?: WfmVersionedEntityMetadata;
}

export interface PlanningGroupMinimumsRequest {
  dayOfWeekMinimums: DayOfWeekMinimums[];
  planningGroupId: string;
}

export interface PlanningGroupMinimumsResponse {
  dayOfWeekMinimums: DayOfWeekMinimums[];
  planningGroup: PlanningGroupReference;
}

export interface PlanningGroupOutputs {
  abandonRatePerInterval: number[];
  averageSpeedOfAnswerSecondsPerInterval: number[];
  occupancyPerInterval: number[];
  planningGroupId: string;
  serviceLevelPerInterval: number[];
}

export interface PlanningGroupReference {
  id: string;
  selfUri?: string;
}

export interface PlanningGroupRequirementOutput {
  errorDetails?: LongTermRequirementsErrorDetail[];
  id: string;
  intervals?: number[];
  serviceGoalDetails?: LongTermRequirementsServiceGoalDetail;
}

export interface PlanningGroupToStaffingGroupsListing {
  entities?: PlanningGroupToStaffingGroupsResponse[];
}

export interface PlanningGroupToStaffingGroupsResponse {
  planningGroup: PlanningGroupReference;
  staffingGroups?: StaffingGroupReference[];
}

export interface PlanningPeriodSettings {
  startDate: string;
  weekCount: number;
}

export interface PlanningPeriodShiftConstraints {
  enabled?: boolean;
  maximumCount?: number;
  minimumCount?: number;
}

export interface PossibleWorkShiftsForWeek {
  dailyPossibleShifts?: DailyPossibleShift[];
  id?: number;
}

export interface ProcessScheduleUpdateUploadRequest {
  managementUnitIdsForAddedTeamUsers?: string[];
  teamIds?: string[];
  uploadKey: string;
}

export interface QueryAdherenceExplanationsResponse {
  downloadUrl?: string;
  job?: AdherenceExplanationJobReference;
  result?: AdherenceExplanationListing;
}

export interface QueryAgentScheduleUnavailableTimesRequest {
  agentId: string;
  schedule: BuScheduleReference;
}

export interface QueryAgentScheduleUnavailableTimesResponse {
  consideredInScheduleGeneration: boolean;
  scheduleGenerationUnavailableTimes: AgentScheduleUnavailableTime[];
}

export interface QueryAgentShiftTradeListJobRequest {
  weekDates: string[];
}

export interface QueryAgentUnavailableTimesRequest {
  endDate: string;
  startDate: string;
}

export interface QueryAgentUnavailableTimesValidationJobResponse {
  agent: UserReference;
  error?: ErrorBody;
  id?: string;
  result?: UnavailableTimesValidationResult;
  selfUri?: string;
  status: "Processing" | "Complete" | "Canceled" | "Error";
}

export interface QueryAgentsIntegrationsRequest {
  agentIds: string[];
}

export interface QueryAvailabilityManagementUnitsSettingsRequest {
  managementUnitIds: string[];
}

export interface QueryAvailabilityManagementUnitsSettingsResponse {
  managementUnits: UnavailableTimesManagementUnitSettings[];
}

export interface QueryCapacityPlanStaffingGroupMetricChangeHistory {
  queryEndDate?: string;
  staffingGroupIds: string[];
}

export interface QueryEffectiveScheduleSetsRequest {
  startDate: string;
  weekCount: number;
}

export interface QueryEnrollmentOpportunityResult {
  activityCodeId: string;
  capacity: number;
  deadlineDate: string;
  endDate: string;
  enrollmentCounts: PendingAndApprovedOpportunityEnrollmentCounts;
  id?: string;
  name: string;
  startDate: string;
  status: "Draft" | "Published" | "Open" | "Pending" | "Closed";
}

export interface QueryExternalActivityOpportunitiesResponse {
  externalActivities: QueryExternalActivityOpportunityResult[];
}

export interface QueryExternalActivityOpportunityResult {
  id?: string;
  opportunityName?: string;
}

export interface QueryOpportunitiesRequest {
  range: RequiredDateRange;
}

export interface QueryOpportunitiesResponse {
  downloadUrl?: string;
  result?: OpportunitiesResultWithPagination;
}

export interface QueryOpportunityEnrollmentMetadata {
  createdBy?: UserReference;
  dateCreated?: string;
  dateModified?: string;
  dateReviewed?: string;
  modifiedBy?: UserReference;
  reviewedBy?: UserReference;
  version: number;
}

export interface QueryOpportunityEnrollmentResult {
  agent: UserReference;
  denialCode?: "ManuallyDenied" | "AutomaticallyClosed" | "ManuallyClosed" | "CapacityFull" | "ScheduleConflict";
  id?: string;
  metadata: QueryOpportunityEnrollmentMetadata;
  opportunityId: string;
  reviewNote?: string;
  schedule?: BuScheduleReference;
  scheduleChangeConstraintEvaluation?: OpportunityScheduleChangeConstraintEvaluation;
  shiftActivityRuleEvaluation?: OpportunityShiftActivityRuleEvaluation;
  status: "Pending" | "Approved" | "Denied" | "Withdrawn" | "Processing";
  systemMessageCode?: string;
}

export interface QueryOpportunityEnrollmentsRequest {
  opportunityId?: string;
  range?: RequiredDateRange;
}

export interface QueryOpportunityEnrollmentsResponse {
  downloadUrl?: string;
  result?: QueryOpportunityEnrollmentsResult;
}

export interface QueryOpportunityEnrollmentsResult {
  enrollments: QueryOpportunityEnrollmentResult[];
  nextStartDate?: string;
  opportunities?: QueryEnrollmentOpportunityResult[];
}

export interface QueryPlanningGroupToStaffingGroupsRequest {
  planningGroupIds?: string[];
  staffingGroupIds?: string[];
}

export interface QueryShiftTradeListJobRequest {
  managementUnitIds: string[];
  userIds: string[];
  weekDates: string[];
}

export interface QueryTimeOffIntegrationStatusRequest {
  timeOffRequestLookups: TimeOffRequestLookup[];
}

export interface QueryTimeOffLimitValuesForGranularityRequest {
  dateRanges: LocalDateRange[];
}

export interface QueryTimeOffLimitValuesRequest {
  activityCodeId?: string;
  dateRanges: LocalDateRange[];
  timeOffLimitId?: string;
}

export interface QueryTimeOffLimitValuesResponse {
  values?: TimeOffLimitValueRange[];
}

export interface QueryUserStaffingGroupListRequest {
  userIds: string[];
}

export interface QueryWaitlistPositionsRequest {
  timeOffRequests: UserTimeOffRequestReference[];
}

export interface QueryWeekSummaryListJobRequest {
  managementUnitIds: string[];
  weekDates: string[];
}

export interface QueryWeekSummaryListJobResponseItem {
  weeks: ShiftTradeWeekSummaryResponseItem[];
}

export interface QueueReference {
  id?: string;
  selfUri?: string;
}

export interface RealTimeAdherenceExplanation {
  id?: string;
  lengthMinutes?: number;
  selfUri?: string;
  startDate?: string;
  status?: "Pending" | "Approved" | "Denied";
}

export interface ReceivingScheduleLookup {
  id: string;
}

export interface RecurrenceEndSettings {
  lastDate?: string;
  noEndDate?: boolean;
}

export interface RecurrencePeriod {
  granularity: "Days" | "Weeks";
  magnitude: number;
}

export interface RecurrenceSettings {
  endAfter: RecurrenceEndSettings;
  minimumTimeBetweenOccurrences: RecurrencePeriod;
  recurrencePeriod: RecurrencePeriod;
}

export interface RecurrenceSettingsBase {
  endAfter: RecurrenceEndSettings;
}

export interface RequiredDateRange {
  endDate: string;
  startDate: string;
}

export interface RequiredLocalDateRange {
  endDate: string;
  startDate: string;
}

export interface ReschedulingManagementUnitResponse {
  applied?: boolean;
  managementUnit?: ManagementUnitReference;
}

export interface ReschedulingOptionsRunResponse {
  activityCodeIds?: string[];
  activitySmoothingType: "ReduceConcurrentActivitiesAcrossBu" | "ReduceConcurrentActivitiesAcrossMu" | "ConsistentServiceLevel";
  agentCount?: number;
  doNotChangeDailyPaidTime: boolean;
  doNotChangeManuallyEditedShifts: boolean;
  doNotChangeShiftStartTimes: boolean;
  doNotChangeWeeklyPaidTime: boolean;
  endDate?: string;
  existingSchedule?: BuScheduleReference;
  induceScheduleVariability: boolean;
  managementUnits?: ReschedulingManagementUnitResponse[];
  startDate?: string;
  useUnavailableTimesSnapshot: boolean;
}

export interface RoutePathRequest {
  languageId?: string;
  mediaType: "Voice" | "Chat" | "Email" | "Callback" | "Message" | "Workitem";
  queueId: string;
  skillIds?: string[];
  sourcePlanningGroup?: SourcePlanningGroupRequest;
}

export interface RoutePathResponse {
  language?: LanguageReference;
  mediaType?: "Voice" | "Chat" | "Email" | "Callback" | "Message" | "Workitem";
  queue?: QueueReference;
  skills?: RoutingSkillReference[];
}

export interface RoutingSkillReference {
  id?: string;
  selfUri?: string;
}

export interface ScheduleBid {
  agentRankingType: "HireDate" | "Performance";
  bidType: "WorkPlanBid" | "ScheduleBid";
  bidWindowEndDate: string;
  bidWindowStartDate: string;
  effectiveDate: string;
  endDate?: string;
  endOverridesAndRotations: boolean;
  forecast?: BuShortTermForecastWeekReference;
  id: string;
  metadata: WorkPlanBidMetadata;
  name: string;
  publishedDate?: string;
  rankingTiebreakerType: "HireDate" | "Performance" | "Custom" | "RandomlyAssign";
  selfUri?: string;
  status: "Draft" | "Locked" | "Optimized" | "Scheduled" | "Open" | "Closed" | "Processed" | "Published";
  weeksToSchedule: number;
}

export interface ScheduleBidGroup {
  agents: UserReference[];
  downloadTemplate?: BidGroupScheduleSet;
  downloadUrl?: string;
  managementUnit: ManagementUnitReference;
  name: string;
  planningGroups: PlanningGroupReference[];
  workPlanRotations?: BidGroupWorkPlanRotationResponse[];
  workPlans?: WorkPlanReference[];
}

export interface ScheduleBidGroupCreate {
  agentIds: string[];
  managementUnitId: string;
  name: string;
  planningGroupIds: string[];
  workPlanIds?: string[];
  workPlanRotations?: BidGroupWorkPlanRotationRequest[];
}

export interface ScheduleBidGroupReference {
  id: string;
  selfUri?: string;
}

export interface ScheduleBidGroupResponse {
  id: string;
  metadata: WorkPlanBidMetadata;
  scheduleBidGroup: ScheduleBidGroup;
  selfUri?: string;
}

export interface ScheduleBidGroupSummary {
  agentCount: number;
  id: string;
  managementUnit: ManagementUnitReference;
  name: string;
  planningGroupCount: number;
  scheduleSetError?: ScheduleSetError;
  selfUri?: string;
  workPlanCount: number;
  workPlanRotationCount: number;
}

export interface ScheduleBidGroupSummaryList {
  scheduleBidGroupSummaries: ScheduleBidGroupSummary[];
}

export interface ScheduleBidGroupUpdate {
  agentIds?: SetWrapperString;
  managementUnitId?: string;
  name?: string;
  planningGroupIds?: SetWrapperString;
  scheduleSets?: ListWrapperScheduleSetRequest;
  workPlanIds?: SetWrapperString;
  workPlanRotations?: ListWrapperBidGroupWorkPlanRotationRequest;
}

export interface ScheduleBidListResponse {
  entities?: ScheduleBid[];
}

export interface ScheduleBidReference {
  id: string;
  name?: string;
  selfUri?: string;
}

export interface ScheduleBidScheduledActivity {
  activityCategory: "OnQueueWork" | "Break" | "Meal" | "Meeting" | "OffQueueWork" | "TimeOff" | "Training" | "Unavailable";
  activityCodeId: string;
  description: string;
  lengthMinutes: number;
  paid?: boolean;
  startDate: string;
}

export interface ScheduleBidScheduledShift {
  activities: ScheduleBidScheduledActivity[];
  lengthMinutes: number;
  startDate: string;
  workPlanId?: string;
  workPlanShiftId?: string;
}

export interface ScheduleGenerationMessage {
  arguments?: SchedulerMessageArgument[];
  type?: string;
}

export interface ScheduleGenerationResult {
  failed?: boolean;
  messageCount?: number;
  messageSeverities?: SchedulerMessageTypeSeverity[];
  messages?: ScheduleGenerationMessage[];
  runId?: string;
}

export interface ScheduleGenerationResultSummary {
  failed?: boolean;
  messageCount?: number;
  messageSeverityCounts?: SchedulerMessageSeverityCount[];
  runId?: string;
}

export interface ScheduleGenerationWarning {
  noNeedDays?: string[];
  shiftsTooCloseTogether?: boolean;
  unableToMeetMaxDays?: boolean;
  unableToMeetMaxPaidForTheWeek?: boolean;
  unableToMeetMinPaidForTheWeek?: boolean;
  unableToScheduleRequiredDays?: string[];
  userId?: string;
  userNotLicensed?: boolean;
}

export interface ScheduleReferenceWithBusinessUnit {
  businessUnit: BusinessUnitReference;
  id: string;
  selfUri?: string;
  weekDate: string;
}

export interface ScheduleSetError {
  errorCode: "InvalidWorkPlans" | "InvalidWorkPlanRotations";
  workPlanRotations?: WorkPlanRotationReference[];
  workPlans?: WorkPlanReference[];
}

export interface ScheduleSetRequest {
  overrideAgentCount?: number;
  scheduleSetId: string;
}

export interface ScheduleUploadProcessingResponse {
  operationId?: string;
  result?: BuScheduleMetadata;
  status?: "Processing" | "Complete" | "Canceled" | "Error";
}

export interface ScheduleVisibilityRange {
  endBusinessUnitDate: string;
  endDate: string;
}

export interface ScheduleVisibilitySettingsRequest {
  enabled?: boolean;
  futureWeeks?: number;
}

export interface ScheduleVisibilitySettingsResponse {
  enabled: boolean;
  futureWeeks: number;
}

export interface SchedulerMessageArgument {
  type?: "AgentId" | "Date" | "PlanningGroupId";
  value?: string;
}

export interface SchedulerMessageSeverityCount {
  count?: number;
  severity?: "Ignore" | "Information" | "Warning" | "Error";
}

export interface SchedulerMessageTypeSeverity {
  severity?: "Ignore" | "Information" | "Warning" | "Error";
  type?: string;
}

export interface SchedulingNoForecastOptionsRequest {
  shiftLength?: "Shortest" | "Median" | "Longest" | "Random";
  shiftStart?: "Earliest" | "Median" | "Latest" | "Random";
}

export interface SchedulingOptionsRequest {
  activitySmoothingType?: "ReduceConcurrentActivitiesAcrossBu" | "ReduceConcurrentActivitiesAcrossMu" | "ConsistentServiceLevel";
  induceScheduleVariability?: boolean;
  noForecastOptions?: SchedulingNoForecastOptionsRequest;
}

export interface SchedulingPeriod {
  earliestStartDate: string;
  latestEndDate: string;
}

export interface SchedulingPeriodBase {
  latestEndDate: string;
}

export interface SchedulingProcessingError {
  description?: string;
  internalErrorCode?: "BadJson" | "NotFound" | "Fail";
}

export interface SchedulingSettingsRequest {
  defaultShrinkagePercent?: number;
  maxOccupancyPercentForDeferredWork?: number;
  monthlyPlanningPeriod?: ValueWrapperMonthlyPlanningPeriodSettings;
  planningPeriod?: ValueWrapperPlanningPeriodSettings;
  scheduleVisibility?: ScheduleVisibilitySettingsRequest;
  shrinkageOverrides?: ShrinkageOverrides;
  startDayOfWeekend?: "Sunday" | "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday";
}

export interface SchedulingSettingsResponse {
  defaultShrinkagePercent?: number;
  maxOccupancyPercentForDeferredWork?: number;
  monthlyPlanningPeriod?: MonthlyPlanningPeriodSettings;
  planningPeriod?: PlanningPeriodSettings;
  scheduleVisibility: ScheduleVisibilitySettingsResponse;
  shrinkageOverrides?: ShrinkageOverrides;
  startDayOfWeekend?: "Sunday" | "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday";
}

export interface SchedulingStatusResponse {
  errorDetails?: SchedulingProcessingError[];
  id?: string;
  percentComplete?: number;
  schedulingResultUri?: string;
  status?: "Pending" | "Success" | "Failed" | "Ongoing" | "PartialFailure";
}

export interface SearchAlternativeShiftTradesRequest {
  agentIds?: string[];
  managementUnitIds?: string[];
}

export interface SearchShiftTradeResponse {
  matchingReceivingShiftIds?: string[];
  preview?: ShiftTradePreviewResponse;
  trade?: ShiftTradeResponse;
}

export interface SearchShiftTradesRequest {
  receivingScheduleId: string;
  receivingShiftIds?: string[];
}

export interface SearchShiftTradesResponse {
  downloadUrl?: string;
  trades?: SearchShiftTradeResponse[];
}

export interface SearchUnmatchedShiftTradeListJobRequest {
  managementUnitIds: string[];
  receivingSchedule: ReceivingScheduleLookup;
  receivingShiftIds?: string[];
  weekDates: string[];
}

export interface SearchUnmatchedShiftTradeListJobResponseItem {
  trades: SearchUnmatchedShiftTradeResponseItem[];
}

export interface SearchUnmatchedShiftTradeResponseItem {
  receivingShiftMatches: ShiftTradeMatchResponseItem[];
  trade: ShiftTradeResponseItem;
}

export interface SecondaryPresence {
  id: string;
  selfUri?: string;
}

export interface SecondaryPresenceLookupItem {
  lookupId?: string;
  secondaryPresence?: SecondaryPresence;
}

export interface SelfScheduleActivityMoveListItem {
  activityCode: ActivityCodeReference;
  id: string;
  lengthMinutes: number;
  newDate: string;
  schedule: BuScheduleReference;
  selfUri?: string;
  shiftId: string;
  startDate: string;
  state: "Approved" | "Denied" | "Pending";
  workflowStatus?: "Error" | "Reviewing" | "ScheduleUpdated" | "ScheduleUpdating" | "WaitingForReview" | "WaitingForScheduleUpdate";
}

export interface SelfScheduleActivityMoveRequestItem {
  newDate: string;
  offerJobId: string;
  referenceKey: string;
}

export interface SelfScheduleAgentManagementUnitSettings {
  enabled: boolean;
  minimumMinutesBeforeEarliestScheduleChange: number;
  movableActivityCategories: string[];
  movableActivityCodeIds: string[];
}

export interface SelfScheduleJob {
  activityMoves?: SelfScheduleActivityMoveListItem[];
  error?: ErrorBody;
  id: string;
  selfUri?: string;
  status: "Processing" | "Complete" | "Error";
}

export interface SelfScheduleJobRequest {
  activityMoves: SelfScheduleActivityMoveRequestItem[];
}

export interface SelfScheduleManagementUnitSettings {
  checkWorkPlanConstraints: boolean;
  enabled: boolean;
  metadata: WfmVersionedEntityMetadata;
  minimumMinutesBeforeEarliestScheduleChange: number;
  movableActivityCategories: string[];
  movableActivityCodeIds: string[];
}

export interface SelfScheduleManagementUnitSettingsRequest {
  checkWorkPlanConstraints?: boolean;
  enabled?: boolean;
  metadata: WfmVersionedEntityMetadata;
  minimumMinutesBeforeEarliestScheduleChange?: number;
  movableActivityCategories?: SetWrapperActivityCategory;
  movableActivityCodeIds?: SetWrapperString;
}

export interface SelfScheduleOffersActivityMoveTemplate {
  activityCode: ActivityCodeReference;
  alternateStartDates: string[];
  lengthMinutes: number;
  referenceKey: string;
  schedule: BuScheduleReference;
  shiftId: string;
  startDate: string;
}

export interface SelfScheduleOffersJob {
  downloadResultTemplate?: SelfScheduleOffersResultTemplate;
  downloadUrl?: string;
  error?: ErrorBody;
  id: string;
  selfUri?: string;
  status: "Processing" | "Complete" | "Error";
}

export interface SelfScheduleOffersJobRequest {
  schedule: BuScheduleReference;
  shiftId: string;
}

export interface SelfScheduleOffersResultTemplate {
  activityMoves: SelfScheduleOffersActivityMoveTemplate[];
}

export interface SelfScheduleQuery {
  activityMoves: SelfScheduleActivityMoveListItem[];
}

export interface ServiceGoalTemplate {
  abandonRate?: BuAbandonRate;
  averageSpeedOfAnswer?: BuAverageSpeedOfAnswer;
  id: string;
  impactOverride?: ServiceGoalTemplateImpactOverride;
  metadata?: WfmVersionedEntityMetadata;
  name?: string;
  selfUri?: string;
  serviceLevel?: BuServiceLevel;
}

export interface ServiceGoalTemplateImpactOverride {
  enabled: boolean;
  impact: WfmServiceGoalImpactSettings;
}

export interface ServiceGoalTemplateList {
  entities?: ServiceGoalTemplate[];
  metadata?: WfmVersionedEntityMetadata;
}

export interface ServiceGoalTemplateReference {
  id: string;
  selfUri?: string;
}

export interface SetTimeOffIntegrationStatusRequest {
  integrationStatus: "Processing" | "Error" | "AutomaticallyComplete" | "ManuallyComplete";
}

export interface SetTimeOffLimitValuesRequest {
  metadata: WfmVersionedEntityMetadata;
  values?: TimeOffLimitRange[];
}

export interface SetWrapperActivityCategory {
  values?: string[];
}

export interface SetWrapperDayOfWeek {
  values?: string[];
}

export interface SetWrapperRoutePathRequest {
  values?: RoutePathRequest[];
}

export interface SetWrapperString {
  values?: string[];
}

export interface SetWrapperSyncTimeOffProperty {
  values?: string[];
}

export interface ShiftSet {
  effectiveWorkPlan: ShiftSetEffectiveWorkPlan;
  id: string;
  name: string;
  overrideAgentCount?: number;
  shifts: ScheduleBidScheduledShift[];
  suggestedAgentCount: number;
}

export interface ShiftSetEffectiveWorkPlan {
  positionInRotation?: number;
  workPlanId?: string;
  workPlanRotationId?: string;
}

export interface ShiftStartVariance {
  applicableDays: string[];
  maxShiftStartVarianceMinutes: number;
}

export interface ShiftTradeActivityPreviewResponse {
  activityCodeId?: string;
  countsAsPaidTime?: boolean;
  externalActivityId?: string;
  externalActivityType?: "ActivityPlan" | "Coaching" | "Learning" | "Opportunity";
  lengthMinutes?: number;
  payableMinutes?: number;
  startDate?: string;
}

export interface ShiftTradeActivityRule {
  action: "Replace" | "DoNotAllowTrade" | "KeepWithSchedule";
  activityCategory: "OnQueueWork" | "Break" | "Meal" | "Meeting" | "OffQueueWork" | "TimeOff" | "Training" | "Unavailable";
  activityCodeIdReplacement?: string;
}

export interface ShiftTradeAddTradeJobResponse {
  addTradeResult?: ShiftTradeResponseItem;
  downloadUrl?: string;
  error?: ErrorBody;
  id: string;
  selfUri?: string;
  status: "Processing" | "Complete" | "Canceled" | "Error";
  type: "AddTrade" | "BulkUpdateTradeStates" | "EvaluateTrades" | "MatchTrade" | "QueryAgentTrades" | "QueryTrades" | "QueryWeekSummaries" | "SearchUnmatchedTrades" | "UpdateTrade" | "UpdateTradeState";
}

export interface ShiftTradeBulkUpdateTradeStateBuJobResponse {
  bulkUpdateTradeStatesResult?: BulkUpdateShiftTradeStateResult;
  downloadUrl?: string;
  error?: ErrorBody;
  id: string;
  selfUri?: string;
  status: "Processing" | "Complete" | "Canceled" | "Error";
  type: "AddTrade" | "BulkUpdateTradeStates" | "EvaluateTrades" | "MatchTrade" | "QueryAgentTrades" | "QueryTrades" | "QueryWeekSummaries" | "SearchUnmatchedTrades" | "UpdateTrade" | "UpdateTradeState";
}

export interface ShiftTradeEvaluateTradesBuJobResponse {
  downloadUrl?: string;
  error?: ErrorBody;
  evaluateTradesResult?: EvaluateShiftTradeListJobResponseItem;
  id: string;
  selfUri?: string;
  status: "Processing" | "Complete" | "Canceled" | "Error";
  type: "AddTrade" | "BulkUpdateTradeStates" | "EvaluateTrades" | "MatchTrade" | "QueryAgentTrades" | "QueryTrades" | "QueryWeekSummaries" | "SearchUnmatchedTrades" | "UpdateTrade" | "UpdateTradeState";
}

export interface ShiftTradeExternalActivityRule {
  action: "DoNotAllowTrade" | "KeepWithAgent";
  activityCodeIdReplacement?: string;
  externalActivityType: "ActivityPlan" | "Coaching" | "Learning" | "Opportunity";
}

export interface ShiftTradeInitiatingSideResponseItem {
  managementUnit: ManagementUnitReference;
  reviewNote?: string;
  schedule: ScheduleReferenceWithBusinessUnit;
  shift: ShiftTradeShiftResponseItem;
  user: UserReference;
}

export interface ShiftTradeListJobResponse {
  entities?: ShiftTradeResponseItem[];
}

export interface ShiftTradeListResponse {
  entities?: ShiftTradeResponse[];
}

export interface ShiftTradeMatchResponseItem {
  preview: ShiftTradePreviewResponse;
  shiftIds: string[];
}

export interface ShiftTradeMatchReviewResponse {
  adminReviewViolations?: ShiftTradeMatchViolation[];
  initiatingUser?: ShiftTradeMatchReviewUserResponse;
  receivingUser?: ShiftTradeMatchReviewUserResponse;
  unevaluatedRules?: string[];
  violations?: ShiftTradeMatchViolation[];
}

export interface ShiftTradeMatchReviewUserResponse {
  postTradeNewShift?: ShiftTradePreviewResponse;
  postTradeSchedulePaidMinutes?: number;
  preTradeSchedulePaidMinutes?: number;
  weeklyMaximumPaidMinutes?: number;
  weeklyMinimumPaidMinutes?: number;
}

export interface ShiftTradeMatchTradeJobResponse {
  downloadUrl?: string;
  error?: ErrorBody;
  id: string;
  matchTradeResult?: EvaluatedShiftTradeResponseItem;
  selfUri?: string;
  status: "Processing" | "Complete" | "Canceled" | "Error";
  type: "AddTrade" | "BulkUpdateTradeStates" | "EvaluateTrades" | "MatchTrade" | "QueryAgentTrades" | "QueryTrades" | "QueryWeekSummaries" | "SearchUnmatchedTrades" | "UpdateTrade" | "UpdateTradeState";
}

export interface ShiftTradeMatchViolation {
  params?: Record<string, string>;
  type?: string;
}

export interface ShiftTradeMatchesSummaryResponse {
  entities?: WeekShiftTradeMatchesSummaryResponse[];
}

export interface ShiftTradeNotification {
  initiatingShiftDate?: string;
  initiatingUser?: UserReference;
  newState?: "Unmatched" | "Matched" | "Approved" | "Denied" | "Expired" | "Canceled";
  oneSided?: boolean;
  receivingShiftDate?: string;
  receivingUser?: UserReference;
  tradeId?: string;
  weekDate?: string;
}

export interface ShiftTradePreviewResponse {
  activities?: ShiftTradeActivityPreviewResponse[];
}

export interface ShiftTradeQueryAgentTradesJobResponse {
  downloadUrl?: string;
  error?: ErrorBody;
  id: string;
  queryAgentTradesResult?: ShiftTradeListJobResponse;
  selfUri?: string;
  status: "Processing" | "Complete" | "Canceled" | "Error";
  type: "AddTrade" | "BulkUpdateTradeStates" | "EvaluateTrades" | "MatchTrade" | "QueryAgentTrades" | "QueryTrades" | "QueryWeekSummaries" | "SearchUnmatchedTrades" | "UpdateTrade" | "UpdateTradeState";
}

export interface ShiftTradeQueryTradesBuJobResponse {
  downloadUrl?: string;
  error?: ErrorBody;
  id: string;
  queryTradesResult?: ShiftTradeListJobResponse;
  selfUri?: string;
  status: "Processing" | "Complete" | "Canceled" | "Error";
  type: "AddTrade" | "BulkUpdateTradeStates" | "EvaluateTrades" | "MatchTrade" | "QueryAgentTrades" | "QueryTrades" | "QueryWeekSummaries" | "SearchUnmatchedTrades" | "UpdateTrade" | "UpdateTradeState";
}

export interface ShiftTradeQueryWeekSummariesBuJobResponse {
  downloadUrl?: string;
  error?: ErrorBody;
  id: string;
  queryWeekSummariesResult?: QueryWeekSummaryListJobResponseItem;
  selfUri?: string;
  status: "Processing" | "Complete" | "Canceled" | "Error";
  type: "AddTrade" | "BulkUpdateTradeStates" | "EvaluateTrades" | "MatchTrade" | "QueryAgentTrades" | "QueryTrades" | "QueryWeekSummaries" | "SearchUnmatchedTrades" | "UpdateTrade" | "UpdateTradeState";
}

export interface ShiftTradeReceivingSideResponseItem {
  shift?: ShiftTradeShiftResponseItem;
  user: UserReference;
}

export interface ShiftTradeResponse {
  acceptableIntervals?: string[];
  expiration?: string;
  id?: string;
  initiatingShiftEnd?: string;
  initiatingShiftId?: string;
  initiatingShiftStart?: string;
  initiatingUser?: UserReference;
  metadata?: WfmVersionedEntityMetadata;
  oneSided?: boolean;
  receivingShiftEnd?: string;
  receivingShiftId?: string;
  receivingShiftStart?: string;
  receivingUser?: UserReference;
  receivingWeekDate?: string;
  reviewedBy?: UserReference;
  reviewedDate?: string;
  schedule?: BuScheduleReferenceForMuRoute;
  state?: "Unmatched" | "Matched" | "Approved" | "Denied" | "Expired" | "Canceled";
  weekDate?: string;
}

export interface ShiftTradeResponseItem {
  acceptableIntervals: RequiredDateRange[];
  expirationDate?: string;
  id: string;
  initiating: ShiftTradeInitiatingSideResponseItem;
  metadata: WfmVersionedEntityMetadata;
  oneSided: boolean;
  receiving?: ShiftTradeReceivingSideResponseItem;
  reviewedBy?: UserReference;
  reviewedDate?: string;
  state: "Unmatched" | "Matched" | "Approved" | "Denied" | "Expired" | "Canceled";
  target?: ShiftTradeTargetResponseItem;
}

export interface ShiftTradeSearchUnmatchedTradesBuJobResponse {
  downloadUrl?: string;
  error?: ErrorBody;
  id: string;
  searchUnmatchedTradesResult?: SearchUnmatchedShiftTradeListJobResponseItem;
  selfUri?: string;
  status: "Processing" | "Complete" | "Canceled" | "Error";
  type: "AddTrade" | "BulkUpdateTradeStates" | "EvaluateTrades" | "MatchTrade" | "QueryAgentTrades" | "QueryTrades" | "QueryWeekSummaries" | "SearchUnmatchedTrades" | "UpdateTrade" | "UpdateTradeState";
}

export interface ShiftTradeSettings {
  activityCategoryRules?: ShiftTradeActivityRule[];
  allowDirectTrades?: boolean;
  autoReview?: boolean;
  enabled?: boolean;
  externalActivityRuleIgnoresActivityCategoryRule?: boolean;
  externalActivityRules?: ShiftTradeExternalActivityRule[];
  maxTradeSpanWeeks?: number;
  maxTradesPerAgentPerWeek?: number;
  minHoursInFuture?: number;
  minMinutesBetweenShifts?: number;
  minMinutesBetweenShiftsViolations?: "Allow" | "Disallow" | "AdminReview";
  oneSided?: "Allow" | "Disallow" | "AdminReview";
  planningPeriodMaxPaidViolations?: "Allow" | "Disallow" | "AdminReview";
  planningPeriodMinPaidViolations?: "Allow" | "Disallow" | "AdminReview";
  requiresMatchingLanguages?: boolean;
  requiresMatchingPlanningGroups?: boolean;
  requiresMatchingQueues?: boolean;
  requiresMatchingSkills?: boolean;
  unequalPaid?: "Allow" | "Disallow" | "AdminReview";
  weeklyMaxPaidViolations?: "Allow" | "Disallow" | "AdminReview";
  weeklyMinPaidViolations?: "Allow" | "Disallow" | "AdminReview";
}

export interface ShiftTradeShiftResponseItem {
  endDate: string;
  id: string;
  startDate: string;
  weekDate: string;
}

export interface ShiftTradeTargetRequestItem {
  userId?: string;
}

export interface ShiftTradeTargetResponseItem {
  user?: UserReference;
}

export interface ShiftTradeUpdateTradeJobResponse {
  downloadUrl?: string;
  error?: ErrorBody;
  id: string;
  selfUri?: string;
  status: "Processing" | "Complete" | "Canceled" | "Error";
  type: "AddTrade" | "BulkUpdateTradeStates" | "EvaluateTrades" | "MatchTrade" | "QueryAgentTrades" | "QueryTrades" | "QueryWeekSummaries" | "SearchUnmatchedTrades" | "UpdateTrade" | "UpdateTradeState";
  updateTradeResult?: ShiftTradeResponseItem;
}

export interface ShiftTradeUpdateTradeStateJobResponse {
  downloadUrl?: string;
  error?: ErrorBody;
  id: string;
  selfUri?: string;
  status: "Processing" | "Complete" | "Canceled" | "Error";
  type: "AddTrade" | "BulkUpdateTradeStates" | "EvaluateTrades" | "MatchTrade" | "QueryAgentTrades" | "QueryTrades" | "QueryWeekSummaries" | "SearchUnmatchedTrades" | "UpdateTrade" | "UpdateTradeState";
  updateTradeStateResult?: BulkUpdateShiftTradeStateResultItem;
}

export interface ShiftTradeWeekSummaryResponseItem {
  crossWeekReceivingMatchedCount: number;
  initiatingMatchedCount: number;
  weekDate: string;
}

export interface ShortTermForecastReference {
  description?: string;
  id: string;
  selfUri?: string;
  weekDate: string;
}

export interface ShortTermForecastingSettings {
  defaultHistoryWeeks?: number;
}

export interface ShrinkageOverride {
  intervalIndex: number;
  shrinkagePercent?: number;
}

export interface ShrinkageOverrides {
  clear?: boolean;
  values?: ShrinkageOverride[];
}

export interface SourcePlanningGroupRequest {
  id: string;
  metadata: WfmVersionedEntityMetadata;
}

export interface StaffingGroupAllocation {
  attritionFullTimeEquivalentCount?: number[];
  attritionPercentages: number[];
  baseStartingFullTimeEquivalentCount?: number[];
  endOfMonthPlannedFullTimeEquivalentCount?: number[];
  extraTimeUnderTimeFullTimeEquivalentCount?: number[];
  netFullTimeEquivalentCount?: number[];
  newHiresFullTimeEquivalentCount?: number[];
  planningGroupIds?: string[];
  shrinkageFullTimeEquivalentCount?: number[];
  shrinkagePercentages: number[];
  staffingGroupId: string;
  staffingGroupPlannedFullTimeEquivalentCount?: number[];
  startingWeeklyFullTimeEquivalentCount: number;
  transfersFullTimeEquivalentCount?: number[];
}

export interface StaffingGroupAllocationsResponseTemplate {
  capacityPlanMetricsSummary?: CapacityPlanMetricsSummary;
  months?: string[];
  planningGroupAllocations?: CapacityPlanningPlanningGroupAllocation[];
  staffingGroupAllocations: StaffingGroupAllocation[];
}

export interface StaffingGroupFullTimeEquivalentContribution {
  plannedFullTimeEquivalentContribution: number[];
  staffingGroupId: string;
}

export interface StaffingGroupListing {
  downloadUrl?: string;
  entities?: StaffingGroupResponse[];
}

export interface StaffingGroupMetricChangeResponse {
  createdBy: UserReference;
  createdDate: string;
  metric: "StartingWeeklyFullTimeEquivalentCount" | "NewHiresFullTimeEquivalentCount" | "AttritionPercentage" | "ShrinkagePercentage" | "TransfersFullTimeEquivalentCount" | "ExtraTimeUnderTimeFullTimeEquivalentCount";
  notes?: string;
  numberOfWeeks: number;
  staffingGroups: StaffingGroupReference[];
  transfersFullTimeEquivalent?: TransfersFullTimeEquivalent;
  value: number;
  weekStartNumber: number;
}

export interface StaffingGroupReference {
  id: string;
  selfUri?: string;
}

export interface StaffingGroupResponse {
  id: string;
  managementUnit?: ManagementUnitReference;
  metadata: WfmVersionedEntityMetadata;
  name: string;
  planningGroups?: PlanningGroupReference[];
  selfUri?: string;
  users?: UserReference[];
}

export interface StaffingRequirementResultResponseTemplate {
  requirementResults: PlanningGroupRequirementOutput[];
}

export interface StaffingRequirementsPlanningGroupData {
  effectiveStaffPerInterval?: number[];
  minimumStaffPerInterval?: number[];
  planningGroupId: string;
  staffingRequirementsPerInterval: number[];
}

export interface TargetUnavailableTime {
  id: string;
}

export interface TeamReference {
  id?: string;
  selfUri?: string;
}

export interface TimeOffBalanceJobReference {
  id?: string;
  selfUri?: string;
  status?: "Processing" | "Complete" | "Error";
}

export interface TimeOffBalanceJobResponse {
  entities?: TimeOffBalanceResponse[];
  status?: "Processing" | "Complete" | "Error";
}

export interface TimeOffBalanceRequest {
  activityCodeIds: string[];
  dateRanges?: LocalDateRange[];
}

export interface TimeOffBalanceResponse {
  activityCodeId: string;
  balanceMinutesPerDay?: number[];
  hrisTimeOffTypeId: string;
  hrisTimeOffTypeSecondaryId?: string;
  startDate?: string;
}

export interface TimeOffBalancesResponse {
  entities?: TimeOffBalanceResponse[];
  job?: TimeOffBalanceJobReference;
}

export interface TimeOffIntegrationStatusResponse {
  integrationStatus: "Processing" | "Error" | "AutomaticallyComplete" | "ManuallyComplete";
  timeOffRequest: TimeOffRequestReference;
}

export interface TimeOffIntegrationStatusResponseListing {
  entities?: TimeOffIntegrationStatusResponse[];
}

export interface TimeOffLimit {
  defaultLimitMinutes?: number;
  granularity?: "Daily" | "FifteenMinutes";
  id: string;
  metadata?: WfmVersionedEntityMetadata;
  selfUri?: string;
}

export interface TimeOffLimitListing {
  entities?: TimeOffLimit[];
}

export interface TimeOffLimitRange {
  granularity: "Daily" | "FifteenMinutes";
  limitMinutesPerInterval: number[];
  startDate: string;
}

export interface TimeOffLimitReference {
  id: string;
  selfUri?: string;
}

export interface TimeOffLimitValueRange {
  allocatedMinutesPerInterval?: number[];
  granularity: "Daily" | "FifteenMinutes";
  limitMinutesPerInterval?: number[];
  metadata?: WfmVersionedEntityMetadata;
  startDate: string;
  timeOffLimit?: TimeOffLimitReference;
  waitlistedMinutesPerInterval?: number[];
  waitlistedRequestsPerInterval?: number[];
}

export interface TimeOffLimitValues {
  allocatedMinutes: number[];
  limitMinutes: number[];
  waitlistedMinutes: number[];
  waitlistedRequests: number[];
}

export interface TimeOffPlan {
  active?: boolean;
  activityCodeIds?: string[];
  autoApprovalRule?: "Never" | "Always" | "CheckLimits" | "CheckActivityCodes" | "CheckLimitsAndActivityCodes";
  daysBeforeStartToExpireFromWaitlist?: number;
  hrisTimeOffType?: HrisTimeOffType;
  id: string;
  metadata?: WfmVersionedEntityMetadata;
  name?: string;
  selfUri?: string;
  timeOffLimits?: TimeOffLimitReference[];
}

export interface TimeOffPlanBusinessUnitAssociation {
  managementUnits?: ManagementUnitReference[];
  staffingGroups?: StaffingGroupReference[];
}

export interface TimeOffPlanListing {
  entities?: TimeOffPlan[];
}

export interface TimeOffPlanManagementUnitAssociation {
  managementUnit: ManagementUnitReference;
  staffingGroups?: StaffingGroupReference[];
}

export interface TimeOffRequestBulkEvaluateResult {
  entities?: TimeOffRequestBulkEvaluateTemplateItem[];
  managementUnit: ManagementUnitReference;
}

export interface TimeOffRequestBulkEvaluateTemplateItem {
  id: string;
  metadata: WfmVersionedEntityMetadata;
  processingStatus: "Complete" | "Failed" | "NotStarted" | "Processing";
  selfUri?: string;
  status: "PENDING" | "APPROVED" | "DENIED" | "CANCELED";
  substatus?: "AdvanceTimeElapsed" | "AutoApproved" | "BlockedDate" | "InsufficientBalance" | "InvalidDailyDuration" | "ManualApproval" | "OutsideShift" | "OverlapsRestrictedActivityCode" | "RemovedFromWaitlist" | "ReviewDate" | "Waitlisted";
  user: UserReference;
}

export interface TimeOffRequestList {
  id?: string;
  name?: string;
  selfUri?: string;
  timeOffRequests?: TimeOffRequestResponse[];
}

export interface TimeOffRequestListItem {
  activityCodeId: string;
  dailyDurationMinutes: number;
  durationMinutes: number[];
  fullDayEarliestStartOffsetMinutes: number[];
  fullDayLatestEndOffsetMinutes: number[];
  fullDayManagementUnitDates: string[];
  id: string;
  isFullDayRequest: boolean;
  markedAsRead?: boolean;
  metadata: WfmVersionedEntityMetadata;
  notes: string;
  paid?: boolean;
  partialDayStartDateTimes: string[];
  payableMinutes: number[];
  reviewedBy?: UserReference;
  reviewedDate?: string;
  selfUri?: string;
  status: "PENDING" | "APPROVED" | "DENIED" | "CANCELED";
  submittedBy: UserReference;
  submittedDate: string;
  substatus?: "AdvanceTimeElapsed" | "AutoApproved" | "BlockedDate" | "InsufficientBalance" | "InvalidDailyDuration" | "ManualApproval" | "OutsideShift" | "OverlapsRestrictedActivityCode" | "RemovedFromWaitlist" | "ReviewDate" | "Waitlisted";
  syncVersion: number;
  user: UserReference;
}

export interface TimeOffRequestListing {
  downloadUrl?: string;
  entities: TimeOffRequestListItem[];
}

export interface TimeOffRequestLookup {
  timeOffRequestId: string;
  userId: string;
}

export interface TimeOffRequestNotification {
  fullDayManagementUnitDates?: string[];
  isFullDayRequest?: boolean;
  partialDayStartDateTimes?: string[];
  status?: "PENDING" | "APPROVED" | "DENIED" | "CANCELED";
  timeOffRequestId?: string;
  user?: UserReference;
}

export interface TimeOffRequestQueryBody {
  dateRange?: DateRange;
  ids?: string[];
  statuses?: string[];
  substatuses?: string[];
  teamIds?: string[];
  userIds?: string[];
}

export interface TimeOffRequestReference {
  id?: string;
  selfUri?: string;
}

export interface TimeOffRequestResponse {
  activityCodeId: string;
  dailyDurationMinutes: number;
  durationMinutes: number[];
  fullDayEarliestStartOffsetMinutes: number[];
  fullDayLatestEndOffsetMinutes: number[];
  fullDayManagementUnitDates: string[];
  id: string;
  isFullDayRequest: boolean;
  markedAsRead?: boolean;
  metadata: WfmVersionedEntityMetadata;
  modifiedBy?: UserReference;
  modifiedDate?: string;
  notes: string;
  paid?: boolean;
  partialDayStartDateTimes: string[];
  payableMinutes: number[];
  reviewedBy?: UserReference;
  reviewedDate?: string;
  selfUri?: string;
  status: "PENDING" | "APPROVED" | "DENIED" | "CANCELED";
  submittedBy: UserReference;
  submittedDate: string;
  substatus?: "AdvanceTimeElapsed" | "AutoApproved" | "BlockedDate" | "InsufficientBalance" | "InvalidDailyDuration" | "ManualApproval" | "OutsideShift" | "OverlapsRestrictedActivityCode" | "RemovedFromWaitlist" | "ReviewDate" | "Waitlisted";
  syncVersion: number;
  user: UserReference;
}

export interface TimeOffSettingsRequest {
  submissionEarliestDaysFromNow?: number;
  submissionLatestDate?: ValueWrapperLocalDate;
  submissionLatestDaysFromNow?: number;
  submissionRangeEnforced?: boolean;
  submissionRangeType?: "Relative" | "FixedEnd";
}

export interface TimeOffSettingsResponse {
  submissionEarliestDaysFromNow?: number;
  submissionLatestDate?: string;
  submissionLatestDaysFromNow?: number;
  submissionRangeEnforced?: boolean;
  submissionRangeType?: "Relative" | "FixedEnd";
}

export interface TransfersFullTimeEquivalent {
  destinationStaffingGroupId?: string;
  transferType?: "Permanent" | "Temporary";
}

export interface UnavailableTime {
  id?: string;
  notes?: string;
  timeSpan: WfmTimeSpan;
}

export interface UnavailableTimeListing {
  entities?: UnavailableTime[];
}

export interface UnavailableTimesManagementUnitSettings {
  enabled: boolean;
  managementUnit: ManagementUnitReference;
}

export interface UnavailableTimesValidationResult {
  invalidWorkPlans: WorkPlanReference[];
  valid: boolean;
  workPlanConstraintsViolationMessage?: WorkPlanConstraintsViolationMessage;
}

export interface UnavailableTimesViolationMessageArgument {
  type: "PlanningPeriodType" | "Minutes" | "Date" | "SecondDate" | "SecondCount" | "Count";
  value: string;
}

export interface UpdateActivityCodeRequest {
  agentTimeOffSelectable?: boolean;
  category?: "OnQueueWork" | "Break" | "Meal" | "Meeting" | "OffQueueWork" | "TimeOff" | "Training" | "Unavailable";
  countsAsPaidTime?: boolean;
  countsAsWorkTime?: boolean;
  countsTowardShrinkage?: boolean;
  interruptible?: boolean;
  lengthInMinutes?: number;
  metadata: WfmVersionedEntityMetadata;
  name?: string;
  plannedShrinkage?: boolean;
  planningGroupIds?: ListWrapperString;
  secondaryPresences?: ListWrapperSecondaryPresence;
  style?: ValueWrapperActivityCodeStyle;
}

export interface UpdateActivityPlanRequest {
  activityCodeId?: string;
  attendeesSearchRule?: ValueWrapperUserSearchRule;
  countsAsPaidTime?: boolean;
  description?: string;
  facilitatorsSearchRule?: ValueWrapperUserSearchRule;
  fixedAvailability?: ListWrapperFixedAvailability;
  groupSettings?: ValueWrapperGroupSettings;
  lengthMinutes?: number;
  name?: string;
  optimizationObjective?: "FavorServiceGoals" | "FavorSchedulingAll";
  recurrenceSettings?: RecurrenceSettingsBase;
  serviceGoalImpactOverrides?: ValueWrapperActivityPlanServiceGoalImpactOverrides;
  state?: "Active" | "Inactive";
  transitionTimeMinutes?: number;
  type?: "Individual" | "Group";
}

export interface UpdateAdherenceAdjustmentAdminRequest {
  lengthMinutes?: number;
  metadata: WfmVersionedEntityMetadata;
  reasonCodeId?: string;
  reviewerNotes?: string;
  startDate?: string;
  status?: "Approved" | "Denied" | "Pending";
  submitterNotes?: string;
}

export interface UpdateAdherenceAdjustmentAgentRequest {
  lengthMinutes?: number;
  metadata: WfmVersionedEntityMetadata;
  reasonCodeId?: string;
  startDate?: string;
  submitterNotes?: string;
}

export interface UpdateAdherenceAdjustmentsBulkItem {
  id?: string;
  metadata: WfmVersionedEntityMetadata;
  reviewerNotes?: string;
  status?: "Approved" | "Denied" | "Pending";
}

export interface UpdateAdherenceAdjustmentsBulkRequest {
  adjustments: UpdateAdherenceAdjustmentsBulkItem[];
}

export interface UpdateAdherenceAdjustmentsReasonCodeRequest {
  metadata: WfmVersionedEntityMetadata;
  name?: string;
  state?: "Active" | "Inactive";
}

export interface UpdateAdherenceAdjustmentsReasonCodesBulkItem {
  id: string;
  metadata: WfmVersionedEntityMetadata;
  name?: string;
  state?: "Active" | "Inactive";
}

export interface UpdateAdherenceAdjustmentsReasonCodesBulkRequest {
  reasonCodes: UpdateAdherenceAdjustmentsReasonCodesBulkItem[];
}

export interface UpdateAdherenceExplanationStatusRequest {
  status?: "Pending" | "Approved" | "Denied";
}

export interface UpdateAgentScheduleBiddingPreference {
  agentScheduleBidPreferences: AgentScheduleBiddingPreferencePriority[];
  submitted: boolean;
}

export interface UpdateAgentWorkPlanBiddingPreference {
  agentWorkPlanBidPreferences: AgentWorkPlanBiddingPreferenceRequest[];
  submitted: boolean;
}

export interface UpdateAlternativeShiftBuSettingsRequest {
  enabledGranularities?: ListWrapperAlternativeShiftBuSettingsGranularity;
  metadata: WfmVersionedEntityMetadata;
  minMinutesBeforeStartTime?: number;
  retainedActivityCategories?: ListWrapperAlternativeShiftBuSettingsActivityCategory;
}

export interface UpdateBuAdherenceAdjustmentsSettingsRequest {
  metadata: WfmVersionedEntityMetadata;
  submissionRangeConstraintDays?: number;
}

export interface UpdateBusinessUnitRequest {
  divisionId?: string;
  name?: string;
  settings?: UpdateBusinessUnitSettingsRequest;
}

export interface UpdateBusinessUnitSettingsRequest {
  coaching?: BuActivitySettingsRequest;
  learning?: BuActivitySettingsRequest;
  metadata: WfmVersionedEntityMetadata;
  notifications?: BuNotificationSettingsRequest;
  scheduling?: BuSchedulingSettingsRequest;
  shortTermForecasting?: BuShortTermForecastingSettings;
  startDayOfWeek?: "Sunday" | "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday";
  timeZone?: string;
}

export interface UpdateCapacityPlanRequest {
  description?: string;
  endBusinessUnitDate?: string;
  forecast?: ValueWrapperBuShortTermForecastReference;
  fullTimeEquivalentWeeklyHours?: number;
  importedForecast?: ValueWrapperCapacityPlanImportedForecastRequest;
  metadata: CapacityPlanMetadata;
  name?: string;
  startBusinessUnitDate?: string;
  useLatestPlanningGroupStaffingGroupAssociation?: boolean;
}

export interface UpdateEvaluateTimeOffJobStatus {
  status: "Canceled";
}

export interface UpdateManagementUnitRequest {
  divisionId?: string;
  name?: string;
  settings?: ManagementUnitSettingsRequest;
}

export interface UpdateManagementUnitsSettingsRequest {
  enabled?: boolean;
}

export interface UpdateMuAgentRequest {
  schedulable?: boolean;
  userId: string;
}

export interface UpdateMuAgentWorkPlanFailureResponse {
  failure: "AgentNotInManagementUnit" | "OverlappingOverride" | "OverrideNotFound" | "TooManyOverrides" | "WorkPlanNotFound";
  notFoundWorkPlanId?: string;
  user: UserReference;
}

export interface UpdateMuAgentWorkPlanRequest {
  userId: string;
  workPlanId?: ValueWrapperString;
  workPlanOverrides?: WorkPlanOverrideListWrapperWorkPlanOverrideRequest;
}

export interface UpdateMuAgentWorkPlansBatchRequest {
  entities?: UpdateMuAgentWorkPlanRequest[];
}

export interface UpdateMuAgentWorkPlansBatchResponse {
  failures: UpdateMuAgentWorkPlanFailureResponse[];
}

export interface UpdateMuAgentsRequest {
  entities?: UpdateMuAgentRequest[];
}

export interface UpdateNotificationResponse {
  id?: string;
  mutableGroupId?: string;
}

export interface UpdateNotificationsRequest {
  entities: WfmUserNotification[];
}

export interface UpdateNotificationsResponse {
  entities?: UpdateNotificationResponse[];
}

export interface UpdatePlanningGroupRequest {
  metadata: WfmVersionedEntityMetadata;
  name?: string;
  routePaths?: SetWrapperRoutePathRequest;
  serviceGoalTemplateId?: string;
}

export interface UpdateScheduleBid {
  agentRankingType?: "HireDate" | "Performance";
  bidWindowEndDate?: string;
  bidWindowStartDate?: string;
  effectiveDate?: string;
  endOverridesAndRotations?: boolean;
  forecast?: BuShortTermForecastWeekReference;
  name?: string;
  rankingTiebreakerType?: "HireDate" | "Performance" | "Custom" | "RandomlyAssign";
  status?: "Draft" | "Locked" | "Optimized" | "Scheduled" | "Open" | "Closed" | "Processed" | "Published";
  weeksToSchedule?: number;
}

export interface UpdateScheduleUploadResponse {
  headers?: Record<string, string>;
  uploadBodySchema?: UpdateScheduleUploadSchema;
  uploadKey?: string;
  url?: string;
}

export interface UpdateScheduleUploadSchema {
  agentSchedules?: BuUpdateAgentScheduleUploadSchema[];
  description?: string;
  headcountForecast?: BuHeadcountForecastBuPlanningGroupHeadcountForecastUploadSchema;
  metadata: WfmVersionedEntityMetadata;
  published?: boolean;
  shortTermForecast?: BuShortTermForecastReference;
}

export interface UpdateServiceGoalTemplate {
  abandonRate?: BuAbandonRate;
  averageSpeedOfAnswer?: BuAverageSpeedOfAnswer;
  impactOverride?: ServiceGoalTemplateImpactOverride;
  metadata: WfmVersionedEntityMetadata;
  name?: string;
  serviceLevel?: BuServiceLevel;
}

export interface UpdateShiftTradeJobRequest {
  acceptableIntervals?: ListWrapperRequiredDateRange;
  expirationDate?: ValueWrapperDate;
  metadata: WfmVersionedEntityMetadata;
  reviewNote?: ValueWrapperString;
  target?: ValueWrapperShiftTradeTargetRequestItem;
  weekDate: string;
}

export interface UpdateShiftTradeStateJobRequest {
  metadata: WfmVersionedEntityMetadata;
  state: "Unmatched" | "Matched" | "Approved" | "Denied" | "Expired" | "Canceled";
  weekDate: string;
}

export interface UpdateStaffingGroupRequest {
  metadata: WfmVersionedEntityMetadata;
  name?: string;
  planningGroupIds?: SetWrapperString;
  userIds?: SetWrapperString;
}

export interface UpdateTimeOffLimitRequest {
  defaultLimitMinutes?: number;
  metadata: WfmVersionedEntityMetadata;
}

export interface UpdateTimeOffPlanBusinessUnitAssociation {
  managementUnitIds?: SetWrapperString;
  staffingGroupIds?: SetWrapperString;
}

export interface UpdateTimeOffPlanManagementUnitAssociation {
  staffingGroupIds?: SetWrapperString;
}

export interface UpdateTimeOffPlanRequest {
  active?: boolean;
  activityCodeIds?: SetWrapperString;
  autoApprovalRule?: "Never" | "Always" | "CheckLimits" | "CheckActivityCodes" | "CheckLimitsAndActivityCodes";
  daysBeforeStartToExpireFromWaitlist?: number;
  hrisTimeOffType?: ValueWrapperHrisTimeOffType;
  metadata: WfmVersionedEntityMetadata;
  name?: string;
  timeOffLimitIds?: SetWrapperString;
}

export interface UpdateUnavailableTime {
  delete?: boolean;
  id?: string;
  notes?: string;
  timeSpan?: WfmTimeSpan;
}

export interface UpdateUnavailableTimesRequest {
  entities: UpdateUnavailableTime[];
}

export interface UpdateWorkPlanBid {
  agentRankingType?: "HireDate" | "Performance";
  bidWindowEndDate?: string;
  bidWindowStartDate?: string;
  effectiveDate?: string;
  endOverridesAndRotations?: boolean;
  forecast?: BuShortTermForecastWeekReference;
  name?: string;
  rankingTiebreakerType?: "HireDate" | "Performance" | "Custom" | "RandomlyAssign";
  status?: "Draft" | "Locked" | "Optimized" | "Scheduled" | "Open" | "Closed" | "Processed" | "Published";
  workPlanFieldsVisibleToAgents?: ListWrapperAgentWorkPlanField;
}

export interface UpdateWorkPlanRotationAgentRequest {
  dateRange?: DateRangeWithOptionalEnd;
  delete?: boolean;
  position?: number;
  userId: string;
}

export interface UpdateWorkPlanRotationRequest {
  agents?: UpdateWorkPlanRotationAgentRequest[];
  dateRange?: DateRangeWithOptionalEnd;
  enabled?: boolean;
  metadata: WfmVersionedEntityMetadata;
  name?: string;
  pattern?: WorkPlanPatternRequest;
}

export interface UploadUrlRequestBody {
  contentLengthBytes: number;
}

export interface UserActivity {
  activeQueueIds: string[];
  dateActiveQueuesChanged?: string;
  id: string;
  outOfOffice?: UserActivityOutOfOffice;
  presence?: UserActivityAdherencePresence;
  routingStatus?: UserActivityRoutingStatus;
}

export interface UserActivityAdherencePresence {
  modifiedDate: string;
  presenceDefinition: UserActivityPresenceDefinition;
  presenceMessage?: string;
}

export interface UserActivityListing {
  entities?: UserActivity[];
}

export interface UserActivityOutOfOffice {
  active?: boolean;
  modifiedDate?: string;
}

export interface UserActivityPresenceDefinition {
  id: string;
  systemPresence: "AVAILABLE" | "AWAY" | "BUSY" | "OFFLINE" | "IDLE" | "ON_QUEUE" | "MEAL" | "TRAINING" | "MEETING" | "BREAK";
}

export interface UserActivityRoutingStatus {
  startTime: string;
  status: "OFF_QUEUE" | "IDLE" | "INTERACTING" | "NOT_RESPONDING" | "COMMUNICATING";
}

export interface UserListScheduleRequestBody {
  endDate: string;
  loadFullWeeks?: boolean;
  startDate: string;
  userIds: string[];
}

export interface UserNextActivityReminder {
  activityCategory?: "OnQueueWork" | "Break" | "Meal" | "Meeting" | "OffQueueWork" | "TimeOff" | "Training" | "Unavailable" | "Unscheduled";
  startDate?: string;
}

export interface UserReference {
  id?: string;
  selfUri?: string;
}

export interface UserSchedule {
  delete?: boolean;
  fullDayTimeOffMarkers?: UserScheduleFullDayTimeOffMarker[];
  metadata: WfmVersionedEntityMetadata;
  shifts?: UserScheduleShift[];
  workPlanId?: string;
}

export interface UserScheduleActivity {
  activityCodeId?: string;
  countsAsPaidTime?: boolean;
  description?: string;
  isDstFallback?: boolean;
  lengthInMinutes?: number;
  startDate?: string;
  timeOffRequestId?: string;
}

export interface UserScheduleAdherence {
  activeQueues?: QueueReference[];
  activeQueuesModifiedTime?: string;
  actualActivityCategory?: "OnQueueWork" | "Break" | "Meal" | "Meeting" | "OffQueueWork" | "TimeOff" | "Training" | "Unavailable" | "Unscheduled";
  adherenceExplanation?: RealTimeAdherenceExplanation;
  adherenceState?: "InAdherence" | "OutOfAdherence" | "Unscheduled" | "Unknown" | "Ignored" | "Explained";
  businessUnit?: BusinessUnitReference;
  id?: string;
  impact?: "Positive" | "Negative" | "Neutral" | "Unknown";
  isOutOfOffice?: boolean;
  managementUnit?: ManagementUnitReference;
  name?: string;
  nextActivityReminders?: UserNextActivityReminder[];
  organizationSecondaryPresenceId?: string;
  presenceUpdateTime?: string;
  removedFromManagementUnit?: boolean;
  routingStatus?: "OFF_QUEUE" | "IDLE" | "INTERACTING" | "NOT_RESPONDING" | "COMMUNICATING";
  scheduledActivityCategory?: "OnQueueWork" | "Break" | "Meal" | "Meeting" | "OffQueueWork" | "TimeOff" | "Training" | "Unavailable" | "Unscheduled";
  scheduledActivityCode?: ActivityCodeSummary;
  selfUri?: string;
  suppressOnTimeReminder?: boolean;
  systemPresence?: "Available" | "Away" | "Busy" | "Offline" | "Idle" | "OnQueue" | "Meal" | "Training" | "Meeting" | "Break";
  team?: TeamReference;
  timeOfAdherenceChange?: string;
  user?: UserReference;
}

export interface UserScheduleAdherenceListing {
  downloadUrl?: string;
  entities?: UserScheduleAdherence[];
}

export interface UserScheduleContainer {
  managementUnitTimeZone?: string;
  publishedSchedules?: WeekScheduleReference[];
  userSchedules?: Record<string, UserSchedule>;
}

export interface UserScheduleFullDayTimeOffMarker {
  activityCodeId?: string;
  delete?: boolean;
  description?: string;
  isPaid?: boolean;
  lengthInMinutes?: number;
  managementUnitDate?: string;
}

export interface UserScheduleShift {
  activities?: UserScheduleActivity[];
  delete?: boolean;
  id?: string;
  lengthInMinutes?: number;
  manuallyEdited?: boolean;
  startDate?: string;
  weekSchedule?: WeekScheduleReference;
}

export interface UserSearchRule {
  parts: UserSearchRulePart[];
}

export interface UserSearchRulePart {
  ids: string[];
  operation: "Include" | "Exclude";
  selector: "AcdSkill" | "User" | "Group" | "Queue" | "Division" | "ManagementUnit";
}

export interface UserStaffingGroupListing {
  downloadUrl?: string;
  entities?: UserStaffingGroupResponse[];
}

export interface UserStaffingGroupResponse {
  endDate?: string;
  staffingGroup?: StaffingGroupReference;
  startDate?: string;
  user?: UserReference;
}

export interface UserTimeOffIntegrationStatusResponse {
  integrationStatus: "Processing" | "Error" | "AutomaticallyComplete" | "ManuallyComplete";
  timeOffRequest: TimeOffRequestReference;
  user: UserReference;
}

export interface UserTimeOffIntegrationStatusResponseListing {
  entities?: UserTimeOffIntegrationStatusResponse[];
}

export interface UserTimeOffRequestReference {
  id?: string;
  selfUri?: string;
  user: UserReference;
}

export interface UsersActivityRequest {
  userIds: string[];
}

export interface ValidateAgentUnavailableTimesRequest {
  unavailableTimes: UpdateUnavailableTime[];
  validationWeekDate: string;
}

export interface ValidateAgentUnavailableTimesResponse {
  id?: string;
  result?: UnavailableTimesValidationResult;
  status: "Processing" | "Complete" | "Canceled" | "Error";
}

export interface ValidateWorkPlanMessages {
  constraintConflictMessage?: ConstraintConflictMessage;
  violationMessages?: WorkPlanConfigurationViolationMessage[];
}

export interface ValidateWorkPlanResponse {
  messages?: ValidateWorkPlanMessages;
  valid?: boolean;
  workPlan?: WorkPlanReference;
}

export interface ValidationServiceAsyncResponse {
  id?: string;
  selfUri?: string;
}

export interface ValidationServiceRequest {
  dateImportEnded: string;
  uploadKey: string;
}

export interface ValueWrapperActivityCodeStyle {
  value?: ActivityCodeStyle;
}

export interface ValueWrapperActivityPlanServiceGoalImpactOverrides {
  value?: ActivityPlanServiceGoalImpactOverrides;
}

export interface ValueWrapperBuShortTermForecastReference {
  value?: BuShortTermForecastReference;
}

export interface ValueWrapperCapacityPlanImportedForecastRequest {
  value?: CapacityPlanImportedForecastRequest;
}

export interface ValueWrapperDate {
  value?: string;
}

export interface ValueWrapperGroupSettings {
  value?: GroupSettings;
}

export interface ValueWrapperHrisTimeOffType {
  value?: HrisTimeOffType;
}

export interface ValueWrapperInstant {
  value?: string;
}

export interface ValueWrapperInteger {
  value?: number;
}

export interface ValueWrapperLocalDate {
  value?: string;
}

export interface ValueWrapperMonthlyPlanningPeriodSettings {
  value?: MonthlyPlanningPeriodSettings;
}

export interface ValueWrapperPlanningPeriodSettings {
  value?: PlanningPeriodSettings;
}

export interface ValueWrapperShiftTradeTargetRequestItem {
  value?: ShiftTradeTargetRequestItem;
}

export interface ValueWrapperString {
  value?: string;
}

export interface ValueWrapperUserSearchRule {
  value?: UserSearchRule;
}

export interface WaitlistPosition {
  date?: string;
  timeOffLimit?: TimeOffLimitReference;
  timeOffRequest?: TimeOffRequestReference;
  waitlistPosition?: number;
}

export interface WaitlistPositionListing {
  entities?: WaitlistPosition[];
}

export interface WeekSchedule {
  agentSchedulesVersion?: number;
  description?: string;
  generationResults?: WeekScheduleGenerationResult;
  headcountForecast?: HeadcountForecast;
  id: string;
  metadata?: WfmVersionedEntityMetadata;
  published?: boolean;
  selfUri?: string;
  shortTermForecast?: ShortTermForecastReference;
  userSchedules?: Record<string, UserSchedule>;
  weekDate?: string;
}

export interface WeekScheduleGenerationResult {
  agentWarningCount?: number;
  agentWarnings?: ScheduleGenerationWarning[];
  failed?: boolean;
  runId?: string;
}

export interface WeekScheduleListItemResponse {
  description?: string;
  generationResults?: WeekScheduleGenerationResult;
  id: string;
  metadata?: WfmVersionedEntityMetadata;
  published?: boolean;
  selfUri?: string;
  shortTermForecast?: ShortTermForecastReference;
  weekDate?: string;
}

export interface WeekScheduleListResponse {
  entities?: WeekScheduleListItemResponse[];
}

export interface WeekScheduleReference {
  id: string;
  selfUri?: string;
  weekDate?: string;
}

export interface WeekScheduleResponse {
  downloadUrl?: string;
  result?: WeekSchedule;
}

export interface WeekShiftTradeListResponse {
  downloadUrl?: string;
  entities?: WeekShiftTradeResponse[];
}

export interface WeekShiftTradeMatchesSummaryResponse {
  count?: number;
  crossWeekReceivingCount?: number;
  weekDate?: string;
}

export interface WeekShiftTradeResponse {
  matchReview?: ShiftTradeMatchReviewResponse;
  trade?: ShiftTradeResponse;
}

export interface WfmAgent {
  acceptDirectShiftTrades?: boolean;
  id: string;
  languages?: LanguageReference[];
  metadata?: WfmVersionedEntityMetadata;
  queues?: QueueReference[];
  schedulable?: boolean;
  selfUri?: string;
  skills?: RoutingSkillReference[];
  user?: UserReference;
  workPlan?: WorkPlanReference;
  workPlanOverrides?: WorkPlanOverride[];
  workPlanRotation?: WorkPlanRotationReference;
}

export interface WfmAgentHistoricalAdherenceJobReference {
  id?: string;
  selfUri?: string;
  status?: "Processing" | "Complete" | "Error";
}

export interface WfmAgentHistoricalAdherenceResponse {
  downloadUrls?: string[];
  job: WfmAgentHistoricalAdherenceJobReference;
  result?: WfmAgentHistoricalAdherenceResult;
}

export interface WfmAgentHistoricalAdherenceResult {
  actuals?: HistoricalAdherenceActuals[];
  adherencePercentage?: number;
  calculationsCompletedDate: string;
  conformancePercentage?: number;
  dayMetrics: AgentAdherenceDayMetrics[];
  endDate: string;
  exceptionInfo?: HistoricalAdherenceExceptionInfo[];
  impact: "Positive" | "Negative" | "Neutral" | "Unknown";
  scheduledActivities?: AgentAdherenceScheduledActivity[];
  secondaryPresenceLookupItems: SecondaryPresenceLookupItem[];
  startDate: string;
  targetAdherencePercentage: number;
  user?: UserReference;
}

export interface WfmEntityMetadata {
  createdBy?: UserReference;
  dateCreated?: string;
  dateModified?: string;
  modifiedBy?: UserReference;
}

export interface WfmForecastModificationIntervalOffsetValue {
  intervalIndex: number;
  value: number;
}

export interface WfmHistoricalAdherenceBulkItem {
  endDate: string;
  includeActuals?: boolean;
  includeExceptions?: boolean;
  managementUnitId: string;
  startDate: string;
  userIds?: string[];
}

export interface WfmHistoricalAdherenceBulkJobReference {
  id?: string;
  selfUri?: string;
  status?: "Processing" | "Complete" | "Error";
}

export interface WfmHistoricalAdherenceBulkQuery {
  items: WfmHistoricalAdherenceBulkItem[];
  timeZone: string;
}

export interface WfmHistoricalAdherenceBulkResponse {
  downloadResult?: WfmHistoricalAdherenceBulkResult;
  downloadUrls?: string[];
  job?: WfmHistoricalAdherenceBulkJobReference;
}

export interface WfmHistoricalAdherenceBulkResult {
  endDate?: string;
  lookupIdToSecondaryPresenceId?: Record<string, string>;
  managementUnitId?: string;
  startDate?: string;
  userResults?: WfmHistoricalAdherenceBulkUserResult[];
}

export interface WfmHistoricalAdherenceBulkUserDayMetrics {
  actualLengthSeconds?: number;
  adherencePercentage?: number;
  adherenceScheduleSeconds?: number;
  conformanceActualSeconds?: number;
  conformancePercentage?: number;
  conformanceScheduleSeconds?: number;
  dayStartOffsetSeconds?: number;
  exceptionCount?: number;
  exceptionDurationSeconds?: number;
  impactSeconds?: number;
  scheduleLengthSeconds?: number;
}

export interface WfmHistoricalAdherenceBulkUserResult {
  actuals?: HistoricalAdherenceActuals[];
  adherencePercentage?: number;
  conformancePercentage?: number;
  dayMetrics?: WfmHistoricalAdherenceBulkUserDayMetrics[];
  exceptionInfo?: HistoricalAdherenceExceptionInfo[];
  impact?: "Positive" | "Negative" | "Neutral" | "Unknown";
  userId?: string;
}

export interface WfmHistoricalAdherenceQuery {
  endDate?: string;
  includeExceptions?: boolean;
  startDate: string;
  teamIds?: string[];
  timeZone?: string;
  userIds?: string[];
}

export interface WfmHistoricalAdherenceQueryForAgent {
  endDate?: string;
  startDate: string;
  timeZone?: string;
}

export interface WfmHistoricalAdherenceQueryForTeams {
  endDate?: string;
  includeExceptions?: boolean;
  startDate: string;
  timeZone: string;
  userIds?: string[];
}

export interface WfmHistoricalAdherenceResponse {
  downloadResult?: WfmHistoricalAdherenceResultWrapper;
  downloadUrl?: string;
  downloadUrls?: string[];
  id?: string;
  queryState?: "Processing" | "Complete" | "Error";
}

export interface WfmHistoricalAdherenceResultWrapper {
  data?: HistoricalAdherenceQueryResult[];
  entityId?: string;
  lookupIdToSecondaryPresenceId?: Record<string, string>;
}

export interface WfmHistoricalShrinkageRequest {
  endDate?: string;
  granularity?: "Daily" | "Weekly";
  startDate: string;
  timeZone?: string;
}

export interface WfmHistoricalShrinkageResponse {
  downloadResult?: HistoricalShrinkageResultListing;
  downloadUrls?: string[];
  operationId?: string;
  state?: "Processing" | "Complete" | "Error";
}

export interface WfmHistoricalShrinkageTeamsRequest {
  endDate?: string;
  granularity?: "Daily" | "Weekly";
  startDate: string;
  timeZone: string;
}

export interface WfmIntegrationListing {
  entities?: WfmIntegrationResponse[];
}

export interface WfmIntegrationReference {
  id?: string;
  selfUri?: string;
}

export interface WfmIntegrationResponse {
  active: boolean;
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface WfmIntradayPlanningGroupListing {
  entities?: ForecastPlanningGroupResponse[];
  noDataReason?: "NoPublishedSchedule" | "NoSourceForecast";
}

export interface WfmProcessUploadRequest {
  uploadKey: string;
}

export interface WfmServiceGoalImpact {
  decreaseByPercent: number;
  increaseByPercent: number;
}

export interface WfmServiceGoalImpactSettings {
  abandonRate: WfmServiceGoalImpact;
  averageSpeedOfAnswer: WfmServiceGoalImpact;
  serviceLevel: WfmServiceGoalImpact;
}

export interface WfmTimeSpan {
  lengthMinutes: number;
  startDate: string;
}

export interface WfmUserEntityListing {
  entities?: UserReference[];
}

export interface WfmUserNotification {
  adherenceExplanation?: AdherenceExplanationNotification;
  agentNotification?: boolean;
  alternativeShift?: AlternativeShiftNotification;
  id: string;
  markedAsRead: boolean;
  mutableGroupId: string;
  otherNotificationIdsInGroup?: string[];
  shiftTrade?: ShiftTradeNotification;
  timeOffRequest?: TimeOffRequestNotification;
  timestamp?: string;
  type?: "AdherenceExplanation" | "ShiftTrade" | "TimeOffRequest" | "AlternativeShift";
}

export interface WfmVersionedEntityMetadata {
  createdBy?: UserReference;
  dateCreated?: string;
  dateModified?: string;
  modifiedBy?: UserReference;
  version: number;
}

export interface WorkPlan {
  agentCount?: number;
  agents?: DeletableUserReference[];
  constrainMaximumConsecutiveWorkingDays?: boolean;
  constrainMaximumConsecutiveWorkingWeekends?: boolean;
  constrainMaximumWorkingWeekendsPerPlanningPeriod?: boolean;
  constrainMinimumTimeBetweenShifts?: boolean;
  constrainPaidTimeGranularity?: boolean;
  constrainWeeklyPaidTime?: boolean;
  enabled?: boolean;
  flexibleWeeklyPaidTime?: boolean;
  id: string;
  maximumConsecutiveWorkingDays?: number;
  maximumConsecutiveWorkingWeekends?: number;
  maximumDays?: number;
  maximumDaysOffPerPlanningPeriod?: number;
  maximumPaidMinutesPerPlanningPeriod?: number;
  maximumWorkingWeekendsPerPlanningPeriod?: number;
  metadata: WfmVersionedEntityMetadata;
  minimumConsecutiveNonWorkingMinutesPerWeek?: number;
  minimumDaysOffPerPlanningPeriod?: number;
  minimumPaidMinutesPerPlanningPeriod?: number;
  minimumShiftStartDistanceMinutes?: number;
  minimumTimeBetweenShiftsMinutes?: number;
  minimumWorkingDaysPerWeek?: number;
  name?: string;
  optionalDays?: SetWrapperDayOfWeek;
  paidTimeGranularityMinutes?: number;
  selfUri?: string;
  shiftStartVariancePeriod?: "Weekly" | "PlanningPeriod";
  shiftStartVarianceType?: "ShiftStart" | "ShiftStartAndPaidDuration";
  shiftStartVariances?: ListWrapperShiftStartVariance;
  shifts?: WorkPlanShift[];
  valid?: boolean;
  weeklyExactPaidMinutes?: number;
  weeklyMaximumPaidMinutes?: number;
  weeklyMinimumPaidMinutes?: number;
}

export interface WorkPlanActivity {
  activityCodeId?: string;
  countsAsContiguousWorkTime?: boolean;
  countsAsPaidTime?: boolean;
  delete?: boolean;
  description?: string;
  earliestStartTimeMinutes?: number;
  exactStartTimeMinutes?: number;
  flexibleStartTime?: boolean;
  id?: string;
  latestStartTimeMinutes?: number;
  lengthMinutes?: number;
  maximumLengthFromShiftEndMinutes?: number;
  minimumLengthFromShiftEndMinutes?: number;
  minimumLengthFromShiftStartMinutes?: number;
  startTimeIncrementMinutes?: number;
  startTimeIsRelativeToShiftStart?: boolean;
  validationId?: string;
}

export interface WorkPlanBid {
  agentRankingType: "HireDate" | "Performance";
  bidType: "WorkPlanBid" | "ScheduleBid";
  bidWindowEndDate: string;
  bidWindowStartDate: string;
  effectiveDate: string;
  endOverridesAndRotations: boolean;
  forecast?: BuShortTermForecastWeekReference;
  id: string;
  metadata?: WorkPlanBidMetadata;
  name: string;
  publishedDate?: string;
  rankingTiebreakerType: "HireDate" | "Performance" | "Custom" | "RandomlyAssign";
  selfUri?: string;
  status: "Draft" | "Locked" | "Optimized" | "Scheduled" | "Open" | "Closed" | "Processed" | "Published";
  workPlanFieldsVisibleToAgents: string[];
}

export interface WorkPlanBidGroup {
  agents: UserReference[];
  managementUnit: ManagementUnitReference;
  name: string;
  planningGroups: PlanningGroupReference[];
  workPlans: BidGroupWorkPlanResponse[];
}

export interface WorkPlanBidGroupCreate {
  agentIds: string[];
  managementUnitId: string;
  name: string;
  planningGroupIds: string[];
  workPlans: BidGroupWorkPlanRequest[];
}

export interface WorkPlanBidGroupResponse {
  id: string;
  metadata?: WorkPlanBidMetadata;
  selfUri?: string;
  workPlanBidGroup?: WorkPlanBidGroup;
}

export interface WorkPlanBidGroupSummary {
  agentCount: number;
  id: string;
  managementUnit: ManagementUnitReference;
  name: string;
  planningGroupCount: number;
  selfUri?: string;
  workPlanCount: number;
}

export interface WorkPlanBidGroupSummaryList {
  workPlanBidGroupSummaryList: WorkPlanBidGroupSummary[];
}

export interface WorkPlanBidGroupUpdate {
  agentIds?: ListWrapperString;
  managementUnitId?: string;
  name?: string;
  planningGroupIds?: ListWrapperString;
  workPlans?: ListWrapperBidGroupWorkPlanRequest;
}

export interface WorkPlanBidListResponse {
  entities?: WorkPlanBid[];
}

export interface WorkPlanBidMetadata {
  createdBy: UserReference;
  createdDate: string;
  modifiedBy?: UserReference;
  modifiedDate?: string;
}

export interface WorkPlanBidRanks {
  biddingTieBreaker?: string;
  id?: string;
  selfUri?: string;
  workPlanBiddingPerformance?: number;
}

export interface WorkPlanConfigurationViolationMessage {
  arguments?: WorkPlanValidationMessageArgument[];
  severity?: "Information" | "Warning" | "Error";
  type?: string;
}

export interface WorkPlanConstraintConflictMessage {
  arguments?: WorkPlanValidationMessageArgument[];
  type?: "UnknownFix" | "WithPotentialFixes";
}

export interface WorkPlanConstraintMessage {
  arguments?: WorkPlanValidationMessageArgument[];
  type?: string;
}

export interface WorkPlanConstraintViolationMessage {
  arguments: UnavailableTimesViolationMessageArgument[];
  type: "MinimumWeeklyWorkDays" | "MinimumWeeklyPaidTime" | "RequiredShift" | "MaximumDaysOffPerPlanningPeriod" | "MinimumPaidTimePerPlanningPeriod" | "MinimumShiftCountPerPlanningPeriod";
}

export interface WorkPlanConstraintsViolationMessage {
  fixableConstraintsMessages: WorkPlanConstraintViolationMessage[];
  type: "ConstraintConflictWithPotentialFixes" | "ConstraintConflictUnknownFix";
}

export interface WorkPlanListItemResponse {
  agentCount?: number;
  agents?: DeletableUserReference[];
  constrainMaximumConsecutiveWorkingDays?: boolean;
  constrainMaximumConsecutiveWorkingWeekends?: boolean;
  constrainMaximumWorkingWeekendsPerPlanningPeriod?: boolean;
  constrainMinimumTimeBetweenShifts?: boolean;
  constrainPaidTimeGranularity?: boolean;
  constrainWeeklyPaidTime?: boolean;
  enabled?: boolean;
  flexibleWeeklyPaidTime?: boolean;
  id: string;
  maximumConsecutiveWorkingDays?: number;
  maximumConsecutiveWorkingWeekends?: number;
  maximumDays?: number;
  maximumDaysOffPerPlanningPeriod?: number;
  maximumPaidMinutesPerPlanningPeriod?: number;
  maximumWorkingWeekendsPerPlanningPeriod?: number;
  metadata: WfmVersionedEntityMetadata;
  minimumConsecutiveNonWorkingMinutesPerWeek?: number;
  minimumDaysOffPerPlanningPeriod?: number;
  minimumPaidMinutesPerPlanningPeriod?: number;
  minimumShiftStartDistanceMinutes?: number;
  minimumTimeBetweenShiftsMinutes?: number;
  minimumWorkingDaysPerWeek?: number;
  name?: string;
  optionalDays?: SetWrapperDayOfWeek;
  paidTimeGranularityMinutes?: number;
  selfUri?: string;
  shiftStartVariancePeriod?: "Weekly" | "PlanningPeriod";
  shiftStartVarianceType?: "ShiftStart" | "ShiftStartAndPaidDuration";
  shiftStartVariances?: ListWrapperShiftStartVariance;
  shifts?: WorkPlanShift[];
  valid?: boolean;
  weeklyExactPaidMinutes?: number;
  weeklyMaximumPaidMinutes?: number;
  weeklyMinimumPaidMinutes?: number;
}

export interface WorkPlanListResponse {
  downloadUrl?: string;
  entities?: WorkPlanListItemResponse[];
}

export interface WorkPlanOverride {
  startDate: string;
  weekCount: number;
  workPlan: WorkPlanReference;
}

export interface WorkPlanOverrideListWrapperWorkPlanOverrideRequest {
  deleteAll?: boolean;
  values?: WorkPlanOverrideRequest[];
}

export interface WorkPlanOverrideRequest {
  action?: "Add" | "Update" | "Delete";
  startDate: string;
  weekCount?: number;
  workPlanId?: string;
}

export interface WorkPlanPatternRequest {
  workPlanIds: string[];
}

export interface WorkPlanPatternResponse {
  workPlans?: WorkPlanReference[];
}

export interface WorkPlanReference {
  id?: string;
  managementUnit?: ManagementUnitReference;
  selfUri?: string;
}

export interface WorkPlanRotationAgentResponse {
  dateRange?: DateRangeWithOptionalEnd;
  position?: number;
  user?: UserReference;
}

export interface WorkPlanRotationListResponse {
  entities?: WorkPlanRotationResponse[];
}

export interface WorkPlanRotationReference {
  id: string;
  selfUri?: string;
}

export interface WorkPlanRotationResponse {
  agentCount?: number;
  agents?: WorkPlanRotationAgentResponse[];
  dateRange?: DateRangeWithOptionalEnd;
  enabled?: boolean;
  id: string;
  metadata?: WfmVersionedEntityMetadata;
  name?: string;
  pattern?: WorkPlanPatternResponse;
  selfUri?: string;
}

export interface WorkPlanShift {
  activities?: WorkPlanActivity[];
  constrainContiguousWorkTime?: boolean;
  constrainDayOff?: boolean;
  constrainEarliestStopTime?: boolean;
  constrainLatestStopTime?: boolean;
  constrainStopTime?: boolean;
  dayOffRule?: "NextDayOff" | "PreviousDayOff";
  days?: SetWrapperDayOfWeek;
  delete?: boolean;
  earliestStartTimeMinutesFromMidnight?: number;
  earliestStopTimeMinutesFromMidnight?: number;
  exactPaidTimeMinutes?: number;
  exactStartTimeMinutesFromMidnight?: number;
  flexiblePaidTime?: boolean;
  flexibleStartTime?: boolean;
  id?: string;
  latestStartTimeMinutesFromMidnight?: number;
  latestStopTimeMinutesFromMidnight?: number;
  maximumContiguousWorkTimeMinutes?: number;
  maximumPaidTimeMinutes?: number;
  minimumContiguousWorkTimeMinutes?: number;
  minimumPaidTimeMinutes?: number;
  name: string;
  planningPeriodConstraints?: PlanningPeriodShiftConstraints;
  startIncrementMinutes?: number;
  validationId?: string;
}

export interface WorkPlanValidationMessageArgument {
  type?: string;
  value?: string;
}

export interface WorkPlanValidationRequest {
  agentCount?: number;
  agents?: DeletableUserReference[];
  constrainMaximumConsecutiveWorkingDays?: boolean;
  constrainMaximumConsecutiveWorkingWeekends?: boolean;
  constrainMaximumWorkingWeekendsPerPlanningPeriod?: boolean;
  constrainMinimumTimeBetweenShifts?: boolean;
  constrainPaidTimeGranularity?: boolean;
  constrainWeeklyPaidTime?: boolean;
  enabled?: boolean;
  flexibleWeeklyPaidTime?: boolean;
  id: string;
  maximumConsecutiveWorkingDays?: number;
  maximumConsecutiveWorkingWeekends?: number;
  maximumDays?: number;
  maximumDaysOffPerPlanningPeriod?: number;
  maximumPaidMinutesPerPlanningPeriod?: number;
  maximumWorkingWeekendsPerPlanningPeriod?: number;
  minimumConsecutiveNonWorkingMinutesPerWeek?: number;
  minimumDaysOffPerPlanningPeriod?: number;
  minimumPaidMinutesPerPlanningPeriod?: number;
  minimumShiftStartDistanceMinutes?: number;
  minimumTimeBetweenShiftsMinutes?: number;
  minimumWorkingDaysPerWeek?: number;
  name?: string;
  optionalDays?: SetWrapperDayOfWeek;
  paidTimeGranularityMinutes?: number;
  selfUri?: string;
  shiftStartVariancePeriod?: "Weekly" | "PlanningPeriod";
  shiftStartVarianceType?: "ShiftStart" | "ShiftStartAndPaidDuration";
  shiftStartVariances?: ListWrapperShiftStartVariance;
  shifts?: WorkPlanShift[];
  valid?: boolean;
  weeklyExactPaidMinutes?: number;
  weeklyMaximumPaidMinutes?: number;
  weeklyMinimumPaidMinutes?: number;
}

export interface deleteWorkforcemanagementAdherenceAdjustmentOptions {
  signal?: AbortSignal;
}
export declare function deleteWorkforcemanagementAdherenceAdjustment(
  client: GenesysPKCEClient,
  adjustmentId: string,
  options?: deleteWorkforcemanagementAdherenceAdjustmentOptions
): Promise<void>;

export interface deleteWorkforcemanagementAgentAdherenceAdjustmentOptions {
  signal?: AbortSignal;
}
export declare function deleteWorkforcemanagementAgentAdherenceAdjustment(
  client: GenesysPKCEClient,
  agentId: string,
  adjustmentId: string,
  options?: deleteWorkforcemanagementAgentAdherenceAdjustmentOptions
): Promise<void>;

export interface deleteWorkforcemanagementBusinessunitOptions {
  signal?: AbortSignal;
}
export declare function deleteWorkforcemanagementBusinessunit(
  client: GenesysPKCEClient,
  businessUnitId: string,
  options?: deleteWorkforcemanagementBusinessunitOptions
): Promise<void>;

export interface deleteWorkforcemanagementBusinessunitActivitycodeOptions {
  signal?: AbortSignal;
}
export declare function deleteWorkforcemanagementBusinessunitActivitycode(
  client: GenesysPKCEClient,
  businessUnitId: string,
  activityCodeId: string,
  options?: deleteWorkforcemanagementBusinessunitActivitycodeOptions
): Promise<void>;

export interface deleteWorkforcemanagementBusinessunitAdherenceAdjustmentsBulkOptions {
  signal?: AbortSignal;
}
export declare function deleteWorkforcemanagementBusinessunitAdherenceAdjustmentsBulk(
  client: GenesysPKCEClient,
  businessUnitId: string,
  adjustmentIds: string[],
  options?: deleteWorkforcemanagementBusinessunitAdherenceAdjustmentsBulkOptions
): Promise<void>;

export interface deleteWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodeOptions {
  signal?: AbortSignal;
}
export declare function deleteWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncode(
  client: GenesysPKCEClient,
  businessUnitId: string,
  reasonCodeId: string,
  options?: deleteWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodeOptions
): Promise<void>;

export interface deleteWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodesBulkOptions {
  signal?: AbortSignal;
}
export declare function deleteWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodesBulk(
  client: GenesysPKCEClient,
  businessUnitId: string,
  ids: string[],
  options?: deleteWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodesBulkOptions
): Promise<void>;

export interface deleteWorkforcemanagementBusinessunitCapacityplanStaffinggroupallocationshistoryOptions {
  beforeDateId?: string;
  signal?: AbortSignal;
}
export declare function deleteWorkforcemanagementBusinessunitCapacityplanStaffinggroupallocationshistory(
  client: GenesysPKCEClient,
  businessUnitId: string,
  capacityPlanId: string,
  options?: deleteWorkforcemanagementBusinessunitCapacityplanStaffinggroupallocationshistoryOptions
): Promise<void>;

export interface deleteWorkforcemanagementBusinessunitPlanninggroupOptions {
  signal?: AbortSignal;
}
export declare function deleteWorkforcemanagementBusinessunitPlanninggroup(
  client: GenesysPKCEClient,
  businessUnitId: string,
  planningGroupId: string,
  options?: deleteWorkforcemanagementBusinessunitPlanninggroupOptions
): Promise<void>;

export interface deleteWorkforcemanagementBusinessunitSchedulebidOptions {
  signal?: AbortSignal;
}
export declare function deleteWorkforcemanagementBusinessunitSchedulebid(
  client: GenesysPKCEClient,
  businessUnitId: string,
  bidId: string,
  options?: deleteWorkforcemanagementBusinessunitSchedulebidOptions
): Promise<void>;

export interface deleteWorkforcemanagementBusinessunitSchedulebidGroupOptions {
  signal?: AbortSignal;
}
export declare function deleteWorkforcemanagementBusinessunitSchedulebidGroup(
  client: GenesysPKCEClient,
  businessUnitId: string,
  bidId: string,
  bidGroupId: string,
  options?: deleteWorkforcemanagementBusinessunitSchedulebidGroupOptions
): Promise<void>;

export interface deleteWorkforcemanagementBusinessunitSchedulingRunOptions {
  signal?: AbortSignal;
}
export declare function deleteWorkforcemanagementBusinessunitSchedulingRun(
  client: GenesysPKCEClient,
  businessUnitId: string,
  runId: string,
  options?: deleteWorkforcemanagementBusinessunitSchedulingRunOptions
): Promise<void>;

export interface deleteWorkforcemanagementBusinessunitServicegoaltemplateOptions {
  signal?: AbortSignal;
}
export declare function deleteWorkforcemanagementBusinessunitServicegoaltemplate(
  client: GenesysPKCEClient,
  businessUnitId: string,
  serviceGoalTemplateId: string,
  options?: deleteWorkforcemanagementBusinessunitServicegoaltemplateOptions
): Promise<void>;

export interface deleteWorkforcemanagementBusinessunitStaffinggroupOptions {
  signal?: AbortSignal;
}
export declare function deleteWorkforcemanagementBusinessunitStaffinggroup(
  client: GenesysPKCEClient,
  businessUnitId: string,
  staffingGroupId: string,
  options?: deleteWorkforcemanagementBusinessunitStaffinggroupOptions
): Promise<void>;

export interface deleteWorkforcemanagementBusinessunitTimeofflimitOptions {
  signal?: AbortSignal;
}
export declare function deleteWorkforcemanagementBusinessunitTimeofflimit(
  client: GenesysPKCEClient,
  businessUnitId: string,
  timeOffLimitId: string,
  options?: deleteWorkforcemanagementBusinessunitTimeofflimitOptions
): Promise<void>;

export interface deleteWorkforcemanagementBusinessunitTimeoffplanOptions {
  signal?: AbortSignal;
}
export declare function deleteWorkforcemanagementBusinessunitTimeoffplan(
  client: GenesysPKCEClient,
  businessUnitId: string,
  timeOffPlanId: string,
  options?: deleteWorkforcemanagementBusinessunitTimeoffplanOptions
): Promise<void>;

export interface deleteWorkforcemanagementBusinessunitWeekScheduleOptions {
  signal?: AbortSignal;
}
export declare function deleteWorkforcemanagementBusinessunitWeekSchedule(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekId: string,
  scheduleId: string,
  options?: deleteWorkforcemanagementBusinessunitWeekScheduleOptions
): Promise<BuAsyncScheduleResponse>;

export interface deleteWorkforcemanagementBusinessunitWeekShorttermforecastOptions {
  signal?: AbortSignal;
}
export declare function deleteWorkforcemanagementBusinessunitWeekShorttermforecast(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekDateId: string,
  forecastId: string,
  options?: deleteWorkforcemanagementBusinessunitWeekShorttermforecastOptions
): Promise<void>;

export interface deleteWorkforcemanagementBusinessunitWorkplanbidOptions {
  signal?: AbortSignal;
}
export declare function deleteWorkforcemanagementBusinessunitWorkplanbid(
  client: GenesysPKCEClient,
  businessUnitId: string,
  bidId: string,
  options?: deleteWorkforcemanagementBusinessunitWorkplanbidOptions
): Promise<void>;

export interface deleteWorkforcemanagementBusinessunitWorkplanbidGroupOptions {
  signal?: AbortSignal;
}
export declare function deleteWorkforcemanagementBusinessunitWorkplanbidGroup(
  client: GenesysPKCEClient,
  businessUnitId: string,
  bidId: string,
  bidGroupId: string,
  options?: deleteWorkforcemanagementBusinessunitWorkplanbidGroupOptions
): Promise<void>;

export interface deleteWorkforcemanagementCalendarUrlIcsOptions {
  signal?: AbortSignal;
}
export declare function deleteWorkforcemanagementCalendarUrlIcs(
  client: GenesysPKCEClient,
  options?: deleteWorkforcemanagementCalendarUrlIcsOptions
): Promise<void>;

export interface deleteWorkforcemanagementManagementunitOptions {
  signal?: AbortSignal;
}
export declare function deleteWorkforcemanagementManagementunit(
  client: GenesysPKCEClient,
  managementUnitId: string,
  options?: deleteWorkforcemanagementManagementunitOptions
): Promise<void>;

export interface deleteWorkforcemanagementManagementunitTimeofflimitOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function deleteWorkforcemanagementManagementunitTimeofflimit(
  client: GenesysPKCEClient,
  managementUnitId: string,
  timeOffLimitId: string,
  options?: deleteWorkforcemanagementManagementunitTimeofflimitOptions
): Promise<void>;

export interface deleteWorkforcemanagementManagementunitTimeoffplanOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function deleteWorkforcemanagementManagementunitTimeoffplan(
  client: GenesysPKCEClient,
  managementUnitId: string,
  timeOffPlanId: string,
  options?: deleteWorkforcemanagementManagementunitTimeoffplanOptions
): Promise<void>;

export interface deleteWorkforcemanagementManagementunitWorkplanOptions {
  signal?: AbortSignal;
}
export declare function deleteWorkforcemanagementManagementunitWorkplan(
  client: GenesysPKCEClient,
  managementUnitId: string,
  workPlanId: string,
  options?: deleteWorkforcemanagementManagementunitWorkplanOptions
): Promise<void>;

export interface deleteWorkforcemanagementManagementunitWorkplanrotationOptions {
  signal?: AbortSignal;
}
export declare function deleteWorkforcemanagementManagementunitWorkplanrotation(
  client: GenesysPKCEClient,
  managementUnitId: string,
  workPlanRotationId: string,
  options?: deleteWorkforcemanagementManagementunitWorkplanrotationOptions
): Promise<void>;

export interface getWorkforcemanagementAdherenceOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementAdherence(
  client: GenesysPKCEClient,
  userId: string[],
  options?: getWorkforcemanagementAdherenceOptions
): Promise<UserScheduleAdherence[]>;

export interface getWorkforcemanagementAdherenceAdjustmentOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementAdherenceAdjustment(
  client: GenesysPKCEClient,
  adjustmentId: string,
  options?: getWorkforcemanagementAdherenceAdjustmentOptions
): Promise<CurrentAgentAdherenceAdjustment>;

export interface getWorkforcemanagementAdherenceExplanationOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementAdherenceExplanation(
  client: GenesysPKCEClient,
  explanationId: string,
  options?: getWorkforcemanagementAdherenceExplanationOptions
): Promise<AdherenceExplanationResponse>;

export interface getWorkforcemanagementAdherenceExplanationsJobOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementAdherenceExplanationsJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getWorkforcemanagementAdherenceExplanationsJobOptions
): Promise<AdherenceExplanationJob>;

export interface getWorkforcemanagementAdherenceHistoricalBulkJobOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementAdherenceHistoricalBulkJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getWorkforcemanagementAdherenceHistoricalBulkJobOptions
): Promise<WfmHistoricalAdherenceBulkResponse>;

export interface getWorkforcemanagementAdherenceHistoricalJobOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementAdherenceHistoricalJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getWorkforcemanagementAdherenceHistoricalJobOptions
): Promise<WfmHistoricalAdherenceResponse>;

export interface getWorkforcemanagementAgentAdherenceAdjustmentOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementAgentAdherenceAdjustment(
  client: GenesysPKCEClient,
  agentId: string,
  adjustmentId: string,
  options?: getWorkforcemanagementAgentAdherenceAdjustmentOptions
): Promise<AdherenceAdjustment>;

export interface getWorkforcemanagementAgentAdherenceExplanationOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementAgentAdherenceExplanation(
  client: GenesysPKCEClient,
  agentId: string,
  explanationId: string,
  options?: getWorkforcemanagementAgentAdherenceExplanationOptions
): Promise<AdherenceExplanationResponse>;

export interface getWorkforcemanagementAgentManagementunitOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementAgentManagementunit(
  client: GenesysPKCEClient,
  agentId: string,
  options?: getWorkforcemanagementAgentManagementunitOptions
): Promise<AgentManagementUnitReference>;

export interface getWorkforcemanagementAgentsMeAdherenceHistoricalJobOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementAgentsMeAdherenceHistoricalJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getWorkforcemanagementAgentsMeAdherenceHistoricalJobOptions
): Promise<WfmAgentHistoricalAdherenceResponse>;

export interface getWorkforcemanagementAgentsMeManagementunitOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementAgentsMeManagementunit(
  client: GenesysPKCEClient,
  options?: getWorkforcemanagementAgentsMeManagementunitOptions
): Promise<AgentManagementUnitReference>;

export interface getWorkforcemanagementAlternativeshiftsOffersJobOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementAlternativeshiftsOffersJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getWorkforcemanagementAlternativeshiftsOffersJobOptions
): Promise<AlternativeShiftJobResponse>;

export interface getWorkforcemanagementAlternativeshiftsOffersSearchJobOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementAlternativeshiftsOffersSearchJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getWorkforcemanagementAlternativeshiftsOffersSearchJobOptions
): Promise<AlternativeShiftJobResponse>;

export interface getWorkforcemanagementAlternativeshiftsSettingsOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementAlternativeshiftsSettings(
  client: GenesysPKCEClient,
  options?: getWorkforcemanagementAlternativeshiftsSettingsOptions
): Promise<AlternativeShiftBuSettingsResponse>;

export interface getWorkforcemanagementAlternativeshiftsTradeOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementAlternativeshiftsTrade(
  client: GenesysPKCEClient,
  tradeId: string,
  options?: getWorkforcemanagementAlternativeshiftsTradeOptions
): Promise<AlternativeShiftTradeResponse>;

export interface getWorkforcemanagementAlternativeshiftsTradesOptions {
  forceAsync?: boolean;
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementAlternativeshiftsTrades(
  client: GenesysPKCEClient,
  options?: getWorkforcemanagementAlternativeshiftsTradesOptions
): Promise<ListAlternativeShiftTradesResponse>;

export interface getWorkforcemanagementAlternativeshiftsTradesJobOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementAlternativeshiftsTradesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getWorkforcemanagementAlternativeshiftsTradesJobOptions
): Promise<AlternativeShiftJobResponse>;

export interface getWorkforcemanagementAlternativeshiftsTradesStateJobOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementAlternativeshiftsTradesStateJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getWorkforcemanagementAlternativeshiftsTradesStateJobOptions
): Promise<AlternativeShiftJobResponse>;

export interface getWorkforcemanagementBusinessunitOptions {
  expand?: string[];
  includeSchedulingDefaultMessageSeverities?: boolean;
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunit(
  client: GenesysPKCEClient,
  businessUnitId: string,
  options?: getWorkforcemanagementBusinessunitOptions
): Promise<BusinessUnitResponse>;

export interface getWorkforcemanagementBusinessunitActivitycodeOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitActivitycode(
  client: GenesysPKCEClient,
  businessUnitId: string,
  activityCodeId: string,
  options?: getWorkforcemanagementBusinessunitActivitycodeOptions
): Promise<BusinessUnitActivityCode>;

export interface getWorkforcemanagementBusinessunitActivitycodesOptions {
  forceDownloadService?: boolean;
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitActivitycodes(
  client: GenesysPKCEClient,
  businessUnitId: string,
  options?: getWorkforcemanagementBusinessunitActivitycodesOptions
): Promise<BusinessUnitActivityCodeListing>;

export interface getWorkforcemanagementBusinessunitActivityplanOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitActivityplan(
  client: GenesysPKCEClient,
  businessUnitId: string,
  activityPlanId: string,
  options?: getWorkforcemanagementBusinessunitActivityplanOptions
): Promise<ActivityPlanResponse>;

export interface getWorkforcemanagementBusinessunitActivityplanDeletionsJobOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitActivityplanDeletionsJob(
  client: GenesysPKCEClient,
  businessUnitId: string,
  activityPlanId: string,
  jobId: string,
  options?: getWorkforcemanagementBusinessunitActivityplanDeletionsJobOptions
): Promise<ActivityPlanJobResponse>;

export interface getWorkforcemanagementBusinessunitActivityplanJobsOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitActivityplanJobs(
  client: GenesysPKCEClient,
  businessUnitId: string,
  activityPlanId: string,
  options?: getWorkforcemanagementBusinessunitActivityplanJobsOptions
): Promise<ActivityPlanJobResponse>;

export interface getWorkforcemanagementBusinessunitActivityplanOccurrenceOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitActivityplanOccurrence(
  client: GenesysPKCEClient,
  businessUnitId: string,
  activityPlanId: string,
  occurrenceId: string,
  options?: getWorkforcemanagementBusinessunitActivityplanOccurrenceOptions
): Promise<ActivityPlanOccurrenceResponse>;

export interface getWorkforcemanagementBusinessunitActivityplanOccurrenceDeletionsJobOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitActivityplanOccurrenceDeletionsJob(
  client: GenesysPKCEClient,
  businessUnitId: string,
  activityPlanId: string,
  occurrenceId: string,
  jobId: string,
  options?: getWorkforcemanagementBusinessunitActivityplanOccurrenceDeletionsJobOptions
): Promise<ActivityPlanJobResponse>;

export interface getWorkforcemanagementBusinessunitActivityplanOccurrenceSessionUsersDeletionsJobOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitActivityplanOccurrenceSessionUsersDeletionsJob(
  client: GenesysPKCEClient,
  businessUnitId: string,
  activityPlanId: string,
  occurrenceId: string,
  sessionId: string,
  jobId: string,
  options?: getWorkforcemanagementBusinessunitActivityplanOccurrenceSessionUsersDeletionsJobOptions
): Promise<ActivityPlanJobResponse>;

export interface getWorkforcemanagementBusinessunitActivityplanOccurrenceSessionsDeletionsJobOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitActivityplanOccurrenceSessionsDeletionsJob(
  client: GenesysPKCEClient,
  businessUnitId: string,
  activityPlanId: string,
  occurrenceId: string,
  jobId: string,
  options?: getWorkforcemanagementBusinessunitActivityplanOccurrenceSessionsDeletionsJobOptions
): Promise<ActivityPlanJobResponse>;

export interface getWorkforcemanagementBusinessunitActivityplanOccurrencesOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitActivityplanOccurrences(
  client: GenesysPKCEClient,
  businessUnitId: string,
  activityPlanId: string,
  options?: getWorkforcemanagementBusinessunitActivityplanOccurrencesOptions
): Promise<ActivityPlanOccurrenceListing>;

export interface getWorkforcemanagementBusinessunitActivityplanOccurrencesDeletionsJobOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitActivityplanOccurrencesDeletionsJob(
  client: GenesysPKCEClient,
  businessUnitId: string,
  activityPlanId: string,
  jobId: string,
  options?: getWorkforcemanagementBusinessunitActivityplanOccurrencesDeletionsJobOptions
): Promise<ActivityPlanJobResponse>;

export interface getWorkforcemanagementBusinessunitActivityplanRunsJobOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitActivityplanRunsJob(
  client: GenesysPKCEClient,
  businessUnitId: string,
  activityPlanId: string,
  jobId: string,
  options?: getWorkforcemanagementBusinessunitActivityplanRunsJobOptions
): Promise<ActivityPlanJobResponse>;

export interface getWorkforcemanagementBusinessunitActivityplansOptions {
  state?: string;
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitActivityplans(
  client: GenesysPKCEClient,
  businessUnitId: string,
  options?: getWorkforcemanagementBusinessunitActivityplansOptions
): Promise<ActivityPlanListing>;

export interface getWorkforcemanagementBusinessunitActivityplansJobsOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitActivityplansJobs(
  client: GenesysPKCEClient,
  businessUnitId: string,
  options?: getWorkforcemanagementBusinessunitActivityplansJobsOptions
): Promise<ActivityPlanJobListing>;

export interface getWorkforcemanagementBusinessunitAdherenceAdjustmentsBulkOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitAdherenceAdjustmentsBulk(
  client: GenesysPKCEClient,
  businessUnitId: string,
  adjustmentIds: string[],
  options?: getWorkforcemanagementBusinessunitAdherenceAdjustmentsBulkOptions
): Promise<AdherenceAdjustmentsListing>;

export interface getWorkforcemanagementBusinessunitAdherenceAdjustmentsQueryJobOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitAdherenceAdjustmentsQueryJob(
  client: GenesysPKCEClient,
  businessUnitId: string,
  jobId: string,
  options?: getWorkforcemanagementBusinessunitAdherenceAdjustmentsQueryJobOptions
): Promise<BuAdherenceAdjustmentsQueryJob>;

export interface getWorkforcemanagementBusinessunitAdherenceAdjustmentsQueryJobsOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitAdherenceAdjustmentsQueryJobs(
  client: GenesysPKCEClient,
  businessUnitId: string,
  options?: getWorkforcemanagementBusinessunitAdherenceAdjustmentsQueryJobsOptions
): Promise<BuAdherenceAdjustmentsQueryJobsReferenceListing>;

export interface getWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodeOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncode(
  client: GenesysPKCEClient,
  businessUnitId: string,
  reasonCodeId: string,
  options?: getWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodeOptions
): Promise<AdherenceAdjustmentsReasonCode>;

export interface getWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodesOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodes(
  client: GenesysPKCEClient,
  businessUnitId: string,
  options?: getWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodesOptions
): Promise<AdherenceAdjustmentsReasonCodesListing>;

export interface getWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodesBulkOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodesBulk(
  client: GenesysPKCEClient,
  businessUnitId: string,
  ids: string[],
  options?: getWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodesBulkOptions
): Promise<AdherenceAdjustmentsReasonCodesListing>;

export interface getWorkforcemanagementBusinessunitAdherenceAdjustmentsSettingsOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitAdherenceAdjustmentsSettings(
  client: GenesysPKCEClient,
  businessUnitId: string,
  options?: getWorkforcemanagementBusinessunitAdherenceAdjustmentsSettingsOptions
): Promise<BuAdherenceAdjustmentsSettings>;

export interface getWorkforcemanagementBusinessunitAlternativeshiftsSettingsOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitAlternativeshiftsSettings(
  client: GenesysPKCEClient,
  businessUnitId: string,
  options?: getWorkforcemanagementBusinessunitAlternativeshiftsSettingsOptions
): Promise<AlternativeShiftBuSettingsResponse>;

export interface getWorkforcemanagementBusinessunitAlternativeshiftsTradeOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitAlternativeshiftsTrade(
  client: GenesysPKCEClient,
  businessUnitId: string,
  tradeId: string,
  options?: getWorkforcemanagementBusinessunitAlternativeshiftsTradeOptions
): Promise<AlternativeShiftTradeResponse>;

export interface getWorkforcemanagementBusinessunitAlternativeshiftsTradesSearchJobOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitAlternativeshiftsTradesSearchJob(
  client: GenesysPKCEClient,
  businessUnitId: string,
  jobId: string,
  options?: getWorkforcemanagementBusinessunitAlternativeshiftsTradesSearchJobOptions
): Promise<BuAlternativeShiftJobResponse>;

export interface getWorkforcemanagementBusinessunitCapacityplanOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitCapacityplan(
  client: GenesysPKCEClient,
  businessUnitId: string,
  capacityPlanId: string,
  options?: getWorkforcemanagementBusinessunitCapacityplanOptions
): Promise<CapacityPlanResponse>;

export interface getWorkforcemanagementBusinessunitCapacityplanForecastOptions {
  granularity?: string;
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitCapacityplanForecast(
  client: GenesysPKCEClient,
  businessUnitId: string,
  capacityPlanId: string,
  options?: getWorkforcemanagementBusinessunitCapacityplanForecastOptions
): Promise<CapacityPlanForecastInputsResponse>;

export interface getWorkforcemanagementBusinessunitCapacityplanStaffinggroupallocationsOptions {
  granularity?: string;
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitCapacityplanStaffinggroupallocations(
  client: GenesysPKCEClient,
  businessUnitId: string,
  capacityPlanId: string,
  options?: getWorkforcemanagementBusinessunitCapacityplanStaffinggroupallocationsOptions
): Promise<CapacityPlanStaffingGroupAllocationsResponse>;

export interface getWorkforcemanagementBusinessunitCapacityplanStaffingrequirementsOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitCapacityplanStaffingrequirements(
  client: GenesysPKCEClient,
  businessUnitId: string,
  capacityPlanId: string,
  options?: getWorkforcemanagementBusinessunitCapacityplanStaffingrequirementsOptions
): Promise<CapacityPlanStaffingRequirementResult>;

export interface getWorkforcemanagementBusinessunitCapacityplanningLongtermrequirementsAutomaticbestmethodWeekForecastOptions {
  granularity?: string;
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitCapacityplanningLongtermrequirementsAutomaticbestmethodWeekForecast(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekDateId: string,
  forecastId: string,
  options?: getWorkforcemanagementBusinessunitCapacityplanningLongtermrequirementsAutomaticbestmethodWeekForecastOptions
): Promise<LongTermRequirementsResponse>;

export interface getWorkforcemanagementBusinessunitCapacityplansOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitCapacityplans(
  client: GenesysPKCEClient,
  businessUnitId: string,
  options?: getWorkforcemanagementBusinessunitCapacityplansOptions
): Promise<CapacityPlansListResponse>;

export interface getWorkforcemanagementBusinessunitDecisionmetricsJobOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitDecisionmetricsJob(
  client: GenesysPKCEClient,
  businessUnitId: string,
  jobId: string,
  options?: getWorkforcemanagementBusinessunitDecisionmetricsJobOptions
): Promise<DecisionMetricsUpdateJobResponse>;

export interface getWorkforcemanagementBusinessunitIntradayPlanninggroupsOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitIntradayPlanninggroups(
  client: GenesysPKCEClient,
  businessUnitId: string,
  date: string,
  options?: getWorkforcemanagementBusinessunitIntradayPlanninggroupsOptions
): Promise<WfmIntradayPlanningGroupListing>;

export interface getWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportForecastJobOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportForecastJob(
  client: GenesysPKCEClient,
  businessUnitId: string,
  jobId: string,
  options?: getWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportForecastJobOptions
): Promise<AggregatedSessionExportJobStatus>;

export interface getWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportHistoricalJobOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportHistoricalJob(
  client: GenesysPKCEClient,
  businessUnitId: string,
  jobId: string,
  options?: getWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportHistoricalJobOptions
): Promise<AggregatedHistoricalExportJobStatus>;

export interface getWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportSnapshotJobOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportSnapshotJob(
  client: GenesysPKCEClient,
  businessUnitId: string,
  jobId: string,
  options?: getWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportSnapshotJobOptions
): Promise<AggregatedSnapshotExportJobStatus>;

export interface getWorkforcemanagementBusinessunitManagementunitsOptions {
  feature?: string;
  divisionId?: string;
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitManagementunits(
  client: GenesysPKCEClient,
  businessUnitId: string,
  options?: getWorkforcemanagementBusinessunitManagementunitsOptions
): Promise<ManagementUnitListing>;

export interface getWorkforcemanagementBusinessunitMinimumstaffingSettingsOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitMinimumstaffingSettings(
  client: GenesysPKCEClient,
  businessUnitId: string,
  options?: getWorkforcemanagementBusinessunitMinimumstaffingSettingsOptions
): Promise<MinimumStaffingResponse>;

export interface getWorkforcemanagementBusinessunitOpportunityOptions {
  expand?: string;
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitOpportunity(
  client: GenesysPKCEClient,
  businessUnitId: string,
  opportunityId: string,
  options?: getWorkforcemanagementBusinessunitOpportunityOptions
): Promise<OpportunityResultWithAgentIds>;

export interface getWorkforcemanagementBusinessunitPlanninggroupOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitPlanninggroup(
  client: GenesysPKCEClient,
  businessUnitId: string,
  planningGroupId: string,
  options?: getWorkforcemanagementBusinessunitPlanninggroupOptions
): Promise<PlanningGroup>;

export interface getWorkforcemanagementBusinessunitPlanninggroupsOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitPlanninggroups(
  client: GenesysPKCEClient,
  businessUnitId: string,
  options?: getWorkforcemanagementBusinessunitPlanninggroupsOptions
): Promise<PlanningGroupList>;

export interface getWorkforcemanagementBusinessunitSchedulebidOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitSchedulebid(
  client: GenesysPKCEClient,
  businessUnitId: string,
  bidId: string,
  options?: getWorkforcemanagementBusinessunitSchedulebidOptions
): Promise<ScheduleBid>;

export interface getWorkforcemanagementBusinessunitSchedulebidGroupOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitSchedulebidGroup(
  client: GenesysPKCEClient,
  businessUnitId: string,
  bidId: string,
  bidGroupId: string,
  options?: getWorkforcemanagementBusinessunitSchedulebidGroupOptions
): Promise<ScheduleBidGroupResponse>;

export interface getWorkforcemanagementBusinessunitSchedulebidGroupPreferencesOptions {
  forceDownloadService?: boolean;
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitSchedulebidGroupPreferences(
  client: GenesysPKCEClient,
  businessUnitId: string,
  bidId: string,
  bidGroupId: string,
  options?: getWorkforcemanagementBusinessunitSchedulebidGroupPreferencesOptions
): Promise<AdminAgentScheduleBidPreferenceResponse>;

export interface getWorkforcemanagementBusinessunitSchedulebidGroupsSummaryOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitSchedulebidGroupsSummary(
  client: GenesysPKCEClient,
  businessUnitId: string,
  bidId: string,
  options?: getWorkforcemanagementBusinessunitSchedulebidGroupsSummaryOptions
): Promise<ScheduleBidGroupSummaryList>;

export interface getWorkforcemanagementBusinessunitSchedulebidsOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitSchedulebids(
  client: GenesysPKCEClient,
  businessUnitId: string,
  options?: getWorkforcemanagementBusinessunitSchedulebidsOptions
): Promise<ScheduleBidListResponse>;

export interface getWorkforcemanagementBusinessunitSchedulerSettingsOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitSchedulerSettings(
  client: GenesysPKCEClient,
  businessUnitId: string,
  options?: getWorkforcemanagementBusinessunitSchedulerSettingsOptions
): Promise<BuSchedulerSettingsResponse>;

export interface getWorkforcemanagementBusinessunitSchedulingRunOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitSchedulingRun(
  client: GenesysPKCEClient,
  businessUnitId: string,
  runId: string,
  options?: getWorkforcemanagementBusinessunitSchedulingRunOptions
): Promise<BuScheduleRun>;

export interface getWorkforcemanagementBusinessunitSchedulingRunResultOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitSchedulingRunResult(
  client: GenesysPKCEClient,
  businessUnitId: string,
  runId: string,
  managementUnitIds: string[],
  expand: string[],
  options?: getWorkforcemanagementBusinessunitSchedulingRunResultOptions
): Promise<BuRescheduleResult>;

export interface getWorkforcemanagementBusinessunitSchedulingRunsOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitSchedulingRuns(
  client: GenesysPKCEClient,
  businessUnitId: string,
  options?: getWorkforcemanagementBusinessunitSchedulingRunsOptions
): Promise<BuScheduleRunListing>;

export interface getWorkforcemanagementBusinessunitServicegoaltemplateOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitServicegoaltemplate(
  client: GenesysPKCEClient,
  businessUnitId: string,
  serviceGoalTemplateId: string,
  options?: getWorkforcemanagementBusinessunitServicegoaltemplateOptions
): Promise<ServiceGoalTemplate>;

export interface getWorkforcemanagementBusinessunitServicegoaltemplatesOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitServicegoaltemplates(
  client: GenesysPKCEClient,
  businessUnitId: string,
  options?: getWorkforcemanagementBusinessunitServicegoaltemplatesOptions
): Promise<ServiceGoalTemplateList>;

export interface getWorkforcemanagementBusinessunitShifttradingTradesEvaluateJobOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitShifttradingTradesEvaluateJob(
  client: GenesysPKCEClient,
  businessUnitId: string,
  jobId: string,
  options?: getWorkforcemanagementBusinessunitShifttradingTradesEvaluateJobOptions
): Promise<ShiftTradeEvaluateTradesBuJobResponse>;

export interface getWorkforcemanagementBusinessunitShifttradingTradesQueryJobOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitShifttradingTradesQueryJob(
  client: GenesysPKCEClient,
  businessUnitId: string,
  jobId: string,
  options?: getWorkforcemanagementBusinessunitShifttradingTradesQueryJobOptions
): Promise<ShiftTradeQueryTradesBuJobResponse>;

export interface getWorkforcemanagementBusinessunitShifttradingTradesStateBulkJobOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitShifttradingTradesStateBulkJob(
  client: GenesysPKCEClient,
  businessUnitId: string,
  jobId: string,
  options?: getWorkforcemanagementBusinessunitShifttradingTradesStateBulkJobOptions
): Promise<ShiftTradeBulkUpdateTradeStateBuJobResponse>;

export interface getWorkforcemanagementBusinessunitShifttradingUnmatchedSearchJobOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitShifttradingUnmatchedSearchJob(
  client: GenesysPKCEClient,
  businessUnitId: string,
  jobId: string,
  options?: getWorkforcemanagementBusinessunitShifttradingUnmatchedSearchJobOptions
): Promise<ShiftTradeSearchUnmatchedTradesBuJobResponse>;

export interface getWorkforcemanagementBusinessunitShifttradingWeeksSummaryJobOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitShifttradingWeeksSummaryJob(
  client: GenesysPKCEClient,
  businessUnitId: string,
  jobId: string,
  options?: getWorkforcemanagementBusinessunitShifttradingWeeksSummaryJobOptions
): Promise<ShiftTradeQueryWeekSummariesBuJobResponse>;

export interface getWorkforcemanagementBusinessunitStaffinggroupOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitStaffinggroup(
  client: GenesysPKCEClient,
  businessUnitId: string,
  staffingGroupId: string,
  options?: getWorkforcemanagementBusinessunitStaffinggroupOptions
): Promise<StaffingGroupResponse>;

export interface getWorkforcemanagementBusinessunitStaffinggroupsOptions {
  managementUnitId?: string;
  forceDownloadService?: boolean;
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitStaffinggroups(
  client: GenesysPKCEClient,
  businessUnitId: string,
  options?: getWorkforcemanagementBusinessunitStaffinggroupsOptions
): Promise<StaffingGroupListing>;

export interface getWorkforcemanagementBusinessunitTimeofflimitOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitTimeofflimit(
  client: GenesysPKCEClient,
  businessUnitId: string,
  timeOffLimitId: string,
  options?: getWorkforcemanagementBusinessunitTimeofflimitOptions
): Promise<BuTimeOffLimitResponse>;

export interface getWorkforcemanagementBusinessunitTimeofflimitGranularityconversionJobOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitTimeofflimitGranularityconversionJob(
  client: GenesysPKCEClient,
  businessUnitId: string,
  timeOffLimitId: string,
  jobId: string,
  options?: getWorkforcemanagementBusinessunitTimeofflimitGranularityconversionJobOptions
): Promise<BuConvertTimeOffLimitGranularityJobResponse>;

export interface getWorkforcemanagementBusinessunitTimeofflimitGranularityconversionJobsOptions {
  statuses?: string;
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitTimeofflimitGranularityconversionJobs(
  client: GenesysPKCEClient,
  businessUnitId: string,
  timeOffLimitId: string,
  options?: getWorkforcemanagementBusinessunitTimeofflimitGranularityconversionJobsOptions
): Promise<BuConvertTimeOffGranularityLimitJobListing>;

export interface getWorkforcemanagementBusinessunitTimeofflimitsOptions {
  managementUnitId?: string;
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitTimeofflimits(
  client: GenesysPKCEClient,
  businessUnitId: string,
  options?: getWorkforcemanagementBusinessunitTimeofflimitsOptions
): Promise<BuTimeOffLimitListing>;

export interface getWorkforcemanagementBusinessunitTimeoffplanOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitTimeoffplan(
  client: GenesysPKCEClient,
  businessUnitId: string,
  timeOffPlanId: string,
  options?: getWorkforcemanagementBusinessunitTimeoffplanOptions
): Promise<BuTimeOffPlanResponse>;

export interface getWorkforcemanagementBusinessunitTimeoffplansOptions {
  managementUnitId?: string;
  forceDownloadService?: boolean;
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitTimeoffplans(
  client: GenesysPKCEClient,
  businessUnitId: string,
  options?: getWorkforcemanagementBusinessunitTimeoffplansOptions
): Promise<BuTimeOffPlanListing>;

export interface getWorkforcemanagementBusinessunitUsersOptions {
  managementUnitIds?: string[];
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitUsers(
  client: GenesysPKCEClient,
  businessUnitId: string,
  options?: getWorkforcemanagementBusinessunitUsersOptions
): Promise<BuUserListing>;

export interface getWorkforcemanagementBusinessunitWeekScheduleOptions {
  expand?: string;
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitWeekSchedule(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekId: string,
  scheduleId: string,
  options?: getWorkforcemanagementBusinessunitWeekScheduleOptions
): Promise<BuScheduleMetadata>;

export interface getWorkforcemanagementBusinessunitWeekScheduleGenerationresultsOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitWeekScheduleGenerationresults(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekId: string,
  scheduleId: string,
  options?: getWorkforcemanagementBusinessunitWeekScheduleGenerationresultsOptions
): Promise<ScheduleGenerationResult>;

export interface getWorkforcemanagementBusinessunitWeekScheduleHeadcountforecastOptions {
  forceDownload?: boolean;
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitWeekScheduleHeadcountforecast(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekId: string,
  scheduleId: string,
  options?: getWorkforcemanagementBusinessunitWeekScheduleHeadcountforecastOptions
): Promise<BuHeadcountForecastResponse>;

export interface getWorkforcemanagementBusinessunitWeekScheduleHistoryAgentOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitWeekScheduleHistoryAgent(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekId: string,
  scheduleId: string,
  agentId: string,
  options?: getWorkforcemanagementBusinessunitWeekScheduleHistoryAgentOptions
): Promise<BuAgentScheduleHistoryResponse>;

export interface getWorkforcemanagementBusinessunitWeekSchedulePerformancepredictionsOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitWeekSchedulePerformancepredictions(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekId: string,
  scheduleId: string,
  options?: getWorkforcemanagementBusinessunitWeekSchedulePerformancepredictionsOptions
): Promise<PerformancePredictionResponse>;

export interface getWorkforcemanagementBusinessunitWeekSchedulePerformancepredictionsRecalculationOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitWeekSchedulePerformancepredictionsRecalculation(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekId: string,
  scheduleId: string,
  recalculationId: string,
  options?: getWorkforcemanagementBusinessunitWeekSchedulePerformancepredictionsRecalculationOptions
): Promise<PerformancePredictionRecalculationResponse>;

export interface getWorkforcemanagementBusinessunitWeekSchedulesOptions {
  earliestWeekDate?: string;
  latestWeekDate?: string;
  includeOnlyPublished?: boolean;
  expand?: string;
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitWeekSchedules(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekId: string,
  options?: getWorkforcemanagementBusinessunitWeekSchedulesOptions
): Promise<BuScheduleListing>;

export interface getWorkforcemanagementBusinessunitWeekShorttermforecastOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitWeekShorttermforecast(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekDateId: string,
  forecastId: string,
  options?: getWorkforcemanagementBusinessunitWeekShorttermforecastOptions
): Promise<BuShortTermForecast>;

export interface getWorkforcemanagementBusinessunitWeekShorttermforecastDataOptions {
  weekNumber?: number;
  forceDownloadService?: boolean;
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitWeekShorttermforecastData(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekDateId: string,
  forecastId: string,
  options?: getWorkforcemanagementBusinessunitWeekShorttermforecastDataOptions
): Promise<BuForecastResultResponse>;

export interface getWorkforcemanagementBusinessunitWeekShorttermforecastGenerationresultsOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitWeekShorttermforecastGenerationresults(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekDateId: string,
  forecastId: string,
  options?: getWorkforcemanagementBusinessunitWeekShorttermforecastGenerationresultsOptions
): Promise<BuForecastGenerationResult>;

export interface getWorkforcemanagementBusinessunitWeekShorttermforecastLongtermforecastdataOptions {
  forceDownloadService?: boolean;
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitWeekShorttermforecastLongtermforecastdata(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekDateId: string,
  forecastId: string,
  options?: getWorkforcemanagementBusinessunitWeekShorttermforecastLongtermforecastdataOptions
): Promise<LongTermForecastResultResponse>;

export interface getWorkforcemanagementBusinessunitWeekShorttermforecastPlanninggroupsOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitWeekShorttermforecastPlanninggroups(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekDateId: string,
  forecastId: string,
  options?: getWorkforcemanagementBusinessunitWeekShorttermforecastPlanninggroupsOptions
): Promise<ForecastPlanningGroupsResponse>;

export interface getWorkforcemanagementBusinessunitWeekShorttermforecastStaffingrequirementOptions {
  weekNumbers?: string[];
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitWeekShorttermforecastStaffingrequirement(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekDateId: string,
  forecastId: string,
  options?: getWorkforcemanagementBusinessunitWeekShorttermforecastStaffingrequirementOptions
): Promise<BuForecastStaffingRequirementsResultResponse>;

export interface getWorkforcemanagementBusinessunitWeekShorttermforecastsOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitWeekShorttermforecasts(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekDateId: string,
  options?: getWorkforcemanagementBusinessunitWeekShorttermforecastsOptions
): Promise<BuShortTermForecastListing>;

export interface getWorkforcemanagementBusinessunitWorkplanbidOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitWorkplanbid(
  client: GenesysPKCEClient,
  businessUnitId: string,
  bidId: string,
  options?: getWorkforcemanagementBusinessunitWorkplanbidOptions
): Promise<WorkPlanBid>;

export interface getWorkforcemanagementBusinessunitWorkplanbidGroupOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitWorkplanbidGroup(
  client: GenesysPKCEClient,
  businessUnitId: string,
  bidId: string,
  bidGroupId: string,
  options?: getWorkforcemanagementBusinessunitWorkplanbidGroupOptions
): Promise<WorkPlanBidGroupResponse>;

export interface getWorkforcemanagementBusinessunitWorkplanbidGroupPreferencesOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitWorkplanbidGroupPreferences(
  client: GenesysPKCEClient,
  businessUnitId: string,
  bidId: string,
  bidGroupId: string,
  options?: getWorkforcemanagementBusinessunitWorkplanbidGroupPreferencesOptions
): Promise<AdminAgentWorkPlanPreferenceResponse>;

export interface getWorkforcemanagementBusinessunitWorkplanbidGroupsSummaryOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitWorkplanbidGroupsSummary(
  client: GenesysPKCEClient,
  businessUnitId: string,
  bidId: string,
  options?: getWorkforcemanagementBusinessunitWorkplanbidGroupsSummaryOptions
): Promise<WorkPlanBidGroupSummaryList>;

export interface getWorkforcemanagementBusinessunitWorkplanbidsOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitWorkplanbids(
  client: GenesysPKCEClient,
  businessUnitId: string,
  options?: getWorkforcemanagementBusinessunitWorkplanbidsOptions
): Promise<WorkPlanBidListResponse>;

export interface getWorkforcemanagementBusinessunitsOptions {
  feature?: string;
  divisionId?: string;
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunits(
  client: GenesysPKCEClient,
  options?: getWorkforcemanagementBusinessunitsOptions
): Promise<BusinessUnitListing>;

export interface getWorkforcemanagementBusinessunitsDivisionviewsOptions {
  divisionId?: string[];
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementBusinessunitsDivisionviews(
  client: GenesysPKCEClient,
  options?: getWorkforcemanagementBusinessunitsDivisionviewsOptions
): Promise<BusinessUnitListing>;

export interface getWorkforcemanagementCalendarDataIcsOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementCalendarDataIcs(
  client: GenesysPKCEClient,
  calendarId: string,
  options?: getWorkforcemanagementCalendarDataIcsOptions
): Promise<string>;

export interface getWorkforcemanagementCalendarUrlIcsOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementCalendarUrlIcs(
  client: GenesysPKCEClient,
  options?: getWorkforcemanagementCalendarUrlIcsOptions
): Promise<CalendarUrlResponse>;

export interface getWorkforcemanagementHistoricaldataBulkRemoveJobOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementHistoricaldataBulkRemoveJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getWorkforcemanagementHistoricaldataBulkRemoveJobOptions
): Promise<HistoricalImportDeleteFilesJobResponse>;

export interface getWorkforcemanagementHistoricaldataBulkRemoveJobsOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementHistoricaldataBulkRemoveJobs(
  client: GenesysPKCEClient,
  options?: getWorkforcemanagementHistoricaldataBulkRemoveJobsOptions
): Promise<HistoricalImportOverallDeleteStatusResponse>;

export interface getWorkforcemanagementHistoricaldataImportstatusOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementHistoricaldataImportstatus(
  client: GenesysPKCEClient,
  options?: getWorkforcemanagementHistoricaldataImportstatusOptions
): Promise<HistoricalImportStatusListing>;

export interface getWorkforcemanagementHistoricaldataImportstatusJobIdOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementHistoricaldataImportstatusJobId(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getWorkforcemanagementHistoricaldataImportstatusJobIdOptions
): Promise<HistoricalImportStatusJobResponse>;

export interface getWorkforcemanagementIntegrationsHrisOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementIntegrationsHris(
  client: GenesysPKCEClient,
  options?: getWorkforcemanagementIntegrationsHrisOptions
): Promise<WfmIntegrationListing>;

export interface getWorkforcemanagementIntegrationsHrisTimeofftypesJobOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementIntegrationsHrisTimeofftypesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getWorkforcemanagementIntegrationsHrisTimeofftypesJobOptions
): Promise<HrisTimeOffTypesJobResponse>;

export interface getWorkforcemanagementManagementunitOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementManagementunit(
  client: GenesysPKCEClient,
  managementUnitId: string,
  options?: getWorkforcemanagementManagementunitOptions
): Promise<ManagementUnit>;

export interface getWorkforcemanagementManagementunitActivitycodesOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getWorkforcemanagementManagementunitActivitycodes(
  client: GenesysPKCEClient,
  managementUnitId: string,
  options?: getWorkforcemanagementManagementunitActivitycodesOptions
): Promise<ActivityCodeContainer>;

export interface getWorkforcemanagementManagementunitAdherenceOptions {
  forceDownloadService?: boolean;
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementManagementunitAdherence(
  client: GenesysPKCEClient,
  managementUnitId: string,
  options?: getWorkforcemanagementManagementunitAdherenceOptions
): Promise<UserScheduleAdherenceListing>;

export interface getWorkforcemanagementManagementunitAgentOptions {
  excludeCapabilities?: boolean;
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementManagementunitAgent(
  client: GenesysPKCEClient,
  managementUnitId: string,
  agentId: string,
  options?: getWorkforcemanagementManagementunitAgentOptions
): Promise<WfmAgent>;

export interface getWorkforcemanagementManagementunitAgentShifttradesOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getWorkforcemanagementManagementunitAgentShifttrades(
  client: GenesysPKCEClient,
  managementUnitId: string,
  agentId: string,
  options?: getWorkforcemanagementManagementunitAgentShifttradesOptions
): Promise<ShiftTradeListResponse>;

export interface getWorkforcemanagementManagementunitDecisionmetricsOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementManagementunitDecisionmetrics(
  client: GenesysPKCEClient,
  managementUnitId: string,
  options?: getWorkforcemanagementManagementunitDecisionmetricsOptions
): Promise<DecisionMetricsResponse>;

export interface getWorkforcemanagementManagementunitSelfscheduleSettingsOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementManagementunitSelfscheduleSettings(
  client: GenesysPKCEClient,
  managementUnitId: string,
  options?: getWorkforcemanagementManagementunitSelfscheduleSettingsOptions
): Promise<SelfScheduleManagementUnitSettings>;

export interface getWorkforcemanagementManagementunitShifttradesMatchedOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getWorkforcemanagementManagementunitShifttradesMatched(
  client: GenesysPKCEClient,
  managementUnitId: string,
  options?: getWorkforcemanagementManagementunitShifttradesMatchedOptions
): Promise<ShiftTradeMatchesSummaryResponse>;

export interface getWorkforcemanagementManagementunitShifttradesUsersOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementManagementunitShifttradesUsers(
  client: GenesysPKCEClient,
  managementUnitId: string,
  options?: getWorkforcemanagementManagementunitShifttradesUsersOptions
): Promise<WfmUserEntityListing>;

export interface getWorkforcemanagementManagementunitTimeofflimitOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getWorkforcemanagementManagementunitTimeofflimit(
  client: GenesysPKCEClient,
  managementUnitId: string,
  timeOffLimitId: string,
  options?: getWorkforcemanagementManagementunitTimeofflimitOptions
): Promise<TimeOffLimit>;

export interface getWorkforcemanagementManagementunitTimeofflimitsOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getWorkforcemanagementManagementunitTimeofflimits(
  client: GenesysPKCEClient,
  managementUnitId: string,
  options?: getWorkforcemanagementManagementunitTimeofflimitsOptions
): Promise<TimeOffLimitListing>;

export interface getWorkforcemanagementManagementunitTimeoffplanOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getWorkforcemanagementManagementunitTimeoffplan(
  client: GenesysPKCEClient,
  managementUnitId: string,
  timeOffPlanId: string,
  options?: getWorkforcemanagementManagementunitTimeoffplanOptions
): Promise<TimeOffPlan>;

export interface getWorkforcemanagementManagementunitTimeoffplansOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getWorkforcemanagementManagementunitTimeoffplans(
  client: GenesysPKCEClient,
  managementUnitId: string,
  options?: getWorkforcemanagementManagementunitTimeoffplansOptions
): Promise<TimeOffPlanListing>;

export interface getWorkforcemanagementManagementunitUserTimeoffrequestOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementManagementunitUserTimeoffrequest(
  client: GenesysPKCEClient,
  managementUnitId: string,
  userId: string,
  timeOffRequestId: string,
  options?: getWorkforcemanagementManagementunitUserTimeoffrequestOptions
): Promise<TimeOffRequestResponse>;

export interface getWorkforcemanagementManagementunitUserTimeoffrequestTimeofflimitsOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementManagementunitUserTimeoffrequestTimeofflimits(
  client: GenesysPKCEClient,
  managementUnitId: string,
  userId: string,
  timeOffRequestId: string,
  options?: getWorkforcemanagementManagementunitUserTimeoffrequestTimeofflimitsOptions
): Promise<QueryTimeOffLimitValuesResponse>;

export interface getWorkforcemanagementManagementunitUserTimeoffrequestsOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementManagementunitUserTimeoffrequests(
  client: GenesysPKCEClient,
  managementUnitId: string,
  userId: string,
  options?: getWorkforcemanagementManagementunitUserTimeoffrequestsOptions
): Promise<TimeOffRequestList>;

export interface getWorkforcemanagementManagementunitUsersOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementManagementunitUsers(
  client: GenesysPKCEClient,
  managementUnitId: string,
  options?: getWorkforcemanagementManagementunitUsersOptions
): Promise<WfmUserEntityListing>;

export interface getWorkforcemanagementManagementunitWeekScheduleOptions {
  expand?: string;
  forceDownloadService?: boolean;
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getWorkforcemanagementManagementunitWeekSchedule(
  client: GenesysPKCEClient,
  managementUnitId: string,
  weekId: string,
  scheduleId: string,
  options?: getWorkforcemanagementManagementunitWeekScheduleOptions
): Promise<WeekScheduleResponse>;

export interface getWorkforcemanagementManagementunitWeekSchedulesOptions {
  includeOnlyPublished?: boolean;
  earliestWeekDate?: string;
  latestWeekDate?: string;
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getWorkforcemanagementManagementunitWeekSchedules(
  client: GenesysPKCEClient,
  managementUnitId: string,
  weekId: string,
  options?: getWorkforcemanagementManagementunitWeekSchedulesOptions
): Promise<WeekScheduleListResponse>;

export interface getWorkforcemanagementManagementunitWeekShifttradesOptions {
  evaluateMatches?: boolean;
  includeCrossWeekShifts?: boolean;
  forceDownloadService?: boolean;
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getWorkforcemanagementManagementunitWeekShifttrades(
  client: GenesysPKCEClient,
  managementUnitId: string,
  weekDateId: string,
  options?: getWorkforcemanagementManagementunitWeekShifttradesOptions
): Promise<WeekShiftTradeListResponse>;

export interface getWorkforcemanagementManagementunitWorkplanOptions {
  includeOnly?: string[];
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementManagementunitWorkplan(
  client: GenesysPKCEClient,
  managementUnitId: string,
  workPlanId: string,
  options?: getWorkforcemanagementManagementunitWorkplanOptions
): Promise<WorkPlan>;

export interface getWorkforcemanagementManagementunitWorkplanrotationOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementManagementunitWorkplanrotation(
  client: GenesysPKCEClient,
  managementUnitId: string,
  workPlanRotationId: string,
  options?: getWorkforcemanagementManagementunitWorkplanrotationOptions
): Promise<WorkPlanRotationResponse>;

export interface getWorkforcemanagementManagementunitWorkplanrotationsOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementManagementunitWorkplanrotations(
  client: GenesysPKCEClient,
  managementUnitId: string,
  options?: getWorkforcemanagementManagementunitWorkplanrotationsOptions
): Promise<WorkPlanRotationListResponse>;

export interface getWorkforcemanagementManagementunitWorkplansOptions {
  expand?: string[];
  exclude?: string[];
  forceDownloadService?: boolean;
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementManagementunitWorkplans(
  client: GenesysPKCEClient,
  managementUnitId: string,
  options?: getWorkforcemanagementManagementunitWorkplansOptions
): Promise<WorkPlanListResponse>;

export interface getWorkforcemanagementManagementunitsOptions {
  pageSize?: number;
  pageNumber?: number;
  expand?: string;
  feature?: string;
  divisionId?: string;
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementManagementunits(
  client: GenesysPKCEClient,
  options?: getWorkforcemanagementManagementunitsOptions
): Promise<ManagementUnitListing>;

export declare function getWorkforcemanagementManagementunitsAllPages(
  client: GenesysPKCEClient,
  options?: getWorkforcemanagementManagementunitsOptions
): Promise<ManagementUnit[]>;

export interface getWorkforcemanagementManagementunitsDivisionviewsOptions {
  divisionId?: string[];
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementManagementunitsDivisionviews(
  client: GenesysPKCEClient,
  options?: getWorkforcemanagementManagementunitsDivisionviewsOptions
): Promise<ManagementUnitListing>;

export interface getWorkforcemanagementNotificationsOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementNotifications(
  client: GenesysPKCEClient,
  options?: getWorkforcemanagementNotificationsOptions
): Promise<NotificationsResponse>;

export interface getWorkforcemanagementSchedulebidPreferenceOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementSchedulebidPreference(
  client: GenesysPKCEClient,
  bidId: string,
  options?: getWorkforcemanagementSchedulebidPreferenceOptions
): Promise<AgentScheduleBiddingPreferenceResponse>;

export interface getWorkforcemanagementSchedulebidSchedulesetsOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementSchedulebidSchedulesets(
  client: GenesysPKCEClient,
  bidId: string,
  options?: getWorkforcemanagementSchedulebidSchedulesetsOptions
): Promise<AgentScheduleBidScheduleSetResponse>;

export interface getWorkforcemanagementSchedulebidsOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementSchedulebids(
  client: GenesysPKCEClient,
  options?: getWorkforcemanagementSchedulebidsOptions
): Promise<AgentScheduleBids>;

export interface getWorkforcemanagementSchedulingjobOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementSchedulingjob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getWorkforcemanagementSchedulingjobOptions
): Promise<SchedulingStatusResponse>;

export interface getWorkforcemanagementSelfscheduleActivitymoveOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementSelfscheduleActivitymove(
  client: GenesysPKCEClient,
  activityMoveId: string,
  options?: getWorkforcemanagementSelfscheduleActivitymoveOptions
): Promise<SelfScheduleActivityMoveListItem>;

export interface getWorkforcemanagementSelfscheduleJobOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementSelfscheduleJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getWorkforcemanagementSelfscheduleJobOptions
): Promise<SelfScheduleJob>;

export interface getWorkforcemanagementSelfscheduleOffersJobOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementSelfscheduleOffersJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getWorkforcemanagementSelfscheduleOffersJobOptions
): Promise<SelfScheduleOffersJob>;

export interface getWorkforcemanagementSelfscheduleQueryOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementSelfscheduleQuery(
  client: GenesysPKCEClient,
  options?: getWorkforcemanagementSelfscheduleQueryOptions
): Promise<SelfScheduleQuery>;

export interface getWorkforcemanagementSelfscheduleSettingsOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementSelfscheduleSettings(
  client: GenesysPKCEClient,
  options?: getWorkforcemanagementSelfscheduleSettingsOptions
): Promise<SelfScheduleAgentManagementUnitSettings>;

export interface getWorkforcemanagementShifttradesOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getWorkforcemanagementShifttrades(
  client: GenesysPKCEClient,
  options?: getWorkforcemanagementShifttradesOptions
): Promise<ShiftTradeListResponse>;

export interface getWorkforcemanagementShifttradingTradeJobOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementShifttradingTradeJob(
  client: GenesysPKCEClient,
  tradeId: string,
  jobId: string,
  options?: getWorkforcemanagementShifttradingTradeJobOptions
): Promise<ShiftTradeUpdateTradeJobResponse>;

export interface getWorkforcemanagementShifttradingTradeMatchJobOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementShifttradingTradeMatchJob(
  client: GenesysPKCEClient,
  tradeId: string,
  jobId: string,
  options?: getWorkforcemanagementShifttradingTradeMatchJobOptions
): Promise<ShiftTradeMatchTradeJobResponse>;

export interface getWorkforcemanagementShifttradingTradeStateJobOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementShifttradingTradeStateJob(
  client: GenesysPKCEClient,
  tradeId: string,
  jobId: string,
  options?: getWorkforcemanagementShifttradingTradeStateJobOptions
): Promise<ShiftTradeUpdateTradeStateJobResponse>;

export interface getWorkforcemanagementShifttradingTradesJobOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementShifttradingTradesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getWorkforcemanagementShifttradingTradesJobOptions
): Promise<ShiftTradeAddTradeJobResponse>;

export interface getWorkforcemanagementShifttradingTradesMineQueryJobOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementShifttradingTradesMineQueryJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getWorkforcemanagementShifttradingTradesMineQueryJobOptions
): Promise<ShiftTradeQueryAgentTradesJobResponse>;

export interface getWorkforcemanagementShrinkageJobOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementShrinkageJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getWorkforcemanagementShrinkageJobOptions
): Promise<WfmHistoricalShrinkageResponse>;

export interface getWorkforcemanagementTeamAdherenceOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementTeamAdherence(
  client: GenesysPKCEClient,
  teamId: string,
  options?: getWorkforcemanagementTeamAdherenceOptions
): Promise<UserScheduleAdherenceListing>;

export interface getWorkforcemanagementTimeoffbalanceJobOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementTimeoffbalanceJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getWorkforcemanagementTimeoffbalanceJobOptions
): Promise<TimeOffBalanceJobResponse>;

export interface getWorkforcemanagementTimeoffrequestOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementTimeoffrequest(
  client: GenesysPKCEClient,
  timeOffRequestId: string,
  options?: getWorkforcemanagementTimeoffrequestOptions
): Promise<TimeOffRequestResponse>;

export interface getWorkforcemanagementTimeoffrequestWaitlistpositionsOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementTimeoffrequestWaitlistpositions(
  client: GenesysPKCEClient,
  timeOffRequestId: string,
  options?: getWorkforcemanagementTimeoffrequestWaitlistpositionsOptions
): Promise<WaitlistPositionListing>;

export interface getWorkforcemanagementTimeoffrequestsOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementTimeoffrequests(
  client: GenesysPKCEClient,
  options?: getWorkforcemanagementTimeoffrequestsOptions
): Promise<TimeOffRequestList>;

export interface getWorkforcemanagementTimeoffrequestsEvaluateJobOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementTimeoffrequestsEvaluateJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getWorkforcemanagementTimeoffrequestsEvaluateJobOptions
): Promise<EvaluateTimeOffResponse>;

export interface getWorkforcemanagementUnavailabletimesSettingsOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementUnavailabletimesSettings(
  client: GenesysPKCEClient,
  options?: getWorkforcemanagementUnavailabletimesSettingsOptions
): Promise<ManagementUnitAvailabilitySettingsResponse>;

export interface getWorkforcemanagementUnavailabletimesValidationJobOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementUnavailabletimesValidationJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getWorkforcemanagementUnavailabletimesValidationJobOptions
): Promise<QueryAgentUnavailableTimesValidationJobResponse>;

export interface getWorkforcemanagementUserWorkplanbidranksOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementUserWorkplanbidranks(
  client: GenesysPKCEClient,
  userId: string,
  options?: getWorkforcemanagementUserWorkplanbidranksOptions
): Promise<WorkPlanBidRanks>;

export interface getWorkforcemanagementWorkplanbidPreferencesOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementWorkplanbidPreferences(
  client: GenesysPKCEClient,
  bidId: string,
  options?: getWorkforcemanagementWorkplanbidPreferencesOptions
): Promise<AgentWorkPlanBiddingPreferenceResponse>;

export interface getWorkforcemanagementWorkplanbidWorkplansOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementWorkplanbidWorkplans(
  client: GenesysPKCEClient,
  bidId: string,
  options?: getWorkforcemanagementWorkplanbidWorkplansOptions
): Promise<AgentWorkPlanListResponse>;

export interface getWorkforcemanagementWorkplanbidsOptions {
  signal?: AbortSignal;
}
export declare function getWorkforcemanagementWorkplanbids(
  client: GenesysPKCEClient,
  options?: getWorkforcemanagementWorkplanbidsOptions
): Promise<AgentWorkPlanBids>;

export interface patchWorkforcemanagementAdherenceAdjustmentOptions {
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementAdherenceAdjustment(
  client: GenesysPKCEClient,
  adjustmentId: string,
  body: UpdateAdherenceAdjustmentAgentRequest,
  options?: patchWorkforcemanagementAdherenceAdjustmentOptions
): Promise<CurrentAgentAdherenceAdjustment>;

export interface patchWorkforcemanagementAgentAdherenceAdjustmentOptions {
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementAgentAdherenceAdjustment(
  client: GenesysPKCEClient,
  agentId: string,
  adjustmentId: string,
  body: UpdateAdherenceAdjustmentAdminRequest,
  options?: patchWorkforcemanagementAgentAdherenceAdjustmentOptions
): Promise<AdherenceAdjustment>;

export interface patchWorkforcemanagementAgentAdherenceExplanationOptions {
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementAgentAdherenceExplanation(
  client: GenesysPKCEClient,
  agentId: string,
  explanationId: string,
  body: UpdateAdherenceExplanationStatusRequest,
  options?: patchWorkforcemanagementAgentAdherenceExplanationOptions
): Promise<AdherenceExplanationAsyncResponse>;

export interface patchWorkforcemanagementAgentUnavailabletimesOptions {
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementAgentUnavailabletimes(
  client: GenesysPKCEClient,
  agentId: string,
  body: UpdateUnavailableTimesRequest,
  options?: patchWorkforcemanagementAgentUnavailabletimesOptions
): Promise<BulkUpdateAgentUnavailableTimesResponse>;

export interface patchWorkforcemanagementAlternativeshiftsTradeOptions {
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementAlternativeshiftsTrade(
  client: GenesysPKCEClient,
  tradeId: string,
  body: AgentUpdateAlternativeShiftTradeRequest,
  options?: patchWorkforcemanagementAlternativeshiftsTradeOptions
): Promise<AlternativeShiftTradeResponse>;

export interface patchWorkforcemanagementAlternativeshiftsTradesStateJobsOptions {
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementAlternativeshiftsTradesStateJobs(
  client: GenesysPKCEClient,
  body: AdminBulkUpdateAlternativeShiftTradeStateRequest,
  options?: patchWorkforcemanagementAlternativeshiftsTradesStateJobsOptions
): Promise<AlternativeShiftAsyncResponse>;

export interface patchWorkforcemanagementBusinessunitOptions {
  includeSchedulingDefaultMessageSeverities?: boolean;
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementBusinessunit(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: UpdateBusinessUnitRequest,
  options?: patchWorkforcemanagementBusinessunitOptions
): Promise<BusinessUnitResponse>;

export interface patchWorkforcemanagementBusinessunitActivitycodeOptions {
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementBusinessunitActivitycode(
  client: GenesysPKCEClient,
  businessUnitId: string,
  activityCodeId: string,
  body: UpdateActivityCodeRequest,
  options?: patchWorkforcemanagementBusinessunitActivitycodeOptions
): Promise<BusinessUnitActivityCode>;

export interface patchWorkforcemanagementBusinessunitActivitycodesBulkOptions {
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementBusinessunitActivitycodesBulk(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: BulkUpdateActivityCodeRequest,
  options?: patchWorkforcemanagementBusinessunitActivitycodesBulkOptions
): Promise<BulkUpdateActivityCodeResponse>;

export interface patchWorkforcemanagementBusinessunitActivityplanOptions {
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementBusinessunitActivityplan(
  client: GenesysPKCEClient,
  businessUnitId: string,
  activityPlanId: string,
  body: UpdateActivityPlanRequest,
  options?: patchWorkforcemanagementBusinessunitActivityplanOptions
): Promise<ActivityPlanResponse>;

export interface patchWorkforcemanagementBusinessunitAdherenceAdjustmentsBulkOptions {
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementBusinessunitAdherenceAdjustmentsBulk(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: UpdateAdherenceAdjustmentsBulkRequest,
  options?: patchWorkforcemanagementBusinessunitAdherenceAdjustmentsBulkOptions
): Promise<AdherenceAdjustmentsListing>;

export interface patchWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodeOptions {
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncode(
  client: GenesysPKCEClient,
  businessUnitId: string,
  reasonCodeId: string,
  body: UpdateAdherenceAdjustmentsReasonCodeRequest,
  options?: patchWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodeOptions
): Promise<AdherenceAdjustmentsReasonCode>;

export interface patchWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodesBulkOptions {
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodesBulk(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: UpdateAdherenceAdjustmentsReasonCodesBulkRequest,
  options?: patchWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodesBulkOptions
): Promise<AdherenceAdjustmentsReasonCodesListing>;

export interface patchWorkforcemanagementBusinessunitAdherenceAdjustmentsSettingsOptions {
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementBusinessunitAdherenceAdjustmentsSettings(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: UpdateBuAdherenceAdjustmentsSettingsRequest,
  options?: patchWorkforcemanagementBusinessunitAdherenceAdjustmentsSettingsOptions
): Promise<BuAdherenceAdjustmentsSettings>;

export interface patchWorkforcemanagementBusinessunitAlternativeshiftsSettingsOptions {
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementBusinessunitAlternativeshiftsSettings(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: UpdateAlternativeShiftBuSettingsRequest,
  options?: patchWorkforcemanagementBusinessunitAlternativeshiftsSettingsOptions
): Promise<AlternativeShiftBuSettingsResponse>;

export interface patchWorkforcemanagementBusinessunitCapacityplanOptions {
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementBusinessunitCapacityplan(
  client: GenesysPKCEClient,
  businessUnitId: string,
  capacityPlanId: string,
  body: UpdateCapacityPlanRequest,
  options?: patchWorkforcemanagementBusinessunitCapacityplanOptions
): Promise<CapacityPlanResponse>;

export interface patchWorkforcemanagementBusinessunitMinimumstaffingSettingsOptions {
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementBusinessunitMinimumstaffingSettings(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: MinimumStaffingRequest,
  options?: patchWorkforcemanagementBusinessunitMinimumstaffingSettingsOptions
): Promise<MinimumStaffingResponse>;

export interface patchWorkforcemanagementBusinessunitOpportunityOptions {
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementBusinessunitOpportunity(
  client: GenesysPKCEClient,
  businessUnitId: string,
  opportunityId: string,
  body: PatchOpportunityRequest,
  options?: patchWorkforcemanagementBusinessunitOpportunityOptions
): Promise<OpportunityResult>;

export interface patchWorkforcemanagementBusinessunitPlanninggroupOptions {
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementBusinessunitPlanninggroup(
  client: GenesysPKCEClient,
  businessUnitId: string,
  planningGroupId: string,
  body: UpdatePlanningGroupRequest,
  options?: patchWorkforcemanagementBusinessunitPlanninggroupOptions
): Promise<PlanningGroup>;

export interface patchWorkforcemanagementBusinessunitSchedulebidOptions {
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementBusinessunitSchedulebid(
  client: GenesysPKCEClient,
  businessUnitId: string,
  bidId: string,
  body: UpdateScheduleBid,
  options?: patchWorkforcemanagementBusinessunitSchedulebidOptions
): Promise<ScheduleBid>;

export interface patchWorkforcemanagementBusinessunitSchedulebidGroupOptions {
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementBusinessunitSchedulebidGroup(
  client: GenesysPKCEClient,
  businessUnitId: string,
  bidId: string,
  bidGroupId: string,
  body: ScheduleBidGroupUpdate,
  options?: patchWorkforcemanagementBusinessunitSchedulebidGroupOptions
): Promise<ScheduleBidGroupResponse>;

export interface patchWorkforcemanagementBusinessunitSchedulebidGroupPreferencesOptions {
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementBusinessunitSchedulebidGroupPreferences(
  client: GenesysPKCEClient,
  businessUnitId: string,
  bidId: string,
  bidGroupId: string,
  body: AgentsBidAssignedScheduleSetOverrideRequest,
  options?: patchWorkforcemanagementBusinessunitSchedulebidGroupPreferencesOptions
): Promise<AdminAgentScheduleBidPreferenceResponse>;

export interface patchWorkforcemanagementBusinessunitSchedulerSettingsOptions {
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementBusinessunitSchedulerSettings(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: BuSchedulerSettingsRequest,
  options?: patchWorkforcemanagementBusinessunitSchedulerSettingsOptions
): Promise<BuSchedulerSettingsResponse>;

export interface patchWorkforcemanagementBusinessunitSchedulingRunOptions {
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementBusinessunitSchedulingRun(
  client: GenesysPKCEClient,
  businessUnitId: string,
  runId: string,
  body: PatchBuScheduleRunRequest,
  options?: patchWorkforcemanagementBusinessunitSchedulingRunOptions
): Promise<void>;

export interface patchWorkforcemanagementBusinessunitServicegoaltemplateOptions {
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementBusinessunitServicegoaltemplate(
  client: GenesysPKCEClient,
  businessUnitId: string,
  serviceGoalTemplateId: string,
  body: UpdateServiceGoalTemplate,
  options?: patchWorkforcemanagementBusinessunitServicegoaltemplateOptions
): Promise<ServiceGoalTemplate>;

export interface patchWorkforcemanagementBusinessunitStaffinggroupOptions {
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementBusinessunitStaffinggroup(
  client: GenesysPKCEClient,
  businessUnitId: string,
  staffingGroupId: string,
  body: UpdateStaffingGroupRequest,
  options?: patchWorkforcemanagementBusinessunitStaffinggroupOptions
): Promise<StaffingGroupResponse>;

export interface patchWorkforcemanagementBusinessunitTimeoffplanOptions {
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementBusinessunitTimeoffplan(
  client: GenesysPKCEClient,
  businessUnitId: string,
  timeOffPlanId: string,
  body: BuUpdateTimeOffPlanRequest,
  options?: patchWorkforcemanagementBusinessunitTimeoffplanOptions
): Promise<BuTimeOffPlanResponse>;

export interface patchWorkforcemanagementBusinessunitWorkplanbidOptions {
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementBusinessunitWorkplanbid(
  client: GenesysPKCEClient,
  businessUnitId: string,
  bidId: string,
  body: UpdateWorkPlanBid,
  options?: patchWorkforcemanagementBusinessunitWorkplanbidOptions
): Promise<WorkPlanBid>;

export interface patchWorkforcemanagementBusinessunitWorkplanbidGroupOptions {
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementBusinessunitWorkplanbidGroup(
  client: GenesysPKCEClient,
  businessUnitId: string,
  bidId: string,
  bidGroupId: string,
  body: WorkPlanBidGroupUpdate,
  options?: patchWorkforcemanagementBusinessunitWorkplanbidGroupOptions
): Promise<WorkPlanBidGroupResponse>;

export interface patchWorkforcemanagementBusinessunitWorkplanbidGroupPreferencesOptions {
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementBusinessunitWorkplanbidGroupPreferences(
  client: GenesysPKCEClient,
  businessUnitId: string,
  bidId: string,
  bidGroupId: string,
  body: AgentsBidAssignedWorkPlanOverrideRequest,
  options?: patchWorkforcemanagementBusinessunitWorkplanbidGroupPreferencesOptions
): Promise<AdminAgentWorkPlanPreferenceResponse>;

export interface patchWorkforcemanagementManagementunitOptions {
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementManagementunit(
  client: GenesysPKCEClient,
  managementUnitId: string,
  body: UpdateManagementUnitRequest,
  options?: patchWorkforcemanagementManagementunitOptions
): Promise<ManagementUnit>;

export interface patchWorkforcemanagementManagementunitAgentsOptions {
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementManagementunitAgents(
  client: GenesysPKCEClient,
  managementUnitId: string,
  body: UpdateMuAgentsRequest,
  options?: patchWorkforcemanagementManagementunitAgentsOptions
): Promise<void>;

export interface patchWorkforcemanagementManagementunitAgentsWorkplansBulkOptions {
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementManagementunitAgentsWorkplansBulk(
  client: GenesysPKCEClient,
  managementUnitId: string,
  body: UpdateMuAgentWorkPlansBatchRequest,
  options?: patchWorkforcemanagementManagementunitAgentsWorkplansBulkOptions
): Promise<UpdateMuAgentWorkPlansBatchResponse>;

export interface patchWorkforcemanagementManagementunitSelfscheduleSettingsOptions {
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementManagementunitSelfscheduleSettings(
  client: GenesysPKCEClient,
  managementUnitId: string,
  body: SelfScheduleManagementUnitSettingsRequest,
  options?: patchWorkforcemanagementManagementunitSelfscheduleSettingsOptions
): Promise<SelfScheduleManagementUnitSettings>;

export interface patchWorkforcemanagementManagementunitTimeofflimitOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function patchWorkforcemanagementManagementunitTimeofflimit(
  client: GenesysPKCEClient,
  managementUnitId: string,
  timeOffLimitId: string,
  body: UpdateTimeOffLimitRequest,
  options?: patchWorkforcemanagementManagementunitTimeofflimitOptions
): Promise<TimeOffLimit>;

export interface patchWorkforcemanagementManagementunitTimeoffplanOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function patchWorkforcemanagementManagementunitTimeoffplan(
  client: GenesysPKCEClient,
  managementUnitId: string,
  timeOffPlanId: string,
  body: UpdateTimeOffPlanRequest,
  options?: patchWorkforcemanagementManagementunitTimeoffplanOptions
): Promise<TimeOffPlan>;

export interface patchWorkforcemanagementManagementunitTimeoffrequestUserIntegrationstatusOptions {
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementManagementunitTimeoffrequestUserIntegrationstatus(
  client: GenesysPKCEClient,
  managementUnitId: string,
  timeOffRequestId: string,
  userId: string,
  body: SetTimeOffIntegrationStatusRequest,
  options?: patchWorkforcemanagementManagementunitTimeoffrequestUserIntegrationstatusOptions
): Promise<UserTimeOffIntegrationStatusResponse>;

export interface patchWorkforcemanagementManagementunitUnavailabletimesSettingsOptions {
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementManagementunitUnavailabletimesSettings(
  client: GenesysPKCEClient,
  managementUnitId: string,
  body: UpdateManagementUnitsSettingsRequest,
  options?: patchWorkforcemanagementManagementunitUnavailabletimesSettingsOptions
): Promise<ManagementUnitAvailabilitySettingsResponse>;

export interface patchWorkforcemanagementManagementunitUserTimeoffrequestOptions {
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementManagementunitUserTimeoffrequest(
  client: GenesysPKCEClient,
  managementUnitId: string,
  userId: string,
  timeOffRequestId: string,
  body: AdminTimeOffRequestPatch,
  options?: patchWorkforcemanagementManagementunitUserTimeoffrequestOptions
): Promise<TimeOffRequestResponse>;

export interface patchWorkforcemanagementManagementunitWeekShifttradeOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function patchWorkforcemanagementManagementunitWeekShifttrade(
  client: GenesysPKCEClient,
  managementUnitId: string,
  weekDateId: string,
  tradeId: string,
  body: PatchShiftTradeRequest,
  options?: patchWorkforcemanagementManagementunitWeekShifttradeOptions
): Promise<ShiftTradeResponse>;

export interface patchWorkforcemanagementManagementunitWorkplanOptions {
  validationMode?: string;
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementManagementunitWorkplan(
  client: GenesysPKCEClient,
  managementUnitId: string,
  workPlanId: string,
  body: WorkPlan,
  options?: patchWorkforcemanagementManagementunitWorkplanOptions
): Promise<WorkPlan>;

export interface patchWorkforcemanagementManagementunitWorkplanrotationOptions {
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementManagementunitWorkplanrotation(
  client: GenesysPKCEClient,
  managementUnitId: string,
  workPlanRotationId: string,
  body: UpdateWorkPlanRotationRequest,
  options?: patchWorkforcemanagementManagementunitWorkplanrotationOptions
): Promise<WorkPlanRotationResponse>;

export interface patchWorkforcemanagementTimeoffrequestOptions {
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementTimeoffrequest(
  client: GenesysPKCEClient,
  timeOffRequestId: string,
  body: AgentTimeOffRequestPatch,
  options?: patchWorkforcemanagementTimeoffrequestOptions
): Promise<TimeOffRequestResponse>;

export interface patchWorkforcemanagementTimeoffrequestsEvaluateJobStatusOptions {
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementTimeoffrequestsEvaluateJobStatus(
  client: GenesysPKCEClient,
  jobId: string,
  body: UpdateEvaluateTimeOffJobStatus,
  options?: patchWorkforcemanagementTimeoffrequestsEvaluateJobStatusOptions
): Promise<EvaluateTimeOffJobResponse>;

export interface patchWorkforcemanagementUnavailabletimesOptions {
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementUnavailabletimes(
  client: GenesysPKCEClient,
  body: UpdateUnavailableTimesRequest,
  options?: patchWorkforcemanagementUnavailabletimesOptions
): Promise<UnavailableTimeListing>;

export interface patchWorkforcemanagementUserWorkplanbidranksOptions {
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementUserWorkplanbidranks(
  client: GenesysPKCEClient,
  userId: string,
  body: WorkPlanBidRanks,
  options?: patchWorkforcemanagementUserWorkplanbidranksOptions
): Promise<WorkPlanBidRanks>;

export interface patchWorkforcemanagementUsersWorkplanbidranksBulkOptions {
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementUsersWorkplanbidranksBulk(
  client: GenesysPKCEClient,
  body: WorkPlanBidRanks[],
  options?: patchWorkforcemanagementUsersWorkplanbidranksBulkOptions
): Promise<EntityListing>;

export interface patchWorkforcemanagementWorkplanbidPreferencesOptions {
  signal?: AbortSignal;
}
export declare function patchWorkforcemanagementWorkplanbidPreferences(
  client: GenesysPKCEClient,
  bidId: string,
  body: UpdateAgentWorkPlanBiddingPreference,
  options?: patchWorkforcemanagementWorkplanbidPreferencesOptions
): Promise<AgentWorkPlanBiddingPreferenceResponse>;

export interface postWorkforcemanagementAdherenceAdjustmentsOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementAdherenceAdjustments(
  client: GenesysPKCEClient,
  body: AddAdherenceAdjustmentAgentRequest,
  options?: postWorkforcemanagementAdherenceAdjustmentsOptions
): Promise<CurrentAgentAdherenceAdjustment>;

export interface postWorkforcemanagementAdherenceAdjustmentsQueryOptions {
  before?: string;
  after?: string;
  pageSize?: string;
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementAdherenceAdjustmentsQuery(
  client: GenesysPKCEClient,
  body: AgentQueryAdherenceAdjustmentsRequest,
  options?: postWorkforcemanagementAdherenceAdjustmentsQueryOptions
): Promise<CurrentAgentCursorAdherenceAdjustmentsListing>;

export interface postWorkforcemanagementAdherenceExplanationsOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementAdherenceExplanations(
  client: GenesysPKCEClient,
  body: AddAdherenceExplanationAgentRequest,
  options?: postWorkforcemanagementAdherenceExplanationsOptions
): Promise<AdherenceExplanationAsyncResponse>;

export interface postWorkforcemanagementAdherenceExplanationsQueryOptions {
  forceAsync?: boolean;
  forceDownloadService?: boolean;
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementAdherenceExplanationsQuery(
  client: GenesysPKCEClient,
  body: AgentQueryAdherenceExplanationsRequest,
  options?: postWorkforcemanagementAdherenceExplanationsQueryOptions
): Promise<QueryAdherenceExplanationsResponse>;

export interface postWorkforcemanagementAdherenceHistoricalBulkOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementAdherenceHistoricalBulk(
  client: GenesysPKCEClient,
  body: WfmHistoricalAdherenceBulkQuery,
  options?: postWorkforcemanagementAdherenceHistoricalBulkOptions
): Promise<WfmHistoricalAdherenceBulkResponse>;

export interface postWorkforcemanagementAgentAdherenceAdjustmentsOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementAgentAdherenceAdjustments(
  client: GenesysPKCEClient,
  agentId: string,
  body: AddAdherenceAdjustmentAdminRequest,
  options?: postWorkforcemanagementAgentAdherenceAdjustmentsOptions
): Promise<AdherenceAdjustment>;

export interface postWorkforcemanagementAgentAdherenceAdjustmentsQueryOptions {
  before?: string;
  after?: string;
  pageSize?: string;
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementAgentAdherenceAdjustmentsQuery(
  client: GenesysPKCEClient,
  agentId: string,
  body: AgentQueryAdherenceAdjustmentsRequest,
  options?: postWorkforcemanagementAgentAdherenceAdjustmentsQueryOptions
): Promise<CursorAdherenceAdjustmentsListing>;

export interface postWorkforcemanagementAgentAdherenceExplanationsOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementAgentAdherenceExplanations(
  client: GenesysPKCEClient,
  agentId: string,
  body: AddAdherenceExplanationAdminRequest,
  options?: postWorkforcemanagementAgentAdherenceExplanationsOptions
): Promise<AdherenceExplanationAsyncResponse>;

export interface postWorkforcemanagementAgentAdherenceExplanationsQueryOptions {
  forceAsync?: boolean;
  forceDownloadService?: boolean;
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementAgentAdherenceExplanationsQuery(
  client: GenesysPKCEClient,
  agentId: string,
  body: AgentQueryAdherenceExplanationsRequest,
  options?: postWorkforcemanagementAgentAdherenceExplanationsQueryOptions
): Promise<AgentQueryAdherenceExplanationsResponse>;

export interface postWorkforcemanagementAgentUnavailabletimesQueryOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementAgentUnavailabletimesQuery(
  client: GenesysPKCEClient,
  agentId: string,
  body: QueryAgentUnavailableTimesRequest,
  options?: postWorkforcemanagementAgentUnavailabletimesQueryOptions
): Promise<UnavailableTimeListing>;

export interface postWorkforcemanagementAgentsOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementAgents(
  client: GenesysPKCEClient,
  body: MoveAgentsRequest,
  options?: postWorkforcemanagementAgentsOptions
): Promise<MoveAgentsResponse>;

export interface postWorkforcemanagementAgentsIntegrationsHrisQueryOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementAgentsIntegrationsHrisQuery(
  client: GenesysPKCEClient,
  body: QueryAgentsIntegrationsRequest,
  options?: postWorkforcemanagementAgentsIntegrationsHrisQueryOptions
): Promise<AgentsIntegrationsListing>;

export interface postWorkforcemanagementAgentsMeAdherenceHistoricalJobsOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementAgentsMeAdherenceHistoricalJobs(
  client: GenesysPKCEClient,
  body: WfmHistoricalAdherenceQueryForAgent,
  options?: postWorkforcemanagementAgentsMeAdherenceHistoricalJobsOptions
): Promise<WfmAgentHistoricalAdherenceResponse>;

export interface postWorkforcemanagementAgentsMePossibleworkshiftsOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementAgentsMePossibleworkshifts(
  client: GenesysPKCEClient,
  body: AgentPossibleWorkShiftsRequest,
  options?: postWorkforcemanagementAgentsMePossibleworkshiftsOptions
): Promise<AgentPossibleWorkShiftsResponse>;

export interface postWorkforcemanagementAgentsOpportunitiesEnrollmentsBulkAddOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementAgentsOpportunitiesEnrollmentsBulkAdd(
  client: GenesysPKCEClient,
  body: AgentBulkAddOpportunityEnrollmentsRequest,
  options?: postWorkforcemanagementAgentsOpportunitiesEnrollmentsBulkAddOptions
): Promise<AgentBulkAddOpportunityEnrollmentsResponse>;

export interface postWorkforcemanagementAgentsOpportunitiesEnrollmentsBulkStatusesUpdateOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementAgentsOpportunitiesEnrollmentsBulkStatusesUpdate(
  client: GenesysPKCEClient,
  body: AgentBulkStatusUpdateOpportunityEnrollmentsRequest,
  options?: postWorkforcemanagementAgentsOpportunitiesEnrollmentsBulkStatusesUpdateOptions
): Promise<AgentBulkStatusUpdateOpportunityEnrollmentsResponse>;

export interface postWorkforcemanagementAgentsOpportunitiesQueryOptions {
  expand?: string;
  forceDownloadService?: boolean;
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementAgentsOpportunitiesQuery(
  client: GenesysPKCEClient,
  body: QueryOpportunitiesRequest,
  options?: postWorkforcemanagementAgentsOpportunitiesQueryOptions
): Promise<AgentQueryOpportunitiesResponse>;

export interface postWorkforcemanagementAgentschedulesManagementunitsMineOptions {
  forceAsync?: boolean;
  forceDownloadService?: boolean;
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementAgentschedulesManagementunitsMine(
  client: GenesysPKCEClient,
  body: AgentMuScheduleQuery,
  options?: postWorkforcemanagementAgentschedulesManagementunitsMineOptions
): Promise<AgentMuQueryResponse>;

export interface postWorkforcemanagementAgentschedulesMineOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementAgentschedulesMine(
  client: GenesysPKCEClient,
  body: BuGetCurrentAgentScheduleRequest,
  options?: postWorkforcemanagementAgentschedulesMineOptions
): Promise<BuCurrentAgentScheduleSearchResponse>;

export interface postWorkforcemanagementAlternativeshiftsOffersJobsOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementAlternativeshiftsOffersJobs(
  client: GenesysPKCEClient,
  body: AlternativeShiftOffersRequest,
  options?: postWorkforcemanagementAlternativeshiftsOffersJobsOptions
): Promise<AlternativeShiftAsyncResponse>;

export interface postWorkforcemanagementAlternativeshiftsOffersSearchJobsOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementAlternativeshiftsOffersSearchJobs(
  client: GenesysPKCEClient,
  body: AlternativeShiftSearchOffersRequest,
  options?: postWorkforcemanagementAlternativeshiftsOffersSearchJobsOptions
): Promise<AlternativeShiftAsyncResponse>;

export interface postWorkforcemanagementAlternativeshiftsTradesOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementAlternativeshiftsTrades(
  client: GenesysPKCEClient,
  body: CreateAlternativeShiftTradeRequest,
  options?: postWorkforcemanagementAlternativeshiftsTradesOptions
): Promise<AlternativeShiftTradeResponse>;

export interface postWorkforcemanagementBusinessunitActivitycodesOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitActivitycodes(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: CreateActivityCodeRequest,
  options?: postWorkforcemanagementBusinessunitActivitycodesOptions
): Promise<BusinessUnitActivityCode>;

export interface postWorkforcemanagementBusinessunitActivityplanDeletionsJobsOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitActivityplanDeletionsJobs(
  client: GenesysPKCEClient,
  businessUnitId: string,
  activityPlanId: string,
  options?: postWorkforcemanagementBusinessunitActivityplanDeletionsJobsOptions
): Promise<ActivityPlanJobResponse>;

export interface postWorkforcemanagementBusinessunitActivityplanOccurrenceDeletionsJobsOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitActivityplanOccurrenceDeletionsJobs(
  client: GenesysPKCEClient,
  businessUnitId: string,
  activityPlanId: string,
  occurrenceId: string,
  options?: postWorkforcemanagementBusinessunitActivityplanOccurrenceDeletionsJobsOptions
): Promise<ActivityPlanJobResponse>;

export interface postWorkforcemanagementBusinessunitActivityplanOccurrenceSessionUsersDeletionsJobsOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitActivityplanOccurrenceSessionUsersDeletionsJobs(
  client: GenesysPKCEClient,
  businessUnitId: string,
  activityPlanId: string,
  occurrenceId: string,
  sessionId: string,
  body: ActivityPlanDeletionSessionUserIds,
  options?: postWorkforcemanagementBusinessunitActivityplanOccurrenceSessionUsersDeletionsJobsOptions
): Promise<ActivityPlanJobResponse>;

export interface postWorkforcemanagementBusinessunitActivityplanOccurrenceSessionsDeletionsJobsOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitActivityplanOccurrenceSessionsDeletionsJobs(
  client: GenesysPKCEClient,
  businessUnitId: string,
  activityPlanId: string,
  occurrenceId: string,
  body: ActivityPlanDeletionSessionIds,
  options?: postWorkforcemanagementBusinessunitActivityplanOccurrenceSessionsDeletionsJobsOptions
): Promise<ActivityPlanJobResponse>;

export interface postWorkforcemanagementBusinessunitActivityplanOccurrencesDeletionsJobsOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitActivityplanOccurrencesDeletionsJobs(
  client: GenesysPKCEClient,
  businessUnitId: string,
  activityPlanId: string,
  body: ActivityPlanDeletionOccurrenceIds,
  options?: postWorkforcemanagementBusinessunitActivityplanOccurrencesDeletionsJobsOptions
): Promise<ActivityPlanOccurrencesDeletionJobResponse>;

export interface postWorkforcemanagementBusinessunitActivityplanRunsJobsOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitActivityplanRunsJobs(
  client: GenesysPKCEClient,
  businessUnitId: string,
  activityPlanId: string,
  options?: postWorkforcemanagementBusinessunitActivityplanRunsJobsOptions
): Promise<ActivityPlanRunJobResponse>;

export interface postWorkforcemanagementBusinessunitActivityplansOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitActivityplans(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: CreateActivityPlanRequest,
  options?: postWorkforcemanagementBusinessunitActivityplansOptions
): Promise<ActivityPlanResponse>;

export interface postWorkforcemanagementBusinessunitAdherenceAdjustmentsQueryOptions {
  before?: string;
  after?: string;
  pageSize?: string;
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitAdherenceAdjustmentsQuery(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: BuQueryAdherenceAdjustmentsRequest,
  options?: postWorkforcemanagementBusinessunitAdherenceAdjustmentsQueryOptions
): Promise<CursorAdherenceAdjustmentsListing>;

export interface postWorkforcemanagementBusinessunitAdherenceAdjustmentsQueryJobsOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitAdherenceAdjustmentsQueryJobs(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: BuQueryAdherenceAdjustmentsRequest,
  options?: postWorkforcemanagementBusinessunitAdherenceAdjustmentsQueryJobsOptions
): Promise<BuAdherenceAdjustmentsQueryJob>;

export interface postWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodesOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodes(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: CreateAdherenceAdjustmentsReasonCodeRequest,
  options?: postWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodesOptions
): Promise<AdherenceAdjustmentsReasonCode>;

export interface postWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodesBulkOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodesBulk(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: CreateAdherenceAdjustmentsReasonCodesBulkRequest,
  options?: postWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodesBulkOptions
): Promise<AdherenceAdjustmentsReasonCodesListing>;

export interface postWorkforcemanagementBusinessunitAdherenceExplanationsQueryOptions {
  forceAsync?: boolean;
  forceDownloadService?: boolean;
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitAdherenceExplanationsQuery(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: BuQueryAdherenceExplanationsRequest,
  options?: postWorkforcemanagementBusinessunitAdherenceExplanationsQueryOptions
): Promise<BuQueryAdherenceExplanationsResponse>;

export interface postWorkforcemanagementBusinessunitAgentschedulesSearchOptions {
  forceAsync?: boolean;
  forceDownloadService?: boolean;
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitAgentschedulesSearch(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: BuSearchAgentSchedulesRequest,
  options?: postWorkforcemanagementBusinessunitAgentschedulesSearchOptions
): Promise<BuAsyncAgentSchedulesSearchResponse>;

export interface postWorkforcemanagementBusinessunitAlternativeshiftsTradesSearchOptions {
  forceAsync?: boolean;
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitAlternativeshiftsTradesSearch(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: SearchAlternativeShiftTradesRequest,
  options?: postWorkforcemanagementBusinessunitAlternativeshiftsTradesSearchOptions
): Promise<BuListAlternativeShiftTradesResponse>;

export interface postWorkforcemanagementBusinessunitCapacityplanCopyOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitCapacityplanCopy(
  client: GenesysPKCEClient,
  businessUnitId: string,
  capacityPlanId: string,
  body: CopyCapacityPlanRequest,
  options?: postWorkforcemanagementBusinessunitCapacityplanCopyOptions
): Promise<CapacityPlanResponse>;

export interface postWorkforcemanagementBusinessunitCapacityplanRequirementGenerateOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitCapacityplanRequirementGenerate(
  client: GenesysPKCEClient,
  businessUnitId: string,
  capacityPlanId: string,
  options?: postWorkforcemanagementBusinessunitCapacityplanRequirementGenerateOptions
): Promise<CapacityPlanStaffingRequirementResult>;

export interface postWorkforcemanagementBusinessunitCapacityplanStaffinggroupallocationsOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitCapacityplanStaffinggroupallocations(
  client: GenesysPKCEClient,
  businessUnitId: string,
  capacityPlanId: string,
  body: CreateCapacityPlanStaffingGroupMetricChangeRequest,
  options?: postWorkforcemanagementBusinessunitCapacityplanStaffinggroupallocationsOptions
): Promise<CapacityPlanStaffingGroupMetricChangeResponse>;

export interface postWorkforcemanagementBusinessunitCapacityplanStaffinggroupallocationshistoryQueryOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitCapacityplanStaffinggroupallocationshistoryQuery(
  client: GenesysPKCEClient,
  businessUnitId: string,
  capacityPlanId: string,
  body: QueryCapacityPlanStaffingGroupMetricChangeHistory,
  options?: postWorkforcemanagementBusinessunitCapacityplanStaffinggroupallocationshistoryQueryOptions
): Promise<CapacityPlanStaffingGroupMetricChangeHistoryListResponse>;

export interface postWorkforcemanagementBusinessunitCapacityplanningLongtermrequirementsAutomaticbestmethodWeekForecastForceregenerateOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitCapacityplanningLongtermrequirementsAutomaticbestmethodWeekForecastForceregenerate(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekDateId: string,
  forecastId: string,
  options?: postWorkforcemanagementBusinessunitCapacityplanningLongtermrequirementsAutomaticbestmethodWeekForecastForceregenerateOptions
): Promise<LongTermRequirementsResponse>;

export interface postWorkforcemanagementBusinessunitCapacityplansOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitCapacityplans(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: CapacityPlanRequest,
  options?: postWorkforcemanagementBusinessunitCapacityplansOptions
): Promise<CapacityPlanResponse>;

export interface postWorkforcemanagementBusinessunitCapacityplansBulkRemoveOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitCapacityplansBulkRemove(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: CapacityPlanDeleteRequest,
  options?: postWorkforcemanagementBusinessunitCapacityplansBulkRemoveOptions
): Promise<void>;

export interface postWorkforcemanagementBusinessunitCapacityplansForecastUploadurlsOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitCapacityplansForecastUploadurls(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: CapacityPlanForecastImportUploadRequest,
  options?: postWorkforcemanagementBusinessunitCapacityplansForecastUploadurlsOptions
): Promise<CapacityPlanForecastImportUploadResponse>;

export interface postWorkforcemanagementBusinessunitDecisionmetricsUpdateOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitDecisionmetricsUpdate(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: DecisionMetricsUpdateJobRequest,
  options?: postWorkforcemanagementBusinessunitDecisionmetricsUpdateOptions
): Promise<DecisionMetricsUpdateJobResponse>;

export interface postWorkforcemanagementBusinessunitDecisionmetricsUpdateUploadurlOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitDecisionmetricsUpdateUploadurl(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: UploadUrlRequestBody,
  options?: postWorkforcemanagementBusinessunitDecisionmetricsUpdateUploadurlOptions
): Promise<DecisionMetricsUploadResponse>;

export interface postWorkforcemanagementBusinessunitIntradayOptions {
  forceAsync?: boolean;
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitIntraday(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: IntradayPlanningGroupRequest,
  options?: postWorkforcemanagementBusinessunitIntradayOptions
): Promise<AsyncIntradayResponse>;

export interface postWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportForecastJobsOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportForecastJobs(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: AggregatedExportJobRequest,
  options?: postWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportForecastJobsOptions
): Promise<AggregatedSessionExportJobResponse>;

export interface postWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportHistoricalJobsOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportHistoricalJobs(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: AggregatedExportJobRequest,
  options?: postWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportHistoricalJobsOptions
): Promise<AggregatedHistoricalExportJobResponse>;

export interface postWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportSnapshotJobsOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportSnapshotJobs(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: AggregatedExportSnapshotJobRequest,
  options?: postWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportSnapshotJobsOptions
): Promise<AggregatedSnapshotExportJobResponse>;

export interface postWorkforcemanagementBusinessunitOpportunitiesBulkAddOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitOpportunitiesBulkAdd(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: BulkAddOpportunitiesRequest,
  options?: postWorkforcemanagementBusinessunitOpportunitiesBulkAddOptions
): Promise<BulkAddOpportunitiesResponse>;

export interface postWorkforcemanagementBusinessunitOpportunitiesBulkPublishOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitOpportunitiesBulkPublish(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: BulkOpportunitiesRequest,
  options?: postWorkforcemanagementBusinessunitOpportunitiesBulkPublishOptions
): Promise<BulkPublishOpportunitiesResponse>;

export interface postWorkforcemanagementBusinessunitOpportunitiesBulkRemoveOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitOpportunitiesBulkRemove(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: BulkOpportunitiesRequest,
  options?: postWorkforcemanagementBusinessunitOpportunitiesBulkRemoveOptions
): Promise<BulkRemoveOpportunitiesResponse>;

export interface postWorkforcemanagementBusinessunitOpportunitiesBulkStatusesUpdateOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitOpportunitiesBulkStatusesUpdate(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: BulkOpportunitiesStatusUpdateRequest,
  options?: postWorkforcemanagementBusinessunitOpportunitiesBulkStatusesUpdateOptions
): Promise<BulkOpportunitiesStatusUpdateResponse>;

export interface postWorkforcemanagementBusinessunitOpportunitiesEnrollmentsBulkStatusesUpdateOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitOpportunitiesEnrollmentsBulkStatusesUpdate(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: BulkOpportunityEnrollmentsStatusUpdateRequest,
  options?: postWorkforcemanagementBusinessunitOpportunitiesEnrollmentsBulkStatusesUpdateOptions
): Promise<BulkUpdateOpportunityEnrollmentsStatusResponse>;

export interface postWorkforcemanagementBusinessunitOpportunitiesEnrollmentsQueryOptions {
  expand?: string;
  forceDownloadService?: boolean;
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitOpportunitiesEnrollmentsQuery(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: QueryOpportunityEnrollmentsRequest,
  options?: postWorkforcemanagementBusinessunitOpportunitiesEnrollmentsQueryOptions
): Promise<QueryOpportunityEnrollmentsResponse>;

export interface postWorkforcemanagementBusinessunitOpportunitiesExternalactivitiesQueryOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitOpportunitiesExternalactivitiesQuery(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: BulkOpportunitiesExternalActivitiesRequest,
  options?: postWorkforcemanagementBusinessunitOpportunitiesExternalactivitiesQueryOptions
): Promise<QueryExternalActivityOpportunitiesResponse>;

export interface postWorkforcemanagementBusinessunitOpportunitiesQueryOptions {
  forceDownloadService?: boolean;
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitOpportunitiesQuery(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: QueryOpportunitiesRequest,
  options?: postWorkforcemanagementBusinessunitOpportunitiesQueryOptions
): Promise<QueryOpportunitiesResponse>;

export interface postWorkforcemanagementBusinessunitPlanninggroupsOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitPlanninggroups(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: CreatePlanningGroupRequest,
  options?: postWorkforcemanagementBusinessunitPlanninggroupsOptions
): Promise<PlanningGroup>;

export interface postWorkforcemanagementBusinessunitSchedulebidCopyOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitSchedulebidCopy(
  client: GenesysPKCEClient,
  businessUnitId: string,
  bidId: string,
  body: CopyScheduleBid,
  options?: postWorkforcemanagementBusinessunitSchedulebidCopyOptions
): Promise<ScheduleBid>;

export interface postWorkforcemanagementBusinessunitSchedulebidGroupsOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitSchedulebidGroups(
  client: GenesysPKCEClient,
  businessUnitId: string,
  bidId: string,
  body: ScheduleBidGroupCreate,
  options?: postWorkforcemanagementBusinessunitSchedulebidGroupsOptions
): Promise<ScheduleBidGroupResponse>;

export interface postWorkforcemanagementBusinessunitSchedulebidsOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitSchedulebids(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: CreateScheduleBid,
  options?: postWorkforcemanagementBusinessunitSchedulebidsOptions
): Promise<ScheduleBid>;

export interface postWorkforcemanagementBusinessunitSchedulebidsEffectiveschedulesetsOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitSchedulebidsEffectiveschedulesets(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: QueryEffectiveScheduleSetsRequest,
  options?: postWorkforcemanagementBusinessunitSchedulebidsEffectiveschedulesetsOptions
): Promise<AgentsEffectiveScheduleSetResponse>;

export interface postWorkforcemanagementBusinessunitServicegoaltemplatesOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitServicegoaltemplates(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: CreateServiceGoalTemplate,
  options?: postWorkforcemanagementBusinessunitServicegoaltemplatesOptions
): Promise<ServiceGoalTemplate>;

export interface postWorkforcemanagementBusinessunitShifttradingTradesEvaluateJobsOptions {
  forceAsync?: boolean;
  forceDownloadService?: boolean;
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitShifttradingTradesEvaluateJobs(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: EvaluateShiftTradeListJobRequest,
  options?: postWorkforcemanagementBusinessunitShifttradingTradesEvaluateJobsOptions
): Promise<ShiftTradeEvaluateTradesBuJobResponse>;

export interface postWorkforcemanagementBusinessunitShifttradingTradesQueryJobsOptions {
  forceAsync?: boolean;
  forceDownloadService?: boolean;
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitShifttradingTradesQueryJobs(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: QueryShiftTradeListJobRequest,
  options?: postWorkforcemanagementBusinessunitShifttradingTradesQueryJobsOptions
): Promise<ShiftTradeQueryTradesBuJobResponse>;

export interface postWorkforcemanagementBusinessunitShifttradingTradesStateBulkJobsOptions {
  forceAsync?: boolean;
  forceDownloadService?: boolean;
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitShifttradingTradesStateBulkJobs(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: BulkUpdateShiftTradeListJobRequest,
  options?: postWorkforcemanagementBusinessunitShifttradingTradesStateBulkJobsOptions
): Promise<ShiftTradeBulkUpdateTradeStateBuJobResponse>;

export interface postWorkforcemanagementBusinessunitShifttradingUnmatchedSearchJobsOptions {
  forceAsync?: boolean;
  forceDownloadService?: boolean;
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitShifttradingUnmatchedSearchJobs(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: SearchUnmatchedShiftTradeListJobRequest,
  options?: postWorkforcemanagementBusinessunitShifttradingUnmatchedSearchJobsOptions
): Promise<ShiftTradeSearchUnmatchedTradesBuJobResponse>;

export interface postWorkforcemanagementBusinessunitShifttradingWeeksSummaryJobsOptions {
  forceAsync?: boolean;
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitShifttradingWeeksSummaryJobs(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: QueryWeekSummaryListJobRequest,
  options?: postWorkforcemanagementBusinessunitShifttradingWeeksSummaryJobsOptions
): Promise<ShiftTradeQueryWeekSummariesBuJobResponse>;

export interface postWorkforcemanagementBusinessunitStaffinggroupsOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitStaffinggroups(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: CreateStaffingGroupRequest,
  options?: postWorkforcemanagementBusinessunitStaffinggroupsOptions
): Promise<StaffingGroupResponse>;

export interface postWorkforcemanagementBusinessunitStaffinggroupsPlanninggroupsQueryOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitStaffinggroupsPlanninggroupsQuery(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: QueryPlanningGroupToStaffingGroupsRequest,
  options?: postWorkforcemanagementBusinessunitStaffinggroupsPlanninggroupsQueryOptions
): Promise<PlanningGroupToStaffingGroupsListing>;

export interface postWorkforcemanagementBusinessunitStaffinggroupsQueryOptions {
  forceDownloadService?: boolean;
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitStaffinggroupsQuery(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: QueryUserStaffingGroupListRequest,
  options?: postWorkforcemanagementBusinessunitStaffinggroupsQueryOptions
): Promise<UserStaffingGroupListing>;

export interface postWorkforcemanagementBusinessunitTimeofflimitGranularityconversionOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitTimeofflimitGranularityconversion(
  client: GenesysPKCEClient,
  businessUnitId: string,
  timeOffLimitId: string,
  body: BuConvertTimeOffLimitGranularityJobRequest,
  options?: postWorkforcemanagementBusinessunitTimeofflimitGranularityconversionOptions
): Promise<BuConvertTimeOffLimitGranularityJobResponse>;

export interface postWorkforcemanagementBusinessunitTimeofflimitValuesImportOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitTimeofflimitValuesImport(
  client: GenesysPKCEClient,
  businessUnitId: string,
  timeOffLimitId: string,
  body: BuImportTimeOffLimitValuesRequest,
  options?: postWorkforcemanagementBusinessunitTimeofflimitValuesImportOptions
): Promise<BuTimeOffLimitResponse>;

export interface postWorkforcemanagementBusinessunitTimeofflimitValuesImportUploadurlOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitTimeofflimitValuesImportUploadurl(
  client: GenesysPKCEClient,
  businessUnitId: string,
  timeOffLimitId: string,
  body: BuTimeOffLimitValuesImportUploadUrlRequest,
  options?: postWorkforcemanagementBusinessunitTimeofflimitValuesImportUploadurlOptions
): Promise<BuImportTimeOffLimitValuesUploadResponse>;

export interface postWorkforcemanagementBusinessunitTimeofflimitValuesQueryOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitTimeofflimitValuesQuery(
  client: GenesysPKCEClient,
  businessUnitId: string,
  timeOffLimitId: string,
  body: QueryTimeOffLimitValuesForGranularityRequest,
  options?: postWorkforcemanagementBusinessunitTimeofflimitValuesQueryOptions
): Promise<BuTimeOffLimitValuesForGranularityResponse>;

export interface postWorkforcemanagementBusinessunitTimeofflimitsOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitTimeofflimits(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: BuCreateTimeOffLimitRequest,
  options?: postWorkforcemanagementBusinessunitTimeofflimitsOptions
): Promise<BuTimeOffLimitResponse>;

export interface postWorkforcemanagementBusinessunitTimeofflimitsValuesQueryOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function postWorkforcemanagementBusinessunitTimeofflimitsValuesQuery(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: QueryTimeOffLimitValuesRequest,
  options?: postWorkforcemanagementBusinessunitTimeofflimitsValuesQueryOptions
): Promise<BuTimeOffLimitValuesResponse>;

export interface postWorkforcemanagementBusinessunitTimeoffplansOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitTimeoffplans(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: BuCreateTimeOffPlanRequest,
  options?: postWorkforcemanagementBusinessunitTimeoffplansOptions
): Promise<BuTimeOffPlanResponse>;

export interface postWorkforcemanagementBusinessunitUnavailabletimesSchedulesQueryOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitUnavailabletimesSchedulesQuery(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: QueryAgentScheduleUnavailableTimesRequest,
  options?: postWorkforcemanagementBusinessunitUnavailabletimesSchedulesQueryOptions
): Promise<QueryAgentScheduleUnavailableTimesResponse>;

export interface postWorkforcemanagementBusinessunitUnavailabletimesSettingsQueryOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitUnavailabletimesSettingsQuery(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: QueryAvailabilityManagementUnitsSettingsRequest,
  options?: postWorkforcemanagementBusinessunitUnavailabletimesSettingsQueryOptions
): Promise<QueryAvailabilityManagementUnitsSettingsResponse>;

export interface postWorkforcemanagementBusinessunitWeekScheduleAgentschedulesQueryOptions {
  forceAsync?: boolean;
  forceDownloadService?: boolean;
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitWeekScheduleAgentschedulesQuery(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekId: string,
  scheduleId: string,
  body: BuQueryAgentSchedulesRequest,
  options?: postWorkforcemanagementBusinessunitWeekScheduleAgentschedulesQueryOptions
): Promise<BuAsyncAgentSchedulesQueryResponse>;

export interface postWorkforcemanagementBusinessunitWeekScheduleCopyOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitWeekScheduleCopy(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekId: string,
  scheduleId: string,
  body: BuCopyScheduleRequest,
  options?: postWorkforcemanagementBusinessunitWeekScheduleCopyOptions
): Promise<BuAsyncScheduleResponse>;

export interface postWorkforcemanagementBusinessunitWeekSchedulePerformancepredictionsRecalculationsOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitWeekSchedulePerformancepredictionsRecalculations(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekId: string,
  scheduleId: string,
  body: WfmProcessUploadRequest,
  options?: postWorkforcemanagementBusinessunitWeekSchedulePerformancepredictionsRecalculationsOptions
): Promise<PerformancePredictionRecalculationResponse>;

export interface postWorkforcemanagementBusinessunitWeekSchedulePerformancepredictionsRecalculationsUploadurlOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitWeekSchedulePerformancepredictionsRecalculationsUploadurl(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekId: string,
  scheduleId: string,
  body: UploadUrlRequestBody,
  options?: postWorkforcemanagementBusinessunitWeekSchedulePerformancepredictionsRecalculationsUploadurlOptions
): Promise<PerformancePredictionRecalculationUploadResponse>;

export interface postWorkforcemanagementBusinessunitWeekScheduleRescheduleOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitWeekScheduleReschedule(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekId: string,
  scheduleId: string,
  body: BuRescheduleRequest,
  options?: postWorkforcemanagementBusinessunitWeekScheduleRescheduleOptions
): Promise<BuAsyncScheduleRunResponse>;

export interface postWorkforcemanagementBusinessunitWeekScheduleUpdateOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitWeekScheduleUpdate(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekId: string,
  scheduleId: string,
  body: ProcessScheduleUpdateUploadRequest,
  options?: postWorkforcemanagementBusinessunitWeekScheduleUpdateOptions
): Promise<BuAsyncScheduleResponse>;

export interface postWorkforcemanagementBusinessunitWeekScheduleUpdateUploadurlOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitWeekScheduleUpdateUploadurl(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekId: string,
  scheduleId: string,
  body: UploadUrlRequestBody,
  options?: postWorkforcemanagementBusinessunitWeekScheduleUpdateUploadurlOptions
): Promise<UpdateScheduleUploadResponse>;

export interface postWorkforcemanagementBusinessunitWeekSchedulesOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitWeekSchedules(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekId: string,
  body: BuCreateBlankScheduleRequest,
  options?: postWorkforcemanagementBusinessunitWeekSchedulesOptions
): Promise<BuScheduleMetadata>;

export interface postWorkforcemanagementBusinessunitWeekSchedulesGenerateOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitWeekSchedulesGenerate(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekId: string,
  body: BuGenerateScheduleRequest,
  options?: postWorkforcemanagementBusinessunitWeekSchedulesGenerateOptions
): Promise<BuAsyncScheduleRunResponse>;

export interface postWorkforcemanagementBusinessunitWeekSchedulesImportOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitWeekSchedulesImport(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekId: string,
  body: WfmProcessUploadRequest,
  options?: postWorkforcemanagementBusinessunitWeekSchedulesImportOptions
): Promise<ScheduleUploadProcessingResponse>;

export interface postWorkforcemanagementBusinessunitWeekSchedulesImportUploadurlOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitWeekSchedulesImportUploadurl(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekId: string,
  body: UploadUrlRequestBody,
  options?: postWorkforcemanagementBusinessunitWeekSchedulesImportUploadurlOptions
): Promise<ImportScheduleUploadResponse>;

export interface postWorkforcemanagementBusinessunitWeekShorttermforecastCopyOptions {
  forceAsync?: boolean;
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitWeekShorttermforecastCopy(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekDateId: string,
  forecastId: string,
  body: CopyBuForecastRequest,
  options?: postWorkforcemanagementBusinessunitWeekShorttermforecastCopyOptions
): Promise<AsyncForecastOperationResult>;

export interface postWorkforcemanagementBusinessunitWeekShorttermforecastsGenerateOptions {
  forceAsync?: boolean;
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitWeekShorttermforecastsGenerate(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekDateId: string,
  body: GenerateBuForecastRequest,
  options?: postWorkforcemanagementBusinessunitWeekShorttermforecastsGenerateOptions
): Promise<AsyncForecastOperationResult>;

export interface postWorkforcemanagementBusinessunitWeekShorttermforecastsImportOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitWeekShorttermforecastsImport(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekDateId: string,
  body: WfmProcessUploadRequest,
  options?: postWorkforcemanagementBusinessunitWeekShorttermforecastsImportOptions
): Promise<ImportForecastResponse>;

export interface postWorkforcemanagementBusinessunitWeekShorttermforecastsImportUploadurlOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitWeekShorttermforecastsImportUploadurl(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekDateId: string,
  body: UploadUrlRequestBody,
  options?: postWorkforcemanagementBusinessunitWeekShorttermforecastsImportUploadurlOptions
): Promise<ImportForecastUploadResponse>;

export interface postWorkforcemanagementBusinessunitWorkplanbidCopyOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitWorkplanbidCopy(
  client: GenesysPKCEClient,
  businessUnitId: string,
  bidId: string,
  body: CopyWorkPlanBid,
  options?: postWorkforcemanagementBusinessunitWorkplanbidCopyOptions
): Promise<WorkPlanBid>;

export interface postWorkforcemanagementBusinessunitWorkplanbidGroupsOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitWorkplanbidGroups(
  client: GenesysPKCEClient,
  businessUnitId: string,
  bidId: string,
  body: WorkPlanBidGroupCreate,
  options?: postWorkforcemanagementBusinessunitWorkplanbidGroupsOptions
): Promise<WorkPlanBidGroupResponse>;

export interface postWorkforcemanagementBusinessunitWorkplanbidsOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunitWorkplanbids(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: CreateWorkPlanBid,
  options?: postWorkforcemanagementBusinessunitWorkplanbidsOptions
): Promise<WorkPlanBid>;

export interface postWorkforcemanagementBusinessunitsOptions {
  includeSchedulingDefaultMessageSeverities?: boolean;
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementBusinessunits(
  client: GenesysPKCEClient,
  body: CreateBusinessUnitRequest,
  options?: postWorkforcemanagementBusinessunitsOptions
): Promise<BusinessUnitResponse>;

export interface postWorkforcemanagementCalendarUrlIcsOptions {
  language?: string;
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementCalendarUrlIcs(
  client: GenesysPKCEClient,
  options?: postWorkforcemanagementCalendarUrlIcsOptions
): Promise<CalendarUrlResponse>;

export interface postWorkforcemanagementHistoricaldataBulkRemoveJobsOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementHistoricaldataBulkRemoveJobs(
  client: GenesysPKCEClient,
  body: HistoricalImportDeleteFilesJobRequest,
  options?: postWorkforcemanagementHistoricaldataBulkRemoveJobsOptions
): Promise<HistoricalImportDeleteFilesJobResponse>;

export interface postWorkforcemanagementHistoricaldataValidateOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementHistoricaldataValidate(
  client: GenesysPKCEClient,
  body: ValidationServiceRequest,
  options?: postWorkforcemanagementHistoricaldataValidateOptions
): Promise<ValidationServiceAsyncResponse>;

export interface postWorkforcemanagementIntegrationsHriTimeofftypesJobsOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementIntegrationsHriTimeofftypesJobs(
  client: GenesysPKCEClient,
  hrisIntegrationId: string,
  options?: postWorkforcemanagementIntegrationsHriTimeofftypesJobsOptions
): Promise<HrisTimeOffTypesResponse>;

export interface postWorkforcemanagementManagementunitAgentsWorkplansQueryOptions {
  forceDownloadService?: boolean;
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementManagementunitAgentsWorkplansQuery(
  client: GenesysPKCEClient,
  managementUnitId: string,
  body: GetAgentsWorkPlansRequest,
  options?: postWorkforcemanagementManagementunitAgentsWorkplansQueryOptions
): Promise<AgentsWorkPlansResponse>;

export interface postWorkforcemanagementManagementunitAgentschedulesSearchOptions {
  forceAsync?: boolean;
  forceDownloadService?: boolean;
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementManagementunitAgentschedulesSearch(
  client: GenesysPKCEClient,
  managementUnitId: string,
  body: BuSearchAgentSchedulesRequest,
  options?: postWorkforcemanagementManagementunitAgentschedulesSearchOptions
): Promise<BuAsyncAgentSchedulesSearchResponse>;

export interface postWorkforcemanagementManagementunitHistoricaladherencequeryOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementManagementunitHistoricaladherencequery(
  client: GenesysPKCEClient,
  managementUnitId: string,
  body: WfmHistoricalAdherenceQuery,
  options?: postWorkforcemanagementManagementunitHistoricaladherencequeryOptions
): Promise<WfmHistoricalAdherenceResponse>;

export interface postWorkforcemanagementManagementunitMoveOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementManagementunitMove(
  client: GenesysPKCEClient,
  managementUnitId: string,
  body: MoveManagementUnitRequest,
  options?: postWorkforcemanagementManagementunitMoveOptions
): Promise<MoveManagementUnitResponse>;

export interface postWorkforcemanagementManagementunitSchedulesSearchOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function postWorkforcemanagementManagementunitSchedulesSearch(
  client: GenesysPKCEClient,
  managementUnitId: string,
  body: UserListScheduleRequestBody,
  options?: postWorkforcemanagementManagementunitSchedulesSearchOptions
): Promise<UserScheduleContainer>;

export interface postWorkforcemanagementManagementunitShrinkageJobsOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementManagementunitShrinkageJobs(
  client: GenesysPKCEClient,
  managementUnitId: string,
  body: WfmHistoricalShrinkageRequest,
  options?: postWorkforcemanagementManagementunitShrinkageJobsOptions
): Promise<WfmHistoricalShrinkageResponse>;

export interface postWorkforcemanagementManagementunitTimeofflimitsOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function postWorkforcemanagementManagementunitTimeofflimits(
  client: GenesysPKCEClient,
  managementUnitId: string,
  body: CreateTimeOffLimitRequest,
  options?: postWorkforcemanagementManagementunitTimeofflimitsOptions
): Promise<TimeOffLimit>;

export interface postWorkforcemanagementManagementunitTimeofflimitsValuesQueryOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function postWorkforcemanagementManagementunitTimeofflimitsValuesQuery(
  client: GenesysPKCEClient,
  managementUnitId: string,
  body: QueryTimeOffLimitValuesRequest,
  options?: postWorkforcemanagementManagementunitTimeofflimitsValuesQueryOptions
): Promise<QueryTimeOffLimitValuesResponse>;

export interface postWorkforcemanagementManagementunitTimeoffplansOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function postWorkforcemanagementManagementunitTimeoffplans(
  client: GenesysPKCEClient,
  managementUnitId: string,
  body: CreateTimeOffPlanRequest,
  options?: postWorkforcemanagementManagementunitTimeoffplansOptions
): Promise<TimeOffPlan>;

export interface postWorkforcemanagementManagementunitTimeoffrequestsOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementManagementunitTimeoffrequests(
  client: GenesysPKCEClient,
  managementUnitId: string,
  body: CreateAdminTimeOffRequest,
  options?: postWorkforcemanagementManagementunitTimeoffrequestsOptions
): Promise<TimeOffRequestList>;

export interface postWorkforcemanagementManagementunitTimeoffrequestsEvaluateJobsOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementManagementunitTimeoffrequestsEvaluateJobs(
  client: GenesysPKCEClient,
  managementUnitId: string,
  body: EvaluateTimeOffRequest,
  options?: postWorkforcemanagementManagementunitTimeoffrequestsEvaluateJobsOptions
): Promise<EvaluateTimeOffJobResponse>;

export interface postWorkforcemanagementManagementunitTimeoffrequestsIntegrationstatusQueryOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementManagementunitTimeoffrequestsIntegrationstatusQuery(
  client: GenesysPKCEClient,
  managementUnitId: string,
  body: QueryTimeOffIntegrationStatusRequest,
  options?: postWorkforcemanagementManagementunitTimeoffrequestsIntegrationstatusQueryOptions
): Promise<UserTimeOffIntegrationStatusResponseListing>;

export interface postWorkforcemanagementManagementunitTimeoffrequestsQueryOptions {
  forceDownloadService?: boolean;
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementManagementunitTimeoffrequestsQuery(
  client: GenesysPKCEClient,
  managementUnitId: string,
  body: TimeOffRequestQueryBody,
  options?: postWorkforcemanagementManagementunitTimeoffrequestsQueryOptions
): Promise<TimeOffRequestListing>;

export interface postWorkforcemanagementManagementunitTimeoffrequestsWaitlistpositionsQueryOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementManagementunitTimeoffrequestsWaitlistpositionsQuery(
  client: GenesysPKCEClient,
  managementUnitId: string,
  body: QueryWaitlistPositionsRequest,
  options?: postWorkforcemanagementManagementunitTimeoffrequestsWaitlistpositionsQueryOptions
): Promise<WaitlistPositionListing>;

export interface postWorkforcemanagementManagementunitUserTimeoffbalanceJobsOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementManagementunitUserTimeoffbalanceJobs(
  client: GenesysPKCEClient,
  managementUnitId: string,
  userId: string,
  body: TimeOffBalanceRequest,
  options?: postWorkforcemanagementManagementunitUserTimeoffbalanceJobsOptions
): Promise<TimeOffBalancesResponse>;

export interface postWorkforcemanagementManagementunitUserTimeoffrequestTimeoffbalanceJobsOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementManagementunitUserTimeoffrequestTimeoffbalanceJobs(
  client: GenesysPKCEClient,
  managementUnitId: string,
  userId: string,
  timeOffRequestId: string,
  options?: postWorkforcemanagementManagementunitUserTimeoffrequestTimeoffbalanceJobsOptions
): Promise<TimeOffBalancesResponse>;

export interface postWorkforcemanagementManagementunitUserTimeoffrequestsEstimateOptions {
  includeOnly?: string;
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementManagementunitUserTimeoffrequestsEstimate(
  client: GenesysPKCEClient,
  managementUnitId: string,
  userId: string,
  body: EstimateAvailableTimeOffRequest,
  options?: postWorkforcemanagementManagementunitUserTimeoffrequestsEstimateOptions
): Promise<EstimateAvailableTimeOffResponse>;

export interface postWorkforcemanagementManagementunitWeekShifttradeMatchOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function postWorkforcemanagementManagementunitWeekShifttradeMatch(
  client: GenesysPKCEClient,
  managementUnitId: string,
  weekDateId: string,
  tradeId: string,
  body: MatchShiftTradeRequest,
  options?: postWorkforcemanagementManagementunitWeekShifttradeMatchOptions
): Promise<MatchShiftTradeResponse>;

export interface postWorkforcemanagementManagementunitWeekShifttradesOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function postWorkforcemanagementManagementunitWeekShifttrades(
  client: GenesysPKCEClient,
  managementUnitId: string,
  weekDateId: string,
  body: AddShiftTradeRequest,
  options?: postWorkforcemanagementManagementunitWeekShifttradesOptions
): Promise<ShiftTradeResponse>;

export interface postWorkforcemanagementManagementunitWeekShifttradesSearchOptions {
  forceDownloadService?: boolean;
  signal?: AbortSignal;
}
/** @deprecated */
export declare function postWorkforcemanagementManagementunitWeekShifttradesSearch(
  client: GenesysPKCEClient,
  managementUnitId: string,
  weekDateId: string,
  body: SearchShiftTradesRequest,
  options?: postWorkforcemanagementManagementunitWeekShifttradesSearchOptions
): Promise<SearchShiftTradesResponse>;

export interface postWorkforcemanagementManagementunitWeekShifttradesStateBulkOptions {
  forceAsync?: boolean;
  signal?: AbortSignal;
}
/** @deprecated */
export declare function postWorkforcemanagementManagementunitWeekShifttradesStateBulk(
  client: GenesysPKCEClient,
  managementUnitId: string,
  weekDateId: string,
  body: BulkShiftTradeStateUpdateRequest,
  options?: postWorkforcemanagementManagementunitWeekShifttradesStateBulkOptions
): Promise<BulkUpdateShiftTradeStateResponse>;

export interface postWorkforcemanagementManagementunitWorkplanCopyOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementManagementunitWorkplanCopy(
  client: GenesysPKCEClient,
  managementUnitId: string,
  workPlanId: string,
  body: CopyWorkPlan,
  options?: postWorkforcemanagementManagementunitWorkplanCopyOptions
): Promise<WorkPlan>;

export interface postWorkforcemanagementManagementunitWorkplanValidateOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementManagementunitWorkplanValidate(
  client: GenesysPKCEClient,
  managementUnitId: string,
  workPlanId: string,
  body: WorkPlanValidationRequest,
  options?: postWorkforcemanagementManagementunitWorkplanValidateOptions
): Promise<ValidateWorkPlanResponse>;

export interface postWorkforcemanagementManagementunitWorkplanrotationCopyOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementManagementunitWorkplanrotationCopy(
  client: GenesysPKCEClient,
  managementUnitId: string,
  workPlanRotationId: string,
  body: CopyWorkPlanRotationRequest,
  options?: postWorkforcemanagementManagementunitWorkplanrotationCopyOptions
): Promise<WorkPlanRotationResponse>;

export interface postWorkforcemanagementManagementunitWorkplanrotationsOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementManagementunitWorkplanrotations(
  client: GenesysPKCEClient,
  managementUnitId: string,
  body: AddWorkPlanRotationRequest,
  options?: postWorkforcemanagementManagementunitWorkplanrotationsOptions
): Promise<WorkPlanRotationResponse>;

export interface postWorkforcemanagementManagementunitWorkplansOptions {
  validationMode?: string;
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementManagementunitWorkplans(
  client: GenesysPKCEClient,
  managementUnitId: string,
  body: CreateWorkPlan,
  options?: postWorkforcemanagementManagementunitWorkplansOptions
): Promise<WorkPlan>;

export interface postWorkforcemanagementManagementunitsOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementManagementunits(
  client: GenesysPKCEClient,
  body: CreateManagementUnitApiRequest,
  options?: postWorkforcemanagementManagementunitsOptions
): Promise<ManagementUnit>;

export interface postWorkforcemanagementNotificationsUpdateOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementNotificationsUpdate(
  client: GenesysPKCEClient,
  body: UpdateNotificationsRequest,
  options?: postWorkforcemanagementNotificationsUpdateOptions
): Promise<UpdateNotificationsResponse>;

export interface postWorkforcemanagementSchedulesOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function postWorkforcemanagementSchedules(
  client: GenesysPKCEClient,
  body: CurrentUserScheduleRequestBody,
  options?: postWorkforcemanagementSchedulesOptions
): Promise<UserScheduleContainer>;

export interface postWorkforcemanagementSelfscheduleJobsOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementSelfscheduleJobs(
  client: GenesysPKCEClient,
  body: SelfScheduleJobRequest,
  options?: postWorkforcemanagementSelfscheduleJobsOptions
): Promise<SelfScheduleJob>;

export interface postWorkforcemanagementSelfscheduleOffersJobsOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementSelfscheduleOffersJobs(
  client: GenesysPKCEClient,
  body: SelfScheduleOffersJobRequest,
  options?: postWorkforcemanagementSelfscheduleOffersJobsOptions
): Promise<SelfScheduleOffersJob>;

export interface postWorkforcemanagementShifttradingTradeJobsOptions {
  forceAsync?: boolean;
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementShifttradingTradeJobs(
  client: GenesysPKCEClient,
  tradeId: string,
  body: UpdateShiftTradeJobRequest,
  options?: postWorkforcemanagementShifttradingTradeJobsOptions
): Promise<ShiftTradeUpdateTradeJobResponse>;

export interface postWorkforcemanagementShifttradingTradeMatchJobsOptions {
  forceAsync?: boolean;
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementShifttradingTradeMatchJobs(
  client: GenesysPKCEClient,
  tradeId: string,
  body: MatchShiftTradeJobRequest,
  options?: postWorkforcemanagementShifttradingTradeMatchJobsOptions
): Promise<ShiftTradeMatchTradeJobResponse>;

export interface postWorkforcemanagementShifttradingTradeStateJobsOptions {
  forceAsync?: boolean;
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementShifttradingTradeStateJobs(
  client: GenesysPKCEClient,
  tradeId: string,
  body: UpdateShiftTradeStateJobRequest,
  options?: postWorkforcemanagementShifttradingTradeStateJobsOptions
): Promise<ShiftTradeUpdateTradeStateJobResponse>;

export interface postWorkforcemanagementShifttradingTradesJobsOptions {
  forceAsync?: boolean;
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementShifttradingTradesJobs(
  client: GenesysPKCEClient,
  body: AddShiftTradeJobRequest,
  options?: postWorkforcemanagementShifttradingTradesJobsOptions
): Promise<ShiftTradeAddTradeJobResponse>;

export interface postWorkforcemanagementShifttradingTradesMineQueryJobsOptions {
  forceAsync?: boolean;
  forceDownloadService?: boolean;
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementShifttradingTradesMineQueryJobs(
  client: GenesysPKCEClient,
  body: QueryAgentShiftTradeListJobRequest,
  options?: postWorkforcemanagementShifttradingTradesMineQueryJobsOptions
): Promise<ShiftTradeQueryAgentTradesJobResponse>;

export interface postWorkforcemanagementTeamAdherenceHistoricalOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementTeamAdherenceHistorical(
  client: GenesysPKCEClient,
  teamId: string,
  body: WfmHistoricalAdherenceQueryForTeams,
  options?: postWorkforcemanagementTeamAdherenceHistoricalOptions
): Promise<WfmHistoricalAdherenceResponse>;

export interface postWorkforcemanagementTeamShrinkageJobsOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementTeamShrinkageJobs(
  client: GenesysPKCEClient,
  teamId: string,
  body: WfmHistoricalShrinkageTeamsRequest,
  options?: postWorkforcemanagementTeamShrinkageJobsOptions
): Promise<WfmHistoricalShrinkageResponse>;

export interface postWorkforcemanagementTimeoffbalanceJobsOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementTimeoffbalanceJobs(
  client: GenesysPKCEClient,
  body: TimeOffBalanceRequest,
  options?: postWorkforcemanagementTimeoffbalanceJobsOptions
): Promise<TimeOffBalancesResponse>;

export interface postWorkforcemanagementTimeofflimitsAvailableQueryOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementTimeofflimitsAvailableQuery(
  client: GenesysPKCEClient,
  body: AvailableTimeOffRequest,
  options?: postWorkforcemanagementTimeofflimitsAvailableQueryOptions
): Promise<AvailableTimeOffResponse>;

export interface postWorkforcemanagementTimeoffrequestsOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementTimeoffrequests(
  client: GenesysPKCEClient,
  body: CreateAgentTimeOffRequest,
  options?: postWorkforcemanagementTimeoffrequestsOptions
): Promise<TimeOffRequestResponse>;

export interface postWorkforcemanagementTimeoffrequestsEstimateOptions {
  includeOnly?: string;
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementTimeoffrequestsEstimate(
  client: GenesysPKCEClient,
  body: EstimateAvailableTimeOffRequest,
  options?: postWorkforcemanagementTimeoffrequestsEstimateOptions
): Promise<EstimateAvailableTimeOffResponse>;

export interface postWorkforcemanagementTimeoffrequestsIntegrationstatusQueryOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementTimeoffrequestsIntegrationstatusQuery(
  client: GenesysPKCEClient,
  body: CurrentUserTimeOffIntegrationStatusRequest,
  options?: postWorkforcemanagementTimeoffrequestsIntegrationstatusQueryOptions
): Promise<TimeOffIntegrationStatusResponseListing>;

export interface postWorkforcemanagementUnavailabletimesQueryOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementUnavailabletimesQuery(
  client: GenesysPKCEClient,
  body: QueryAgentUnavailableTimesRequest,
  options?: postWorkforcemanagementUnavailabletimesQueryOptions
): Promise<UnavailableTimeListing>;

export interface postWorkforcemanagementUnavailabletimesValidationJobsOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementUnavailabletimesValidationJobs(
  client: GenesysPKCEClient,
  body: ValidateAgentUnavailableTimesRequest,
  options?: postWorkforcemanagementUnavailabletimesValidationJobsOptions
): Promise<ValidateAgentUnavailableTimesResponse>;

export interface postWorkforcemanagementUsersActivityOptions {
  signal?: AbortSignal;
}
export declare function postWorkforcemanagementUsersActivity(
  client: GenesysPKCEClient,
  body: UsersActivityRequest,
  options?: postWorkforcemanagementUsersActivityOptions
): Promise<UserActivityListing>;

export interface putWorkforcemanagementAgentIntegrationsHrisOptions {
  signal?: AbortSignal;
}
export declare function putWorkforcemanagementAgentIntegrationsHris(
  client: GenesysPKCEClient,
  agentId: string,
  body: AgentIntegrationsRequest,
  options?: putWorkforcemanagementAgentIntegrationsHrisOptions
): Promise<AgentIntegrationsResponse>;

export interface putWorkforcemanagementBusinessunitTimeofflimitValuesOptions {
  signal?: AbortSignal;
}
export declare function putWorkforcemanagementBusinessunitTimeofflimitValues(
  client: GenesysPKCEClient,
  businessUnitId: string,
  timeOffLimitId: string,
  body: BuSetTimeOffLimitValuesRequest,
  options?: putWorkforcemanagementBusinessunitTimeofflimitValuesOptions
): Promise<BuTimeOffLimitResponse>;

export interface putWorkforcemanagementManagementunitTimeofflimitValuesOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function putWorkforcemanagementManagementunitTimeofflimitValues(
  client: GenesysPKCEClient,
  managementUnitId: string,
  timeOffLimitId: string,
  body: SetTimeOffLimitValuesRequest,
  options?: putWorkforcemanagementManagementunitTimeofflimitValuesOptions
): Promise<TimeOffLimit>;

export interface putWorkforcemanagementSchedulebidPreferenceOptions {
  signal?: AbortSignal;
}
export declare function putWorkforcemanagementSchedulebidPreference(
  client: GenesysPKCEClient,
  bidId: string,
  body: UpdateAgentScheduleBiddingPreference,
  options?: putWorkforcemanagementSchedulebidPreferenceOptions
): Promise<AgentScheduleBiddingPreferenceResponse>;

