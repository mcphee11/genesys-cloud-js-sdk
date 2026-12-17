import type { GenesysPKCEClient } from './client.min.js';

export interface ActivityCode {
  /**
   * Whether an agent can select this activity code when creating or editing a time off request. Null if the activity's category is not time off.
   */
  agentTimeOffSelectable?: boolean;
  /**
   * The activity code's category.
   * Allowed values: OnQueueWork, Break, Meal, Meeting, OffQueueWork, TimeOff, Training, Unavailable
   */
  category?: "OnQueueWork" | "Break" | "Meal" | "Meeting" | "OffQueueWork" | "TimeOff" | "Training" | "Unavailable";
  /**
   * Whether an agent is paid while performing this activity
   */
  countsAsPaidTime?: boolean;
  /**
   * Indicates whether or not the activity should be counted as contiguous work time for calculating daily constraints
   */
  countsAsWorkTime?: boolean;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * Whether this activity code is active or has been deleted
   */
  isActive?: boolean;
  /**
   * Whether this is a default activity code
   */
  isDefault?: boolean;
  /**
   * The default length of the activity in minutes
   */
  lengthInMinutes?: number;
  /**
   * Version metadata for the associated management unit's list of activity codes
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * The name of the activity code. Default activity codes will be created with an empty name
   */
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface ActivityCodeContainer {
  /**
   * Map of activity code id to activity code
   */
  activityCodes?: Record<string, ActivityCode>;
  /**
   * Version metadata for the associated management unit's list of activity codes
   */
  metadata: WfmVersionedEntityMetadata;
}

export interface ActivityCodeReference {
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface ActivityCodeStyle {
  /**
   * Background color for the activity code in hex format starting with # followed by 6 hexadecimal characters (0-9, a-f, A-F)
   */
  backgroundColor: string;
  /**
   * Text color theme for the activity code
   * Allowed values: Dark, Light
   */
  textColorTheme: "Dark" | "Light";
}

export interface ActivityCodeSummary {
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  name?: string;
  /**
   * The secondary presences of this activity code.
   */
  secondaryPresences?: SecondaryPresence[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface ActivityCodesReference {
  /**
   * The IDs of activity codes
   */
  ids?: string[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface ActivityPlanAbandonRateImpactOverride {
  /**
   * Allowed abandon rate increase percent, from 0.0 to 100.0
   */
  increaseByPercent: number;
}

export interface ActivityPlanAsaImpactOverride {
  /**
   * Allowed average speed of answer increase percent, from 0.0 to 100.0
   */
  increaseByPercent: number;
}

export interface ActivityPlanDeletionOccurrenceIds {
  /**
   * The occurrence Ids to delete from this activity plan
   */
  ids: string[];
}

export interface ActivityPlanDeletionSessionIds {
  /**
   * The session Ids to delete from this activity plan occurrence
   */
  ids: string[];
}

export interface ActivityPlanDeletionSessionUserIds {
  /**
   * The user Ids to delete from this activity plan session
   */
  ids: string[];
}

export interface ActivityPlanJobException {
  /**
   * The type of error
   * Allowed values: UnscheduledAttendees, SessionsNotDeleted, InvalidUserIds, InvalidFacilitatorId, RuleError, InvalidOccurrence, NoScheduleFound, SessionUsersNotRemoved
   */
  exceptionType: "UnscheduledAttendees" | "SessionsNotDeleted" | "InvalidUserIds" | "InvalidFacilitatorId" | "RuleError" | "InvalidOccurrence" | "NoScheduleFound" | "SessionUsersNotRemoved";
  /**
   * The occurrences in which this error occurred
   */
  occurrences: ActivityPlanOccurrenceReference[];
}

export interface ActivityPlanJobListing {
  entities?: ActivityPlanJobResponse[];
}

export interface ActivityPlanJobResponse {
  /**
   * The activity plan associated with this job
   */
  activityPlan: ActivityPlanStructureWithOccurrenceSessionsUsersReference;
  /**
   * Error details if status == 'Error'. These are errors that caused the job to fail to complete
   */
  error?: ErrorBody;
  /**
   * The list of exceptions that occurred while running this activity plan job. These are exceptions that affect individual occurrences but didn't prevent the job from completing
   */
  exceptions: ActivityPlanJobException[];
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The occurrence associated with this job if type == 'DeleteOccurrence'
   */
  occurrence?: ActivityPlanOccurrenceReference;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the job
   * Allowed values: Processing, Complete, Error
   */
  status: "Processing" | "Complete" | "Error";
  /**
   * The type of the job
   * Allowed values: RunPlan, DeleteActivityPlan, DeleteOccurrence, DeleteOccurrences, DeleteSessions, DeleteSessionUsers, RunOccurrence, CreateSession, EditSession
   */
  type: "RunPlan" | "DeleteActivityPlan" | "DeleteOccurrence" | "DeleteOccurrences" | "DeleteSessions" | "DeleteSessionUsers" | "RunOccurrence" | "CreateSession" | "EditSession";
}

export interface ActivityPlanListItem {
  /**
   * The activity code to which this activity plan applies. Note: It is recommended to load and cache the entire list of activity codes rather than look up individual codes
   */
  activityCode: ActivityCodeReference;
  /**
   * The user who created this activity plan
   */
  createdBy: UserReference;
  /**
   * The date the activity plan was created, in ISO-8601 format
   */
  createdDate: string;
  /**
   * The description of this activity plan
   */
  description: string;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The initial schedule period of the activity plan
   */
  initialSchedulePeriod?: SchedulingPeriodBase;
  /**
   * The last user to run this activity plan
   */
  lastRunBy?: UserReference;
  /**
   * The date on which the activity plan was last manually run, in ISO-8601 format
   */
  lastRunDate?: string;
  /**
   * The management units to which this activity plan applies. Empty list or null means this activity plan applies to all management units in the business unit
   */
  managementUnits?: ManagementUnitReference[];
  /**
   * The last user to modify this activity plan. The id may be 'System' if it was an automated process
   */
  modifiedBy: UserReference;
  /**
   * The date the activity plan was modified, in ISO-8601 format
   */
  modifiedDate: string;
  /**
   * The name of the activity plan
   */
  name: string;
  /**
   * The optimization objective of this activity plan
   * Allowed values: FavorServiceGoals, FavorSchedulingAll
   */
  optimizationObjective: "FavorServiceGoals" | "FavorSchedulingAll";
  /**
   * Recurrence settings for this activity plan
   */
  recurrenceSettings?: RecurrenceSettings;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The state of this activity plan
   * Allowed values: Active, Inactive
   */
  state: "Active" | "Inactive";
  /**
   * The type of the activity plan
   * Allowed values: Individual, Group
   */
  type: "Individual" | "Group";
}

export interface ActivityPlanListing {
  entities?: ActivityPlanListItem[];
}

export interface ActivityPlanOccurrenceListItem {
  /**
   * The index of the affected schedule summary in the schedules list
   */
  affectedScheduleIndexes: number[];
  /**
   * The user who started the job which created this occurrence. The id may be 'System' if it was an automated process
   */
  createdBy: UserReference;
  /**
   * Whether this occurrence is edited
   */
  edited?: boolean;
  /**
   * Whether the run sessions are facilitated
   */
  facilitated: boolean;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The date the associated activity plan was run, in ISO-8601 format
   */
  runDate: string;
  /**
   * The number of attendees that were scheduled for this occurrence
   */
  scheduledAttendeesCount: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The number of sessions that were scheduled
   */
  sessionCount: number;
  /**
   * The dates potentially spanned by the sessions in this occurrence, even if no sessions currently exist
   */
  sessionDateRange: RequiredDateRange;
  /**
   * The number of attendees that were unable to be scheduled for this occurrence
   */
  unscheduledAttendeesCount: number;
  /**
   * The number of violations for this occurrence
   */
  violationCount?: number;
}

export interface ActivityPlanOccurrenceListing {
  entities?: ActivityPlanOccurrenceListItem[];
  /**
   * A list of schedules to which the sessions are attached. Reference this by index to resolve the schedule for a particular session
   */
  schedules: BuScheduleSummary[];
}

export interface ActivityPlanOccurrenceReference {
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface ActivityPlanOccurrenceResponse {
  /**
   * Summaries of the schedules affected by this occurrence
   */
  affectedSchedules: BuScheduleSummary[];
  /**
   * The user who started the job which created this occurrence
   */
  createdBy: UserReference;
  /**
   * Whether this occurrence is edited
   */
  edited?: boolean;
  /**
   * Whether the run sessions are facilitated
   */
  facilitated: boolean;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The date the associated activity plan was run, in ISO-8601 format
   */
  runDate: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The dates potentially spanned by the sessions in this occurrence, even if no sessions currently exist
   */
  sessionDateRange: RequiredDateRange;
  /**
   * The sessions scheduled by the run
   */
  sessions: ActivityPlanOccurrenceSessionWithAttendees[];
  /**
   * The attendees who could not be scheduled for this occurrence
   */
  unscheduledAttendees: ActivityPlanUnscheduledAttendee[];
  /**
   * The violations for this occurrence
   */
  violations?: ActivityPlanOccurrenceViolation[];
}

export interface ActivityPlanOccurrenceSessionWithAttendees {
  /**
   * The attendees associated with this session
   */
  attendees?: UserReference[];
  /**
   * Whether this session is edited
   */
  edited?: boolean;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The violations for this session
   */
  violations?: ActivityPlanSessionViolation[];
}

export interface ActivityPlanOccurrenceSessionsUsersStructureReference {
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The sessions to delete from this activity plan occurrence
   */
  sessions: ActivityPlanSessionStructureReference[];
}

export interface ActivityPlanOccurrenceViolation {
  /**
   * The detail of the violation
   */
  details?: ActivityPlanViolationDetails;
  /**
   * The type of violation for this occurrence
   * Allowed values: MaxSessions, MaxSimultaneousSessions, MinimumOccurrenceTime, RecurrenceEnds
   */
  type: "MaxSessions" | "MaxSimultaneousSessions" | "MinimumOccurrenceTime" | "RecurrenceEnds";
}

export interface ActivityPlanOccurrencesDeletionJobResponse {
  /**
   * The activity plan associated with this job
   */
  activityPlan: ActivityPlanStructureWithOccurrencesReference;
  /**
   * Error details if status == 'Error'. These are errors that caused the job to fail to complete
   */
  error?: ErrorBody;
  /**
   * The list of exceptions that occurred while running this activity plan job. These are exceptions that affect individual occurrences but didn't prevent the job from completing
   */
  exceptions: ActivityPlanJobException[];
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the job
   * Allowed values: Processing, Complete, Error
   */
  status: "Processing" | "Complete" | "Error";
}

export interface ActivityPlanReference {
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface ActivityPlanResponse {
  /**
   * The activity code associated with this activity plan. It is recommended to load and cache the entire list of activity codes rather than look up individual codes
   */
  activityCode: ActivityCodeReference;
  /**
   * Attendee search rule for this activity plan
   */
  attendeesSearchRule?: UserSearchRule;
  /**
   * Whether the activity should count as paid time
   */
  countsAsPaidTime: boolean;
  /**
   * The user who created this activity plan
   */
  createdBy: UserReference;
  /**
   * The date the activity plan was created, in ISO-8601 format
   */
  createdDate: string;
  /**
   * The description of this activity plan
   */
  description: string;
  /**
   * Whether the sessions created by this activity plan should be facilitated
   */
  facilitated: boolean;
  /**
   * Facilitator search rule for this activity plan
   */
  facilitatorsSearchRule?: UserSearchRule;
  /**
   * Fixed availability configuration for this activity plan
   */
  fixedAvailability?: FixedAvailability[];
  /**
   * Group settings for this activity plan
   */
  groupSettings?: GroupSettings;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The initial schedule period of the activity plan
   */
  initialSchedulePeriod: SchedulingPeriod;
  /**
   * The last user to run this activity plan
   */
  lastRunBy?: UserReference;
  /**
   * The date on which the activity plan was last manually run, in ISO-8601 format
   */
  lastRunDate?: string;
  /**
   * The length of the activity in minutes
   */
  lengthMinutes: number;
  /**
   * The management units to which this activity plan applies. Empty list or null means this activity plan applies to the entire business unit
   */
  managementUnits?: ManagementUnitReference[];
  /**
   * The last user to modify this activity plan. The id may be 'System' if it was an automated process
   */
  modifiedBy: UserReference;
  /**
   * The date the activity plan was modified, in ISO-8601 format
   */
  modifiedDate: string;
  /**
   * The name of the activity plan
   */
  name: string;
  /**
   * The optimization objective of this activity plan
   * Allowed values: FavorServiceGoals, FavorSchedulingAll
   */
  optimizationObjective: "FavorServiceGoals" | "FavorSchedulingAll";
  /**
   * Recurrence settings for this activity plan
   */
  recurrenceSettings?: RecurrenceSettings;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Allowable service goal impact override settings for this activity plan
   */
  serviceGoalImpactOverrides?: ActivityPlanServiceGoalImpactOverrides;
  /**
   * The valid start times available when scheduling sessions
   */
  startTimeIncrementMinutes?: number;
  /**
   * The state of this activity plan
   * Allowed values: Active, Inactive
   */
  state: "Active" | "Inactive";
  /**
   * Transition time in minutes between facilitated sessions
   */
  transitionTimeMinutes: number;
  /**
   * The type of the activity plan
   * Allowed values: Individual, Group
   */
  type: "Individual" | "Group";
}

export interface ActivityPlanRunJobResponse {
  /**
   * The activity plan associated with this job
   */
  activityPlan: ActivityPlanReference;
  /**
   * Error details if status == 'Error'. These are errors that caused the job to fail to complete
   */
  error?: ErrorBody;
  /**
   * The list of exceptions that occurred while running this activity plan job. These are exceptions that affect individual occurrences but didn't prevent the job from completing
   */
  exceptions: ActivityPlanJobException[];
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the job
   * Allowed values: Processing, Complete, Error
   */
  status: "Processing" | "Complete" | "Error";
}

export interface ActivityPlanServiceGoalImpactOverrides {
  /**
   * Abandon rate service goal override for the associated activity plan
   */
  abandonRate: ActivityPlanAbandonRateImpactOverride;
  /**
   * Average speed of answer service goal override for the associated activity plan
   */
  averageSpeedOfAnswer: ActivityPlanAsaImpactOverride;
  /**
   * Service level goal override for the associated activity plan
   */
  serviceLevel: ActivityPlanServiceLevelImpactOverride;
}

export interface ActivityPlanServiceLevelImpactOverride {
  /**
   * Allowed service level decrease percent, from 0.0 to 100.0
   */
  decreaseByPercent: number;
}

export interface ActivityPlanSessionStructureReference {
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The list of users to delete from this session
   */
  users?: UserReference[];
}

export interface ActivityPlanSessionViolation {
  /**
   * The detail of the violation
   */
  details?: ActivityPlanViolationDetails;
  /**
   * The type of violation for this session
   * Allowed values: GroupSizeMin, GroupSizeMax, InitialSchedulePeriod, LengthLong, LengthShort, NoFacilitator, NoAttendees, TransitionTime, OutsideSessionAvailability, AttendeesRule, FacilitatorsRule, IncorrectActivityCode, OutsideOccurrence, FacilitatorNoSchedule, IncorrectCountsAsPaidTime
   */
  type: string;
}

export interface ActivityPlanStructureWithOccurrenceSessionsUsersReference {
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The occurrences to delete from this activity plan
   */
  occurrences: ActivityPlanOccurrenceSessionsUsersStructureReference[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface ActivityPlanStructureWithOccurrencesReference {
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The occurrences to delete from this activity plan
   */
  occurrences: ActivityPlanOccurrenceReference[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface ActivityPlanUnscheduledAttendee {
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

export interface ActivityPlanViolationDetails {
  /**
   * The actual value
   */
  actual: string;
  /**
   * The constraint value
   */
  expected: string;
}

export interface AddAdherenceAdjustmentAdminRequest {
  /**
   * The length of the adherence adjustment in minutes
   */
  lengthMinutes: number;
  /**
   * The ID of the reason code for this adherence adjustment
   */
  reasonCodeId: string;
  /**
   * The start timestamp of the adherence adjustment in ISO-8601 format
   */
  startDate: string;
  /**
   * The status for the adherence adjustment. Defaults to Pending if not specified. Requires the wfm:adherenceAdjustments:edit permission to set to any value besides Pending
   * Allowed values: Approved, Denied, Pending
   */
  status?: "Approved" | "Denied" | "Pending";
  /**
   * Notes provided by the submitter for this adherence adjustment
   */
  submitterNotes?: string;
}

export interface AddAdherenceAdjustmentAgentRequest {
  /**
   * The length of the adherence adjustment in minutes
   */
  lengthMinutes: number;
  /**
   * The ID of the reason code for this adherence adjustment
   */
  reasonCodeId: string;
  /**
   * The start timestamp of the adherence adjustment in ISO-8601 format
   */
  startDate: string;
  /**
   * Notes provided by the submitter for this adherence adjustment
   */
  submitterNotes?: string;
}

export interface AddAdherenceExplanationAdminRequest {
  /**
   * The length of the adherence explanation in minutes
   */
  lengthMinutes: number;
  /**
   * Notes about the adherence explanation
   */
  notes?: string;
  /**
   * The start timestamp of the adherence explanation in ISO-8601 format
   */
  startDate: string;
  /**
   * The status of the adherence explanation
   * Allowed values: Pending, Approved, Denied
   */
  status?: "Pending" | "Approved" | "Denied";
  /**
   * The type of the adherence explanation
   * Allowed values: Late
   */
  type: "Late";
}

export interface AddAdherenceExplanationAgentRequest {
  /**
   * The length of the adherence explanation in minutes
   */
  lengthMinutes: number;
  /**
   * Notes about the adherence explanation
   */
  notes?: string;
  /**
   * The start timestamp of the adherence explanation in ISO-8601 format
   */
  startDate: string;
  /**
   * The type of the adherence explanation
   * Allowed values: Late
   */
  type: "Late";
}

export interface AddOpportunityBody {
  /**
   * The ID of the activity code associated with the opportunity
   */
  activityCodeId: string;
  /**
   * The approval type for enrollments
   * Allowed values: Automatic, Manual
   */
  approvalType: "Automatic" | "Manual";
  /**
   * The maximum capacity (enrollment slots) for this opportunity
   */
  capacity: number;
  /**
   * The deadline date and time for enrollment in the opportunity in ISO-8601 format
   */
  deadlineDate: string;
  /**
   * Additional details describing the purpose or context of this opportunity
   */
  description?: string;
  /**
   * The end date and time of the opportunity in ISO-8601 format
   */
  endDate: string;
  /**
   * The name of the opportunity
   */
  name: string;
  /**
   * The date and time when the opportunity opens for enrollment in ISO-8601 format. If not provided or in the past, it will be automatically updated to the current time when the opportunity is published
   */
  openDate?: string;
  /**
   * The start date and time of the opportunity in ISO-8601 format
   */
  startDate: string;
}

export interface AddShiftTradeJobRequest {
  /**
   * Time frames when the initiating user is willing to accept a shift in exchange. Empty means giving up the shift without taking on another one
   */
  acceptableIntervals?: RequiredDateRange[];
  /**
   * When this shift trade will expire. Date time is represented as an ISO-8601 string
   */
  expirationDate?: string;
  /**
   * The shift that the initiating user wants to give up in this trade
   */
  initiatingShift: InitiatingShiftRequestItem;
  /**
   * Optional note from the initiating user for shift trade review
   */
  reviewNote?: string;
  /**
   * Optional shift trade target, can be used for example for direct user to user trade
   */
  target?: ShiftTradeTargetRequestItem;
}

export interface AddShiftTradeRequest {
  /**
   * The acceptable intervals the initiating user is willing to accept in trade.  Empty indicates the user is giving up the shift. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  acceptableIntervals?: string[];
  /**
   * When this shift trade request should expire. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  expiration?: string;
  /**
   * The ID of the shift that the initiating user wants to give up
   */
  initiatingShiftId: string;
  /**
   * The ID of the user to whom to send the request (for use in direct trade requests)
   */
  receivingUserId?: string;
  /**
   * The ID of the schedule to which the initiating and receiving shifts belong
   */
  scheduleId: string;
}

export interface AddWorkPlanRotationAgentRequest {
  /**
   * The date range to which this agent is effective in the work plan rotation
   */
  dateRange: DateRangeWithOptionalEnd;
  /**
   * Start position of the work plan in the pattern for this agent in the work plan rotation. Position value starts from 0
   */
  position: number;
  /**
   * The ID of an agent in this work plan rotation
   */
  userId: string;
}

export interface AddWorkPlanRotationRequest {
  /**
   * Agents in this work plan rotation
   */
  agents?: AddWorkPlanRotationAgentRequest[];
  /**
   * The date range to which this work plan rotation applies
   */
  dateRange: DateRangeWithOptionalEnd;
  /**
   * Name of this work plan rotation
   */
  name: string;
  /**
   * Pattern with list of work plan IDs that rotate on a weekly basis
   */
  pattern: WorkPlanPatternRequest;
}

export interface AdherenceAdjustment {
  /**
   * The agent to whom this adherence adjustment applies
   */
  agent: UserReference;
  /**
   * The business unit to which the agent belonged when the adherence adjustment was submitted
   */
  businessUnit: BusinessUnitReference;
  /**
   * Indicates if the adherence adjustment is expired
   */
  expired: boolean;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The length of the adherence adjustment in minutes
   */
  lengthMinutes: number;
  /**
   * The management unit to which the agent belonged when the adherence adjustment was submitted
   */
  managementUnit: ManagementUnitReference;
  /**
   * Version metadata for the adherence adjustment
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * The reason code for this adherence adjustment
   */
  reasonCode: AdherenceAdjustmentsReasonCodeReference;
  /**
   * The user who reviewed the adherence adjustment, if applicable. The id may be 'System' if it was an automated process
   */
  reviewedBy?: UserReference;
  /**
   * The date the adherence adjustment was reviewed, if applicable. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  reviewedDate?: string;
  /**
   * Notes provided by the reviewer for this adherence adjustment
   */
  reviewerNotes?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The start timestamp of the adherence adjustment in ISO-8601 format
   */
  startDate: string;
  /**
   * The status of the adherence adjustment
   * Allowed values: Approved, Denied, Pending
   */
  status: "Approved" | "Denied" | "Pending";
  /**
   * Notes provided by the submitter for this adherence adjustment
   */
  submitterNotes?: string;
}

export interface AdherenceAdjustmentsListing {
  entities?: AdherenceAdjustment[];
}

export interface AdherenceAdjustmentsReasonCode {
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * Version metadata for the reason code
   */
  metadata: WfmVersionedEntityMetadata;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The state of the reason code
   * Allowed values: Active, Deleted, Inactive
   */
  state: "Active" | "Deleted" | "Inactive";
}

export interface AdherenceAdjustmentsReasonCodeReference {
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface AdherenceAdjustmentsReasonCodesListing {
  entities?: AdherenceAdjustmentsReasonCode[];
}

export interface AdherenceExplanationAsyncResponse {
  /**
   * A reference to the job that was started by the request
   */
  job?: AdherenceExplanationJobReference;
}

export interface AdherenceExplanationJob {
  /**
   * The adherence explanation added or modified by the job once complete; may be null if status == 'Error'. Used if type is in [ 'AddExplanation', 'UpdateExplanation' ]
   */
  adherenceExplanation?: AdherenceExplanationResponse;
  /**
   * Schema template for deserializing data returned from the downloadUrl. Use if type == 'QueryAgentExplanations'
   */
  agentQueryResponseTemplate?: AdherenceExplanationListingAgentQueryResponse;
  /**
   * Schema template for deserializing data returned from the downloadUrl. Use if type == 'QueryBuExplanations'
   */
  buQueryResponseTemplate?: AdherenceExplanationListingBuQueryResponse;
  /**
   * A URL to fetch results of the job. Only set if status == 'Complete' and type is in [ 'QueryAgentExplanations', 'QueryBuExplanations' ]
   */
  downloadUrl?: string;
  /**
   * Error details if status == 'Error'
   */
  error?: ErrorBody;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the adherence explanation job
   * Allowed values: Processing, Complete, Error
   */
  status?: "Processing" | "Complete" | "Error";
  /**
   * The type of the adherence explanation job
   * Allowed values: AddExplanation, UpdateExplanation, QueryAgentExplanations, QueryBuExplanations
   */
  type?: "AddExplanation" | "UpdateExplanation" | "QueryAgentExplanations" | "QueryBuExplanations";
}

export interface AdherenceExplanationJobReference {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the adherence explanation job
   * Allowed values: Processing, Complete, Error
   */
  status?: "Processing" | "Complete" | "Error";
  /**
   * The type of the adherence explanation job
   * Allowed values: AddExplanation, UpdateExplanation, QueryAgentExplanations, QueryBuExplanations
   */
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
  /**
   * The agent for whom the adherence explanation applies
   */
  agent?: UserReference;
  /**
   * The business unit to which the agent belonged at the time the adherence explanation was submitted
   */
  businessUnit?: BusinessUnitReference;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The length of the adherence explanation in minutes
   */
  lengthMinutes?: number;
  /**
   * The management unit to which the agent belonged at the time the adherence explanation was submitted
   */
  managementUnit?: ManagementUnitReference;
  /**
   * Notes about the adherence explanation
   */
  notes?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The start date of the adherence explanation. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startDate?: string;
  /**
   * The status of the adherence explanation
   * Allowed values: Pending, Approved, Denied
   */
  status?: "Pending" | "Approved" | "Denied";
  /**
   * The type of the adherence explanation
   * Allowed values: Late
   */
  type?: "Late";
}

export interface AdherenceExplanationResponse {
  /**
   * The agent to whom this adherence explanation applies
   */
  agent: UserReference;
  /**
   * The business unit to which the agent belonged at the time the adherence explanation was submitted
   */
  businessUnit: BusinessUnitReference;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The length of the adherence explanation in minutes
   */
  lengthMinutes: number;
  /**
   * The management unit to which the agent belonged at the time the adherence explanation was submitted
   */
  managementUnit: ManagementUnitReference;
  /**
   * Notes about the adherence explanation
   */
  notes?: string;
  /**
   * The user who reviewed the adherence explanation, if applicable. The id may be 'System' if it was an automated process
   */
  reviewedBy?: UserReference;
  /**
   * The timestamp for when the adherence explanation was reviewed, if applicable. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  reviewedDate?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The start timestamp of the adherence explanation in ISO-8601 format
   */
  startDate: string;
  /**
   * The status of the adherence explanation
   * Allowed values: Pending, Approved, Denied
   */
  status: "Pending" | "Approved" | "Denied";
  /**
   * The type of the adherence explanation
   * Allowed values: Late
   */
  type: "Late";
}

export interface AdherenceSettings {
  /**
   * The threshold in seconds for which agents should not be penalized for being momentarily out of adherence
   */
  adherenceExceptionThresholdSeconds?: number;
  /**
   * Target adherence percentage
   */
  adherenceTargetPercent?: number;
  /**
   * Activity categories that should be ignored for adherence purposes
   */
  ignoredActivityCategories?: IgnoredActivityCategories;
  /**
   * Activity code IDs that should be ignored for adherence purposes
   */
  ignoredActivityCodeIds?: IgnoredActivityCodeIds;
  /**
   * Whether to treat all non-on-queue activities as equivalent for adherence purposes
   */
  nonOnQueueActivitiesEquivalent?: boolean;
  /**
   * The threshold in minutes where an alert will be triggered when an agent is considered severely out of adherence
   */
  severeAlertThresholdMinutes?: number;
  /**
   * Whether to track on-queue activities
   */
  trackOnQueueActivity?: boolean;
}

export interface AdminAgentScheduleBidBiddingPreference {
  /**
   * The agent to whom this schedule bid preference applies
   */
  agent: UserReference;
  /**
   * The agent schedule set preferences
   */
  agentScheduleBidPreferencePriorities: AgentScheduleBiddingPreferencePriority[];
  /**
   * The schedule set assigned to the agent by the bid process. This will be set after bid is processed
   */
  assignedScheduleSetId?: string;
  /**
   * The end date of this scheduling set preference relative to the business unit time zone in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  endDate?: string;
  /**
   * The schedule set that overrides the assigned schedule set for the agent
   */
  overriddenScheduleSetId?: string;
  /**
   * The reason the assigned schedule set has been overridden. This must be null if no override schedule is set
   * Allowed values: UnableToBid, ChangeOfCircumstance, NewHire, EmployeeMove
   */
  overrideReason?: "UnableToBid" | "ChangeOfCircumstance" | "NewHire" | "EmployeeMove";
  /**
   * Indicates whether the preference has been submitted
   */
  submitted: boolean;
}

export interface AdminAgentScheduleBidPreferenceResponse {
  /**
   * URL to retrieve results when the response contains a large dataset. If provided, the downloaded data will follow the same schema as the result.
   */
  downloadUrl?: string;
  /**
   * The agents' schedule set preferences
   */
  result?: AdminAgentScheduleSetPreferences;
}

export interface AdminAgentScheduleSetPreferences {
  /**
   * The agents' schedule bidding preferences
   */
  agentsScheduleBidPreferences: AdminAgentScheduleBidBiddingPreference[];
  /**
   * The schedule bid
   */
  bid?: ScheduleBidReference;
  /**
   * The schedule bid group
   */
  bidGroup?: ScheduleBidGroupReference;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface AdminAgentWorkPlanBiddingPreference {
  /**
   * The agent to whom this work plan bidding preference applies
   */
  agent: UserReference;
  /**
   * The work plan assigned to the agent by the bid process
   */
  assignedWorkPlan?: WorkPlanReference;
  /**
   * The work plan that overrides the assigned work plan for the agent
   */
  overriddenWorkPlan?: WorkPlanReference;
  /**
   * The reason why the assigned work plan has been overridden. This must be null without an override work plan
   * Allowed values: UnableToBid, ChangeOfCircumstance, NewHire, EmployeeMove
   */
  overrideReason?: "UnableToBid" | "ChangeOfCircumstance" | "NewHire" | "EmployeeMove";
  /**
   * The agent priorities for the list of work plans. The index of the priorities should match with the list of work plans that belong to bid group. It contains null if priority is not set for the work plan
   */
  priorities?: number[];
  /**
   * Whether the preference is submitted
   */
  submitted: boolean;
}

export interface AdminAgentWorkPlanPreferenceResponse {
  /**
   * The list of agents work plan bidding preferences
   */
  agentWorkPlanBidPreferences: AdminAgentWorkPlanBiddingPreference[];
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The list of work plans that belong to this bid group
   */
  workPlans: WorkPlanReference[];
}

export interface AdminBulkUpdateAlternativeShiftTradeState {
  /**
   * Version metadata for this alternative shift trade
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * The new alternative shift trade state
   * Allowed values: Approved, Denied
   */
  state: "Approved" | "Denied";
  /**
   * The ID of the trade for this alternative shift trade
   */
  tradeId: string;
}

export interface AdminBulkUpdateAlternativeShiftTradeStateRequest {
  entities?: AdminBulkUpdateAlternativeShiftTradeState[];
  /**
   * The ID of the management unit for this alternative shift bulk trade update
   */
  managementUnitId: string;
}

export interface AdminTimeOffRequestPatch {
  /**
   * The ID of the activity code associated with this time off request. Activity code must be of the TimeOff category
   */
  activityCodeId?: string;
  /**
   * The daily duration of this time off request in minutes
   */
  dailyDurationMinutes?: number;
  /**
   * Daily durations for each day of this time off request in minutes
   */
  durationMinutes?: number[];
  /**
   * Earliest start offset in minutes for each full-day request date. Values may be null when time-off estimation is disabled or no estimate is available
   */
  fullDayEarliestStartOffsetMinutes?: ListWrapperInteger;
  /**
   * Latest end offset in minutes for each full-day request date. Values may be null when time-off estimation is disabled or no estimate is available
   */
  fullDayLatestEndOffsetMinutes?: ListWrapperInteger;
  /**
   * A set of dates in yyyy-MM-dd format. Should be interpreted in the management unit's configured time zone
   */
  fullDayManagementUnitDates?: string[];
  /**
   * Version metadata for the time off request
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * Notes about the time off request
   */
  notes?: string;
  /**
   * Whether this is a paid time off request
   */
  paid?: boolean;
  /**
   * A set of start date-times in ISO-8601 format for partial day requests
   */
  partialDayStartDateTimes?: string[];
  /**
   * Payable minutes for each day of this time off request
   */
  payableMinutes?: number[];
  /**
   * The status of this time off request
   * Allowed values: PENDING, APPROVED, DENIED
   */
  status?: "PENDING" | "APPROVED" | "DENIED";
}

export interface AgentAddOpportunityEnrollment {
  /**
   * The ID of the opportunity in which to enroll the agent
   */
  opportunityId: string;
}

export interface AgentAdherenceDayMetrics {
  /**
   * Total duration in seconds for all actually worked activities
   */
  actualLengthSeconds: number;
  /**
   * Total adherence percentage for this user, in the scale of 0 - 100
   */
  adherencePercentage?: number;
  /**
   * Duration of schedule in seconds included for adherence percentage calculation
   */
  adherenceScheduleSeconds: number;
  /**
   * Total actually worked duration in seconds for OnQueue activities
   */
  conformanceActualSeconds?: number;
  /**
   * Total conformance percentage for this user, in the scale of 0 - 100. Conformance percentage can be greater than 100 when the actual on queue time is greater than the scheduled on queue time for the same period.
   */
  conformancePercentage?: number;
  /**
   * Total scheduled duration in seconds for OnQueue activities
   */
  conformanceScheduleSeconds?: number;
  /**
   * Start of day offset in seconds relative to query start time
   */
  dayStartOffsetSeconds: number;
  /**
   * Total number of adherence exceptions for this user
   */
  exceptionCount: number;
  /**
   * Total duration in seconds of adherence exceptions for this user
   */
  exceptionDurationSeconds: number;
  /**
   * The impact duration in seconds of current adherence state for this user
   */
  impactSeconds: number;
  /**
   * Total duration in seconds for all scheduled activities
   */
  scheduleLengthSeconds: number;
}

export interface AgentAdherenceScheduledActivity {
  /**
   * The ID of the activity code from the schedule
   */
  activityCodeId: string;
  /**
   * End offset in seconds relative to query start time
   */
  endOffsetSeconds: number;
  /**
   * Start offset in seconds relative to query start time
   */
  startOffsetSeconds: number;
}

export interface AgentAssignedScheduleSetList {
  /**
   * The shift sets, along with the assigned agents
   */
  agentAssignedShiftSets: AgentAssignedShiftSet[];
}

export interface AgentAssignedShiftSet {
  /**
   * The details of the agents assigned to this shift set
   */
  agents: AssignedAgentDetails[];
  /**
   * The work plan or work plan rotation used for generating the shift set
   */
  effectiveWorkPlan: ShiftSetEffectiveWorkPlan;
  /**
   * The ID of the shift set
   */
  id: string;
  /**
   * The scheduled shifts
   */
  shifts: ScheduleBidScheduledShift[];
}

export interface AgentBidScheduleSetOverrideRequest {
  /**
   * The ID of the agent
   */
  agentId: string;
  /**
   * The reason the assigned schedule set has been overridden. This must be null if no override schedule is set
   * Allowed values: UnableToBid, ChangeOfCircumstance, NewHire, EmployeeMove
   */
  overrideReason?: "UnableToBid" | "ChangeOfCircumstance" | "NewHire" | "EmployeeMove";
  /**
   * If provided, the schedule set overrides the agent's assigned schedule set
   */
  overrideScheduleSetId?: string;
}

export interface AgentBidWorkPlanOverrideRequest {
  /**
   * The ID of agent
   */
  agentId: string;
  /**
   * The reason for overriding the assigned work plan. This must be null if overrideWorkPlanId is not specified
   * Allowed values: UnableToBid, ChangeOfCircumstance, NewHire, EmployeeMove
   */
  overrideReason?: "UnableToBid" | "ChangeOfCircumstance" | "NewHire" | "EmployeeMove";
  /**
   * The ID of the work plan that overrides the assigned work plan for the agent
   */
  overrideWorkPlanId?: string;
}

export interface AgentBulkAddOpportunityEnrollment {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The ID of the opportunity in which the agent was enrolled
   */
  opportunityId: string;
}

export interface AgentBulkAddOpportunityEnrollmentResult {
  /**
   * The enrollment result that was added
   */
  enrollment: AgentBulkAddOpportunityEnrollment;
  /**
   * The error result if the operation failed
   */
  error?: BulkOpportunitiesError;
  /**
   * The status indicating the result of the bulk operation for this item
   * Allowed values: Complete, Error
   */
  status: "Complete" | "Error";
}

export interface AgentBulkAddOpportunityEnrollmentsRequest {
  /**
   * The list of the enrollments to add
   */
  enrollments: AgentAddOpportunityEnrollment[];
}

export interface AgentBulkAddOpportunityEnrollmentsResponse {
  /**
   * The count of failed operations in the bulk request
   */
  errorCount: number;
  /**
   * The result for each requested item
   */
  results: AgentBulkAddOpportunityEnrollmentResult[];
}

export interface AgentBulkStatusUpdateOpportunityEnrollmentsRequest {
  /**
   * The IDs of the enrollments to update
   */
  enrollmentIds: string[];
  /**
   * The status to set for all enrollments specified in this request
   * Allowed values: Withdrawn
   */
  status: "Withdrawn";
}

export interface AgentBulkStatusUpdateOpportunityEnrollmentsResponse {
  /**
   * The count of failed operations in the bulk request
   */
  errorCount: number;
  /**
   * The result for each requested item
   */
  results: BulkOpportunitiesEnrollmentResult[];
}

export interface AgentBusinessUnitOpportunities {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The opportunities for the agent in this business unit
   */
  opportunities: AgentQueryOpportunityResult[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface AgentCountRange {
  /**
   * The maximum value of agent count per work plan
   */
  maximum: number;
  /**
   * The minimum value of agent count per work plan
   */
  minimum: number;
}

export interface AgentEffectiveBid {
  /**
   * This field will always be null. Effective schedule sets are returned through the download URL. The schema is included here for documentation purposes
   */
  downloadTemplate?: AgentAssignedScheduleSetList;
  /**
   * The download URL to fetch the list of schedule sets and the agents assigned to them
   */
  downloadUrl: string;
  /**
   * The effective date of the bid relative to the business unit time zone in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  effectiveDate: string;
  /**
   * The end date of the bid, relative to the business unit time zone in yyyy-MM-dd format. Null denotes an active schedule bid. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  endDate?: string;
  /**
   * The ID of the schedule bid
   */
  id: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface AgentIntegrationAssociationRequest {
  /**
   * The ID of the agent in external system
   */
  agentExternalId: string;
  /**
   * The ID of the integration associated with the agent
   */
  integrationId: string;
  /**
   * Whether agentExternalId should be protected from update by automatic processes
   */
  locked: boolean;
}

export interface AgentIntegrationAssociationResponse {
  /**
   * ID of the agent in external system
   */
  agentExternalId: string;
  /**
   * The integration associated with the agent
   */
  integration: WfmIntegrationReference;
  /**
   * Whether agentExternalId should be protected from update by automatic processes
   */
  locked: boolean;
}

export interface AgentIntegrationsRequest {
  /**
   * The list of integrations associated with the agent
   */
  associatedIntegrations: AgentIntegrationAssociationRequest[];
  /**
   * The ID of the integration selected for the agent. If not set, no integration will be used for the agent
   */
  selectedIntegrationId?: string;
}

export interface AgentIntegrationsResponse {
  /**
   * The user associated with the integrations
   */
  agent: UserReference;
  /**
   * The list of integrations associated with the agent
   */
  associatedIntegrations: AgentIntegrationAssociationResponse[];
  /**
   * The integration selected for the agent. If not set, no integration will be used for the agent
   */
  selectedIntegration?: WfmIntegrationReference;
  /**
   * Whether the integration association has been manually selected
   */
  userSelected?: boolean;
}

export interface AgentManagementUnitReference {
  /**
   * The business unit to which the user (agent) belongs. Populate with expand=businessUnit
   */
  businessUnit?: BusinessUnitReference;
  /**
   * The management to which the user (agent) belongs
   */
  managementUnit?: ManagementUnitReference;
  /**
   * The user (agent) for whom the management unit was requested
   */
  user?: UserReference;
}

export interface AgentMuQueryResponse {
  /**
   * The URL from which to download the result. The result will follow the schema documented by the result field
   */
  downloadUrl?: string;
  /**
   * Error details if status == 'Error'. Will always be null but the schema is documented in case of an error in an async notification
   */
  error?: ErrorBody;
  /**
   * The ID for the operation
   */
  operationId: string;
  /**
   * The schema of the result of the operation. Null if downloadUrl is populated, but defines the schema of the data that will be returned from the downloadUrl
   */
  result?: AgentMuScheduleResult;
  /**
   * The status of the operation
   * Allowed values: Processing, Complete, Canceled, Error
   */
  status: "Processing" | "Complete" | "Canceled" | "Error";
}

export interface AgentMuScheduleItem {
  /**
   * The agent to whom this schedule applies. Note: selfUri will not be populated if retrieving result via downloadUrl
   */
  agent: UserReference;
  /**
   * The full day time off marker dates which apply to this agent schedule, interpreted in the time zone of the relevant business unit
   */
  fullDayTimeOffMarkerDates: string[];
  /**
   * The shift definitions for this agent schedule
   */
  shifts: AgentMuScheduleShift[];
}

export interface AgentMuScheduleQuery {
  /**
   * The end date for the range to query the schedule's for the agent's management unit. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endDate: string;
  /**
   * The start date for the range to query the schedule's for the agent's management unit. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startDate: string;
}

export interface AgentMuScheduleResult {
  /**
   * The list of agent schedules for the management unit
   */
  agentSchedules: AgentMuScheduleItem[];
  /**
   * The reference start date to use when calculating offsets for shifts and activities. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  referenceStartDate: string;
  /**
   * The schedule visibility range
   */
  visibilityRange?: ScheduleVisibilityRange;
}

export interface AgentMuScheduleShift {
  /**
   * The activities associated with this shift
   */
  activities: AgentScheduleShiftActivity[];
  /**
   * The length of the shift in minutes
   */
  lengthMinutes: number;
  /**
   * The start offset of the shift, relative to referenceStartDate at the top level
   */
  startOffsetMinutes: number;
}

export interface AgentOpportunityEnrollmentResult {
  /**
   * The denial code
   * Allowed values: ManuallyDenied, AutomaticallyClosed, ManuallyClosed, CapacityFull, ScheduleConflict
   */
  denialCode?: "ManuallyDenied" | "AutomaticallyClosed" | "ManuallyClosed" | "CapacityFull" | "ScheduleConflict";
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The metadata for the enrollment
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * Supervisor's note explaining the agent's enrollment status change
   */
  reviewNote?: string;
  /**
   * The schedule on which the enrollment was added when this enrollment was approved
   */
  schedule?: BuScheduleReference;
  /**
   * The evaluation of the schedule change constraint for the enrollment. Absent when the evaluation did not run or the business unit mode is off
   */
  scheduleChangeConstraintEvaluation?: OpportunityScheduleChangeConstraintEvaluation;
  /**
   * The evaluation of the shift activity rule for the enrollment. Absent when the evaluation did not run or the business unit mode is off
   */
  shiftActivityRuleEvaluation?: OpportunityShiftActivityRuleEvaluation;
  /**
   * The current status of the enrollment
   * Allowed values: Pending, Approved, Denied, Withdrawn, Processing
   */
  status: "Pending" | "Approved" | "Denied" | "Withdrawn" | "Processing";
  /**
   * The system-generated message code about enrollment processing results or failures
   * Allowed values: ActivityChanged, AgentEnrollmentsHourlyLimitExceeded, BatchLimitExceeded, BusinessUnitEnrollmentsHourlyLimitExceeded, BusinessUnitNotFound, BusinessUnitOpportunityHourlyLimitExceeded, CapacityFull, Conflict, DateMustBeInFuture, DeadlineMustBeAfterOpenTime, DeadlineMustBeBeforeOrEqualToStartTime, EndTimeMustBeAfterStartTime, EnrollmentNotFound, InternalError, InternalErrorAutoApproval, InternalErrorDenial, InternalErrorScheduleUpdate, InvalidOpportunityLength, InvalidOpportunityStatus, InvalidRequest, InvalidStatusTransition, InvalidTime, MealBreakBaselineChanged, NoInvitationsForPublish, OpenTimeMustBeBeforeStartTime, OpportunityClosed, OpportunityNotFound, OpportunityNotOpen, ScheduleChangeRulesBlocked, ScheduleConflict, ScheduleNotFound, ServiceUnavailable, StartTimeMustBeWithinOneYear, StatusNotDraft
   */
  systemMessageCode?: string;
}

export interface AgentPossibleWorkShiftsRequest {
  /**
   * Number of weeks for which to return possible work shifts
   */
  weekCount: number;
  /**
   * Start date of requested effective work plan, day of week will be in line with business unit start day of week. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  weekStartDate: string;
}

export interface AgentPossibleWorkShiftsResponse {
  /**
   * Each element is the ID of an effective work plan for a specific week
   */
  pattern?: number[];
  /**
   * Number of minutes in each interval in the intervalScheduleProbabilities
   */
  schedulerIntervalLengthMinutes?: number;
  /**
   * The time zone of the business unit
   */
  timeZone?: string;
  /**
   * Start date of requested effective work plan. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  weekStartDate?: string;
  /**
   * Each element is a weekly effective work plan that can be used for multiple weeks
   */
  weeklyPossibleWorkShifts?: PossibleWorkShiftsForWeek[];
}

export interface AgentQueryAdherenceAdjustmentsRequest {
  /**
   * The end timestamp of the range to query in ISO-8601 format
   */
  endDate: string;
  /**
   * A filter for the reason codes to include. Leave empty or omit entirely for all reason codes
   */
  reasonCodeIds?: string[];
  /**
   * The start timestamp of the range to query in ISO-8601 format
   */
  startDate: string;
  /**
   * A filter for which adherence adjustment statuses to include. Leave empty or omit entirely for all statuses
   */
  statuses?: string[];
  /**
   * A filter for the IDs of the users who submitted the adherence adjustments. Leave empty or omit entirely for all submitters
   */
  submitterIds?: string[];
}

export interface AgentQueryAdherenceExplanationsRequest {
  /**
   * The end date of the range to query. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endDate: string;
  /**
   * The start date of the range to query. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startDate: string;
}

export interface AgentQueryAdherenceExplanationsResponse {
  /**
   * The URL from which to download the result. May come via notification
   */
  downloadUrl?: string;
  /**
   * The asynchronous job handling the query
   */
  job?: AdherenceExplanationJobReference;
  /**
   * The result of the query. May come via notification
   */
  result?: AdherenceExplanationListingAgentQueryResponse;
}

export interface AgentQueryOpportunities {
  /**
   * The opportunities for the agent grouped by business unit
   */
  businessUnits: AgentBusinessUnitOpportunities[];
  /**
   * The start date to use for the next query to retrieve additional results in ISO-8601 format. Null if there are no more results
   */
  nextStartDate?: string;
}

export interface AgentQueryOpportunitiesResponse {
  /**
   * The URL used to retrieve large datasets. If present, the response conforms to the schema for the result field
   */
  downloadUrl?: string;
  /**
   * The query result. Null if downloadUrl is populated
   */
  result?: AgentQueryOpportunities;
}

export interface AgentQueryOpportunityResult {
  /**
   * The ID of the activity code associated with the opportunity
   */
  activityCodeId: string;
  /**
   * The maximum capacity for this opportunity
   */
  capacity: number;
  /**
   * The deadline date and time for enrollment in the opportunity in ISO-8601 format
   */
  deadlineDate: string;
  /**
   * Additional details describing the purpose or context of this opportunity
   */
  description?: string;
  /**
   * The end date and time of the opportunity in ISO-8601 format
   */
  endDate: string;
  /**
   * The agent's enrollment in this opportunity, if enrolled
   */
  enrollment?: AgentOpportunityEnrollmentResult;
  /**
   * Subset of enrollment counts which are relevant to the agent
   */
  enrollmentCounts: PendingAndApprovedOpportunityEnrollmentCounts;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The metadata for the opportunity
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * The name of the opportunity
   */
  name: string;
  /**
   * The start date and time of the opportunity in ISO-8601 format
   */
  startDate: string;
  /**
   * The current status of the opportunity
   * Allowed values: Draft, Published, Open, Pending, Closed
   */
  status: "Draft" | "Published" | "Open" | "Pending" | "Closed";
}

export interface AgentQueueTimeRequest {
  /**
   * ID of the agent
   */
  agentId: string;
  /**
   * List of on-queue activity code ids
   */
  onQueueActivityCodeIds?: string[];
  /**
   * List of on-queue time lengths in minutes per interval of elements in startOffsetMinutes
   */
  onQueueLengthMinutesPerInterval: number[];
  /**
   * List of offsets in minutes from calculationStartDate
   */
  startOffsetMinutes: number[];
}

export interface AgentScheduleBid {
  /**
   * The type of the bid
   * Allowed values: WorkPlanBid, ScheduleBid
   */
  bidType: "WorkPlanBid" | "ScheduleBid";
  /**
   * The bid end date relative to the business unit time zone in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  bidWindowEndDate: string;
  /**
   * The bid start date when agents can start participating in schedule bidding relative to the business unit time zone in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  bidWindowStartDate: string;
  /**
   * The date when schedule sets would be effective for schedule generation relative to the business unit time zone in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  effectiveDate: string;
  /**
   * The ID of the schedule bid
   */
  id: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The state of the bid
   * Allowed values: Draft, Locked, Optimized, Scheduled, Open, Closed, Processed, Published
   */
  status: "Draft" | "Locked" | "Optimized" | "Scheduled" | "Open" | "Closed" | "Processed" | "Published";
}

export interface AgentScheduleBidScheduleSetResponse {
  /**
   * Schedule sets always come through downloadUrl, the schema included here is just for documentation
   */
  downloadTemplate?: BidGroupScheduleSet;
  /**
   * The download URL to fetch the schedule set of the bid group to which the agent belongs
   */
  downloadUrl: string;
}

export interface AgentScheduleBiddingPreferencePriority {
  /**
   * The agent's priority for this schedule set. Lower numbers indicate higher priority, with 1 being the highest priority. Minimum value is 1. Null if priority is not set for the schedule set
   */
  priority?: number;
  /**
   * The ID of the schedule set that belongs to agent's bid group
   */
  scheduleSetId: string;
}

export interface AgentScheduleBiddingPreferenceResponse {
  /**
   * The schedule bidding preferences
   */
  agentScheduleBidPreferences: AgentScheduleBiddingPreferencePriority[];
  /**
   * The schedule set assigned to the agent by the bid process. Will be set after bid is processed
   */
  assignedScheduleSetId?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The schedule set that overrides the assigned schedule set for the agent
   */
  overriddenScheduleSetId?: string;
  /**
   * The reason why the assigned schedule set has been overridden. This must be null without an override schedule set
   * Allowed values: UnableToBid, ChangeOfCircumstance, NewHire, EmployeeMove
   */
  overrideReason?: "UnableToBid" | "ChangeOfCircumstance" | "NewHire" | "EmployeeMove";
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Whether the preference is submitted
   */
  submitted: boolean;
}

export interface AgentScheduleBids {
  /**
   * Schedule bid summaries associated with this agent
   */
  agentScheduleBids: AgentScheduleBid[];
  /**
   * The business unit to which the bids belong
   */
  businessUnit: BusinessUnitReference;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface AgentScheduleShiftActivity {
  /**
   * The activity category for which the agent is scheduled
   * Allowed values: OnQueueWork, Break, Meal, Meeting, OffQueueWork, TimeOff, Training, Unavailable
   */
  activityCategory: "OnQueueWork" | "Break" | "Meal" | "Meeting" | "OffQueueWork" | "TimeOff" | "Training" | "Unavailable";
  /**
   * The length of the activity in minutes
   */
  lengthMinutes: number;
  /**
   * The start offset of the activity, relative to referenceStartDate at the top level
   */
  startOffsetMinutes: number;
}

export interface AgentScheduleUnavailableTime {
  /**
   * Comments explaining the unavailability time span
   */
  notes?: string;
  /**
   * Exact date, time and length of the unavailability time span
   */
  timeSpan: WfmTimeSpan;
}

export interface AgentTimeOffRequestPatch {
  /**
   * Earliest start offset in minutes for each full-day request date. Values may be null when time-off estimation is disabled or no estimate is available
   */
  fullDayEarliestStartOffsetMinutes?: ListWrapperInteger;
  /**
   * Latest end offset in minutes for each full-day request date. Values may be null when time-off estimation is disabled or no estimate is available
   */
  fullDayLatestEndOffsetMinutes?: ListWrapperInteger;
  /**
   * Whether this request has been read by the agent
   */
  markedAsRead?: boolean;
  /**
   * Notes about the time off request. Can only be edited while the request is still pending
   */
  notes?: string;
  /**
   * The status of this time off request. Can only be canceled if the requested date has not already passed
   * Allowed values: CANCELED
   */
  status?: "CANCELED";
}

export interface AgentUpdateAlternativeShiftTradeRequest {
  /**
   * Version metadata for this alternative shift trade
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * Optional note for supervisors to review during alternative shift trade approval
   */
  reviewNote?: string;
  /**
   * The new state of this alternative shift trade
   * Allowed values: Canceled
   */
  state?: "Canceled";
}

export interface AgentWorkPlan {
  /**
   * Whether the weekly paid time constraint is enabled for this work plan
   */
  constrainWeeklyPaidTime: boolean;
  /**
   * Whether the weekly paid time constraint is flexible for this work plan
   */
  flexibleWeeklyPaidTime: boolean;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  name?: string;
  /**
   * Optional days to schedule for this work plan
   */
  optionalDays?: SetWrapperDayOfWeek;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Shifts in this work plan
   */
  shifts: AgentWorkPlanShift[];
  /**
   * Exact weekly paid time in minutes for this work plan. Used if flexibleWeeklyPaidTime == false
   */
  weeklyExactPaidMinutes: number;
  /**
   * Maximum weekly paid time in minutes for this work plan. Used if flexibleWeeklyPaidTime == true
   */
  weeklyMaximumPaidMinutes: number;
  /**
   * Minimum weekly paid time in minutes for this work plan. Used if flexibleWeeklyPaidTime == true
   */
  weeklyMinimumPaidMinutes: number;
}

export interface AgentWorkPlanActivity {
  /**
   * Whether the activity is paid
   */
  countsAsPaidTime: boolean;
  /**
   * Length of the activity in minutes
   */
  lengthMinutes: number;
}

/**
 * Work plan bid reference
 */
export interface AgentWorkPlanBid {
  /**
   * The type of the bid
   * Allowed values: WorkPlanBid, ScheduleBid
   */
  bidType?: "WorkPlanBid" | "ScheduleBid";
  /**
   * The inclusive end date of a bid window. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  bidWindowEndDate: string;
  /**
   * The date when agents can start participating in work plan bidding. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  bidWindowStartDate: string;
  /**
   * The date when agents will be assigned to the new work plan. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  effectiveDate: string;
  /**
   * The ID of the work plan bid
   */
  id: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The state of the bid
   * Allowed values: Draft, Locked, Optimized, Scheduled, Open, Closed, Processed, Published
   */
  status: "Draft" | "Locked" | "Optimized" | "Scheduled" | "Open" | "Closed" | "Processed" | "Published";
  /**
   * The work plan fields visible to agents whenever work plan preferences are made
   */
  workPlanFieldsVisibleToAgents: string[];
}

export interface AgentWorkPlanBiddingPreference {
  /**
   * The agent's priority for this work plan, with 1 being the best priority. Null if priority is not set for the work plan
   */
  priority?: number;
  /**
   * The work plan that belongs to the agent's bid group
   */
  workPlan: WorkPlanReference;
}

export interface AgentWorkPlanBiddingPreferenceRequest {
  /**
   * The agent's priority for this work plan, with 1 being the best priority. Null if priority is not set for the work plan
   */
  priority?: number;
  /**
   * The ID of the work plan that belongs to agent's bid group
   */
  workPlanId: string;
}

export interface AgentWorkPlanBiddingPreferenceResponse {
  /**
   * The list of work plan bidding preferences
   */
  agentWorkPlanBidPreferences: AgentWorkPlanBiddingPreference[];
  /**
   * The work plan assigned to the agent by the bid process
   */
  assignedWorkPlan?: WorkPlanReference;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The work plan that overrides the assigned work plan for the agent
   */
  overriddenWorkPlan?: WorkPlanReference;
  /**
   * The reason why the assigned work plan has been overridden. This must be null without an override work plan
   * Allowed values: UnableToBid, ChangeOfCircumstance, NewHire, EmployeeMove
   */
  overrideReason?: "UnableToBid" | "ChangeOfCircumstance" | "NewHire" | "EmployeeMove";
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Whether the preference is submitted
   */
  submitted: boolean;
}

export interface AgentWorkPlanBids {
  /**
   * Work plan bid summaries associated with this agent
   */
  agentWorkPlanBids: AgentWorkPlanBid[];
  /**
   * The business unit to which the bids belong
   */
  businessUnit?: BusinessUnitReference;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface AgentWorkPlanListResponse {
  entities?: AgentWorkPlan[];
  /**
   * The management unit of the work plans
   */
  managementUnit: ManagementUnitReference;
}

export interface AgentWorkPlanShift {
  /**
   * Activities configured for this shift
   */
  activities: AgentWorkPlanActivity[];
  /**
   * Whether the latest stop time constraint for the shift is enabled
   */
  constrainLatestStopTime: boolean;
  /**
   * Days of the week applicable for this shift
   */
  days: SetWrapperDayOfWeek;
  /**
   * Earliest start time of the shift defined as offset minutes from midnight. Used if flexibleStartTime == true
   */
  earliestStartTimeMinutesFromMidnight: number;
  /**
   * This is the earliest time a shift can end
   */
  earliestStopTimeMinutesFromMidnight: number;
  /**
   * Exact paid time in minutes configured for the shift. Used if flexiblePaidTime == false
   */
  exactPaidTimeMinutes: number;
  /**
   * Exact start time of the shift defined as offset minutes from midnight. Used if flexibleStartTime == false
   */
  exactStartTimeMinutesFromMidnight: number;
  /**
   * Whether the paid time setting for the shift is flexible
   */
  flexiblePaidTime: boolean;
  /**
   * Whether the start time of the shift is flexible
   */
  flexibleStartTime: boolean;
  /**
   * Latest start time of the shift defined as offset minutes from midnight. Used if flexibleStartTime == true
   */
  latestStartTimeMinutesFromMidnight: number;
  /**
   * Latest stop time of the shift defined as offset minutes from midnight. Used if constrainStopTime == true
   */
  latestStopTimeMinutesFromMidnight: number;
  /**
   * Maximum paid time in minutes configured for the shift. Used if flexiblePaidTime == true
   */
  maximumPaidTimeMinutes: number;
  /**
   * Minimum paid time in minutes configured for the shift. Used if flexiblePaidTime == true
   */
  minimumPaidTimeMinutes: number;
}

export interface AgentWorkPlans {
  /**
   * The user (agent) for whom the work plans were requested
   */
  user: UserReference;
  /**
   * The list of weekly work plan lookup keys. Keys to be searched under workPlanLookup property at top level of result
   */
  workPlanLookupKeysPerWeek: number[];
}

export interface AgentsBidAssignedScheduleSetOverrideRequest {
  /**
   * The agent schedule set overrides
   */
  agentScheduleSetOverrides: AgentBidScheduleSetOverrideRequest[];
}

export interface AgentsBidAssignedWorkPlanOverrideRequest {
  /**
   * The list of agent work plan overrides
   */
  agentWorkPlanOverrides: AgentBidWorkPlanOverrideRequest[];
}

export interface AgentsEffectiveScheduleSetResponse {
  /**
   * Bids that are effective from the startDate until the weekCount
   */
  effectiveBids: AgentEffectiveBid[];
}

export interface AgentsIntegrationsListing {
  entities?: AgentIntegrationsResponse[];
}

export interface AgentsWorkPlansResponse {
  /**
   * URL from which to fetch results for requests with a large result set. If populated, the downloaded data will conform to the same schema as would normally be returned, excepting downloaded data will never itself contain a downloadUrl
   */
  downloadUrl?: string;
  /**
   * The result of agent(s) work plans query
   */
  result?: MuAgentsWorkPlansResult;
}

export interface AggregatedExportJobRequest {
  /**
   * End date-time of the export range in ISO-8601 format
   */
  dateEnd?: string;
  /**
   * Start date-time of the export range in ISO-8601 format
   */
  dateStart?: string;
  /**
   * The delimiter to use between fields in the export, defaults to comma
   */
  delimiter?: string;
  /**
   * Granularity of the exported data, defaults to day
   * Allowed values: FifteenMinutes, ThirtyMinutes, SixtyMinutes, Day, Week
   */
  granularity?: "FifteenMinutes" | "ThirtyMinutes" | "SixtyMinutes" | "Day" | "Week";
  /**
   * The IDs of the planning groups to include in the export, defaults to all planning groups in the business unit
   */
  planningGroupIds?: string[];
  /**
   * The requested time zone of the exported data, in Olson format. Defaults to business unit time zone
   */
  timeZone?: string;
}

export interface AggregatedExportSnapshotJobRequest {
  /**
   * End date-time of the export range in ISO-8601 format
   */
  dateEnd?: string;
  /**
   * Start date-time of the export range in ISO-8601 format
   */
  dateStart?: string;
  /**
   * The delimiter to use between fields in the export, defaults to comma
   */
  delimiter?: string;
  /**
   * Granularity of the exported data, defaults to day
   * Allowed values: FifteenMinutes, ThirtyMinutes, SixtyMinutes, Day, Week
   */
  granularity?: "FifteenMinutes" | "ThirtyMinutes" | "SixtyMinutes" | "Day" | "Week";
  /**
   * The IDs of the planning groups to include in the export, defaults to all planning groups in the business unit
   */
  planningGroupIds?: string[];
  /**
   * The ID of the snapshot to export
   * Allowed values: OneDayAgo, OneWeekAgo, OneMonthAgo, ThreeMonthsAgo, SixMonthsAgo, OneYearAgo, EighteenMonthsAgo, TwoYearsAgo
   */
  snapshotId: "OneDayAgo" | "OneWeekAgo" | "OneMonthAgo" | "ThreeMonthsAgo" | "SixMonthsAgo" | "OneYearAgo" | "EighteenMonthsAgo" | "TwoYearsAgo";
  /**
   * The requested time zone of the exported data, in Olson format. Defaults to business unit time zone
   */
  timeZone?: string;
}

export interface AggregatedHistoricalExportJobResponse {
  /**
   * The ID of the export job
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface AggregatedHistoricalExportJobStatus {
  /**
   * The download URL for the completed export. Populated when status is Complete
   */
  downloadUrl?: string;
  /**
   * Error details if the export failed. Populated when status is Error
   */
  error?: CsvExportErrorDetails;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the export job
   * Allowed values: Processing, Complete, Error
   */
  status: "Processing" | "Complete" | "Error";
}

export interface AggregatedSessionExportJobResponse {
  /**
   * The ID of the export job
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface AggregatedSessionExportJobStatus {
  /**
   * The download URL for the completed export. Populated when status is Complete
   */
  downloadUrl?: string;
  /**
   * Error details if the export failed. Populated when status is Error
   */
  error?: CsvExportErrorDetails;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the export job
   * Allowed values: Processing, Complete, Error
   */
  status: "Processing" | "Complete" | "Error";
}

export interface AggregatedSnapshotExportJobResponse {
  /**
   * The ID of the export job
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface AggregatedSnapshotExportJobStatus {
  /**
   * The download URL for the completed export. Populated when status is Complete
   */
  downloadUrl?: string;
  /**
   * Error details if the export failed. Populated when status is Error
   */
  error?: CsvExportErrorDetails;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the export job
   * Allowed values: Processing, Complete, Error
   */
  status: "Processing" | "Complete" | "Error";
}

export interface AlternativeShiftAgentScheduledShift {
  /**
   * A list of activities in this shift
   */
  activities: BuAgentScheduleActivity[];
  /**
   * The number of days since start of schedule
   */
  dayIndex: number;
  /**
   * The length of this shift in minutes
   */
  lengthMinutes: number;
  /**
   * A key generated for an offer to help facilitate alternative shift trading
   */
  referenceKey: string;
  /**
   * The start date of this shift in ISO-8601 format
   */
  startDate: string;
}

export interface AlternativeShiftAsyncResponse {
  /**
   * The job related to the async request
   */
  job: AlternativeShiftJobReference;
}

export interface AlternativeShiftBuSettingsResponse {
  /**
   * The granularity at which alternative shifts is allowed. An empty list means Alternative Shifts is disabled
   */
  enabledGranularities: string[];
  /**
   * Version metadata for this business unit's alternative shift settings
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * The minimum number of minutes before the start of a shift that an alternative shift can be automatically approved
   */
  minMinutesBeforeStartTime: number;
  /**
   * Categories of activities that are required to remain at the same time slot for the alternative shifts offered. An empty list represents no retained activities
   */
  retainedActivityCategories: string[];
}

export interface AlternativeShiftBulkUpdateTradesResponseTemplate {
  entities?: AlternativeShiftTradeBulkUpdateTemplateItem[];
}

export interface AlternativeShiftJobReference {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the alternative shift job
   * Allowed values: Processing, Complete, Error
   */
  status: "Processing" | "Complete" | "Error";
  /**
   * The type of alternative shift asynchronous job
   * Allowed values: ListOffers, SearchOffers, ListUserTrades, SearchTrades, BulkUpdateTrades
   */
  type: "ListOffers" | "SearchOffers" | "ListUserTrades" | "SearchTrades" | "BulkUpdateTrades";
}

export interface AlternativeShiftJobResponse {
  /**
   * Schema template for deserializing data returned from the downloadUrl. Use if type == 'BulkUpdateTrades'
   */
  bulkUpdateTradesResults?: AlternativeShiftBulkUpdateTradesResponseTemplate;
  /**
   * The URL where completed results are available, only set if status == 'Complete'
   */
  downloadUrl?: string;
  /**
   * Any error information, only set if the status == 'Error'
   */
  error?: ErrorBody;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the alternative shift job
   * Allowed values: Processing, Complete, Error
   */
  status: "Processing" | "Complete" | "Error";
  /**
   * The type of job
   * Allowed values: ListOffers, SearchOffers, ListUserTrades, SearchTrades, BulkUpdateTrades
   */
  type: "ListOffers" | "SearchOffers" | "ListUserTrades" | "SearchTrades" | "BulkUpdateTrades";
  /**
   * Schema template for deserializing data returned from the downloadUrl. Use if type == 'ListOffers' or 'SearchOffers'
   */
  viewOffersResults?: AlternativeShiftOffersViewResponseTemplate;
  /**
   * Schema template for deserializing data returned from the downloadUrl. Use if type == 'ListUserTrades' or 'SearchTrades'
   */
  viewTradesResults?: AlternativeShiftTradesViewResponseTemplate;
}

export interface AlternativeShiftNotification {
  /**
   * The granularity of alternative shifts to be traded
   * Allowed values: Daily
   */
  granularity: "Daily";
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The start date and time of the initiating shift. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  initiatingShiftDate: string;
  /**
   * The user who initiated the alternative shift trade
   */
  initiatingUser: UserReference;
  /**
   * The new state of the alternative shift trade, null if there was no change
   * Allowed values: Canceled, Denied, Expired, Submitted, Approved
   */
  newState?: "Canceled" | "Denied" | "Expired" | "Submitted" | "Approved";
  /**
   * The start date and time of the receiving alternative shift. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  receivingShiftDate?: string;
  /**
   * The user on the receiving side of this alternative shift trade
   */
  receivingUser?: UserReference;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The start date of the schedule with which this trade is associated. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  weekDate: string;
}

export interface AlternativeShiftOffersRequest {
  /**
   * The start date for the week in this schedule in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  queryWeekDate: string;
  /**
   * The existing schedule being used to find alternative shift offers
   */
  schedule: AlternativeShiftScheduleLookup;
}

export interface AlternativeShiftOffersViewResponseTemplate {
  /**
   * The unique identifier of the agent for whom the offer was made
   */
  agentId: string;
  /**
   * The offered alternative shift days in this week at the time the offer is created
   */
  alternativeDays: AlternativeShiftAgentScheduledShift[];
  /**
   * The unique identifier of the business unit to which the user (agent) belongs at the time the offer is created
   */
  businessUnitId: string;
  /**
   * The unique identifier of the async list job that created this file
   */
  jobId: string;
  /**
   * The unique identifier of the management unit to which the user (agent) belongs at the time the offer is created
   */
  managementUnitId: string;
  /**
   * The first date of the week for the schedule we are querying in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  offerWeekDate: string;
  /**
   * The existing schedule information associated with the offer
   */
  schedule: AlternativeShiftScheduleLookup;
  /**
   * The shifts the agent is scheduled for at the time the offer is created
   */
  shifts: AlternativeShiftAgentScheduledShift[];
}

export interface AlternativeShiftScheduleLookup {
  /**
   * The unique identifier of the schedule
   */
  id: string;
  /**
   * The start date for this schedule in yyyy-MM-dd. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  weekDate: string;
}

export interface AlternativeShiftSearchOffersRequest {
  /**
   * The acceptable intervals in offers. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  acceptableIntervals?: string[];
  /**
   * The shift a user puts up for alternative shift offers
   */
  initiatingShift: InitiatingAlternativeShift;
  /**
   * The start date for the week in this schedule in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  queryWeekDate: string;
  /**
   * The existing schedule being used to find alternative shift offers
   */
  schedule: AlternativeShiftScheduleLookup;
}

export interface AlternativeShiftTradeBulkUpdateTemplateItem {
  /**
   * The timestamp of when the trade request was manually reviewed by an admin in ISO-8601 format
   */
  adminDateReviewed?: string;
  /**
   * The admin who manually reviewed this alternative shift trade after system denial
   */
  adminReviewedBy?: UserReference;
  /**
   * The reason the update failed, if applicable
   * Allowed values: TransitionNotAllowed, NotAuthorized
   */
  failureReason?: "TransitionNotAllowed" | "NotAuthorized";
  /**
   * Version metadata for this alternative shift trade
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * The current state of this alternative shift trade request
   * Allowed values: Canceled, Denied, Expired, Submitted, Approved
   */
  state: "Canceled" | "Denied" | "Expired" | "Submitted" | "Approved";
  /**
   * The ID of this alternative shift trade
   */
  tradeId: string;
}

export interface AlternativeShiftTradeListing {
  entities?: AlternativeShiftTradeResponse[];
}

export interface AlternativeShiftTradeResponse {
  /**
   * The timestamp of when the trade request was reviewed by an admin in ISO-8601 format
   */
  adminDateReviewed?: string;
  /**
   * The admin who reviewed this alternative shift trade after system denial
   */
  adminReviewedBy?: UserReference;
  /**
   * The existing shifts from the offer, may be empty
   */
  existingShifts: AlternativeShiftAgentScheduledShift[];
  /**
   * The date when the trade will expire in ISO-8601 format. The trade cannot be approved after expiration
   */
  expirationDate?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The management unit of this alternative shift trade request
   */
  managementUnit: ManagementUnitReference;
  /**
   * Version metadata for this alternative shift trade
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * The offered shifts from the offer, may be empty
   */
  offeredShifts: AlternativeShiftAgentScheduledShift[];
  /**
   * The processing status of this alternative shift trade
   * Allowed values: Error, WaitingForScheduleUpdate, ScheduleUpdating, ScheduleUpdated, WaitingForReview, Reviewing
   */
  processingStatus?: "Error" | "WaitingForScheduleUpdate" | "ScheduleUpdating" | "ScheduleUpdated" | "WaitingForReview" | "Reviewing";
  /**
   * Optional note from the initiating user for shift trade review
   */
  reviewNote?: string;
  /**
   * The existing schedule information associated with the trade
   */
  schedule: AlternativeShiftScheduleLookup;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The job ID of the alternative shift offer listing, from which the trade was chosen
   */
  shiftOfferJobId: string;
  /**
   * The state of this alternative shift trade
   * Allowed values: Canceled, Denied, Expired, Submitted, Approved
   */
  state: "Canceled" | "Denied" | "Expired" | "Submitted" | "Approved";
  /**
   * The timestamp of when the trade request was reviewed by the system in ISO-8601 format
   */
  systemDateReviewed?: string;
  /**
   * The user who submitted the trade request
   */
  user: UserReference;
  /**
   * A list of trade match violations
   */
  violations: string[];
  /**
   * The start week date of the associated schedule in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  weekDate?: string;
}

export interface AlternativeShiftTradesViewResponseTemplate {
  entities?: AlternativeShiftTradeResponse[];
}

export interface AssignedAgentDetails {
  /**
   * The end date of this schedule set for the agent, relative to the business unit time zone in yyyy-MM-dd format. Null denotes an ongoing schedule set. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  endDate?: string;
  /**
   * The ID of the agent
   */
  id: string;
}

export interface AsyncForecastOperationResult {
  /**
   * The ID for the operation
   */
  operationId?: string;
  /**
   * Percent progress for the operation
   */
  progress?: number;
  /**
   * The result of the operation.  Null unless status == Complete
   */
  result?: BuShortTermForecast;
  /**
   * The status of the operation
   * Allowed values: Processing, Complete, Canceled, Error
   */
  status?: "Processing" | "Complete" | "Canceled" | "Error";
}

export interface AsyncIntradayResponse {
  /**
   * The ID for the operation
   */
  operationId?: string;
  /**
   * The result of the operation.  Null unless status == Complete
   */
  result?: BuIntradayResponse;
  /**
   * The status of the operation
   * Allowed values: Processing, Complete, Canceled, Error
   */
  status?: "Processing" | "Complete" | "Canceled" | "Error";
}

export interface AvailabilityRange {
  /**
   * The earliest time of day the activity can be scheduled to begin, in minutes from midnight in the configured time zone of the business unit
   */
  earliestStartMinutesFromMidnight: number;
  /**
   * The latest time of day the activity can be scheduled to end, in minutes from midnight in the configured time zone of the business unit
   */
  latestEndMinutesFromMidnight: number;
}

export interface AvailableTimeOffRange {
  /**
   * The list of available time off values in minutes per granularity interval
   */
  availableMinutesPerInterval?: number[];
  /**
   * Granularity choice for time off limit
   * Allowed values: Daily, FifteenMinutes
   */
  granularity?: "Daily" | "FifteenMinutes";
  /**
   * Start date of the requested date range. The end date is determined by the size of interval list. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  startDate?: string;
  /**
   * The time off limit
   */
  timeOffLimit?: TimeOffLimitReference;
  /**
   * Whether the time off request can be waitlisted
   */
  waitlistEnabled?: boolean;
  /**
   * The current number of waitlisted time off requests for every interval per granularity
   */
  waitlistedRequestsPerInterval?: number[];
}

export interface AvailableTimeOffRequest {
  /**
   * The ID for activity code to query available time off minutes
   */
  activityCodeId: string;
  /**
   * A list of date ranges of available time off minutes. A maximum number of date ranges is 30. The maximum total number of days in all ranges is 366. If no ranges are specified, then only the presence of the associated time off limit object will be checked. In such case, if the association exists, then the response will contain a list with of a single element filled with timeOffLimitId only.
   */
  dateRanges?: LocalDateRange[];
  /**
   * Granularity of time off limits supported to query availability information. Default is 'Daily'
   */
  supportedGranularities?: string[];
}

export interface AvailableTimeOffResponse {
  values?: AvailableTimeOffRange[];
}

export interface BidGroupScheduleSet {
  /**
   * The shift sets that will be used for schedule generation
   */
  shiftSets: ShiftSet[];
}

export interface BidGroupWorkPlanRequest {
  /**
   * The range of agent slot count per work plan. The suggested slot count must be in agent count range
   * @readonly
   */
  agentCountRange?: AgentCountRange;
  /**
   * The modified agent count for this work plan
   */
  overrideAgentCount?: number;
  /**
   * The number of agents needed for this work plan to produce the optimal schedule
   * @readonly
   */
  suggestedAgentCount?: number;
  /**
   * The ID of the work plan used in the bid group
   */
  workPlanId: string;
}

export interface BidGroupWorkPlanResponse {
  /**
   * The range of agent slot count per work plan. The suggested slot count must be in agent count range
   * @readonly
   */
  agentCountRange?: AgentCountRange;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The management unit to which this work plan belongs.  Nullable in some routes
   */
  managementUnit?: ManagementUnitReference;
  /**
   * The modified agent count for this work plan
   */
  overrideAgentCount?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The number of agents needed for this work plan to produce the optimal schedule
   * @readonly
   */
  suggestedAgentCount?: number;
}

export interface BidGroupWorkPlanRotationRequest {
  /**
   * The count of agents that can be assigned to this work plan rotation
   */
  agentCount: number;
  /**
   * The ID of the work plan rotation used in the bid group
   */
  workPlanRotationId: string;
}

export interface BidGroupWorkPlanRotationResponse {
  /**
   * The count of agents that can be assigned to this work plan rotation
   */
  agentCount: number;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The management unit to which the work plan rotation belongs
   */
  managementUnit: ManagementUnitReference;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface BuAbandonRate {
  /**
   * Whether to include abandon rate in the associated configuration
   */
  include: boolean;
  /**
   * Abandon rate percent goal. Required if include == true
   */
  percent?: number;
}

export interface BuActivitySettingsRequest {
  /**
   * The ID of the activity code. This is the activity code that will be used by default for agent development activities added to the schedule
   */
  defaultActivityCodeId?: string;
}

export interface BuActivitySettingsResponse {
  /**
   * Default Activity Code settings
   */
  defaultActivityCode?: ActivityCodeReference;
}

export interface BuAdherenceAdjustmentsQueryJob {
  /**
   * A URL to fetch results of the job. Only set if status == 'Complete'
   */
  downloadUrl?: string;
  /**
   * Error details if status == 'Error'
   */
  error?: ErrorBody;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * Schema template for deserializing data returned from the downloadUrl. Will always be null on the response
   */
  result?: AdherenceAdjustmentsListing;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the adherence adjustments query job
   * Allowed values: Processing, Complete, Error
   */
  status?: "Processing" | "Complete" | "Error";
}

export interface BuAdherenceAdjustmentsQueryJobsReference {
  /**
   * The date the query job was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  createdDate: string;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the adherence adjustments query job
   * Allowed values: Processing, Complete, Error
   */
  status: "Processing" | "Complete" | "Error";
}

export interface BuAdherenceAdjustmentsQueryJobsReferenceListing {
  entities?: BuAdherenceAdjustmentsQueryJobsReference[];
}

export interface BuAdherenceAdjustmentsSettings {
  /**
   * Version info metadata for these adherence adjustments settings
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * The maximum number of days in the past that an adherence adjustment can be submitted
   */
  submissionRangeConstraintDays: number;
}

export interface BuAgentScheduleActivity {
  /**
   * The ID of the activity code associated with this activity
   */
  activityCodeId: string;
  /**
   * The description of this activity
   */
  description: string;
  /**
   * The ID of the external activity associated with this activity, if applicable
   */
  externalActivityId?: string;
  /**
   * The type of the external activity associated with this activity, if applicable
   * Allowed values: ActivityPlan, Coaching, Learning, Opportunity
   */
  externalActivityType?: "ActivityPlan" | "Coaching" | "Learning" | "Opportunity";
  /**
   * The length of this activity in minutes
   */
  lengthMinutes: number;
  /**
   * Whether this activity is paid
   */
  paid?: boolean;
  /**
   * Payable minutes for this activity
   */
  payableMinutes?: number;
  /**
   * The start date/time of this activity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startDate: string;
  /**
   * The ID of the time off request associated with this activity, if applicable
   */
  timeOffRequestId?: string;
  /**
   * The sync version of the partial day time off request for which the scheduled activity is associated, if applicable
   */
  timeOffRequestSyncVersion?: number;
}

export interface BuAgentScheduleHistoryChange {
  /**
   * The deleted shifts, full day time off markers, or the entire agent schedule
   */
  deletes?: BuAgentScheduleHistoryDeletedChange;
  /**
   * The list of changed full day time off markers
   */
  fullDayTimeOffMarkers?: BuFullDayTimeOffMarker[];
  /**
   * The metadata of the change, including who and when the change was made
   */
  metadata?: BuAgentScheduleHistoryChangeMetadata;
  /**
   * The list of changed shifts
   */
  shifts?: BuAgentScheduleShift[];
}

export interface BuAgentScheduleHistoryChangeMetadata {
  /**
   * The timestamp of the schedule change. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The user that made the schedule change. The id may be 'System' if it was an automated process
   */
  modifiedBy?: UserReference;
}

export interface BuAgentScheduleHistoryDeletedChange {
  /**
   * Whether the entire agent schedule was deleted
   */
  agentSchedule?: boolean;
  /**
   * The dates of any deleted full day time off markers
   */
  fullDayTimeOffMarkerDates?: string[];
  /**
   * The IDs of deleted shifts
   */
  shiftIds?: string[];
}

export interface BuAgentScheduleHistoryDroppedChange {
  /**
   * The deleted shifts, full day time off markers, or the entire agent schedule
   */
  deletes?: BuAgentScheduleHistoryDeletedChange;
  /**
   * The dates of any deleted full day time off markers
   */
  fullDayTimeOffMarkerDates?: string[];
  /**
   * The metadata of the change, including who and when the change was made
   */
  metadata?: BuAgentScheduleHistoryChangeMetadata;
  /**
   * The IDs of deleted shifts
   */
  shiftIds?: string[];
}

export interface BuAgentScheduleHistoryResponse {
  /**
   * The originally published agent schedules
   */
  basePublishedSchedule?: BuAgentScheduleHistoryChange;
  /**
   * The list of changes for the schedule history
   */
  changes?: BuAgentScheduleHistoryChange[];
  /**
   * The changes dropped from the schedule history. This will happen if the schedule history is too large
   */
  droppedChanges?: BuAgentScheduleHistoryDroppedChange[];
  /**
   * The list of previously published schedules
   */
  priorPublishedSchedules?: BuScheduleReference[];
}

export interface BuAgentSchedulePublishedScheduleReference {
  /**
   * The ID of the schedule
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The number of weeks encompassed by the schedule
   */
  weekCount?: number;
  /**
   * The start week date for this schedule. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  weekDate?: string;
}

export interface BuAgentScheduleQueryResponse {
  /**
   * Full day time off markers which apply to this agent schedule
   */
  fullDayTimeOffMarkers?: BuFullDayTimeOffMarker[];
  /**
   * Versioned entity metadata for this agent schedule
   */
  metadata?: WfmVersionedEntityMetadata;
  /**
   * The shift definitions for this agent schedule
   */
  shifts?: BuAgentScheduleShift[];
  /**
   * The user to whom this agent schedule applies
   */
  user?: UserReference;
  /**
   * The work plan for this user
   */
  workPlan?: WorkPlanReference;
  /**
   * The work plans per week for this user from the work plan rotation. Null values in the list denotes that user is not part of any work plan for that week
   */
  workPlansPerWeek?: WorkPlanReference[];
}

export interface BuAgentScheduleRescheduleResponse {
  /**
   * Full day time off markers which apply to this agent schedule
   */
  fullDayTimeOffMarkers?: BuFullDayTimeOffMarker[];
  /**
   * The shift definitions for this agent schedule
   */
  shifts?: BuAgentScheduleShift[];
  /**
   * The user to whom this agent schedule applies
   */
  user?: UserReference;
  /**
   * The work plan for this user
   */
  workPlan?: WorkPlanReference;
  /**
   * The work plans per week for this user from the work plan rotation. Null values in the list denotes that user is not part of any work plan for that week
   */
  workPlansPerWeek?: WorkPlanReference[];
}

export interface BuAgentScheduleSearchResponse {
  /**
   * Full day time off markers which apply to this agent schedule
   */
  fullDayTimeOffMarkers?: BuFullDayTimeOffMarker[];
  /**
   * The shift definitions for this agent schedule
   */
  shifts?: BuAgentScheduleShift[];
  /**
   * The user to whom this agent schedule applies
   */
  user?: UserReference;
  /**
   * The work plans per week for this user from the work plan rotation. Null values in the list denotes that user is not part of any work plan for that week
   */
  workPlansPerWeek?: WorkPlanReference[];
}

export interface BuAgentScheduleShift {
  /**
   * The activities associated with this shift
   */
  activities?: BuAgentScheduleActivity[];
  /**
   * The ID of the shift
   */
  id?: string;
  /**
   * The length of this shift in minutes
   * @readonly
   */
  lengthMinutes?: number;
  /**
   * Whether this shift was manually edited. This is only set by clients and is used for rescheduling
   */
  manuallyEdited?: boolean;
  /**
   * The schedule to which this shift belongs
   * @readonly
   */
  schedule?: BuScheduleReference;
  /**
   * The start date of this shift. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  startDate?: string;
  /**
   * The ID of the work plan for which the work plan shift emanates from
   */
  workPlanId?: string;
  /**
   * The ID of the work plan shift that was used in schedule generation
   */
  workPlanShiftId?: string;
}

export interface BuAgentScheduleShiftRequest {
  /**
   * The activities associated with this shift
   */
  activities?: BuAgentScheduleActivity[];
  /**
   * The ID of the shift
   */
  id?: string;
  /**
   * The length of this shift in minutes
   * @readonly
   */
  lengthMinutes?: number;
  /**
   * Whether this shift was manually edited. This is only set by clients and is used for rescheduling
   */
  manuallyEdited?: boolean;
  /**
   * The schedule to which this shift belongs
   * @readonly
   */
  schedule?: BuScheduleReference;
  /**
   * The start date of this shift. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  startDate?: string;
  /**
   * The ID of the work plan for which the work plan shift emanates from
   */
  workPlanId?: ValueWrapperString;
  /**
   * The ID of the work plan shift that was used in schedule generation
   */
  workPlanShiftId?: ValueWrapperString;
}

export interface BuAgentScheduleUpdate {
  /**
   * The start date for the affected shifts
   */
  shiftStartDates?: string[];
  /**
   * The type of update
   * Allowed values: Added, Edited, Deleted
   */
  type?: "Added" | "Edited" | "Deleted";
}

export interface BuAgentSchedulesQueryResponse {
  /**
   * The requested agent schedules
   */
  agentSchedules?: BuAgentScheduleQueryResponse[];
  /**
   * The time zone configured for the business unit to which these schedules apply
   */
  businessUnitTimeZone?: string;
}

export interface BuAgentSchedulesSearchResponseBuAgentScheduleSearchResponse {
  /**
   * The requested agent schedules
   */
  agentSchedules?: BuAgentScheduleSearchResponse[];
  /**
   * The time zone configured for the business unit to which this schedule applies
   */
  businessUnitTimeZone?: string;
  /**
   * References to all published week schedules overlapping the start/end date query parameters
   */
  publishedSchedules?: BuAgentSchedulePublishedScheduleReference[];
}

export interface BuAlternativeShiftJobResponse {
  /**
   * Schema template for deserializing data returned from the downloadUrl. Use if type == 'BulkUpdateTrades'
   */
  bulkUpdateTradesResults?: AlternativeShiftBulkUpdateTradesResponseTemplate;
  /**
   * The URL where completed results are available, only set if status == 'Complete'
   */
  downloadUrl?: string;
  /**
   * Any error information, only set if the status == 'Error'
   */
  error?: ErrorBody;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the alternative shift job
   * Allowed values: Processing, Complete, Error
   */
  status: "Processing" | "Complete" | "Error";
  /**
   * The type of job
   * Allowed values: ListOffers, SearchOffers, ListUserTrades, SearchTrades, BulkUpdateTrades
   */
  type: "ListOffers" | "SearchOffers" | "ListUserTrades" | "SearchTrades" | "BulkUpdateTrades";
  /**
   * Schema template for deserializing data returned from the downloadUrl. Use if type == 'ListOffers' or 'SearchOffers'
   */
  viewOffersResults?: AlternativeShiftOffersViewResponseTemplate;
  /**
   * Schema template for deserializing data returned from the downloadUrl. Use if type == 'ListUserTrades' or 'SearchTrades'
   */
  viewTradesResults?: AlternativeShiftTradesViewResponseTemplate;
}

export interface BuAsyncAgentSchedulesQueryResponse {
  /**
   * The URL from which to download the result if it is too large to pass directly
   */
  downloadUrl?: string;
  /**
   * The ID for the operation
   */
  operationId?: string;
  /**
   * Percent progress for the operation
   */
  progress?: number;
  /**
   * The result of the operation.  Null unless status == Complete
   */
  result?: BuAgentSchedulesQueryResponse;
  /**
   * The status of the operation
   * Allowed values: Processing, Complete, Canceled, Error
   */
  status?: "Processing" | "Complete" | "Canceled" | "Error";
}

export interface BuAsyncAgentSchedulesSearchResponse {
  /**
   * The URL from which to download the result if it is too large to pass directly
   */
  downloadUrl?: string;
  /**
   * The ID for the operation
   */
  operationId?: string;
  /**
   * Percent progress for the operation
   */
  progress?: number;
  /**
   * The result of the operation.  Null unless status == Complete
   */
  result?: BuAgentSchedulesSearchResponseBuAgentScheduleSearchResponse;
  /**
   * The status of the operation
   * Allowed values: Processing, Complete, Canceled, Error
   */
  status?: "Processing" | "Complete" | "Canceled" | "Error";
}

export interface BuAsyncScheduleResponse {
  /**
   * The ID for the operation
   */
  operationId?: string;
  /**
   * The result of the operation.  Null unless status == Complete
   */
  result?: BuScheduleMetadata;
  /**
   * The status of the operation
   * Allowed values: Processing, Complete, Canceled, Error
   */
  status?: "Processing" | "Complete" | "Canceled" | "Error";
}

export interface BuAsyncScheduleRunResponse {
  /**
   * The ID for the operation
   */
  operationId?: string;
  /**
   * The result of the operation.  Null unless status == Complete
   */
  result?: BuScheduleRun;
  /**
   * The status of the operation
   * Allowed values: Processing, Complete, Canceled, Error
   */
  status?: "Processing" | "Complete" | "Canceled" | "Error";
}

export interface BuAverageSpeedOfAnswer {
  /**
   * Whether to include average speed of answer (ASA) in the associated configuration
   */
  include: boolean;
  /**
   * The target average speed of answer (ASA) in seconds. Required if include == true
   */
  seconds?: number;
}

export interface BuConvertTimeOffGranularityLimitJobListing {
  entities?: BuConvertTimeOffLimitGranularityJobResponse[];
}

export interface BuConvertTimeOffLimitGranularityJobProgress {
  /**
   * Earliest date completed for time-off limit granularity conversion. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateEarliestComplete?: string;
  /**
   * Latest date completed for time-off limit granularity conversion. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateLatestComplete?: string;
  /**
   * Number of days completed for time-off limit granularity conversion
   */
  numberOfDaysComplete?: number;
  /**
   * Percentage completed for time-off limit granularity conversion
   */
  percentageComplete?: number;
}

export interface BuConvertTimeOffLimitGranularityJobRequest {
  /**
   * The start time of full day time-off requests associated with this limit interval in HH:mm format.The value can be set only once when converting the time-off limit from daily granularity to fifteen minutes.Setting this value is allowed only for time-off limit with fifteen minutes granularity.When converting time-off limit from fifteen minutes to daily granularity, the existing value is reset.
   */
  fullDayTimeOffStartTime?: string;
  /**
   * Granularity to convert the time-off limit to
   * Allowed values: Daily, FifteenMinutes
   */
  granularity: "Daily" | "FifteenMinutes";
}

export interface BuConvertTimeOffLimitGranularityJobResponse {
  /**
   * Error information. Set only when status is Error
   */
  error?: ErrorBody;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * Progress of time-off limit granularity conversion
   */
  progress?: BuConvertTimeOffLimitGranularityJobProgress;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the job
   * Allowed values: Complete, Error, Processing
   */
  status: "Complete" | "Error" | "Processing";
  /**
   * The time-off limit associated with this job
   */
  timeOffLimit: BuTimeOffLimitReference;
}

export interface BuCopyScheduleRequest {
  /**
   * The description for the new schedule
   */
  description: string;
  /**
   * Whether to include the forecast while copying the schedule
   */
  includeForecast?: boolean;
  /**
   * The start weekDate for the new copy of the schedule. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  weekDate: string;
}

export interface BuCreateBlankScheduleRequest {
  /**
   * The description for the schedule
   */
  description: string;
  /**
   * The forecast to use when generating the schedule.  Note that the forecast must fully encompass the schedule's start week + week count
   */
  shortTermForecast?: BuShortTermForecastReference;
  /**
   * The number of weeks in the schedule. One extra day is added at the end
   */
  weekCount: number;
}

export interface BuCreateTimeOffLimitRequest {
  /**
   * The start time of full day time off requests associated with this limit interval in HH:mm format.Setting this value is allowed only for time-off limit with fifteen minutes granularity
   */
  fullDayTimeOffStartTime?: string;
  /**
   * Granularity choice for time off limit
   * Allowed values: Daily, FifteenMinutes
   */
  granularity?: "Daily" | "FifteenMinutes";
  /**
   * The ID of the management unit to which this time-off limit is associated. One of managementUnitId or staffingGroupId must be set. This must not be set if staffingGroupId has value
   */
  managementUnitId?: string;
  /**
   * The ID of the staffing group to which this time-off limit is associated. It can be either management unit or business unit level staffing group. One of managementUnitId or staffingGroupId must be set. This must not be set if managementUnitId has value
   */
  staffingGroupId?: string;
}

export interface BuCreateTimeOffPlanRequest {
  /**
   * The IDs of activity codes to associate with this time-off plan
   */
  activityCodeIds?: string[];
  /**
   * Auto approval rule for this time-off plan. Default is Never
   * Allowed values: Never, Always, CheckLimits, CheckActivityCodes, CheckLimitsAndActivityCodes
   */
  autoApprovalRule?: "Never" | "Always" | "CheckLimits" | "CheckActivityCodes" | "CheckLimitsAndActivityCodes";
  /**
   * Whether newly approved time-off requests with activity codes associated with this time-off plan should be automatically published to the schedule
   */
  autoPublishApprovedTimeOffRequests?: boolean;
  /**
   * Business unit association, if the time-off plan belongs to a business unit. managementUnitAssociation must not be set if this is populated
   */
  businessUnitAssociation?: CreateTimeOffPlanBusinessUnitAssociation;
  /**
   * Whether this time-off plan should count against time-off limits. Default is false
   */
  countAgainstTimeOffLimits?: boolean;
  /**
   * The number of days before the time-off request start date for when the request will be expired from the waitlist. Default is 0
   */
  daysBeforeStartToExpireFromWaitlist?: number;
  /**
   * Whether this time-off plan should be used by agents. Default is true
   */
  enabled?: boolean;
  /**
   * Time-off type, if this time-off plan is associated with the integration
   */
  hrisTimeOffType?: HrisTimeOffType;
  /**
   * Management unit association, if the time-off plan belongs to a management unit. businessUnitAssociation must not be set if this is populated
   */
  managementUnitAssociation?: CreateTimeOffPlanManagementUnitAssociation;
  /**
   * The name of this time-off plan
   */
  name: string;
  /**
   * A list of override dates to check for conflicts with time-off request dates. If a conflict is found, the request will not be auto-approved
   */
  overrideDates?: OverrideDate[];
  /**
   * The IDs of non time-off activity codes to check for conflicts in case the auto approval rule specifies checking activity codes. If these activity codes are present in schedule and overlap with the time-off request duration, the request will not be auto approved
   */
  restrictedActivityCodeIds?: string[];
}

export interface BuCurrentAgentScheduleSearchResponse {
  /**
   * The requested agent schedules
   */
  agentSchedules?: BuScheduleSearchAgentScheduleResponse[];
  /**
   * The time zone configured for the business unit to which this schedule applies
   */
  businessUnitTimeZone?: string;
  /**
   * The end date of the schedules. Only populated on notifications. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endDate?: string;
  /**
   * References to all published week schedules overlapping the start/end date query parameters
   */
  publishedSchedules?: BuAgentSchedulePublishedScheduleReference[];
  /**
   * The start date of the schedules. Only populated on notifications. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startDate?: string;
  /**
   * The list of updates for the schedule. Only used in notifications
   */
  updates?: BuAgentScheduleUpdate[];
  /**
   * The schedule visibility range
   */
  visibilityRange?: ScheduleVisibilityRange;
}

export interface BuForecastGenerationPlanningGroupResult {
  /**
   * The generation results for the associated planning group
   */
  metricResults?: BuForecastTimeSeriesResult[];
  /**
   * The ID of the planning group
   */
  planningGroupId?: string;
}

export interface BuForecastGenerationResult {
  /**
   * Generation results, broken down by planning group
   */
  planningGroupResults?: BuForecastGenerationPlanningGroupResult[];
}

export interface BuForecastModificationResponse {
  /**
   * The client side display granularity of the modification, expressed in the ISO-8601 duration format. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  displayGranularity: string;
  /**
   * Whether the modification is enabled for the forecast
   */
  enabled: boolean;
  /**
   * The number of intervals past referenceStartDate representing the last interval to which this modification applies
   */
  endIntervalIndex?: number;
  /**
   * The actual granularity of the modification as stored behind the scenes, expressed in the ISO-8601 duration format. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  granularity: string;
  /**
   * The legacy metric to which this modification applies if applicable
   * Allowed values: AverageAfterCallWorkTimeSeconds, AverageHandleTimeSeconds, AverageTalkTimeSeconds, Offered
   */
  legacyMetric?: "AverageAfterCallWorkTimeSeconds" | "AverageHandleTimeSeconds" | "AverageTalkTimeSeconds" | "Offered";
  /**
   * The metric to which this modification applies
   * Allowed values: Offered, AverageHandleTimeSeconds
   */
  metric: "Offered" | "AverageHandleTimeSeconds";
  /**
   * The IDs of the planning groups to which this forecast modification applies
   */
  planningGroupIds: string[];
  /**
   * The granularity of the 'secondaryValues' modification as stored behind the scenes, expressed in the ISO-8601 duration format. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  secondaryGranularity?: string;
  /**
   * The list of modification secondary values. Only applicable for multi granularity modifications
   */
  secondaryValues?: WfmForecastModificationIntervalOffsetValue[];
  /**
   * The number of intervals past referenceStartDate representing the first interval to which this modification applies
   */
  startIntervalIndex?: number;
  /**
   * The type of the modification
   * Allowed values: MinimumPerInterval, MaximumPerInterval, SetValuePerInterval, ChangeValuePerInterval, ChangePercentPerInterval, SetValueOverRange, ChangeValueOverRange, SetValuesForIntervalSet, SetMultiGranularityValuesForIntervalSet
   */
  type: "MinimumPerInterval" | "MaximumPerInterval" | "SetValuePerInterval" | "ChangeValuePerInterval" | "ChangePercentPerInterval" | "SetValueOverRange" | "ChangeValueOverRange" | "SetValuesForIntervalSet" | "SetMultiGranularityValuesForIntervalSet";
  /**
   * The value of the modification
   */
  value?: number;
  /**
   * The list of modification values. Only applicable for grid-type modifications
   */
  values: WfmForecastModificationIntervalOffsetValue[];
}

export interface BuForecastResult {
  /**
   * The forecast data broken up by planning group
   */
  planningGroups?: ForecastPlanningGroupData[];
  /**
   * The reference start date for interval-based data for this forecast. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  referenceStartDate?: string;
  /**
   * The number of weeks in this forecast
   */
  weekCount?: number;
  /**
   * The week number represented by this response
   */
  weekNumber?: number;
}

export interface BuForecastResultResponse {
  /**
   * The download url to fetch the result.  Only populated if the result is too large to pass through the api directly
   */
  downloadUrl?: string;
  /**
   * The result of the operation.  Populated whenever the result is small enough to pass through the api directly
   */
  result?: BuForecastResult;
}

export interface BuForecastStaffingRequirementsResult {
  /**
   * The url to get the requirements results for this week
   */
  downloadUrl: string;
  /**
   * The expiration date of the download url, as an ISO-8601 string
   */
  downloadUrlExpirationDate: string;
  /**
   * Results will always come via downloadUrl, however the schema is included for documentation
   */
  planningGroupStaffingRequirements?: StaffingRequirementsPlanningGroupData[];
  /**
   * The week number represented by this response
   */
  weekNumber: number;
}

export interface BuForecastStaffingRequirementsResultResponse {
  /**
   * The ID of the business unit to which the forecast staffing requirements belongs
   */
  businessUnitId: string;
  /**
   * The forecast reference
   */
  forecast: BuShortTermForecastReference;
  /**
   * The period/interval in minutes for which to aggregate the data
   */
  intervalLengthMinutes: number;
  /**
   * The reference start date for interval-based data for this forecast as an ISO-8601 string
   */
  referenceStartDate: string;
  /**
   * The forecast staffing requirement results, Will be populated when state == 'Complete'
   */
  results?: BuForecastStaffingRequirementsResult[];
  /**
   * The state of the staffing requirements generation
   * Allowed values: Processing, Complete, Error
   */
  state: "Processing" | "Complete" | "Error";
  /**
   * The number of weeks in this forecast
   */
  weekCount: number;
}

export interface BuForecastTimeSeriesResult {
  /**
   * The forecasting type in this forecast result
   * Allowed values: LongTerm, ShortTerm
   */
  forecastType?: "LongTerm" | "ShortTerm";
  /**
   * The forecasting method that was used for this metric
   * Allowed values: AutoRegressiveIntegratedMovingAverage, MovingAverage, SingleExponentialSmoothing, RandomWalk, DecompositionUsingAdditiveSeasonality, DecompositionUsingMultiplicativeSeasonality, HoltWintersAdditiveSeasonality, HoltWintersAdditiveSeasonalityWithDampedTrend, HoltWintersMultiplicativeSeasonality, HoltWintersMultiplicativeSeasonalityWithDampedTrend, DampedLinearExponentialSmoothing, DoubleExponentialSmoothing, DoubleMovingAverage, LinearExponentialSmoothing, LinearWeightedMovingAverage, PointEstimateUsingDampedLinearExponentialSmoothing, PointEstimateUsingDoubleExponentialSmoothing, PointEstimateUsingLatestWeek, PointEstimateUsingLinearExponentialSmoothing, PointEstimateUsingWeightedAverage, CurveFit, MultiLinearRegression, DynamicHarmonicRegression, Theta, Ensemble, Other
   */
  forecastingMethod?: string;
  /**
   * The metric this result applies to
   * Allowed values: Offered, AverageHandleTimeSeconds
   */
  metric?: "Offered" | "AverageHandleTimeSeconds";
}

export interface BuFullDayTimeOffMarker {
  /**
   * The ID of the activity code associated with the time off marker
   */
  activityCodeId?: string;
  /**
   * The date of the time off marker, interpreted in the business unit's time zone. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  businessUnitDate?: string;
  /**
   * Set to 'true' to delete this time off marker. Will always be null on responses, only has an effect on schedule update
   */
  delete?: boolean;
  /**
   * The description of the time off marker
   */
  description?: string;
  /**
   * The end offset in minutes for the time-off marker
   */
  endOffsetMinutes?: number;
  /**
   * The length of the time off marker in minutes
   */
  lengthMinutes?: number;
  /**
   * Whether the time off marker is paid
   */
  paid?: boolean;
  /**
   * Payable minutes for the time off marker. Must not exceed lengthMinutes
   */
  payableMinutes?: number;
  /**
   * The start offset in minutes for the time-off marker
   */
  startOffsetMinutes?: number;
  /**
   * The ID of the time off request
   */
  timeOffRequestId?: string;
  /**
   * The sync version of the full day time off request for which the scheduled activity is associated
   */
  timeOffRequestSyncVersion?: number;
}

export interface BuGenerateScheduleRequest {
  /**
   * The description for the schedule
   */
  description: string;
  /**
   * Additional scheduling options
   */
  options?: SchedulingOptionsRequest;
  /**
   * The forecast to use when generating the schedule.  Note that the forecast must fully encompass the schedule's start week + week count
   */
  shortTermForecast?: BuShortTermForecastReference;
  /**
   * The number of weeks in the schedule. One extra day is added at the end
   */
  weekCount: number;
}

export interface BuGetCurrentAgentScheduleRequest {
  /**
   * End date of the range to search. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endDate: string;
  /**
   * Start date of the range to search. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startDate: string;
}

export interface BuHeadcountForecastBuPlanningGroupHeadcountForecastResult {
  entities?: BuPlanningGroupHeadcountForecastResult[];
  /**
   * Reference start date for the interval values in each forecast entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  referenceStartDate?: string;
}

export interface BuHeadcountForecastBuPlanningGroupHeadcountForecastUploadSchema {
  entities?: BuPlanningGroupHeadcountForecastUploadSchema[];
  /**
   * Reference start date for the interval values in each forecast entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  referenceStartDate?: string;
}

export interface BuHeadcountForecastResponse {
  /**
   * Download URL.  Null unless the response is too large to pass directly through the api
   */
  downloadUrl?: string;
  /**
   * The headcount forecast, null when downloadUrl is provided
   */
  result?: BuHeadcountForecastBuPlanningGroupHeadcountForecastResult;
}

export interface BuImportAgentScheduleUploadSchema {
  /**
   * Any full day time off markers that apply to this agent schedule
   */
  fullDayTimeOffMarkers?: BuFullDayTimeOffMarker[];
  /**
   * The shift definitions for this agent schedule
   */
  shifts?: BuAgentScheduleShiftRequest[];
  /**
   * The ID of the user to whom this agent schedule applies
   */
  userId: string;
  /**
   * The ID of the work plan for this user.  Mutually exclusive with workPlanIdsPerWeek
   */
  workPlanId?: ValueWrapperString;
  /**
   * The IDs of the work plans per week for this user.  Mutually exclusive with workPlanId
   */
  workPlanIdsPerWeek?: ListWrapperString;
}

export interface BuImportShortTermForecastSchema {
  /**
   * Whether this forecast can be used for scheduling
   */
  canUseForScheduling?: boolean;
  /**
   * The description for the forecast
   */
  description: string;
  /**
   * The long term planning group data
   */
  longTermPlanningGroups?: LongTermForecastPlanningGroupData[];
  /**
   * The short term planning group data
   */
  planningGroups: ForecastPlanningGroupData[];
  /**
   * The number of weeks covered by the forecast
   */
  weekCount: number;
}

export interface BuImportTimeOffLimitValue {
  /**
   * The time-off limit interval UTC date time in ISO8601.
   */
  importDateTime: string;
  /**
   * The limit value in minutes specified for a given date and time interval
   */
  importMinutes?: number;
}

export interface BuImportTimeOffLimitValuesRequest {
  /**
   * The uploadKey provided by the request to get an upload URL
   */
  uploadKey: string;
}

export interface BuImportTimeOffLimitValuesSchema {
  /**
   * Time-off limit values to import. The list is collection of date and time interval for which allocated limit in minutes is imported.For a time-off limit with daily granularity, the only time interval that should be set for a given date is '00:00'For a time-off limit with fifteen minutes granularity, minimum of one time interval must be specified
   */
  limitValues: BuImportTimeOffLimitValue[];
  /**
   * Version metadata for the time-off limit
   */
  metadata: WfmVersionedEntityMetadata;
}

export interface BuImportTimeOffLimitValuesUploadResponse {
  /**
   * Required headers for the PUT request to the url
   */
  headers?: Record<string, string>;
  /**
   * Always null. Defines the schema of the json body to be PUT to the url. The json body should be gzip encoded before uploading
   */
  uploadBodySchema?: BuImportTimeOffLimitValuesSchema;
  /**
   * The key to pass to the secondary request to start processing of the upload
   */
  uploadKey?: string;
  /**
   * The url to which to PUT the upload body
   */
  url?: string;
}

export interface BuIntradayDataGroup {
  /**
   * Forecast data per interval for this date range
   */
  forecastDataPerInterval?: BuIntradayForecastData[];
  /**
   * Forecast data summary for this date range
   */
  forecastDataSummary?: BuIntradayForecastData;
  /**
   * The media type associated with this intraday group
   * Allowed values: Voice, Chat, Email, Callback, Message, Workitem
   */
  mediaType?: "Voice" | "Chat" | "Email" | "Callback" | "Message" | "Workitem";
  /**
   * Performance prediction data per interval for this date range
   */
  performancePredictionDataPerInterval?: IntradayPerformancePredictionData[];
  /**
   * Performance prediction data summary for this date range
   */
  performancePredictionDataSummary?: IntradayPerformancePredictionData;
  /**
   * Schedule data per interval for this date range
   */
  scheduleDataPerInterval?: BuIntradayScheduleData[];
  /**
   * Schedule data summary for this date range
   */
  scheduleDataSummary?: BuIntradayScheduleData;
}

export interface BuIntradayForecastData {
  /**
   * The average handle time in seconds an agent spent handling interactions
   */
  averageHandleTimeSeconds?: number;
  /**
   * The number of interactions routed into the queues in the selected planning groups for the given media type for an agent to answer
   */
  offered?: number;
}

export interface BuIntradayResponse {
  /**
   * The categories to which this data corresponds
   */
  categories?: string[];
  /**
   * The end of the date range for which this data applies. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endDate?: string;
  /**
   * The aggregation period in minutes, which determines the interval duration of the returned data
   */
  intervalLengthMinutes?: number;
  /**
   * Intraday data grouped by a single media type and set of planning group IDs
   */
  intradayDataGroupings?: BuIntradayDataGroup[];
  /**
   * If not null, the reason there was no data for the request
   * Allowed values: NoPublishedSchedule, NoSourceForecast
   */
  noDataReason?: "NoPublishedSchedule" | "NoSourceForecast";
  /**
   * Schedule reference
   */
  schedule?: BuScheduleReference;
  /**
   * Short term forecast reference
   */
  shortTermForecast?: BuShortTermForecastReference;
  /**
   * The start of the date range for which this data applies.  This is also the start reference point for the intervals represented in the various arrays. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startDate?: string;
}

export interface BuIntradayScheduleData {
  /**
   * The total on-queue time in seconds for all agents in this group
   */
  onQueueTimeSeconds?: number;
}

export interface BuListAlternativeShiftTradesResponse {
  /**
   * The asynchronous job handling the request. Null if result returns synchronously
   */
  job?: BuAlternativeShiftJobResponse;
  /**
   * The result of the request. May come via notification. Null if job is populated
   */
  result?: AlternativeShiftTradeListing;
}

export interface BuManagementUnitScheduleSummary {
  /**
   * The number of agents from this management unit that are in the schedule. On update requests, this reflects the number of agents whose schedules were actually modified
   */
  agentCount?: number;
  /**
   * The agents in the management unit who are part of this schedule, or in schedule change notifications, the agents that were changed. Note this will come back as an empty list unless the appropriate expand query parameter is passed
   */
  agents?: UserReference[];
  /**
   * The end of the schedule change in the management unit. Only populated in schedule update notifications. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endDate?: string;
  /**
   * The management unit to which this summary applies
   */
  managementUnit?: ManagementUnitReference;
  /**
   * The start of the schedule change in the management unit. Only populated in schedule update notifications. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startDate?: string;
}

export interface BuNotificationSettingsRequest {
  /**
   * Schedule notification settings
   */
  scheduling?: BuScheduleNotificationsSettingsRequest;
}

export interface BuNotificationSettingsResponse {
  /**
   * Schedule notification settings
   */
  scheduling?: BuScheduleNotificationsSettingsResponse;
}

export interface BuPlanningGroupHeadcountForecastResult {
  /**
   * The planning group to which this portion of the headcount forecast applies
   */
  planningGroup?: PlanningGroupReference;
  /**
   * Required headcount per interval, referenced against the reference start date
   */
  requiredPerInterval?: number[];
  /**
   * Required headcount per interval without accounting for shrinkage, referenced against the reference start date
   */
  requiredWithoutShrinkagePerInterval?: number[];
}

export interface BuPlanningGroupHeadcountForecastUploadSchema {
  /**
   * The ID of the planning group to which this portion of the headcount forecast applies
   */
  planningGroupId: string;
  /**
   * Required headcount per interval, referenced against the reference start date
   */
  requiredPerInterval?: number[];
  /**
   * Required headcount per interval without accounting for shrinkage, referenced against the reference start date
   */
  requiredWithoutShrinkagePerInterval?: number[];
}

export interface BuQueryAdherenceAdjustmentsRequest {
  /**
   * The end timestamp of the range to query in ISO-8601 format
   */
  endDate: string;
  /**
   * A filter for which management units to query. Leave empty or omit entirely for all management units in the business unit
   */
  managementUnitIds?: string[];
  /**
   * A filter for the reason codes to include. Leave empty or omit entirely for all reason codes
   */
  reasonCodeIds?: string[];
  /**
   * The start timestamp of the range to query in ISO-8601 format
   */
  startDate: string;
  /**
   * A filter for which adherence adjustment statuses to include. Leave empty or omit entirely for all statuses
   */
  statuses?: string[];
  /**
   * A filter for the IDs of the users who submitted the adherence adjustments. Leave empty or omit entirely for all submitters
   */
  submitterIds?: string[];
  /**
   * A filter for which users within the business unit to query. Leave empty or omit entirely for all users
   */
  userIds?: string[];
}

export interface BuQueryAdherenceExplanationsRequest {
  /**
   * A filter for which agents within the business unit to query. Leave empty or omit entirely for all agents in the business unit (or management units if specified)
   */
  agentIds?: string[];
  /**
   * The end date of the range to query. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endDate: string;
  /**
   * A filter for which management units to query. Leave empty or omit entirely for all management units in the business unit
   */
  managementUnitIds?: string[];
  /**
   * The start date of the range to query. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startDate: string;
}

export interface BuQueryAdherenceExplanationsResponse {
  /**
   * The URL from which to download the result. May come via notification
   */
  downloadUrl?: string;
  /**
   * The asynchronous job handling the query
   */
  job?: AdherenceExplanationJobReference;
  /**
   * The result of the query. May come via notification
   */
  result?: AdherenceExplanationListingBuQueryResponse;
}

export interface BuQueryAgentSchedulesRequest {
  /**
   * The ID of the management unit to query
   */
  managementUnitId: string;
  /**
   * The teamIds to request. If null or not set, results will be queried for requested users if applicable or otherwise all users in the management unit
   */
  teamIds?: string[];
  /**
   * The IDs of the users to query.  Omit to query all user schedules in the management unit. Note: If teamIds is also specified, only schedules for users in the requested teams will be returned
   */
  userIds?: string[];
}

export interface BuRescheduleAgentScheduleResult {
  /**
   * The agent schedules.  Result will always come via the downloadUrl; however the schema is included for documentation
   */
  downloadResult?: MuRescheduleResultWrapper;
  /**
   * The download URL from which to fetch the result
   */
  downloadUrl?: string;
  /**
   * The management unit to which this part of the result applies
   */
  managementUnit?: ManagementUnitReference;
}

export interface BuRescheduleRequest {
  /**
   * The IDs of the activity codes to consider for rescheduling.  Omit to consider all activity codes
   */
  activityCodeIds?: string[];
  /**
   * Overrides the default BU level activity smoothing type for this reschedule run
   * Allowed values: ReduceConcurrentActivitiesAcrossBu, ReduceConcurrentActivitiesAcrossMu, ConsistentServiceLevel
   */
  activitySmoothingType?: "ReduceConcurrentActivitiesAcrossBu" | "ReduceConcurrentActivitiesAcrossMu" | "ConsistentServiceLevel";
  /**
   * The IDs of the agents to consider for rescheduling.  Omit to consider all agents in the specified management units.Agents not in the specified management units will be ignored
   */
  agentIds?: string[];
  /**
   * Instructs the scheduler whether it is allowed to change daily paid time
   */
  doNotChangeDailyPaidTime: boolean;
  /**
   * Instructs the scheduler whether it is allowed to change manually edited shifts
   */
  doNotChangeManuallyEditedShifts: boolean;
  /**
   * Instructs the scheduler whether it is allowed to change shift start times
   */
  doNotChangeShiftStartTimes: boolean;
  /**
   * Instructs the scheduler whether it is allowed to change weekly paid time
   */
  doNotChangeWeeklyPaidTime: boolean;
  /**
   * The end of the range to reschedule.  Defaults the the end of the schedule. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endDate?: string;
  /**
   * Overrides the default BU level induce schedule variability setting for this reschedule run
   */
  induceScheduleVariability?: boolean;
  /**
   * The IDs of the management units to reschedule
   */
  managementUnitIds: string[];
  /**
   * The start of the range to reschedule.  Defaults to the beginning of the schedule. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startDate?: string;
  /**
   * Whether to use original unavailable times from schedule generation or latest saved unavailable times for this reschedule run
   */
  useUnavailableTimesSnapshot?: boolean;
}

export interface BuRescheduleResult {
  /**
   * List of download links for agent schedules produced by the rescheduling run
   */
  agentSchedules?: BuRescheduleAgentScheduleResult[];
  /**
   * The generation results.  Note the result will always be delivered via the generationResultsDownloadUrl; however the schema is included for documentation
   */
  generationResults?: ScheduleGenerationResult;
  /**
   * The download URL from which to fetch the generation results for the rescheduling run
   */
  generationResultsDownloadUrl?: string;
  /**
   * The headcount forecast. Note the result will always be delivered via the headcountForecastDownloadUrl; however the schema is included for documentation
   */
  headcountForecast?: BuHeadcountForecastBuPlanningGroupHeadcountForecastResult;
  /**
   * The download URL from which to fetch the headcount forecast for the rescheduling run
   */
  headcountForecastDownloadUrl?: string;
}

export interface BuScheduleListItem {
  /**
   * The description of this schedule
   */
  description?: string;
  /**
   * Generation result summary for this schedule, if applicable
   */
  generationResults?: ScheduleGenerationResultSummary;
  /**
   * The ID of the schedule
   */
  id?: string;
  /**
   * Version metadata for this schedule
   */
  metadata?: WfmVersionedEntityMetadata;
  /**
   * Whether this schedule is published
   */
  published?: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The forecast used for this schedule, if applicable
   */
  shortTermForecast?: BuShortTermForecastReference;
  /**
   * The number of weeks spanned by this schedule
   */
  weekCount?: number;
  /**
   * The start week date for this schedule. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  weekDate?: string;
}

export interface BuScheduleListing {
  entities?: BuScheduleListItem[];
}

export interface BuScheduleMetadata {
  /**
   * The description of this schedule
   */
  description?: string;
  /**
   * Generation result summary for this schedule, if applicable
   */
  generationResults?: ScheduleGenerationResultSummary;
  /**
   * The ID of the schedule
   */
  id?: string;
  /**
   * High level per-management unit schedule metadata
   */
  managementUnits?: BuManagementUnitScheduleSummary[];
  /**
   * Version metadata for this schedule
   */
  metadata?: WfmVersionedEntityMetadata;
  /**
   * Whether this schedule is published
   */
  published?: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The forecast used for this schedule, if applicable
   */
  shortTermForecast?: BuShortTermForecastReference;
  /**
   * The number of weeks spanned by this schedule
   */
  weekCount?: number;
  /**
   * The start week date for this schedule. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  weekDate?: string;
}

export interface BuScheduleNotificationsCategorySettings {
  /**
   * The activity category
   * Allowed values: OnQueueWork, Break, Meal, Meeting, OffQueueWork, TimeOff, Training, Unavailable
   */
  activityCategory: "OnQueueWork" | "Break" | "Meal" | "Meeting" | "OffQueueWork" | "TimeOff" | "Training" | "Unavailable";
  /**
   * Indicates if agents should receive early schedule reminder notifications.
   */
  earlyReminderEnabled: boolean;
  /**
   * Indicates if agents should receive out of adherence notifications.
   */
  onTimeReminderEnabled: boolean;
}

export interface BuScheduleNotificationsSettingsRequest {
  /**
   * List of activity category notification settings
   */
  activityCategorySettings?: BuScheduleNotificationsCategorySettings[];
  /**
   * The number of minutes prior to the scheduled event to display an early reminder notification
   */
  earlyReminderMinutes?: number;
}

export interface BuScheduleNotificationsSettingsResponse {
  /**
   * List of activity category notification settings
   */
  activityCategorySettings: BuScheduleNotificationsCategorySettings[];
  /**
   * The number of minutes prior to the scheduled event to display an early reminder notification
   */
  earlyReminderMinutes: number;
}

export interface BuScheduleReference {
  /**
   * The ID of the schedule
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The start week date for this schedule. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  weekDate?: string;
}

export interface BuScheduleReferenceForMuRoute {
  /**
   * The start week date for this schedule
   */
  businessUnit?: BusinessUnitReference;
  /**
   * The ID of the schedule
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The start week date for this schedule. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  weekDate?: string;
}

export interface BuScheduleRun {
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * Whether this is an intraday rescheduling run
   */
  intradayRescheduling?: boolean;
  /**
   * The number of schedule generation messages for this schedule generation run
   */
  messageCount?: number;
  /**
   * The list of schedule generation message counts by severity for this schedule generation run
   */
  messageSeverityCounts?: SchedulerMessageSeverityCount[];
  /**
   * Percent completion of the schedule run
   */
  percentComplete?: number;
  /**
   * Rescheduling options for this run.  Null unless intradayRescheduling is true
   */
  reschedulingOptions?: ReschedulingOptionsRunResponse;
  /**
   * When the reschedule result will expire.  Null unless intradayRescheduling is true. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  reschedulingResultExpiration?: string;
  /**
   * The generated schedule.  Null unless the schedule run is complete
   */
  schedule?: BuScheduleReference;
  /**
   * The description of the generated schedule
   */
  scheduleDescription?: string;
  /**
   * The scheduler run ID.  Reference this value for support
   */
  schedulerRunId?: string;
  /**
   * The user who canceled the scheduling run, if applicable
   */
  schedulingCanceledBy?: UserReference;
  /**
   * When the scheduling run was completed, if applicable. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  schedulingCompletedTime?: string;
  /**
   * When the schedule generation run started. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  schedulingStartTime?: string;
  /**
   * The user who started the scheduling run
   */
  schedulingStartedBy?: UserReference;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The state of the generation run
   * Allowed values: None, Queued, Scheduling, Canceled, Failed, Complete
   */
  state?: "None" | "Queued" | "Scheduling" | "Canceled" | "Failed" | "Complete";
  /**
   * The start date of the target week. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  targetWeek?: string;
  /**
   * The number of weeks spanned by the schedule
   */
  weekCount?: number;
}

export interface BuScheduleRunListing {
  entities?: BuScheduleRun[];
}

export interface BuScheduleSearchAgentScheduleResponse {
  /**
   * Full day time off markers which apply to this agent schedule
   */
  fullDayTimeOffMarkers?: BuFullDayTimeOffMarker[];
  /**
   * The shift definitions for this agent schedule
   */
  shifts?: BuAgentScheduleShift[];
  /**
   * The user to whom this agent schedule applies
   */
  user?: UserReference;
  /**
   * The work plans per week for this user from the work plan rotation. Null values in the list denote that the user is not part of any work plan for that week. Populated only when expand=agentSchedules.workPlansPerWeek is requested
   */
  workPlansPerWeek?: WorkPlanReference[];
}

export interface BuScheduleSummary {
  /**
   * The ID of the schedule
   */
  id?: string;
  /**
   * Whether this schedule is published
   */
  published: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The number of weeks spanned by this schedule
   */
  weekCount: number;
  /**
   * The start week date for this schedule. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  weekDate?: string;
}

export interface BuSchedulerSettingsRequest {
  /**
   * Indicates whether to provide consistent service level smoothing in schedule generation for this business unit
   */
  consistentServiceLevelSmoothing?: boolean;
  /**
   * Version metadata for this business unit's scheduler settings
   */
  metadata: WfmVersionedEntityMetadata;
}

export interface BuSchedulerSettingsResponse {
  /**
   * Indicates whether to provide consistent service level smoothing in schedule generation for this business unit
   */
  consistentServiceLevelSmoothing: boolean;
  /**
   * Version metadata for this business unit's scheduler settings
   */
  metadata: WfmVersionedEntityMetadata;
}

export interface BuSchedulingSettingsRequest {
  /**
   * The activity smoothing type for schedule generation in this business unit
   * Allowed values: ReduceConcurrentActivitiesAcrossBu, ReduceConcurrentActivitiesAcrossMu, ConsistentServiceLevel
   */
  activitySmoothingType?: "ReduceConcurrentActivitiesAcrossBu" | "ReduceConcurrentActivitiesAcrossMu" | "ConsistentServiceLevel";
  /**
   * Indicates whether or not per minute granularity for scheduling will be enabled for this business unit. Defaults to false
   */
  allowWorkPlanPerMinuteGranularity?: boolean;
  /**
   * Enables start and end time estimation for full-day time-off requests. When enabled, syncTimeOffProperties must include FullDayEarliestStartOffsetMinutes and FullDayLatestEndOffsetMinutes
   */
  enableTimeOffFullDayEstimation?: boolean;
  /**
   * Indicates whether to provide variability in schedule generation
   */
  induceScheduleVariability?: boolean;
  /**
   * Schedule generation message severity configuration
   */
  messageSeverities?: SchedulerMessageTypeSeverity[];
  /**
   * Configures the max percent increase and decrease of service goals for this business unit
   */
  serviceGoalImpact?: WfmServiceGoalImpactSettings;
  /**
   * Synchronize set of time off properties from scheduled activities to time off requests when the schedule is published
   */
  syncTimeOffProperties?: SetWrapperSyncTimeOffProperty;
}

export interface BuSchedulingSettingsResponse {
  /**
   * The activity smoothing type for schedule generation in this business unit
   * Allowed values: ReduceConcurrentActivitiesAcrossBu, ReduceConcurrentActivitiesAcrossMu, ConsistentServiceLevel
   */
  activitySmoothingType: "ReduceConcurrentActivitiesAcrossBu" | "ReduceConcurrentActivitiesAcrossMu" | "ConsistentServiceLevel";
  /**
   * Indicates whether or not per minute granularity for scheduling will be enabled for this business unit. Defaults to false
   */
  allowWorkPlanPerMinuteGranularity: boolean;
  /**
   * Enables start and end time estimation for full-day time-off requests
   */
  enableTimeOffFullDayEstimation: boolean;
  /**
   * Indicates whether to provide variability in schedule generation
   */
  induceScheduleVariability: boolean;
  /**
   * Schedule generation message severity configuration
   */
  messageSeverities: SchedulerMessageTypeSeverity[];
  /**
   * Configures the max percent increase and decrease of service goals for this business unit
   */
  serviceGoalImpact: WfmServiceGoalImpactSettings;
  /**
   * Synchronize set of time off properties from scheduled activities to time off requests when the schedule is published
   */
  syncTimeOffProperties: string[];
}

export interface BuSearchAgentSchedulesRequest {
  /**
   * End date of the range to search. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endDate: string;
  /**
   * Start date of the range to search. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startDate: string;
  /**
   * IDs of the users for whose schedules to search
   */
  userIds?: string[];
}

export interface BuServiceLevel {
  /**
   * Whether to include service level targets in the associated configuration
   */
  include: boolean;
  /**
   * Service level target percent answered. Required if include == true
   */
  percent?: number;
  /**
   * Service level target answer time. Required if include == true
   */
  seconds?: number;
}

export interface BuSetTimeOffLimitValuesRequest {
  /**
   * Version metadata for the time-off limit
   */
  metadata: WfmVersionedEntityMetadata;
  values?: BuTimeOffLimitRange[];
}

export interface BuShortTermForecast {
  /**
   * Whether this forecast can be used for scheduling
   */
  canUseForScheduling?: boolean;
  /**
   * The method by which this forecast was created
   * Allowed values: Import, ImportedHistoricalWeightedAverage, HistoricalWeightedAverage, Advanced
   */
  creationMethod?: "Import" | "ImportedHistoricalWeightedAverage" | "HistoricalWeightedAverage" | "Advanced";
  /**
   * The description of this forecast
   */
  description?: string;
  /**
   * Generation result metadata
   */
  generationResults?: BuForecastGenerationResult;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * Whether this forecast contains modifications on legacy metrics
   * @readonly
   */
  legacy?: boolean;
  /**
   * Metadata for this forecast
   */
  metadata?: WfmVersionedEntityMetadata;
  /**
   * Any manual modifications applied to this forecast
   */
  modifications?: BuForecastModificationResponse[];
  /**
   * A snapshot of the planning groups used for this forecast as of the version number indicated
   */
  planningGroups?: ForecastPlanningGroupsResponse;
  /**
   * The version of the planning groups that was used for this forecast
   */
  planningGroupsVersion?: number;
  /**
   * The reference start date for interval-based data for this forecast. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  referenceStartDate?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The source day pointers for this forecast
   */
  sourceDays?: ForecastSourceDayPointer[];
  /**
   * The time zone for this forecast
   */
  timeZone?: string;
  /**
   * The number of weeks this forecast covers
   */
  weekCount?: number;
  /**
   * The start week date of this forecast in yyyy-MM-dd.  Must fall on the start day of week for the associated business unit. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  weekDate?: string;
}

export interface BuShortTermForecastListItem {
  /**
   * Whether this forecast can be used for scheduling
   */
  canUseForScheduling?: boolean;
  /**
   * The method by which this forecast was created
   * Allowed values: Import, ImportedHistoricalWeightedAverage, HistoricalWeightedAverage, Advanced
   */
  creationMethod?: "Import" | "ImportedHistoricalWeightedAverage" | "HistoricalWeightedAverage" | "Advanced";
  /**
   * The description of this forecast
   */
  description?: string;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * Whether this forecast contains modifications on legacy metrics
   * @readonly
   */
  legacy?: boolean;
  /**
   * Metadata for this forecast
   */
  metadata?: WfmVersionedEntityMetadata;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The number of weeks this forecast covers
   */
  weekCount?: number;
  /**
   * The start week date of this forecast in yyyy-MM-dd.  Must fall on the start day of week for the associated business unit. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  weekDate?: string;
}

export interface BuShortTermForecastListing {
  entities?: BuShortTermForecastListItem[];
}

export interface BuShortTermForecastReference {
  /**
   * The description of the short term forecast
   * @readonly
   */
  description?: string;
  /**
   * The globally unique identifier for the object.
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The weekDate of the short term forecast in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  weekDate: string;
}

export interface BuShortTermForecastWeekReference {
  /**
   * The description of the short term forecast
   * @readonly
   */
  description?: string;
  /**
   * The ID of the forecast
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The weekDate of the short term forecast in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  weekDate: string;
  /**
   * The week number to be used from the selected forecast. First week starts with number 1
   */
  weekNumber: number;
}

export interface BuShortTermForecastingSettings {
  /**
   * The number of historical weeks to consider when creating a forecast. This setting is only used for legacy weighted average forecasts
   */
  defaultHistoryWeeks?: number;
}

export interface BuTimeOffLimitListing {
  entities?: BuTimeOffLimitResponse[];
}

export interface BuTimeOffLimitRange {
  /**
   * The list of time-off limit values in minutes per day. If 'null' is specified, then the day-specific value is cleared. Such a day will have a value of 0
   */
  limitMinutesPerDay?: number[];
  /**
   * The list of time-off limit values in minutes per fifteen minute interval. It must be set if 'granularity' on time-off limit is fifteen minutes. If count of limit minutes array exceeds a day for given 'startDate', the slots overflowing into next day, should not be duplicated in another range entry with next day as 'startDate'.For example startDate 03/01/2026 - limitMinutesPerFifteenMinutes with 120 intervals, 03/02/2026 - limitMinutesPerFifteenMinutes with 20 intervals has overlap and not allowed
   */
  limitMinutesPerFifteenMinutes?: number[];
  /**
   * Start date of the range. The end date is determined by the size of 'limitMinutesPerDay'. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  startDate: string;
}

export interface BuTimeOffLimitReference {
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface BuTimeOffLimitResponse {
  /**
   * The start time of full day time off requests associated with this limit interval in HH:mm format.
   */
  fullDayTimeOffStartTime?: string;
  /**
   * Granularity choice for time off limit
   * Allowed values: Daily, FifteenMinutes
   */
  granularity?: "Daily" | "FifteenMinutes";
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The management unit to which this time-off limit is associated. If staffingGroup is set, then the limit is associated with that staffing group, which belongs to this management unit.At least one of managementUnit and staffingGroup must be set
   */
  managementUnit?: ManagementUnitReference;
  /**
   * Version metadata for the time-off limit
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The staffing group to which this time-off limit is associated. If managementUnit is set, then the staffing group belongs to that management unit.Otherwise, if managementUnit is not set, it is a business unit level staffing group.At least one of managementUnit and staffingGroup must be set
   */
  staffingGroup?: StaffingGroupReference;
}

export interface BuTimeOffLimitValueRange {
  /**
   * A list of allocated time-off minutes per granularity interval
   */
  allocatedMinutesPerInterval: number[];
  /**
   * Granularity choice for time-off limit
   * Allowed values: Daily, FifteenMinutes
   */
  granularity: "Daily" | "FifteenMinutes";
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * A list of time-off limit values in minutes per granularity interval
   */
  limitMinutesPerInterval: number[];
  /**
   * Version metadata for the time-off limit
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Start date of the requested date range, in ISO-8601 format. The end date is determined by the size of interval lists
   */
  startDate: string;
  /**
   * The ID of the time-off limit
   */
  timeOffLimit: BuTimeOffLimitReference;
  /**
   * A list of waitlisted time-off minutes per granularity interval
   */
  waitlistedMinutesPerInterval: number[];
  /**
   * The current number of waitlisted time-off requests for every interval per granularity
   */
  waitlistedRequestsPerInterval: number[];
}

export interface BuTimeOffLimitValues {
  /**
   * Start date of the requested date range, in ISO-8601 format. The end date is determined by the size of interval lists
   */
  startDate: string;
  /**
   * Time-off limit values specified in per day granularity. Set only if granularity is 'Daily'
   */
  valuesPerDay?: TimeOffLimitValues;
  /**
   * Time-off limit values specified in per fifteen minutes granularity. Set only if granularity is 'FifteenMinutes'
   */
  valuesPerFifteenMinutes?: TimeOffLimitValues;
}

export interface BuTimeOffLimitValuesForGranularityResponse {
  /**
   * Granularity choice for time-off limit
   * Allowed values: Daily, FifteenMinutes
   */
  granularity: "Daily" | "FifteenMinutes";
  /**
   * Values for time-off limit
   */
  limitValues?: BuTimeOffLimitValues[];
  /**
   * Version metadata for the time-off limit
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * The ID of the time-off limit
   */
  timeOffLimit: BuTimeOffLimitReference;
}

export interface BuTimeOffLimitValuesImportUploadUrlRequest {
  /**
   * The expected content length (in bytes) of the gzip-encoded data that will be PUT to the returned signed URL
   */
  contentLengthBytes: number;
}

export interface BuTimeOffLimitValuesResponse {
  values?: BuTimeOffLimitValueRange[];
}

export interface BuTimeOffPlanListing {
  /**
   * URL from which to fetch results for requests with a large result set. If populated, the downloaded data will conform to the same schema as would normally be returned, excepting downloaded data will never itself contain a downloadUrl
   */
  downloadUrl?: string;
  entities?: BuTimeOffPlanResponse[];
}

export interface BuTimeOffPlanResponse {
  /**
   * The IDs of activity codes associated with this time-off plan
   */
  activityCodeIds: string[];
  /**
   * Auto approval rule for this time-off plan
   * Allowed values: Never, Always, CheckLimits, CheckActivityCodes, CheckLimitsAndActivityCodes
   */
  autoApprovalRule: "Never" | "Always" | "CheckLimits" | "CheckActivityCodes" | "CheckLimitsAndActivityCodes";
  /**
   * Whether newly approved time-off requests with activity codes associated with this time-off plan should be automatically published to the schedule
   */
  autoPublishApprovedTimeOffRequests?: boolean;
  /**
   * Business unit association, if the time-off plan belongs to a business unit. managementUnitAssociation must not be set if this is populated
   */
  businessUnitAssociation?: TimeOffPlanBusinessUnitAssociation;
  /**
   * Whether this time-off plan counts against time-off limits
   */
  countAgainstTimeOffLimits: boolean;
  /**
   * The number of days before the time-off request start date for when the request will be expired from the waitlist
   */
  daysBeforeStartToExpireFromWaitlist: number;
  /**
   * Whether this time-off plan is currently being used by agents
   */
  enabled: boolean;
  /**
   * Time-off type, if this time-off plan is associated with the integration
   */
  hrisTimeOffType?: HrisTimeOffType;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * Management Unit association, if the time-off plan belongs to a management unit. businessUnitAssociation must not be set if this is populated
   */
  managementUnitAssociation?: TimeOffPlanManagementUnitAssociation;
  /**
   * Version metadata for the time-off plan
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * The name of this time-off plan
   */
  name: string;
  /**
   * A list of override dates to check for conflicts with time-off request dates. If a conflict is found, the request will not be auto-approved
   */
  overrideDates?: OverrideDate[];
  /**
   * The IDs of non time-off activity codes to check for conflicts in case the auto approval rule specifies checking activity codes. If these activity codes are present in schedule and overlap with the time-off request duration, the request will not be auto approved
   */
  restrictedActivityCodes?: ActivityCodesReference;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The IDs of time-off limits associated with this time-off plan
   */
  timeOffLimits?: BuTimeOffLimitReference[];
}

export interface BuUpdateAgentScheduleShift {
  /**
   * The activities associated with this shift
   */
  activities?: BuAgentScheduleActivity[];
  /**
   * Set to true to delete the shift from the agent's schedule
   */
  delete?: boolean;
  /**
   * The ID of the shift
   */
  id?: string;
  /**
   * The length of this shift in minutes
   * @readonly
   */
  lengthMinutes?: number;
  /**
   * Whether this shift was manually edited. This is only set by clients and is used for rescheduling
   */
  manuallyEdited?: boolean;
  /**
   * The schedule to which this shift belongs
   * @readonly
   */
  schedule?: BuScheduleReference;
  /**
   * The start date of this shift. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  startDate?: string;
  /**
   * The ID of the work plan for which the work plan shift emanates from
   */
  workPlanId?: ValueWrapperString;
  /**
   * The ID of the work plan shift that was used in schedule generation
   */
  workPlanShiftId?: ValueWrapperString;
}

export interface BuUpdateAgentScheduleUploadSchema {
  /**
   * Whether to delete this agent's schedule. Defaults to false if not set
   */
  delete?: boolean;
  /**
   * Any full day time off markers that apply to this agent schedule
   */
  fullDayTimeOffMarkers?: BuFullDayTimeOffMarker[];
  /**
   * Version metadata for this agent schedule. Required if updating or deleting an existing agent schedule, otherwise should be omitted
   */
  metadata?: WfmVersionedEntityMetadata;
  /**
   * The shift definitions for this agent schedule
   */
  shifts?: BuUpdateAgentScheduleShift[];
  /**
   * The ID of the user to whom this agent schedule applies
   */
  userId: string;
  /**
   * The ID of the work plan for this user.  Mutually exclusive with workPlanIdsPerWeek
   */
  workPlanId?: ValueWrapperString;
  /**
   * The IDs of the work plans per week for this user.  Mutually exclusive with workPlanId
   */
  workPlanIdsPerWeek?: ListWrapperString;
}

export interface BuUpdateTimeOffPlanRequest {
  /**
   * The IDs of activity codes to associate with this time-off plan
   */
  activityCodeIds?: SetWrapperString;
  /**
   * Auto approval rule for this time-off plan
   * Allowed values: Never, Always, CheckLimits, CheckActivityCodes, CheckLimitsAndActivityCodes
   */
  autoApprovalRule?: "Never" | "Always" | "CheckLimits" | "CheckActivityCodes" | "CheckLimitsAndActivityCodes";
  /**
   * Whether newly approved time-off requests with activity codes associated with this time-off plan should be automatically published to the schedule
   */
  autoPublishApprovedTimeOffRequests?: boolean;
  /**
   * Business unit association, if the time-off plan belongs to a business unit. managementUnitAssociation must not be set if this is populated
   */
  businessUnitAssociation?: UpdateTimeOffPlanBusinessUnitAssociation;
  /**
   * Whether this time-off plan should count against time-off limits
   */
  countAgainstTimeOffLimits?: boolean;
  /**
   * The number of days before the time-off request start date for when the request will be expired from the waitlist
   */
  daysBeforeStartToExpireFromWaitlist?: number;
  /**
   * Whether this time-off plan should be used by agents
   */
  enabled?: boolean;
  /**
   * Time-off type, if this time-off plan is associated with the integration
   */
  hrisTimeOffType?: ValueWrapperHrisTimeOffType;
  /**
   * Management unit association, if the time-off plan belongs to a management unit. businessUnitAssociation must not be set if this is populated
   */
  managementUnitAssociation?: UpdateTimeOffPlanManagementUnitAssociation;
  /**
   * Version metadata for this time-off plan
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * The name of this time-off plan
   */
  name?: string;
  /**
   * A list of override dates to check for conflicts with time-off request dates. If a conflict is found, the request will not be auto-approved
   */
  overrideDates?: ListWrapperOverrideDate;
  /**
   * The IDs of non time-off activity codes to check for conflicts in case the auto approval rule specifies checking activity codes. If these activity codes are present in schedule and overlap with the time-off request duration, the request will not be auto approved
   */
  restrictedActivityCodeIds?: SetWrapperString;
}

export interface BuUserListing {
  /**
   * Management units and their associated users
   */
  managementUnits: ManagementUnitUserListing[];
}

export interface BulkAddOpportunitiesRequest {
  /**
   * The IDs of the agents who are invited to the opportunities being added
   */
  agentIds?: string[];
  /**
   * The opportunities to add
   */
  opportunities: AddOpportunityBody[];
}

export interface BulkAddOpportunitiesResponse {
  /**
   * The list of opportunities
   */
  opportunities: OpportunityResult[];
}

export interface BulkOpportunitiesEnrollmentResult {
  /**
   * The enrollment result
   */
  enrollment: OpportunityEnrollment;
  /**
   * The error result if the operation failed
   */
  error?: BulkOpportunitiesError;
  /**
   * The status indicating the result of the bulk operation for this item
   * Allowed values: Complete, Error
   */
  status: "Complete" | "Error";
}

export interface BulkOpportunitiesError {
  /**
   * The error code for the failed operation
   * Allowed values: ActivityChanged, AgentEnrollmentsHourlyLimitExceeded, BatchLimitExceeded, BusinessUnitEnrollmentsHourlyLimitExceeded, BusinessUnitNotFound, BusinessUnitOpportunityHourlyLimitExceeded, CapacityFull, Conflict, DateMustBeInFuture, DeadlineMustBeAfterOpenTime, DeadlineMustBeBeforeOrEqualToStartTime, EndTimeMustBeAfterStartTime, EnrollmentNotFound, InternalError, InternalErrorAutoApproval, InternalErrorDenial, InternalErrorScheduleUpdate, InvalidOpportunityLength, InvalidOpportunityStatus, InvalidRequest, InvalidStatusTransition, InvalidTime, MealBreakBaselineChanged, NoInvitationsForPublish, OpenTimeMustBeBeforeStartTime, OpportunityClosed, OpportunityNotFound, OpportunityNotOpen, ScheduleChangeRulesBlocked, ScheduleConflict, ScheduleNotFound, ServiceUnavailable, StartTimeMustBeWithinOneYear, StatusNotDraft
   */
  errorCode: string;
}

export interface BulkOpportunitiesExternalActivitiesRequest {
  /**
   * The IDs of the external activities
   */
  ids: string[];
}

export interface BulkOpportunitiesReferenceResult {
  /**
   * The error result if the operation failed
   */
  error?: BulkOpportunitiesError;
  /**
   * Reference to the opportunity
   */
  opportunity: OpportunityReference;
  /**
   * The status indicating the result of the bulk operation for this item
   * Allowed values: Complete, Error
   */
  status: "Complete" | "Error";
}

export interface BulkOpportunitiesRequest {
  /**
   * The IDs of the opportunities
   */
  ids: string[];
}

export interface BulkOpportunitiesStatusUpdateRequest {
  /**
   * The IDs of the opportunities to update
   */
  opportunityIds: string[];
  /**
   * The status to set for all opportunities specified in this request
   * Allowed values: Closed
   */
  status: "Closed";
}

export interface BulkOpportunitiesStatusUpdateResponse {
  /**
   * The count of failed operations in the bulk request
   */
  errorCount: number;
  /**
   * The result for each requested item
   */
  results: BulkOpportunitiesReferenceResult[];
}

export interface BulkOpportunityEnrollmentsStatusUpdateRequest {
  /**
   * The IDs of the enrollments to update
   */
  enrollmentIds: string[];
  /**
   * Supervisor's note explaining the agent's enrollment status change
   */
  reviewNote?: string;
  /**
   * The status to set for all enrollments specified in this request
   * Allowed values: Approved, Denied
   */
  status: "Approved" | "Denied";
}

export interface BulkPublishOpportunitiesResponse {
  /**
   * The count of failed operations in the bulk request
   */
  errorCount: number;
  /**
   * The result for each requested item
   */
  results: BulkOpportunitiesReferenceResult[];
}

export interface BulkRemoveOpportunitiesResponse {
  /**
   * The count of failed operations in the bulk request
   */
  errorCount: number;
  /**
   * The result for each requested item
   */
  results: BulkRemoveOpportunitiesResult[];
}

export interface BulkRemoveOpportunitiesResult {
  /**
   * The error result if the operation failed
   */
  error?: BulkOpportunitiesError;
  /**
   * The ID of the opportunity
   */
  opportunityId: string;
  /**
   * The status indicating the result of the bulk operation for this item
   * Allowed values: Complete, Error
   */
  status: "Complete" | "Error";
}

export interface BulkShiftTradeStateUpdateRequest {
  /**
   * The shift trades to update
   */
  entities: BulkUpdateShiftTradeStateRequestItem[];
}

export interface BulkUpdateActivityCodeRequest {
  /**
   * List of activity codes to update
   */
  entities?: BulkUpdateActivityCodeRequestItem[];
}

export interface BulkUpdateActivityCodeRequestItem {
  /**
   * Whether an agent can select this activity code when creating or editing a time off request
   */
  agentTimeOffSelectable?: boolean;
  /**
   * The activity code's category. Attempting to change the category of a default activity code will return an error
   * Allowed values: OnQueueWork, Break, Meal, Meeting, OffQueueWork, TimeOff, Training, Unavailable
   */
  category?: "OnQueueWork" | "Break" | "Meal" | "Meeting" | "OffQueueWork" | "TimeOff" | "Training" | "Unavailable";
  /**
   * Whether an agent is paid while performing this activity
   */
  countsAsPaidTime?: boolean;
  /**
   * Indicates whether or not the activity should be counted as work time
   */
  countsAsWorkTime?: boolean;
  /**
   * Whether or not this activity code counts toward shrinkage calculations
   */
  countsTowardShrinkage?: boolean;
  /**
   * The ID of the activity code
   */
  id: string;
  /**
   * Whether this activity code is considered interruptible
   */
  interruptible?: boolean;
  /**
   * The default length of the activity in minutes
   */
  lengthInMinutes?: number;
  /**
   * Version metadata for the associated business unit's list of activity codes
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * The name of the activity code
   */
  name?: string;
  /**
   * Whether this activity code is considered planned or unplanned shrinkage
   */
  plannedShrinkage?: boolean;
  /**
   * The planning group IDs associated with this activity code
   */
  planningGroupIds?: ListWrapperString;
  /**
   * The style configuration for the activity code
   */
  style?: ValueWrapperActivityCodeStyle;
}

export interface BulkUpdateActivityCodeResponse {
  entities?: BusinessUnitActivityCode[];
}

export interface BulkUpdateAgentUnavailableTimesResponse {
  /**
   * The error that stopped processing, populated when one or more operations failed
   */
  error?: ErrorBody;
  /**
   * The result of each unavailable time operation, in the order the operations were requested
   */
  results: BulkUpdateAgentUnavailableTimesResultItem[];
}

export interface BulkUpdateAgentUnavailableTimesResultItem {
  /**
   * The status of the operation
   * Allowed values: Complete, Error, Skipped
   */
  status: "Complete" | "Error" | "Skipped";
  /**
   * The unavailable time that was created, updated, or deleted. Populated when the operation completed successfully
   */
  unavailableTime?: TargetUnavailableTime;
}

export interface BulkUpdateOpportunityEnrollmentsStatusResponse {
  /**
   * The count of failed operations in the bulk request
   */
  errorCount: number;
  /**
   * The result for each requested item
   */
  results: BulkOpportunitiesEnrollmentResult[];
}

export interface BulkUpdateShiftTradeListJobRequest {
  /**
   * The shift trades that are being updated
   */
  entities: BulkUpdateShiftTradeStateRequestItem[];
  /**
   * The IDs of the management units from which to update shift trades
   */
  managementUnitIds: string[];
  /**
   * The start week dates in which the shift trades being updated occur in the business unit time zone (yyyy-MM-dd format)
   */
  weekDates: string[];
}

export interface BulkUpdateShiftTradeStateRequestItem {
  /**
   * The globally unique identifier for the object.
   */
  id?: string;
  /**
   * Version metadata for the shift trade
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * The new state to set on the shift trade
   * Allowed values: Unmatched, Matched, Approved, Denied, Expired, Canceled
   */
  state: "Unmatched" | "Matched" | "Approved" | "Denied" | "Expired" | "Canceled";
}

export interface BulkUpdateShiftTradeStateResponse {
  /**
   * The ID for the operation
   */
  operationId?: string;
  /**
   * The result of the operation.  Null unless status == Complete
   */
  result?: BulkUpdateShiftTradeStateResult;
  /**
   * The status of the operation
   * Allowed values: Processing, Complete, Canceled, Error
   */
  status?: "Processing" | "Complete" | "Canceled" | "Error";
}

export interface BulkUpdateShiftTradeStateResult {
  entities?: BulkUpdateShiftTradeStateResultItem[];
}

export interface BulkUpdateShiftTradeStateResultItem {
  /**
   * The reason the update failed, if applicable
   * Allowed values: InitiatingAgentScheduleNotFound, InitiatingAgentShiftHasExternalActivities, InitiatingAgentShiftNotFound, InitiatingExternalActivityOutsideReceivingShift, ReceivingAgentNotFound, ReceivingAgentScheduleNotFound, ReceivingAgentShiftHasExternalActivities, ReceivingAgentShiftNotFound, ReceivingExternalActivityOutsideInitiatingShift, ScheduleNotPublished, TransitionNotAllowed
   */
  failureReason?: "InitiatingAgentScheduleNotFound" | "InitiatingAgentShiftHasExternalActivities" | "InitiatingAgentShiftNotFound" | "InitiatingExternalActivityOutsideReceivingShift" | "ReceivingAgentNotFound" | "ReceivingAgentScheduleNotFound" | "ReceivingAgentShiftHasExternalActivities" | "ReceivingAgentShiftNotFound" | "ReceivingExternalActivityOutsideInitiatingShift" | "ScheduleNotPublished" | "TransitionNotAllowed";
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Version metadata for the shift trade
   */
  metadata?: WfmVersionedEntityMetadata;
  /**
   * The user who reviewed the request, if applicable. The id may be 'System' if it was an automated process
   */
  reviewedBy?: UserReference;
  /**
   * The date the request was reviewed, if applicable. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  reviewedDate?: string;
  /**
   * The state of the shift trade after the update request is processed
   * Allowed values: Unmatched, Matched, Approved, Denied, Expired, Canceled
   */
  state?: "Unmatched" | "Matched" | "Approved" | "Denied" | "Expired" | "Canceled";
}

export interface BusinessUnitActivityCode {
  /**
   * Whether this activity code is active or has been deleted
   */
  active?: boolean;
  /**
   * Whether an agent can select this activity code when creating or editing a time off request. Null if the activity's category is not time off.
   */
  agentTimeOffSelectable?: boolean;
  /**
   * The category of the activity code
   * Allowed values: OnQueueWork, Break, Meal, Meeting, OffQueueWork, TimeOff, Training, Unavailable
   */
  category?: "OnQueueWork" | "Break" | "Meal" | "Meeting" | "OffQueueWork" | "TimeOff" | "Training" | "Unavailable";
  /**
   * Whether an agent is paid while performing this activity
   */
  countsAsPaidTime?: boolean;
  /**
   * Indicates whether or not the activity should be counted as contiguous work time for calculating daily constraints
   */
  countsAsWorkTime?: boolean;
  /**
   * Whether or not this activity code counts toward shrinkage calculations
   */
  countsTowardShrinkage?: boolean;
  /**
   * Whether this is a default activity code
   */
  defaultCode?: boolean;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * Whether this activity code is considered interruptible
   */
  interruptible?: boolean;
  /**
   * The default length of the activity in minutes
   */
  lengthInMinutes?: number;
  /**
   * Version metadata of this activity code
   */
  metadata?: WfmVersionedEntityMetadata;
  name?: string;
  /**
   * Whether this activity code is considered planned or unplanned shrinkage
   */
  plannedShrinkage?: boolean;
  /**
   * Planning groups associated with this activity code
   */
  planningGroups?: PlanningGroupReference[];
  /**
   * The secondary presences of this activity code
   */
  secondaryPresences?: SecondaryPresence[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The style configuration for the activity code
   */
  style?: ActivityCodeStyle;
}

export interface BusinessUnitActivityCodeListing {
  /**
   * URL from which to fetch results for requests with a large result set. If populated, the downloaded data will conform to the same schema as would normally be returned, excepting downloaded data will never itself contain a downloadUrl
   */
  downloadUrl?: string;
  entities?: BusinessUnitActivityCode[];
}

export interface BusinessUnitListItem {
  /**
   * Whether the user has authorization to interact with this business unit
   * @readonly
   */
  authorized?: boolean;
  /**
   * The division to which this entity belongs.
   */
  division?: DivisionReference;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface BusinessUnitListing {
  entities?: BusinessUnitListItem[];
}

export interface BusinessUnitReference {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface BusinessUnitResponse {
  /**
   * The division to which this entity belongs.
   */
  division?: DivisionReference;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Settings for this business unit
   */
  settings?: BusinessUnitSettingsResponse;
}

export interface BusinessUnitSettingsResponse {
  /**
   * Coaching settings
   */
  coaching?: BuActivitySettingsResponse;
  /**
   * Learning settings
   */
  learning?: BuActivitySettingsResponse;
  /**
   * Version metadata for this business unit
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * Notification settings
   */
  notifications?: BuNotificationSettingsResponse;
  /**
   * Scheduling settings
   */
  scheduling?: BuSchedulingSettingsResponse;
  /**
   * Short term forecasting settings
   */
  shortTermForecasting?: BuShortTermForecastingSettings;
  /**
   * The start day of week for this business unit
   * Allowed values: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday
   */
  startDayOfWeek: "Sunday" | "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday";
  /**
   * The time zone for this business unit, using the Olsen tz database format
   */
  timeZone: string;
}

export interface CalendarUrlResponse {
  /**
   * The calendar url for the user to subscribe with supported clients
   */
  calendarUrl?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface CapacityPlanDeleteRequest {
  /**
   * The IDs of the capacity plans to be deleted
   */
  capacityPlanIds: string[];
}

export interface CapacityPlanForecastActualValues {
  /**
   * Forecast average handle time in seconds per interval, ordered by the granularity, starting from the business unit's start day of the week
   */
  averageHandleTimeSecondsPerInterval: number[];
  /**
   * Forecast offered counts per interval, ordered by the granularity, starting from the business unit's start day of the week
   */
  offeredPerInterval: number[];
}

export interface CapacityPlanForecastDistribution {
  /**
   * The day of the week to which this distribution applies
   * Allowed values: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday
   */
  dayOfWeek: "Sunday" | "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday";
  /**
   * Hourly distribution values for the day, ordered from hour 0 to hour 23
   */
  distributionPerInterval: number[];
}

export interface CapacityPlanForecastDistributionValues {
  /**
   * Hourly distribution of forecast average handle time for the forecast week, with one entry per day of the week. Each value is a weighting factor relative to the daily average handle time. Each day's 24 values must average to approximately 1.0 (0.999 to 1.001 to allow for rounding)
   */
  averageHandleTimeDistributions: CapacityPlanForecastDistribution[];
  /**
   * Hourly distribution of forecast offered volume for the forecast week, with one entry per day of the week. Each value is a proportional weight between 0.0 to 1.0. Each day's 24 values must sum to approximately 1.0 (0.999 to 1.001 to allow for rounding)
   */
  offeredDistributions: CapacityPlanForecastDistribution[];
}

export interface CapacityPlanForecastImportSchema {
  /**
   * The first day of the forecast relative to the business unit time zone in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  businessUnitStartDate: string;
  /**
   * The granularity at which forecast values are provided for each planning group
   * Allowed values: Hourly, Daily
   */
  granularity: "Hourly" | "Daily";
  /**
   * The forecast data for the planning groups included in this forecast
   */
  planningGroups: CapacityPlanForecastPlanningGroup[];
}

export interface CapacityPlanForecastImportUpload {
  /**
   * Required headers for the PUT request to the url
   */
  headers?: Record<string, string>;
  /**
   * Always null. Defines the schema of the json body to be PUT to the url. The json body should be gzip encoded before uploading
   */
  uploadBodySchema?: CapacityPlanForecastImportSchema;
  /**
   * The key to pass to the secondary request to start processing of the upload
   */
  uploadKey?: string;
  /**
   * The url to which to PUT the upload body
   */
  url?: string;
}

export interface CapacityPlanForecastImportUploadRequest {
  /**
   * Content length request details for the daily forecast to be imported for the capacity plan
   */
  dailyForecast: UploadUrlRequestBody;
  /**
   * Content length request details for the hourly forecast to be imported for the capacity plan
   */
  hourlyForecast: UploadUrlRequestBody;
}

export interface CapacityPlanForecastImportUploadResponse {
  /**
   * The upload URL, upload key, and required headers for the daily forecast to be imported for the capacity plan
   */
  dailyForecast: CapacityPlanForecastImportUpload;
  /**
   * The upload URL, upload key, and required headers for the hourly forecast to be imported for the capacity plan
   */
  hourlyForecast: CapacityPlanForecastImportUpload;
}

export interface CapacityPlanForecastInputsResponse {
  /**
   * The business unit to which the capacity plan forecast inputs belongs
   */
  businessUnit: BusinessUnitReference;
  /**
   * The capacity plan associated with these forecast inputs
   */
  capacityPlan: CapacityPlanReference;
  /**
   * Forecast inputs always come through downloadUrl, the schema included here is just for documentation
   */
  downloadTemplate?: CapacityPlanForecastInputsTemplate;
  /**
   * The URL to get the forecast inputs for the capacity plan
   */
  downloadUrl: string;
}

export interface CapacityPlanForecastInputsTemplate {
  /**
   * The summary of forecast inputs for this capacity plan, for the selected granularity
   */
  capacityPlanForecastSummary: CapacityPlanForecastMetrics;
  /**
   * Granularity of the intervals
   * Allowed values: Weekly, Monthly
   */
  granularity: "Weekly" | "Monthly";
  /**
   * The list of months covered by this capacity plan, formatted as yyyy-MM, populated for monthly granularity
   */
  months?: string[];
  /**
   * The forecast data for the planning groups
   */
  planningGroupsForecastData: ForecastInputPlanningGroupData[];
  /**
   * The reference date for interval-based data relative to the business unit time zone for the forecast inputs. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  referenceBusinessUnitDate: string;
}

export interface CapacityPlanForecastMetrics {
  /**
   * Average handle time in seconds per requested granularity interval
   */
  averageHandleTime: number[];
  /**
   * Forecast offered counts per requested granularity interval
   */
  volume: number[];
}

export interface CapacityPlanForecastPlanningGroup {
  /**
   * Absolute forecast values for offered counts and average handle time for this planning group. Exactly one of actual or distribution must be provided
   */
  actual?: CapacityPlanForecastActualValues;
  /**
   * Hourly forecast distribution values for offered volume and average handle time for this planning group. Exactly one of actual or distribution must be provided
   */
  distribution?: CapacityPlanForecastDistributionValues;
  /**
   * The ID of the planning group to which the forecast applies
   */
  planningGroupId: string;
}

export interface CapacityPlanImportedForecast {
  /**
   * The number of weeks in the imported forecast
   */
  weekCount: number;
  /**
   * The week date of the imported forecast, relative to the business unit time zone, in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  weekDate: string;
}

export interface CapacityPlanImportedForecastRequest {
  /**
   * The uploadKey returned in the dailyForecast field of the capacity plan forecast upload URL response
   */
  dailyForecastUploadKey: string;
  /**
   * The uploadKey returned in the hourlyForecast field of the capacity plan forecast upload URL response
   */
  hourlyForecastUploadKey: string;
}

export interface CapacityPlanListItem {
  /**
   * The end date for the capacity plan relative to the business unit time zone in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  endBusinessUnitDate: string;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The metadata of this capacity plan
   */
  metadata: CapacityPlanMetadata;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The start date for the capacity plan relative to the business unit time zone in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  startBusinessUnitDate: string;
}

export interface CapacityPlanMetadata {
  /**
   * The user who created the associated entity
   * @readonly
   */
  createdBy?: UserReference;
  /**
   * The date the entity created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  createdDate?: string;
  /**
   * The user who modified the entity
   * @readonly
   */
  modifiedBy: UserReference;
  /**
   * The entity last modified date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  modifiedDate: string;
  /**
   * The version of the capacity plan
   */
  version: number;
}

export interface CapacityPlanMetricsSummary {
  /**
   * The sum of all staffing group attrition full time equivalent in the capacity plan, aggregated by the selected time granularity
   */
  attritionFullTimeEquivalentCount: number[];
  /**
   * The total attrition percentage of staffing groups in the capacity plan in the scale of 0.0-100.0, aggregated by the selected time granularity
   */
  attritionPercentage: number[];
  /**
   * The total sum of all staffing group end of month planned full time equivalent for this capacity plan, aggregated by the selected time granularity
   */
  endOfMonthPlannedFullTimeEquivalentCount?: number[];
  /**
   * The sum of all staffing group extra or under time full time equivalent count in the capacity plan, aggregated by the selected time granularity
   */
  extraTimeUnderTimeFullTimeEquivalentCount: number[];
  /**
   * The sum of all staffing groups net full time equivalent in the capacity plan, aggregated by the selected time granularity
   */
  netFullTimeEquivalentCount: number[];
  /**
   * The sum of all staffing group new hire full time equivalent in the capacity plan, aggregated by the selected time granularity
   */
  newHireFullTimeEquivalentCount: number[];
  /**
   * The planned full time equivalent for all staffing groups in the capacity plan, aggregated by the selected time granularity
   */
  plannedFullTimeEquivalentCount: number[];
  /**
   * The total staff requirements for all planning groups in the capacity plan, aggregated by the selected time granularity
   */
  requiredStaffFullTimeEquivalentCount: number[];
  /**
   * The sum of all staffing groups shrinkage full time equivalent, aggregated by the selected time granularity
   */
  shrinkageFullTimeEquivalentCount: number[];
  /**
   * The total shrinkage percentage of all staffing groups in the capacity plan in the scale of 0.0-100.0, aggregated by the selected time granularity
   */
  shrinkagePercentage: number[];
  /**
   * The difference between the summary of planning group required full time equivalent and planned full time equivalent, aggregated by the selected time granularity
   */
  staffingOverUnderFullTimeEquivalentCount: number[];
  /**
   * The total starting full time equivalent for all staffing groups in the capacity plan, aggregated by the selected time granularity
   */
  startingFullTimeEquivalentCount: number[];
  /**
   * The sum of all staffing group projected transfers of agents into or out of this capacity plan, aggregated by the selected time granularity
   */
  transfersFullTimeEquivalentCount: number[];
}

export interface CapacityPlanReference {
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface CapacityPlanRequest {
  /**
   * Description of the capacity plan
   */
  description?: string;
  /**
   * The end date for the capacity plan relative to the business unit time zone in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  endBusinessUnitDate: string;
  /**
   * The generated forecast for this capacity plan. Exactly one of forecast or importedForecast must be provided
   */
  forecast?: BuShortTermForecastReference;
  /**
   * The weekly hours used to calculate full time equivalent agents
   */
  fullTimeEquivalentWeeklyHours: number;
  /**
   * The externally imported forecast for this capacity plan. Exactly one of forecast or importedForecast must be provided
   */
  importedForecast?: CapacityPlanImportedForecastRequest;
  /**
   * The name of the capacity plan
   */
  name: string;
  /**
   * List of staffing group allocations to be used for the capacity plan
   */
  staffingGroupAllocations: CreateStaffingGroupAllocation[];
  /**
   * The start date for the capacity plan relative to the business unit time zone in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  startBusinessUnitDate: string;
}

export interface CapacityPlanResponse {
  /**
   * Description of the capacity plan
   */
  description?: string;
  /**
   * The end date for the capacity plan relative to the business unit time zone in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  endBusinessUnitDate: string;
  /**
   * The generated forecast for this capacity plan. Null when the capacity plan uses other forecast types
   */
  forecast?: BuShortTermForecastReference;
  /**
   * The weekly hours used to calculate full time equivalent agents
   */
  fullTimeEquivalentWeeklyHours: number;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The externally imported forecast for this capacity plan. Null when the capacity plan uses other forecast types
   */
  importedForecast?: CapacityPlanImportedForecast;
  /**
   * The metadata of this capacity plan
   */
  metadata: CapacityPlanMetadata;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The start date for the capacity plan relative to the business unit time zone in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  startBusinessUnitDate: string;
}

export interface CapacityPlanStaffingGroupAllocationsResponse {
  /**
   * The capacity plan to which the staffing groups belong
   */
  capacityPlan: CapacityPlanReference;
  /**
   * Staffing groups allocation results always come through downloadUrl, the schema included here is just for documentation
   */
  downloadTemplate?: StaffingGroupAllocationsResponseTemplate;
  /**
   * The URL to download the staffing group allocations
   */
  downloadUrl: string;
  /**
   * The weekly hours used to calculate full time equivalent agents
   */
  fullTimeEquivalentWeeklyHours: number;
}

export interface CapacityPlanStaffingGroupMetricChangeHistoryListResponse {
  entities?: StaffingGroupMetricChangeResponse[];
}

export interface CapacityPlanStaffingGroupMetricChangeResponse {
  /**
   * The user who created the metric change
   */
  createdBy: UserReference;
  /**
   * The date the entity was created, in ISO-8601 format
   */
  createdDate: string;
  /**
   * The metric which is going to be modified for the selected staffing groups
   * Allowed values: StartingWeeklyFullTimeEquivalentCount, NewHiresFullTimeEquivalentCount, AttritionPercentage, ShrinkagePercentage, TransfersFullTimeEquivalentCount, ExtraTimeUnderTimeFullTimeEquivalentCount
   */
  metric: "StartingWeeklyFullTimeEquivalentCount" | "NewHiresFullTimeEquivalentCount" | "AttritionPercentage" | "ShrinkagePercentage" | "TransfersFullTimeEquivalentCount" | "ExtraTimeUnderTimeFullTimeEquivalentCount";
  /**
   * Notes about the staffing groups metric changes
   */
  notes?: string;
  /**
   * The number of weeks to which the metric change applies
   */
  numberOfWeeks: number;
  /**
   * The staffing groups affected by the metric change
   */
  staffingGroups: StaffingGroupReference[];
  /**
   * Full time equivalent transfer from one staffing group to another
   */
  transfersFullTimeEquivalent?: TransfersFullTimeEquivalent;
  /**
   * The value of the metric
   */
  value: number;
  /**
   * The version of the capacity plan
   */
  version: number;
  /**
   * The start number of the week (starting from 1) to which the metric change applies, related to numberOfWeeks
   */
  weekStartNumber: number;
}

export interface CapacityPlanStaffingRequirementResult {
  /**
   * The business unit to which the capacity plan belongs
   */
  businessUnit: BusinessUnitReference;
  /**
   * The capacity plan for which requirements are generated
   */
  capacityPlan: CapacityPlanReference;
  /**
   * Staffing requirement results always come through downloadUrl, the schema included here is just for documentation
   */
  downloadTemplate?: StaffingRequirementResultResponseTemplate;
  /**
   * The URL to get the requirements results for the capacity plan. It will be populated if the status is 'Complete'
   */
  downloadUrl?: string;
  /**
   * The error code when status is 'Failed'
   * Allowed values: TimedOut, NoData, ClientDataInvalid, ConfigurationInvalid, RequirementsFailed
   */
  errorCode?: "TimedOut" | "NoData" | "ClientDataInvalid" | "ConfigurationInvalid" | "RequirementsFailed";
  /**
   * Granularity of the intervals
   * Allowed values: Weekly, Monthly
   */
  granularity: "Weekly" | "Monthly";
  /**
   * The reference date for interval-based data relative to the business unit time zone for the requirements. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  referenceBusinessUnitDate: string;
  /**
   * The status of the requirement generation of the capacity plan
   * Allowed values: Processing, Complete, Canceled, Error
   */
  status: "Processing" | "Complete" | "Canceled" | "Error";
}

export interface CapacityPlanningPlanningGroupAllocation {
  /**
   * The weekly difference between the total planned full time equivalent and the required staff
   */
  overUnderFullTimeEquivalentCount: number[];
  /**
   * The planning group ID to which the capacity planning allocations apply
   */
  planningGroupId: string;
  /**
   * The weekly required staff to this planning group
   */
  requiredStaffFullTimeEquivalentCount: number[];
  /**
   * The weekly planned full time equivalent contributions from associated staffing groups
   */
  staffingGroupFullTimeEquivalentContributions: StaffingGroupFullTimeEquivalentContribution[];
  /**
   * The total weekly full time equivalent planned for this planning group, based on the associated staffing groups
   */
  totalPlannedFullTimeEquivalentCount: number[];
}

export interface CapacityPlansListResponse {
  entities?: CapacityPlanListItem[];
}

export interface ConstraintConflictMessage {
  /**
   * Messages for the set of conflicted work plan constraints. Each element indicates the message of a work plan constraint that is conflicted in the set
   */
  conflictedConstraintMessages?: WorkPlanConstraintMessage[];
  /**
   * Message for how to resolve a set of conflicted work plan constraints
   */
  message?: WorkPlanConstraintConflictMessage;
}

export interface CopyBuForecastRequest {
  /**
   * The description for the forecast
   */
  description: string;
  /**
   * The start date of the new forecast to create from the existing forecast. Must correspond to the start day of week for the business unit. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  weekDate: string;
}

export interface CopyCapacityPlanRequest {
  /**
   * Description of the new capacity plan
   */
  description?: string;
  /**
   * The end date for the capacity plan relative to the business unit time zone in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  endBusinessUnitDate: string;
  /**
   * The generated forecast for the capacity plan. Uses forecast from original capacity plan if not specified
   */
  forecast?: ValueWrapperBuShortTermForecastReference;
  /**
   * The externally imported forecast for the capacity plan. Uses forecast from original capacity plan if not specified
   */
  importedForecast?: ValueWrapperCapacityPlanImportedForecastRequest;
  /**
   * The name of the new capacity plan
   */
  name: string;
  /**
   * The start date for the capacity plan relative to the business unit time zone in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  startBusinessUnitDate: string;
}

export interface CopyScheduleBid {
  /**
   * The name of the new schedule bid
   */
  name: string;
}

export interface CopyWorkPlan {
  /**
   * Name of the copied work plan
   */
  name: string;
}

export interface CopyWorkPlanBid {
  /**
   * The name of the new work plan bid
   */
  name: string;
}

export interface CopyWorkPlanRotationRequest {
  /**
   * Name to apply to the new copy of the work plan rotation
   */
  name: string;
}

export interface CreateActivityCodeRequest {
  /**
   * Whether an agent can select this activity code when creating or editing a time off request
   */
  agentTimeOffSelectable?: boolean;
  /**
   * The activity code's category
   * Allowed values: OnQueueWork, Break, Meal, Meeting, OffQueueWork, TimeOff, Training, Unavailable
   */
  category: "OnQueueWork" | "Break" | "Meal" | "Meeting" | "OffQueueWork" | "TimeOff" | "Training" | "Unavailable";
  /**
   * Whether an agent is paid while performing this activity
   */
  countsAsPaidTime?: boolean;
  /**
   * Indicates whether or not the activity should be counted as work time
   */
  countsAsWorkTime?: boolean;
  /**
   * Whether or not this activity code counts toward shrinkage calculations
   */
  countsTowardShrinkage?: boolean;
  /**
   * Whether this activity code is considered interruptible
   */
  interruptible?: boolean;
  /**
   * The default length of the activity in minutes
   */
  lengthInMinutes?: number;
  /**
   * The name of the activity code
   */
  name: string;
  /**
   * Whether this activity code is considered planned or unplanned shrinkage
   */
  plannedShrinkage?: boolean;
  /**
   * The planning group IDs associated with this activity code
   */
  planningGroupIds?: string[];
  /**
   * The secondary presences of this activity code
   */
  secondaryPresences?: SecondaryPresence[];
  /**
   * The style configuration for the activity code
   */
  style?: ActivityCodeStyle;
}

export interface CreateActivityPlanRequest {
  /**
   * The activity code associated with the activity plan
   */
  activityCodeId: string;
  /**
   * Attendee search rule for this activity plan
   */
  attendeesSearchRule?: UserSearchRule;
  /**
   * Whether the activity should count as paid time
   */
  countsAsPaidTime: boolean;
  /**
   * The description of the activity plan
   */
  description?: string;
  /**
   * Whether the sessions created by this activity plan should be facilitated
   */
  facilitated?: boolean;
  /**
   * Facilitator search rule for this activity plan
   */
  facilitatorsSearchRule?: UserSearchRule;
  /**
   * Fixed availability configuration for the activity plan
   */
  fixedAvailability?: FixedAvailability[];
  /**
   * Group settings for the activity plan
   */
  groupSettings?: GroupSettings;
  /**
   * The initial scheduling period for the activity plan
   */
  initialSchedulePeriod: SchedulingPeriod;
  /**
   * The length in minutes of the activity plan
   */
  lengthMinutes: number;
  /**
   * The management units to which this activity plan applies. Empty list or null means this activity plan applies to the entire business unit
   */
  managementUnitIds?: string[];
  /**
   * The name of the activity plan
   */
  name: string;
  /**
   * The optimization objective of this activity plan
   * Allowed values: FavorServiceGoals, FavorSchedulingAll
   */
  optimizationObjective: "FavorServiceGoals" | "FavorSchedulingAll";
  /**
   * Settings controlling recurrence for the activity plan. If not set the activity plan will only occur once
   */
  recurrenceSettings?: RecurrenceSettings;
  /**
   * Allowable service goal impact override settings for this activity plan. If not set the business unit setting will be used
   */
  serviceGoalImpactOverrides?: ActivityPlanServiceGoalImpactOverrides;
  /**
   * The valid start times available when scheduling sessions
   */
  startTimeIncrementMinutes?: number;
  /**
   * The state of this activity plan
   * Allowed values: Active, Inactive
   */
  state: "Active" | "Inactive";
  /**
   * Transition time in minutes between facilitated sessions
   */
  transitionTimeMinutes: number;
  /**
   * The type of the activity plan
   * Allowed values: Individual, Group
   */
  type: "Individual" | "Group";
}

export interface CreateAdherenceAdjustmentsReasonCodeRequest {
  /**
   * The display name of the reason code
   */
  name: string;
  /**
   * The state of the reason code
   * Allowed values: Active, Inactive
   */
  state: "Active" | "Inactive";
}

export interface CreateAdherenceAdjustmentsReasonCodesBulkRequest {
  /**
   * The reason codes to create
   */
  reasonCodes: CreateAdherenceAdjustmentsReasonCodeRequest[];
}

export interface CreateAdminTimeOffRequest {
  /**
   * The ID of the activity code associated with this time off request. Activity code must be of the TimeOff category
   */
  activityCodeId: string;
  /**
   * Daily duration in minutes applied to all days of this time off request. Ignored if durationMinutes is specified. At least one of dailyDurationMinutes or durationMinutes is required
   */
  dailyDurationMinutes?: number;
  /**
   * Duration in minutes for each day of this time off request. Must match the size of fullDayManagementUnitDates or partialDayStartDateTimes. At least one of dailyDurationMinutes or durationMinutes is required
   */
  durationMinutes?: number[];
  /**
   * Earliest start offset in minutes for each full-day request date. Values may be null when time-off estimation is disabled or no estimate is available
   */
  fullDayEarliestStartOffsetMinutes?: number[];
  /**
   * Latest end offset in minutes for each full-day request date. Values may be null when time-off estimation is disabled or no estimate is available
   */
  fullDayLatestEndOffsetMinutes?: number[];
  /**
   * A set of dates in yyyy-MM-dd format.  Should be interpreted in the management unit's configured time zone
   */
  fullDayManagementUnitDates?: string[];
  /**
   * Notes about the time off request
   */
  notes?: string;
  /**
   * Whether this is a paid time off request. Defaults to the activity code's paid value if not specified
   */
  paid?: boolean;
  /**
   * A set of start date-times in ISO-8601 format for partial day requests
   */
  partialDayStartDateTimes?: string[];
  /**
   * Payable minutes for each day of this time off request, representing scheduled paid time displaced by this request. Defaults to dailyDurationMinutes if not specified
   */
  payableMinutes?: number[];
  /**
   * The status of this time off request
   * Allowed values: PENDING, APPROVED
   */
  status: "PENDING" | "APPROVED";
  /**
   * A set of IDs for users to associate with this time off request
   */
  users: UserReference[];
}

export interface CreateAgentTimeOffRequest {
  /**
   * The ID of the activity code associated with this time off request. Activity code must be of the TimeOff category
   */
  activityCodeId: string;
  /**
   * Daily duration in minutes applied to all days of this time off request. Ignored if durationMinutes is specified. At least one of dailyDurationMinutes or durationMinutes is required
   */
  dailyDurationMinutes?: number;
  /**
   * Duration in minutes for each day of this time off request. Must match the size of fullDayManagementUnitDates or partialDayStartDateTimes. At least one of dailyDurationMinutes or durationMinutes is required
   */
  durationMinutes?: number[];
  /**
   * Earliest start offset in minutes for each full-day request date. Values may be null when time-off estimation is disabled or no estimate is available
   */
  fullDayEarliestStartOffsetMinutes?: number[];
  /**
   * Latest end offset in minutes for each full-day request date. Values may be null when time-off estimation is disabled or no estimate is available
   */
  fullDayLatestEndOffsetMinutes?: number[];
  /**
   * A set of dates in yyyy-MM-dd format.  Should be interpreted in the management unit's configured time zone
   */
  fullDayManagementUnitDates?: string[];
  /**
   * Notes about the time off request
   */
  notes?: string;
  /**
   * A set of start date-times in ISO-8601 format for partial day requests
   */
  partialDayStartDateTimes?: string[];
  /**
   * Payable minutes for each day of this time off request, representing scheduled paid time displaced by this request. Defaults to dailyDurationMinutes if not specified
   */
  payableMinutes?: number[];
}

export interface CreateAlternativeShiftTradeRequest {
  /**
   * The granularity of alternative shifts to be traded
   * Allowed values: Daily
   */
  alternativeShiftTradeGranularity: "Daily";
  /**
   * A list of offered shift reference keys an agent wants to drop
   */
  dropShiftReferenceKeys?: string[];
  /**
   * The date when the trade will expire in ISO-8601 format. The trade cannot be approved after expiration
   */
  expirationDate?: string;
  /**
   * The ID of this alternative shift job
   */
  jobId: string;
  /**
   * A list of offered shift reference keys an agent wants to pick up
   */
  pickupShiftReferenceKeys?: string[];
  /**
   * Optional note for supervisors to review during alternative shift trade approval
   */
  reviewNote?: string;
}

export interface CreateBusinessUnitRequest {
  /**
   * The ID of the division to which the business unit should be added
   */
  divisionId: string;
  /**
   * The name of the business unit
   */
  name: string;
  /**
   * Configuration for the business unit
   */
  settings: CreateBusinessUnitSettingsRequest;
}

export interface CreateBusinessUnitSettingsRequest {
  /**
   * Coaching settings
   */
  coaching?: BuActivitySettingsRequest;
  /**
   * Learning settings
   */
  learning?: BuActivitySettingsRequest;
  /**
   * Notification settings
   */
  notifications?: BuNotificationSettingsRequest;
  /**
   * Scheduling settings
   */
  scheduling?: BuSchedulingSettingsRequest;
  /**
   * Short term forecasting settings
   */
  shortTermForecasting?: BuShortTermForecastingSettings;
  /**
   * The start day of week for this business unit
   * Allowed values: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday
   */
  startDayOfWeek: "Sunday" | "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday";
  /**
   * The time zone for this business unit, using the Olsen tz database format
   */
  timeZone: string;
}

export interface CreateCapacityPlanStaffingGroupMetricChangeRequest {
  /**
   * The metric which is going to be modified for the selected staffing groups
   * Allowed values: StartingWeeklyFullTimeEquivalentCount, NewHiresFullTimeEquivalentCount, AttritionPercentage, ShrinkagePercentage, TransfersFullTimeEquivalentCount, ExtraTimeUnderTimeFullTimeEquivalentCount
   */
  metric: "StartingWeeklyFullTimeEquivalentCount" | "NewHiresFullTimeEquivalentCount" | "AttritionPercentage" | "ShrinkagePercentage" | "TransfersFullTimeEquivalentCount" | "ExtraTimeUnderTimeFullTimeEquivalentCount";
  /**
   * Notes about the staffing groups metric changes
   */
  notes?: string;
  /**
   * The number of weeks to which the metric change applies
   */
  numberOfWeeks: number;
  /**
   * The IDs of the staffing groups affected by the metric change
   */
  staffingGroupIds: string[];
  /**
   * Full time equivalent transfer from one staffing group to another
   */
  transfersFullTimeEquivalent?: TransfersFullTimeEquivalent;
  /**
   * The value of the metric
   */
  value: number;
  /**
   * The version of the capacity plan
   */
  version: number;
  /**
   * The start number of the week (starting from 1) to which the metric change applies, related to numberOfWeeks
   */
  weekStartNumber: number;
}

export interface CreateManagementUnitApiRequest {
  /**
   * The id of the business unit to which this management unit belongs
   */
  businessUnitId: string;
  /**
   * The id of the division to which this management unit belongs.  Defaults to home division ID
   */
  divisionId?: string;
  /**
   * The name of the management unit
   */
  name: string;
  /**
   * The configuration for the management unit.  If omitted, reasonable defaults will be assigned
   */
  settings?: CreateManagementUnitSettingsRequest;
  /**
   * The configured first day of the week for scheduling and forecasting purposes. Moving to Business Unit
   * Allowed values: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday
   */
  startDayOfWeek?: "Sunday" | "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday";
  /**
   * The default time zone to use for this management unit.  Moving to Business Unit
   */
  timeZone?: string;
}

export interface CreateManagementUnitSettingsRequest {
  /**
   * Adherence settings for this management unit
   */
  adherence?: AdherenceSettings;
  /**
   * Scheduling settings for this management unit
   */
  scheduling?: SchedulingSettingsRequest;
  /**
   * Shift trade settings for this management unit
   */
  shiftTrading?: ShiftTradeSettings;
  /**
   * Short term forecasting settings for this management unit.  Moving to Business Unit
   */
  shortTermForecasting?: ShortTermForecastingSettings;
  /**
   * Time off request settings for this management unit
   */
  timeOff?: TimeOffSettingsRequest;
}

export interface CreatePlanningGroupRequest {
  /**
   * The name of the planning group
   */
  name: string;
  /**
   * Set of route paths to associate with the planning group
   */
  routePaths: RoutePathRequest[];
  /**
   * The ID of the service goal template to associate with this planning group
   */
  serviceGoalTemplateId: string;
}

export interface CreateScheduleBid {
  /**
   * The type of agent ranking selected for this bid
   * Allowed values: HireDate, Performance
   */
  agentRankingType: "HireDate" | "Performance";
  /**
   * The bid end date relative to the business unit time zone in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  bidWindowEndDate: string;
  /**
   * The bid start date where agents start participating in schedule bidding relative to the business unit time zone in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  bidWindowStartDate: string;
  /**
   * The date when schedule sets would be effective for schedule generation relative to the business unit time zone in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  effectiveDate: string;
  /**
   * If true, all existing overrides, work plan rotations will be ended one day before effective date of this bid
   */
  endOverridesAndRotations?: boolean;
  /**
   * The selected forecast used for schedule set generation for this bid
   */
  forecast?: BuShortTermForecastWeekReference;
  /**
   * The name of the schedule bid
   */
  name: string;
  /**
   * Ranking tiebreaker to be used
   * Allowed values: HireDate, Performance, Custom, RandomlyAssign
   */
  rankingTiebreakerType: "HireDate" | "Performance" | "Custom" | "RandomlyAssign";
  /**
   * The number of weeks to generate schedule set through this bid
   */
  weeksToSchedule: number;
}

export interface CreateServiceGoalTemplate {
  /**
   * Abandon rate targets for this service goal template
   */
  abandonRate?: BuAbandonRate;
  /**
   * Average speed of answer targets for this service goal template
   */
  averageSpeedOfAnswer?: BuAverageSpeedOfAnswer;
  /**
   * Settings controlling max percent increase and decrease of service goals for this service goal template
   */
  impactOverride?: ServiceGoalTemplateImpactOverride;
  /**
   * The name of the service goal template.
   */
  name: string;
  /**
   * Service level targets for this service goal template
   */
  serviceLevel?: BuServiceLevel;
}

export interface CreateStaffingGroupAllocation {
  /**
   * The attrition percentage of the staffing group that can be used for all weeks in the planning period, in the scale of 0 - 100
   */
  initialAttritionPercentage: number;
  /**
   * The shrinkage percentage of the staffing group that can be used for all weeks in the planning period, in the scale of 0 - 100
   */
  initialShrinkagePercentage: number;
  /**
   * The ID of the staffing group used in this capacity plan
   */
  staffingGroupId: string;
  /**
   * The weekly count of full time equivalent agents in the staffing group that can be used for the first week of the planning period
   */
  startingWeeklyFullTimeEquivalentCount: number;
}

export interface CreateStaffingGroupRequest {
  /**
   * The ID of the management unit to which the staffing group users belong. If undefined the staffing group can include users from the entire business unit
   */
  managementUnitId?: string;
  /**
   * The name of the staffing group
   */
  name: string;
  /**
   * The set of planning group IDs to associate with the staffing group
   */
  planningGroupIds?: string[];
  /**
   * The set of user IDs to associate with the staffing group
   */
  userIds?: string[];
}

export interface CreateTimeOffLimitRequest {
  /**
   * Deprecated. The default limit value in minutes per granularity. If not specified, then 0 is assumed, which means there are no time off minutes available
   */
  defaultLimitMinutes?: number;
  /**
   * Deprecated. Granularity choice for time off limit. If not specified, 'Daily' is assumed
   * Allowed values: Daily, FifteenMinutes
   */
  granularity?: "Daily" | "FifteenMinutes";
}

export interface CreateTimeOffPlanBusinessUnitAssociation {
  /**
   * The IDs of management units to which this time-off plan applies. This must not be set if staffingGroupIds is populated
   */
  managementUnitIds?: string[];
  /**
   * The IDs of staffing groups to which this time-off plan applies. This must not be set if managementUnitIds is populated
   */
  staffingGroupIds?: string[];
}

export interface CreateTimeOffPlanManagementUnitAssociation {
  /**
   * The ID of the management unit to which this time-off plan belongs
   */
  managementUnitId: string;
  /**
   * A IDs of staffing groups to which this time-off plan applies. If not defined, the plan is applied to the management unit
   */
  staffingGroupIds?: string[];
}

export interface CreateTimeOffPlanRequest {
  /**
   * Deprecated. Whether this time off plan should be used by agents.
   */
  active: boolean;
  /**
   * Deprecated. The set of activity code IDs to associate with this time off plan.
   */
  activityCodeIds?: string[];
  /**
   * Deprecated. Auto approval rule for the time off plan.
   * Allowed values: Never, Always, CheckLimits, CheckActivityCodes, CheckLimitsAndActivityCodes
   */
  autoApprovalRule: "Never" | "Always" | "CheckLimits" | "CheckActivityCodes" | "CheckLimitsAndActivityCodes";
  /**
   * Deprecated. The number of days before the time off request start date for when the request will be expired from the waitlist.
   */
  daysBeforeStartToExpireFromWaitlist?: number;
  /**
   * Deprecated. Time off type, if this time off plan is associated with the integration.
   */
  hrisTimeOffType?: HrisTimeOffType;
  /**
   * Deprecated. The name of this time off plan.
   */
  name: string;
  /**
   * Deprecated. The set of time off limit IDs to associate with this time off plan.
   */
  timeOffLimitIds?: string[];
}

export interface CreateWorkPlan {
  /**
   * Agents in this work plan
   */
  agents?: UserReference[];
  /**
   * Whether to constrain the maximum consecutive working days
   */
  constrainMaximumConsecutiveWorkingDays?: boolean;
  /**
   * Whether to constrain the maximum consecutive working weekends
   */
  constrainMaximumConsecutiveWorkingWeekends?: boolean;
  /**
   * Whether to constrain the maximum working weekends in the planning period
   */
  constrainMaximumWorkingWeekendsPerPlanningPeriod?: boolean;
  /**
   * Whether the minimum time between shifts constraint is enabled for this work plan
   */
  constrainMinimumTimeBetweenShifts?: boolean;
  /**
   * Whether paid time granularity should be constrained for this workplan
   */
  constrainPaidTimeGranularity?: boolean;
  /**
   * Whether the weekly paid time constraint is enabled for this work plan
   */
  constrainWeeklyPaidTime?: boolean;
  /**
   * Whether the work plan is enabled for scheduling
   */
  enabled?: boolean;
  /**
   * Whether the weekly paid time constraint is flexible for this work plan
   */
  flexibleWeeklyPaidTime?: boolean;
  /**
   * The maximum number of consecutive days that agents assigned to this work plan are allowed to work. Used if constrainMaximumConsecutiveWorkingDays == true
   */
  maximumConsecutiveWorkingDays?: number;
  /**
   * The maximum number of consecutive weekends that agents who are assigned to this work plan are allowed to work
   */
  maximumConsecutiveWorkingWeekends?: number;
  /**
   * Maximum number days in a week allowed to be scheduled for this work plan
   */
  maximumDays?: number;
  /**
   * Maximum days off in the planning period
   */
  maximumDaysOffPerPlanningPeriod?: number;
  /**
   * Maximum paid minutes in the planning period
   */
  maximumPaidMinutesPerPlanningPeriod?: number;
  /**
   * Maximum working weekends in the planning period
   */
  maximumWorkingWeekendsPerPlanningPeriod?: number;
  /**
   * Minimum amount of consecutive non working minutes per week that agents who are assigned this work plan are allowed to have off
   */
  minimumConsecutiveNonWorkingMinutesPerWeek?: number;
  /**
   * Minimum days off in the planning period
   */
  minimumDaysOffPerPlanningPeriod?: number;
  /**
   * Minimum paid minutes in the planning period
   */
  minimumPaidMinutesPerPlanningPeriod?: number;
  /**
   * The time period in minutes for the duration between the start times of two consecutive working days
   */
  minimumShiftStartDistanceMinutes?: number;
  /**
   * Minimum time between shifts in minutes defined in this work plan. Used if constrainMinimumTimeBetweenShifts == true
   */
  minimumTimeBetweenShiftsMinutes?: number;
  /**
   * The minimum number of days that agents assigned to a work plan must work per week
   */
  minimumWorkingDaysPerWeek?: number;
  /**
   * Name of this work plan
   */
  name: string;
  /**
   * Optional days to schedule for this work plan
   */
  optionalDays?: SetWrapperDayOfWeek;
  /**
   * Granularity in minutes allowed for shift paid time in this work plan. Used if constrainPaidTimeGranularity == true
   */
  paidTimeGranularityMinutes?: number;
  /**
   * The length of the period over which the maximum shift start time variance is applied
   * Allowed values: Weekly, PlanningPeriod
   */
  shiftStartVariancePeriod?: "Weekly" | "PlanningPeriod";
  /**
   * This constraint ensures that an agent starts each workday within a user-defined time threshold
   * Allowed values: ShiftStart, ShiftStartAndPaidDuration
   */
  shiftStartVarianceType?: "ShiftStart" | "ShiftStartAndPaidDuration";
  /**
   * Variance in minutes among start times of shifts in this work plan
   */
  shiftStartVariances?: ListWrapperShiftStartVariance;
  /**
   * Shifts in this work plan
   */
  shifts?: CreateWorkPlanShift[];
  /**
   * Exact weekly paid time in minutes for this work plan. Used if flexibleWeeklyPaidTime == false
   */
  weeklyExactPaidMinutes?: number;
  /**
   * Maximum weekly paid time in minutes for this work plan. Used if flexibleWeeklyPaidTime == true
   */
  weeklyMaximumPaidMinutes?: number;
  /**
   * Minimum weekly paid time in minutes for this work plan. Used if flexibleWeeklyPaidTime == true
   */
  weeklyMinimumPaidMinutes?: number;
}

export interface CreateWorkPlanActivity {
  /**
   * ID of the activity code associated with this activity
   */
  activityCodeId?: string;
  /**
   * Whether the activity duration is counted towards contiguous work time
   */
  countsAsContiguousWorkTime?: boolean;
  /**
   * Whether the activity is paid
   */
  countsAsPaidTime?: boolean;
  /**
   * Description of the activity
   */
  description?: string;
  /**
   * Earliest activity start in offset minutes relative to shift start time if startTimeIsRelativeToShiftStart == true else its based on midnight. Used if flexibleStartTime == true
   */
  earliestStartTimeMinutes?: number;
  /**
   * Exact activity start in offset minutes relative to shift start time if startTimeIsRelativeToShiftStart == true else its based on midnight. Used if flexibleStartTime == false
   */
  exactStartTimeMinutes?: number;
  /**
   * Whether the start time of the activity is flexible
   */
  flexibleStartTime?: boolean;
  /**
   * Latest activity start in offset minutes relative to shift start time if startTimeIsRelativeToShiftStart == true else its based on midnight. Used if flexibleStartTime == true
   */
  latestStartTimeMinutes?: number;
  /**
   * Length of the activity in minutes
   */
  lengthMinutes?: number;
  /**
   * The maximum duration between shift item (e.g., break or meal) end and shift end in minutes
   */
  maximumLengthFromShiftEndMinutes?: number;
  /**
   * The minimum duration between shift item (e.g., break or meal) end and shift end in minutes
   */
  minimumLengthFromShiftEndMinutes?: number;
  /**
   * The minimum duration between shift start and shift item (e.g., break or meal) start in minutes
   */
  minimumLengthFromShiftStartMinutes?: number;
  /**
   * Increment in offset minutes that would contribute to different possible start times for the activity
   */
  startTimeIncrementMinutes?: number;
  /**
   * Whether the start time of the activity is relative to the start time of the shift it belongs to
   */
  startTimeIsRelativeToShiftStart?: boolean;
}

/**
 * Create work plan bid model
 */
export interface CreateWorkPlanBid {
  /**
   * The type of agent ranking selected for this bid
   * Allowed values: HireDate, Performance
   */
  agentRankingType: "HireDate" | "Performance";
  /**
   * The bid end date in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  bidWindowEndDate: string;
  /**
   * The bid start date where agents start participate in work plan bidding in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  bidWindowStartDate: string;
  /**
   * The date when agents will be assigned to the new work plan in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  effectiveDate: string;
  /**
   * If true, all existing overrides, workplan rotations will be ended one day before effective date of this bid
   */
  endOverridesAndRotations?: boolean;
  /**
   * The selected forecast in this work plan bid
   */
  forecast?: BuShortTermForecastWeekReference;
  /**
   * The name of the work plan bid
   */
  name: string;
  /**
   * Ranking tiebreaker to be used
   * Allowed values: HireDate, Performance, Custom, RandomlyAssign
   */
  rankingTiebreakerType: "HireDate" | "Performance" | "Custom" | "RandomlyAssign";
  /**
   * The work plan fields visible to agents whenever work plan preferences are made
   */
  workPlanFieldsVisibleToAgents: string[];
}

export interface CreateWorkPlanShift {
  /**
   * Activities configured for this shift
   */
  activities?: CreateWorkPlanActivity[];
  /**
   * Whether the contiguous time constraint for the shift is enabled
   */
  constrainContiguousWorkTime?: boolean;
  /**
   * Whether day off rule is enabled
   */
  constrainDayOff?: boolean;
  /**
   * Whether the earliest stop time constraint for the shift is enabled
   */
  constrainEarliestStopTime?: boolean;
  /**
   * Whether the latest stop time constraint for the shift is enabled
   */
  constrainLatestStopTime?: boolean;
  /**
   * Whether the latest stop time constraint for the shift is enabled.  Deprecated, use constrainLatestStopTime instead
   */
  constrainStopTime?: boolean;
  /**
   * The day off rule for agents to have next day off or previous day off. used if constrainDayOff = true
   * Allowed values: NextDayOff, PreviousDayOff
   */
  dayOffRule?: "NextDayOff" | "PreviousDayOff";
  /**
   * Days of the week applicable for this shift
   */
  days?: SetWrapperDayOfWeek;
  /**
   * Earliest start time of the shift defined as offset minutes from midnight. Used if flexibleStartTime == true
   */
  earliestStartTimeMinutesFromMidnight?: number;
  /**
   * This is the earliest time a shift can end
   */
  earliestStopTimeMinutesFromMidnight?: number;
  /**
   * Exact paid time in minutes configured for the shift. Used if flexiblePaidTime == false
   */
  exactPaidTimeMinutes?: number;
  /**
   * Exact start time of the shift defined as offset minutes from midnight. Used if flexibleStartTime == false
   */
  exactStartTimeMinutesFromMidnight?: number;
  /**
   * Whether the paid time setting for the shift is flexible
   */
  flexiblePaidTime?: boolean;
  /**
   * Whether the start time of the shift is flexible
   */
  flexibleStartTime?: boolean;
  /**
   * Latest start time of the shift defined as offset minutes from midnight. Used if flexibleStartTime == true
   */
  latestStartTimeMinutesFromMidnight?: number;
  /**
   * Latest stop time of the shift defined as offset minutes from midnight. Used if constrainStopTime == true
   */
  latestStopTimeMinutesFromMidnight?: number;
  /**
   * Maximum contiguous time in minutes configured for the shift. Used if constrainContiguousWorkTime == true
   */
  maximumContiguousWorkTimeMinutes?: number;
  /**
   * Maximum paid time in minutes configured for the shift. Used if flexiblePaidTime == true
   */
  maximumPaidTimeMinutes?: number;
  /**
   * Minimum contiguous time in minutes configured for the shift. Used if constrainContiguousWorkTime == true
   */
  minimumContiguousWorkTimeMinutes?: number;
  /**
   * Minimum paid time in minutes configured for the shift. Used if flexiblePaidTime == true
   */
  minimumPaidTimeMinutes?: number;
  /**
   * Name of the shift
   */
  name: string;
  /**
   * Planning period constraints
   */
  planningPeriodConstraints?: PlanningPeriodShiftConstraints;
  /**
   * Increment in offset minutes that would contribute to different possible start times for the shift. Used if flexibleStartTime == true
   */
  startIncrementMinutes?: number;
}

export interface CsvExportErrorDetails {
  /**
   * The error code of a failed export
   */
  errorCode: string;
  /**
   * The error message of a failed export
   */
  errorMessage: string;
}

export interface CurrentAgentAdherenceAdjustment {
  /**
   * The agent to whom this adherence adjustment applies
   */
  agent: UserReference;
  /**
   * The business unit to which the agent belonged when the adherence adjustment was submitted
   */
  businessUnit: BusinessUnitReference;
  /**
   * Indicates if the adherence adjustment is expired
   */
  expired: boolean;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The length of the adherence adjustment in minutes
   */
  lengthMinutes: number;
  /**
   * The management unit to which the agent belonged when the adherence adjustment was submitted
   */
  managementUnit: ManagementUnitReference;
  /**
   * Version metadata for the adherence adjustment
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * The reason code for this adherence adjustment
   */
  reasonCode: AdherenceAdjustmentsReasonCodeReference;
  /**
   * The user who reviewed the adherence adjustment, if applicable. The id may be 'System' if it was an automated process
   */
  reviewedBy?: UserReference;
  /**
   * The date the adherence adjustment was reviewed, if applicable. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  reviewedDate?: string;
  /**
   * Notes provided by the reviewer for this adherence adjustment
   */
  reviewerNotes?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The start timestamp of the adherence adjustment in ISO-8601 format
   */
  startDate: string;
  /**
   * The status of the adherence adjustment
   * Allowed values: Approved, Denied, Pending
   */
  status: "Approved" | "Denied" | "Pending";
  /**
   * Notes provided by the submitter for this adherence adjustment
   */
  submitterNotes?: string;
}

export interface CurrentAgentCursorAdherenceAdjustmentsListing {
  entities?: CurrentAgentAdherenceAdjustment[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface CurrentUserScheduleRequestBody {
  /**
   * End of the range of schedules to fetch, in ISO-8601 format
   */
  endDate: string;
  /**
   * Whether to load the full week's schedule (for the current user) of any week overlapping the start/end date query parameters, defaults to false
   */
  loadFullWeeks?: boolean;
  /**
   * Beginning of the range of schedules to fetch, in ISO-8601 format
   */
  startDate: string;
}

export interface CurrentUserTimeOffIntegrationStatusRequest {
  /**
   * A list of time off request IDs
   */
  timeOffRequestIds: string[];
}

export interface CursorAdherenceAdjustmentsListing {
  entities?: AdherenceAdjustment[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface DailyPossibleShift {
  /**
   * Day of the shift
   * Allowed values: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday
   */
  dayOfWeek?: "Sunday" | "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday";
  /**
   * Minutes of the earliest shift start from midnight. Note that midnight is 12:00 am in the time zone specified in the timeZone field (in the top level of the response)
   */
  earliestShiftStartMinutesFromMidnight?: number;
  /**
   * The percentage of being scheduled in each interval between the earliest shift start and latest shift end. Range of the values: [0, 100].
   */
  intervalScheduleProbabilities?: number[];
  /**
   * Maximum paid time in minutes of this daily shift
   */
  maximumPaidTimeMinutes?: number;
  /**
   * Minimum paid time in minutes of this daily shift
   */
  minimumPaidTimeMinutes?: number;
  /**
   * Whether this is a required shift
   */
  required?: boolean;
}

export interface DateRange {
  /**
   * The inclusive end of a date range in yyyy-MM-dd format. Should be interpreted in the management unit's configured time zone.
   */
  endDate?: string;
  /**
   * The inclusive start of a date range in yyyy-MM-dd format. Should be interpreted in the management unit's configured time zone.
   */
  startDate?: string;
}

export interface DateRangeWithOptionalEnd {
  /**
   * The end date for work plan rotation or an agent, interpreted in the business unit's time zone. Null denotes open ended date range. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  endBusinessUnitDate?: string;
  /**
   * The start date for work plan rotation or an agent, interpreted in the business unit's time zone. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  startBusinessUnitDate: string;
}

export interface DayOfWeekMinimums {
  /**
   * Days of week this minimum staff value applies to
   */
  daysOfWeek: string[];
  /**
   * The minimum staff value to be applied to this planning group
   */
  minimumValue: number;
}

export interface DecisionMetricsData {
  /**
   * The metadata associated to the users decision metric, which will be null if the user has no associated decision metrics
   */
  metadata?: WfmEntityMetadata;
  /**
   * The performance ranking value of the user for decision metrics. The value ranges from 0 to 9999, with the highest value indicating the best performer
   */
  performanceRank?: number;
  /**
   * A numeric tie-breaker value used to resolve ties in performance rankings. Values are sorted in ascending order, with lower values taking precedence
   */
  tieBreakerValue?: number;
  /**
   * The user associated with the decision metrics
   */
  user: UserReference;
}

export interface DecisionMetricsJobReference {
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface DecisionMetricsResponse {
  entities?: DecisionMetricsData[];
}

export interface DecisionMetricsUpdateError {
  /**
   * Errors found during the update process
   */
  errors: string[];
  /**
   * The user for the decision metrics row where errors were found
   */
  user: UserReference;
}

export interface DecisionMetricsUpdateJobRequest {
  /**
   * The S3 key for the uploaded decision metrics file
   */
  uploadKey: string;
}

export interface DecisionMetricsUpdateJobResponse {
  /**
   * The update job
   */
  job: DecisionMetricsJobReference;
  /**
   * The metadata of the update job
   */
  metadata: WfmEntityMetadata;
  /**
   * The status of the update job
   * Allowed values: Processing, Complete, Error
   */
  status: "Processing" | "Complete" | "Error";
  /**
   * Errors occurred during update process, which will be non empty when status is `Error`
   */
  updateErrors: DecisionMetricsUpdateError[];
  /**
   * The S3 key for the uploaded decision metrics file
   */
  uploadKey: string;
}

export interface DecisionMetricsUploadData {
  /**
   * The performance ranking value of the user for decision metrics. The value ranges from 0 to 9999, with the highest value indicating the best performer
   */
  performanceRank?: ValueWrapperInteger;
  /**
   * A numeric tie-breaker value used to resolve ties in performance rankings. Values are sorted in ascending order, with lower values taking precedence
   */
  tieBreakerValue?: ValueWrapperInteger;
  /**
   * The ID of the user associated with this decision metrics data
   */
  userId: string;
}

export interface DecisionMetricsUploadResponse {
  /**
   * Required headers for the PUT request to the url
   */
  headers?: Record<string, string>;
  /**
   * Always null. Defines the schema of the json body to be PUT to the url. The json body should be gzip encoded before uploading
   */
  uploadBodySchema?: DecisionMetricsUploadSchema;
  /**
   * The key to pass to the secondary request to start processing of the upload
   */
  uploadKey?: string;
  /**
   * The url to which to PUT the upload body
   */
  url?: string;
}

export interface DecisionMetricsUploadSchema {
  /**
   * Decision metrics to be uploaded
   */
  userMetrics: DecisionMetricsUploadData[];
}

export interface DeletableUserReference {
  /**
   * If marked true, the user will be removed an associated entity
   */
  delete?: boolean;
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

export interface Detail {
  entityId?: string;
  entityName?: string;
  errorCode?: string;
  fieldName?: string;
}

export interface DivisionReference {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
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
  /**
   * Date in yyyy-MM-dd format for full day request. Should be interpreted in the business unit's configured time zone. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  date: string;
  /**
   * A requested length of time off request in minutes. If the value is null, then the system will use activity code length setting
   */
  requestedDurationMinutes?: number;
}

export interface EstimateAvailableFullDayTimeOffResponse {
  /**
   * Date in yyyy-MM-dd format for full day request. Should be interpreted in the business unit's configured time zone. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  date: string;
  /**
   * An estimation of time off request length in minutes
   */
  durationMinutes: number;
  /**
   * Earliest start time in minutes from midnight for full day request. Value may be null when time-off estimation is disabled
   */
  earliestStartOffsetMinutes?: number;
  /**
   * Whether there is flexibility for a user to choose different hours than the system estimated
   */
  flexible: boolean;
  /**
   * Latest end time in minutes from midnight for full day request. Value may be null when time-off estimation is disabled
   */
  latestEndOffsetMinutes?: number;
  /**
   * The override date type, if the requested day is an override date
   * Allowed values: Blocked, ManualReview
   */
  overrideDateType?: "Blocked" | "ManualReview";
  /**
   * An estimation of payable part of time off request in minutes
   */
  payableMinutes: number;
}

export interface EstimateAvailablePartialDayTimeOffRequest {
  /**
   * Start date-time in ISO-8601 format for partial day request
   */
  date: string;
  /**
   * A requested length of time off request in minutes. If the value is null, then the system will use activity code length setting
   */
  requestedDurationMinutes?: number;
}

export interface EstimateAvailablePartialDayTimeOffResponse {
  /**
   * Start date-time in ISO-8601 format for partial day request
   */
  date: string;
  /**
   * An estimation of time off request length in minutes
   */
  durationMinutes: number;
  /**
   * Whether there is flexibility for a user to choose different hours than the system estimated
   */
  flexible: boolean;
  /**
   * The override date type, if the partial day request overlaps with an override date
   * Allowed values: Blocked, ManualReview
   */
  overrideDateType?: "Blocked" | "ManualReview";
  /**
   * An estimation of payable part of time off request in minutes
   */
  payableMinutes: number;
}

export interface EstimateAvailableTimeOffRequest {
  /**
   * The ID of the activity code associated with the time off request. Activity code must be of the TimeOff category
   */
  activityCodeId: string;
  /**
   * Full day dates. partialDayDates must be empty if this field is populated
   */
  fullDayDates?: EstimateAvailableFullDayTimeOffRequest[];
  /**
   * Whether this estimate is for a paid time off request
   */
  paid: boolean;
  /**
   * Partial day dates. fullDayDates must be empty if this field is populated
   */
  partialDayDates?: EstimateAvailablePartialDayTimeOffRequest[];
}

export interface EstimateAvailableTimeOffResponse {
  /**
   * The ID of the activity code associated with the time off request. Activity code must be of the TimeOff category
   */
  activityCodeId: string;
  /**
   * Full day dates. partialDayDates must be empty if this field is populated
   */
  fullDayDates?: EstimateAvailableFullDayTimeOffResponse[];
  /**
   * Whether this estimate is for a paid time off request
   */
  paid: boolean;
  /**
   * Partial day dates. fullDayDates must be empty if this field is populated
   */
  partialDayDates?: EstimateAvailablePartialDayTimeOffResponse[];
  /**
   * The user to whom the time off request belongs
   */
  user: UserReference;
}

export interface EvaluateShiftTradeListJobRequest {
  /**
   * The IDs of management units from which to query shift trades
   */
  managementUnitIds: string[];
  /**
   * The start week dates in which to query shift trades in the business unit time zone (yyyy-MM-dd format)
   */
  weekDates: string[];
}

export interface EvaluateShiftTradeListJobResponseItem {
  entities?: EvaluatedShiftTradeResponseItem[];
}

export interface EvaluateTimeOffAutoApproval {
  /**
   * The version metadata of the time-off request
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * The unique identifier of the time-off request to evaluate
   */
  timeOffRequestId: string;
  /**
   * The unique identifier of the user associated with the time-off request
   */
  userId: string;
}

export interface EvaluateTimeOffJobReference {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the job
   * Allowed values: Canceled, Complete, Error, Processing, Stopped
   */
  status: "Canceled" | "Complete" | "Error" | "Processing" | "Stopped";
}

export interface EvaluateTimeOffJobResponse {
  /**
   * The asynchronous job handling the evaluate request
   */
  job: EvaluateTimeOffJobReference;
}

export interface EvaluateTimeOffRequest {
  /**
   * The list of time-off requests to evaluate
   */
  entities: EvaluateTimeOffAutoApproval[];
}

export interface EvaluateTimeOffResponse {
  /**
   * Error information. Set only when status is Error
   */
  error?: ErrorBody;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The result of the job operation, containing details and statuses for time‑off requests linked to this job
   */
  result: TimeOffRequestBulkEvaluateResult;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the evaluate time-off job
   * Allowed values: Canceled, Complete, Error, Processing, Stopped
   */
  status: "Canceled" | "Complete" | "Error" | "Processing" | "Stopped";
}

export interface EvaluatedShiftTradeResponseItem {
  /**
   * A preview of what the schedule would look like if the shift trade is approved plus any violations, or null if the shift is in a one-sided trade
   */
  matchReview?: ShiftTradeMatchReviewResponse;
  /**
   * The evaluated shift trade
   */
  trade: ShiftTradeResponseItem;
}

export interface FixedAvailability {
  /**
   * The range of time of day the activity can be scheduled
   */
  availabilityRange?: AvailabilityRange;
  /**
   * The range of date for which the activity plan could be scheduled
   */
  dateRange?: RequiredLocalDateRange;
  /**
   * The days of week available for scheduling. Empty list or null means daysOfWeek is not considered
   */
  daysOfWeek?: string[];
}

export interface ForecastAbandonRateResponse {
  /**
   * The target percent abandon rate goal
   */
  percent?: number;
}

export interface ForecastAverageSpeedOfAnswerResponse {
  /**
   * the average speed of answer goal in seconds
   */
  seconds?: number;
}

export interface ForecastInputPlanningGroupData {
  /**
   * The capacity plan forecast metrics for this planning group
   */
  capacityPlanForecastMetrics: CapacityPlanForecastMetrics;
  /**
   * The ID of the planning group for which this data applies
   */
  planningGroupId: string;
}

export interface ForecastMetadata {
  /**
   * Forecast creation date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Forecast start date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateStart?: string;
  /**
   * Forecast ID
   */
  forecastId?: string;
  /**
   * Interval length
   */
  intervalLengthInMinutes?: string;
  /**
   * Forecast source
   * Allowed values: AutomaticBestMethod, MainForecast
   */
  source?: "AutomaticBestMethod" | "MainForecast";
  /**
   * Timezone of the business unit
   */
  timeZone?: string;
}

export interface ForecastPlanningGroupData {
  /**
   * Forecast average handle time per 15 minute interval in seconds
   */
  averageHandleTimeSecondsPerInterval: number[];
  /**
   * Forecast offered counts per 15 minute interval for this week of the forecast
   */
  offeredPerInterval: number[];
  /**
   * The ID of the planning group to which this data applies. Note this is a snapshot of the planning group at the time of forecast creation and may not correspond to the current configuration
   */
  planningGroupId: string;
}

export interface ForecastPlanningGroupResponse {
  /**
   * The ID of the planning group
   */
  id?: string;
  /**
   * The name of the planning group
   */
  name?: string;
  /**
   * Route path configuration for this planning group
   */
  routePaths?: RoutePathResponse[];
  /**
   * Service goals for this planning group
   */
  serviceGoalTemplate?: ForecastServiceGoalTemplateResponse;
}

export interface ForecastPlanningGroupsResponse {
  /**
   * A snapshot of a business unit’s service goal impact settings taken at forecast generation time.
   */
  businessUnitServiceGoalImpact?: WfmServiceGoalImpactSettings;
  entities?: ForecastPlanningGroupResponse[];
}

export interface ForecastServiceGoalTemplateImpactOverrideResponse {
  /**
   * Allowed abandon rate percent increase and decrease; undefined if the goal is not enabled
   */
  abandonRate?: WfmServiceGoalImpact;
  /**
   * Allowed average speed of answer percent increase and decrease; undefined if the goal is not enabled
   */
  averageSpeedOfAnswer?: WfmServiceGoalImpact;
  /**
   * Allowed service level percent increase and decrease; undefined if the goal is not enabled
   */
  serviceLevel?: WfmServiceGoalImpact;
}

export interface ForecastServiceGoalTemplateResponse {
  /**
   * The abandon rate goal for this forecast
   */
  abandonRate?: ForecastAbandonRateResponse;
  /**
   * The average speed of answer goal for this forecast
   */
  averageSpeedOfAnswer?: ForecastAverageSpeedOfAnswerResponse;
  /**
   * The service goal impact overrides for this forecast
   */
  impactOverride?: ForecastServiceGoalTemplateImpactOverrideResponse;
  /**
   * The service level goal for this forecast
   */
  serviceLevel?: ForecastServiceLevelResponse;
}

export interface ForecastServiceLevelResponse {
  /**
   * The percent of calls to answer in the number of seconds defined
   */
  percent?: number;
  /**
   * The number of seconds to define for the percent of calls to be answered
   */
  seconds?: number;
}

export interface ForecastSourceDayPointer {
  /**
   * The key to look up the forecast source data for this source day
   */
  dataKey?: string;
  /**
   * The date this source data represents, in yyyy-MM-dd format
   */
  date?: string;
  /**
   * The forecast day of week for this source data
   * Allowed values: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, EighthDay
   */
  dayOfWeek?: "Sunday" | "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "EighthDay";
  /**
   * The name of the source file this data came from if it originated from a data import
   */
  fileName?: string;
  /**
   * The relative weight to apply to this source data item for weighted averages
   */
  weight?: number;
}

export interface GenerateBuForecastRequest {
  /**
   * Whether this forecast can be used for scheduling
   */
  canUseForScheduling?: boolean;
  /**
   * The description for the forecast
   */
  description: string;
  /**
   * The number of weeks this forecast covers
   */
  weekCount?: number;
}

export interface GetAgentsWorkPlansRequest {
  /**
   * The list of agent IDs
   */
  agentIds: string[];
  /**
   * The start of a date in yyyy-MM-dd format. Response contains values rolled back to nearest BU start day of week. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  startDate: string;
  /**
   * The number of weeks to query
   */
  weekCount: number;
}

export interface GroupSettings {
  /**
   * The maximum number of sessions that can be scheduled concurrently
   */
  maximumConcurrentSessions?: number;
  /**
   * The maximum size of a group for a session
   */
  maximumGroupSize?: number;
  /**
   * The maximum total number of sessions
   */
  maximumTotalSessions?: number;
  /**
   * The minimum size of a group for a session
   */
  minimumGroupSize?: number;
}

export interface HeadcountForecast {
  /**
   * Headcount information with shrinkage
   */
  required: HeadcountInterval[];
  /**
   * Headcount information without shrinkage
   */
  requiredWithoutShrinkage: HeadcountInterval[];
}

export interface HeadcountInterval {
  /**
   * The start date-time for this headcount interval in ISO-8601 format, must be within the 8 day schedule
   */
  interval: string;
  /**
   * Headcount value for this interval
   */
  value: number;
}

export interface HistoricalAdherenceActuals {
  /**
   * Activity in which the user is actually engaged
   * Allowed values: OnQueueWork, Break, Meal, Meeting, OffQueueWork, TimeOff, Training, Unavailable, Unscheduled
   */
  actualActivityCategory?: "OnQueueWork" | "Break" | "Meal" | "Meeting" | "OffQueueWork" | "TimeOff" | "Training" | "Unavailable" | "Unscheduled";
  /**
   * The lookup ID used to retrieve the actual secondary status from map of lookup ID to corresponding secondary presence ID
   */
  actualSecondaryPresenceLookupId?: string;
  /**
   * Actual end offset in seconds relative to query start time
   */
  endOffsetSeconds?: number;
  /**
   * Actual start offset in seconds relative to query start time
   */
  startOffsetSeconds?: number;
}

export interface HistoricalAdherenceDayMetrics {
  /**
   * Total duration in seconds for all actually worked activities
   */
  actualLengthSecs?: number;
  /**
   * Total adherence percentage for this user, in the scale of 0 - 100
   */
  adherencePercentage?: number;
  /**
   * Duration of schedule in seconds included for adherence percentage calculation
   */
  adherenceScheduleSecs?: number;
  /**
   * Total actually worked duration in seconds for OnQueue activities
   */
  conformanceActualSecs?: number;
  /**
   * Total conformance percentage for this user, in the scale of 0 - 100. Conformance percentage can be greater than 100 when the actual on-queue time is greater than the scheduled on-queue time for the same period.
   */
  conformancePercentage?: number;
  /**
   * Total scheduled duration in seconds for OnQueue activities
   */
  conformanceScheduleSecs?: number;
  /**
   * Start of day offset in seconds relative to query start time
   */
  dayStartOffsetSecs?: number;
  /**
   * Total number of adherence exceptions for this user
   */
  exceptionCount?: number;
  /**
   * Total duration in seconds of adherence exceptions for this user
   */
  exceptionDurationSecs?: number;
  /**
   * The impact duration in seconds of current adherence state for this user
   */
  impactSeconds?: number;
  /**
   * Total duration in seconds for all scheduled activities
   */
  scheduleLengthSecs?: number;
}

export interface HistoricalAdherenceExceptionInfo {
  /**
   * Activity for which the user is actually engaged
   * Allowed values: OnQueueWork, Break, Meal, Meeting, OffQueueWork, TimeOff, Training, Unavailable, Unscheduled
   */
  actualActivityCategory?: "OnQueueWork" | "Break" | "Meal" | "Meeting" | "OffQueueWork" | "TimeOff" | "Training" | "Unavailable" | "Unscheduled";
  /**
   * The ID of the actual activity code for this user
   */
  actualActivityCodeId?: string;
  /**
   * Exception end offset in seconds relative to query start time
   */
  endOffsetSeconds?: number;
  /**
   * The impact of the current adherence state for this user
   * Allowed values: Positive, Negative, Neutral, Unknown
   */
  impact?: "Positive" | "Negative" | "Neutral" | "Unknown";
  /**
   * Actual underlying routing status, used to determine whether a user is actually in adherence when OnQueue
   * Allowed values: OFF_QUEUE, IDLE, INTERACTING, NOT_RESPONDING, COMMUNICATING
   */
  routingStatus?: "OFF_QUEUE" | "IDLE" | "INTERACTING" | "NOT_RESPONDING" | "COMMUNICATING";
  /**
   * Activity for which the user is scheduled
   * Allowed values: OnQueueWork, Break, Meal, Meeting, OffQueueWork, TimeOff, Training, Unavailable, Unscheduled
   */
  scheduledActivityCategory?: "OnQueueWork" | "Break" | "Meal" | "Meeting" | "OffQueueWork" | "TimeOff" | "Training" | "Unavailable" | "Unscheduled";
  /**
   * The ID of the scheduled activity code for this user
   */
  scheduledActivityCodeId?: string;
  /**
   * The lookup IDs used to retrieve the scheduled secondary statuses from map of lookup ID to corresponding secondary presence ID
   */
  scheduledSecondaryPresenceLookupIds?: string[];
  /**
   * The lookup ID used to retrieve the actual secondary status from map of lookup ID to corresponding secondary presence ID
   */
  secondaryPresenceLookupId?: string;
  /**
   * Exception start offset in seconds relative to query start time
   */
  startOffsetSeconds?: number;
  /**
   * Actual underlying system presence value
   * Allowed values: Available, Away, Busy, Offline, Idle, OnQueue, Meal, Training, Meeting, Break
   */
  systemPresence?: "Available" | "Away" | "Busy" | "Offline" | "Idle" | "OnQueue" | "Meal" | "Training" | "Meeting" | "Break";
}

export interface HistoricalAdherenceQueryResult {
  /**
   * List of actual activity with offset for this user
   */
  actuals?: HistoricalAdherenceActuals[];
  /**
   * The end date of the actual activities in ISO-8601 format.
   */
  actualsEndDate?: string;
  /**
   * Adherence percentage for this user, in the scale of 0 - 100
   */
  adherencePercentage?: number;
  /**
   * Conformance percentage for this user, in the scale of 0 - 100. Conformance percentage can be greater than 100 when the actual on-queue time is greater than the scheduled on-queue time for the same period.
   */
  conformancePercentage?: number;
  /**
   * Adherence and conformance metrics for days in query range
   */
  dayMetrics?: HistoricalAdherenceDayMetrics[];
  /**
   * End of the date range that was queried, in ISO-8601 format. If it was not set, end date will be set to the queried time
   */
  endDate?: string;
  /**
   * List of adherence exceptions for this user
   */
  exceptionInfo?: HistoricalAdherenceExceptionInfo[];
  /**
   * The impact of the current adherence state for this user
   * Allowed values: Positive, Negative, Neutral, Unknown
   */
  impact?: "Positive" | "Negative" | "Neutral" | "Unknown";
  /**
   * The ID of the management unit of the user for whom the adherence is queried
   */
  managementUnitId?: string;
  /**
   * Beginning of the date range that was queried, in ISO-8601 format
   */
  startDate?: string;
  /**
   * The ID of the user for whom the adherence is queried
   */
  userId?: string;
}

export interface HistoricalDataDeleteEntity {
  requestId?: string;
  /**
   * Allowed values: InProgress, Success
   */
  status?: "InProgress" | "Success";
}

export interface HistoricalDataDisallowedDeleteEntity {
  /**
   * The error code explaining why the delete request for the requestId was disallowed
   * Allowed values: InvalidRequest, ValidationInProgress, DeleteInProgress, RequestIdNotFound
   */
  reason?: "InvalidRequest" | "ValidationInProgress" | "DeleteInProgress" | "RequestIdNotFound";
  /**
   * The requestId associated with this disallowed entity
   */
  requestId?: string;
}

export interface HistoricalDataJobEntityStatus {
  /**
   * The Job Id Request
   * @readonly
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Property denoting the status of the delete job
   * Allowed values: Processing, Complete, Error
   */
  state?: "Processing" | "Complete" | "Error";
}

export interface HistoricalImportDeleteFilesJobRequest {
  /**
   * List of requestIds to be deleted. Max number of RequestIds should be 100
   */
  requestIds: string[];
}

export interface HistoricalImportDeleteFilesJobResponse {
  /**
   * The request entities that were disallowed to be deleted
   */
  disallowedEntities?: HistoricalDataDisallowedDeleteEntity[];
  /**
   * The request entities that got deleted
   */
  entities?: HistoricalDataDeleteEntity[];
  /**
   * The Job Id Request
   * @readonly
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Property denoting the state of the remove request
   * Allowed values: Processing, Complete, Error
   */
  state?: "Processing" | "Complete" | "Error";
}

export interface HistoricalImportOverallDeleteStatusResponse {
  /**
   * List of all the delete jobs
   */
  entities?: HistoricalDataJobEntityStatus[];
  /**
   * Property denoting overall status of the service.
   * Allowed values: Processing, Complete
   * @readonly
   */
  status?: "Processing" | "Complete";
}

export interface HistoricalImportStatus {
  /**
   * Whether this historical import is active or not
   * @readonly
   */
  active?: boolean;
  /**
   * Date in which the historical import is initiated. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The last day of the data you are importing. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateImportEnded?: string;
  /**
   * The first day of the data you are importing. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateImportStarted?: string;
  /**
   * Date in which the historical import is modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * Error occured if the status of the import is failed
   * @readonly
   */
  error?: string;
  /**
   * Name of the file that you are importing.
   * @readonly
   */
  fileName?: string;
  /**
   * Size of the file that you are importing.
   * @readonly
   */
  fileSize?: number;
  /**
   * Request id of the historical import in the organization
   * @readonly
   */
  requestId?: string;
  /**
   * Status of the historical import in the organization.
   * Allowed values: Initiated, InProgress, Pending, Success, Failed, Cancelled, Purged, PurgePending
   * @readonly
   */
  status?: "Initiated" | "InProgress" | "Pending" | "Success" | "Failed" | "Cancelled" | "Purged" | "PurgePending";
  /**
   * Whether this historical import is of type csv or json
   * Allowed values: Csv, Json
   * @readonly
   */
  type?: "Csv" | "Json";
}

export interface HistoricalImportStatusJobResponse {
  /**
   * The job id for the import request
   * @readonly
   */
  id?: string;
  /**
   * The historical import status result of the import job
   */
  importStatusResult?: HistoricalImportStatus;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface HistoricalImportStatusListing {
  /**
   * URL from which to fetch results for requests with a large result set. If populated, the downloaded data will conform to the same schema as would normally be returned, excepting downloaded data will never itself contain a downloadUrl
   */
  downloadUrl?: string;
  entities?: HistoricalImportStatus[];
}

export interface HistoricalShrinkageActivityCategoryResponse {
  /**
   * Activity category for which shrinkage data is provided
   * Allowed values: OnQueueWork, Break, Meal, Meeting, OffQueueWork, TimeOff, Training, Unavailable, Unscheduled
   */
  activityCategory?: "OnQueueWork" | "Break" | "Meal" | "Meeting" | "OffQueueWork" | "TimeOff" | "Training" | "Unavailable" | "Unscheduled";
  /**
   * Aggregated shrinkage data for the activity category
   */
  shrinkageForActivityCategory?: HistoricalShrinkageAggregateResponse;
  /**
   * Shrinkage for the activity codes under this activity category
   */
  shrinkageForActivityCodes?: HistoricalShrinkageActivityCodeResponse[];
}

export interface HistoricalShrinkageActivityCodeResponse {
  /**
   * The ID of the activity code for which shrinkage data is provided
   */
  activityCodeId?: string;
  /**
   * Aggregated shrinkage data for the activity code
   */
  shrinkageForActivityCode?: HistoricalShrinkageAggregateResponse;
}

export interface HistoricalShrinkageAggregateResponse {
  /**
   * Aggregated actual value in percent from 0.0 to 100.0 for scheduled activities
   */
  actualShrinkagePercent?: number;
  /**
   * Aggregated actual value in seconds for scheduled activities
   */
  actualShrinkageSeconds?: number;
  /**
   * Aggregated shrinkage value in seconds for paid activities
   */
  paidShrinkageSeconds?: number;
  /**
   * Aggregated shrinkage value in seconds for planned activities
   */
  plannedShrinkageSeconds?: number;
  /**
   * Aggregated shrinkage value in percent from 0.0 to 100.0 for scheduled activities
   */
  scheduledShrinkagePercent?: number;
  /**
   * Aggregated shrinkage value in seconds for scheduled activities
   */
  scheduledShrinkageSeconds?: number;
  /**
   * Aggregated shrinkage value in seconds for unpaid activities
   */
  unpaidShrinkageSeconds?: number;
  /**
   * Aggregated shrinkage value in seconds for unplanned activities
   */
  unplannedShrinkageSeconds?: number;
}

export interface HistoricalShrinkageResult {
  /**
   * Aggregated shrinkage data for all the activity categories
   */
  aggregatedShrinkage?: HistoricalShrinkageAggregateResponse;
  /**
   * List of all business units of all the agents in response
   */
  businessUnitIds?: string[];
  /**
   * End of the date range that was queried, in ISO-8601 format. If it was not set, end date will be set to the queried time
   */
  endDate?: string;
  /**
   * Shrinkage for activity categories
   */
  shrinkageForActivityCategories?: HistoricalShrinkageActivityCategoryResponse[];
  /**
   * Beginning of the date range that was queried, in ISO-8601 format
   */
  startDate?: string;
  /**
   * Total duration in seconds for which agents in the management unit are actually logged-in
   */
  totalLoggedInDurationSeconds?: number;
  /**
   * Total duration in seconds for which agents in the management unit are scheduled
   */
  totalScheduledDurationSeconds?: number;
}

export interface HistoricalShrinkageResultListing {
  entities?: HistoricalShrinkageResult[];
}

export interface HrisTimeOffType {
  /**
   * The ID of the integration.
   */
  hrisIntegrationId: string;
  /**
   * The ID of the time off type configured in integration.
   */
  id: string;
  /**
   * The name of the time off type configured in integration.
   */
  name: string;
  /**
   * Secondary ID of the time off type, if configured in integration.
   */
  secondaryId?: string;
}

export interface HrisTimeOffTypeResponse {
  /**
   * ID of the time off type configured in integration
   */
  id: string;
  /**
   * Name of the time off type configured in integration
   */
  name: string;
  /**
   * Secondary ID of the time off type, if configured in integration
   */
  secondaryId?: string;
}

export interface HrisTimeOffTypesJobReference {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the job
   * Allowed values: Processing, Complete, Error
   */
  status?: "Processing" | "Complete" | "Error";
}

export interface HrisTimeOffTypesJobResponse {
  entities?: HrisTimeOffTypeResponse[];
  /**
   * The status of the time off types job
   * Allowed values: Processing, Complete, Error
   */
  status?: "Processing" | "Complete" | "Error";
}

export interface HrisTimeOffTypesResponse {
  /**
   * List of time off types. It is available only via notification
   */
  entities?: HrisTimeOffTypeResponse[];
  /**
   * The asynchronous job handling the query
   */
  job?: HrisTimeOffTypesJobReference;
}

export interface IgnoredActivityCategories {
  /**
   * Activity categories list
   */
  values?: string[];
}

export interface IgnoredActivityCodeIds {
  /**
   * List of activity code IDs
   */
  values?: string[];
}

export interface ImportForecastResponse {
  /**
   * The ID for the operation
   */
  operationId?: string;
  /**
   * The result of the operation. Always null, result will come via notification
   */
  result?: BuShortTermForecast;
  /**
   * The status of the operation
   * Allowed values: Processing, Complete, Canceled, Error
   */
  status?: "Processing" | "Complete" | "Canceled" | "Error";
}

export interface ImportForecastUploadResponse {
  /**
   * Required headers for the PUT request to the url
   */
  headers?: Record<string, string>;
  /**
   * Always null. Defines the schema of the json body to be PUT to the url. The json body should be gzip encoded before uploading
   */
  uploadBodySchema?: BuImportShortTermForecastSchema;
  /**
   * The key to pass to the secondary request to start processing of the upload
   */
  uploadKey?: string;
  /**
   * The url to which to PUT the upload body
   */
  url?: string;
}

export interface ImportScheduleUploadResponse {
  /**
   * Required headers for the PUT request to the url
   */
  headers?: Record<string, string>;
  /**
   * Always null. Defines the schema of the json body to be PUT to the url. The json body should be gzip encoded before uploading
   */
  uploadBodySchema?: ImportScheduleUploadSchema;
  /**
   * The key to pass to the secondary request to start processing of the upload
   */
  uploadKey?: string;
  /**
   * The url to which to PUT the upload body
   */
  url?: string;
}

export interface ImportScheduleUploadSchema {
  /**
   * Individual agent schedules
   */
  agentSchedules?: BuImportAgentScheduleUploadSchema[];
  /**
   * The description for the imported schedule
   */
  description: string;
  /**
   * The headcount forecast to associate with the imported schedule
   */
  headcountForecast?: BuHeadcountForecastBuPlanningGroupHeadcountForecastUploadSchema;
  /**
   * Whether the imported schedule should be immediately published
   */
  published?: boolean;
  /**
   * The short term forecast to associate with the imported schedule
   */
  shortTermForecast?: BuShortTermForecastReference;
  /**
   * The number of weeks the imported schedule will cover
   */
  weekCount: number;
}

export interface InitiatingAlternativeShift {
  /**
   * The ID of the shift from a user's schedule
   */
  id: string;
  /**
   * The start date for the shift in the user's schedule in ISO-8601 format. For example: YYYY-MM-DDThh:mm:ss.SSSZ
   */
  startDate: string;
}

export interface InitiatingShiftRequestItem {
  /**
   * The ID of the shift that the initiating user wants to give up in this trade
   */
  id: string;
  /**
   * A reference to the associated schedule to which this initiating shift belongs
   */
  schedule: BuScheduleReference;
  /**
   * The start week date of this schedule in the business unit time zone (yyyy-MM-dd format). Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  weekDate: string;
}

export interface IntradayPerformancePredictionData {
  /**
   * Predicted average time in seconds it takes to answer an interaction once the interaction becomes available to be routed
   */
  averageSpeedOfAnswerSeconds?: number;
  /**
   * Percentage of on-queue time for all agents in this group that are occupied handling interactions
   */
  occupancyPercent?: number;
  /**
   * Percentage of interactions that meets service level target as defined in the matching service goal templates
   */
  serviceLevelPercent?: number;
}

export interface IntradayPlanningGroupRequest {
  /**
   * Requested date in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  businessUnitDate: string;
  /**
   * The metric categories
   */
  categories: string[];
  /**
   * The period/interval in minutes for which to aggregate the data. Required, defaults to 15
   */
  intervalLengthMinutes?: number;
  /**
   * The IDs of the planning groups for which to fetch data.  Omitting or passing an empty list will return all available planning groups
   */
  planningGroupIds?: string[];
}

export interface LanguageReference {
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

export interface Limit {
  key?: string;
  /**
   * Allowed values: agent.assistant, agentic.intent.classifier, agentic.virtual.agents, ai.inference, analytics.agents, analytics.alerting, analytics.data.extraction, analytics, analytics.realtime, analytics.reporting.settings, anomaly.detection, architect, audiohook, audiohook.monitor, audit, auth.api, authorization, automation.testing, bots, bots.voice, business.rules, callback, case.management, cobrowse, content.management, conversation, copilot, dataactions, datatables, directory, dsar, email, employee.engagement, event.orchestration, external.contacts, external.events.data.ingestion, gamification, gcv, gdpr, groups, guides, historical.adherence, infrastructureascode, integrations, intent.miner, internal.messaging, journey, knowledge, language.understanding, learning, limit.registry, marketplace, mcp.analytics.aggregates, mcp, media.communications, messaging, micro.frontend, multi.org, notifications, onboarding, organization.notice, outbound, platform.api, predictive.routing, presence, quality, recording, response.management, routing, scim, screen.monitoring, sda, search, secondary.automation.testing, skills, social.media, speech.and.text.analytics, speech.integration, supportability, task.management, telephony.configuration, usage, users, users.rules, video, voice.transcription, web.deployments, web.messaging, webchat, webhooks, workforce.management.adherence, workforce.management.agent.availability, workforce.management.forecast, workforce.management, workforce.management.scheduling.preferences, workforce.management.self.schedule, workforce.management.shift.trading, system
   */
  namespace?: string;
  value?: number;
}

export interface ListAlternativeShiftTradesResponse {
  /**
   * The asynchronous job handling the request. Null if result returns synchronously
   */
  job?: AlternativeShiftJobResponse;
  /**
   * The result of the request. May come via notification. Null if job is populated
   */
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
  /**
   * Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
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
  /**
   * The inclusive end of a date range in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  endDate?: string;
  /**
   * The inclusive start of a date range in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  startDate?: string;
}

export interface LongTermForecastPlanningGroupData {
  /**
   * Forecast average handle time per day in seconds
   */
  averageHandleTimeSecondsPerDay: number[];
  /**
   * Forecast offered counts per day for this planning group
   */
  offeredPerDay: number[];
  /**
   * The ID of the planning group to which this data applies. Note this is a snapshot of the planning group at the time of forecast creation and may not correspond to the current configuration
   */
  planningGroupId: string;
}

export interface LongTermForecastResult {
  /**
   * The forecast data broken up by planning group
   */
  planningGroups?: LongTermForecastPlanningGroupData[];
  /**
   * The reference start date relative to the business unit time zone in this forecast. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  referenceStartDate?: string;
  /**
   * The number of weeks in this forecast
   */
  weekCount?: number;
}

export interface LongTermForecastResultResponse {
  /**
   * The download url to fetch the result.  Only populated if the result is too large to pass through the api directly
   */
  downloadUrl?: string;
  /**
   * The result of the operation.  Populated whenever the result is small enough to pass through the api directly
   */
  result?: LongTermForecastResult;
}

export interface LongTermRequirements {
  /**
   * Date the generation of the requirements started. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateGenerationStarted: string;
  /**
   * Forecast metadata
   */
  forecastMetadata: ForecastMetadata;
  /**
   * The list of months covered by the long-term staffing requirements, formatted as yyyy-MM
   */
  months?: string[];
  /**
   * List of planning group outputs
   */
  requirementResults: PlanningGroupRequirementOutput[];
}

export interface LongTermRequirementsErrorDetail {
  /**
   * The description of the error code
   */
  description: string;
  /**
   * The error code
   * Allowed values: TimedOut, NoData, ClientDataInvalid, ConfigurationInvalid, RequirementsFailed
   */
  internalErrorCode: "TimedOut" | "NoData" | "ClientDataInvalid" | "ConfigurationInvalid" | "RequirementsFailed";
}

export interface LongTermRequirementsResponse {
  /**
   * Download URL for the staffing forecast result
   */
  downloadUrl?: string;
  /**
   * Error code when status is Failed
   * Allowed values: TimedOut, NoData, ClientDataInvalid, ConfigurationInvalid, RequirementsFailed
   */
  errorCode?: "TimedOut" | "NoData" | "ClientDataInvalid" | "ConfigurationInvalid" | "RequirementsFailed";
  /**
   * For schema documentation only, always null, schema for staffing forecast result at downloadUrl
   */
  longTermRequirements?: LongTermRequirements;
  /**
   * Status of the long term forecast
   * Allowed values: Processing, Complete, Canceled, Error
   */
  status: "Processing" | "Complete" | "Canceled" | "Error";
}

export interface LongTermRequirementsServiceGoal {
  /**
   * Value of abandon rate objective
   */
  abandonRateGoalPercent: number;
  /**
   * Value of service level objective percent from service goals
   */
  serviceLevelGoalPercent: number;
  /**
   * Value of service level objective seconds from service goals
   */
  serviceLevelObjectiveSeconds: number;
  /**
   * Value of target average speed of answer from service goals
   */
  targetAsaSec: number;
  /**
   * Toggle for abandon rate from service goals
   */
  useAbandonRateGoal: boolean;
  /**
   * Toggle for target average speed of answer from service goals
   */
  useAsaTarget: boolean;
  /**
   * Toggle for service level objective from service goals
   */
  useServiceLevelTarget: boolean;
}

export interface LongTermRequirementsServiceGoalDetail {
  /**
   * Service goal template ID
   */
  id: string;
  /**
   * The service goals used to generate the requirements
   */
  serviceGoals: LongTermRequirementsServiceGoal;
}

export interface ManagementUnit {
  /**
   * The business unit to which this management unit belongs
   */
  businessUnit?: BusinessUnitReference;
  /**
   * The date and time at which this entity was last modified.  Deprecated, use field from settings.metadata instead. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The division to which this entity belongs.
   */
  division?: DivisionReference;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Version info metadata for this management unit. Deprecated, use settings.metadata
   */
  metadata?: WfmVersionedEntityMetadata;
  /**
   * The user who last modified this entity.  Deprecated, use field from settings.metadata instead
   * @readonly
   */
  modifiedBy?: UserReference;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The configuration settings for this management unit
   */
  settings?: ManagementUnitSettingsResponse;
  /**
   * Start day of week for scheduling and forecasting purposes. Moving to Business Unit
   * Allowed values: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday
   */
  startDayOfWeek?: "Sunday" | "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday";
  /**
   * The time zone for the management unit in standard Olson format.  Moving to Business Unit
   */
  timeZone?: string;
  /**
   * The version of the underlying entity.  Deprecated, use field from settings.metadata instead
   * @readonly
   */
  version?: number;
}

export interface ManagementUnitAvailabilitySettingsResponse {
  /**
   * Indicates whether agent availability is enabled for the management unit
   */
  enabled: boolean;
}

export interface ManagementUnitListing {
  entities?: ManagementUnit[];
  /**
   * Deprecated, paging is not supported
   */
  firstUri?: string;
  /**
   * Deprecated, paging is not supported
   */
  lastUri?: string;
  /**
   * Deprecated, paging is not supported
   */
  nextUri?: string;
  /**
   * Deprecated, paging is not supported
   */
  pageCount?: number;
  /**
   * Deprecated, paging is not supported
   */
  pageNumber?: number;
  /**
   * Deprecated, paging is not supported
   */
  pageSize?: number;
  /**
   * Deprecated, paging is not supported
   */
  previousUri?: string;
  selfUri?: string;
  /**
   * Deprecated, paging is not supported
   */
  total?: number;
}

export interface ManagementUnitReference {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface ManagementUnitSettingsRequest {
  /**
   * Adherence settings for this management unit
   */
  adherence?: AdherenceSettings;
  /**
   * Version info metadata for the associated management unit
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * Scheduling settings for this management unit
   */
  scheduling?: SchedulingSettingsRequest;
  /**
   * Shift trade settings for this management unit
   */
  shiftTrading?: ShiftTradeSettings;
  /**
   * Short term forecasting settings for this management unit.  Moving to Business Unit
   */
  shortTermForecasting?: ShortTermForecastingSettings;
  /**
   * Time off request settings for this management unit
   */
  timeOff?: TimeOffSettingsRequest;
}

export interface ManagementUnitSettingsResponse {
  /**
   * Adherence settings for this management unit
   */
  adherence?: AdherenceSettings;
  /**
   * Version info metadata for the associated management unit
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * Scheduling settings for this management unit. These settings are only available if you have the permission wfm:managementUnit:view
   */
  scheduling?: SchedulingSettingsResponse;
  /**
   * Shift trade settings for this management unit
   */
  shiftTrading?: ShiftTradeSettings;
  /**
   * Short term forecasting settings for this management unit
   */
  shortTermForecasting?: ShortTermForecastingSettings;
  /**
   * Time off request settings for this management unit
   */
  timeOff?: TimeOffSettingsResponse;
}

export interface ManagementUnitUserListing {
  /**
   * The management unit associated with the users
   */
  managementUnit: ManagementUnitReference;
  /**
   * Users in the management unit
   */
  users: UserReference[];
}

export interface MatchShiftTradeJobRequest {
  /**
   * Version metadata for the shift trade
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * Associated schedule information for the receiving user
   */
  receivingSchedule: ReceivingScheduleLookup;
  /**
   * The ID of the shift the receiving user is giving up in trade, if applicable
   */
  receivingShiftId?: string;
  /**
   * The start week date of the initiating shift in the business unit time zone (yyyy-MM-dd format). Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  weekDate: string;
}

export interface MatchShiftTradeRequest {
  /**
   * Version metadata for the shift trade
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * The ID of the schedule with which the shift trade is associated
   */
  receivingScheduleId: string;
  /**
   * The ID of the shift the receiving user is giving up in trade, if applicable
   */
  receivingShiftId?: string;
}

export interface MatchShiftTradeResponse {
  /**
   * Constraint violations for this shift trade which require shift trade administrator review
   */
  adminReviewViolations?: ShiftTradeMatchViolation[];
  /**
   * The associated shift trade
   */
  trade?: ShiftTradeResponse;
  /**
   * Unevaluated rules for this shift trade which require shift trade administrator review
   */
  unevaluatedRules?: string[];
  /**
   * Constraint violations which disallow this shift trade
   */
  violations?: ShiftTradeMatchViolation[];
}

export interface MinimumStaffingRequest {
  /**
   * The intervals to which the minimum staff values will apply
   * Allowed values: AllIntervals, VolumeOnlyIntervals
   */
  applicableIntervals?: "AllIntervals" | "VolumeOnlyIntervals";
  /**
   * Whether the setting is turned on or off
   */
  enabled?: boolean;
  /**
   * Default minimum staff value to be applied to all planning groups
   */
  minimumValue?: number;
  /**
   * List of planning groups with their minimum staff value overrides and the days to which the overrides apply. Setting the enclosed list to empty will clear out all existing overrides
   */
  planningGroupOverrides?: ListWrapperPlanningGroupMinimumsRequest;
}

export interface MinimumStaffingResponse {
  /**
   * The intervals to which the minimum staff values will apply
   * Allowed values: AllIntervals, VolumeOnlyIntervals
   */
  applicableIntervals: "AllIntervals" | "VolumeOnlyIntervals";
  /**
   * Whether the setting is turned on or off
   */
  enabled: boolean;
  /**
   * Metadata for the business unit's minimum staffing settings
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * Default minimum staff value to be applied to all planning groups
   */
  minimumValue: number;
  /**
   * List of planning groups with their minimum staff value overrides and the days to which the overrides apply
   */
  planningGroupOverrides: PlanningGroupMinimumsResponse[];
}

export interface MonthlyPlanningPeriodSettings {
  /**
   * Start date of the monthly planning period in yyyy-MM-dd format. The date must represent the first day of the given month. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  startDate: string;
}

export interface MoveAgentResponse {
  /**
   * The result of the move
   * Allowed values: AlreadyMoved, DestinationBusinessUnitAgentLimitExceeded, DestinationManagementUnitAgentLimitExceeded, DestinationManagementUnitDoesNotExist, MoveSuccessful, MovingToDifferentManagementUnit, NothingToDo, SourceManagementUnitNotAuthorized
   */
  result?: "AlreadyMoved" | "DestinationBusinessUnitAgentLimitExceeded" | "DestinationManagementUnitAgentLimitExceeded" | "DestinationManagementUnitDoesNotExist" | "MoveSuccessful" | "MovingToDifferentManagementUnit" | "NothingToDo" | "SourceManagementUnitNotAuthorized";
  /**
   * The user associated with the move
   */
  user?: UserReference;
}

export interface MoveAgentsRequest {
  /**
   * The id of the management unit for which the move will be performed. To remove users from their management unit this should be set to null.
   */
  destinationManagementUnitId?: string;
  /**
   * The list of user ids to move
   */
  userIds: string[];
}

export interface MoveAgentsResponse {
  /**
   * The management unit specified on the request
   */
  destinationManagementUnit?: ManagementUnitReference;
  /**
   * The user that made the request
   */
  requestingUser?: UserReference;
  /**
   * The list containing the agent and result of the move operation
   */
  results?: MoveAgentResponse[];
}

export interface MoveManagementUnitRequest {
  /**
   * The ID of the business unit to which to move the management unit
   */
  businessUnitId: string;
}

export interface MoveManagementUnitResponse {
  /**
   * The new business unit
   */
  businessUnit?: BusinessUnitReference;
  /**
   * The status of the move.  Will always be 'Processing' unless the Management Unit is already in the requested Business Unit in which case it will be 'Complete'
   * Allowed values: Processing, Complete, Canceled, Error
   */
  status?: "Processing" | "Complete" | "Canceled" | "Error";
}

export interface MuAgentQueueTimeRequest {
  /**
   * List of Agent queue times within the management unit
   */
  agentOnQueueTimes: AgentQueueTimeRequest[];
  /**
   * ID of the management unit
   */
  managementUnitId: string;
}

export interface MuAgentsWorkPlansResult {
  entities?: AgentWorkPlans[];
  /**
   * The reference date in yyyy-MM-dd format rolled back to nearest BU start day of week. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  referenceStartWeekDate: string;
  /**
   * Map containing lookup values for agent work plans. The integer keys serves as lookup keys for effective work plan from workPlanLookupKeysPerWeek property
   */
  workPlanLookup: Record<string, WorkPlanReference>;
}

export interface MuRescheduleResultWrapper {
  /**
   * The list of agent schedules
   */
  agentSchedules?: BuAgentScheduleRescheduleResponse[];
}

export interface NotificationsResponse {
  entities?: WfmUserNotification[];
}

export interface OpportunitiesResultWithPagination {
  /**
   * The start date to use for the next query to retrieve additional results in ISO-8601 format. Null if there are no more results
   */
  nextStartDate?: string;
  /**
   * The list of opportunities
   */
  opportunities: OpportunityResult[];
}

export interface OpportunityEnrollment {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
}

export interface OpportunityEnrollmentCounts {
  /**
   * The number of approved enrollments for this opportunity
   */
  approved: number;
  /**
   * The number of denied enrollments for this opportunity
   */
  denied: number;
  /**
   * The number of pending enrollments for this opportunity
   */
  pending: number;
  /**
   * The number of withdrawn enrollments for this opportunity
   */
  withdrawn: number;
}

export interface OpportunityReference {
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface OpportunityResult {
  /**
   * The ID of the activity code associated with the opportunity
   */
  activityCodeId: string;
  /**
   * The total number of agents invited to this opportunity
   */
  agentCount: number;
  /**
   * The approval type for enrollments
   * Allowed values: Automatic, Manual
   */
  approvalType: "Automatic" | "Manual";
  /**
   * The maximum capacity (enrollment slots) for this opportunity
   */
  capacity: number;
  /**
   * The date and time when the opportunity was closed in ISO-8601 format
   */
  closedDate?: string;
  /**
   * The deadline date and time for enrollment in the opportunity in ISO-8601 format
   */
  deadlineDate: string;
  /**
   * Additional details describing the purpose or context of this opportunity
   */
  description?: string;
  /**
   * The end date and time of the opportunity in ISO-8601 format
   */
  endDate: string;
  /**
   * The counts for enrollment statuses
   */
  enrollmentCounts: OpportunityEnrollmentCounts;
  /**
   * The number of enrollments currently being processed
   */
  enrollmentProcessingCount: number;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The metadata for the opportunity
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * The name of the opportunity
   */
  name: string;
  /**
   * The date and time when the opportunity opens for enrollment in ISO-8601 format. If not provided or in the past, it will be automatically updated to the current time when the opportunity is published
   */
  openDate?: string;
  /**
   * The date and time when the opportunity was published in ISO-8601 format
   */
  publishedDate?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The start date and time of the opportunity in ISO-8601 format
   */
  startDate: string;
  /**
   * The current status of the opportunity
   * Allowed values: Draft, Published, Open, Pending, Closed
   */
  status: "Draft" | "Published" | "Open" | "Pending" | "Closed";
  /**
   * The system-generated message code about opportunity processing issues or validation failures
   * Allowed values: ActivityChanged, AgentEnrollmentsHourlyLimitExceeded, BatchLimitExceeded, BusinessUnitEnrollmentsHourlyLimitExceeded, BusinessUnitNotFound, BusinessUnitOpportunityHourlyLimitExceeded, CapacityFull, Conflict, DateMustBeInFuture, DeadlineMustBeAfterOpenTime, DeadlineMustBeBeforeOrEqualToStartTime, EndTimeMustBeAfterStartTime, EnrollmentNotFound, InternalError, InternalErrorAutoApproval, InternalErrorDenial, InternalErrorScheduleUpdate, InvalidOpportunityLength, InvalidOpportunityStatus, InvalidRequest, InvalidStatusTransition, InvalidTime, MealBreakBaselineChanged, NoInvitationsForPublish, OpenTimeMustBeBeforeStartTime, OpportunityClosed, OpportunityNotFound, OpportunityNotOpen, ScheduleChangeRulesBlocked, ScheduleConflict, ScheduleNotFound, ServiceUnavailable, StartTimeMustBeWithinOneYear, StatusNotDraft
   */
  systemMessageCode?: string;
}

export interface OpportunityResultWithAgentIds {
  /**
   * The ID of the activity code associated with the opportunity
   */
  activityCodeId: string;
  /**
   * The total number of agents invited to this opportunity
   */
  agentCount: number;
  /**
   * The IDs of the agents that are invited to the opportunity
   */
  agentIds?: string[];
  /**
   * The approval type for enrollments
   * Allowed values: Automatic, Manual
   */
  approvalType: "Automatic" | "Manual";
  /**
   * The maximum capacity (enrollment slots) for this opportunity
   */
  capacity: number;
  /**
   * The date and time when the opportunity was closed in ISO-8601 format
   */
  closedDate?: string;
  /**
   * The deadline date and time for enrollment in the opportunity in ISO-8601 format
   */
  deadlineDate: string;
  /**
   * Additional details describing the purpose or context of this opportunity
   */
  description?: string;
  /**
   * The end date and time of the opportunity in ISO-8601 format
   */
  endDate: string;
  /**
   * The counts for enrollment statuses
   */
  enrollmentCounts: OpportunityEnrollmentCounts;
  /**
   * The number of enrollments currently being processed
   */
  enrollmentProcessingCount: number;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The metadata for the opportunity
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * The name of the opportunity
   */
  name: string;
  /**
   * The date and time when the opportunity opens for enrollment in ISO-8601 format. If not provided or in the past, it will be automatically updated to the current time when the opportunity is published
   */
  openDate?: string;
  /**
   * The date and time when the opportunity was published in ISO-8601 format
   */
  publishedDate?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The start date and time of the opportunity in ISO-8601 format
   */
  startDate: string;
  /**
   * The current status of the opportunity
   * Allowed values: Draft, Published, Open, Pending, Closed
   */
  status: "Draft" | "Published" | "Open" | "Pending" | "Closed";
  /**
   * The system-generated message code about opportunity processing issues or validation failures
   * Allowed values: ActivityChanged, AgentEnrollmentsHourlyLimitExceeded, BatchLimitExceeded, BusinessUnitEnrollmentsHourlyLimitExceeded, BusinessUnitNotFound, BusinessUnitOpportunityHourlyLimitExceeded, CapacityFull, Conflict, DateMustBeInFuture, DeadlineMustBeAfterOpenTime, DeadlineMustBeBeforeOrEqualToStartTime, EndTimeMustBeAfterStartTime, EnrollmentNotFound, InternalError, InternalErrorAutoApproval, InternalErrorDenial, InternalErrorScheduleUpdate, InvalidOpportunityLength, InvalidOpportunityStatus, InvalidRequest, InvalidStatusTransition, InvalidTime, MealBreakBaselineChanged, NoInvitationsForPublish, OpenTimeMustBeBeforeStartTime, OpportunityClosed, OpportunityNotFound, OpportunityNotOpen, ScheduleChangeRulesBlocked, ScheduleConflict, ScheduleNotFound, ServiceUnavailable, StartTimeMustBeWithinOneYear, StatusNotDraft
   */
  systemMessageCode?: string;
}

export interface OpportunityScheduleChangeConstraintEvaluation {
  /**
   * Whether the rule was applied. Evaluated means a rule applied and has an outcome. Missing means the business unit mode is on but no rule is configured for the agent's work plan, so there is no outcome and the missing association behavior applies
   * Allowed values: Evaluated, Missing
   */
  evaluationState: "Evaluated" | "Missing";
  /**
   * How the business unit handles an agent whose work plan has no rule. Present only when the evaluation state is Missing
   * Allowed values: AllowProcessing, BlockProcessing
   */
  missingAssociationBehavior?: "AllowProcessing" | "BlockProcessing";
  /**
   * The result of the evaluation. Present only when the evaluation state is Evaluated
   * Allowed values: Passed, Rejected, Violated
   */
  outcome?: "Passed" | "Rejected" | "Violated";
}

export interface OpportunityShiftActivityRuleEvaluation {
  /**
   * Whether the rule was applied. Evaluated means a rule applied and has an outcome. Missing means the business unit mode is on but no rule is configured for the agent's work plan, so there is no outcome and the missing association behavior applies
   * Allowed values: Evaluated, Missing
   */
  evaluationState: "Evaluated" | "Missing";
  /**
   * How the business unit handles an agent whose work plan has no rule. Present only when the evaluation state is Missing
   * Allowed values: AllowProcessing, BlockProcessing
   */
  missingAssociationBehavior?: "AllowProcessing" | "BlockProcessing";
  /**
   * The result of the evaluation. Present only when the evaluation state is Evaluated
   * Allowed values: PassedAfterReschedule, PassedReschedulingNotNeeded, ViolatedAfterReschedule
   */
  outcome?: "PassedAfterReschedule" | "PassedReschedulingNotNeeded" | "ViolatedAfterReschedule";
}

export interface OverrideDate {
  /**
   * The date in yyyy-MM-dd format, interpreted in the business unit’s time zone. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  date: string;
  /**
   * The type of override date
   * Allowed values: Blocked, ManualReview
   */
  type: "Blocked" | "ManualReview";
}

export interface PatchBuReschedulingOptionsManagementUnitRequest {
  /**
   * Whether to mark the run as applied.  Only applies to reschedule runs.  Once applied, a run cannot be un-marked as applied
   */
  applied?: boolean;
  /**
   * The management unit portion of the rescheduling run to update
   */
  managementUnitId: string;
}

export interface PatchBuReschedulingOptionsRequest {
  /**
   * Per-management unit rescheduling options to update
   */
  managementUnits?: PatchBuReschedulingOptionsManagementUnitRequest[];
}

export interface PatchBuScheduleRunRequest {
  /**
   * The rescheduling options to update
   */
  reschedulingOptions?: PatchBuReschedulingOptionsRequest;
}

export interface PatchOpportunityRequest {
  /**
   * The ID of the activity code associated with the opportunity
   */
  activityCodeId?: string;
  /**
   * The IDs of the agents that are invited to the opportunity
   */
  agentIds?: ListWrapperString;
  /**
   * The approval type for enrollments
   * Allowed values: Automatic, Manual
   */
  approvalType?: "Automatic" | "Manual";
  /**
   * The maximum capacity (enrollment slots) for this opportunity
   */
  capacity?: number;
  /**
   * The deadline date and time for enrollment in the opportunity in ISO-8601 format
   */
  deadlineDate?: string;
  /**
   * Additional details describing the purpose or context of this opportunity
   */
  description?: ValueWrapperString;
  /**
   * The end date and time of the opportunity in ISO-8601 format
   */
  endDate?: string;
  /**
   * The metadata for the opportunity
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * The name of the opportunity
   */
  name?: string;
  /**
   * The date and time when the opportunity opens for enrollment in ISO-8601 format. If not provided or in the past, it will be automatically updated to the current time when the opportunity is published
   */
  openDate?: ValueWrapperInstant;
  /**
   * The start date and time of the opportunity in ISO-8601 format
   */
  startDate?: string;
}

export interface PatchShiftTradeRequest {
  /**
   * Update the acceptable intervals the initiating user is willing to accept in trade. Setting the enclosed list to empty will make this a one sided trade request
   */
  acceptableIntervals?: ListWrapperInterval;
  /**
   * Update the expiration time for this shift trade.
   */
  expiration?: ValueWrapperDate;
  /**
   * Version metadata
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * Update the ID of the receiving user to direct the request at a specific user, or set the wrapped id to null to open up a trade to be matched by any user.
   */
  receivingUserId?: ValueWrapperString;
}

export interface PendingAndApprovedOpportunityEnrollmentCounts {
  /**
   * The number of approved enrollments
   */
  approved: number;
  /**
   * The number of pending enrollments
   */
  pending: number;
}

export interface PerformancePredictionOutputs {
  /**
   * Interval length of the response metrics
   */
  calculationIntervalLengthMinutes: number;
  /**
   * The beginning of the performance prediction results, in ISO-8601 format
   */
  calculationStartDate: string;
  /**
   * List of planning group level performance prediction results
   */
  planningGroupResults: PlanningGroupOutputs[];
}

export interface PerformancePredictionRecalculationResponse {
  /**
   * Result will always come via downloadUrls; however the schema is included for documentation
   */
  downloadResult?: PerformancePredictionOutputs;
  /**
   * The url to GET the results of the performance prediction. This field is populated only if query state is 'Complete'
   */
  downloadUrl?: string;
  /**
   * The operationId for which to listen
   */
  operationId: string;
  /**
   * The state of the performance prediction
   * Allowed values: Processing, Complete, Error
   */
  state: "Processing" | "Complete" | "Error";
}

export interface PerformancePredictionRecalculationUploadResponse {
  /**
   * Required headers for the PUT request to the url
   */
  headers?: Record<string, string>;
  /**
   * Always null. Defines the schema of the json body to be PUT to the url. The json body should be gzip encoded before uploading
   */
  uploadBodySchema?: PerformancePredictionUploadSchema;
  /**
   * The key to pass to the secondary request to start processing of the upload
   */
  uploadKey?: string;
  /**
   * The url to which to PUT the upload body
   */
  url?: string;
}

export interface PerformancePredictionResponse {
  /**
   * Result will always come via downloadUrls; however the schema is included for documentation
   */
  downloadResult?: PerformancePredictionOutputs;
  /**
   * The url to GET the results of the performance prediction. This field is populated only if query state is 'Complete'
   */
  downloadUrl?: string;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The ID of the schedule this performance prediction is associated with
   */
  scheduleId: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The state of the performance prediction
   * Allowed values: Processing, Complete, Error
   */
  state: "Processing" | "Complete" | "Error";
  /**
   * The weekDate of the short term forecast in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  weekDate: string;
}

export interface PerformancePredictionUploadSchema {
  /**
   * The beginning of the performance prediction results, in ISO-8601 format
   */
  calculationStartDate: string;
  /**
   * List of agent on-queue times by management unit
   */
  onQueueTimes: MuAgentQueueTimeRequest[];
}

export interface PlanningGroup {
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * Version metadata for the planning group
   */
  metadata?: WfmVersionedEntityMetadata;
  name?: string;
  /**
   * Set of route paths associated with the planning group
   */
  routePaths?: RoutePathResponse[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The ID of the service goal template associated with this planning group
   */
  serviceGoalTemplate?: ServiceGoalTemplateReference;
}

export interface PlanningGroupList {
  entities?: PlanningGroup[];
  /**
   * Version metadata for the planning groups
   */
  metadata?: WfmVersionedEntityMetadata;
}

export interface PlanningGroupMinimumsRequest {
  /**
   * The list of day of week minimum staff values for this planning group
   */
  dayOfWeekMinimums: DayOfWeekMinimums[];
  /**
   * The ID of the planning group to which the day of week minimum staff values apply
   */
  planningGroupId: string;
}

export interface PlanningGroupMinimumsResponse {
  /**
   * The list of day of week minimum staff values for this planning group
   */
  dayOfWeekMinimums: DayOfWeekMinimums[];
  /**
   * The planning group to which the day of week minimum staff values apply
   */
  planningGroup: PlanningGroupReference;
}

export interface PlanningGroupOutputs {
  /**
   * List of Abandon rate percentage (0.0-100.0) results per interval
   */
  abandonRatePerInterval: number[];
  /**
   * List of Average Speed of Answer (in seconds) results per interval
   */
  averageSpeedOfAnswerSecondsPerInterval: number[];
  /**
   * List of Occupancy percentage (0.0-100.0) results per interval
   */
  occupancyPerInterval: number[];
  /**
   * The ID for for the associated planning group result
   */
  planningGroupId: string;
  /**
   * List of Service Level percentage (0.0-100.0) results per interval
   */
  serviceLevelPerInterval: number[];
}

export interface PlanningGroupReference {
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface PlanningGroupRequirementOutput {
  /**
   * Error details if the intervals cannot be provided for this planning group because of missing data or internal error
   */
  errorDetails?: LongTermRequirementsErrorDetail[];
  /**
   * The ID of the planning group to which this output applies
   */
  id: string;
  /**
   * List of interval values that correspond with the requirements granularity that was requested
   */
  intervals?: number[];
  /**
   * The service goal details used to generate the requirements
   */
  serviceGoalDetails?: LongTermRequirementsServiceGoalDetail;
}

export interface PlanningGroupToStaffingGroupsListing {
  entities?: PlanningGroupToStaffingGroupsResponse[];
}

export interface PlanningGroupToStaffingGroupsResponse {
  /**
   * The ID of the planning group
   */
  planningGroup: PlanningGroupReference;
  /**
   * The list of staffing groups that are associated with the planning group
   */
  staffingGroups?: StaffingGroupReference[];
}

export interface PlanningPeriodSettings {
  /**
   * Start date of the planning period in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  startDate: string;
  /**
   * Planning period length in weeks
   */
  weekCount: number;
}

export interface PlanningPeriodShiftConstraints {
  /**
   * Whether shifts per planning period is enabled. This field is non-nullable on the response
   */
  enabled?: boolean;
  /**
   * The maximum number of shifts allowed per planning period. This field is non-nullable on the response
   */
  maximumCount?: number;
  /**
   * The minimum number of shifts required per planning period. This field is non-nullable on the response
   */
  minimumCount?: number;
}

export interface PossibleWorkShiftsForWeek {
  /**
   * Daily shifts in this possible weekly shift
   */
  dailyPossibleShifts?: DailyPossibleShift[];
  /**
   * ID of this possible weekly shift
   */
  id?: number;
}

export interface ProcessScheduleUpdateUploadRequest {
  /**
   * The set of muIds to which agents belong if agents are being newly added to the schedule, if the requesting user has conditional permission to wfm:schedule:edit
   */
  managementUnitIdsForAddedTeamUsers?: string[];
  /**
   * The list of teams to which the users being modified belong. Only required if the requesting user has conditional permission to wfm:schedule:edit
   */
  teamIds?: string[];
  /**
   * The uploadKey provided by the request to get an upload URL
   */
  uploadKey: string;
}

export interface QueryAdherenceExplanationsResponse {
  /**
   * The URL from which to download the result. May come via notification
   */
  downloadUrl?: string;
  /**
   * The asynchronous job handling the query
   */
  job?: AdherenceExplanationJobReference;
  /**
   * The result of the query. May come via notification
   */
  result?: AdherenceExplanationListing;
}

export interface QueryAgentScheduleUnavailableTimesRequest {
  /**
   * The ID of the agent for whom to fetch unavailable times
   */
  agentId: string;
  /**
   * The schedule for which to fetch unavailable times for the agent
   */
  schedule: BuScheduleReference;
}

export interface QueryAgentScheduleUnavailableTimesResponse {
  /**
   * Indicates whether the unavailability times were considered in schedule generation. Returns false when no schedule exists
   */
  consideredInScheduleGeneration: boolean;
  /**
   * List of the unavailable times used in schedule generation
   */
  scheduleGenerationUnavailableTimes: AgentScheduleUnavailableTime[];
}

export interface QueryAgentShiftTradeListJobRequest {
  /**
   * The start week dates in which to query shift trades in the business unit time zone (yyyy-MM-dd format)
   */
  weekDates: string[];
}

export interface QueryAgentUnavailableTimesRequest {
  /**
   * The latest date to retrieve agent unavailability times. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endDate: string;
  /**
   * The earliest date to retrieve agent unavailability times. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startDate: string;
}

export interface QueryAgentUnavailableTimesValidationJobResponse {
  /**
   * The agent who started the job
   */
  agent: UserReference;
  /**
   * Error details if status == 'Error'. The error occurs if the validation job has failed
   */
  error?: ErrorBody;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Validation results if status == 'Complete'
   */
  result?: UnavailableTimesValidationResult;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Status of the job
   * Allowed values: Processing, Complete, Canceled, Error
   */
  status: "Processing" | "Complete" | "Canceled" | "Error";
}

/**
 * Query integrations for agents request
 */
export interface QueryAgentsIntegrationsRequest {
  /**
   * The IDs of the agents to query associated integrations
   */
  agentIds: string[];
}

export interface QueryAvailabilityManagementUnitsSettingsRequest {
  /**
   * The IDs of the management units for which to fetch their configurations. The management units must be in the business unit specified in the request path
   */
  managementUnitIds: string[];
}

export interface QueryAvailabilityManagementUnitsSettingsResponse {
  /**
   * List of unavailable times settings, per management unit
   */
  managementUnits: UnavailableTimesManagementUnitSettings[];
}

export interface QueryCapacityPlanStaffingGroupMetricChangeHistory {
  /**
   * Fetch the history of metric changes on or before this date, in IS0-8601 format. If not specified, sets to current date
   */
  queryEndDate?: string;
  /**
   * The IDs of the staffing groups for which to fetch the metric change history
   */
  staffingGroupIds: string[];
}

export interface QueryEffectiveScheduleSetsRequest {
  /**
   * The start date for querying effective bids relative to the business unit time zone in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  startDate: string;
  /**
   * The number of weeks to query for effective bids
   */
  weekCount: number;
}

export interface QueryEnrollmentOpportunityResult {
  /**
   * The ID of the activity code associated with the opportunity
   */
  activityCodeId: string;
  /**
   * The maximum capacity (enrollment slots) for this opportunity
   */
  capacity: number;
  /**
   * The deadline date and time for enrollment in the opportunity in ISO-8601 format
   */
  deadlineDate: string;
  /**
   * The end date and time of the opportunity in ISO-8601 format
   */
  endDate: string;
  /**
   * The counts for enrollment statuses
   */
  enrollmentCounts: PendingAndApprovedOpportunityEnrollmentCounts;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The name of the opportunity
   */
  name: string;
  /**
   * The start date and time of the opportunity in ISO-8601 format
   */
  startDate: string;
  /**
   * The current status of the opportunity
   * Allowed values: Draft, Published, Open, Pending, Closed
   */
  status: "Draft" | "Published" | "Open" | "Pending" | "Closed";
}

export interface QueryExternalActivityOpportunitiesResponse {
  /**
   * The external activities and associated opportunity details
   */
  externalActivities: QueryExternalActivityOpportunityResult[];
}

export interface QueryExternalActivityOpportunityResult {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The name of the opportunity associated with this external activity
   */
  opportunityName?: string;
}

export interface QueryOpportunitiesRequest {
  /**
   * The date range for the query
   */
  range: RequiredDateRange;
}

export interface QueryOpportunitiesResponse {
  /**
   * The URL used to retrieve large datasets. If present, the response conforms to the schema for the result field
   */
  downloadUrl?: string;
  /**
   * The query result. Null if downloadUrl is populated
   */
  result?: OpportunitiesResultWithPagination;
}

export interface QueryOpportunityEnrollmentMetadata {
  /**
   * The user who created the associated entity, if available. The id may be 'System' if it was an automated process
   * @readonly
   */
  createdBy?: UserReference;
  /**
   * The date the associated entity was created, if available. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The date the associated entity was last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The date the enrollment was reviewed. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateReviewed?: string;
  /**
   * The user who last modified the associated entity. The id may be 'System' if it was an automated process
   * @readonly
   */
  modifiedBy?: UserReference;
  /**
   * The user who reviewed the enrollment
   */
  reviewedBy?: UserReference;
  /**
   * The version of the associated entity.  Used to prevent conflicts on concurrent edits
   */
  version: number;
}

export interface QueryOpportunityEnrollmentResult {
  /**
   * A reference to the agent who created the enrollment
   */
  agent: UserReference;
  /**
   * The denial code
   * Allowed values: ManuallyDenied, AutomaticallyClosed, ManuallyClosed, CapacityFull, ScheduleConflict
   */
  denialCode?: "ManuallyDenied" | "AutomaticallyClosed" | "ManuallyClosed" | "CapacityFull" | "ScheduleConflict";
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The metadata for the enrollment
   */
  metadata: QueryOpportunityEnrollmentMetadata;
  /**
   * The ID of the opportunity
   */
  opportunityId: string;
  /**
   * Supervisor's note explaining the agent's enrollment status change
   */
  reviewNote?: string;
  /**
   * The schedule on which the enrollment was added when this enrollment was approved
   */
  schedule?: BuScheduleReference;
  /**
   * The evaluation of the schedule change constraint for the enrollment. Absent when the evaluation did not run or the business unit mode is off
   */
  scheduleChangeConstraintEvaluation?: OpportunityScheduleChangeConstraintEvaluation;
  /**
   * The evaluation of the shift activity rule for the enrollment. Absent when the evaluation did not run or the business unit mode is off
   */
  shiftActivityRuleEvaluation?: OpportunityShiftActivityRuleEvaluation;
  /**
   * The current status of the enrollment
   * Allowed values: Pending, Approved, Denied, Withdrawn, Processing
   */
  status: "Pending" | "Approved" | "Denied" | "Withdrawn" | "Processing";
  /**
   * The system-generated message code about enrollment processing results or failures
   * Allowed values: ActivityChanged, AgentEnrollmentsHourlyLimitExceeded, BatchLimitExceeded, BusinessUnitEnrollmentsHourlyLimitExceeded, BusinessUnitNotFound, BusinessUnitOpportunityHourlyLimitExceeded, CapacityFull, Conflict, DateMustBeInFuture, DeadlineMustBeAfterOpenTime, DeadlineMustBeBeforeOrEqualToStartTime, EndTimeMustBeAfterStartTime, EnrollmentNotFound, InternalError, InternalErrorAutoApproval, InternalErrorDenial, InternalErrorScheduleUpdate, InvalidOpportunityLength, InvalidOpportunityStatus, InvalidRequest, InvalidStatusTransition, InvalidTime, MealBreakBaselineChanged, NoInvitationsForPublish, OpenTimeMustBeBeforeStartTime, OpportunityClosed, OpportunityNotFound, OpportunityNotOpen, ScheduleChangeRulesBlocked, ScheduleConflict, ScheduleNotFound, ServiceUnavailable, StartTimeMustBeWithinOneYear, StatusNotDraft
   */
  systemMessageCode?: string;
}

export interface QueryOpportunityEnrollmentsRequest {
  /**
   * The ID of the specific opportunity by which to filter. Exactly one of opportunityId or range must be set
   */
  opportunityId?: string;
  /**
   * The date range for the query. Exactly one of opportunityId or range must be set
   */
  range?: RequiredDateRange;
}

export interface QueryOpportunityEnrollmentsResponse {
  /**
   * The URL used to retrieve large datasets. If present, the response conforms to the schema for the result field
   */
  downloadUrl?: string;
  /**
   * The query result. Null if downloadUrl is populated
   */
  result?: QueryOpportunityEnrollmentsResult;
}

export interface QueryOpportunityEnrollmentsResult {
  /**
   * The enrollments for the query operation
   */
  enrollments: QueryOpportunityEnrollmentResult[];
  /**
   * The start date to use for the next query to retrieve additional results in ISO-8601 format. Null if there are no more results
   */
  nextStartDate?: string;
  /**
   * The referenced opportunities when expand=opportunities is specified
   */
  opportunities?: QueryEnrollmentOpportunityResult[];
}

export interface QueryPlanningGroupToStaffingGroupsRequest {
  /**
   * The list of planning group IDs to request capacity group associations
   */
  planningGroupIds?: string[];
  /**
   * The list of staffing group IDs to request capacity group associations
   */
  staffingGroupIds?: string[];
}

export interface QueryShiftTradeListJobRequest {
  /**
   * The IDs of management units from which to query shift trades
   */
  managementUnitIds: string[];
  /**
   * The IDs of the users for whom to query trades
   */
  userIds: string[];
  /**
   * The start week dates in which to query shift trades in the business unit time zone (yyyy-MM-dd format)
   */
  weekDates: string[];
}

export interface QueryTimeOffIntegrationStatusRequest {
  /**
   * A list of time off request lookups
   */
  timeOffRequestLookups: TimeOffRequestLookup[];
}

export interface QueryTimeOffLimitValuesForGranularityRequest {
  /**
   * The date range to return time off limit, allocated and waitlisted minutes. Maximum allowed number of days in range in 366
   */
  dateRanges: LocalDateRange[];
}

export interface QueryTimeOffLimitValuesRequest {
  /**
   * Deprecated. The ID of the activity code by which to filter the affected limit objects. Required if timeOffLimitId is not specified
   */
  activityCodeId?: string;
  /**
   * Deprecated. The list of the date ranges to return time off limit, allocated and waitlisted minutes. The valid number of date ranges is between 1 and 30. Maximum total number of days in all ranges in 366.
   */
  dateRanges: LocalDateRange[];
  /**
   * Deprecated. The time off limit object id to retrieve values for. Required if activityCodeId is not specified
   */
  timeOffLimitId?: string;
}

export interface QueryTimeOffLimitValuesResponse {
  values?: TimeOffLimitValueRange[];
}

export interface QueryUserStaffingGroupListRequest {
  /**
   * The set of user IDs to fetch associated staffing groups
   */
  userIds: string[];
}

export interface QueryWaitlistPositionsRequest {
  /**
   * The list of the time off request ids for which to fetch the daily waitlist positions
   */
  timeOffRequests: UserTimeOffRequestReference[];
}

export interface QueryWeekSummaryListJobRequest {
  /**
   * The IDs of management units from which to query shift trades
   */
  managementUnitIds: string[];
  /**
   * The start week dates in which to query shift trades in the business unit time zone (yyyy-MM-dd format)
   */
  weekDates: string[];
}

export interface QueryWeekSummaryListJobResponseItem {
  /**
   * Weekly summary counts of the trades for the requested weeks
   */
  weeks: ShiftTradeWeekSummaryResponseItem[];
}

export interface QueueReference {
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

export interface RealTimeAdherenceExplanation {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The length of the adherence explanation in minutes
   */
  lengthMinutes?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The start timestamp of the adherence explanation in ISO-8601 format
   */
  startDate?: string;
  /**
   * The status of the adherence explanation
   * Allowed values: Pending, Approved, Denied
   */
  status?: "Pending" | "Approved" | "Denied";
}

export interface ReceivingScheduleLookup {
  /**
   * The ID of the schedule
   */
  id: string;
}

export interface RecurrenceEndSettings {
  /**
   * The end date of the recurrence for the activity plan, in ISO-8601 format. Only one of lastDate or noEndDate may be set
   */
  lastDate?: string;
  /**
   * Whether this activity plan should continue indefinitely. If set to true, lastDate must not be set
   */
  noEndDate?: boolean;
}

export interface RecurrencePeriod {
  /**
   * The granularity unit to interpret the period of this activity plan
   * Allowed values: Days, Weeks
   */
  granularity: "Days" | "Weeks";
  /**
   * The period of the activity plan in granularity units
   */
  magnitude: number;
}

export interface RecurrenceSettings {
  /**
   * Settings controlling when to end the recurrence for the activity plan
   */
  endAfter: RecurrenceEndSettings;
  /**
   * Constraint indicating the minimum time in hours between recurrences of the activity plan
   */
  minimumTimeBetweenOccurrences: RecurrencePeriod;
  /**
   * The recurrence period of the activity plan
   */
  recurrencePeriod: RecurrencePeriod;
}

export interface RecurrenceSettingsBase {
  /**
   * Settings controlling when to end the recurrence for the activity plan
   */
  endAfter: RecurrenceEndSettings;
}

export interface RequiredDateRange {
  /**
   * The end of a date range in ISO-8601 format
   */
  endDate: string;
  /**
   * The start of a date range in ISO-8601 format
   */
  startDate: string;
}

export interface RequiredLocalDateRange {
  /**
   * The inclusive end of a date range in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  endDate: string;
  /**
   * The inclusive start of a date range in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  startDate: string;
}

export interface ReschedulingManagementUnitResponse {
  /**
   * Whether the rescheduling run is applied for the given management unit
   */
  applied?: boolean;
  /**
   * The management unit
   */
  managementUnit?: ManagementUnitReference;
}

export interface ReschedulingOptionsRunResponse {
  /**
   * The IDs of the activity codes being considered for reschedule
   */
  activityCodeIds?: string[];
  /**
   * The activity smoothing type used for this reschedule run
   * Allowed values: ReduceConcurrentActivitiesAcrossBu, ReduceConcurrentActivitiesAcrossMu, ConsistentServiceLevel
   */
  activitySmoothingType: "ReduceConcurrentActivitiesAcrossBu" | "ReduceConcurrentActivitiesAcrossMu" | "ConsistentServiceLevel";
  /**
   * The number of agents to be considered in the reschedule
   */
  agentCount?: number;
  /**
   * Whether daily paid time is allowed to be changed
   */
  doNotChangeDailyPaidTime: boolean;
  /**
   * Whether manually edited shifts are allowed to be changed
   */
  doNotChangeManuallyEditedShifts: boolean;
  /**
   * Whether shift start times are allowed to be changed
   */
  doNotChangeShiftStartTimes: boolean;
  /**
   * Whether weekly paid time is allowed to be changed
   */
  doNotChangeWeeklyPaidTime: boolean;
  /**
   * The end date of the period to reschedule. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endDate?: string;
  /**
   * The existing schedule to which this reschedule run applies
   */
  existingSchedule?: BuScheduleReference;
  /**
   * Whether schedule variability was induced for this reschedule run
   */
  induceScheduleVariability: boolean;
  /**
   * Per-management unit rescheduling options
   */
  managementUnits?: ReschedulingManagementUnitResponse[];
  /**
   * The start date of the period to reschedule. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startDate?: string;
  /**
   * Whether original unavailable times from schedule generation were used instead of the latest saved unavailable times
   */
  useUnavailableTimesSnapshot: boolean;
}

export interface RoutePathRequest {
  /**
   * The ID of the language to associate with the route path
   */
  languageId?: string;
  /**
   * The media type of the given queue to associate with the route path
   * Allowed values: Voice, Chat, Email, Callback, Message, Workitem
   */
  mediaType: "Voice" | "Chat" | "Email" | "Callback" | "Message" | "Workitem";
  /**
   * The ID of the queue to associate with the route path
   */
  queueId: string;
  /**
   * The set of skill IDs to associate with the route path
   */
  skillIds?: string[];
  /**
   * The planning group from which to take route paths. This property is only needed if a route path already exists in another planning group.Note that taking a route path from another planning group will modify the other planning group
   */
  sourcePlanningGroup?: SourcePlanningGroupRequest;
}

export interface RoutePathResponse {
  /**
   * The ID of the language associated with the route path
   */
  language?: LanguageReference;
  /**
   * The media type of the given queue associated with the route path
   * Allowed values: Voice, Chat, Email, Callback, Message, Workitem
   */
  mediaType?: "Voice" | "Chat" | "Email" | "Callback" | "Message" | "Workitem";
  /**
   * The ID of the queue associated with the route path
   */
  queue?: QueueReference;
  /**
   * The set of skills associated with the route path
   */
  skills?: RoutingSkillReference[];
}

export interface RoutingSkillReference {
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

export interface ScheduleBid {
  /**
   * The type of agent ranking selected for this bid
   * Allowed values: HireDate, Performance
   */
  agentRankingType: "HireDate" | "Performance";
  /**
   * The type of the bid
   * Allowed values: WorkPlanBid, ScheduleBid
   */
  bidType: "WorkPlanBid" | "ScheduleBid";
  /**
   * The bid end date relative to the business unit time zone in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  bidWindowEndDate: string;
  /**
   * The bid start date when agents can start participating in schedule bidding relative to the business unit time zone in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  bidWindowStartDate: string;
  /**
   * The date when schedule sets would be effective for schedule generation relative to the business unit time zone in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  effectiveDate: string;
  /**
   * The end date until which schedule sets can be used for schedule generation. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  endDate?: string;
  /**
   * If true, all existing overrides, work plan rotations will be ended one day before effective date of this bid
   */
  endOverridesAndRotations: boolean;
  /**
   * The selected forecast used for schedule set generation for this bid
   */
  forecast?: BuShortTermForecastWeekReference;
  /**
   * The ID of the schedule bid
   */
  id: string;
  /**
   * The metadata of this bid
   */
  metadata: WorkPlanBidMetadata;
  /**
   * The name of the schedule bid
   */
  name: string;
  /**
   * The date the schedule bid is published. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  publishedDate?: string;
  /**
   * Ranking tiebreaker
   * Allowed values: HireDate, Performance, Custom, RandomlyAssign
   */
  rankingTiebreakerType: "HireDate" | "Performance" | "Custom" | "RandomlyAssign";
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The state of the bid
   * Allowed values: Draft, Locked, Optimized, Scheduled, Open, Closed, Processed, Published
   */
  status: "Draft" | "Locked" | "Optimized" | "Scheduled" | "Open" | "Closed" | "Processed" | "Published";
  /**
   * The number of weeks to generate schedule sets through this bid
   */
  weeksToSchedule: number;
}

export interface ScheduleBidGroup {
  /**
   * The agents who participate in this bid group
   */
  agents: UserReference[];
  /**
   * Schedule sets always come through downloadUrl, the schema included here is just for documentation
   */
  downloadTemplate?: BidGroupScheduleSet;
  /**
   * The downloadUrl to fetch Schedule sets. It will be populated if the status of this bid is 'Optimized'
   */
  downloadUrl?: string;
  /**
   * The management unit to which this bid group belongs
   */
  managementUnit: ManagementUnitReference;
  /**
   * The name of the schedule bid group
   */
  name: string;
  /**
   * The planning groups selected in this bid group
   */
  planningGroups: PlanningGroupReference[];
  /**
   * The work plan rotations used in this bid group
   */
  workPlanRotations?: BidGroupWorkPlanRotationResponse[];
  /**
   * The work plans used in this bid group
   */
  workPlans?: WorkPlanReference[];
}

export interface ScheduleBidGroupCreate {
  /**
   * The IDs of the agents who participate in this bid group
   */
  agentIds: string[];
  /**
   * The ID of the management unit to which this bid group belongs
   */
  managementUnitId: string;
  /**
   * The name of the schedule bid group
   */
  name: string;
  /**
   * The IDs of the planning groups selected in this bid group
   */
  planningGroupIds: string[];
  /**
   * The IDs of the work plans used in this bid group
   */
  workPlanIds?: string[];
  /**
   * The work plan rotations used in this bid group
   */
  workPlanRotations?: BidGroupWorkPlanRotationRequest[];
}

export interface ScheduleBidGroupReference {
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface ScheduleBidGroupResponse {
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The metadata of the bid group
   */
  metadata: WorkPlanBidMetadata;
  /**
   * The schedule bid group
   */
  scheduleBidGroup: ScheduleBidGroup;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface ScheduleBidGroupSummary {
  /**
   * The number of agents in this bid group
   */
  agentCount: number;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The management unit to which this bid group belongs
   */
  managementUnit: ManagementUnitReference;
  /**
   * The name assigned to this bid group
   */
  name: string;
  /**
   * The number of planning groups in this bid group
   */
  planningGroupCount: number;
  /**
   * Schedule set optimization error details for this bid group. Present only when optimization fails
   */
  scheduleSetError?: ScheduleSetError;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The number of work plans in this bid group or the number of work plans in rotations
   */
  workPlanCount: number;
  /**
   * The number of work plan rotations used in this bid group
   */
  workPlanRotationCount: number;
}

export interface ScheduleBidGroupSummaryList {
  /**
   * Schedule bid group summary
   */
  scheduleBidGroupSummaries: ScheduleBidGroupSummary[];
}

export interface ScheduleBidGroupUpdate {
  /**
   * The IDs of the agents who participate in this bid group
   */
  agentIds?: SetWrapperString;
  /**
   * The ID of the management unit to which this bid group belongs
   */
  managementUnitId?: string;
  /**
   * The name of the schedule bid group
   */
  name?: string;
  /**
   * The IDs of the planning groups selected in this bid group
   */
  planningGroupIds?: SetWrapperString;
  /**
   * The schedule sets generated for this bid group
   */
  scheduleSets?: ListWrapperScheduleSetRequest;
  /**
   * The IDs of the work plans used in this bid group
   */
  workPlanIds?: SetWrapperString;
  /**
   * The work plan rotations used in this bid group
   */
  workPlanRotations?: ListWrapperBidGroupWorkPlanRotationRequest;
}

export interface ScheduleBidListResponse {
  entities?: ScheduleBid[];
}

export interface ScheduleBidReference {
  /**
   * The ID of the schedule bid
   */
  id: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface ScheduleBidScheduledActivity {
  /**
   * The activity code's category
   * Allowed values: OnQueueWork, Break, Meal, Meeting, OffQueueWork, TimeOff, Training, Unavailable
   */
  activityCategory: "OnQueueWork" | "Break" | "Meal" | "Meeting" | "OffQueueWork" | "TimeOff" | "Training" | "Unavailable";
  /**
   * The ID of the activity code associated with this activity
   */
  activityCodeId: string;
  /**
   * The description of this activity
   */
  description: string;
  /**
   * The length of this activity in minutes
   */
  lengthMinutes: number;
  /**
   * Whether this activity is paid
   */
  paid?: boolean;
  /**
   * The start date/time of this activity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startDate: string;
}

export interface ScheduleBidScheduledShift {
  /**
   * The activities associated with this shift
   */
  activities: ScheduleBidScheduledActivity[];
  /**
   * The length of the shift in minutes
   */
  lengthMinutes: number;
  /**
   * The start date of the scheduled shift. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startDate: string;
  /**
   * The ID of the work plan from which the shift comes
   */
  workPlanId?: string;
  /**
   * The ID of the work plan shift that was used in schedule generation
   */
  workPlanShiftId?: string;
}

export interface ScheduleGenerationMessage {
  /**
   * The arguments describing the message
   */
  arguments?: SchedulerMessageArgument[];
  /**
   * The type of the message
   * Allowed values: AgentNotFound, AgentNotInSelectedManagementUnit, AgentNotLicensed, AgentWithoutWorkPlan, WorkPlanNotEnabled, WorkPlanNotFound, AgentWithoutCapability, NoNeedDays, UnableToProduceAgentSchedule, UnableToScheduleMinCoverageForPlanningGroup, UnableToScheduleMaxConsecutiveWorkingDays, UnableToScheduleMaxConsecutiveWorkingWeekends, UnableToScheduleMaxWeeklyPaidTime, UnableToScheduleMaxWeeklyWorkDays, UnableToScheduleMaxWorkDayPaidTime, UnableToScheduleMinConsecutiveNonWorkingTimePerWeek, UnableToScheduleMinIntershiftTime, UnableToScheduleMinShiftStartDistance, UnableToScheduleMinWeeklyPaidTime, UnableToScheduleMinWeeklyWorkDays, UnableToScheduleMinWorkDayPaidTime, UnableToSchedulePlanningPeriodMaxDaysOff, UnableToSchedulePlanningPeriodMaxPaidTime, UnableToSchedulePlanningPeriodMinDaysOff, UnableToSchedulePlanningPeriodMinPaidTime, UnableToScheduleShiftVariance, UnableToScheduleWorkDay, UnableToScheduleMaxConsecutiveWorkingDaysFromAgentHistory, UnableToScheduleMaxConsecutiveWorkingWeekendsFromAgentHistory, UnableToScheduleMaxWeeklyPaidTimeFromTimeOff, UnableToScheduleMaxWorkDayPaidTimeFromTimeOff, UnableToScheduleMinIntershiftTimeFromAgentHistory, UnableToScheduleMinIntershiftTimeFromDst, UnableToScheduleMinShiftStartDistanceFromAgentHistory, UnableToScheduleMinShiftStartDistanceFromDst, UnableToScheduleMinWeeklyPaidTimeFromTimeOff, UnableToScheduleMinWeeklyWorkDaysFromTimeOff, UnableToScheduleMinWorkDayPaidTimeFromTimeOff, UnableToSchedulePlanningPeriodMaxDaysOffFromAgentHistory, UnableToSchedulePlanningPeriodMaxDaysOffFromTimeOff, UnableToSchedulePlanningPeriodMaxPaidTimeFromAgentHistory, UnableToSchedulePlanningPeriodMaxPaidTimeFromTimeOff, UnableToSchedulePlanningPeriodMinDaysOffFromAgentHistory, UnableToSchedulePlanningPeriodMinPaidTimeFromAgentHistory, UnableToSchedulePlanningPeriodMinPaidTimeFromTimeOff, UnableToScheduleWorkDayFromTimeOff, AgentWithoutCapabilityToHandleActivityOnQueueWork, UnableToProduceAgentScheduleDueToUnavailableTimes, UnableToScheduleMaxActivityLengthFromShiftEndFromDst, UnableToScheduleMaxActivityLengthFromShiftEndFromTimeOff, UnableToScheduleMaxShiftStartAndPaidDurationVarianceFromTimeOff, UnableToScheduleMaxShiftStartTimeVarianceFromDst, UnableToScheduleMaxShiftStartTimeVarianceFromTimeOff, UnableToScheduleMinActivityLengthFromShiftEndFromDst, UnableToScheduleMinActivityLengthFromShiftStartFromDst, UnableToSchedulePlanningPeriodMaxShiftStartAndPaidDurationVarianceFromAgentHistory, UnableToSchedulePlanningPeriodMaxShiftStartAndPaidDurationVarianceFromTimeOff, UnableToSchedulePlanningPeriodMaxShiftStartTimeVarianceFromAgentHistory, UnableToSchedulePlanningPeriodMaxShiftStartTimeVarianceFromDst, UnableToSchedulePlanningPeriodMaxShiftStartTimeVarianceFromTimeOff, UnableToSchedulePlanningPeriodMaxWorkingWeekendsFromAgentHistory, UnableToSchedulePlanningPeriodShiftMaxCountFromAgentHistory, UnableToSchedulePlanningPeriodShiftMinCountFromAgentHistory
   */
  type?: string;
}

export interface ScheduleGenerationResult {
  /**
   * Whether the schedule generation run failed
   */
  failed?: boolean;
  /**
   * The number of schedule generation messages for this schedule generation run
   */
  messageCount?: number;
  /**
   * The list of messages by severity in this schedule generation run
   */
  messageSeverities?: SchedulerMessageTypeSeverity[];
  /**
   * User facing messages related to the schedule generation run
   */
  messages?: ScheduleGenerationMessage[];
  /**
   * The ID of the schedule generation run. Reference this when requesting support
   */
  runId?: string;
}

export interface ScheduleGenerationResultSummary {
  /**
   * Whether the schedule generation run failed
   */
  failed?: boolean;
  /**
   * The number of schedule generation messages for this schedule generation run
   */
  messageCount?: number;
  /**
   * The list of schedule generation message counts by severity for this schedule generation run
   */
  messageSeverityCounts?: SchedulerMessageSeverityCount[];
  /**
   * The ID of the schedule generation run. Reference this when requesting support
   */
  runId?: string;
}

export interface ScheduleGenerationWarning {
  /**
   * Days agent was scheduled but there was no need to meet. The scheduled days have no effect on service levels
   */
  noNeedDays?: string[];
  /**
   * Whether the schedule did not meet the minimum time between shifts defined in the agent work plan
   */
  shiftsTooCloseTogether?: boolean;
  /**
   * Whether the number of scheduled days exceeded the maximum days to schedule defined in the agent work plan
   */
  unableToMeetMaxDays?: boolean;
  /**
   * Whether the schedule exceeded the maximum paid time for the week defined in the agent work plan
   */
  unableToMeetMaxPaidForTheWeek?: boolean;
  /**
   * Whether the schedule did not meet the minimum paid time for the week defined in the agent work plan
   */
  unableToMeetMinPaidForTheWeek?: boolean;
  /**
   * Days indicated as required to work in agent work plan where no viable shift was found to schedule
   */
  unableToScheduleRequiredDays?: string[];
  /**
   * ID of the user in the warning
   */
  userId?: string;
  /**
   * Whether the user does not have the appropriate license to be scheduled
   */
  userNotLicensed?: boolean;
}

export interface ScheduleReferenceWithBusinessUnit {
  /**
   * The reference of the associated business unit
   */
  businessUnit: BusinessUnitReference;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The start date for this schedule in the business unit time zone (yyyy-MM-dd format). Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  weekDate: string;
}

export interface ScheduleSetError {
  /**
   * Error code that indicates why schedule set optimization failed. At least one of workPlans or workPlanRotations is set if there is an error during optimization
   * Allowed values: InvalidWorkPlans, InvalidWorkPlanRotations
   */
  errorCode: "InvalidWorkPlans" | "InvalidWorkPlanRotations";
  /**
   * Work plan rotations involved in the optimization failure
   */
  workPlanRotations?: WorkPlanRotationReference[];
  /**
   * Work plans involved in the optimization failure
   */
  workPlans?: WorkPlanReference[];
}

export interface ScheduleSetRequest {
  /**
   * The overridden agent count for the schedule set
   */
  overrideAgentCount?: number;
  /**
   * The ID of the schedule set
   */
  scheduleSetId: string;
}

export interface ScheduleUploadProcessingResponse {
  /**
   * The ID for the operation
   */
  operationId?: string;
  /**
   * The result of the operation.  Null unless status == Complete
   */
  result?: BuScheduleMetadata;
  /**
   * The status of the operation
   * Allowed values: Processing, Complete, Canceled, Error
   */
  status?: "Processing" | "Complete" | "Canceled" | "Error";
}

export interface ScheduleVisibilityRange {
  /**
   * The schedule visibility end date interpreted in the business unit time zone in yyyy-MM-dd format, the schedule is visible up to (but not including) that exact date. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  endBusinessUnitDate: string;
  /**
   * The schedule visibility end time in ISO-8601, the schedule is visible up to (but not including) that exact time)
   */
  endDate: string;
}

export interface ScheduleVisibilitySettingsRequest {
  /**
   * Whether schedule visibility controls are enabled for this management unit
   */
  enabled?: boolean;
  /**
   * The number of weeks into the future that agents can see schedules in this management unit. 0 means current week
   */
  futureWeeks?: number;
}

export interface ScheduleVisibilitySettingsResponse {
  /**
   * Whether schedule visibility controls are enabled for this management unit
   */
  enabled: boolean;
  /**
   * The number of weeks into the future that agents can see schedules in this management unit. 0 means current week
   */
  futureWeeks: number;
}

export interface SchedulerMessageArgument {
  /**
   * The type of this message parameter
   * Allowed values: AgentId, Date, PlanningGroupId
   */
  type?: "AgentId" | "Date" | "PlanningGroupId";
  /**
   * The value of this message parameter
   */
  value?: string;
}

export interface SchedulerMessageSeverityCount {
  /**
   * The number of schedule messages with the given severity
   */
  count?: number;
  /**
   * The schedule message severity
   * Allowed values: Ignore, Information, Warning, Error
   */
  severity?: "Ignore" | "Information" | "Warning" | "Error";
}

export interface SchedulerMessageTypeSeverity {
  /**
   * The severity of the message
   * Allowed values: Ignore, Information, Warning, Error
   */
  severity?: "Ignore" | "Information" | "Warning" | "Error";
  /**
   * The type of the message
   * Allowed values: AgentNotFound, AgentNotInSelectedManagementUnit, AgentNotLicensed, AgentWithoutWorkPlan, WorkPlanNotEnabled, WorkPlanNotFound, AgentWithoutCapability, NoNeedDays, UnableToProduceAgentSchedule, UnableToScheduleMinCoverageForPlanningGroup, UnableToScheduleMaxConsecutiveWorkingDays, UnableToScheduleMaxConsecutiveWorkingWeekends, UnableToScheduleMaxWeeklyPaidTime, UnableToScheduleMaxWeeklyWorkDays, UnableToScheduleMaxWorkDayPaidTime, UnableToScheduleMinConsecutiveNonWorkingTimePerWeek, UnableToScheduleMinIntershiftTime, UnableToScheduleMinShiftStartDistance, UnableToScheduleMinWeeklyPaidTime, UnableToScheduleMinWeeklyWorkDays, UnableToScheduleMinWorkDayPaidTime, UnableToSchedulePlanningPeriodMaxDaysOff, UnableToSchedulePlanningPeriodMaxPaidTime, UnableToSchedulePlanningPeriodMinDaysOff, UnableToSchedulePlanningPeriodMinPaidTime, UnableToScheduleShiftVariance, UnableToScheduleWorkDay, UnableToScheduleMaxConsecutiveWorkingDaysFromAgentHistory, UnableToScheduleMaxConsecutiveWorkingWeekendsFromAgentHistory, UnableToScheduleMaxWeeklyPaidTimeFromTimeOff, UnableToScheduleMaxWorkDayPaidTimeFromTimeOff, UnableToScheduleMinIntershiftTimeFromAgentHistory, UnableToScheduleMinIntershiftTimeFromDst, UnableToScheduleMinShiftStartDistanceFromAgentHistory, UnableToScheduleMinShiftStartDistanceFromDst, UnableToScheduleMinWeeklyPaidTimeFromTimeOff, UnableToScheduleMinWeeklyWorkDaysFromTimeOff, UnableToScheduleMinWorkDayPaidTimeFromTimeOff, UnableToSchedulePlanningPeriodMaxDaysOffFromAgentHistory, UnableToSchedulePlanningPeriodMaxDaysOffFromTimeOff, UnableToSchedulePlanningPeriodMaxPaidTimeFromAgentHistory, UnableToSchedulePlanningPeriodMaxPaidTimeFromTimeOff, UnableToSchedulePlanningPeriodMinDaysOffFromAgentHistory, UnableToSchedulePlanningPeriodMinPaidTimeFromAgentHistory, UnableToSchedulePlanningPeriodMinPaidTimeFromTimeOff, UnableToScheduleWorkDayFromTimeOff, AgentWithoutCapabilityToHandleActivityOnQueueWork, UnableToProduceAgentScheduleDueToUnavailableTimes, UnableToScheduleMaxActivityLengthFromShiftEndFromDst, UnableToScheduleMaxActivityLengthFromShiftEndFromTimeOff, UnableToScheduleMaxShiftStartAndPaidDurationVarianceFromTimeOff, UnableToScheduleMaxShiftStartTimeVarianceFromDst, UnableToScheduleMaxShiftStartTimeVarianceFromTimeOff, UnableToScheduleMinActivityLengthFromShiftEndFromDst, UnableToScheduleMinActivityLengthFromShiftStartFromDst, UnableToSchedulePlanningPeriodMaxShiftStartAndPaidDurationVarianceFromAgentHistory, UnableToSchedulePlanningPeriodMaxShiftStartAndPaidDurationVarianceFromTimeOff, UnableToSchedulePlanningPeriodMaxShiftStartTimeVarianceFromAgentHistory, UnableToSchedulePlanningPeriodMaxShiftStartTimeVarianceFromDst, UnableToSchedulePlanningPeriodMaxShiftStartTimeVarianceFromTimeOff, UnableToSchedulePlanningPeriodMaxWorkingWeekendsFromAgentHistory, UnableToSchedulePlanningPeriodShiftMaxCountFromAgentHistory, UnableToSchedulePlanningPeriodShiftMinCountFromAgentHistory
   */
  type?: string;
}

export interface SchedulingNoForecastOptionsRequest {
  /**
   * The shift length option to apply if no forecast is supplied
   * Allowed values: Shortest, Median, Longest, Random
   */
  shiftLength?: "Shortest" | "Median" | "Longest" | "Random";
  /**
   * The shift start option to apply if no forecast is supplied
   * Allowed values: Earliest, Median, Latest, Random
   */
  shiftStart?: "Earliest" | "Median" | "Latest" | "Random";
}

export interface SchedulingOptionsRequest {
  /**
   * Overrides the default BU level activity smoothing type for this schedule generation
   * Allowed values: ReduceConcurrentActivitiesAcrossBu, ReduceConcurrentActivitiesAcrossMu, ConsistentServiceLevel
   */
  activitySmoothingType?: "ReduceConcurrentActivitiesAcrossBu" | "ReduceConcurrentActivitiesAcrossMu" | "ConsistentServiceLevel";
  /**
   * Overrides the default BU level induce schedule variability setting for this schedule generation
   */
  induceScheduleVariability?: boolean;
  /**
   * Schedule generation options to apply if no forecast is supplied
   */
  noForecastOptions?: SchedulingNoForecastOptionsRequest;
}

export interface SchedulingPeriod {
  /**
   * The earliest date the associated activity plan can begin, in YYYY-MM-DD format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  earliestStartDate: string;
  /**
   * The latest date the associated activity plan can end, in YYYY-MM-DD format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  latestEndDate: string;
}

export interface SchedulingPeriodBase {
  /**
   * The latest date the associated activity plan can end, in YYYY-MM-DD format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  latestEndDate: string;
}

export interface SchedulingProcessingError {
  /**
   * A text description of the error
   * @readonly
   */
  description?: string;
  /**
   * An internal code representing the type of error. BadJson for 'Unable to parse json.' NotFound for 'Resource not found.' Fail for 'An unexpected server error occured.'
   * Allowed values: BadJson, NotFound, Fail
   * @readonly
   */
  internalErrorCode?: "BadJson" | "NotFound" | "Fail";
}

export interface SchedulingSettingsRequest {
  /**
   * Default shrinkage percent for scheduling
   */
  defaultShrinkagePercent?: number;
  /**
   * Max occupancy percent for deferred work
   */
  maxOccupancyPercentForDeferredWork?: number;
  /**
   * Monthly planning period setting for scheduling. Only one of planningPeriod or monthlyPlanningPeriod may be defined
   */
  monthlyPlanningPeriod?: ValueWrapperMonthlyPlanningPeriodSettings;
  /**
   * Planning period settings for scheduling. Only one of planningPeriod or monthlyPlanningPeriod may be defined
   */
  planningPeriod?: ValueWrapperPlanningPeriodSettings;
  /**
   * Schedule visibility settings for agents
   */
  scheduleVisibility?: ScheduleVisibilitySettingsRequest;
  /**
   * Shrinkage overrides for scheduling
   */
  shrinkageOverrides?: ShrinkageOverrides;
  /**
   * Start day of weekend for scheduling
   * Allowed values: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday
   */
  startDayOfWeekend?: "Sunday" | "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday";
}

export interface SchedulingSettingsResponse {
  /**
   * Default shrinkage percent for scheduling
   */
  defaultShrinkagePercent?: number;
  /**
   * Max occupancy percent for deferred work
   */
  maxOccupancyPercentForDeferredWork?: number;
  /**
   * Monthly planning period settings for scheduling. Only one of planningPeriod or monthlyPlanningPeriod will be defined if applicable, but both can be null
   */
  monthlyPlanningPeriod?: MonthlyPlanningPeriodSettings;
  /**
   * Planning period settings for scheduling. Only one of planningPeriod or monthlyPlanningPeriod will be defined if applicable, but both can be null
   */
  planningPeriod?: PlanningPeriodSettings;
  /**
   * Schedule visibility settings for agents
   */
  scheduleVisibility: ScheduleVisibilitySettingsResponse;
  /**
   * Shrinkage overrides for scheduling
   */
  shrinkageOverrides?: ShrinkageOverrides;
  /**
   * Start day of weekend for scheduling
   * Allowed values: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday
   */
  startDayOfWeekend?: "Sunday" | "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday";
}

export interface SchedulingStatusResponse {
  /**
   * If the request could not be properly processed, error details will be given here.
   * @readonly
   */
  errorDetails?: SchedulingProcessingError[];
  /**
   * The ID generated for the scheduling job.  Use to GET result when job is completed.
   * @readonly
   */
  id?: string;
  /**
   * The percentage of the job that is complete.
   * @readonly
   */
  percentComplete?: number;
  /**
   * The uri of the scheduling result. It has a value if the status is 'Success'.
   * @readonly
   */
  schedulingResultUri?: string;
  /**
   * The status of the scheduling job.
   * Allowed values: Pending, Success, Failed, Ongoing, PartialFailure
   * @readonly
   */
  status?: "Pending" | "Success" | "Failed" | "Ongoing" | "PartialFailure";
}

export interface SearchAlternativeShiftTradesRequest {
  /**
   * The list of agent IDs for this alternative shift trade search. Either managementUnitIds or agentIds is required
   */
  agentIds?: string[];
  /**
   * The list of management unit IDs for this alternative shift trade search. Either managementUnitIds or agentIds is required
   */
  managementUnitIds?: string[];
}

export interface SearchShiftTradeResponse {
  /**
   * IDs of shifts which match the search criteria
   */
  matchingReceivingShiftIds?: string[];
  /**
   * A preview of what the shift trade would look like if matched
   */
  preview?: ShiftTradePreviewResponse;
  /**
   * A trade which matches search criteria
   */
  trade?: ShiftTradeResponse;
}

export interface SearchShiftTradesRequest {
  /**
   * The ID of the schedule for which to search for available shift trades
   */
  receivingScheduleId: string;
  /**
   * The IDs of shifts that the receiving user would potentially be willing to trade. If empty, only returns one sided trades (pick up a shift)
   */
  receivingShiftIds?: string[];
}

export interface SearchShiftTradesResponse {
  /**
   * URL from which to fetch results for requests with a large result set. If populated, the downloaded data will conform to the same schema as would normally be returned, excepting downloaded data will never itself contain a downloadUrl
   */
  downloadUrl?: string;
  /**
   * The shift trades that match the search criteria
   */
  trades?: SearchShiftTradeResponse[];
}

export interface SearchUnmatchedShiftTradeListJobRequest {
  /**
   * The IDs of management units from which to query shift trades
   */
  managementUnitIds: string[];
  /**
   * Associated schedule information for the receiving user
   */
  receivingSchedule: ReceivingScheduleLookup;
  /**
   * The IDs of shifts that the receiving user would potentially be willing to trade. If empty, only returns one-sided trades
   */
  receivingShiftIds?: string[];
  /**
   * The start week dates in which to query shift trades in the business unit time zone (yyyy-MM-dd format)
   */
  weekDates: string[];
}

export interface SearchUnmatchedShiftTradeListJobResponseItem {
  /**
   * The shift trades that match the search criteria
   */
  trades: SearchUnmatchedShiftTradeResponseItem[];
}

export interface SearchUnmatchedShiftTradeResponseItem {
  /**
   * The shifts that match the search criteria
   */
  receivingShiftMatches: ShiftTradeMatchResponseItem[];
  /**
   * A trade which matches search criteria
   */
  trade: ShiftTradeResponseItem;
}

export interface SecondaryPresence {
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface SecondaryPresenceLookupItem {
  /**
   * The lookupId of secondary presence id
   */
  lookupId?: string;
  /**
   * The secondary presence Id
   */
  secondaryPresence?: SecondaryPresence;
}

export interface SelfScheduleActivityMoveListItem {
  /**
   * The activity code related to this shift
   */
  activityCode: ActivityCodeReference;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The length of this activity in minutes
   */
  lengthMinutes: number;
  /**
   * The new start date of this activity in ISO-8601 format
   */
  newDate: string;
  /**
   * The schedule to which the shift and activity are associated
   */
  schedule: BuScheduleReference;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The ID of the shift to which this activity is associated
   */
  shiftId: string;
  /**
   * The original start date of this activity in ISO-8601 format
   */
  startDate: string;
  /**
   * The state of the self-schedule operation
   * Allowed values: Approved, Denied, Pending
   */
  state: "Approved" | "Denied" | "Pending";
  /**
   * The processing status of this self-schedule operation
   * Allowed values: Error, Reviewing, ScheduleUpdated, ScheduleUpdating, WaitingForReview, WaitingForScheduleUpdate
   */
  workflowStatus?: "Error" | "Reviewing" | "ScheduleUpdated" | "ScheduleUpdating" | "WaitingForReview" | "WaitingForScheduleUpdate";
}

export interface SelfScheduleActivityMoveRequestItem {
  /**
   * The new date/time for the activity in ISO-8601 format
   */
  newDate: string;
  /**
   * The ID of the self-schedule offers job
   */
  offerJobId: string;
  /**
   * Unique identifier from the offer for an activity whose start time the user wants to change
   */
  referenceKey: string;
}

export interface SelfScheduleAgentManagementUnitSettings {
  /**
   * Whether agent self-scheduling is enabled for this management unit
   */
  enabled: boolean;
  /**
   * The minimum number of minutes before the new activity start time to which the agent is allowed to self-schedule
   */
  minimumMinutesBeforeEarliestScheduleChange: number;
  /**
   * Movable activity categories enabled for self-schedule
   */
  movableActivityCategories: string[];
  /**
   * Movable activity codes enabled for self-schedule
   */
  movableActivityCodeIds: string[];
}

export interface SelfScheduleJob {
  /**
   * The self-schedule activity moves, if status == 'Complete'
   */
  activityMoves?: SelfScheduleActivityMoveListItem[];
  /**
   * Any error information, only set if the status == 'Error'
   */
  error?: ErrorBody;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the job
   * Allowed values: Processing, Complete, Error
   */
  status: "Processing" | "Complete" | "Error";
}

export interface SelfScheduleJobRequest {
  /**
   * Activities based on the offer that the user wants to move
   */
  activityMoves: SelfScheduleActivityMoveRequestItem[];
}

export interface SelfScheduleManagementUnitSettings {
  /**
   * Whether self-scheduling is further restricted by work plan constraints
   */
  checkWorkPlanConstraints: boolean;
  /**
   * Whether agent self-scheduling is enabled for this management unit
   */
  enabled: boolean;
  /**
   * Version metadata for this management unit's self-scheduling settings
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * The minimum number of minutes before the new activity start time to which the agent is allowed to self-schedule
   */
  minimumMinutesBeforeEarliestScheduleChange: number;
  /**
   * Movable activity categories enabled for self-scheduling
   */
  movableActivityCategories: string[];
  /**
   * Movable activity codes enabled for self-scheduling
   */
  movableActivityCodeIds: string[];
}

export interface SelfScheduleManagementUnitSettingsRequest {
  /**
   * Whether self-scheduling is further restricted by work plan constraints
   */
  checkWorkPlanConstraints?: boolean;
  /**
   * Whether agent self-scheduling is enabled for this management unit
   */
  enabled?: boolean;
  /**
   * Version metadata for this management unit's self-scheduling settings
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * The minimum number of minutes before the new activity start time to which the agent is allowed to self-schedule
   */
  minimumMinutesBeforeEarliestScheduleChange?: number;
  /**
   * Movable activity categories enabled for self-scheduling
   */
  movableActivityCategories?: SetWrapperActivityCategory;
  /**
   * Movable activity codes enabled for self-scheduling
   */
  movableActivityCodeIds?: SetWrapperString;
}

export interface SelfScheduleOffersActivityMoveTemplate {
  /**
   * The activity related to this shift
   */
  activityCode: ActivityCodeReference;
  /**
   * The alternative start dates for this shift
   */
  alternateStartDates: string[];
  /**
   * The duration of this shift in minutes
   */
  lengthMinutes: number;
  /**
   * The unique identifier for the offered shift edit that was used for this shift edit
   */
  referenceKey: string;
  /**
   * The schedule associated with the shift the agent wants to edit.
   */
  schedule: BuScheduleReference;
  /**
   * The ID of the shift to which the self-schedule activity move is associated
   */
  shiftId: string;
  /**
   * The start date/time for the shift in ISO-8601 format
   */
  startDate: string;
}

export interface SelfScheduleOffersJob {
  /**
   * Schema template for deserializing lookup offers results returned from the downloadUrl
   */
  downloadResultTemplate?: SelfScheduleOffersResultTemplate;
  /**
   * URL from which to fetch results for requests. Populated if status == ‘Complete'. The downloaded data will conform to the schema defined in downloadResultTemplate
   */
  downloadUrl?: string;
  /**
   * Any error information, only set if the status == 'Error'
   */
  error?: ErrorBody;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the job
   * Allowed values: Processing, Complete, Error
   */
  status: "Processing" | "Complete" | "Error";
}

export interface SelfScheduleOffersJobRequest {
  /**
   * A reference to the associated schedule to which this shift belongs
   */
  schedule: BuScheduleReference;
  /**
   * The ID of the shift that the user wants to self-schedule
   */
  shiftId: string;
}

export interface SelfScheduleOffersResultTemplate {
  /**
   * Self-schedule activity moves
   */
  activityMoves: SelfScheduleOffersActivityMoveTemplate[];
}

export interface SelfScheduleQuery {
  /**
   * The self-schedule activity moves
   */
  activityMoves: SelfScheduleActivityMoveListItem[];
}

export interface ServiceGoalTemplate {
  /**
   * Abandon rate targets for this service goal template
   */
  abandonRate?: BuAbandonRate;
  /**
   * Average speed of answer targets for this service goal template
   */
  averageSpeedOfAnswer?: BuAverageSpeedOfAnswer;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * Settings controlling max percent increase and decrease of service goals for this service goal template
   */
  impactOverride?: ServiceGoalTemplateImpactOverride;
  /**
   * Version metadata for the service goal template
   */
  metadata?: WfmVersionedEntityMetadata;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Service level targets for this service goal template
   */
  serviceLevel?: BuServiceLevel;
}

export interface ServiceGoalTemplateImpactOverride {
  /**
   * Whether service goal overrides are enabled for this service goal template
   */
  enabled: boolean;
  /**
   * Settings controlling max percent increase and decrease of service goals for this service goal template
   */
  impact: WfmServiceGoalImpactSettings;
}

export interface ServiceGoalTemplateList {
  entities?: ServiceGoalTemplate[];
  /**
   * Version metadata for the service goal templates
   */
  metadata?: WfmVersionedEntityMetadata;
}

export interface ServiceGoalTemplateReference {
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface SetTimeOffIntegrationStatusRequest {
  /**
   * The integration status value for the time off request
   * Allowed values: Processing, Error, AutomaticallyComplete, ManuallyComplete
   */
  integrationStatus: "Processing" | "Error" | "AutomaticallyComplete" | "ManuallyComplete";
}

export interface SetTimeOffLimitValuesRequest {
  /**
   * Deprecated. Version metadata for the time off limit
   */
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
  /**
   * The work plan or work plan rotation used for generating the shift set
   */
  effectiveWorkPlan: ShiftSetEffectiveWorkPlan;
  /**
   * The ID of the shift set
   */
  id: string;
  /**
   * The name given for the shift set
   */
  name: string;
  /**
   * The override agent count. If it is null, it falls back to using the suggestedAgentCount
   */
  overrideAgentCount?: number;
  /**
   * The scheduled shifts
   */
  shifts: ScheduleBidScheduledShift[];
  /**
   * The suggested agent count
   */
  suggestedAgentCount: number;
}

export interface ShiftSetEffectiveWorkPlan {
  /**
   * The position in rotation
   */
  positionInRotation?: number;
  /**
   * The ID of the work plan
   */
  workPlanId?: string;
  /**
   * The ID of the work plan rotation
   */
  workPlanRotationId?: string;
}

export interface ShiftStartVariance {
  /**
   * Days for which shift start variance is configured
   */
  applicableDays: string[];
  /**
   * Maximum variance in minutes across shift starts
   */
  maxShiftStartVarianceMinutes: number;
}

export interface ShiftTradeActivityPreviewResponse {
  /**
   * The ID of the activity code for this activity
   */
  activityCodeId?: string;
  /**
   * Whether this activity counts as paid time
   */
  countsAsPaidTime?: boolean;
  /**
   * The ID of the external activity associated with this activity, if applicable
   */
  externalActivityId?: string;
  /**
   * The type of the external activity associated with this activity, if applicable
   * Allowed values: ActivityPlan, Coaching, Learning, Opportunity
   */
  externalActivityType?: "ActivityPlan" | "Coaching" | "Learning" | "Opportunity";
  /**
   * The length in minutes of this activity
   */
  lengthMinutes?: number;
  /**
   * Payable minutes for this activity
   */
  payableMinutes?: number;
  /**
   * The start date and time of this activity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startDate?: string;
}

export interface ShiftTradeActivityRule {
  /**
   * The action this rule invokes
   * Allowed values: Replace, DoNotAllowTrade, KeepWithSchedule
   */
  action: "Replace" | "DoNotAllowTrade" | "KeepWithSchedule";
  /**
   * The activity category to which to apply this rule
   * Allowed values: OnQueueWork, Break, Meal, Meeting, OffQueueWork, TimeOff, Training, Unavailable
   */
  activityCategory: "OnQueueWork" | "Break" | "Meal" | "Meeting" | "OffQueueWork" | "TimeOff" | "Training" | "Unavailable";
  /**
   * The ID of the activity code with which to replace activities belonging to the original category if applicable (required if action == Replace, must be a default activity code ID)
   */
  activityCodeIdReplacement?: string;
}

export interface ShiftTradeAddTradeJobResponse {
  /**
   * Results for AddTrade job type
   */
  addTradeResult?: ShiftTradeResponseItem;
  /**
   * The URL where completed results might be available for download in case the result body for that job type is too large
   */
  downloadUrl?: string;
  /**
   * Any error information, only set if the status == 'Error'
   */
  error?: ErrorBody;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the job
   * Allowed values: Processing, Complete, Canceled, Error
   */
  status: "Processing" | "Complete" | "Canceled" | "Error";
  /**
   * The type of the job
   * Allowed values: AddTrade, BulkUpdateTradeStates, EvaluateTrades, MatchTrade, QueryAgentTrades, QueryTrades, QueryWeekSummaries, SearchUnmatchedTrades, UpdateTrade, UpdateTradeState
   */
  type: "AddTrade" | "BulkUpdateTradeStates" | "EvaluateTrades" | "MatchTrade" | "QueryAgentTrades" | "QueryTrades" | "QueryWeekSummaries" | "SearchUnmatchedTrades" | "UpdateTrade" | "UpdateTradeState";
}

export interface ShiftTradeBulkUpdateTradeStateBuJobResponse {
  /**
   * Results for BulkUpdateTradeStates job type
   */
  bulkUpdateTradeStatesResult?: BulkUpdateShiftTradeStateResult;
  /**
   * The URL where completed results might be available for download in case the result body for that job type is too large
   */
  downloadUrl?: string;
  /**
   * Any error information, only set if the status == 'Error'
   */
  error?: ErrorBody;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the job
   * Allowed values: Processing, Complete, Canceled, Error
   */
  status: "Processing" | "Complete" | "Canceled" | "Error";
  /**
   * The type of the job
   * Allowed values: AddTrade, BulkUpdateTradeStates, EvaluateTrades, MatchTrade, QueryAgentTrades, QueryTrades, QueryWeekSummaries, SearchUnmatchedTrades, UpdateTrade, UpdateTradeState
   */
  type: "AddTrade" | "BulkUpdateTradeStates" | "EvaluateTrades" | "MatchTrade" | "QueryAgentTrades" | "QueryTrades" | "QueryWeekSummaries" | "SearchUnmatchedTrades" | "UpdateTrade" | "UpdateTradeState";
}

export interface ShiftTradeEvaluateTradesBuJobResponse {
  /**
   * The URL where completed results might be available for download in case the result body for that job type is too large
   */
  downloadUrl?: string;
  /**
   * Any error information, only set if the status == 'Error'
   */
  error?: ErrorBody;
  /**
   * Results for EvaluateTrades job type
   */
  evaluateTradesResult?: EvaluateShiftTradeListJobResponseItem;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the job
   * Allowed values: Processing, Complete, Canceled, Error
   */
  status: "Processing" | "Complete" | "Canceled" | "Error";
  /**
   * The type of the job
   * Allowed values: AddTrade, BulkUpdateTradeStates, EvaluateTrades, MatchTrade, QueryAgentTrades, QueryTrades, QueryWeekSummaries, SearchUnmatchedTrades, UpdateTrade, UpdateTradeState
   */
  type: "AddTrade" | "BulkUpdateTradeStates" | "EvaluateTrades" | "MatchTrade" | "QueryAgentTrades" | "QueryTrades" | "QueryWeekSummaries" | "SearchUnmatchedTrades" | "UpdateTrade" | "UpdateTradeState";
}

export interface ShiftTradeExternalActivityRule {
  /**
   * The action this rule invokes
   * Allowed values: DoNotAllowTrade, KeepWithAgent
   */
  action: "DoNotAllowTrade" | "KeepWithAgent";
  /**
   * The ID of the activity code with which to replace to replace external activities (required if action == KeepWithAgent, must be a default activity code ID)
   */
  activityCodeIdReplacement?: string;
  /**
   * The external activity type to which to apply this rule
   * Allowed values: ActivityPlan, Coaching, Learning, Opportunity
   */
  externalActivityType: "ActivityPlan" | "Coaching" | "Learning" | "Opportunity";
}

export interface ShiftTradeInitiatingSideResponseItem {
  /**
   * The management unit of the user who initiated this trade
   */
  managementUnit: ManagementUnitReference;
  /**
   * Optional note from the initiating user for shift trade review
   */
  reviewNote?: string;
  /**
   * Associated schedule information for the initiating user
   */
  schedule: ScheduleReferenceWithBusinessUnit;
  /**
   * The shift offered for trade by the initiating user
   */
  shift: ShiftTradeShiftResponseItem;
  /**
   * The user who initiated this trade
   */
  user: UserReference;
}

export interface ShiftTradeListJobResponse {
  entities?: ShiftTradeResponseItem[];
}

export interface ShiftTradeListResponse {
  entities?: ShiftTradeResponse[];
}

export interface ShiftTradeMatchResponseItem {
  /**
   * A preview of what the shift trade would look like if matched
   */
  preview: ShiftTradePreviewResponse;
  /**
   * The IDs of the receiving shift trades which match the initiating shift trade
   */
  shiftIds: string[];
}

export interface ShiftTradeMatchReviewResponse {
  /**
   * Constraint violations associated with this shift trade which require shift trade administrator review
   */
  adminReviewViolations?: ShiftTradeMatchViolation[];
  /**
   * Details for the initiatingUser side of the shift trade
   */
  initiatingUser?: ShiftTradeMatchReviewUserResponse;
  /**
   * Details for the receivingUser side of the shift trade
   */
  receivingUser?: ShiftTradeMatchReviewUserResponse;
  /**
   * Unevaluated rules for this shift trade which require shift trade administrator review
   */
  unevaluatedRules?: string[];
  /**
   * Constraint violations introduced after being matched that would normally disallow a trade, but which can still be overridden by the shift trade administrator
   */
  violations?: ShiftTradeMatchViolation[];
}

export interface ShiftTradeMatchReviewUserResponse {
  /**
   * Preview of what the shift will look like for the opposite side of this trade after the match is approved
   */
  postTradeNewShift?: ShiftTradePreviewResponse;
  /**
   * The paid minutes on the week schedule for this user if the shift trade is approved
   */
  postTradeSchedulePaidMinutes?: number;
  /**
   * The paid minutes on the week schedule for this user prior to the shift trade
   */
  preTradeSchedulePaidMinutes?: number;
  /**
   * The maximum weekly paid minutes for this user per the work plan tied to the agent schedule
   */
  weeklyMaximumPaidMinutes?: number;
  /**
   * The minimum weekly paid minutes for this user per the work plan tied to the agent schedule
   */
  weeklyMinimumPaidMinutes?: number;
}

export interface ShiftTradeMatchTradeJobResponse {
  /**
   * The URL where completed results might be available for download in case the result body for that job type is too large
   */
  downloadUrl?: string;
  /**
   * Any error information, only set if the status == 'Error'
   */
  error?: ErrorBody;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * Results for MatchTrade job type
   */
  matchTradeResult?: EvaluatedShiftTradeResponseItem;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the job
   * Allowed values: Processing, Complete, Canceled, Error
   */
  status: "Processing" | "Complete" | "Canceled" | "Error";
  /**
   * The type of the job
   * Allowed values: AddTrade, BulkUpdateTradeStates, EvaluateTrades, MatchTrade, QueryAgentTrades, QueryTrades, QueryWeekSummaries, SearchUnmatchedTrades, UpdateTrade, UpdateTradeState
   */
  type: "AddTrade" | "BulkUpdateTradeStates" | "EvaluateTrades" | "MatchTrade" | "QueryAgentTrades" | "QueryTrades" | "QueryWeekSummaries" | "SearchUnmatchedTrades" | "UpdateTrade" | "UpdateTradeState";
}

export interface ShiftTradeMatchViolation {
  /**
   * Clarifying user params for constructing helpful error messages
   */
  params?: Record<string, string>;
  /**
   * The type of constraint violation
   * Allowed values: AgentCapabilityMismatch, CannotTradeWithYourself, DirectTradeForOtherUser, InitiatingAgentMinimumTimeBetweenShifts, InitiatingAgentScheduleDoesNotExist, InitiatingExternalActivityCannotInterruptReceivingShift, InitiatingExternalActivityOutsideReceivingShift, InitiatingPlanningPeriodMaxPaidTime, InitiatingPlanningPeriodMinPaidTime, InitiatingShiftDisallowedActivityCategory, InitiatingShiftDoesNotExist, InitiatingShiftHasExternalActivities, InitiatingShiftOverlapsExisting, InitiatingShiftStartTooClose, InitiatingShiftTimesChanged, InitiatingWeeklyMaxPaidTime, InitiatingWeeklyMinPaidTime, InvalidState, OneSidedTradeCreation, ReceivingAgentMinimumTimeBetweenShifts, ReceivingAgentScheduleDoesNotExist, ReceivingExternalActivityCannotInterruptInitiatingShift, ReceivingExternalActivityOutsideInitiatingShift, ReceivingPlanningPeriodMaxPaidTime, ReceivingPlanningPeriodMinPaidTime, ReceivingShiftDisallowedActivityCategory, ReceivingShiftDoesNotExist, ReceivingShiftForOneSidedTrade, ReceivingShiftHasExternalActivities, ReceivingShiftMissingForTwoSidedTrade, ReceivingShiftOutsideAcceptableIntervals, ReceivingShiftOverlapsExisting, ReceivingShiftStartTooClose, ReceivingShiftTimesChanged, ReceivingWeeklyMaxPaidTime, ReceivingWeeklyMinPaidTime, ShiftTradingNotEnabled, UnequalPaidTime, WeekScheduleDifferent, WeekScheduleDoesNotExist, WeekScheduleUnpublished
   */
  type?: string;
}

export interface ShiftTradeMatchesSummaryResponse {
  entities?: WeekShiftTradeMatchesSummaryResponse[];
}

export interface ShiftTradeNotification {
  /**
   * The start date and time of the initiating shift. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  initiatingShiftDate?: string;
  /**
   * The user who initiated the shift trade
   */
  initiatingUser?: UserReference;
  /**
   * The new state of the shift trade, null if there was no change
   * Allowed values: Unmatched, Matched, Approved, Denied, Expired, Canceled
   */
  newState?: "Unmatched" | "Matched" | "Approved" | "Denied" | "Expired" | "Canceled";
  /**
   * Whether this is a one sided shift trade
   */
  oneSided?: boolean;
  /**
   * The start date and time of the receiving shift (null if not matched or if one-sided. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  receivingShiftDate?: string;
  /**
   * The user on the receiving side of this shift trade (null if not matched)
   */
  receivingUser?: UserReference;
  /**
   * The ID of the shift trade
   */
  tradeId?: string;
  /**
   * The start week date of the initiating shift of the shift trade in yyyy-MM-dd format
   */
  weekDate?: string;
}

export interface ShiftTradePreviewResponse {
  /**
   * List of activities that will make up the new shift if this shift trade is approved
   */
  activities?: ShiftTradeActivityPreviewResponse[];
}

export interface ShiftTradeQueryAgentTradesJobResponse {
  /**
   * The URL where completed results might be available for download in case the result body for that job type is too large
   */
  downloadUrl?: string;
  /**
   * Any error information, only set if the status == 'Error'
   */
  error?: ErrorBody;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * Results for QueryAgentTrades job type
   */
  queryAgentTradesResult?: ShiftTradeListJobResponse;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the job
   * Allowed values: Processing, Complete, Canceled, Error
   */
  status: "Processing" | "Complete" | "Canceled" | "Error";
  /**
   * The type of the job
   * Allowed values: AddTrade, BulkUpdateTradeStates, EvaluateTrades, MatchTrade, QueryAgentTrades, QueryTrades, QueryWeekSummaries, SearchUnmatchedTrades, UpdateTrade, UpdateTradeState
   */
  type: "AddTrade" | "BulkUpdateTradeStates" | "EvaluateTrades" | "MatchTrade" | "QueryAgentTrades" | "QueryTrades" | "QueryWeekSummaries" | "SearchUnmatchedTrades" | "UpdateTrade" | "UpdateTradeState";
}

export interface ShiftTradeQueryTradesBuJobResponse {
  /**
   * The URL where completed results might be available for download in case the result body for that job type is too large
   */
  downloadUrl?: string;
  /**
   * Any error information, only set if the status == 'Error'
   */
  error?: ErrorBody;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * Results for QueryTrades job type
   */
  queryTradesResult?: ShiftTradeListJobResponse;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the job
   * Allowed values: Processing, Complete, Canceled, Error
   */
  status: "Processing" | "Complete" | "Canceled" | "Error";
  /**
   * The type of the job
   * Allowed values: AddTrade, BulkUpdateTradeStates, EvaluateTrades, MatchTrade, QueryAgentTrades, QueryTrades, QueryWeekSummaries, SearchUnmatchedTrades, UpdateTrade, UpdateTradeState
   */
  type: "AddTrade" | "BulkUpdateTradeStates" | "EvaluateTrades" | "MatchTrade" | "QueryAgentTrades" | "QueryTrades" | "QueryWeekSummaries" | "SearchUnmatchedTrades" | "UpdateTrade" | "UpdateTradeState";
}

export interface ShiftTradeQueryWeekSummariesBuJobResponse {
  /**
   * The URL where completed results might be available for download in case the result body for that job type is too large
   */
  downloadUrl?: string;
  /**
   * Any error information, only set if the status == 'Error'
   */
  error?: ErrorBody;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * Results for QueryWeekSummaries job type
   */
  queryWeekSummariesResult?: QueryWeekSummaryListJobResponseItem;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the job
   * Allowed values: Processing, Complete, Canceled, Error
   */
  status: "Processing" | "Complete" | "Canceled" | "Error";
  /**
   * The type of the job
   * Allowed values: AddTrade, BulkUpdateTradeStates, EvaluateTrades, MatchTrade, QueryAgentTrades, QueryTrades, QueryWeekSummaries, SearchUnmatchedTrades, UpdateTrade, UpdateTradeState
   */
  type: "AddTrade" | "BulkUpdateTradeStates" | "EvaluateTrades" | "MatchTrade" | "QueryAgentTrades" | "QueryTrades" | "QueryWeekSummaries" | "SearchUnmatchedTrades" | "UpdateTrade" | "UpdateTradeState";
}

export interface ShiftTradeReceivingSideResponseItem {
  /**
   * The shift being traded by the receiving user, or null if picking up a shift in a one-sided trade
   */
  shift?: ShiftTradeShiftResponseItem;
  /**
   * The receiving user that was matched in a shift trade
   */
  user: UserReference;
}

export interface ShiftTradeResponse {
  /**
   * Time frames when the initiating user is willing to accept trades. Empty means giving up the shift. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  acceptableIntervals?: string[];
  /**
   * When this shift trade offer will expire if not matched or approved. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  expiration?: string;
  /**
   * The ID of this shift trade
   */
  id?: string;
  /**
   * The end date/time of the shift being offered for trade. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  initiatingShiftEnd?: string;
  /**
   * The ID of the shift offered for trade by the initiating user
   */
  initiatingShiftId?: string;
  /**
   * The start date/time of the shift being offered for trade. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  initiatingShiftStart?: string;
  /**
   * The user who initiated this trade
   */
  initiatingUser?: UserReference;
  /**
   * Version data for this trade
   */
  metadata?: WfmVersionedEntityMetadata;
  /**
   * Whether this is a one-sided shift trade (e.g. the initiating user is not asking for a shift in return)
   */
  oneSided?: boolean;
  /**
   * The end date/time of the receiving shift. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  receivingShiftEnd?: string;
  /**
   * The ID of the shift being exchanged for the initiating shift, null if the receiving user is picking up a shift
   */
  receivingShiftId?: string;
  /**
   * The start date/time of the receiving shift. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  receivingShiftStart?: string;
  /**
   * The user matching the trade, or if the state is not 'Matched', the user to whom the trade request was sent
   */
  receivingUser?: UserReference;
  /**
   * The start week date of the receiving shift in yyyy-MM-dd format for a cross-week shift trade or null otherwise. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  receivingWeekDate?: string;
  /**
   * The user who reviewed this shift trade. The id may be 'System' if it was an automated process
   */
  reviewedBy?: UserReference;
  /**
   * The timestamp when this shift trade was reviewed. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  reviewedDate?: string;
  /**
   * A reference to the associated schedule
   */
  schedule?: BuScheduleReferenceForMuRoute;
  /**
   * The state of this shift trade
   * Allowed values: Unmatched, Matched, Approved, Denied, Expired, Canceled
   */
  state?: "Unmatched" | "Matched" | "Approved" | "Denied" | "Expired" | "Canceled";
  /**
   * The start week date of the initiating shift in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  weekDate?: string;
}

export interface ShiftTradeResponseItem {
  /**
   * Time frames when the initiating user is willing to accept trades. Empty means giving up the shift
   */
  acceptableIntervals: RequiredDateRange[];
  /**
   * When this shift trade will expire. Date time is represented as an ISO-8601 string
   */
  expirationDate?: string;
  /**
   * The ID of this shift trade
   */
  id: string;
  /**
   * Details about the initiating user involved in this shift trade
   */
  initiating: ShiftTradeInitiatingSideResponseItem;
  /**
   * Version metadata for this shift trade
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * Whether this is a one-sided shift trade (e.g. the initiating user is not asking for a shift in return)
   */
  oneSided: boolean;
  /**
   * Details about the receiving user involved in this shift trade
   */
  receiving?: ShiftTradeReceivingSideResponseItem;
  /**
   * The admin who approved or denied this shift trade
   */
  reviewedBy?: UserReference;
  /**
   * The timestamp of when the trade request was reviewed by an admin in ISO-8601 format
   */
  reviewedDate?: string;
  /**
   * The state of this shift trade
   * Allowed values: Unmatched, Matched, Approved, Denied, Expired, Canceled
   */
  state: "Unmatched" | "Matched" | "Approved" | "Denied" | "Expired" | "Canceled";
  /**
   * The user to whom the shift trade request was sent in a direct trade, or the user with whom a shift trade was Matched
   */
  target?: ShiftTradeTargetResponseItem;
}

export interface ShiftTradeSearchUnmatchedTradesBuJobResponse {
  /**
   * The URL where completed results might be available for download in case the result body for that job type is too large
   */
  downloadUrl?: string;
  /**
   * Any error information, only set if the status == 'Error'
   */
  error?: ErrorBody;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * Results for SearchUnmatchedTrades job type
   */
  searchUnmatchedTradesResult?: SearchUnmatchedShiftTradeListJobResponseItem;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the job
   * Allowed values: Processing, Complete, Canceled, Error
   */
  status: "Processing" | "Complete" | "Canceled" | "Error";
  /**
   * The type of the job
   * Allowed values: AddTrade, BulkUpdateTradeStates, EvaluateTrades, MatchTrade, QueryAgentTrades, QueryTrades, QueryWeekSummaries, SearchUnmatchedTrades, UpdateTrade, UpdateTradeState
   */
  type: "AddTrade" | "BulkUpdateTradeStates" | "EvaluateTrades" | "MatchTrade" | "QueryAgentTrades" | "QueryTrades" | "QueryWeekSummaries" | "SearchUnmatchedTrades" | "UpdateTrade" | "UpdateTradeState";
}

export interface ShiftTradeSettings {
  /**
   * Rules that specify what to do with activity categories that are part of a shift defined in a trade
   */
  activityCategoryRules?: ShiftTradeActivityRule[];
  /**
   * Whether direct shift trades between agents are allowed
   */
  allowDirectTrades?: boolean;
  /**
   * Whether automatic shift trade review is enabled according to the rules defined in for this management unit
   */
  autoReview?: boolean;
  /**
   * Whether shift trading is enabled for this management unit
   */
  enabled?: boolean;
  /**
   * Whether external activity rules ignore activity category rules
   */
  externalActivityRuleIgnoresActivityCategoryRule?: boolean;
  /**
   * Rules that specify what to do with external activities that are part of a shift
   */
  externalActivityRules?: ShiftTradeExternalActivityRule[];
  /**
   * The maximum number of weeks a shift trade can span
   */
  maxTradeSpanWeeks?: number;
  /**
   * The maximum number of shift trades an agent can submit per week
   */
  maxTradesPerAgentPerWeek?: number;
  /**
   * The minimum number of hours in the future shift trades are allowed
   */
  minHoursInFuture?: number;
  /**
   * The minimum number of minutes between shifts
   */
  minMinutesBetweenShifts?: number;
  /**
   * How to handle shift trades which result in violations of minimum number of minutes between shifts constraint
   * Allowed values: Allow, Disallow, AdminReview
   */
  minMinutesBetweenShiftsViolations?: "Allow" | "Disallow" | "AdminReview";
  /**
   * How to handle one-sided shift trades
   * Allowed values: Allow, Disallow, AdminReview
   */
  oneSided?: "Allow" | "Disallow" | "AdminReview";
  /**
   * How to handle shift trades which result in violations of planning period maximum paid time constraint
   * Allowed values: Allow, Disallow, AdminReview
   */
  planningPeriodMaxPaidViolations?: "Allow" | "Disallow" | "AdminReview";
  /**
   * How to handle shift trades which result in violations of planning period minimum paid time constraint
   * Allowed values: Allow, Disallow, AdminReview
   */
  planningPeriodMinPaidViolations?: "Allow" | "Disallow" | "AdminReview";
  /**
   * Whether to constrain shift trades to agents with matching languages
   */
  requiresMatchingLanguages?: boolean;
  /**
   * Whether to constrain shift trades to agents with matching planning groups
   */
  requiresMatchingPlanningGroups?: boolean;
  /**
   * Whether to constrain shift trades to agents with matching queues
   */
  requiresMatchingQueues?: boolean;
  /**
   * Whether to constrain shift trades to agents with matching skills
   */
  requiresMatchingSkills?: boolean;
  /**
   * How to handle shift trades which involve unequal paid times
   * Allowed values: Allow, Disallow, AdminReview
   */
  unequalPaid?: "Allow" | "Disallow" | "AdminReview";
  /**
   * How to handle shift trades which result in violations of weekly maximum paid time constraint
   * Allowed values: Allow, Disallow, AdminReview
   */
  weeklyMaxPaidViolations?: "Allow" | "Disallow" | "AdminReview";
  /**
   * How to handle shift trades which result in violations of weekly minimum paid time constraint
   * Allowed values: Allow, Disallow, AdminReview
   */
  weeklyMinPaidViolations?: "Allow" | "Disallow" | "AdminReview";
}

export interface ShiftTradeShiftResponseItem {
  /**
   * The end date/time for the shift in ISO-8601 format
   */
  endDate: string;
  /**
   * The ID of the shift
   */
  id: string;
  /**
   * The start date/time for the shift in ISO-8601 format
   */
  startDate: string;
  /**
   * The start week date of the user shift in the business unit time zone (yyyy-MM-dd format). Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  weekDate: string;
}

export interface ShiftTradeTargetRequestItem {
  /**
   * The user to whom the shift trade request was sent in a direct trade
   */
  userId?: string;
}

export interface ShiftTradeTargetResponseItem {
  /**
   * The user to whom the shift trade request was sent in a direct trade
   */
  user?: UserReference;
}

export interface ShiftTradeUpdateTradeJobResponse {
  /**
   * The URL where completed results might be available for download in case the result body for that job type is too large
   */
  downloadUrl?: string;
  /**
   * Any error information, only set if the status == 'Error'
   */
  error?: ErrorBody;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the job
   * Allowed values: Processing, Complete, Canceled, Error
   */
  status: "Processing" | "Complete" | "Canceled" | "Error";
  /**
   * The type of the job
   * Allowed values: AddTrade, BulkUpdateTradeStates, EvaluateTrades, MatchTrade, QueryAgentTrades, QueryTrades, QueryWeekSummaries, SearchUnmatchedTrades, UpdateTrade, UpdateTradeState
   */
  type: "AddTrade" | "BulkUpdateTradeStates" | "EvaluateTrades" | "MatchTrade" | "QueryAgentTrades" | "QueryTrades" | "QueryWeekSummaries" | "SearchUnmatchedTrades" | "UpdateTrade" | "UpdateTradeState";
  /**
   * Results for UpdateTrade job type
   */
  updateTradeResult?: ShiftTradeResponseItem;
}

export interface ShiftTradeUpdateTradeStateJobResponse {
  /**
   * The URL where completed results might be available for download in case the result body for that job type is too large
   */
  downloadUrl?: string;
  /**
   * Any error information, only set if the status == 'Error'
   */
  error?: ErrorBody;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the job
   * Allowed values: Processing, Complete, Canceled, Error
   */
  status: "Processing" | "Complete" | "Canceled" | "Error";
  /**
   * The type of the job
   * Allowed values: AddTrade, BulkUpdateTradeStates, EvaluateTrades, MatchTrade, QueryAgentTrades, QueryTrades, QueryWeekSummaries, SearchUnmatchedTrades, UpdateTrade, UpdateTradeState
   */
  type: "AddTrade" | "BulkUpdateTradeStates" | "EvaluateTrades" | "MatchTrade" | "QueryAgentTrades" | "QueryTrades" | "QueryWeekSummaries" | "SearchUnmatchedTrades" | "UpdateTrade" | "UpdateTradeState";
  /**
   * Results for UpdateTradeState job type
   */
  updateTradeStateResult?: BulkUpdateShiftTradeStateResultItem;
}

export interface ShiftTradeWeekSummaryResponseItem {
  /**
   * The number of cross-week trades in the 'Matched' state with the receiving shift for the given week
   */
  crossWeekReceivingMatchedCount: number;
  /**
   * The number of trades in the 'Matched' state with the initiating shift in the given week
   */
  initiatingMatchedCount: number;
  /**
   * The schedule week date in the business unit time zone (yyyy-MM-dd format). Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  weekDate: string;
}

export interface ShortTermForecastReference {
  /**
   * The description of the short term forecast
   */
  description?: string;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The weekDate of the short term forecast in yyyy-MM-dd format
   */
  weekDate: string;
}

export interface ShortTermForecastingSettings {
  /**
   * The number of weeks to consider by default when generating a volume forecast
   */
  defaultHistoryWeeks?: number;
}

export interface ShrinkageOverride {
  /**
   * Index of shrinkage override interval. Starting index is 0 and indexes are based on 15 minute intervals for a 7 day week
   */
  intervalIndex: number;
  /**
   * Shrinkage override percent. Setting a null value will reset the interval to the default
   */
  shrinkagePercent?: number;
}

export interface ShrinkageOverrides {
  /**
   * Set true to clear the shrinkage interval overrides
   */
  clear?: boolean;
  /**
   * List of interval shrinkage overrides
   */
  values?: ShrinkageOverride[];
}

export interface SourcePlanningGroupRequest {
  /**
   * The ID of the planning group
   */
  id: string;
  /**
   * Version metadata for the planning group
   */
  metadata: WfmVersionedEntityMetadata;
}

export interface StaffingGroupAllocation {
  /**
   * The weekly projected attrition full time equivalent count
   */
  attritionFullTimeEquivalentCount?: number[];
  /**
   * The weekly projected attrition percentage of the staffing group, in the scale of 0 - 100
   */
  attritionPercentages: number[];
  /**
   * The weekly calculated starting full time equivalent count
   */
  baseStartingFullTimeEquivalentCount?: number[];
  /**
   * The end of month planned full time equivalent count of this staffing group
   */
  endOfMonthPlannedFullTimeEquivalentCount?: number[];
  /**
   * The weekly projected extra or under full time equivalent to the staffing group
   */
  extraTimeUnderTimeFullTimeEquivalentCount?: number[];
  /**
   * The weekly net full time equivalent count of this staffing group
   */
  netFullTimeEquivalentCount?: number[];
  /**
   * The weekly projected full time equivalent agents of new hire agents added to the staffing group
   */
  newHiresFullTimeEquivalentCount?: number[];
  /**
   * The IDs of the planning groups associated with this staffing group
   */
  planningGroupIds?: string[];
  /**
   * The weekly projected shrinkage full time equivalent count of this staffing group
   */
  shrinkageFullTimeEquivalentCount?: number[];
  /**
   * The weekly projected shrinkage percentage of staffing group, in the scale of 0 - 100
   */
  shrinkagePercentages: number[];
  /**
   * The staffing group to which the result allocation belongs
   */
  staffingGroupId: string;
  /**
   * The weekly calculated staffing group full time equivalent count
   */
  staffingGroupPlannedFullTimeEquivalentCount?: number[];
  /**
   * The weekly count of full time equivalent agents that can be used for the first week of the capacity plan
   */
  startingWeeklyFullTimeEquivalentCount: number;
  /**
   * The weekly projected full time equivalent transfers of agents into or out of this staffing group
   */
  transfersFullTimeEquivalentCount?: number[];
}

export interface StaffingGroupAllocationsResponseTemplate {
  /**
   * The total summary of staffing allocation metrics for this capacity plan, for the selected granularity
   */
  capacityPlanMetricsSummary?: CapacityPlanMetricsSummary;
  /**
   * The list of months covered by this capacity plan, formatted as yyyy-MM
   */
  months?: string[];
  /**
   * The planning group allocations
   */
  planningGroupAllocations?: CapacityPlanningPlanningGroupAllocation[];
  /**
   * List of staffing group allocations
   */
  staffingGroupAllocations: StaffingGroupAllocation[];
}

export interface StaffingGroupFullTimeEquivalentContribution {
  /**
   * The weekly planned full time contribution from the planning group to this staffing group
   */
  plannedFullTimeEquivalentContribution: number[];
  /**
   * The staffing group ID receiving full time equivalent agents from the planning group
   */
  staffingGroupId: string;
}

export interface StaffingGroupListing {
  /**
   * URL from which to fetch results for requests with a large result set. If populated, the downloaded data will conform to the same schema as would normally be returned, excepting downloaded data will never itself contain a downloadUrl
   */
  downloadUrl?: string;
  entities?: StaffingGroupResponse[];
}

export interface StaffingGroupMetricChangeResponse {
  /**
   * The user who created the metric change
   */
  createdBy: UserReference;
  /**
   * The date the entity was created, in ISO-8601 format
   */
  createdDate: string;
  /**
   * The metric which is going to be modified for the selected staffing groups
   * Allowed values: StartingWeeklyFullTimeEquivalentCount, NewHiresFullTimeEquivalentCount, AttritionPercentage, ShrinkagePercentage, TransfersFullTimeEquivalentCount, ExtraTimeUnderTimeFullTimeEquivalentCount
   */
  metric: "StartingWeeklyFullTimeEquivalentCount" | "NewHiresFullTimeEquivalentCount" | "AttritionPercentage" | "ShrinkagePercentage" | "TransfersFullTimeEquivalentCount" | "ExtraTimeUnderTimeFullTimeEquivalentCount";
  /**
   * Notes about the staffing groups metric changes
   */
  notes?: string;
  /**
   * The number of weeks to which the metric change applies
   */
  numberOfWeeks: number;
  /**
   * The staffing groups affected by the metric change
   */
  staffingGroups: StaffingGroupReference[];
  /**
   * Full time equivalent transfer from one staffing group to another
   */
  transfersFullTimeEquivalent?: TransfersFullTimeEquivalent;
  /**
   * The value of the metric
   */
  value: number;
  /**
   * The start number of the week (starting from 1) to which the metric change applies, related to numberOfWeeks
   */
  weekStartNumber: number;
}

export interface StaffingGroupReference {
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface StaffingGroupResponse {
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The ID of the management unit to which the staffing group users belong. If undefined the staffing group can include users from the entire business unit
   */
  managementUnit?: ManagementUnitReference;
  /**
   * Version metadata for the staffing group
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * The name of the staffing group
   */
  name: string;
  /**
   * The list of planning groups that are associated with the staffing group
   */
  planningGroups?: PlanningGroupReference[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The list of users that belong to the staffing group
   */
  users?: UserReference[];
}

export interface StaffingRequirementResultResponseTemplate {
  /**
   * List of staffing requirement results
   */
  requirementResults: PlanningGroupRequirementOutput[];
}

export interface StaffingRequirementsPlanningGroupData {
  /**
   * Effective Staff per interval for this week forecast
   */
  effectiveStaffPerInterval?: number[];
  /**
   * Minimum Staff per interval for this week forecast
   */
  minimumStaffPerInterval?: number[];
  /**
   * The ID of the planning group to which this data applies
   */
  planningGroupId: string;
  /**
   * Staffing requirements per interval for this week forecast
   */
  staffingRequirementsPerInterval: number[];
}

export interface TargetUnavailableTime {
  /**
   * The globally unique identifier for the object.
   */
  id: string;
}

export interface TeamReference {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface TimeOffBalanceJobReference {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the job
   * Allowed values: Processing, Complete, Error
   */
  status?: "Processing" | "Complete" | "Error";
}

export interface TimeOffBalanceJobResponse {
  entities?: TimeOffBalanceResponse[];
  /**
   * The status of the time off balance job
   * Allowed values: Processing, Complete, Error
   */
  status?: "Processing" | "Complete" | "Error";
}

export interface TimeOffBalanceRequest {
  /**
   * The set of activity code IDs for which to query available time off balances
   */
  activityCodeIds: string[];
  /**
   * The list of date ranges for which to query time off balance
   */
  dateRanges?: LocalDateRange[];
}

export interface TimeOffBalanceResponse {
  /**
   * The ID for activity code associated with time off balance
   */
  activityCodeId: string;
  /**
   * The list of available time off balance values in minutes for each day
   */
  balanceMinutesPerDay?: number[];
  /**
   * The ID of the time off type configured in HRIS integration
   */
  hrisTimeOffTypeId: string;
  /**
   * The secondary ID of the time off type configured in HRIS integration
   */
  hrisTimeOffTypeSecondaryId?: string;
  /**
   * The Start date of the requested date range. The end date is determined by the size of interval list. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  startDate?: string;
}

export interface TimeOffBalancesResponse {
  /**
   * The list of time off balances. May come via notification
   */
  entities?: TimeOffBalanceResponse[];
  /**
   * The asynchronous job handling the query
   */
  job?: TimeOffBalanceJobReference;
}

export interface TimeOffIntegrationStatusResponse {
  /**
   * The value of integration status for the time off request
   * Allowed values: Processing, Error, AutomaticallyComplete, ManuallyComplete
   */
  integrationStatus: "Processing" | "Error" | "AutomaticallyComplete" | "ManuallyComplete";
  /**
   * The time off request associated with this integration status
   */
  timeOffRequest: TimeOffRequestReference;
}

export interface TimeOffIntegrationStatusResponseListing {
  entities?: TimeOffIntegrationStatusResponse[];
}

export interface TimeOffLimit {
  /**
   * Deprecated. The default time off limit value in minutes per granularity interval
   */
  defaultLimitMinutes?: number;
  /**
   * Deprecated. Granularity choice for the time off limit
   * Allowed values: Daily, FifteenMinutes
   */
  granularity?: "Daily" | "FifteenMinutes";
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * Deprecated. Version metadata for the time off limit
   */
  metadata?: WfmVersionedEntityMetadata;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface TimeOffLimitListing {
  entities?: TimeOffLimit[];
}

export interface TimeOffLimitRange {
  /**
   * Deprecated. Granularity choice for the time-off limit
   * Allowed values: Daily, FifteenMinutes
   */
  granularity: "Daily" | "FifteenMinutes";
  /**
   * Deprecated. The list of time off limit values in minutes per granularity interval. If 'null' is specified, then interval specific value is cleared. Such interval will have 'defaultLimitMinutes' value
   */
  limitMinutesPerInterval: number[];
  /**
   * Deprecated. Start date of the range. The end date is determined by 'granularity' and the size of 'limitMinutesPerInterval'. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  startDate: string;
}

export interface TimeOffLimitReference {
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface TimeOffLimitValueRange {
  /**
   * A list of allocated time off minutes per granularity interval
   */
  allocatedMinutesPerInterval?: number[];
  /**
   * Granularity choice for time off limit
   * Allowed values: Daily, FifteenMinutes
   */
  granularity: "Daily" | "FifteenMinutes";
  /**
   * A list of time off limit values in minutes per granularity interval
   */
  limitMinutesPerInterval?: number[];
  /**
   * Version metadata for the time off limit
   */
  metadata?: WfmVersionedEntityMetadata;
  /**
   * Start date of the requested date range, in ISO-8601 format. The end date is determined by the size of interval lists
   */
  startDate: string;
  /**
   * The ID of the time off limit
   */
  timeOffLimit?: TimeOffLimitReference;
  /**
   * A list of waitlisted time off minutes per granularity interval
   */
  waitlistedMinutesPerInterval?: number[];
  /**
   * The current number of waitlisted time off requests for every interval per granularity
   */
  waitlistedRequestsPerInterval?: number[];
}

export interface TimeOffLimitValues {
  /**
   * Allocated time-off minutes per granularity interval
   */
  allocatedMinutes: number[];
  /**
   * Time-off limit values in minutes per granularity interval
   */
  limitMinutes: number[];
  /**
   * Waitlisted time-off minutes per granularity interval
   */
  waitlistedMinutes: number[];
  /**
   * The current number of waitlisted time-off requests per granularity interval
   */
  waitlistedRequests: number[];
}

export interface TimeOffPlan {
  /**
   * Deprecated. Whether this time off plan is currently being used by agents.
   */
  active?: boolean;
  /**
   * Deprecated. The set of activity code IDs associated with this time off plan.
   */
  activityCodeIds?: string[];
  /**
   * Deprecated. Auto approval rule for this time off plan
   * Allowed values: Never, Always, CheckLimits, CheckActivityCodes, CheckLimitsAndActivityCodes
   */
  autoApprovalRule?: "Never" | "Always" | "CheckLimits" | "CheckActivityCodes" | "CheckLimitsAndActivityCodes";
  /**
   * Deprecated. The number of days before the time off request start date for when the request will be expired from the waitlist.
   */
  daysBeforeStartToExpireFromWaitlist?: number;
  /**
   * Deprecated. Time off type, if this time off plan is associated with the integration.
   */
  hrisTimeOffType?: HrisTimeOffType;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * Deprecated. Version metadata for the time off plan.
   */
  metadata?: WfmVersionedEntityMetadata;
  /**
   * Deprecated. The name of this time off plan.
   */
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Deprecated. The set of time off limit IDs associated with this time off plan.
   */
  timeOffLimits?: TimeOffLimitReference[];
}

export interface TimeOffPlanBusinessUnitAssociation {
  /**
   * Management units to which this time-off plan applies. This must not be set if staffingGroups is populated
   */
  managementUnits?: ManagementUnitReference[];
  /**
   * Staffing groups to which this time-off plan applies. This must not be set if managementUnits is populated
   */
  staffingGroups?: StaffingGroupReference[];
}

export interface TimeOffPlanListing {
  entities?: TimeOffPlan[];
}

export interface TimeOffPlanManagementUnitAssociation {
  /**
   * Management unit to which this time-off plan belongs
   */
  managementUnit: ManagementUnitReference;
  /**
   * Staffing groups to which this time-off plan applies. If not defined, the plan applies to the management unit
   */
  staffingGroups?: StaffingGroupReference[];
}

export interface TimeOffRequestBulkEvaluateResult {
  entities?: TimeOffRequestBulkEvaluateTemplateItem[];
  /**
   * The management unit to which the time-off requests belong
   */
  managementUnit: ManagementUnitReference;
}

export interface TimeOffRequestBulkEvaluateTemplateItem {
  /**
   * The ID of the time-off request
   */
  id: string;
  /**
   * The version metadata of the time-off request
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * The processing status of the time-off request
   * Allowed values: Complete, Failed, NotStarted, Processing
   */
  processingStatus: "Complete" | "Failed" | "NotStarted" | "Processing";
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the time-off request
   * Allowed values: PENDING, APPROVED, DENIED, CANCELED
   */
  status: "PENDING" | "APPROVED" | "DENIED" | "CANCELED";
  /**
   * The substatus of the time-off request
   * Allowed values: AdvanceTimeElapsed, AutoApproved, BlockedDate, InsufficientBalance, InvalidDailyDuration, ManualApproval, OutsideShift, OverlapsRestrictedActivityCode, RemovedFromWaitlist, ReviewDate, Waitlisted
   */
  substatus?: "AdvanceTimeElapsed" | "AutoApproved" | "BlockedDate" | "InsufficientBalance" | "InvalidDailyDuration" | "ManualApproval" | "OutsideShift" | "OverlapsRestrictedActivityCode" | "RemovedFromWaitlist" | "ReviewDate" | "Waitlisted";
  /**
   * The user associated with this time-off request
   */
  user: UserReference;
}

export interface TimeOffRequestList {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  timeOffRequests?: TimeOffRequestResponse[];
}

export interface TimeOffRequestListItem {
  /**
   * The ID of the activity code associated with this time off request. Activity code must be of the TimeOff category
   */
  activityCodeId: string;
  /**
   * The daily duration of this time off request in minutes
   */
  dailyDurationMinutes: number;
  /**
   * Daily durations for each day of this time off request in minutes
   */
  durationMinutes: number[];
  /**
   * Earliest start offset in minutes for each full-day request date. Values may be null when time-off estimation is disabled or no estimate is available
   */
  fullDayEarliestStartOffsetMinutes: number[];
  /**
   * Latest end offset in minutes for each full-day request date. Values may be null when time-off estimation is disabled or no estimate is available
   */
  fullDayLatestEndOffsetMinutes: number[];
  /**
   * A set of dates in yyyy-MM-dd format.  Should be interpreted in the management unit's configured time zone.  Will be not empty if isFullDayRequest == true
   */
  fullDayManagementUnitDates: string[];
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * Whether this is a full day request (false means partial day)
   */
  isFullDayRequest: boolean;
  /**
   * Deprecated - Always returns true.
   */
  markedAsRead?: boolean;
  /**
   * The version metadata of the time off request
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * Notes about the time off request
   */
  notes: string;
  /**
   * Whether this is a paid time off request
   */
  paid?: boolean;
  /**
   * A set of start date-times in ISO-8601 format for partial day requests.  Will be not empty if isFullDayRequest == false
   */
  partialDayStartDateTimes: string[];
  /**
   * Payable minutes for each day of this time off request
   */
  payableMinutes: number[];
  /**
   * The user who reviewed this time off request. The id may be 'System' if it was an automated process
   */
  reviewedBy?: UserReference;
  /**
   * The timestamp when this request was reviewed. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  reviewedDate?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of this time off request
   * Allowed values: PENDING, APPROVED, DENIED, CANCELED
   */
  status: "PENDING" | "APPROVED" | "DENIED" | "CANCELED";
  /**
   * The user who submitted this time off request. The id may be 'System' if it was an automated process
   */
  submittedBy: UserReference;
  /**
   * The timestamp when this request was submitted. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  submittedDate: string;
  /**
   * The substatus of this time off request
   * Allowed values: AdvanceTimeElapsed, AutoApproved, BlockedDate, InsufficientBalance, InvalidDailyDuration, ManualApproval, OutsideShift, OverlapsRestrictedActivityCode, RemovedFromWaitlist, ReviewDate, Waitlisted
   */
  substatus?: "AdvanceTimeElapsed" | "AutoApproved" | "BlockedDate" | "InsufficientBalance" | "InvalidDailyDuration" | "ManualApproval" | "OutsideShift" | "OverlapsRestrictedActivityCode" | "RemovedFromWaitlist" | "ReviewDate" | "Waitlisted";
  /**
   * The sync version of this time off request for which the scheduled activity is associated
   */
  syncVersion: number;
  /**
   * The user that the time off request belongs to
   */
  user: UserReference;
}

export interface TimeOffRequestListing {
  /**
   * URL from which to fetch results for requests with a large result set. If populated, the downloaded data will conform to the same schema as would normally be returned, excepting downloaded data will never itself contain a downloadUrl
   */
  downloadUrl?: string;
  /**
   * List of time off requests
   */
  entities: TimeOffRequestListItem[];
}

export interface TimeOffRequestLookup {
  /**
   * The ID of the time off request
   */
  timeOffRequestId: string;
  /**
   * The ID of the user to whom the time off request belongs
   */
  userId: string;
}

export interface TimeOffRequestNotification {
  /**
   * A set of dates in yyyy-MM-dd format.  Should be interpreted in the management unit's configured time zone.  Will be not empty if isFullDayRequest == true
   */
  fullDayManagementUnitDates?: string[];
  /**
   * Whether this is a full day request (false means partial day)
   */
  isFullDayRequest?: boolean;
  /**
   * A set of start date-times in ISO-8601 format for partial day requests.  Will be not empty if isFullDayRequest == false
   */
  partialDayStartDateTimes?: string[];
  /**
   * The status of this time off request
   * Allowed values: PENDING, APPROVED, DENIED, CANCELED
   */
  status?: "PENDING" | "APPROVED" | "DENIED" | "CANCELED";
  /**
   * The ID of this time off request
   */
  timeOffRequestId?: string;
  /**
   * The user associated with this time off request
   */
  user?: UserReference;
}

export interface TimeOffRequestQueryBody {
  /**
   * The inclusive range of dates to filter time off requests
   */
  dateRange?: DateRange;
  /**
   * The set of ids to filter time off requests
   */
  ids?: string[];
  /**
   * The set of statuses to filter time off requests
   */
  statuses?: string[];
  /**
   * The set of substatuses to filter time off requests
   */
  substatuses?: string[];
  /**
   * The IDs of work teams to query. If null or not set, results will be queried for requested users if applicable or otherwise all users in the management unit
   */
  teamIds?: string[];
  /**
   * The set of user ids to filter time off requests. Omit to query all users in the management unit. Note: If teamIds is also specified, only time off requests for users in the requested teams will be returned
   */
  userIds?: string[];
}

export interface TimeOffRequestReference {
  /**
   * The id of the time off request
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface TimeOffRequestResponse {
  /**
   * The ID of the activity code associated with this time off request. Activity code must be of the TimeOff category
   */
  activityCodeId: string;
  /**
   * The daily duration of this time off request in minutes
   */
  dailyDurationMinutes: number;
  /**
   * Daily durations for each day of this time off request in minutes
   */
  durationMinutes: number[];
  /**
   * Earliest start offset in minutes for each full-day request date. Values may be null when time-off estimation is disabled or no estimate is available
   */
  fullDayEarliestStartOffsetMinutes: number[];
  /**
   * Latest end offset in minutes for each full-day request date. Values may be null when time-off estimation is disabled or no estimate is available
   */
  fullDayLatestEndOffsetMinutes: number[];
  /**
   * A set of dates in yyyy-MM-dd format.  Should be interpreted in the management unit's configured time zone. Will be not empty if isFullDayRequest == true
   */
  fullDayManagementUnitDates: string[];
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * Whether this is a full day request (false means partial day)
   */
  isFullDayRequest: boolean;
  /**
   * Deprecated - Always returns true.
   */
  markedAsRead?: boolean;
  /**
   * The version metadata of the time off request
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * The user who last modified this TimeOffRequestResponse
   */
  modifiedBy?: UserReference;
  /**
   * The timestamp when this request was last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  modifiedDate?: string;
  /**
   * Notes about the time off request
   */
  notes: string;
  /**
   * Whether this is a paid time off request
   */
  paid?: boolean;
  /**
   * A set of start date-times in ISO-8601 format for partial day requests. Will be not empty if isFullDayRequest == false
   */
  partialDayStartDateTimes: string[];
  /**
   * Payable minutes for each day of this time off request
   */
  payableMinutes: number[];
  /**
   * The user who reviewed this time off request. The id may be 'System' if it was an automated process
   */
  reviewedBy?: UserReference;
  /**
   * The timestamp when this request was reviewed. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  reviewedDate?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of this time off request
   * Allowed values: PENDING, APPROVED, DENIED, CANCELED
   */
  status: "PENDING" | "APPROVED" | "DENIED" | "CANCELED";
  /**
   * The user who submitted this time off request. The id may be 'System' if it was an automated process
   */
  submittedBy: UserReference;
  /**
   * The timestamp when this request was submitted. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  submittedDate: string;
  /**
   * The substatus of this time off request
   * Allowed values: AdvanceTimeElapsed, AutoApproved, BlockedDate, InsufficientBalance, InvalidDailyDuration, ManualApproval, OutsideShift, OverlapsRestrictedActivityCode, RemovedFromWaitlist, ReviewDate, Waitlisted
   */
  substatus?: "AdvanceTimeElapsed" | "AutoApproved" | "BlockedDate" | "InsufficientBalance" | "InvalidDailyDuration" | "ManualApproval" | "OutsideShift" | "OverlapsRestrictedActivityCode" | "RemovedFromWaitlist" | "ReviewDate" | "Waitlisted";
  /**
   * The sync version of this time off request for which the scheduled activity is associated
   */
  syncVersion: number;
  /**
   * The user associated with this time off request
   */
  user: UserReference;
}

export interface TimeOffSettingsRequest {
  /**
   * The earliest number of days from now for which an agent can submit a time off request.  Use negative numbers to indicate days in the past
   */
  submissionEarliestDaysFromNow?: number;
  /**
   * The latest date for the time off request submission interpreted in the business unit time zone in yyyy-MM-dd format
   */
  submissionLatestDate?: ValueWrapperLocalDate;
  /**
   * The latest number of days from now for which an agent can submit a time off request
   */
  submissionLatestDaysFromNow?: number;
  /**
   * Whether to enforce a submission range for agent time off requests
   */
  submissionRangeEnforced?: boolean;
  /**
   * The type of the submission range
   * Allowed values: Relative, FixedEnd
   */
  submissionRangeType?: "Relative" | "FixedEnd";
}

export interface TimeOffSettingsResponse {
  /**
   * The earliest number of days from now for which an agent can submit a time off request.  Use negative numbers to indicate days in the past
   */
  submissionEarliestDaysFromNow?: number;
  /**
   * The latest date for the time off request submission interpreted in the business unit time zone in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  submissionLatestDate?: string;
  /**
   * The latest number of days from now for which an agent can submit a time off request
   */
  submissionLatestDaysFromNow?: number;
  /**
   * Whether to enforce a submission range for agent time off requests
   */
  submissionRangeEnforced?: boolean;
  /**
   * The type of the submission range
   * Allowed values: Relative, FixedEnd
   */
  submissionRangeType?: "Relative" | "FixedEnd";
}

export interface TransfersFullTimeEquivalent {
  /**
   * The target staffing group that will receive the full time equivalent when agents are transferred from one staffing group to another
   */
  destinationStaffingGroupId?: string;
  /**
   * The duration of the transfer full time equivalent from one staffing group to another
   * Allowed values: Permanent, Temporary
   */
  transferType?: "Permanent" | "Temporary";
}

export interface UnavailableTime {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Comments explaining the unavailability time span
   */
  notes?: string;
  /**
   * Exact date, time and length of the unavailability time span
   */
  timeSpan: WfmTimeSpan;
}

export interface UnavailableTimeListing {
  entities?: UnavailableTime[];
}

export interface UnavailableTimesManagementUnitSettings {
  /**
   * Indicates whether agent availability is enabled for the management unit
   */
  enabled: boolean;
  /**
   * The management unit to which these settings apply
   */
  managementUnit: ManagementUnitReference;
}

export interface UnavailableTimesValidationResult {
  /**
   * Invalid work plans that were used when validating the agents unavailable times
   */
  invalidWorkPlans: WorkPlanReference[];
  /**
   * Indicates whether there are no violations in the given unavailable times
   */
  valid: boolean;
  /**
   * Message for set of agent unavailable times violating work plan constraints
   */
  workPlanConstraintsViolationMessage?: WorkPlanConstraintsViolationMessage;
}

export interface UnavailableTimesViolationMessageArgument {
  /**
   * Argument type
   * Allowed values: PlanningPeriodType, Minutes, Date, SecondDate, SecondCount, Count
   */
  type: "PlanningPeriodType" | "Minutes" | "Date" | "SecondDate" | "SecondCount" | "Count";
  /**
   * Value of argument
   */
  value: string;
}

export interface UpdateActivityCodeRequest {
  /**
   * Whether an agent can select this activity code when creating or editing a time off request
   */
  agentTimeOffSelectable?: boolean;
  /**
   * The activity code's category. Attempting to change the category of a default activity code will return an error
   * Allowed values: OnQueueWork, Break, Meal, Meeting, OffQueueWork, TimeOff, Training, Unavailable
   */
  category?: "OnQueueWork" | "Break" | "Meal" | "Meeting" | "OffQueueWork" | "TimeOff" | "Training" | "Unavailable";
  /**
   * Whether an agent is paid while performing this activity
   */
  countsAsPaidTime?: boolean;
  /**
   * Indicates whether or not the activity should be counted as work time
   */
  countsAsWorkTime?: boolean;
  /**
   * Whether or not this activity code counts toward shrinkage calculations
   */
  countsTowardShrinkage?: boolean;
  /**
   * Whether this activity code is considered interruptible
   */
  interruptible?: boolean;
  /**
   * The default length of the activity in minutes
   */
  lengthInMinutes?: number;
  /**
   * Version metadata for the associated business unit's list of activity codes
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * The name of the activity code
   */
  name?: string;
  /**
   * Whether this activity code is considered planned or unplanned shrinkage
   */
  plannedShrinkage?: boolean;
  /**
   * The planning group IDs associated with this activity code
   */
  planningGroupIds?: ListWrapperString;
  /**
   * The secondary presences of this activity code
   */
  secondaryPresences?: ListWrapperSecondaryPresence;
  /**
   * The style configuration for the activity code
   */
  style?: ValueWrapperActivityCodeStyle;
}

export interface UpdateActivityPlanRequest {
  /**
   * The activity code associated with the activity plan
   */
  activityCodeId?: string;
  /**
   * Attendee search rule for this activity plan
   */
  attendeesSearchRule?: ValueWrapperUserSearchRule;
  /**
   * Whether the activity should count as paid time
   */
  countsAsPaidTime?: boolean;
  /**
   * The description of the activity plan
   */
  description?: string;
  /**
   * Facilitator search rule for this activity plan
   */
  facilitatorsSearchRule?: ValueWrapperUserSearchRule;
  /**
   * Fixed availability configuration for the activity plan
   */
  fixedAvailability?: ListWrapperFixedAvailability;
  /**
   * Group settings for the activity plan
   */
  groupSettings?: ValueWrapperGroupSettings;
  /**
   * The length in minutes of the activity plan
   */
  lengthMinutes?: number;
  /**
   * The name of the activity plan
   */
  name?: string;
  /**
   * The optimization objective of this activity plan
   * Allowed values: FavorServiceGoals, FavorSchedulingAll
   */
  optimizationObjective?: "FavorServiceGoals" | "FavorSchedulingAll";
  /**
   * Settings controlling recurrence for the activity plan. If not set the activity plan will only occur once
   */
  recurrenceSettings?: RecurrenceSettingsBase;
  /**
   * Allowable service goal impact override settings for this activity plan
   */
  serviceGoalImpactOverrides?: ValueWrapperActivityPlanServiceGoalImpactOverrides;
  /**
   * The state of this activity plan
   * Allowed values: Active, Inactive
   */
  state?: "Active" | "Inactive";
  /**
   * Transition time in minutes between facilitated sessions
   */
  transitionTimeMinutes?: number;
  /**
   * The type of the activity plan
   * Allowed values: Individual, Group
   */
  type?: "Individual" | "Group";
}

export interface UpdateAdherenceAdjustmentAdminRequest {
  /**
   * The length of the adherence adjustment in minutes
   */
  lengthMinutes?: number;
  /**
   * Version metadata for the adherence adjustment
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * The ID of the reason code for this adherence adjustment
   */
  reasonCodeId?: string;
  /**
   * Notes provided by the reviewer for this adherence adjustment
   */
  reviewerNotes?: string;
  /**
   * The start timestamp of the adherence adjustment in ISO-8601 format
   */
  startDate?: string;
  /**
   * The new status for the adherence adjustment
   * Allowed values: Approved, Denied, Pending
   */
  status?: "Approved" | "Denied" | "Pending";
  /**
   * Notes provided by the submitter for this adherence adjustment
   */
  submitterNotes?: string;
}

export interface UpdateAdherenceAdjustmentAgentRequest {
  /**
   * The length of the adherence adjustment in minutes
   */
  lengthMinutes?: number;
  /**
   * Version metadata for the adherence adjustment
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * The ID of the reason code for this adherence adjustment
   */
  reasonCodeId?: string;
  /**
   * The start timestamp of the adherence adjustment in ISO-8601 format
   */
  startDate?: string;
  /**
   * Notes provided by the submitter for this adherence adjustment
   */
  submitterNotes?: string;
}

export interface UpdateAdherenceAdjustmentsBulkItem {
  /**
   * The globally unique identifier for the object.
   */
  id?: string;
  /**
   * Version metadata for the adherence adjustment
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * Notes provided by the reviewer for this adherence adjustment
   */
  reviewerNotes?: string;
  /**
   * The new status for the adherence adjustment
   * Allowed values: Approved, Denied, Pending
   */
  status?: "Approved" | "Denied" | "Pending";
}

export interface UpdateAdherenceAdjustmentsBulkRequest {
  /**
   * The adherence adjustments to update
   */
  adjustments: UpdateAdherenceAdjustmentsBulkItem[];
}

export interface UpdateAdherenceAdjustmentsReasonCodeRequest {
  /**
   * Version metadata for the reason code
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * The display name of the reason code
   */
  name?: string;
  /**
   * The state of the reason code
   * Allowed values: Active, Inactive
   */
  state?: "Active" | "Inactive";
}

export interface UpdateAdherenceAdjustmentsReasonCodesBulkItem {
  /**
   * The ID of the reason code to update
   */
  id: string;
  /**
   * Version metadata for the reason code
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * The display name of the reason code
   */
  name?: string;
  /**
   * The state of the reason code
   * Allowed values: Active, Inactive
   */
  state?: "Active" | "Inactive";
}

export interface UpdateAdherenceAdjustmentsReasonCodesBulkRequest {
  /**
   * The reason codes to update
   */
  reasonCodes: UpdateAdherenceAdjustmentsReasonCodesBulkItem[];
}

export interface UpdateAdherenceExplanationStatusRequest {
  /**
   * The status of the adherence explanation
   * Allowed values: Pending, Approved, Denied
   */
  status?: "Pending" | "Approved" | "Denied";
}

export interface UpdateAgentScheduleBiddingPreference {
  /**
   * The schedule bidding preferences
   */
  agentScheduleBidPreferences: AgentScheduleBiddingPreferencePriority[];
  /**
   * Whether the preference is submitted
   */
  submitted: boolean;
}

export interface UpdateAgentWorkPlanBiddingPreference {
  /**
   * The list of work plan bidding preferences
   */
  agentWorkPlanBidPreferences: AgentWorkPlanBiddingPreferenceRequest[];
  /**
   * Whether the preference is submitted
   */
  submitted: boolean;
}

export interface UpdateAlternativeShiftBuSettingsRequest {
  /**
   * The granularity at which alternative shifts is allowed. An empty list as the wrapped value will indicate alternative shifts is disabled
   */
  enabledGranularities?: ListWrapperAlternativeShiftBuSettingsGranularity;
  /**
   * Version metadata for this business unit's alternative shift settings
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * The minimum number of minutes before the start of a shift that an alternative shift can be automatically approved
   */
  minMinutesBeforeStartTime?: number;
  /**
   * Categories of activities that are required to remain at the same time slot for the alternative shifts offered. An empty list indicates no retained activities
   */
  retainedActivityCategories?: ListWrapperAlternativeShiftBuSettingsActivityCategory;
}

export interface UpdateBuAdherenceAdjustmentsSettingsRequest {
  /**
   * Version info metadata for these adherence adjustments settings
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * The maximum number of days in the past that an adherence adjustment can be submitted
   */
  submissionRangeConstraintDays?: number;
}

export interface UpdateBusinessUnitRequest {
  /**
   * The ID of the division to which the business unit should be moved
   */
  divisionId?: string;
  /**
   * The name of the business unit
   */
  name?: string;
  /**
   * Configuration for the business unit
   */
  settings?: UpdateBusinessUnitSettingsRequest;
}

export interface UpdateBusinessUnitSettingsRequest {
  /**
   * Coaching settings
   */
  coaching?: BuActivitySettingsRequest;
  /**
   * Learning settings
   */
  learning?: BuActivitySettingsRequest;
  /**
   * Version metadata for this business unit
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * Notification settings
   */
  notifications?: BuNotificationSettingsRequest;
  /**
   * Scheduling settings
   */
  scheduling?: BuSchedulingSettingsRequest;
  /**
   * Short term forecasting settings
   */
  shortTermForecasting?: BuShortTermForecastingSettings;
  /**
   * The start day of week for this business unit
   * Allowed values: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday
   * @readonly
   */
  startDayOfWeek?: "Sunday" | "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday";
  /**
   * The time zone for this business unit, using the Olsen tz database format
   * @readonly
   */
  timeZone?: string;
}

export interface UpdateCapacityPlanRequest {
  /**
   * Description of the capacity plan
   */
  description?: string;
  /**
   * The end date for the capacity plan relative to the business unit time zone in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  endBusinessUnitDate?: string;
  /**
   * The generated forecast for this capacity plan. When switching from an imported forecast, provide a value for forecast
   */
  forecast?: ValueWrapperBuShortTermForecastReference;
  /**
   * The weekly hours used to calculate full time equivalent agents
   */
  fullTimeEquivalentWeeklyHours?: number;
  /**
   * The externally imported forecast for this capacity plan. When switching from a forecast, provide a value for importedForecast
   */
  importedForecast?: ValueWrapperCapacityPlanImportedForecastRequest;
  /**
   * The metadata of this capacity plan
   */
  metadata: CapacityPlanMetadata;
  /**
   * The name of the capacity plan
   */
  name?: string;
  /**
   * The start date for the capacity plan relative to the business unit time zone in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  startBusinessUnitDate?: string;
  /**
   * Whether to use latest staffing group to planning group association
   */
  useLatestPlanningGroupStaffingGroupAssociation?: boolean;
}

export interface UpdateEvaluateTimeOffJobStatus {
  /**
   * The status of the job
   * Allowed values: Canceled
   */
  status: "Canceled";
}

export interface UpdateManagementUnitRequest {
  /**
   * The new division id for the management unit
   */
  divisionId?: string;
  /**
   * The new name of the management unit
   */
  name?: string;
  /**
   * Updated settings for the management unit
   */
  settings?: ManagementUnitSettingsRequest;
}

export interface UpdateManagementUnitsSettingsRequest {
  /**
   * Indicates whether agent availability is enabled for the management unit
   */
  enabled?: boolean;
}

export interface UpdateMuAgentRequest {
  /**
   * Whether the agent can be included in schedule generation
   */
  schedulable?: boolean;
  /**
   * User to be updated
   */
  userId: string;
}

export interface UpdateMuAgentWorkPlanFailureResponse {
  /**
   * The work plan update failure reason
   * Allowed values: AgentNotInManagementUnit, OverlappingOverride, OverrideNotFound, TooManyOverrides, WorkPlanNotFound
   */
  failure: "AgentNotInManagementUnit" | "OverlappingOverride" | "OverrideNotFound" | "TooManyOverrides" | "WorkPlanNotFound";
  /**
   * The id of the work plan that has not been found
   */
  notFoundWorkPlanId?: string;
  /**
   * The user for whom the work plan update has failed
   */
  user: UserReference;
}

export interface UpdateMuAgentWorkPlanRequest {
  /**
   * The agent id for whom the work plan is updated
   */
  userId: string;
  /**
   * The current work plan ID for the agent
   */
  workPlanId?: ValueWrapperString;
  /**
   * The list of work plan overrides for the agent
   */
  workPlanOverrides?: WorkPlanOverrideListWrapperWorkPlanOverrideRequest;
}

export interface UpdateMuAgentWorkPlansBatchRequest {
  entities?: UpdateMuAgentWorkPlanRequest[];
}

export interface UpdateMuAgentWorkPlansBatchResponse {
  /**
   * The work plan update failures
   */
  failures: UpdateMuAgentWorkPlanFailureResponse[];
}

export interface UpdateMuAgentsRequest {
  /**
   * List of agents to update
   */
  entities?: UpdateMuAgentRequest[];
}

export interface UpdateNotificationResponse {
  /**
   * The id of the notification for mapping the potentially new mutableGroupId
   */
  id?: string;
  /**
   * The mutableGroupId of the notification
   */
  mutableGroupId?: string;
}

export interface UpdateNotificationsRequest {
  /**
   * The notifications to update
   */
  entities: WfmUserNotification[];
}

export interface UpdateNotificationsResponse {
  entities?: UpdateNotificationResponse[];
}

export interface UpdatePlanningGroupRequest {
  /**
   * Version metadata for the planning group
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * The name of the planning group
   */
  name?: string;
  /**
   * Set of route paths to associate with the planning group
   */
  routePaths?: SetWrapperRoutePathRequest;
  /**
   * The ID of the service goal template to associate with this planning group
   */
  serviceGoalTemplateId?: string;
}

export interface UpdateScheduleBid {
  /**
   * The type of agent ranking selected for this bid
   * Allowed values: HireDate, Performance
   */
  agentRankingType?: "HireDate" | "Performance";
  /**
   * The bid end date relative to the business unit time zone in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  bidWindowEndDate?: string;
  /**
   * The bid start date where agents start participating in schedule bidding relative to the business unit time zone in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  bidWindowStartDate?: string;
  /**
   * The date when schedule sets would be effective for schedule generation relative to the business unit time zone in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  effectiveDate?: string;
  /**
   * If true, all existing overrides, work plan rotations will be ended one day before effective date of this bid
   */
  endOverridesAndRotations?: boolean;
  /**
   * The selected forecast used for schedule set generation for this bid
   */
  forecast?: BuShortTermForecastWeekReference;
  /**
   * The name of the schedule bid
   */
  name?: string;
  /**
   * Ranking tiebreaker to be used
   * Allowed values: HireDate, Performance, Custom, RandomlyAssign
   */
  rankingTiebreakerType?: "HireDate" | "Performance" | "Custom" | "RandomlyAssign";
  /**
   * The state of the bid
   * Allowed values: Draft, Locked, Optimized, Scheduled, Open, Closed, Processed, Published
   */
  status?: "Draft" | "Locked" | "Optimized" | "Scheduled" | "Open" | "Closed" | "Processed" | "Published";
  /**
   * The number of weeks to generate schedule set through this bid
   */
  weeksToSchedule?: number;
}

export interface UpdateScheduleUploadResponse {
  /**
   * Required headers for the PUT request to the url
   */
  headers?: Record<string, string>;
  /**
   * Always null. Defines the schema of the json body to be PUT to the url. The json body should be gzip encoded before uploading
   */
  uploadBodySchema?: UpdateScheduleUploadSchema;
  /**
   * The key to pass to the secondary request to start processing of the upload
   */
  uploadKey?: string;
  /**
   * The url to which to PUT the upload body
   */
  url?: string;
}

export interface UpdateScheduleUploadSchema {
  /**
   * Individual agent schedules
   */
  agentSchedules?: BuUpdateAgentScheduleUploadSchema[];
  /**
   * The description to set for the schedule
   */
  description?: string;
  /**
   * The headcount forecast to associate with the schedule
   */
  headcountForecast?: BuHeadcountForecastBuPlanningGroupHeadcountForecastUploadSchema;
  /**
   * Version metadata for this schedule
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * Whether to publish the schedule. Note: a schedule cannot be un-published unless another schedule is published over it
   */
  published?: boolean;
  /**
   * The short term forecast to associate with the schedule
   */
  shortTermForecast?: BuShortTermForecastReference;
}

export interface UpdateServiceGoalTemplate {
  /**
   * Abandon rate targets for this service goal template
   */
  abandonRate?: BuAbandonRate;
  /**
   * Average speed of answer targets for this service goal template
   */
  averageSpeedOfAnswer?: BuAverageSpeedOfAnswer;
  /**
   * Settings controlling max percent increase and decrease of service goals for this service goal template
   */
  impactOverride?: ServiceGoalTemplateImpactOverride;
  /**
   * Version metadata for the service goal template
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * The name of the service goal template.
   */
  name?: string;
  /**
   * Service level targets for this service goal template
   */
  serviceLevel?: BuServiceLevel;
}

export interface UpdateShiftTradeJobRequest {
  /**
   * Time frames when the initiating user is willing to accept a shift in exchange. Setting the enclosed list to empty will make this a one sided trade request.
   */
  acceptableIntervals?: ListWrapperRequiredDateRange;
  /**
   * When this shift trade will expire. Date time is represented as an ISO-8601 string
   */
  expirationDate?: ValueWrapperDate;
  /**
   * Version metadata for the shift trade
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * Optional note from the initiating user for shift trade review
   */
  reviewNote?: ValueWrapperString;
  /**
   * Target of the shift trade, if applicable
   */
  target?: ValueWrapperShiftTradeTargetRequestItem;
  /**
   * The start week date of this shift in the business unit time zone (yyyy-MM-dd format). Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  weekDate: string;
}

export interface UpdateShiftTradeStateJobRequest {
  /**
   * Version metadata for the shift trade
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * The new state to set on the shift trade
   * Allowed values: Unmatched, Matched, Approved, Denied, Expired, Canceled
   */
  state: "Unmatched" | "Matched" | "Approved" | "Denied" | "Expired" | "Canceled";
  /**
   * The start week date of this shift in the business unit time zone (yyyy-MM-dd format). Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  weekDate: string;
}

export interface UpdateStaffingGroupRequest {
  /**
   * Version metadata for the staffing group
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * The name of the staffing group
   */
  name?: string;
  /**
   * The set of planning group Ids to associate with the staffing group
   */
  planningGroupIds?: SetWrapperString;
  /**
   * The set of user Ids to associate with the staffing group
   */
  userIds?: SetWrapperString;
}

export interface UpdateTimeOffLimitRequest {
  /**
   * Deprecated. The default time off limit value in minutes per granularity
   */
  defaultLimitMinutes?: number;
  /**
   * Deprecated. Version metadata for the time off limit
   */
  metadata: WfmVersionedEntityMetadata;
}

export interface UpdateTimeOffPlanBusinessUnitAssociation {
  /**
   * The IDs of management units to which this time-off plan applies. This must not be set if staffingGroupIds is populated
   */
  managementUnitIds?: SetWrapperString;
  /**
   * The IDs of staffing groups to which this time-off plan applies. This must not be set if managementUnitIds is populated
   */
  staffingGroupIds?: SetWrapperString;
}

export interface UpdateTimeOffPlanManagementUnitAssociation {
  /**
   * The IDs of staffing groups to which this time-off plan applies. If not defined, the plan is applied to the management unit
   */
  staffingGroupIds?: SetWrapperString;
}

export interface UpdateTimeOffPlanRequest {
  /**
   * Deprecated. Whether this time off plan should be used by agents.
   */
  active?: boolean;
  /**
   * Deprecated. The set of activity code IDs to associate with this time off plan.
   */
  activityCodeIds?: SetWrapperString;
  /**
   * Deprecated. Auto approval rule for the time off plan.
   * Allowed values: Never, Always, CheckLimits, CheckActivityCodes, CheckLimitsAndActivityCodes
   */
  autoApprovalRule?: "Never" | "Always" | "CheckLimits" | "CheckActivityCodes" | "CheckLimitsAndActivityCodes";
  /**
   * Deprecated. The number of days before the time off request start date for when the request will be expired from the waitlist.
   */
  daysBeforeStartToExpireFromWaitlist?: number;
  /**
   * Deprecated Time off type, if this time off plan is associated with the integration.
   */
  hrisTimeOffType?: ValueWrapperHrisTimeOffType;
  /**
   * Deprecated. Version metadata for the time off plan
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * Deprecated. The name of this time off plan.
   */
  name?: string;
  /**
   * Deprecated. The set of time off limit IDs to associate with this time off plan.
   */
  timeOffLimitIds?: SetWrapperString;
}

export interface UpdateUnavailableTime {
  /**
   * Whether the unavailable time should be deleted
   */
  delete?: boolean;
  /**
   * The ID of the unavailable time span. Should be specified to update or delete an existing unavailable time span or set to null when creating a new one
   */
  id?: string;
  /**
   * Comments explaining the unavailability time span
   */
  notes?: string;
  /**
   * Exact date, time and length of the unavailability time in granularity of minutes. Must be specified when creating a new unavailable time span
   */
  timeSpan?: WfmTimeSpan;
}

export interface UpdateUnavailableTimesRequest {
  /**
   * A list of unavailable time spans to update
   */
  entities: UpdateUnavailableTime[];
}

/**
 * Update work plan bid model
 */
export interface UpdateWorkPlanBid {
  /**
   * The type of agent ranking selected for this bid
   * Allowed values: HireDate, Performance
   */
  agentRankingType?: "HireDate" | "Performance";
  /**
   * The bid end date in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  bidWindowEndDate?: string;
  /**
   * The bid start date where agents start participate in work plan bidding in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  bidWindowStartDate?: string;
  /**
   * The date when agents will be assigned to the new work plan in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  effectiveDate?: string;
  /**
   * If true, all existing overrides, workplan rotations will be ended one day before effective date of this bid
   */
  endOverridesAndRotations?: boolean;
  /**
   * The selected forecast in this work plan bid
   */
  forecast?: BuShortTermForecastWeekReference;
  /**
   * The name of the work plan bid
   */
  name?: string;
  /**
   * Ranking tiebreaker
   * Allowed values: HireDate, Performance, Custom, RandomlyAssign
   */
  rankingTiebreakerType?: "HireDate" | "Performance" | "Custom" | "RandomlyAssign";
  /**
   * The state of the bid
   * Allowed values: Draft, Locked, Optimized, Scheduled, Open, Closed, Processed, Published
   */
  status?: "Draft" | "Locked" | "Optimized" | "Scheduled" | "Open" | "Closed" | "Processed" | "Published";
  /**
   * The work plan fields visible to agents whenever work plan preferences are made
   */
  workPlanFieldsVisibleToAgents?: ListWrapperAgentWorkPlanField;
}

export interface UpdateWorkPlanRotationAgentRequest {
  /**
   * The date range to which this agent is effective in the work plan rotation
   */
  dateRange?: DateRangeWithOptionalEnd;
  /**
   * If marked true for this agent when updating, then this agent will be removed from this work plan rotation
   */
  delete?: boolean;
  /**
   * Start position of the work plan in the pattern for this agent in the work plan rotation. Position value starts from 0
   */
  position?: number;
  /**
   * The ID of an agent in this work plan rotation
   */
  userId: string;
}

export interface UpdateWorkPlanRotationRequest {
  /**
   * Agents in this work plan rotation
   */
  agents?: UpdateWorkPlanRotationAgentRequest[];
  /**
   * The date range to which this work plan rotation applies
   */
  dateRange?: DateRangeWithOptionalEnd;
  /**
   * Whether the work plan rotation is enabled for scheduling
   */
  enabled?: boolean;
  /**
   * Version metadata for this work plan rotation
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * Name of this work plan rotation
   */
  name?: string;
  /**
   * Pattern with list of work plan IDs that rotate on a weekly basis
   */
  pattern?: WorkPlanPatternRequest;
}

export interface UploadUrlRequestBody {
  /**
   * The expected content length (in bytes) of the gzip-encoded data that will be PUT to the returned signed URL
   */
  contentLengthBytes: number;
}

export interface UserActivity {
  /**
   * The IDs of the queues for which the user is active
   */
  activeQueueIds: string[];
  /**
   * The date the activeQueueIds list was last modified. For reference only - subject to eventual consistency. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateActiveQueuesChanged?: string;
  /**
   * The ID of the user
   */
  id: string;
  /**
   * The current out of office state of the user
   */
  outOfOffice?: UserActivityOutOfOffice;
  /**
   * The current system presence of the user
   */
  presence?: UserActivityAdherencePresence;
  /**
   * The current routing status of the user
   */
  routingStatus?: UserActivityRoutingStatus;
}

export interface UserActivityAdherencePresence {
  /**
   * The date the presence was last modified, in ISO-8601 format
   */
  modifiedDate: string;
  /**
   * The current presence definition for the user
   */
  presenceDefinition: UserActivityPresenceDefinition;
  /**
   * The free-form presence message the user has set, if any
   */
  presenceMessage?: string;
}

export interface UserActivityListing {
  entities?: UserActivity[];
}

export interface UserActivityOutOfOffice {
  /**
   * Whether the user is currently out of office
   */
  active?: boolean;
  /**
   * The date the out of office state was last modified. Date time is represented as an ISO-8601 string
   */
  modifiedDate?: string;
}

export interface UserActivityPresenceDefinition {
  /**
   * The globally unique identifier for the presence definition
   */
  id: string;
  /**
   * The system presence to which this definition maps
   * Allowed values: AVAILABLE, AWAY, BUSY, OFFLINE, IDLE, ON_QUEUE, MEAL, TRAINING, MEETING, BREAK
   */
  systemPresence: "AVAILABLE" | "AWAY" | "BUSY" | "OFFLINE" | "IDLE" | "ON_QUEUE" | "MEAL" | "TRAINING" | "MEETING" | "BREAK";
}

export interface UserActivityRoutingStatus {
  /**
   * The timestamp when the agent went into this state. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startTime: string;
  /**
   * Indicates the current routing status of the agent
   * Allowed values: OFF_QUEUE, IDLE, INTERACTING, NOT_RESPONDING, COMMUNICATING
   */
  status: "OFF_QUEUE" | "IDLE" | "INTERACTING" | "NOT_RESPONDING" | "COMMUNICATING";
}

export interface UserListScheduleRequestBody {
  /**
   * End of the range of schedules to fetch, in ISO-8601 format
   */
  endDate: string;
  /**
   * Whether to load the full week's schedule (for the requested users) of any week overlapping the start/end date query parameters, defaults to false
   */
  loadFullWeeks?: boolean;
  /**
   * Beginning of the range of schedules to fetch, in ISO-8601 format
   */
  startDate: string;
  /**
   * The user ids for which to fetch schedules
   */
  userIds: string[];
}

export interface UserNextActivityReminder {
  /**
   * Upcoming activity for which the user is scheduled
   * Allowed values: OnQueueWork, Break, Meal, Meeting, OffQueueWork, TimeOff, Training, Unavailable, Unscheduled
   * @readonly
   */
  activityCategory?: "OnQueueWork" | "Break" | "Meal" | "Meeting" | "OffQueueWork" | "TimeOff" | "Training" | "Unavailable" | "Unscheduled";
  /**
   * The start timestamp of the scheduled activity in ISO-8601 format
   * @readonly
   */
  startDate?: string;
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

export interface UserSchedule {
  /**
   * If marked true for updating an existing user schedule, it will be deleted
   */
  delete?: boolean;
  /**
   * Markers to indicate a full day time off request, relative to the management unit time zone
   */
  fullDayTimeOffMarkers?: UserScheduleFullDayTimeOffMarker[];
  /**
   * Version metadata for this schedule
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * The shifts that belong to this schedule
   */
  shifts?: UserScheduleShift[];
  /**
   * ID of the work plan associated with the user during schedule creation
   * @readonly
   */
  workPlanId?: string;
}

export interface UserScheduleActivity {
  /**
   * The id for the activity code.  Look up a map of activity codes with the activities route
   */
  activityCodeId?: string;
  /**
   * Whether this activity is paid
   */
  countsAsPaidTime?: boolean;
  /**
   * Description for this activity
   */
  description?: string;
  /**
   * Whether this activity spans a DST fallback
   */
  isDstFallback?: boolean;
  /**
   * Length in minutes for this activity
   */
  lengthInMinutes?: number;
  /**
   * Start time in UTC for this activity, in ISO-8601 format
   */
  startDate?: string;
  /**
   * Time off request id of this activity
   */
  timeOffRequestId?: string;
}

export interface UserScheduleAdherence {
  /**
   * The list of queues to which this user is joined
   * @readonly
   */
  activeQueues?: QueueReference[];
  /**
   * Time when the list of active queues for this user was last updated. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  activeQueuesModifiedTime?: string;
  /**
   * Activity in which the user is actually engaged
   * Allowed values: OnQueueWork, Break, Meal, Meeting, OffQueueWork, TimeOff, Training, Unavailable, Unscheduled
   * @readonly
   */
  actualActivityCategory?: "OnQueueWork" | "Break" | "Meal" | "Meeting" | "OffQueueWork" | "TimeOff" | "Training" | "Unavailable" | "Unscheduled";
  /**
   * Currently applicable explanation for the adherence state
   * @readonly
   */
  adherenceExplanation?: RealTimeAdherenceExplanation;
  /**
   * The user's current adherence state
   * Allowed values: InAdherence, OutOfAdherence, Unscheduled, Unknown, Ignored, Explained
   * @readonly
   */
  adherenceState?: "InAdherence" | "OutOfAdherence" | "Unscheduled" | "Unknown" | "Ignored" | "Explained";
  /**
   * The business unit to which this user belongs
   * @readonly
   */
  businessUnit?: BusinessUnitReference;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The impact of the user's current adherenceState
   * Allowed values: Positive, Negative, Neutral, Unknown
   * @readonly
   */
  impact?: "Positive" | "Negative" | "Neutral" | "Unknown";
  /**
   * Whether the user is marked OutOfOffice
   * @readonly
   */
  isOutOfOffice?: boolean;
  /**
   * The management unit to which this user belongs
   * @readonly
   */
  managementUnit?: ManagementUnitReference;
  name?: string;
  /**
   * A list of upcoming activities for which the user is scheduled
   * @readonly
   */
  nextActivityReminders?: UserNextActivityReminder[];
  /**
   * Organization Secondary Presence Id.
   * @readonly
   */
  organizationSecondaryPresenceId?: string;
  /**
   * Time when presence was last updated. Used to calculate time in current status. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  presenceUpdateTime?: string;
  /**
   * For notification purposes. Used to indicate that a user was removed from the management unit
   * @readonly
   */
  removedFromManagementUnit?: boolean;
  /**
   * Actual underlying routing status, used to determine whether a user is actually in adherence when OnQueue
   * Allowed values: OFF_QUEUE, IDLE, INTERACTING, NOT_RESPONDING, COMMUNICATING
   * @readonly
   */
  routingStatus?: "OFF_QUEUE" | "IDLE" | "INTERACTING" | "NOT_RESPONDING" | "COMMUNICATING";
  /**
   * Activity for which the user is scheduled
   * Allowed values: OnQueueWork, Break, Meal, Meeting, OffQueueWork, TimeOff, Training, Unavailable, Unscheduled
   * @readonly
   */
  scheduledActivityCategory?: "OnQueueWork" | "Break" | "Meal" | "Meeting" | "OffQueueWork" | "TimeOff" | "Training" | "Unavailable" | "Unscheduled";
  /**
   * Activity code for which the user is currently scheduled
   * @readonly
   */
  scheduledActivityCode?: ActivityCodeSummary;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Indicates whether the on-time adherence notification should be suppressed for the user
   * @readonly
   */
  suppressOnTimeReminder?: boolean;
  /**
   * Actual underlying system presence value
   * Allowed values: Available, Away, Busy, Offline, Idle, OnQueue, Meal, Training, Meeting, Break
   * @readonly
   */
  systemPresence?: "Available" | "Away" | "Busy" | "Offline" | "Idle" | "OnQueue" | "Meal" | "Training" | "Meeting" | "Break";
  /**
   * The team to which this user belongs
   * @readonly
   */
  team?: TeamReference;
  /**
   * Time when the user entered the current adherenceState in ISO-8601 format
   * @readonly
   */
  timeOfAdherenceChange?: string;
  /**
   * The user for whom this status applies
   * @readonly
   */
  user?: UserReference;
}

export interface UserScheduleAdherenceListing {
  /**
   * The downloadUrl if the response is too large to send directly via http response
   * @readonly
   */
  downloadUrl?: string;
  entities?: UserScheduleAdherence[];
}

export interface UserScheduleContainer {
  /**
   * The reference time zone used for the management unit
   */
  managementUnitTimeZone?: string;
  /**
   * References to all published week schedules overlapping the start/end date query parameters
   */
  publishedSchedules?: WeekScheduleReference[];
  /**
   * Map of user id to user schedule
   */
  userSchedules?: Record<string, UserSchedule>;
}

export interface UserScheduleFullDayTimeOffMarker {
  /**
   * The id for the activity code.  Look up a map of activity codes with the activities route
   */
  activityCodeId?: string;
  /**
   * If marked true for updating an existing full day time off marker, it will be deleted
   */
  delete?: boolean;
  /**
   * The description associated with the time off request that this marker corresponds to
   */
  description?: string;
  /**
   * Whether this is paid time off
   */
  isPaid?: boolean;
  /**
   * The length in minutes of this time off marker
   */
  lengthInMinutes?: number;
  /**
   * The date associated with the time off request that this marker corresponds to.  Date only, in ISO-8601 format.
   */
  managementUnitDate?: string;
}

export interface UserScheduleShift {
  /**
   * List of activities in this shift
   */
  activities?: UserScheduleActivity[];
  /**
   * If marked true for updating this schedule shift, it will be deleted
   */
  delete?: boolean;
  /**
   * ID of the schedule shift. This is only for the case of updating and deleting an existing shift
   */
  id?: string;
  /**
   * Length of this shift in minutes
   * @readonly
   */
  lengthInMinutes?: number;
  /**
   * Whether the shift was set as manually edited
   */
  manuallyEdited?: boolean;
  /**
   * Start time in UTC for this shift. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  startDate?: string;
  /**
   * The schedule to which this shift belongs
   * @readonly
   */
  weekSchedule?: WeekScheduleReference;
}

export interface UserSearchRule {
  /**
   * The parts of this rule; the results of these are ANDed together.
   */
  parts: UserSearchRulePart[];
}

export interface UserSearchRulePart {
  /**
   * The ids for the selector; the results of these are ORed together
   */
  ids: string[];
  /**
   * The operation for this part
   * Allowed values: Include, Exclude
   */
  operation: "Include" | "Exclude";
  /**
   * The type of item being selected by this part
   * Allowed values: AcdSkill, User, Group, Queue, Division, ManagementUnit
   */
  selector: "AcdSkill" | "User" | "Group" | "Queue" | "Division" | "ManagementUnit";
}

export interface UserStaffingGroupListing {
  /**
   * URL from which to fetch results for requests with a large result set. If populated, the downloaded data will conform to the same schema as would normally be returned, excepting downloaded data will never itself contain a downloadUrl
   */
  downloadUrl?: string;
  entities?: UserStaffingGroupResponse[];
}

export interface UserStaffingGroupResponse {
  /**
   * Effective end date of the user assignment in ISO-8601 format or empty value. Empty value means no limit on end-date.
   */
  endDate?: string;
  /**
   * The staffing group associated with the user
   */
  staffingGroup?: StaffingGroupReference;
  /**
   * Effective start date of the user assignment in ISO-8601 format or empty value. Empty value means no limit on start-date.
   */
  startDate?: string;
  /**
   * The user associated with the staffing group
   */
  user?: UserReference;
}

export interface UserTimeOffIntegrationStatusResponse {
  /**
   * The value of integration status for the time off request
   * Allowed values: Processing, Error, AutomaticallyComplete, ManuallyComplete
   */
  integrationStatus: "Processing" | "Error" | "AutomaticallyComplete" | "ManuallyComplete";
  /**
   * The time off request associated with this integration status
   */
  timeOffRequest: TimeOffRequestReference;
  /**
   * The user to whom the time off request belongs
   */
  user: UserReference;
}

export interface UserTimeOffIntegrationStatusResponseListing {
  entities?: UserTimeOffIntegrationStatusResponse[];
}

export interface UserTimeOffRequestReference {
  /**
   * The id of the time off request
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The ID of the user to whom the time off request applies
   */
  user: UserReference;
}

export interface UsersActivityRequest {
  /**
   * The IDs of the users for whom to fetch their current activity state
   */
  userIds: string[];
}

export interface ValidateAgentUnavailableTimesRequest {
  /**
   * Proposed changes to agent's unavailable time spans to be validated
   */
  unavailableTimes: UpdateUnavailableTime[];
  /**
   * The ID of the week to validate. Must correspond to the start day of week of the business unit to which the agent belongs in the format YYYY-MM-dd. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  validationWeekDate: string;
}

export interface ValidateAgentUnavailableTimesResponse {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Validation results if status == 'Complete'
   */
  result?: UnavailableTimesValidationResult;
  /**
   * The current status of the job
   * Allowed values: Processing, Complete, Canceled, Error
   */
  status: "Processing" | "Complete" | "Canceled" | "Error";
}

export interface ValidateWorkPlanMessages {
  /**
   * This field is not null when there is a set of work plan constraints that conflict thus agent schedules cannot be generated
   */
  constraintConflictMessage?: ConstraintConflictMessage;
  /**
   * Messages for work plan violating some rules such as no shifts in a work plan
   */
  violationMessages?: WorkPlanConfigurationViolationMessage[];
}

export interface ValidateWorkPlanResponse {
  /**
   * Validation messages for this work plan
   */
  messages?: ValidateWorkPlanMessages;
  /**
   * Whether the work plan is valid or not
   */
  valid?: boolean;
  /**
   * The work plan reference associated with this response
   */
  workPlan?: WorkPlanReference;
}

export interface ValidationServiceAsyncResponse {
  /**
   * Property denoting the job id of the import job
   * @readonly
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface ValidationServiceRequest {
  /**
   * The last day of the data you are importing. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateImportEnded: string;
  /**
   * S3 key for the uploaded file
   */
  uploadKey: string;
}

export interface ValueWrapperActivityCodeStyle {
  /**
   * The value for the associated field
   */
  value?: ActivityCodeStyle;
}

export interface ValueWrapperActivityPlanServiceGoalImpactOverrides {
  /**
   * The value for the associated field
   */
  value?: ActivityPlanServiceGoalImpactOverrides;
}

export interface ValueWrapperBuShortTermForecastReference {
  /**
   * The value for the associated field
   */
  value?: BuShortTermForecastReference;
}

export interface ValueWrapperCapacityPlanImportedForecastRequest {
  /**
   * The value for the associated field
   */
  value?: CapacityPlanImportedForecastRequest;
}

export interface ValueWrapperDate {
  /**
   * The value for the associated field. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  value?: string;
}

export interface ValueWrapperGroupSettings {
  /**
   * The value for the associated field
   */
  value?: GroupSettings;
}

export interface ValueWrapperHrisTimeOffType {
  /**
   * The value for the associated field
   */
  value?: HrisTimeOffType;
}

export interface ValueWrapperInstant {
  /**
   * The value for the associated field. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  value?: string;
}

export interface ValueWrapperInteger {
  /**
   * The value for the associated field
   */
  value?: number;
}

export interface ValueWrapperLocalDate {
  /**
   * The value for the associated field. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  value?: string;
}

export interface ValueWrapperMonthlyPlanningPeriodSettings {
  /**
   * The value for the associated field
   */
  value?: MonthlyPlanningPeriodSettings;
}

export interface ValueWrapperPlanningPeriodSettings {
  /**
   * The value for the associated field
   */
  value?: PlanningPeriodSettings;
}

export interface ValueWrapperShiftTradeTargetRequestItem {
  /**
   * The value for the associated field
   */
  value?: ShiftTradeTargetRequestItem;
}

export interface ValueWrapperString {
  /**
   * The value for the associated field
   */
  value?: string;
}

export interface ValueWrapperUserSearchRule {
  /**
   * The value for the associated field
   */
  value?: UserSearchRule;
}

export interface WaitlistPosition {
  /**
   * The date to which this wait list position applies, as defined by the time zone of the business unit. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  date?: string;
  /**
   * The time off limit for which time off request is waitlisted
   */
  timeOffLimit?: TimeOffLimitReference;
  /**
   * The time off request for this wait list position
   */
  timeOffRequest?: TimeOffRequestReference;
  /**
   * The time off request's position in the waitlist on the date. 1 means time off is the first in the waitlist
   */
  waitlistPosition?: number;
}

export interface WaitlistPositionListing {
  entities?: WaitlistPosition[];
}

export interface WeekSchedule {
  /**
   * Version of agent schedules in the week schedule
   */
  agentSchedulesVersion?: number;
  /**
   * Description of the week schedule
   */
  description?: string;
  /**
   * Summary of the results from the schedule run
   */
  generationResults?: WeekScheduleGenerationResult;
  /**
   * Headcount information for the week schedule
   */
  headcountForecast?: HeadcountForecast;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * Version metadata for this work plan
   */
  metadata?: WfmVersionedEntityMetadata;
  /**
   * Whether the week schedule is published
   */
  published?: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Short term forecast associated with this schedule
   */
  shortTermForecast?: ShortTermForecastReference;
  /**
   * User schedules in the week
   */
  userSchedules?: Record<string, UserSchedule>;
  /**
   * First day of this week schedule in yyyy-MM-dd format
   */
  weekDate?: string;
}

export interface WeekScheduleGenerationResult {
  /**
   * Count of warning messages from the schedule run. This will be available only when requesting multiple week schedules
   */
  agentWarningCount?: number;
  /**
   * Warning messages from the schedule run. This will be available only when requesting information for a single week schedule
   */
  agentWarnings?: ScheduleGenerationWarning[];
  /**
   * Whether the schedule generation failed
   */
  failed?: boolean;
  /**
   * ID of the schedule run
   */
  runId?: string;
}

export interface WeekScheduleListItemResponse {
  /**
   * Description of the week schedule
   */
  description?: string;
  /**
   * Summary of the results from the schedule run
   */
  generationResults?: WeekScheduleGenerationResult;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * Version metadata for this work plan
   */
  metadata?: WfmVersionedEntityMetadata;
  /**
   * Whether the week schedule is published
   */
  published?: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Short term forecast associated with this schedule
   */
  shortTermForecast?: ShortTermForecastReference;
  /**
   * First day of this week schedule in yyyy-MM-dd format
   */
  weekDate?: string;
}

export interface WeekScheduleListResponse {
  entities?: WeekScheduleListItemResponse[];
}

export interface WeekScheduleReference {
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * First day of this week schedule in yyyy-MM-dd format
   */
  weekDate?: string;
}

export interface WeekScheduleResponse {
  /**
   * The url to fetch the result for large responses. The value is null if result contains the data
   */
  downloadUrl?: string;
  /**
   * The result of the request. The value will be null if response is large
   */
  result?: WeekSchedule;
}

export interface WeekShiftTradeListResponse {
  /**
   * URL from which to fetch results for requests with a large result set. If populated, the downloaded data will conform to the same schema as would normally be returned, excepting downloaded data will never itself contain a downloadUrl
   */
  downloadUrl?: string;
  entities?: WeekShiftTradeResponse[];
}

export interface WeekShiftTradeMatchesSummaryResponse {
  /**
   * The number of trades in the 'Matched' state with the initiating shift in the given week
   */
  count?: number;
  /**
   * The number of cross-week trades in the 'Matched' state with the receiving shift for the given week
   */
  crossWeekReceivingCount?: number;
  /**
   * The schedule week date in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  weekDate?: string;
}

export interface WeekShiftTradeResponse {
  /**
   * A preview of what the schedule would look like if the shift trade is approved plus any violations
   */
  matchReview?: ShiftTradeMatchReviewResponse;
  /**
   * The shift trade details
   */
  trade?: ShiftTradeResponse;
}

export interface WfmAgent {
  /**
   * Whether the agent accepts direct shift trade requests
   */
  acceptDirectShiftTrades?: boolean;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The list of languages this agent is capable of handling
   */
  languages?: LanguageReference[];
  /**
   * Metadata for this agent
   */
  metadata?: WfmVersionedEntityMetadata;
  /**
   * List of queues to which this agent is capable of handling
   */
  queues?: QueueReference[];
  /**
   * Whether the agent can be included in schedule generation
   */
  schedulable?: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The list of skills this agent is capable of handling
   */
  skills?: RoutingSkillReference[];
  /**
   * The user associated with this data
   */
  user?: UserReference;
  /**
   * The work plan associated with this agent, if applicable
   */
  workPlan?: WorkPlanReference;
  /**
   * The work plan overrides associated with this agent. Populate with expand=workPlanOverrides
   */
  workPlanOverrides?: WorkPlanOverride[];
  /**
   * The work plan rotation associated with this agent, if applicable
   */
  workPlanRotation?: WorkPlanRotationReference;
}

export interface WfmAgentHistoricalAdherenceJobReference {
  /**
   * The ID of the historical adherence job to listen for via notification or query using the jobs route
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the historical adherence job
   * Allowed values: Processing, Complete, Error
   */
  status?: "Processing" | "Complete" | "Error";
}

export interface WfmAgentHistoricalAdherenceResponse {
  /**
   * The url list to GET the results of the agent adherence query. This field is populated only if query state is Complete
   */
  downloadUrls?: string[];
  /**
   * A reference to the job that was started by the request
   */
  job: WfmAgentHistoricalAdherenceJobReference;
  /**
   * Results will come via downloadUrls, however it may come inline if small enough
   */
  result?: WfmAgentHistoricalAdherenceResult;
}

export interface WfmAgentHistoricalAdherenceResult {
  /**
   * List of actual activity with offset for this user
   */
  actuals?: HistoricalAdherenceActuals[];
  /**
   * Adherence percentage for this user, in the scale of 0 - 100
   */
  adherencePercentage?: number;
  /**
   * Completed date of calculations that was queried, in ISO-8601 format.
   */
  calculationsCompletedDate: string;
  /**
   * Conformance percentage for this user, in the scale of 0 - 100. Conformance percentage can be greater than 100 when the actual on queue time is greater than the scheduled on queue time for the same period.
   */
  conformancePercentage?: number;
  /**
   * Adherence and conformance metrics for days in query range
   */
  dayMetrics: AgentAdherenceDayMetrics[];
  /**
   * End of the date range that was queried, in ISO-8601 format. If it was not set, end date will be set to the queried time
   */
  endDate: string;
  /**
   * List of adherence exceptions for this user
   */
  exceptionInfo?: HistoricalAdherenceExceptionInfo[];
  /**
   * The impact of the current adherence state for this user
   * Allowed values: Positive, Negative, Neutral, Unknown
   */
  impact: "Positive" | "Negative" | "Neutral" | "Unknown";
  /**
   * List of scheduled activities for this user
   */
  scheduledActivities?: AgentAdherenceScheduledActivity[];
  /**
   * List of secondary presence lookup ID to corresponding secondary presence ID item
   */
  secondaryPresenceLookupItems: SecondaryPresenceLookupItem[];
  /**
   * Beginning of the date range that was queried, in ISO-8601 format
   */
  startDate: string;
  /**
   * Target percentage for this user, in the scale of 0 - 100
   */
  targetAdherencePercentage: number;
  /**
   * The user who submitted the agent historical adherence query
   */
  user?: UserReference;
}

export interface WfmEntityMetadata {
  /**
   * The user who created the associated entity, if available. The id may be 'System' if it was an automated process
   * @readonly
   */
  createdBy?: UserReference;
  /**
   * The date the associated entity was created, if available. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The date the associated entity was last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The user who last modified the associated entity. The id may be 'System' if it was an automated process
   * @readonly
   */
  modifiedBy?: UserReference;
}

export interface WfmForecastModificationIntervalOffsetValue {
  /**
   * The number of intervals past referenceStartDate to which to apply this modification
   */
  intervalIndex: number;
  /**
   * The value to set for the given interval
   */
  value: number;
}

export interface WfmHistoricalAdherenceBulkItem {
  /**
   * End of the date range to query in ISO-8601 format
   */
  endDate: string;
  /**
   * Whether user actual activities should be returned as part of the results. Defaults to false if not specified.
   */
  includeActuals?: boolean;
  /**
   * Whether user exceptions should be returned as part of the results. Defaults to false if not specified.
   */
  includeExceptions?: boolean;
  /**
   * The ID of the management unit to query
   */
  managementUnitId: string;
  /**
   * Beginning of the date range to query in ISO-8601 format
   */
  startDate: string;
  /**
   * The IDs of the users to query. If not included, will query every user in the management unit
   */
  userIds?: string[];
}

export interface WfmHistoricalAdherenceBulkJobReference {
  /**
   * The ID of the historical adherence job to listen for via notification or query using the jobs route
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the historical adherence job
   * Allowed values: Processing, Complete, Error
   */
  status?: "Processing" | "Complete" | "Error";
}

export interface WfmHistoricalAdherenceBulkQuery {
  /**
   * The historical adherence items to query
   */
  items: WfmHistoricalAdherenceBulkItem[];
  /**
   * The time zone, in olson format, to use in defining days when computing adherence. The results will be returned as UTC timestamps regardless of the time zone input.
   */
  timeZone: string;
}

export interface WfmHistoricalAdherenceBulkResponse {
  /**
   * Results will always come via downloadUrls; however the schema is included for documentation
   */
  downloadResult?: WfmHistoricalAdherenceBulkResult;
  /**
   * The uri list to GET the results of the Historical Adherence query. This field is populated only if query state is Complete
   */
  downloadUrls?: string[];
  /**
   * A reference to the job that was started by the request
   */
  job?: WfmHistoricalAdherenceBulkJobReference;
}

export interface WfmHistoricalAdherenceBulkResult {
  /**
   * End of the date range for this result in ISO-8601 format
   */
  endDate?: string;
  /**
   * Map of secondary presence lookup ID to corresponding secondary presence ID
   */
  lookupIdToSecondaryPresenceId?: Record<string, string>;
  /**
   * The ID of the management unit for this result
   */
  managementUnitId?: string;
  /**
   * Beginning of the date range for this result in ISO-8601 format
   */
  startDate?: string;
  /**
   * The individual results for each user
   */
  userResults?: WfmHistoricalAdherenceBulkUserResult[];
}

export interface WfmHistoricalAdherenceBulkUserDayMetrics {
  /**
   * Total duration in seconds for all actually worked activities
   */
  actualLengthSeconds?: number;
  /**
   * Total adherence percentage for this user, in the scale of 0 - 100
   */
  adherencePercentage?: number;
  /**
   * Duration of schedule in seconds included for adherence percentage calculation
   */
  adherenceScheduleSeconds?: number;
  /**
   * Total actually worked duration in seconds for OnQueue activities
   */
  conformanceActualSeconds?: number;
  /**
   * Total conformance percentage for this user, in the scale of 0 - 100. Conformance percentage can be greater than 100 when the actual on-queue time is greater than the scheduled on-queue time for the same period.
   */
  conformancePercentage?: number;
  /**
   * Total scheduled duration in seconds for OnQueue activities
   */
  conformanceScheduleSeconds?: number;
  /**
   * Start of day offset in seconds relative to query start time
   */
  dayStartOffsetSeconds?: number;
  /**
   * Total number of adherence exceptions for this user
   */
  exceptionCount?: number;
  /**
   * Total duration in seconds of adherence exceptions for this user
   */
  exceptionDurationSeconds?: number;
  /**
   * The impact duration in seconds of current adherence state for this user
   */
  impactSeconds?: number;
  /**
   * Total duration in seconds for all scheduled activities
   */
  scheduleLengthSeconds?: number;
}

export interface WfmHistoricalAdherenceBulkUserResult {
  /**
   * List of adherence actuals for this user
   */
  actuals?: HistoricalAdherenceActuals[];
  /**
   * Adherence percentage for this user, in the scale of 0 - 100
   */
  adherencePercentage?: number;
  /**
   * Conformance percentage for this user, in the scale of 0 - 100. Conformance percentage can be greater than 100 when the actual on-queue time is greater than the scheduled on-queue time for the same period.
   */
  conformancePercentage?: number;
  /**
   * Adherence and conformance metrics for days in query range
   */
  dayMetrics?: WfmHistoricalAdherenceBulkUserDayMetrics[];
  /**
   * List of adherence exceptions for this user
   */
  exceptionInfo?: HistoricalAdherenceExceptionInfo[];
  /**
   * The impact of the current adherence state for this user
   * Allowed values: Positive, Negative, Neutral, Unknown
   */
  impact?: "Positive" | "Negative" | "Neutral" | "Unknown";
  /**
   * The ID of the user for whom the adherence is queried
   */
  userId?: string;
}

export interface WfmHistoricalAdherenceQuery {
  /**
   * End of the date range to query in ISO-8601 format. If it is not set, end date will be set to current time
   */
  endDate?: string;
  /**
   * Whether user exceptions should be returned as part of the results
   */
  includeExceptions?: boolean;
  /**
   * Beginning of the date range to query in ISO-8601 format
   */
  startDate: string;
  /**
   * The teamIds to report on. If null or not set, adherence will be computed for requested users if applicable or otherwise all users in the management unit. Note: If teamIds is also specified, only adherence for users in the requested teams will be returned
   */
  teamIds?: string[];
  /**
   * The time zone, in olson format, to use in defining days when computing adherence. The results will be returned as UTC timestamps regardless of the time zone input.
   */
  timeZone?: string;
  /**
   * The userIds to report on. If null or not set, adherence will be computed for all the users in management unit or requested teamIds
   */
  userIds?: string[];
}

export interface WfmHistoricalAdherenceQueryForAgent {
  /**
   * End of the date range to query in ISO-8601 format. If it is not set, end date will be set to current time
   */
  endDate?: string;
  /**
   * Beginning of the date range to query in ISO-8601 format
   */
  startDate: string;
  /**
   * The time zone, in olson format, to use in defining days when computing adherence. The results will be returned as UTC timestamps regardless of the time zone input.
   */
  timeZone?: string;
}

export interface WfmHistoricalAdherenceQueryForTeams {
  /**
   * End of the date range to query in ISO-8601 format. If it is not set, end date will be set to current time
   */
  endDate?: string;
  /**
   * Whether user exceptions should be returned as part of the results
   */
  includeExceptions?: boolean;
  /**
   * Beginning of the date range to query in ISO-8601 format
   */
  startDate: string;
  /**
   * The time zone, in olson format, to use in defining days when computing adherence. The results will be returned as UTC timestamps regardless of the time zone input.
   */
  timeZone: string;
  /**
   * The userIds to report on. If null or not set, adherence will be computed for all the users in management unit or requested teamIds
   */
  userIds?: string[];
}

export interface WfmHistoricalAdherenceResponse {
  /**
   * Result will always come via downloadUrls; however the schema is included for documentation
   */
  downloadResult?: WfmHistoricalAdherenceResultWrapper;
  /**
   * Deprecated. Use downloadUrls instead.
   */
  downloadUrl?: string;
  /**
   * The uri list to GET the results of the Historical Adherence query. For notification purposes only
   */
  downloadUrls?: string[];
  /**
   * The query ID to listen for
   */
  id?: string;
  /**
   * The state of the adherence query
   * Allowed values: Processing, Complete, Error
   */
  queryState?: "Processing" | "Complete" | "Error";
}

export interface WfmHistoricalAdherenceResultWrapper {
  /**
   * The list of historical adherence query results
   */
  data?: HistoricalAdherenceQueryResult[];
  /**
   * The operation ID of the historical adherence query
   */
  entityId?: string;
  /**
   * Map of secondary presence lookup ID to corresponding secondary presence ID
   */
  lookupIdToSecondaryPresenceId?: Record<string, string>;
}

export interface WfmHistoricalShrinkageRequest {
  /**
   * End of the date range to query in ISO-8601 format. If it is not set, end date will be set to current time
   */
  endDate?: string;
  /**
   * Shrinkage aggregation interval granularity.
   * Allowed values: Daily, Weekly
   */
  granularity?: "Daily" | "Weekly";
  /**
   * Beginning of the date range to query in ISO-8601 format
   */
  startDate: string;
  /**
   * The time zone, in olson format, to use in defining days when computing shrinkage for requested granularity. If it is not set, the business unit time zone will be used. The results will be returned as UTC timestamps regardless of the time zone input.
   */
  timeZone?: string;
}

export interface WfmHistoricalShrinkageResponse {
  /**
   * Result will always come via downloadUrls; however the schema is included for documentation
   */
  downloadResult?: HistoricalShrinkageResultListing;
  /**
   * The url list to GET the results of the Historical Shrinkage query. This field is populated only if query state is Complete
   */
  downloadUrls?: string[];
  /**
   * The operationId for which to listen
   */
  operationId?: string;
  /**
   * The state of the shrinkage query
   * Allowed values: Processing, Complete, Error
   */
  state?: "Processing" | "Complete" | "Error";
}

export interface WfmHistoricalShrinkageTeamsRequest {
  /**
   * End of the date range to query in ISO-8601 format. If it is not set, end date will be set to current time
   */
  endDate?: string;
  /**
   * Shrinkage aggregation interval granularity
   * Allowed values: Daily, Weekly
   */
  granularity?: "Daily" | "Weekly";
  /**
   * Beginning of the date range to query in ISO-8601 format
   */
  startDate: string;
  /**
   * The time zone, in olson format, to use in defining days when computing shrinkage for requested granularity. The results will be returned as UTC timestamps regardless of the time zone input.
   */
  timeZone: string;
}

export interface WfmIntegrationListing {
  entities?: WfmIntegrationResponse[];
}

export interface WfmIntegrationReference {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface WfmIntegrationResponse {
  /**
   * Whether integration state is active
   */
  active: boolean;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface WfmIntradayPlanningGroupListing {
  entities?: ForecastPlanningGroupResponse[];
  /**
   * The reason there was no data for the request
   * Allowed values: NoPublishedSchedule, NoSourceForecast
   */
  noDataReason?: "NoPublishedSchedule" | "NoSourceForecast";
}

export interface WfmProcessUploadRequest {
  /**
   * The uploadKey provided by the request to get an upload URL
   */
  uploadKey: string;
}

export interface WfmServiceGoalImpact {
  /**
   * The maximum allowed percent decrease from the configured goal
   */
  decreaseByPercent: number;
  /**
   * The maximum allowed percent increase from the configured goal
   */
  increaseByPercent: number;
}

export interface WfmServiceGoalImpactSettings {
  /**
   * Allowed abandon rate percent increase and decrease
   */
  abandonRate: WfmServiceGoalImpact;
  /**
   * Allowed average speed of answer percent increase and decrease
   */
  averageSpeedOfAnswer: WfmServiceGoalImpact;
  /**
   * Allowed service level percent increase and decrease
   */
  serviceLevel: WfmServiceGoalImpact;
}

export interface WfmTimeSpan {
  /**
   * The length of the time span from the start date in minutes
   */
  lengthMinutes: number;
  /**
   * Start date of the time span. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startDate: string;
}

export interface WfmUserEntityListing {
  entities?: UserReference[];
}

export interface WfmUserNotification {
  /**
   * An adherence explanation notification.  Only set if type == AdherenceExplanation
   * @readonly
   */
  adherenceExplanation?: AdherenceExplanationNotification;
  /**
   * Whether this notification is for an agent
   * @readonly
   */
  agentNotification?: boolean;
  /**
   * An alternative shift trade notification.  Only set if type == AlternativeShift
   * @readonly
   */
  alternativeShift?: AlternativeShiftNotification;
  /**
   * The immutable globally unique identifier for the object.
   */
  id: string;
  /**
   * Whether this notification has been marked "read"
   */
  markedAsRead: boolean;
  /**
   * The group ID of the notification (mutable, may change  on update)
   */
  mutableGroupId: string;
  /**
   * Other notification IDs in group.  This field is only populated in real-time notifications
   * @readonly
   */
  otherNotificationIdsInGroup?: string[];
  /**
   * A shift trade notification.  Only set if type == ShiftTrade
   * @readonly
   */
  shiftTrade?: ShiftTradeNotification;
  /**
   * A time off request notification.  Only set if type == TimeOffRequest
   * @readonly
   */
  timeOffRequest?: TimeOffRequestNotification;
  /**
   * The timestamp for this notification. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  timestamp?: string;
  /**
   * The type of this notification
   * Allowed values: AdherenceExplanation, ShiftTrade, TimeOffRequest, AlternativeShift
   * @readonly
   */
  type?: "AdherenceExplanation" | "ShiftTrade" | "TimeOffRequest" | "AlternativeShift";
}

export interface WfmVersionedEntityMetadata {
  /**
   * The user who created the associated entity, if available. The id may be 'System' if it was an automated process
   * @readonly
   */
  createdBy?: UserReference;
  /**
   * The date the associated entity was created, if available. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The date the associated entity was last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The user who last modified the associated entity. The id may be 'System' if it was an automated process
   * @readonly
   */
  modifiedBy?: UserReference;
  /**
   * The version of the associated entity.  Used to prevent conflicts on concurrent edits
   */
  version: number;
}

export interface WorkPlan {
  /**
   * Number of agents in this work plan
   */
  agentCount?: number;
  /**
   * Agents in this work plan
   */
  agents?: DeletableUserReference[];
  /**
   * Whether to constrain the maximum consecutive working days
   */
  constrainMaximumConsecutiveWorkingDays?: boolean;
  /**
   * Whether to constrain the maximum consecutive working weekends
   */
  constrainMaximumConsecutiveWorkingWeekends?: boolean;
  /**
   * Whether to constrain the maximum working weekends in the planning period
   */
  constrainMaximumWorkingWeekendsPerPlanningPeriod?: boolean;
  /**
   * Whether the minimum time between shifts constraint is enabled for this work plan
   */
  constrainMinimumTimeBetweenShifts?: boolean;
  /**
   * Whether paid time granularity is constrained for this work plan
   */
  constrainPaidTimeGranularity?: boolean;
  /**
   * Whether the weekly paid time constraint is enabled for this work plan
   */
  constrainWeeklyPaidTime?: boolean;
  /**
   * Whether the work plan is enabled for scheduling
   */
  enabled?: boolean;
  /**
   * Whether the weekly paid time constraint is flexible for this work plan
   */
  flexibleWeeklyPaidTime?: boolean;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The maximum number of consecutive days that agents assigned to this work plan are allowed to work. Used if constrainMaximumConsecutiveWorkingDays == true
   */
  maximumConsecutiveWorkingDays?: number;
  /**
   * The maximum number of consecutive weekends that agents who are assigned to this work plan are allowed to work
   */
  maximumConsecutiveWorkingWeekends?: number;
  /**
   * Maximum number days in a week allowed to be scheduled for this work plan
   */
  maximumDays?: number;
  /**
   * Maximum days off in the planning period
   */
  maximumDaysOffPerPlanningPeriod?: number;
  /**
   * Maximum paid minutes in the planning period
   */
  maximumPaidMinutesPerPlanningPeriod?: number;
  /**
   * Maximum working weekends in the planning period
   */
  maximumWorkingWeekendsPerPlanningPeriod?: number;
  /**
   * Version metadata for this work plan
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * Minimum amount of consecutive non working minutes per week that agents who are assigned this work plan are allowed to have off
   */
  minimumConsecutiveNonWorkingMinutesPerWeek?: number;
  /**
   * Minimum days off in the planning period
   */
  minimumDaysOffPerPlanningPeriod?: number;
  /**
   * Minimum paid minutes in the planning period
   */
  minimumPaidMinutesPerPlanningPeriod?: number;
  /**
   * The time period in minutes for the duration between the start times of two consecutive working days
   */
  minimumShiftStartDistanceMinutes?: number;
  /**
   * Minimum time between shifts in minutes defined in this work plan. Used if constrainMinimumTimeBetweenShifts == true
   */
  minimumTimeBetweenShiftsMinutes?: number;
  /**
   * The minimum number of days that agents assigned to a work plan must work per week
   */
  minimumWorkingDaysPerWeek?: number;
  name?: string;
  /**
   * Optional days to schedule for this work plan
   */
  optionalDays?: SetWrapperDayOfWeek;
  /**
   * Granularity in minutes allowed for shift paid time in this work plan. Used if constrainPaidTimeGranularity == true
   */
  paidTimeGranularityMinutes?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The length of the period over which the maximum shift start time variance is applied
   * Allowed values: Weekly, PlanningPeriod
   */
  shiftStartVariancePeriod?: "Weekly" | "PlanningPeriod";
  /**
   * This constraint ensures that an agent starts each workday within a user-defined time threshold
   * Allowed values: ShiftStart, ShiftStartAndPaidDuration
   */
  shiftStartVarianceType?: "ShiftStart" | "ShiftStartAndPaidDuration";
  /**
   * Variance in minutes among start times of shifts in this work plan
   */
  shiftStartVariances?: ListWrapperShiftStartVariance;
  /**
   * Shifts in this work plan
   */
  shifts?: WorkPlanShift[];
  /**
   * Whether the work plan is valid or not
   * @readonly
   */
  valid?: boolean;
  /**
   * Exact weekly paid time in minutes for this work plan. Used if flexibleWeeklyPaidTime == false
   */
  weeklyExactPaidMinutes?: number;
  /**
   * Maximum weekly paid time in minutes for this work plan. Used if flexibleWeeklyPaidTime == true
   */
  weeklyMaximumPaidMinutes?: number;
  /**
   * Minimum weekly paid time in minutes for this work plan. Used if flexibleWeeklyPaidTime == true
   */
  weeklyMinimumPaidMinutes?: number;
}

export interface WorkPlanActivity {
  /**
   * ID of the activity code associated with this activity
   */
  activityCodeId?: string;
  /**
   * Whether the activity duration is counted towards contiguous work time
   */
  countsAsContiguousWorkTime?: boolean;
  /**
   * Whether the activity is paid
   */
  countsAsPaidTime?: boolean;
  /**
   * If marked true for updating an existing activity, the activity will be permanently deleted
   */
  delete?: boolean;
  /**
   * Description of the activity
   */
  description?: string;
  /**
   * Earliest activity start in offset minutes relative to shift start time if startTimeIsRelativeToShiftStart == true else its based on midnight. Used if flexibleStartTime == true
   */
  earliestStartTimeMinutes?: number;
  /**
   * Exact activity start in offset minutes relative to shift start time if startTimeIsRelativeToShiftStart == true else its based on midnight. Used if flexibleStartTime == false
   */
  exactStartTimeMinutes?: number;
  /**
   * Whether the start time of the activity is flexible
   */
  flexibleStartTime?: boolean;
  /**
   * ID of the activity. This is required only for the case of updating an existing activity
   */
  id?: string;
  /**
   * Latest activity start in offset minutes relative to shift start time if startTimeIsRelativeToShiftStart == true else its based on midnight. Used if flexibleStartTime == true
   */
  latestStartTimeMinutes?: number;
  /**
   * Length of the activity in minutes
   */
  lengthMinutes?: number;
  /**
   * The maximum duration between shift item (e.g., break or meal) end and shift end in minutes
   */
  maximumLengthFromShiftEndMinutes?: number;
  /**
   * The minimum duration between shift item (e.g., break or meal) end and shift end in minutes
   */
  minimumLengthFromShiftEndMinutes?: number;
  /**
   * The minimum duration between shift start and shift item (e.g., break or meal) start in minutes
   */
  minimumLengthFromShiftStartMinutes?: number;
  /**
   * Increment in offset minutes that would contribute to different possible start times for the activity
   */
  startTimeIncrementMinutes?: number;
  /**
   * Whether the start time of the activity is relative to the start time of the shift it belongs to
   */
  startTimeIsRelativeToShiftStart?: boolean;
  /**
   * ID of the activity in the context of work plan validation
   */
  validationId?: string;
}

/**
 * Work plan bid response
 */
export interface WorkPlanBid {
  /**
   * The type of agent ranking selected for this bid
   * Allowed values: HireDate, Performance
   */
  agentRankingType: "HireDate" | "Performance";
  /**
   * The type of bid created
   * Allowed values: WorkPlanBid, ScheduleBid
   */
  bidType: "WorkPlanBid" | "ScheduleBid";
  /**
   * The bid end date. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  bidWindowEndDate: string;
  /**
   * The bid start date where agents start participate in work plan bidding. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  bidWindowStartDate: string;
  /**
   * The date when agents will be assigned to the new work plan. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  effectiveDate: string;
  /**
   * If true, all existing overrides, workplan rotations will be ended one day before effective date of this bid
   */
  endOverridesAndRotations: boolean;
  /**
   * The selected forecast in this work plan bid
   */
  forecast?: BuShortTermForecastWeekReference;
  /**
   * The ID of the work plan bid
   */
  id: string;
  /**
   * The meta data of this bid
   */
  metadata?: WorkPlanBidMetadata;
  /**
   * The name of the work plan bid
   */
  name: string;
  /**
   * The date the work plan bid published. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  publishedDate?: string;
  /**
   * Ranking tiebreaker
   * Allowed values: HireDate, Performance, Custom, RandomlyAssign
   */
  rankingTiebreakerType: "HireDate" | "Performance" | "Custom" | "RandomlyAssign";
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The state of the bid
   * Allowed values: Draft, Locked, Optimized, Scheduled, Open, Closed, Processed, Published
   */
  status: "Draft" | "Locked" | "Optimized" | "Scheduled" | "Open" | "Closed" | "Processed" | "Published";
  /**
   * The work plan fields visible to agents whenever work plan preferences are made
   */
  workPlanFieldsVisibleToAgents: string[];
}

export interface WorkPlanBidGroup {
  /**
   * The list of agents who participate in this bid group
   */
  agents: UserReference[];
  /**
   * The management unit this bid group belongs to
   */
  managementUnit: ManagementUnitReference;
  /**
   * The name of the work plan bid group
   */
  name: string;
  /**
   * The list of planning groups selected in this bid group
   */
  planningGroups: PlanningGroupReference[];
  /**
   * The list of work plans used in this bid group
   */
  workPlans: BidGroupWorkPlanResponse[];
}

export interface WorkPlanBidGroupCreate {
  /**
   * Agent IDs who participate in this bid group
   */
  agentIds: string[];
  /**
   * The management unit ID this bid group belongs to
   */
  managementUnitId: string;
  /**
   * The name of the work plan bid group
   */
  name: string;
  /**
   * The planning group IDs selected in this bid group
   */
  planningGroupIds: string[];
  /**
   * The list of work plans used in this bid group
   */
  workPlans: BidGroupWorkPlanRequest[];
}

export interface WorkPlanBidGroupResponse {
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The meta data of the bid group
   */
  metadata?: WorkPlanBidMetadata;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The work plan bid group
   */
  workPlanBidGroup?: WorkPlanBidGroup;
}

export interface WorkPlanBidGroupSummary {
  /**
   * The number of agents in this bid group
   */
  agentCount: number;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The management unit this bid group belongs to
   */
  managementUnit: ManagementUnitReference;
  /**
   * The name assigned to this bid group
   */
  name: string;
  /**
   * The number of planning groups in this bid group
   */
  planningGroupCount: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The number of work plans in this bid group
   */
  workPlanCount: number;
}

export interface WorkPlanBidGroupSummaryList {
  /**
   * List of work plan bid group summary
   */
  workPlanBidGroupSummaryList: WorkPlanBidGroupSummary[];
}

export interface WorkPlanBidGroupUpdate {
  /**
   * Agent IDs who participate in this bid group
   */
  agentIds?: ListWrapperString;
  /**
   * The management unit ID used for this work plan bid group
   */
  managementUnitId?: string;
  /**
   * The name of the work plan bid group
   */
  name?: string;
  /**
   * The planning group IDs selected in this bid group
   */
  planningGroupIds?: ListWrapperString;
  /**
   * The list of work plans used in this bid group
   */
  workPlans?: ListWrapperBidGroupWorkPlanRequest;
}

export interface WorkPlanBidListResponse {
  entities?: WorkPlanBid[];
}

export interface WorkPlanBidMetadata {
  /**
   * The user who created the associated entity
   */
  createdBy: UserReference;
  /**
   * The date the entity created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  createdDate: string;
  /**
   * The user who modified the entity. The id may be 'System' if it was an automated process
   */
  modifiedBy?: UserReference;
  /**
   * The entity last modified date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  modifiedDate?: string;
}

export interface WorkPlanBidRanks {
  /**
   * Custom agent ranking metric that some customers can use.
   */
  biddingTieBreaker?: string;
  /**
   * The globally unique identifier for the user.
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Work plan bidding agent performance ranking. The range of values is between 0 and 9999.
   */
  workPlanBiddingPerformance?: number;
}

export interface WorkPlanConfigurationViolationMessage {
  /**
   * Arguments of the message that provide information about the misconfigured value or the threshold that is exceeded by the misconfigured value
   */
  arguments?: WorkPlanValidationMessageArgument[];
  /**
   * Severity of the message. A message with Error severity indicates the scheduler won't be able to produce schedules and thus the work plan is invalid.
   * Allowed values: Information, Warning, Error
   */
  severity?: "Information" | "Warning" | "Error";
  /**
   * Type of configuration violation message for this work plan
   * Allowed values: ActivitiesOverlap, ActivityEndGreaterThanShiftStop, ActivityPaidTimeGreaterThanShiftPaidTime, ActivityStartBeforeShiftStart, ActivityStartGreaterThanEqualToShiftStop, ActivityStartIncrementMinutesNotDivisibleByScheduleIntervalMinutes, DailyExactPaidMinutes, DailyMaxTotalLessThanWeeklyMin, DailyMaxTotalLessThanWeeklyMinWithOptional, DailyMaxTotalLessThanWeeklyMinWithoutOptional, DailyMinTotalGreaterThanWeeklyMax, DailyMinTotalGreaterThanWeeklyMaxWithOptional, DailyMinTotalGreaterThanWeeklyMaxWithoutOptional, DailyRequiredDaysGreaterThanWeeklyMaxDays, DailyShiftHasNoDaysSelected, DailyShiftMaxPossibilitiesViolated, EarliestShiftStopIsTooLate, ExactPaidTimeNotDivisibleByGranularity, MaxConsecutiveWorkingDaysNoMoreThanDoubleMaxWorkingDaysPerWeek, MaxDaysOffPerPlanningPeriodNotCorrect, MaxPaidTimeIsMoreThanShiftLength, MaxPaidTimeNotDivisibleByGranularity, MaxPaidTimePerMonthlyPlanningPeriod, MaxPaidTimePerPlanningPeriod, MaxShifts, MinPaidTimeNotDivisibleByGranularity, MinPaidTimePerMonthlyPlanningPeriod, MinPaidTimePerPlanningPeriod, NoShifts, PaidTimeGreaterThanMaxWorkTime, PaidTimeLessThanMinWorkTime, PaidTimeNotMetByShiftStartStop, PlanningPeriodMaxWorkingWeekendsCannotBeMet, ShiftDaysSelectMoreThanMinWorkingDays, ShiftStopEarlierThanStart, ShiftMaxCountPerPlanningPeriodCannotBeMet, ShiftMinCountPerPlanningPeriodCannotBeMet, ShiftVarianceCannotBeMet, WeeklyExactPaidMinutes
   */
  type?: string;
}

export interface WorkPlanConstraintConflictMessage {
  /**
   * The arguments to the type of the message that can help clients resolve validation issues
   */
  arguments?: WorkPlanValidationMessageArgument[];
  /**
   * Type of constraint conflict that can be resolved by clients in order to generate agent schedules
   * Allowed values: UnknownFix, WithPotentialFixes
   */
  type?: "UnknownFix" | "WithPotentialFixes";
}

export interface WorkPlanConstraintMessage {
  /**
   * Arguments of the message that provide information about the constraint that is being conflicted with, such as the value of the constraint
   */
  arguments?: WorkPlanValidationMessageArgument[];
  /**
   * Type of the work plan constraint in this message
   * Allowed values: ActivityEarliestStartTimeMinutesFromMidnight, ActivityEarliestStartTimeMinutesFromShiftStart, ActivityLatestStartTimeMinutesFromMidnight, ActivityLatestStartTimeMinutesFromShiftStart, ActivityMaximumLengthFromShiftEndMinutes, ActivityMinimumLengthFromShiftEndMinutes, ActivityMinimumLengthFromShiftStartMinutes, ActivityStartTimeIncrementInMinutes, PlanningPeriodMaximumDaysOff, PlanningPeriodMaximumPaidTimeMinutes, PlanningPeriodMaximumWorkingWeekends, PlanningPeriodMinimumDaysOff, PlanningPeriodMinimumPaidTimeMinutes, ShiftDayOffRule, ShiftEarliestStartTimeMinutesFromMidnight, ShiftEarliestStopTimeMinutesFromMidnight, ShiftLatestStartTimeMinutesFromMidnight, ShiftLatestStopTimeMinutesFromMidnight, ShiftMaximumContiguousTimeMinutes, ShiftMaximumCountPerPlanningPeriod, ShiftMaximumPaidTimeMinutes, ShiftMinimumContiguousTimeMinutes, ShiftMinimumCountPerPlanningPeriod, ShiftMinimumPaidTimeMinutes, ShiftStartTimeIncrementInMinutes, ShiftStartVarianceMaximumVarianceMinutes, ShiftStartVariancePaidDuration, WorkPlanMaximumConsecutiveWorkingDays, WorkPlanMaximumConsecutiveWorkingWeekends, WorkPlanMaximumWeeklyPaidTimeMinutes, WorkPlanMaximumWorkingDaysPerWeek, WorkPlanMinimumConsecutiveNonWorkingTimePerWeekMinutes, WorkPlanMinimumInterShiftTimeMinutes, WorkPlanMinimumShiftStartDistanceMinutes, WorkPlanMinimumWeeklyPaidTimeMinutes, WorkPlanMinimumWorkingDaysPerWeek, WorkPlanOptionalDays, WorkPlanPaidTimeGranularityMinutes
   */
  type?: string;
}

export interface WorkPlanConstraintViolationMessage {
  /**
   * Arguments of the message that provide information about the constraint that is being conflicted with such as the value of the constraint.
   */
  arguments: UnavailableTimesViolationMessageArgument[];
  /**
   * Type of the work plan constraint in this message.
   * Allowed values: MinimumWeeklyWorkDays, MinimumWeeklyPaidTime, RequiredShift, MaximumDaysOffPerPlanningPeriod, MinimumPaidTimePerPlanningPeriod, MinimumShiftCountPerPlanningPeriod
   */
  type: "MinimumWeeklyWorkDays" | "MinimumWeeklyPaidTime" | "RequiredShift" | "MaximumDaysOffPerPlanningPeriod" | "MinimumPaidTimePerPlanningPeriod" | "MinimumShiftCountPerPlanningPeriod";
}

export interface WorkPlanConstraintsViolationMessage {
  /**
   * If type == 'ConstraintConflictWithPotentialFixes', messages for the set of conflicted work plan constraints. Each element indicates the message of potential fix to unavailable times to resolve work plan constraints
   */
  fixableConstraintsMessages: WorkPlanConstraintViolationMessage[];
  /**
   * Message for how to resolve a set of conflicted work plan constraints
   * Allowed values: ConstraintConflictWithPotentialFixes, ConstraintConflictUnknownFix
   */
  type: "ConstraintConflictWithPotentialFixes" | "ConstraintConflictUnknownFix";
}

export interface WorkPlanListItemResponse {
  /**
   * Number of agents in this work plan.  Populate with expand=agentCount
   */
  agentCount?: number;
  /**
   * Agents in this work plan. Populate with expand=details (defaults to empty list)
   */
  agents?: DeletableUserReference[];
  /**
   * Whether to constrain the maximum consecutive working days
   */
  constrainMaximumConsecutiveWorkingDays?: boolean;
  /**
   * Whether to constrain the maximum consecutive working weekends
   */
  constrainMaximumConsecutiveWorkingWeekends?: boolean;
  /**
   * Whether to constrain the maximum working weekends in the planning period
   */
  constrainMaximumWorkingWeekendsPerPlanningPeriod?: boolean;
  /**
   * Whether the minimum time between shifts constraint is enabled for this work plan
   */
  constrainMinimumTimeBetweenShifts?: boolean;
  /**
   * Whether paid time granularity is constrained for this work plan
   */
  constrainPaidTimeGranularity?: boolean;
  /**
   * Whether the weekly paid time constraint is enabled for this work plan
   */
  constrainWeeklyPaidTime?: boolean;
  /**
   * Whether the work plan is enabled for scheduling
   */
  enabled?: boolean;
  /**
   * Whether the weekly paid time constraint is flexible for this work plan
   */
  flexibleWeeklyPaidTime?: boolean;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The maximum number of consecutive days that agents assigned to this work plan are allowed to work. Used if constrainMaximumConsecutiveWorkingDays == true
   */
  maximumConsecutiveWorkingDays?: number;
  /**
   * The maximum number of consecutive weekends that agents who are assigned to this work plan are allowed to work
   */
  maximumConsecutiveWorkingWeekends?: number;
  /**
   * Maximum number days in a week allowed to be scheduled for this work plan
   */
  maximumDays?: number;
  /**
   * Maximum days off in the planning period
   */
  maximumDaysOffPerPlanningPeriod?: number;
  /**
   * Maximum paid minutes in the planning period
   */
  maximumPaidMinutesPerPlanningPeriod?: number;
  /**
   * Maximum working weekends in the planning period
   */
  maximumWorkingWeekendsPerPlanningPeriod?: number;
  /**
   * Version metadata for this work plan
   */
  metadata: WfmVersionedEntityMetadata;
  /**
   * Minimum amount of consecutive non working minutes per week that agents who are assigned this work plan are allowed to have off
   */
  minimumConsecutiveNonWorkingMinutesPerWeek?: number;
  /**
   * Minimum days off in the planning period
   */
  minimumDaysOffPerPlanningPeriod?: number;
  /**
   * Minimum paid minutes in the planning period
   */
  minimumPaidMinutesPerPlanningPeriod?: number;
  /**
   * The time period in minutes for the duration between the start times of two consecutive working days
   */
  minimumShiftStartDistanceMinutes?: number;
  /**
   * Minimum time between shifts in minutes defined in this work plan. Used if constrainMinimumTimeBetweenShifts == true
   */
  minimumTimeBetweenShiftsMinutes?: number;
  /**
   * The minimum number of days that agents assigned to a work plan must work per week
   */
  minimumWorkingDaysPerWeek?: number;
  name?: string;
  /**
   * Optional days to schedule for this work plan. Populate with expand=details
   */
  optionalDays?: SetWrapperDayOfWeek;
  /**
   * Granularity in minutes allowed for shift paid time in this work plan. Used if constrainPaidTimeGranularity == true
   */
  paidTimeGranularityMinutes?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The length of the period over which the maximum shift start time variance is applied
   * Allowed values: Weekly, PlanningPeriod
   */
  shiftStartVariancePeriod?: "Weekly" | "PlanningPeriod";
  /**
   * This constraint ensures that an agent starts each workday within a user-defined time threshold
   * Allowed values: ShiftStart, ShiftStartAndPaidDuration
   */
  shiftStartVarianceType?: "ShiftStart" | "ShiftStartAndPaidDuration";
  /**
   * Variance in minutes among start times of shifts in this work plan. Populate with expand=details
   */
  shiftStartVariances?: ListWrapperShiftStartVariance;
  /**
   * Shifts in this work plan. Populate with expand=details (defaults to empty list)
   */
  shifts?: WorkPlanShift[];
  /**
   * Whether the work plan is valid or not
   * @readonly
   */
  valid?: boolean;
  /**
   * Exact weekly paid time in minutes for this work plan. Used if flexibleWeeklyPaidTime == false
   */
  weeklyExactPaidMinutes?: number;
  /**
   * Maximum weekly paid time in minutes for this work plan. Used if flexibleWeeklyPaidTime == true
   */
  weeklyMaximumPaidMinutes?: number;
  /**
   * Minimum weekly paid time in minutes for this work plan. Used if flexibleWeeklyPaidTime == true
   */
  weeklyMinimumPaidMinutes?: number;
}

export interface WorkPlanListResponse {
  /**
   * URL from which to download the work plans. The downloaded data conforms to this same schema, except downloadUrl will be null
   */
  downloadUrl?: string;
  entities?: WorkPlanListItemResponse[];
}

export interface WorkPlanOverride {
  /**
   * The start date in yyyy-MM-dd format of the work plan override. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  startDate: string;
  /**
   * Number of weeks for the work plan override
   */
  weekCount: number;
  /**
   * The work plan reference associated with this override
   */
  workPlan: WorkPlanReference;
}

export interface WorkPlanOverrideListWrapperWorkPlanOverrideRequest {
  /**
   * if true, should delete all existing overrides for the agent and update the given overrides
   */
  deleteAll?: boolean;
  values?: WorkPlanOverrideRequest[];
}

export interface WorkPlanOverrideRequest {
  /**
   * The action to perform on work plan override, defaults to add
   * Allowed values: Add, Update, Delete
   */
  action?: "Add" | "Update" | "Delete";
  /**
   * The start date in yyyy-MM-dd format for the updated work plan. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  startDate: string;
  /**
   * The week count of the updated work plan, required if action is Add or Update
   */
  weekCount?: number;
  /**
   * The updated work plan id
   */
  workPlanId?: string;
}

export interface WorkPlanPatternRequest {
  /**
   * List of work plan IDs in order of rotation on a weekly basis. Values in the list cannot be null or empty
   */
  workPlanIds: string[];
}

export interface WorkPlanPatternResponse {
  /**
   * List of work plans in order of rotation on a weekly basis
   */
  workPlans?: WorkPlanReference[];
}

export interface WorkPlanReference {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The management unit to which this work plan belongs.  Nullable in some routes
   */
  managementUnit?: ManagementUnitReference;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface WorkPlanRotationAgentResponse {
  /**
   * The date range to which this agent is effective in the work plan rotation
   */
  dateRange?: DateRangeWithOptionalEnd;
  /**
   * Start position of the work plan in the pattern for this agent in the work plan rotation. Position value starts from 0
   */
  position?: number;
  /**
   * The user associated with this work plan rotation
   */
  user?: UserReference;
}

export interface WorkPlanRotationListResponse {
  entities?: WorkPlanRotationResponse[];
}

export interface WorkPlanRotationReference {
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface WorkPlanRotationResponse {
  /**
   * Number of agents in this work plan rotation
   */
  agentCount?: number;
  /**
   * Agents in this work plan rotation. Populate with expand=agents for GET WorkPlanRotationsList (defaults to empty list)
   */
  agents?: WorkPlanRotationAgentResponse[];
  /**
   * The date range to which this work plan rotation applies
   */
  dateRange?: DateRangeWithOptionalEnd;
  /**
   * Whether the work plan rotation is enabled for scheduling
   */
  enabled?: boolean;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * Version metadata for this work plan rotation
   */
  metadata?: WfmVersionedEntityMetadata;
  name?: string;
  /**
   * Pattern with ordered list of work plans that rotate on a weekly basis
   */
  pattern?: WorkPlanPatternResponse;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface WorkPlanShift {
  /**
   * Activities configured for this shift
   */
  activities?: WorkPlanActivity[];
  /**
   * Whether the contiguous time constraint for the shift is enabled
   */
  constrainContiguousWorkTime?: boolean;
  /**
   * Whether day off rule is enabled
   */
  constrainDayOff?: boolean;
  /**
   * Whether the earliest stop time constraint for the shift is enabled
   */
  constrainEarliestStopTime?: boolean;
  /**
   * Whether the latest stop time constraint for the shift is enabled
   */
  constrainLatestStopTime?: boolean;
  /**
   * Whether the latest stop time constraint for the shift is enabled.  Deprecated, use constrainLatestStopTime instead
   */
  constrainStopTime?: boolean;
  /**
   * The day off rule for agents to have next day off or previous day off. used if constrainDayOff = true
   * Allowed values: NextDayOff, PreviousDayOff
   */
  dayOffRule?: "NextDayOff" | "PreviousDayOff";
  /**
   * Days of the week applicable for this shift
   */
  days?: SetWrapperDayOfWeek;
  /**
   * If marked true for updating an existing shift, the shift will be permanently deleted
   */
  delete?: boolean;
  /**
   * Earliest start time of the shift defined as offset minutes from midnight. Used if flexibleStartTime == true
   */
  earliestStartTimeMinutesFromMidnight?: number;
  /**
   * This is the earliest time a shift can end
   */
  earliestStopTimeMinutesFromMidnight?: number;
  /**
   * Exact paid time in minutes configured for the shift. Used if flexiblePaidTime == false
   */
  exactPaidTimeMinutes?: number;
  /**
   * Exact start time of the shift defined as offset minutes from midnight. Used if flexibleStartTime == false
   */
  exactStartTimeMinutesFromMidnight?: number;
  /**
   * Whether the paid time setting for the shift is flexible
   */
  flexiblePaidTime?: boolean;
  /**
   * Whether the start time of the shift is flexible
   */
  flexibleStartTime?: boolean;
  /**
   * ID of the shift. This is required only for the case of updating an existing shift
   */
  id?: string;
  /**
   * Latest start time of the shift defined as offset minutes from midnight. Used if flexibleStartTime == true
   */
  latestStartTimeMinutesFromMidnight?: number;
  /**
   * Latest stop time of the shift defined as offset minutes from midnight. Used if constrainStopTime == true
   */
  latestStopTimeMinutesFromMidnight?: number;
  /**
   * Maximum contiguous time in minutes configured for the shift. Used if constrainContiguousWorkTime == true
   */
  maximumContiguousWorkTimeMinutes?: number;
  /**
   * Maximum paid time in minutes configured for the shift. Used if flexiblePaidTime == true
   */
  maximumPaidTimeMinutes?: number;
  /**
   * Minimum contiguous time in minutes configured for the shift. Used if constrainContiguousWorkTime == true
   */
  minimumContiguousWorkTimeMinutes?: number;
  /**
   * Minimum paid time in minutes configured for the shift. Used if flexiblePaidTime == true
   */
  minimumPaidTimeMinutes?: number;
  /**
   * Name of the shift
   */
  name: string;
  /**
   * Planning period constraints
   */
  planningPeriodConstraints?: PlanningPeriodShiftConstraints;
  /**
   * Increment in offset minutes that would contribute to different possible start times for the shift. Used if flexibleStartTime == true
   */
  startIncrementMinutes?: number;
  /**
   * ID of shift in the context of work plan validation
   */
  validationId?: string;
}

export interface WorkPlanValidationMessageArgument {
  /**
   * The type of the argument associated with violation messages
   * Allowed values: ActivityId, ActivityId2, ActivityPaidTimeMinutes, ActivityStartTimeMinutes, ActivityValidationId, ActivityValidationId2, ApplicableDays, Count, DailyPaidTimeMinutes, MaximumDays, MaxShiftCount, Minutes, PaidTimeGranularityMinutes, RequiredDays, ShiftId, ShiftPaidTimeMinutes, ShiftStartTimeMinutes, ShiftStopTimeMinutes, ShiftValidationId, WeeklyPaidTimeMinutes, Weeks, WorkTimeMinutes
   */
  type?: string;
  /**
   * The value of the argument
   */
  value?: string;
}

export interface WorkPlanValidationRequest {
  /**
   * Number of agents in this work plan
   */
  agentCount?: number;
  /**
   * Agents in this work plan
   */
  agents?: DeletableUserReference[];
  /**
   * Whether to constrain the maximum consecutive working days
   */
  constrainMaximumConsecutiveWorkingDays?: boolean;
  /**
   * Whether to constrain the maximum consecutive working weekends
   */
  constrainMaximumConsecutiveWorkingWeekends?: boolean;
  /**
   * Whether to constrain the maximum working weekends in the planning period
   */
  constrainMaximumWorkingWeekendsPerPlanningPeriod?: boolean;
  /**
   * Whether the minimum time between shifts constraint is enabled for this work plan
   */
  constrainMinimumTimeBetweenShifts?: boolean;
  /**
   * Whether paid time granularity is constrained for this work plan
   */
  constrainPaidTimeGranularity?: boolean;
  /**
   * Whether the weekly paid time constraint is enabled for this work plan
   */
  constrainWeeklyPaidTime?: boolean;
  /**
   * Whether the work plan is enabled for scheduling
   */
  enabled?: boolean;
  /**
   * Whether the weekly paid time constraint is flexible for this work plan
   */
  flexibleWeeklyPaidTime?: boolean;
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The maximum number of consecutive days that agents assigned to this work plan are allowed to work. Used if constrainMaximumConsecutiveWorkingDays == true
   */
  maximumConsecutiveWorkingDays?: number;
  /**
   * The maximum number of consecutive weekends that agents who are assigned to this work plan are allowed to work
   */
  maximumConsecutiveWorkingWeekends?: number;
  /**
   * Maximum number days in a week allowed to be scheduled for this work plan
   */
  maximumDays?: number;
  /**
   * Maximum days off in the planning period
   */
  maximumDaysOffPerPlanningPeriod?: number;
  /**
   * Maximum paid minutes in the planning period
   */
  maximumPaidMinutesPerPlanningPeriod?: number;
  /**
   * Maximum working weekends in the planning period
   */
  maximumWorkingWeekendsPerPlanningPeriod?: number;
  /**
   * Minimum amount of consecutive non working minutes per week that agents who are assigned this work plan are allowed to have off
   */
  minimumConsecutiveNonWorkingMinutesPerWeek?: number;
  /**
   * Minimum days off in the planning period
   */
  minimumDaysOffPerPlanningPeriod?: number;
  /**
   * Minimum paid minutes in the planning period
   */
  minimumPaidMinutesPerPlanningPeriod?: number;
  /**
   * The time period in minutes for the duration between the start times of two consecutive working days
   */
  minimumShiftStartDistanceMinutes?: number;
  /**
   * Minimum time between shifts in minutes defined in this work plan. Used if constrainMinimumTimeBetweenShifts == true
   */
  minimumTimeBetweenShiftsMinutes?: number;
  /**
   * The minimum number of days that agents assigned to a work plan must work per week
   */
  minimumWorkingDaysPerWeek?: number;
  name?: string;
  /**
   * Optional days to schedule for this work plan
   */
  optionalDays?: SetWrapperDayOfWeek;
  /**
   * Granularity in minutes allowed for shift paid time in this work plan. Used if constrainPaidTimeGranularity == true
   */
  paidTimeGranularityMinutes?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The length of the period over which the maximum shift start time variance is applied
   * Allowed values: Weekly, PlanningPeriod
   */
  shiftStartVariancePeriod?: "Weekly" | "PlanningPeriod";
  /**
   * This constraint ensures that an agent starts each workday within a user-defined time threshold
   * Allowed values: ShiftStart, ShiftStartAndPaidDuration
   */
  shiftStartVarianceType?: "ShiftStart" | "ShiftStartAndPaidDuration";
  /**
   * Variance in minutes among start times of shifts in this work plan
   */
  shiftStartVariances?: ListWrapperShiftStartVariance;
  /**
   * Shifts in this work plan
   */
  shifts?: WorkPlanShift[];
  /**
   * Whether the work plan is valid or not
   * @readonly
   */
  valid?: boolean;
  /**
   * Exact weekly paid time in minutes for this work plan. Used if flexibleWeeklyPaidTime == false
   */
  weeklyExactPaidMinutes?: number;
  /**
   * Maximum weekly paid time in minutes for this work plan. Used if flexibleWeeklyPaidTime == true
   */
  weeklyMaximumPaidMinutes?: number;
  /**
   * Minimum weekly paid time in minutes for this work plan. Used if flexibleWeeklyPaidTime == true
   */
  weeklyMinimumPaidMinutes?: number;
}

/** Options for {@link deleteWorkforcemanagementAdherenceAdjustment}. */
export interface deleteWorkforcemanagementAdherenceAdjustmentOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteWorkforcemanagementAdherenceAdjustment calls the DELETE /api/v2/workforcemanagement/adherence/adjustments/{adjustmentId} endpoint. Delete an adherence adjustment for the current user
 */
export declare function deleteWorkforcemanagementAdherenceAdjustment(
  client: GenesysPKCEClient,
  adjustmentId: string,
  options?: deleteWorkforcemanagementAdherenceAdjustmentOptions
): Promise<void>;

/** Options for {@link deleteWorkforcemanagementAgentAdherenceAdjustment}. */
export interface deleteWorkforcemanagementAgentAdherenceAdjustmentOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteWorkforcemanagementAgentAdherenceAdjustment calls the DELETE /api/v2/workforcemanagement/agents/{agentId}/adherence/adjustments/{adjustmentId} endpoint. Delete an adherence adjustment for the requested agent
 */
export declare function deleteWorkforcemanagementAgentAdherenceAdjustment(
  client: GenesysPKCEClient,
  agentId: string,
  adjustmentId: string,
  options?: deleteWorkforcemanagementAgentAdherenceAdjustmentOptions
): Promise<void>;

/** Options for {@link deleteWorkforcemanagementBusinessunit}. */
export interface deleteWorkforcemanagementBusinessunitOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteWorkforcemanagementBusinessunit calls the DELETE /api/v2/workforcemanagement/businessunits/{businessUnitId} endpoint. Delete business unit
 * 
 * A business unit cannot be deleted if it contains one or more management units
 */
export declare function deleteWorkforcemanagementBusinessunit(
  client: GenesysPKCEClient,
  businessUnitId: string,
  options?: deleteWorkforcemanagementBusinessunitOptions
): Promise<void>;

/** Options for {@link deleteWorkforcemanagementBusinessunitActivitycode}. */
export interface deleteWorkforcemanagementBusinessunitActivitycodeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteWorkforcemanagementBusinessunitActivitycode calls the DELETE /api/v2/workforcemanagement/businessunits/{businessUnitId}/activitycodes/{activityCodeId} endpoint. Deletes an activity code
 */
export declare function deleteWorkforcemanagementBusinessunitActivitycode(
  client: GenesysPKCEClient,
  businessUnitId: string,
  activityCodeId: string,
  options?: deleteWorkforcemanagementBusinessunitActivitycodeOptions
): Promise<void>;

/** Options for {@link deleteWorkforcemanagementBusinessunitAdherenceAdjustmentsBulk}. */
export interface deleteWorkforcemanagementBusinessunitAdherenceAdjustmentsBulkOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteWorkforcemanagementBusinessunitAdherenceAdjustmentsBulk calls the DELETE /api/v2/workforcemanagement/businessunits/{businessUnitId}/adherence/adjustments/bulk endpoint. Delete adherence adjustments in bulk for a business unit
 */
export declare function deleteWorkforcemanagementBusinessunitAdherenceAdjustmentsBulk(
  client: GenesysPKCEClient,
  businessUnitId: string,
  adjustmentIds: string[],
  options?: deleteWorkforcemanagementBusinessunitAdherenceAdjustmentsBulkOptions
): Promise<void>;

/** Options for {@link deleteWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncode}. */
export interface deleteWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncode calls the DELETE /api/v2/workforcemanagement/businessunits/{businessUnitId}/adherence/adjustments/reasoncodes/{reasonCodeId} endpoint. Delete an adherence adjustment reason code for a business unit
 */
export declare function deleteWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncode(
  client: GenesysPKCEClient,
  businessUnitId: string,
  reasonCodeId: string,
  options?: deleteWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodeOptions
): Promise<void>;

/** Options for {@link deleteWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodesBulk}. */
export interface deleteWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodesBulkOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodesBulk calls the DELETE /api/v2/workforcemanagement/businessunits/{businessUnitId}/adherence/adjustments/reasoncodes/bulk endpoint. Delete adherence adjustment reason codes in bulk for a business unit
 */
export declare function deleteWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodesBulk(
  client: GenesysPKCEClient,
  businessUnitId: string,
  ids: string[],
  options?: deleteWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodesBulkOptions
): Promise<void>;

/** Options for {@link deleteWorkforcemanagementBusinessunitCapacityplanStaffinggroupallocationshistory}. */
export interface deleteWorkforcemanagementBusinessunitCapacityplanStaffinggroupallocationshistoryOptions {
  /**
   * The date to delete records that are created on or before this date in yyyy-MM-dd format. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  beforeDateId?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteWorkforcemanagementBusinessunitCapacityplanStaffinggroupallocationshistory calls the DELETE /api/v2/workforcemanagement/businessunits/{businessUnitId}/capacityplans/{capacityPlanId}/staffinggroupallocationshistory endpoint. Delete staffing group allocations history created for a capacity plan before the given date
 */
export declare function deleteWorkforcemanagementBusinessunitCapacityplanStaffinggroupallocationshistory(
  client: GenesysPKCEClient,
  businessUnitId: string,
  capacityPlanId: string,
  options?: deleteWorkforcemanagementBusinessunitCapacityplanStaffinggroupallocationshistoryOptions
): Promise<void>;

/** Options for {@link deleteWorkforcemanagementBusinessunitPlanninggroup}. */
export interface deleteWorkforcemanagementBusinessunitPlanninggroupOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteWorkforcemanagementBusinessunitPlanninggroup calls the DELETE /api/v2/workforcemanagement/businessunits/{businessUnitId}/planninggroups/{planningGroupId} endpoint. Deletes the planning group
 */
export declare function deleteWorkforcemanagementBusinessunitPlanninggroup(
  client: GenesysPKCEClient,
  businessUnitId: string,
  planningGroupId: string,
  options?: deleteWorkforcemanagementBusinessunitPlanninggroupOptions
): Promise<void>;

/** Options for {@link deleteWorkforcemanagementBusinessunitSchedulebid}. */
export interface deleteWorkforcemanagementBusinessunitSchedulebidOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteWorkforcemanagementBusinessunitSchedulebid calls the DELETE /api/v2/workforcemanagement/businessunits/{businessUnitId}/schedulebids/{bidId} endpoint. Delete a schedule bid
 */
export declare function deleteWorkforcemanagementBusinessunitSchedulebid(
  client: GenesysPKCEClient,
  businessUnitId: string,
  bidId: string,
  options?: deleteWorkforcemanagementBusinessunitSchedulebidOptions
): Promise<void>;

/** Options for {@link deleteWorkforcemanagementBusinessunitSchedulebidGroup}. */
export interface deleteWorkforcemanagementBusinessunitSchedulebidGroupOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteWorkforcemanagementBusinessunitSchedulebidGroup calls the DELETE /api/v2/workforcemanagement/businessunits/{businessUnitId}/schedulebids/{bidId}/groups/{bidGroupId} endpoint. Delete a schedule bid group by bid group Id
 */
export declare function deleteWorkforcemanagementBusinessunitSchedulebidGroup(
  client: GenesysPKCEClient,
  businessUnitId: string,
  bidId: string,
  bidGroupId: string,
  options?: deleteWorkforcemanagementBusinessunitSchedulebidGroupOptions
): Promise<void>;

/** Options for {@link deleteWorkforcemanagementBusinessunitSchedulingRun}. */
export interface deleteWorkforcemanagementBusinessunitSchedulingRunOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteWorkforcemanagementBusinessunitSchedulingRun calls the DELETE /api/v2/workforcemanagement/businessunits/{businessUnitId}/scheduling/runs/{runId} endpoint. Cancel a scheduling run
 */
export declare function deleteWorkforcemanagementBusinessunitSchedulingRun(
  client: GenesysPKCEClient,
  businessUnitId: string,
  runId: string,
  options?: deleteWorkforcemanagementBusinessunitSchedulingRunOptions
): Promise<void>;

/** Options for {@link deleteWorkforcemanagementBusinessunitServicegoaltemplate}. */
export interface deleteWorkforcemanagementBusinessunitServicegoaltemplateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteWorkforcemanagementBusinessunitServicegoaltemplate calls the DELETE /api/v2/workforcemanagement/businessunits/{businessUnitId}/servicegoaltemplates/{serviceGoalTemplateId} endpoint. Delete a service goal template
 */
export declare function deleteWorkforcemanagementBusinessunitServicegoaltemplate(
  client: GenesysPKCEClient,
  businessUnitId: string,
  serviceGoalTemplateId: string,
  options?: deleteWorkforcemanagementBusinessunitServicegoaltemplateOptions
): Promise<void>;

/** Options for {@link deleteWorkforcemanagementBusinessunitStaffinggroup}. */
export interface deleteWorkforcemanagementBusinessunitStaffinggroupOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteWorkforcemanagementBusinessunitStaffinggroup calls the DELETE /api/v2/workforcemanagement/businessunits/{businessUnitId}/staffinggroups/{staffingGroupId} endpoint. Deletes a staffing group
 */
export declare function deleteWorkforcemanagementBusinessunitStaffinggroup(
  client: GenesysPKCEClient,
  businessUnitId: string,
  staffingGroupId: string,
  options?: deleteWorkforcemanagementBusinessunitStaffinggroupOptions
): Promise<void>;

/** Options for {@link deleteWorkforcemanagementBusinessunitTimeofflimit}. */
export interface deleteWorkforcemanagementBusinessunitTimeofflimitOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteWorkforcemanagementBusinessunitTimeofflimit calls the DELETE /api/v2/workforcemanagement/businessunits/{businessUnitId}/timeofflimits/{timeOffLimitId} endpoint. Deletes a time-off limit object
 */
export declare function deleteWorkforcemanagementBusinessunitTimeofflimit(
  client: GenesysPKCEClient,
  businessUnitId: string,
  timeOffLimitId: string,
  options?: deleteWorkforcemanagementBusinessunitTimeofflimitOptions
): Promise<void>;

/** Options for {@link deleteWorkforcemanagementBusinessunitTimeoffplan}. */
export interface deleteWorkforcemanagementBusinessunitTimeoffplanOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteWorkforcemanagementBusinessunitTimeoffplan calls the DELETE /api/v2/workforcemanagement/businessunits/{businessUnitId}/timeoffplans/{timeOffPlanId} endpoint. Deletes a time-off plan
 */
export declare function deleteWorkforcemanagementBusinessunitTimeoffplan(
  client: GenesysPKCEClient,
  businessUnitId: string,
  timeOffPlanId: string,
  options?: deleteWorkforcemanagementBusinessunitTimeoffplanOptions
): Promise<void>;

/** Options for {@link deleteWorkforcemanagementBusinessunitWeekSchedule}. */
export interface deleteWorkforcemanagementBusinessunitWeekScheduleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteWorkforcemanagementBusinessunitWeekSchedule calls the DELETE /api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekId}/schedules/{scheduleId} endpoint. Delete a schedule
 */
export declare function deleteWorkforcemanagementBusinessunitWeekSchedule(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekId: string,
  scheduleId: string,
  options?: deleteWorkforcemanagementBusinessunitWeekScheduleOptions
): Promise<BuAsyncScheduleResponse>;

/** Options for {@link deleteWorkforcemanagementBusinessunitWeekShorttermforecast}. */
export interface deleteWorkforcemanagementBusinessunitWeekShorttermforecastOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteWorkforcemanagementBusinessunitWeekShorttermforecast calls the DELETE /api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekDateId}/shorttermforecasts/{forecastId} endpoint. Delete a short term forecast
 * 
 * Must not be tied to any schedules
 */
export declare function deleteWorkforcemanagementBusinessunitWeekShorttermforecast(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekDateId: string,
  forecastId: string,
  options?: deleteWorkforcemanagementBusinessunitWeekShorttermforecastOptions
): Promise<void>;

/** Options for {@link deleteWorkforcemanagementBusinessunitWorkplanbid}. */
export interface deleteWorkforcemanagementBusinessunitWorkplanbidOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteWorkforcemanagementBusinessunitWorkplanbid calls the DELETE /api/v2/workforcemanagement/businessunits/{businessUnitId}/workplanbids/{bidId} endpoint. Delete a work plan bid
 */
export declare function deleteWorkforcemanagementBusinessunitWorkplanbid(
  client: GenesysPKCEClient,
  businessUnitId: string,
  bidId: string,
  options?: deleteWorkforcemanagementBusinessunitWorkplanbidOptions
): Promise<void>;

/** Options for {@link deleteWorkforcemanagementBusinessunitWorkplanbidGroup}. */
export interface deleteWorkforcemanagementBusinessunitWorkplanbidGroupOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteWorkforcemanagementBusinessunitWorkplanbidGroup calls the DELETE /api/v2/workforcemanagement/businessunits/{businessUnitId}/workplanbids/{bidId}/groups/{bidGroupId} endpoint. Delete a bid group by bid group Id
 */
export declare function deleteWorkforcemanagementBusinessunitWorkplanbidGroup(
  client: GenesysPKCEClient,
  businessUnitId: string,
  bidId: string,
  bidGroupId: string,
  options?: deleteWorkforcemanagementBusinessunitWorkplanbidGroupOptions
): Promise<void>;

/** Options for {@link deleteWorkforcemanagementCalendarUrlIcs}. */
export interface deleteWorkforcemanagementCalendarUrlIcsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteWorkforcemanagementCalendarUrlIcs calls the DELETE /api/v2/workforcemanagement/calendar/url/ics endpoint. Disable generated calendar link for the current user
 */
export declare function deleteWorkforcemanagementCalendarUrlIcs(
  client: GenesysPKCEClient,
  options?: deleteWorkforcemanagementCalendarUrlIcsOptions
): Promise<void>;

/** Options for {@link deleteWorkforcemanagementManagementunit}. */
export interface deleteWorkforcemanagementManagementunitOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteWorkforcemanagementManagementunit calls the DELETE /api/v2/workforcemanagement/managementunits/{managementUnitId} endpoint. Delete management unit
 */
export declare function deleteWorkforcemanagementManagementunit(
  client: GenesysPKCEClient,
  managementUnitId: string,
  options?: deleteWorkforcemanagementManagementunitOptions
): Promise<void>;

/** Options for {@link deleteWorkforcemanagementManagementunitTimeofflimit}. */
export interface deleteWorkforcemanagementManagementunitTimeofflimitOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteWorkforcemanagementManagementunitTimeofflimit calls the DELETE /api/v2/workforcemanagement/managementunits/{managementUnitId}/timeofflimits/{timeOffLimitId} endpoint. Deletes a time off limit object. Deprecated: Use /api/v2/workforcemanagement/businessunits/{businessUnitId}/timeofflimits/{timeOffLimitId} instead
 * @deprecated
 */
export declare function deleteWorkforcemanagementManagementunitTimeofflimit(
  client: GenesysPKCEClient,
  managementUnitId: string,
  timeOffLimitId: string,
  options?: deleteWorkforcemanagementManagementunitTimeofflimitOptions
): Promise<void>;

/** Options for {@link deleteWorkforcemanagementManagementunitTimeoffplan}. */
export interface deleteWorkforcemanagementManagementunitTimeoffplanOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteWorkforcemanagementManagementunitTimeoffplan calls the DELETE /api/v2/workforcemanagement/managementunits/{managementUnitId}/timeoffplans/{timeOffPlanId} endpoint. Deletes a time off plan. Deprecated: Use /api/v2/workforcemanagement/businessunits/{businessUnitId}/timeoffplans/{timeOffPlanId} instead
 * @deprecated
 */
export declare function deleteWorkforcemanagementManagementunitTimeoffplan(
  client: GenesysPKCEClient,
  managementUnitId: string,
  timeOffPlanId: string,
  options?: deleteWorkforcemanagementManagementunitTimeoffplanOptions
): Promise<void>;

/** Options for {@link deleteWorkforcemanagementManagementunitWorkplan}. */
export interface deleteWorkforcemanagementManagementunitWorkplanOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteWorkforcemanagementManagementunitWorkplan calls the DELETE /api/v2/workforcemanagement/managementunits/{managementUnitId}/workplans/{workPlanId} endpoint. Delete a work plan
 */
export declare function deleteWorkforcemanagementManagementunitWorkplan(
  client: GenesysPKCEClient,
  managementUnitId: string,
  workPlanId: string,
  options?: deleteWorkforcemanagementManagementunitWorkplanOptions
): Promise<void>;

/** Options for {@link deleteWorkforcemanagementManagementunitWorkplanrotation}. */
export interface deleteWorkforcemanagementManagementunitWorkplanrotationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteWorkforcemanagementManagementunitWorkplanrotation calls the DELETE /api/v2/workforcemanagement/managementunits/{managementUnitId}/workplanrotations/{workPlanRotationId} endpoint. Delete a work plan rotation
 */
export declare function deleteWorkforcemanagementManagementunitWorkplanrotation(
  client: GenesysPKCEClient,
  managementUnitId: string,
  workPlanRotationId: string,
  options?: deleteWorkforcemanagementManagementunitWorkplanrotationOptions
): Promise<void>;

/** Options for {@link getWorkforcemanagementAdherence}. */
export interface getWorkforcemanagementAdherenceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementAdherence calls the GET /api/v2/workforcemanagement/adherence endpoint. Get a list of UserScheduleAdherence records for the requested users
 */
export declare function getWorkforcemanagementAdherence(
  client: GenesysPKCEClient,
  userId: string[],
  options?: getWorkforcemanagementAdherenceOptions
): Promise<UserScheduleAdherence[]>;

/** Options for {@link getWorkforcemanagementAdherenceAdjustment}. */
export interface getWorkforcemanagementAdherenceAdjustmentOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementAdherenceAdjustment calls the GET /api/v2/workforcemanagement/adherence/adjustments/{adjustmentId} endpoint. Get an adherence adjustment for the current user
 */
export declare function getWorkforcemanagementAdherenceAdjustment(
  client: GenesysPKCEClient,
  adjustmentId: string,
  options?: getWorkforcemanagementAdherenceAdjustmentOptions
): Promise<CurrentAgentAdherenceAdjustment>;

/** Options for {@link getWorkforcemanagementAdherenceExplanation}. */
export interface getWorkforcemanagementAdherenceExplanationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementAdherenceExplanation calls the GET /api/v2/workforcemanagement/adherence/explanations/{explanationId} endpoint. Get an adherence explanation for the current user
 */
export declare function getWorkforcemanagementAdherenceExplanation(
  client: GenesysPKCEClient,
  explanationId: string,
  options?: getWorkforcemanagementAdherenceExplanationOptions
): Promise<AdherenceExplanationResponse>;

/** Options for {@link getWorkforcemanagementAdherenceExplanationsJob}. */
export interface getWorkforcemanagementAdherenceExplanationsJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementAdherenceExplanationsJob calls the GET /api/v2/workforcemanagement/adherence/explanations/jobs/{jobId} endpoint. Query the status of an adherence explanation operation. Only the user who started the operation can query the status
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 */
export declare function getWorkforcemanagementAdherenceExplanationsJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getWorkforcemanagementAdherenceExplanationsJobOptions
): Promise<AdherenceExplanationJob>;

/** Options for {@link getWorkforcemanagementAdherenceHistoricalBulkJob}. */
export interface getWorkforcemanagementAdherenceHistoricalBulkJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementAdherenceHistoricalBulkJob calls the GET /api/v2/workforcemanagement/adherence/historical/bulk/jobs/{jobId} endpoint. Request to fetch the status of the historical adherence bulk job. Only the user who started the operation can query the status
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 */
export declare function getWorkforcemanagementAdherenceHistoricalBulkJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getWorkforcemanagementAdherenceHistoricalBulkJobOptions
): Promise<WfmHistoricalAdherenceBulkResponse>;

/** Options for {@link getWorkforcemanagementAdherenceHistoricalJob}. */
export interface getWorkforcemanagementAdherenceHistoricalJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementAdherenceHistoricalJob calls the GET /api/v2/workforcemanagement/adherence/historical/jobs/{jobId} endpoint. Query the status of a historical adherence request operation. Only the user who started the operation can query the status
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 */
export declare function getWorkforcemanagementAdherenceHistoricalJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getWorkforcemanagementAdherenceHistoricalJobOptions
): Promise<WfmHistoricalAdherenceResponse>;

/** Options for {@link getWorkforcemanagementAgentAdherenceAdjustment}. */
export interface getWorkforcemanagementAgentAdherenceAdjustmentOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementAgentAdherenceAdjustment calls the GET /api/v2/workforcemanagement/agents/{agentId}/adherence/adjustments/{adjustmentId} endpoint. Get an adherence adjustment for the requested agent
 */
export declare function getWorkforcemanagementAgentAdherenceAdjustment(
  client: GenesysPKCEClient,
  agentId: string,
  adjustmentId: string,
  options?: getWorkforcemanagementAgentAdherenceAdjustmentOptions
): Promise<AdherenceAdjustment>;

/** Options for {@link getWorkforcemanagementAgentAdherenceExplanation}. */
export interface getWorkforcemanagementAgentAdherenceExplanationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementAgentAdherenceExplanation calls the GET /api/v2/workforcemanagement/agents/{agentId}/adherence/explanations/{explanationId} endpoint. Get an adherence explanation
 */
export declare function getWorkforcemanagementAgentAdherenceExplanation(
  client: GenesysPKCEClient,
  agentId: string,
  explanationId: string,
  options?: getWorkforcemanagementAgentAdherenceExplanationOptions
): Promise<AdherenceExplanationResponse>;

/** Options for {@link getWorkforcemanagementAgentManagementunit}. */
export interface getWorkforcemanagementAgentManagementunitOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementAgentManagementunit calls the GET /api/v2/workforcemanagement/agents/{agentId}/managementunit endpoint. Get the management unit to which the agent belongs
 */
export declare function getWorkforcemanagementAgentManagementunit(
  client: GenesysPKCEClient,
  agentId: string,
  options?: getWorkforcemanagementAgentManagementunitOptions
): Promise<AgentManagementUnitReference>;

/** Options for {@link getWorkforcemanagementAgentsMeAdherenceHistoricalJob}. */
export interface getWorkforcemanagementAgentsMeAdherenceHistoricalJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementAgentsMeAdherenceHistoricalJob calls the GET /api/v2/workforcemanagement/agents/me/adherence/historical/jobs/{jobId} endpoint. Request to fetch the status of the agent adherence job. Only the user who started the operation can query the status
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 */
export declare function getWorkforcemanagementAgentsMeAdherenceHistoricalJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getWorkforcemanagementAgentsMeAdherenceHistoricalJobOptions
): Promise<WfmAgentHistoricalAdherenceResponse>;

/** Options for {@link getWorkforcemanagementAgentsMeManagementunit}. */
export interface getWorkforcemanagementAgentsMeManagementunitOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementAgentsMeManagementunit calls the GET /api/v2/workforcemanagement/agents/me/managementunit endpoint. Get the management unit to which the currently logged in agent belongs
 */
export declare function getWorkforcemanagementAgentsMeManagementunit(
  client: GenesysPKCEClient,
  options?: getWorkforcemanagementAgentsMeManagementunitOptions
): Promise<AgentManagementUnitReference>;

/** Options for {@link getWorkforcemanagementAlternativeshiftsOffersJob}. */
export interface getWorkforcemanagementAlternativeshiftsOffersJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementAlternativeshiftsOffersJob calls the GET /api/v2/workforcemanagement/alternativeshifts/offers/jobs/{jobId} endpoint. Query the status of an alternative shift offers operation. Only the user who started the operation can query the status
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 */
export declare function getWorkforcemanagementAlternativeshiftsOffersJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getWorkforcemanagementAlternativeshiftsOffersJobOptions
): Promise<AlternativeShiftJobResponse>;

/** Options for {@link getWorkforcemanagementAlternativeshiftsOffersSearchJob}. */
export interface getWorkforcemanagementAlternativeshiftsOffersSearchJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementAlternativeshiftsOffersSearchJob calls the GET /api/v2/workforcemanagement/alternativeshifts/offers/search/jobs/{jobId} endpoint. Query the status of an alternative shift search offers operation. Only the user who started the operation can query the status
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 */
export declare function getWorkforcemanagementAlternativeshiftsOffersSearchJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getWorkforcemanagementAlternativeshiftsOffersSearchJobOptions
): Promise<AlternativeShiftJobResponse>;

/** Options for {@link getWorkforcemanagementAlternativeshiftsSettings}. */
export interface getWorkforcemanagementAlternativeshiftsSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementAlternativeshiftsSettings calls the GET /api/v2/workforcemanagement/alternativeshifts/settings endpoint. Get alternative shifts settings from the current logged in agent’s business unit
 */
export declare function getWorkforcemanagementAlternativeshiftsSettings(
  client: GenesysPKCEClient,
  options?: getWorkforcemanagementAlternativeshiftsSettingsOptions
): Promise<AlternativeShiftBuSettingsResponse>;

/** Options for {@link getWorkforcemanagementAlternativeshiftsTrade}. */
export interface getWorkforcemanagementAlternativeshiftsTradeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementAlternativeshiftsTrade calls the GET /api/v2/workforcemanagement/alternativeshifts/trades/{tradeId} endpoint. Get my alternative shift trade by trade ID
 */
export declare function getWorkforcemanagementAlternativeshiftsTrade(
  client: GenesysPKCEClient,
  tradeId: string,
  options?: getWorkforcemanagementAlternativeshiftsTradeOptions
): Promise<AlternativeShiftTradeResponse>;

/** Options for {@link getWorkforcemanagementAlternativeshiftsTrades}. */
export interface getWorkforcemanagementAlternativeshiftsTradesOptions {
  /**
   * Force the result of this operation to be sent asynchronously via notification.  For testing/app development purposes
   */
  forceAsync?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementAlternativeshiftsTrades calls the GET /api/v2/workforcemanagement/alternativeshifts/trades endpoint. Get a list of my alternative shifts trades
 */
export declare function getWorkforcemanagementAlternativeshiftsTrades(
  client: GenesysPKCEClient,
  options?: getWorkforcemanagementAlternativeshiftsTradesOptions
): Promise<ListAlternativeShiftTradesResponse>;

/** Options for {@link getWorkforcemanagementAlternativeshiftsTradesJob}. */
export interface getWorkforcemanagementAlternativeshiftsTradesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementAlternativeshiftsTradesJob calls the GET /api/v2/workforcemanagement/alternativeshifts/trades/jobs/{jobId} endpoint. Query the status of an alternative shift trades operation. Only the user who started the operation can query the status
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 */
export declare function getWorkforcemanagementAlternativeshiftsTradesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getWorkforcemanagementAlternativeshiftsTradesJobOptions
): Promise<AlternativeShiftJobResponse>;

/** Options for {@link getWorkforcemanagementAlternativeshiftsTradesStateJob}. */
export interface getWorkforcemanagementAlternativeshiftsTradesStateJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementAlternativeshiftsTradesStateJob calls the GET /api/v2/workforcemanagement/alternativeshifts/trades/state/jobs/{jobId} endpoint. Query the status of an alternative shift trade state operation. Only the user who started the operation can query the status
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 */
export declare function getWorkforcemanagementAlternativeshiftsTradesStateJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getWorkforcemanagementAlternativeshiftsTradesStateJobOptions
): Promise<AlternativeShiftJobResponse>;

/** Options for {@link getWorkforcemanagementBusinessunit}. */
export interface getWorkforcemanagementBusinessunitOptions {
  /**
   * Include to access additional data on the business unit
   * Allowed values: settings, settings.timeZone, settings.startDayOfWeek, settings.shortTermForecasting, settings.scheduling, settings.notifications.scheduling, settings.learning, settings.coaching
   */
  expand?: ("settings" | "settings.timeZone" | "settings.startDayOfWeek" | "settings.shortTermForecasting" | "settings.scheduling" | "settings.notifications.scheduling" | "settings.learning" | "settings.coaching")[];
  /**
   * Whether to include scheduling default message severities
   */
  includeSchedulingDefaultMessageSeverities?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunit calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId} endpoint. Get business unit
 * 
 * Expanding "settings" will retrieve all settings.  All other expands will retrieve only the requested settings field(s).
 */
export declare function getWorkforcemanagementBusinessunit(
  client: GenesysPKCEClient,
  businessUnitId: string,
  options?: getWorkforcemanagementBusinessunitOptions
): Promise<BusinessUnitResponse>;

/** Options for {@link getWorkforcemanagementBusinessunitActivitycode}. */
export interface getWorkforcemanagementBusinessunitActivitycodeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitActivitycode calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/activitycodes/{activityCodeId} endpoint. Get an activity code
 */
export declare function getWorkforcemanagementBusinessunitActivitycode(
  client: GenesysPKCEClient,
  businessUnitId: string,
  activityCodeId: string,
  options?: getWorkforcemanagementBusinessunitActivitycodeOptions
): Promise<BusinessUnitActivityCode>;

/** Options for {@link getWorkforcemanagementBusinessunitActivitycodes}. */
export interface getWorkforcemanagementBusinessunitActivitycodesOptions {
  /**
   * Force the result of this operation to be sent via download service. For testing/app development purposes
   */
  forceDownloadService?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitActivitycodes calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/activitycodes endpoint. Get activity codes
 */
export declare function getWorkforcemanagementBusinessunitActivitycodes(
  client: GenesysPKCEClient,
  businessUnitId: string,
  options?: getWorkforcemanagementBusinessunitActivitycodesOptions
): Promise<BusinessUnitActivityCodeListing>;

/** Options for {@link getWorkforcemanagementBusinessunitActivityplan}. */
export interface getWorkforcemanagementBusinessunitActivityplanOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitActivityplan calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/activityplans/{activityPlanId} endpoint. Get an activity plan
 */
export declare function getWorkforcemanagementBusinessunitActivityplan(
  client: GenesysPKCEClient,
  businessUnitId: string,
  activityPlanId: string,
  options?: getWorkforcemanagementBusinessunitActivityplanOptions
): Promise<ActivityPlanResponse>;

/** Options for {@link getWorkforcemanagementBusinessunitActivityplanDeletionsJob}. */
export interface getWorkforcemanagementBusinessunitActivityplanDeletionsJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitActivityplanDeletionsJob calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/activityplans/{activityPlanId}/deletions/jobs/{jobId} endpoint. Gets an activity plan deletion job
 */
export declare function getWorkforcemanagementBusinessunitActivityplanDeletionsJob(
  client: GenesysPKCEClient,
  businessUnitId: string,
  activityPlanId: string,
  jobId: string,
  options?: getWorkforcemanagementBusinessunitActivityplanDeletionsJobOptions
): Promise<ActivityPlanJobResponse>;

/** Options for {@link getWorkforcemanagementBusinessunitActivityplanJobs}. */
export interface getWorkforcemanagementBusinessunitActivityplanJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitActivityplanJobs calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/activityplans/{activityPlanId}/jobs endpoint. Gets the latest job for an activity plan in the business unit
 */
export declare function getWorkforcemanagementBusinessunitActivityplanJobs(
  client: GenesysPKCEClient,
  businessUnitId: string,
  activityPlanId: string,
  options?: getWorkforcemanagementBusinessunitActivityplanJobsOptions
): Promise<ActivityPlanJobResponse>;

/** Options for {@link getWorkforcemanagementBusinessunitActivityplanOccurrence}. */
export interface getWorkforcemanagementBusinessunitActivityplanOccurrenceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitActivityplanOccurrence calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/activityplans/{activityPlanId}/occurrences/{occurrenceId} endpoint. Get a specific occurrence for the activity plan
 */
export declare function getWorkforcemanagementBusinessunitActivityplanOccurrence(
  client: GenesysPKCEClient,
  businessUnitId: string,
  activityPlanId: string,
  occurrenceId: string,
  options?: getWorkforcemanagementBusinessunitActivityplanOccurrenceOptions
): Promise<ActivityPlanOccurrenceResponse>;

/** Options for {@link getWorkforcemanagementBusinessunitActivityplanOccurrenceDeletionsJob}. */
export interface getWorkforcemanagementBusinessunitActivityplanOccurrenceDeletionsJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitActivityplanOccurrenceDeletionsJob calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/activityplans/{activityPlanId}/occurrences/{occurrenceId}/deletions/jobs/{jobId} endpoint. Gets an occurrence deletion job
 */
export declare function getWorkforcemanagementBusinessunitActivityplanOccurrenceDeletionsJob(
  client: GenesysPKCEClient,
  businessUnitId: string,
  activityPlanId: string,
  occurrenceId: string,
  jobId: string,
  options?: getWorkforcemanagementBusinessunitActivityplanOccurrenceDeletionsJobOptions
): Promise<ActivityPlanJobResponse>;

/** Options for {@link getWorkforcemanagementBusinessunitActivityplanOccurrenceSessionUsersDeletionsJob}. */
export interface getWorkforcemanagementBusinessunitActivityplanOccurrenceSessionUsersDeletionsJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitActivityplanOccurrenceSessionUsersDeletionsJob calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/activityplans/{activityPlanId}/occurrences/{occurrenceId}/sessions/{sessionId}/users/deletions/jobs/{jobId} endpoint. Gets a session users deletion job
 */
export declare function getWorkforcemanagementBusinessunitActivityplanOccurrenceSessionUsersDeletionsJob(
  client: GenesysPKCEClient,
  businessUnitId: string,
  activityPlanId: string,
  occurrenceId: string,
  sessionId: string,
  jobId: string,
  options?: getWorkforcemanagementBusinessunitActivityplanOccurrenceSessionUsersDeletionsJobOptions
): Promise<ActivityPlanJobResponse>;

/** Options for {@link getWorkforcemanagementBusinessunitActivityplanOccurrenceSessionsDeletionsJob}. */
export interface getWorkforcemanagementBusinessunitActivityplanOccurrenceSessionsDeletionsJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitActivityplanOccurrenceSessionsDeletionsJob calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/activityplans/{activityPlanId}/occurrences/{occurrenceId}/sessions/deletions/jobs/{jobId} endpoint. Gets an activity plan sessions deletion job
 */
export declare function getWorkforcemanagementBusinessunitActivityplanOccurrenceSessionsDeletionsJob(
  client: GenesysPKCEClient,
  businessUnitId: string,
  activityPlanId: string,
  occurrenceId: string,
  jobId: string,
  options?: getWorkforcemanagementBusinessunitActivityplanOccurrenceSessionsDeletionsJobOptions
): Promise<ActivityPlanJobResponse>;

/** Options for {@link getWorkforcemanagementBusinessunitActivityplanOccurrences}. */
export interface getWorkforcemanagementBusinessunitActivityplanOccurrencesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitActivityplanOccurrences calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/activityplans/{activityPlanId}/occurrences endpoint. Get all occurrences for an activity plan
 */
export declare function getWorkforcemanagementBusinessunitActivityplanOccurrences(
  client: GenesysPKCEClient,
  businessUnitId: string,
  activityPlanId: string,
  options?: getWorkforcemanagementBusinessunitActivityplanOccurrencesOptions
): Promise<ActivityPlanOccurrenceListing>;

/** Options for {@link getWorkforcemanagementBusinessunitActivityplanOccurrencesDeletionsJob}. */
export interface getWorkforcemanagementBusinessunitActivityplanOccurrencesDeletionsJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitActivityplanOccurrencesDeletionsJob calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/activityplans/{activityPlanId}/occurrences/deletions/jobs/{jobId} endpoint. Gets an occurrences deletion job
 */
export declare function getWorkforcemanagementBusinessunitActivityplanOccurrencesDeletionsJob(
  client: GenesysPKCEClient,
  businessUnitId: string,
  activityPlanId: string,
  jobId: string,
  options?: getWorkforcemanagementBusinessunitActivityplanOccurrencesDeletionsJobOptions
): Promise<ActivityPlanJobResponse>;

/** Options for {@link getWorkforcemanagementBusinessunitActivityplanRunsJob}. */
export interface getWorkforcemanagementBusinessunitActivityplanRunsJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitActivityplanRunsJob calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/activityplans/{activityPlanId}/runs/jobs/{jobId} endpoint. Gets an activity plan run job
 */
export declare function getWorkforcemanagementBusinessunitActivityplanRunsJob(
  client: GenesysPKCEClient,
  businessUnitId: string,
  activityPlanId: string,
  jobId: string,
  options?: getWorkforcemanagementBusinessunitActivityplanRunsJobOptions
): Promise<ActivityPlanJobResponse>;

/** Options for {@link getWorkforcemanagementBusinessunitActivityplans}. */
export interface getWorkforcemanagementBusinessunitActivityplansOptions {
  /**
   * Optionally filter by activity plan state
   * Allowed values: Active, Inactive
   */
  state?: "Active" | "Inactive";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitActivityplans calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/activityplans endpoint. Get activity plans
 */
export declare function getWorkforcemanagementBusinessunitActivityplans(
  client: GenesysPKCEClient,
  businessUnitId: string,
  options?: getWorkforcemanagementBusinessunitActivityplansOptions
): Promise<ActivityPlanListing>;

/** Options for {@link getWorkforcemanagementBusinessunitActivityplansJobs}. */
export interface getWorkforcemanagementBusinessunitActivityplansJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitActivityplansJobs calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/activityplans/jobs endpoint. Gets the latest job for all activity plans in the business unit
 */
export declare function getWorkforcemanagementBusinessunitActivityplansJobs(
  client: GenesysPKCEClient,
  businessUnitId: string,
  options?: getWorkforcemanagementBusinessunitActivityplansJobsOptions
): Promise<ActivityPlanJobListing>;

/** Options for {@link getWorkforcemanagementBusinessunitAdherenceAdjustmentsBulk}. */
export interface getWorkforcemanagementBusinessunitAdherenceAdjustmentsBulkOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitAdherenceAdjustmentsBulk calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/adherence/adjustments/bulk endpoint. Get adherence adjustments in bulk by ID for a business unit
 */
export declare function getWorkforcemanagementBusinessunitAdherenceAdjustmentsBulk(
  client: GenesysPKCEClient,
  businessUnitId: string,
  adjustmentIds: string[],
  options?: getWorkforcemanagementBusinessunitAdherenceAdjustmentsBulkOptions
): Promise<AdherenceAdjustmentsListing>;

/** Options for {@link getWorkforcemanagementBusinessunitAdherenceAdjustmentsQueryJob}. */
export interface getWorkforcemanagementBusinessunitAdherenceAdjustmentsQueryJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitAdherenceAdjustmentsQueryJob calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/adherence/adjustments/query/jobs/{jobId} endpoint. Query the status of an async adherence adjustments query job. Only the user who started the operation can query the status
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 */
export declare function getWorkforcemanagementBusinessunitAdherenceAdjustmentsQueryJob(
  client: GenesysPKCEClient,
  businessUnitId: string,
  jobId: string,
  options?: getWorkforcemanagementBusinessunitAdherenceAdjustmentsQueryJobOptions
): Promise<BuAdherenceAdjustmentsQueryJob>;

/** Options for {@link getWorkforcemanagementBusinessunitAdherenceAdjustmentsQueryJobs}. */
export interface getWorkforcemanagementBusinessunitAdherenceAdjustmentsQueryJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitAdherenceAdjustmentsQueryJobs calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/adherence/adjustments/query/jobs endpoint. Get query job history for the logged in user.
 */
export declare function getWorkforcemanagementBusinessunitAdherenceAdjustmentsQueryJobs(
  client: GenesysPKCEClient,
  businessUnitId: string,
  options?: getWorkforcemanagementBusinessunitAdherenceAdjustmentsQueryJobsOptions
): Promise<BuAdherenceAdjustmentsQueryJobsReferenceListing>;

/** Options for {@link getWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncode}. */
export interface getWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncode calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/adherence/adjustments/reasoncodes/{reasonCodeId} endpoint. Get an adherence adjustment reason code for a business unit
 */
export declare function getWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncode(
  client: GenesysPKCEClient,
  businessUnitId: string,
  reasonCodeId: string,
  options?: getWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodeOptions
): Promise<AdherenceAdjustmentsReasonCode>;

/** Options for {@link getWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodes}. */
export interface getWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodes calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/adherence/adjustments/reasoncodes endpoint. Get adherence adjustment reason codes for a business unit
 */
export declare function getWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodes(
  client: GenesysPKCEClient,
  businessUnitId: string,
  options?: getWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodesOptions
): Promise<AdherenceAdjustmentsReasonCodesListing>;

/** Options for {@link getWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodesBulk}. */
export interface getWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodesBulkOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodesBulk calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/adherence/adjustments/reasoncodes/bulk endpoint. Get adherence adjustment reason codes in bulk by ID for a business unit. This API can return deleted reason codes.
 */
export declare function getWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodesBulk(
  client: GenesysPKCEClient,
  businessUnitId: string,
  ids: string[],
  options?: getWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodesBulkOptions
): Promise<AdherenceAdjustmentsReasonCodesListing>;

/** Options for {@link getWorkforcemanagementBusinessunitAdherenceAdjustmentsSettings}. */
export interface getWorkforcemanagementBusinessunitAdherenceAdjustmentsSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitAdherenceAdjustmentsSettings calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/adherence/adjustments/settings endpoint. Get adherence adjustments settings for a business unit
 */
export declare function getWorkforcemanagementBusinessunitAdherenceAdjustmentsSettings(
  client: GenesysPKCEClient,
  businessUnitId: string,
  options?: getWorkforcemanagementBusinessunitAdherenceAdjustmentsSettingsOptions
): Promise<BuAdherenceAdjustmentsSettings>;

/** Options for {@link getWorkforcemanagementBusinessunitAlternativeshiftsSettings}. */
export interface getWorkforcemanagementBusinessunitAlternativeshiftsSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitAlternativeshiftsSettings calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/alternativeshifts/settings endpoint. Get alternative shifts settings for a business unit
 */
export declare function getWorkforcemanagementBusinessunitAlternativeshiftsSettings(
  client: GenesysPKCEClient,
  businessUnitId: string,
  options?: getWorkforcemanagementBusinessunitAlternativeshiftsSettingsOptions
): Promise<AlternativeShiftBuSettingsResponse>;

/** Options for {@link getWorkforcemanagementBusinessunitAlternativeshiftsTrade}. */
export interface getWorkforcemanagementBusinessunitAlternativeshiftsTradeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitAlternativeshiftsTrade calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/alternativeshifts/trades/{tradeId} endpoint. Get an alternative shifts trade in a business unit for a given trade ID
 */
export declare function getWorkforcemanagementBusinessunitAlternativeshiftsTrade(
  client: GenesysPKCEClient,
  businessUnitId: string,
  tradeId: string,
  options?: getWorkforcemanagementBusinessunitAlternativeshiftsTradeOptions
): Promise<AlternativeShiftTradeResponse>;

/** Options for {@link getWorkforcemanagementBusinessunitAlternativeshiftsTradesSearchJob}. */
export interface getWorkforcemanagementBusinessunitAlternativeshiftsTradesSearchJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitAlternativeshiftsTradesSearchJob calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/alternativeshifts/trades/search/jobs/{jobId} endpoint. Query the status of an alternative shift search trade operation. Only the user who started the operation can query the status
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 */
export declare function getWorkforcemanagementBusinessunitAlternativeshiftsTradesSearchJob(
  client: GenesysPKCEClient,
  businessUnitId: string,
  jobId: string,
  options?: getWorkforcemanagementBusinessunitAlternativeshiftsTradesSearchJobOptions
): Promise<BuAlternativeShiftJobResponse>;

/** Options for {@link getWorkforcemanagementBusinessunitCapacityplan}. */
export interface getWorkforcemanagementBusinessunitCapacityplanOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitCapacityplan calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/capacityplans/{capacityPlanId} endpoint. Get a capacity plan
 */
export declare function getWorkforcemanagementBusinessunitCapacityplan(
  client: GenesysPKCEClient,
  businessUnitId: string,
  capacityPlanId: string,
  options?: getWorkforcemanagementBusinessunitCapacityplanOptions
): Promise<CapacityPlanResponse>;

/** Options for {@link getWorkforcemanagementBusinessunitCapacityplanForecast}. */
export interface getWorkforcemanagementBusinessunitCapacityplanForecastOptions {
  /**
   * Granularity to access capacity plan forecast data, defaults to weekly
   * Allowed values: weekly, monthly
   */
  granularity?: "weekly" | "monthly";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitCapacityplanForecast calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/capacityplans/{capacityPlanId}/forecast endpoint. Get a capacity plan's forecast inputs
 */
export declare function getWorkforcemanagementBusinessunitCapacityplanForecast(
  client: GenesysPKCEClient,
  businessUnitId: string,
  capacityPlanId: string,
  options?: getWorkforcemanagementBusinessunitCapacityplanForecastOptions
): Promise<CapacityPlanForecastInputsResponse>;

/** Options for {@link getWorkforcemanagementBusinessunitCapacityplanStaffinggroupallocations}. */
export interface getWorkforcemanagementBusinessunitCapacityplanStaffinggroupallocationsOptions {
  /**
   * Granularity to access staffing group data, defaults to weekly
   * Allowed values: weekly, monthly
   */
  granularity?: "weekly" | "monthly";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitCapacityplanStaffinggroupallocations calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/capacityplans/{capacityPlanId}/staffinggroupallocations endpoint. Get a capacity plan's staffing group allocations
 */
export declare function getWorkforcemanagementBusinessunitCapacityplanStaffinggroupallocations(
  client: GenesysPKCEClient,
  businessUnitId: string,
  capacityPlanId: string,
  options?: getWorkforcemanagementBusinessunitCapacityplanStaffinggroupallocationsOptions
): Promise<CapacityPlanStaffingGroupAllocationsResponse>;

/** Options for {@link getWorkforcemanagementBusinessunitCapacityplanStaffingrequirements}. */
export interface getWorkforcemanagementBusinessunitCapacityplanStaffingrequirementsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitCapacityplanStaffingrequirements calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/capacityplans/{capacityPlanId}/staffingrequirements endpoint. Get a capacity plan's staffing requirements
 */
export declare function getWorkforcemanagementBusinessunitCapacityplanStaffingrequirements(
  client: GenesysPKCEClient,
  businessUnitId: string,
  capacityPlanId: string,
  options?: getWorkforcemanagementBusinessunitCapacityplanStaffingrequirementsOptions
): Promise<CapacityPlanStaffingRequirementResult>;

/** Options for {@link getWorkforcemanagementBusinessunitCapacityplanningLongtermrequirementsAutomaticbestmethodWeekForecast}. */
export interface getWorkforcemanagementBusinessunitCapacityplanningLongtermrequirementsAutomaticbestmethodWeekForecastOptions {
  /**
   * Granularity to access staffing requirements data, defaults to weekly
   * Allowed values: weekly, monthly
   */
  granularity?: "weekly" | "monthly";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitCapacityplanningLongtermrequirementsAutomaticbestmethodWeekForecast calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/capacityplanning/longtermrequirements/automaticbestmethod/weeks/{weekDateId}/forecasts/{forecastId} endpoint. Get the latest long term staffing requirements for a business unit
 */
export declare function getWorkforcemanagementBusinessunitCapacityplanningLongtermrequirementsAutomaticbestmethodWeekForecast(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekDateId: string,
  forecastId: string,
  options?: getWorkforcemanagementBusinessunitCapacityplanningLongtermrequirementsAutomaticbestmethodWeekForecastOptions
): Promise<LongTermRequirementsResponse>;

/** Options for {@link getWorkforcemanagementBusinessunitCapacityplans}. */
export interface getWorkforcemanagementBusinessunitCapacityplansOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitCapacityplans calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/capacityplans endpoint. Get list of capacity plans for a business unit
 */
export declare function getWorkforcemanagementBusinessunitCapacityplans(
  client: GenesysPKCEClient,
  businessUnitId: string,
  options?: getWorkforcemanagementBusinessunitCapacityplansOptions
): Promise<CapacityPlansListResponse>;

/** Options for {@link getWorkforcemanagementBusinessunitDecisionmetricsJob}. */
export interface getWorkforcemanagementBusinessunitDecisionmetricsJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitDecisionmetricsJob calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/decisionmetrics/jobs/{jobId} endpoint. Gets the status of the given job
 */
export declare function getWorkforcemanagementBusinessunitDecisionmetricsJob(
  client: GenesysPKCEClient,
  businessUnitId: string,
  jobId: string,
  options?: getWorkforcemanagementBusinessunitDecisionmetricsJobOptions
): Promise<DecisionMetricsUpdateJobResponse>;

/** Options for {@link getWorkforcemanagementBusinessunitIntradayPlanninggroups}. */
export interface getWorkforcemanagementBusinessunitIntradayPlanninggroupsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitIntradayPlanninggroups calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/intraday/planninggroups endpoint. Get intraday planning groups for the given date
 */
export declare function getWorkforcemanagementBusinessunitIntradayPlanninggroups(
  client: GenesysPKCEClient,
  businessUnitId: string,
  date: string,
  options?: getWorkforcemanagementBusinessunitIntradayPlanninggroupsOptions
): Promise<WfmIntradayPlanningGroupListing>;

/** Options for {@link getWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportForecastJob}. */
export interface getWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportForecastJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportForecastJob calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/mainforecast/continuousforecast/session/export/forecast/jobs/{jobId} endpoint. Get status of the session export job
 */
export declare function getWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportForecastJob(
  client: GenesysPKCEClient,
  businessUnitId: string,
  jobId: string,
  options?: getWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportForecastJobOptions
): Promise<AggregatedSessionExportJobStatus>;

/** Options for {@link getWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportHistoricalJob}. */
export interface getWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportHistoricalJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportHistoricalJob calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/mainforecast/continuousforecast/session/export/historical/jobs/{jobId} endpoint. Get status of the historical export job
 */
export declare function getWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportHistoricalJob(
  client: GenesysPKCEClient,
  businessUnitId: string,
  jobId: string,
  options?: getWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportHistoricalJobOptions
): Promise<AggregatedHistoricalExportJobStatus>;

/** Options for {@link getWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportSnapshotJob}. */
export interface getWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportSnapshotJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportSnapshotJob calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/mainforecast/continuousforecast/session/export/snapshot/jobs/{jobId} endpoint. Get status of the snapshot export job
 */
export declare function getWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportSnapshotJob(
  client: GenesysPKCEClient,
  businessUnitId: string,
  jobId: string,
  options?: getWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportSnapshotJobOptions
): Promise<AggregatedSnapshotExportJobStatus>;

/** Options for {@link getWorkforcemanagementBusinessunitManagementunits}. */
export interface getWorkforcemanagementBusinessunitManagementunitsOptions {
  /**
   * If specified, the list of management units for which the user is authorized to use the requested feature will be returned
   * Allowed values: AgentHistoricalAdherence, AgentHistoricalAdherenceConformance, AgentSchedule, AgentAdherenceAdjustments, AgentTimeOffRequest, AgentWorkPlanBid, AgentScheduleBid, AgentScheduleChangeConstraint, AgentShiftActivityRule, AgentShiftTrade, AlternativeShift, Coaching, Learning, AgentUnavailableTimes, AgentSelfScheduleJob, AgentSelfScheduleOffers, AgentSelfScheduleQuery, AgentSelfScheduleActivityMove, SelfScheduleSettings, AgentSelfScheduleSettings, AgentOpportunitiesQuery, AgentOpportunitiesEnrollments, AgentOpportunitiesEnrollmentsStatuses, AgentOpportunitySettings, AgentSchedulingPreferencesQuery, AgentSchedulingPreferences, AgentSchedulingPreferencesSettings, ActivityCodes, ActivityPlans, ActivityPlanDeletionJob, ActivityPlanOccurrenceDeletionJob, ActivityPlanOccurrenceRunJob, ActivityPlanOccurrenceSessionDeletionJob, ActivityPlanOccurrenceSessionUsersDeletionJob, ActivityPlanSessionCreateJob, ActivityPlanSessionEditJob, ActivityPlanSummary, ActivityPlanRuleQuery, ActivityPlanRunJob, AdherenceAdjustmentsSettings, AdherenceAdjustmentsReasonCodes, AdherenceAdjustments, UnavailableTimes, Agents, BuActivityCodes, BusinessUnits, CapacityPlan, CapacityPlanForecast, CapacityPlanForecastInputs, CapacityPlanPerformancePrediction, ContinuousForecast, MainForecastDiagnostics, PredictionsForecastingScenarioJobs, PredictionsForecastingScenarios, HistoricalAdherence, HistoricalShrinkage, IntradayMonitoring, BuIntradayMonitoring, ManagementUnits, RealTimeAdherence, Schedules, BuSchedules, ServiceGoalTemplates, PlanningGroups, PlanningGroupsRoutePathsActuals, LongTermStaffing, ShiftTrading, ShortTermForecasts, BuShortTermForecasts, StaffingGroups, TimeOffPlans, TimeOffRequests, TimeOffLimits, WorkPlanBids, WorkPlanBidGroups, WorkPlanRotations, WorkPlans, ScheduleBid, ScheduleBidGroup, ScheduleChangeConstraint, ScheduleChangeConstraintBulk, ScheduleChangeConstraintListing, ScheduleChangeConstraintWorkPlans, ShiftActivityRule, ShiftActivityRuleBulk, ShiftActivityRuleListing, ShiftActivityRuleWorkPlans, Opportunities, OpportunitySettings, OpportunitiesQuery, OpportunitiesEnrollmentsQuery, OpportunitiesExternalActivitiesQuery, OpportunitiesStatuses, OpportunitiesEnrollmentsStatuses, SchedulingPreferencesQuery, SchedulingPreferencesSettings, SchedulingPreferencesSchedulesQuery, SchedulingPreferencesSettingsQuery, DecisionMetrics
   */
  feature?: string;
  /**
   * If specified, the list of management units belonging to the specified division will be returned
   */
  divisionId?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitManagementunits calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/managementunits endpoint. Get all authorized management units in the business unit
 */
export declare function getWorkforcemanagementBusinessunitManagementunits(
  client: GenesysPKCEClient,
  businessUnitId: string,
  options?: getWorkforcemanagementBusinessunitManagementunitsOptions
): Promise<ManagementUnitListing>;

/** Options for {@link getWorkforcemanagementBusinessunitMinimumstaffingSettings}. */
export interface getWorkforcemanagementBusinessunitMinimumstaffingSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitMinimumstaffingSettings calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/minimumstaffing/settings endpoint. Get minimum staffing settings for a business unit
 */
export declare function getWorkforcemanagementBusinessunitMinimumstaffingSettings(
  client: GenesysPKCEClient,
  businessUnitId: string,
  options?: getWorkforcemanagementBusinessunitMinimumstaffingSettingsOptions
): Promise<MinimumStaffingResponse>;

/** Options for {@link getWorkforcemanagementBusinessunitOpportunity}. */
export interface getWorkforcemanagementBusinessunitOpportunityOptions {
  /**
   * List of resources to expand
   * Allowed values: agentIds
   */
  expand?: "agentIds";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitOpportunity calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/opportunities/{opportunityId} endpoint. Get opportunity details
 */
export declare function getWorkforcemanagementBusinessunitOpportunity(
  client: GenesysPKCEClient,
  businessUnitId: string,
  opportunityId: string,
  options?: getWorkforcemanagementBusinessunitOpportunityOptions
): Promise<OpportunityResultWithAgentIds>;

/** Options for {@link getWorkforcemanagementBusinessunitPlanninggroup}. */
export interface getWorkforcemanagementBusinessunitPlanninggroupOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitPlanninggroup calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/planninggroups/{planningGroupId} endpoint. Get a planning group
 */
export declare function getWorkforcemanagementBusinessunitPlanninggroup(
  client: GenesysPKCEClient,
  businessUnitId: string,
  planningGroupId: string,
  options?: getWorkforcemanagementBusinessunitPlanninggroupOptions
): Promise<PlanningGroup>;

/** Options for {@link getWorkforcemanagementBusinessunitPlanninggroups}. */
export interface getWorkforcemanagementBusinessunitPlanninggroupsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitPlanninggroups calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/planninggroups endpoint. Gets list of planning groups
 */
export declare function getWorkforcemanagementBusinessunitPlanninggroups(
  client: GenesysPKCEClient,
  businessUnitId: string,
  options?: getWorkforcemanagementBusinessunitPlanninggroupsOptions
): Promise<PlanningGroupList>;

/** Options for {@link getWorkforcemanagementBusinessunitSchedulebid}. */
export interface getWorkforcemanagementBusinessunitSchedulebidOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitSchedulebid calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/schedulebids/{bidId} endpoint. Get a schedule bid
 */
export declare function getWorkforcemanagementBusinessunitSchedulebid(
  client: GenesysPKCEClient,
  businessUnitId: string,
  bidId: string,
  options?: getWorkforcemanagementBusinessunitSchedulebidOptions
): Promise<ScheduleBid>;

/** Options for {@link getWorkforcemanagementBusinessunitSchedulebidGroup}. */
export interface getWorkforcemanagementBusinessunitSchedulebidGroupOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitSchedulebidGroup calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/schedulebids/{bidId}/groups/{bidGroupId} endpoint. Get a schedule bid group
 */
export declare function getWorkforcemanagementBusinessunitSchedulebidGroup(
  client: GenesysPKCEClient,
  businessUnitId: string,
  bidId: string,
  bidGroupId: string,
  options?: getWorkforcemanagementBusinessunitSchedulebidGroupOptions
): Promise<ScheduleBidGroupResponse>;

/** Options for {@link getWorkforcemanagementBusinessunitSchedulebidGroupPreferences}. */
export interface getWorkforcemanagementBusinessunitSchedulebidGroupPreferencesOptions {
  /**
   * Force the result of this operation to be sent via download service. For testing/app development purposes
   */
  forceDownloadService?: boolean;
  /**
   * Include to fetch agents' preferences with priorities
   * Allowed values: agentsScheduleBidPreferences.agentScheduleBidPreferencePriorities
   */
  expand?: ("agentsScheduleBidPreferences.agentScheduleBidPreferencePriorities")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitSchedulebidGroupPreferences calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/schedulebids/{bidId}/groups/{bidGroupId}/preferences endpoint. Get agents schedule bid preferences for a bid group
 */
export declare function getWorkforcemanagementBusinessunitSchedulebidGroupPreferences(
  client: GenesysPKCEClient,
  businessUnitId: string,
  bidId: string,
  bidGroupId: string,
  options?: getWorkforcemanagementBusinessunitSchedulebidGroupPreferencesOptions
): Promise<AdminAgentScheduleBidPreferenceResponse>;

/** Options for {@link getWorkforcemanagementBusinessunitSchedulebidGroupsSummary}. */
export interface getWorkforcemanagementBusinessunitSchedulebidGroupsSummaryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitSchedulebidGroupsSummary calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/schedulebids/{bidId}/groups/summary endpoint. Get summary of bid groups that belong to a schedule bid
 */
export declare function getWorkforcemanagementBusinessunitSchedulebidGroupsSummary(
  client: GenesysPKCEClient,
  businessUnitId: string,
  bidId: string,
  options?: getWorkforcemanagementBusinessunitSchedulebidGroupsSummaryOptions
): Promise<ScheduleBidGroupSummaryList>;

/** Options for {@link getWorkforcemanagementBusinessunitSchedulebids}. */
export interface getWorkforcemanagementBusinessunitSchedulebidsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitSchedulebids calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/schedulebids endpoint. Get list of schedule bids
 */
export declare function getWorkforcemanagementBusinessunitSchedulebids(
  client: GenesysPKCEClient,
  businessUnitId: string,
  options?: getWorkforcemanagementBusinessunitSchedulebidsOptions
): Promise<ScheduleBidListResponse>;

/** Options for {@link getWorkforcemanagementBusinessunitSchedulerSettings}. */
export interface getWorkforcemanagementBusinessunitSchedulerSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitSchedulerSettings calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/scheduler/settings endpoint. Get scheduler settings for a business unit
 */
export declare function getWorkforcemanagementBusinessunitSchedulerSettings(
  client: GenesysPKCEClient,
  businessUnitId: string,
  options?: getWorkforcemanagementBusinessunitSchedulerSettingsOptions
): Promise<BuSchedulerSettingsResponse>;

/** Options for {@link getWorkforcemanagementBusinessunitSchedulingRun}. */
export interface getWorkforcemanagementBusinessunitSchedulingRunOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitSchedulingRun calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/scheduling/runs/{runId} endpoint. Get a scheduling run
 */
export declare function getWorkforcemanagementBusinessunitSchedulingRun(
  client: GenesysPKCEClient,
  businessUnitId: string,
  runId: string,
  options?: getWorkforcemanagementBusinessunitSchedulingRunOptions
): Promise<BuScheduleRun>;

/** Options for {@link getWorkforcemanagementBusinessunitSchedulingRunResult}. */
export interface getWorkforcemanagementBusinessunitSchedulingRunResultOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitSchedulingRunResult calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/scheduling/runs/{runId}/result endpoint. Get the result of a rescheduling operation
 */
export declare function getWorkforcemanagementBusinessunitSchedulingRunResult(
  client: GenesysPKCEClient,
  businessUnitId: string,
  runId: string,
  managementUnitIds: string[],
  expand: ("headcountForecast" | "generationResults" | "agentSchedules")[],
  options?: getWorkforcemanagementBusinessunitSchedulingRunResultOptions
): Promise<BuRescheduleResult>;

/** Options for {@link getWorkforcemanagementBusinessunitSchedulingRuns}. */
export interface getWorkforcemanagementBusinessunitSchedulingRunsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitSchedulingRuns calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/scheduling/runs endpoint. Get the list of scheduling runs
 */
export declare function getWorkforcemanagementBusinessunitSchedulingRuns(
  client: GenesysPKCEClient,
  businessUnitId: string,
  options?: getWorkforcemanagementBusinessunitSchedulingRunsOptions
): Promise<BuScheduleRunListing>;

/** Options for {@link getWorkforcemanagementBusinessunitServicegoaltemplate}. */
export interface getWorkforcemanagementBusinessunitServicegoaltemplateOptions {
  /**
   * Include to access additional data on the service goal template
   * Allowed values: impactOverride
   */
  expand?: ("impactOverride")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitServicegoaltemplate calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/servicegoaltemplates/{serviceGoalTemplateId} endpoint. Get a service goal template
 */
export declare function getWorkforcemanagementBusinessunitServicegoaltemplate(
  client: GenesysPKCEClient,
  businessUnitId: string,
  serviceGoalTemplateId: string,
  options?: getWorkforcemanagementBusinessunitServicegoaltemplateOptions
): Promise<ServiceGoalTemplate>;

/** Options for {@link getWorkforcemanagementBusinessunitServicegoaltemplates}. */
export interface getWorkforcemanagementBusinessunitServicegoaltemplatesOptions {
  /**
   * Include to access additional data on the service goal template
   * Allowed values: impactOverride
   */
  expand?: ("impactOverride")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitServicegoaltemplates calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/servicegoaltemplates endpoint. Gets list of service goal templates
 */
export declare function getWorkforcemanagementBusinessunitServicegoaltemplates(
  client: GenesysPKCEClient,
  businessUnitId: string,
  options?: getWorkforcemanagementBusinessunitServicegoaltemplatesOptions
): Promise<ServiceGoalTemplateList>;

/** Options for {@link getWorkforcemanagementBusinessunitShifttradingTradesEvaluateJob}. */
export interface getWorkforcemanagementBusinessunitShifttradingTradesEvaluateJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitShifttradingTradesEvaluateJob calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/shifttrading/trades/evaluate/jobs/{jobId} endpoint. View results of the evaluate shift trades in a management unit per week operation. Only the user who started the operation can query the status
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 */
export declare function getWorkforcemanagementBusinessunitShifttradingTradesEvaluateJob(
  client: GenesysPKCEClient,
  businessUnitId: string,
  jobId: string,
  options?: getWorkforcemanagementBusinessunitShifttradingTradesEvaluateJobOptions
): Promise<ShiftTradeEvaluateTradesBuJobResponse>;

/** Options for {@link getWorkforcemanagementBusinessunitShifttradingTradesQueryJob}. */
export interface getWorkforcemanagementBusinessunitShifttradingTradesQueryJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitShifttradingTradesQueryJob calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/shifttrading/trades/query/jobs/{jobId} endpoint. View results of the query shift trades in a management unit per user operation. Only the user who started the operation can query the status
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 */
export declare function getWorkforcemanagementBusinessunitShifttradingTradesQueryJob(
  client: GenesysPKCEClient,
  businessUnitId: string,
  jobId: string,
  options?: getWorkforcemanagementBusinessunitShifttradingTradesQueryJobOptions
): Promise<ShiftTradeQueryTradesBuJobResponse>;

/** Options for {@link getWorkforcemanagementBusinessunitShifttradingTradesStateBulkJob}. */
export interface getWorkforcemanagementBusinessunitShifttradingTradesStateBulkJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitShifttradingTradesStateBulkJob calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/shifttrading/trades/state/bulk/jobs/{jobId} endpoint. View results of bulk update trades states operation. Only the user who started the operation can query the status.
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 */
export declare function getWorkforcemanagementBusinessunitShifttradingTradesStateBulkJob(
  client: GenesysPKCEClient,
  businessUnitId: string,
  jobId: string,
  options?: getWorkforcemanagementBusinessunitShifttradingTradesStateBulkJobOptions
): Promise<ShiftTradeBulkUpdateTradeStateBuJobResponse>;

/** Options for {@link getWorkforcemanagementBusinessunitShifttradingUnmatchedSearchJob}. */
export interface getWorkforcemanagementBusinessunitShifttradingUnmatchedSearchJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitShifttradingUnmatchedSearchJob calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/shifttrading/unmatched/search/jobs/{jobId} endpoint. View result of potential shift trade matches for the current user. Only the user who started the operation can query the status
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 */
export declare function getWorkforcemanagementBusinessunitShifttradingUnmatchedSearchJob(
  client: GenesysPKCEClient,
  businessUnitId: string,
  jobId: string,
  options?: getWorkforcemanagementBusinessunitShifttradingUnmatchedSearchJobOptions
): Promise<ShiftTradeSearchUnmatchedTradesBuJobResponse>;

/** Options for {@link getWorkforcemanagementBusinessunitShifttradingWeeksSummaryJob}. */
export interface getWorkforcemanagementBusinessunitShifttradingWeeksSummaryJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitShifttradingWeeksSummaryJob calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/shifttrading/weeks/summary/jobs/{jobId} endpoint. View results of the retrieve the summary of shift trades in a matched state per week operation. Only the user who started the operation can query the status
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 */
export declare function getWorkforcemanagementBusinessunitShifttradingWeeksSummaryJob(
  client: GenesysPKCEClient,
  businessUnitId: string,
  jobId: string,
  options?: getWorkforcemanagementBusinessunitShifttradingWeeksSummaryJobOptions
): Promise<ShiftTradeQueryWeekSummariesBuJobResponse>;

/** Options for {@link getWorkforcemanagementBusinessunitStaffinggroup}. */
export interface getWorkforcemanagementBusinessunitStaffinggroupOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitStaffinggroup calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/staffinggroups/{staffingGroupId} endpoint. Gets a staffing group
 */
export declare function getWorkforcemanagementBusinessunitStaffinggroup(
  client: GenesysPKCEClient,
  businessUnitId: string,
  staffingGroupId: string,
  options?: getWorkforcemanagementBusinessunitStaffinggroupOptions
): Promise<StaffingGroupResponse>;

/** Options for {@link getWorkforcemanagementBusinessunitStaffinggroups}. */
export interface getWorkforcemanagementBusinessunitStaffinggroupsOptions {
  /**
   * The ID of the management unit to get management unit specific staffing groups
   */
  managementUnitId?: string;
  /**
   * Force the result of this operation to be sent via download service. For testing/app development purposes
   */
  forceDownloadService?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitStaffinggroups calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/staffinggroups endpoint. Gets a list of staffing groups
 */
export declare function getWorkforcemanagementBusinessunitStaffinggroups(
  client: GenesysPKCEClient,
  businessUnitId: string,
  options?: getWorkforcemanagementBusinessunitStaffinggroupsOptions
): Promise<StaffingGroupListing>;

/** Options for {@link getWorkforcemanagementBusinessunitTimeofflimit}. */
export interface getWorkforcemanagementBusinessunitTimeofflimitOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitTimeofflimit calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/timeofflimits/{timeOffLimitId} endpoint. Gets a time-off limit object
 * 
 * Returns properties of time-off limit object, but not daily values
 */
export declare function getWorkforcemanagementBusinessunitTimeofflimit(
  client: GenesysPKCEClient,
  businessUnitId: string,
  timeOffLimitId: string,
  options?: getWorkforcemanagementBusinessunitTimeofflimitOptions
): Promise<BuTimeOffLimitResponse>;

/** Options for {@link getWorkforcemanagementBusinessunitTimeofflimitGranularityconversionJob}. */
export interface getWorkforcemanagementBusinessunitTimeofflimitGranularityconversionJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitTimeofflimitGranularityconversionJob calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/timeofflimits/{timeOffLimitId}/granularityconversion/jobs/{jobId} endpoint. Query the convert time-off limit granularity job operation. Only the user who started the operation can query the status.
 */
export declare function getWorkforcemanagementBusinessunitTimeofflimitGranularityconversionJob(
  client: GenesysPKCEClient,
  businessUnitId: string,
  timeOffLimitId: string,
  jobId: string,
  options?: getWorkforcemanagementBusinessunitTimeofflimitGranularityconversionJobOptions
): Promise<BuConvertTimeOffLimitGranularityJobResponse>;

/** Options for {@link getWorkforcemanagementBusinessunitTimeofflimitGranularityconversionJobs}. */
export interface getWorkforcemanagementBusinessunitTimeofflimitGranularityconversionJobsOptions {
  /**
   * Status to filter the list of jobs
   * Allowed values: Complete, Error, Processing
   */
  statuses?: "Complete" | "Error" | "Processing";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitTimeofflimitGranularityconversionJobs calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/timeofflimits/{timeOffLimitId}/granularityconversion/jobs endpoint. Query the list of convert time-off limit granularity job operation.
 */
export declare function getWorkforcemanagementBusinessunitTimeofflimitGranularityconversionJobs(
  client: GenesysPKCEClient,
  businessUnitId: string,
  timeOffLimitId: string,
  options?: getWorkforcemanagementBusinessunitTimeofflimitGranularityconversionJobsOptions
): Promise<BuConvertTimeOffGranularityLimitJobListing>;

/** Options for {@link getWorkforcemanagementBusinessunitTimeofflimits}. */
export interface getWorkforcemanagementBusinessunitTimeofflimitsOptions {
  /**
   * The ID of the management unit to get management unit specific time-off limit objects
   */
  managementUnitId?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitTimeofflimits calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/timeofflimits endpoint. Gets a list of time-off limit objects
 */
export declare function getWorkforcemanagementBusinessunitTimeofflimits(
  client: GenesysPKCEClient,
  businessUnitId: string,
  options?: getWorkforcemanagementBusinessunitTimeofflimitsOptions
): Promise<BuTimeOffLimitListing>;

/** Options for {@link getWorkforcemanagementBusinessunitTimeoffplan}. */
export interface getWorkforcemanagementBusinessunitTimeoffplanOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitTimeoffplan calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/timeoffplans/{timeOffPlanId} endpoint. Gets a time-off plan
 */
export declare function getWorkforcemanagementBusinessunitTimeoffplan(
  client: GenesysPKCEClient,
  businessUnitId: string,
  timeOffPlanId: string,
  options?: getWorkforcemanagementBusinessunitTimeoffplanOptions
): Promise<BuTimeOffPlanResponse>;

/** Options for {@link getWorkforcemanagementBusinessunitTimeoffplans}. */
export interface getWorkforcemanagementBusinessunitTimeoffplansOptions {
  /**
   * The ID of the management unit to get management unit specific staffing groups
   */
  managementUnitId?: string;
  /**
   * Force the result of this operation to be sent via download service. For testing/app development purposes
   */
  forceDownloadService?: boolean;
  /**
   * Include to access additional data for the time-off plans
   * Allowed values: overrideDates
   */
  expand?: ("overrideDates")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitTimeoffplans calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/timeoffplans endpoint. Gets a list of time-off plans
 */
export declare function getWorkforcemanagementBusinessunitTimeoffplans(
  client: GenesysPKCEClient,
  businessUnitId: string,
  options?: getWorkforcemanagementBusinessunitTimeoffplansOptions
): Promise<BuTimeOffPlanListing>;

/** Options for {@link getWorkforcemanagementBusinessunitUsers}. */
export interface getWorkforcemanagementBusinessunitUsersOptions {
  /**
   * The IDs of the management units for which to retrieve users
   */
  managementUnitIds?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitUsers calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/users endpoint. Get users in the business unit
 */
export declare function getWorkforcemanagementBusinessunitUsers(
  client: GenesysPKCEClient,
  businessUnitId: string,
  options?: getWorkforcemanagementBusinessunitUsersOptions
): Promise<BuUserListing>;

/** Options for {@link getWorkforcemanagementBusinessunitWeekSchedule}. */
export interface getWorkforcemanagementBusinessunitWeekScheduleOptions {
  /**
   * expand
   * Allowed values: managementUnits.agents
   */
  expand?: "managementUnits.agents";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitWeekSchedule calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekId}/schedules/{scheduleId} endpoint. Get the metadata for the schedule, describing which management units and agents are in the scheduleSchedule data can then be loaded with the query route
 */
export declare function getWorkforcemanagementBusinessunitWeekSchedule(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekId: string,
  scheduleId: string,
  options?: getWorkforcemanagementBusinessunitWeekScheduleOptions
): Promise<BuScheduleMetadata>;

/** Options for {@link getWorkforcemanagementBusinessunitWeekScheduleGenerationresults}. */
export interface getWorkforcemanagementBusinessunitWeekScheduleGenerationresultsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitWeekScheduleGenerationresults calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekId}/schedules/{scheduleId}/generationresults endpoint. Get the generation results for a generated schedule
 */
export declare function getWorkforcemanagementBusinessunitWeekScheduleGenerationresults(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekId: string,
  scheduleId: string,
  options?: getWorkforcemanagementBusinessunitWeekScheduleGenerationresultsOptions
): Promise<ScheduleGenerationResult>;

/** Options for {@link getWorkforcemanagementBusinessunitWeekScheduleHeadcountforecast}. */
export interface getWorkforcemanagementBusinessunitWeekScheduleHeadcountforecastOptions {
  /**
   * Whether to force the result to come via download url.  For testing purposes only
   */
  forceDownload?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitWeekScheduleHeadcountforecast calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekId}/schedules/{scheduleId}/headcountforecast endpoint. Get the headcount forecast by planning group for the schedule
 */
export declare function getWorkforcemanagementBusinessunitWeekScheduleHeadcountforecast(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekId: string,
  scheduleId: string,
  options?: getWorkforcemanagementBusinessunitWeekScheduleHeadcountforecastOptions
): Promise<BuHeadcountForecastResponse>;

/** Options for {@link getWorkforcemanagementBusinessunitWeekScheduleHistoryAgent}. */
export interface getWorkforcemanagementBusinessunitWeekScheduleHistoryAgentOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitWeekScheduleHistoryAgent calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekId}/schedules/{scheduleId}/history/agents/{agentId} endpoint. Loads agent's schedule history.
 */
export declare function getWorkforcemanagementBusinessunitWeekScheduleHistoryAgent(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekId: string,
  scheduleId: string,
  agentId: string,
  options?: getWorkforcemanagementBusinessunitWeekScheduleHistoryAgentOptions
): Promise<BuAgentScheduleHistoryResponse>;

/** Options for {@link getWorkforcemanagementBusinessunitWeekSchedulePerformancepredictions}. */
export interface getWorkforcemanagementBusinessunitWeekSchedulePerformancepredictionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitWeekSchedulePerformancepredictions calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekId}/schedules/{scheduleId}/performancepredictions endpoint. Get the performance prediction for the associated schedule
 */
export declare function getWorkforcemanagementBusinessunitWeekSchedulePerformancepredictions(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekId: string,
  scheduleId: string,
  options?: getWorkforcemanagementBusinessunitWeekSchedulePerformancepredictionsOptions
): Promise<PerformancePredictionResponse>;

/** Options for {@link getWorkforcemanagementBusinessunitWeekSchedulePerformancepredictionsRecalculation}. */
export interface getWorkforcemanagementBusinessunitWeekSchedulePerformancepredictionsRecalculationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitWeekSchedulePerformancepredictionsRecalculation calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekId}/schedules/{scheduleId}/performancepredictions/recalculations/{recalculationId} endpoint. Get recalculated performance prediction result
 */
export declare function getWorkforcemanagementBusinessunitWeekSchedulePerformancepredictionsRecalculation(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekId: string,
  scheduleId: string,
  recalculationId: string,
  options?: getWorkforcemanagementBusinessunitWeekSchedulePerformancepredictionsRecalculationOptions
): Promise<PerformancePredictionRecalculationResponse>;

/** Options for {@link getWorkforcemanagementBusinessunitWeekSchedules}. */
export interface getWorkforcemanagementBusinessunitWeekSchedulesOptions {
  /**
   * If weekId == 'recent', specify the earliest schedule start week date (inclusive) to include in the 'recent' range, in yyyy-MM-dd format. Ignored if weekId != 'recent'. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  earliestWeekDate?: string;
  /**
   * If weekId == 'recent', specify the latest schedule start week date (inclusive) to include in the 'recent' range, in yyyy-MM-dd format. Ignored if weekId != 'recent'. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  latestWeekDate?: string;
  /**
   * includeOnlyPublished
   */
  includeOnlyPublished?: boolean;
  /**
   * expand
   * Allowed values: shortTermForecast.description
   */
  expand?: "shortTermForecast.description";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitWeekSchedules calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekId}/schedules endpoint. Get the list of week schedules for the specified week
 * 
 * Use "recent" (without quotes) for the `weekId` path parameter to fetch all schedules for up to +/- 26 weeks from the current date. Response will include any schedule which spans the specified week
 */
export declare function getWorkforcemanagementBusinessunitWeekSchedules(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekId: string,
  options?: getWorkforcemanagementBusinessunitWeekSchedulesOptions
): Promise<BuScheduleListing>;

/** Options for {@link getWorkforcemanagementBusinessunitWeekShorttermforecast}. */
export interface getWorkforcemanagementBusinessunitWeekShorttermforecastOptions {
  /**
   * Include to access additional data on the forecast
   * Allowed values: planningGroups, generationResults
   */
  expand?: ("planningGroups" | "generationResults")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitWeekShorttermforecast calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekDateId}/shorttermforecasts/{forecastId} endpoint. Get a short term forecast
 */
export declare function getWorkforcemanagementBusinessunitWeekShorttermforecast(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekDateId: string,
  forecastId: string,
  options?: getWorkforcemanagementBusinessunitWeekShorttermforecastOptions
): Promise<BuShortTermForecast>;

/** Options for {@link getWorkforcemanagementBusinessunitWeekShorttermforecastData}. */
export interface getWorkforcemanagementBusinessunitWeekShorttermforecastDataOptions {
  /**
   * The week number to fetch (for multi-week forecasts)
   */
  weekNumber?: number;
  /**
   * Force the result of this operation to be sent via download service.  For testing/app development purposes
   */
  forceDownloadService?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitWeekShorttermforecastData calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekDateId}/shorttermforecasts/{forecastId}/data endpoint. Get the result of a short term forecast calculation
 * 
 * Includes modifications unless you pass the doNotApplyModifications query parameter
 */
export declare function getWorkforcemanagementBusinessunitWeekShorttermforecastData(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekDateId: string,
  forecastId: string,
  options?: getWorkforcemanagementBusinessunitWeekShorttermforecastDataOptions
): Promise<BuForecastResultResponse>;

/** Options for {@link getWorkforcemanagementBusinessunitWeekShorttermforecastGenerationresults}. */
export interface getWorkforcemanagementBusinessunitWeekShorttermforecastGenerationresultsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitWeekShorttermforecastGenerationresults calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekDateId}/shorttermforecasts/{forecastId}/generationresults endpoint. Gets the forecast generation results
 */
export declare function getWorkforcemanagementBusinessunitWeekShorttermforecastGenerationresults(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekDateId: string,
  forecastId: string,
  options?: getWorkforcemanagementBusinessunitWeekShorttermforecastGenerationresultsOptions
): Promise<BuForecastGenerationResult>;

/** Options for {@link getWorkforcemanagementBusinessunitWeekShorttermforecastLongtermforecastdata}. */
export interface getWorkforcemanagementBusinessunitWeekShorttermforecastLongtermforecastdataOptions {
  /**
   * Force the result of this operation to be sent via download service.  For testing/app development purposes
   */
  forceDownloadService?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitWeekShorttermforecastLongtermforecastdata calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekDateId}/shorttermforecasts/{forecastId}/longtermforecastdata endpoint. Get the result of a long term forecast calculation
 * 
 * Includes modifications unless you pass the doNotApplyModifications query parameter
 */
export declare function getWorkforcemanagementBusinessunitWeekShorttermforecastLongtermforecastdata(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekDateId: string,
  forecastId: string,
  options?: getWorkforcemanagementBusinessunitWeekShorttermforecastLongtermforecastdataOptions
): Promise<LongTermForecastResultResponse>;

/** Options for {@link getWorkforcemanagementBusinessunitWeekShorttermforecastPlanninggroups}. */
export interface getWorkforcemanagementBusinessunitWeekShorttermforecastPlanninggroupsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitWeekShorttermforecastPlanninggroups calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekDateId}/shorttermforecasts/{forecastId}/planninggroups endpoint. Gets the forecast planning group snapshot
 */
export declare function getWorkforcemanagementBusinessunitWeekShorttermforecastPlanninggroups(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekDateId: string,
  forecastId: string,
  options?: getWorkforcemanagementBusinessunitWeekShorttermforecastPlanninggroupsOptions
): Promise<ForecastPlanningGroupsResponse>;

/** Options for {@link getWorkforcemanagementBusinessunitWeekShorttermforecastStaffingrequirement}. */
export interface getWorkforcemanagementBusinessunitWeekShorttermforecastStaffingrequirementOptions {
  /**
   * The week numbers to fetch (for multi-week forecasts) staffing requirements. Returns all week data if the list is not specified
   */
  weekNumbers?: string[];
  /**
   * Expand to include minimum staffing values in (staffing requirement response or applied to base staffing requirement values)
   * Allowed values: results.planningGroupStaffingRequirements.minimumStaffPerInterval, results.planningGroupStaffingRequirements.effectiveStaffPerInterval
   */
  expand?: ("results.planningGroupStaffingRequirements.minimumStaffPerInterval" | "results.planningGroupStaffingRequirements.effectiveStaffPerInterval")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitWeekShorttermforecastStaffingrequirement calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekDateId}/shorttermforecasts/{forecastId}/staffingrequirement endpoint. Get the staffing requirement by planning group for a forecast
 */
export declare function getWorkforcemanagementBusinessunitWeekShorttermforecastStaffingrequirement(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekDateId: string,
  forecastId: string,
  options?: getWorkforcemanagementBusinessunitWeekShorttermforecastStaffingrequirementOptions
): Promise<BuForecastStaffingRequirementsResultResponse>;

/** Options for {@link getWorkforcemanagementBusinessunitWeekShorttermforecasts}. */
export interface getWorkforcemanagementBusinessunitWeekShorttermforecastsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitWeekShorttermforecasts calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekDateId}/shorttermforecasts endpoint. Get short term forecasts
 * 
 * Use "recent" (without quotes) for the `weekDateId` path parameter to fetch all forecasts for up to +/- 26 weeks from the current date. Response will include any forecast which spans the specified week
 */
export declare function getWorkforcemanagementBusinessunitWeekShorttermforecasts(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekDateId: string,
  options?: getWorkforcemanagementBusinessunitWeekShorttermforecastsOptions
): Promise<BuShortTermForecastListing>;

/** Options for {@link getWorkforcemanagementBusinessunitWorkplanbid}. */
export interface getWorkforcemanagementBusinessunitWorkplanbidOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitWorkplanbid calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/workplanbids/{bidId} endpoint. Get a work plan bid
 */
export declare function getWorkforcemanagementBusinessunitWorkplanbid(
  client: GenesysPKCEClient,
  businessUnitId: string,
  bidId: string,
  options?: getWorkforcemanagementBusinessunitWorkplanbidOptions
): Promise<WorkPlanBid>;

/** Options for {@link getWorkforcemanagementBusinessunitWorkplanbidGroup}. */
export interface getWorkforcemanagementBusinessunitWorkplanbidGroupOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitWorkplanbidGroup calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/workplanbids/{bidId}/groups/{bidGroupId} endpoint. Get a bid group by bid group Id
 */
export declare function getWorkforcemanagementBusinessunitWorkplanbidGroup(
  client: GenesysPKCEClient,
  businessUnitId: string,
  bidId: string,
  bidGroupId: string,
  options?: getWorkforcemanagementBusinessunitWorkplanbidGroupOptions
): Promise<WorkPlanBidGroupResponse>;

/** Options for {@link getWorkforcemanagementBusinessunitWorkplanbidGroupPreferences}. */
export interface getWorkforcemanagementBusinessunitWorkplanbidGroupPreferencesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitWorkplanbidGroupPreferences calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/workplanbids/{bidId}/groups/{bidGroupId}/preferences endpoint. Gets the work plan preferences of all the agents in the work plan bid group
 */
export declare function getWorkforcemanagementBusinessunitWorkplanbidGroupPreferences(
  client: GenesysPKCEClient,
  businessUnitId: string,
  bidId: string,
  bidGroupId: string,
  options?: getWorkforcemanagementBusinessunitWorkplanbidGroupPreferencesOptions
): Promise<AdminAgentWorkPlanPreferenceResponse>;

/** Options for {@link getWorkforcemanagementBusinessunitWorkplanbidGroupsSummary}. */
export interface getWorkforcemanagementBusinessunitWorkplanbidGroupsSummaryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitWorkplanbidGroupsSummary calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/workplanbids/{bidId}/groups/summary endpoint. Get summary of bid groups that belong to a work plan bid
 */
export declare function getWorkforcemanagementBusinessunitWorkplanbidGroupsSummary(
  client: GenesysPKCEClient,
  businessUnitId: string,
  bidId: string,
  options?: getWorkforcemanagementBusinessunitWorkplanbidGroupsSummaryOptions
): Promise<WorkPlanBidGroupSummaryList>;

/** Options for {@link getWorkforcemanagementBusinessunitWorkplanbids}. */
export interface getWorkforcemanagementBusinessunitWorkplanbidsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitWorkplanbids calls the GET /api/v2/workforcemanagement/businessunits/{businessUnitId}/workplanbids endpoint. Get list of work plan bids
 */
export declare function getWorkforcemanagementBusinessunitWorkplanbids(
  client: GenesysPKCEClient,
  businessUnitId: string,
  options?: getWorkforcemanagementBusinessunitWorkplanbidsOptions
): Promise<WorkPlanBidListResponse>;

/** Options for {@link getWorkforcemanagementBusinessunits}. */
export interface getWorkforcemanagementBusinessunitsOptions {
  /**
   * If specified, the list of business units for which the user is authorized to use the requested feature will be returned
   * Allowed values: AgentHistoricalAdherence, AgentHistoricalAdherenceConformance, AgentSchedule, AgentAdherenceAdjustments, AgentTimeOffRequest, AgentWorkPlanBid, AgentScheduleBid, AgentScheduleChangeConstraint, AgentShiftActivityRule, AgentShiftTrade, AlternativeShift, Coaching, Learning, AgentUnavailableTimes, AgentSelfScheduleJob, AgentSelfScheduleOffers, AgentSelfScheduleQuery, AgentSelfScheduleActivityMove, SelfScheduleSettings, AgentSelfScheduleSettings, AgentOpportunitiesQuery, AgentOpportunitiesEnrollments, AgentOpportunitiesEnrollmentsStatuses, AgentOpportunitySettings, AgentSchedulingPreferencesQuery, AgentSchedulingPreferences, AgentSchedulingPreferencesSettings, ActivityCodes, ActivityPlans, ActivityPlanDeletionJob, ActivityPlanOccurrenceDeletionJob, ActivityPlanOccurrenceRunJob, ActivityPlanOccurrenceSessionDeletionJob, ActivityPlanOccurrenceSessionUsersDeletionJob, ActivityPlanSessionCreateJob, ActivityPlanSessionEditJob, ActivityPlanSummary, ActivityPlanRuleQuery, ActivityPlanRunJob, AdherenceAdjustmentsSettings, AdherenceAdjustmentsReasonCodes, AdherenceAdjustments, UnavailableTimes, Agents, BuActivityCodes, BusinessUnits, CapacityPlan, CapacityPlanForecast, CapacityPlanForecastInputs, CapacityPlanPerformancePrediction, ContinuousForecast, MainForecastDiagnostics, PredictionsForecastingScenarioJobs, PredictionsForecastingScenarios, HistoricalAdherence, HistoricalShrinkage, IntradayMonitoring, BuIntradayMonitoring, ManagementUnits, RealTimeAdherence, Schedules, BuSchedules, ServiceGoalTemplates, PlanningGroups, PlanningGroupsRoutePathsActuals, LongTermStaffing, ShiftTrading, ShortTermForecasts, BuShortTermForecasts, StaffingGroups, TimeOffPlans, TimeOffRequests, TimeOffLimits, WorkPlanBids, WorkPlanBidGroups, WorkPlanRotations, WorkPlans, ScheduleBid, ScheduleBidGroup, ScheduleChangeConstraint, ScheduleChangeConstraintBulk, ScheduleChangeConstraintListing, ScheduleChangeConstraintWorkPlans, ShiftActivityRule, ShiftActivityRuleBulk, ShiftActivityRuleListing, ShiftActivityRuleWorkPlans, Opportunities, OpportunitySettings, OpportunitiesQuery, OpportunitiesEnrollmentsQuery, OpportunitiesExternalActivitiesQuery, OpportunitiesStatuses, OpportunitiesEnrollmentsStatuses, SchedulingPreferencesQuery, SchedulingPreferencesSettings, SchedulingPreferencesSchedulesQuery, SchedulingPreferencesSettingsQuery, DecisionMetrics
   */
  feature?: string;
  /**
   * If specified, the list of business units belonging to the specified division will be returned
   */
  divisionId?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunits calls the GET /api/v2/workforcemanagement/businessunits endpoint. Get business units
 */
export declare function getWorkforcemanagementBusinessunits(
  client: GenesysPKCEClient,
  options?: getWorkforcemanagementBusinessunitsOptions
): Promise<BusinessUnitListing>;

/** Options for {@link getWorkforcemanagementBusinessunitsDivisionviews}. */
export interface getWorkforcemanagementBusinessunitsDivisionviewsOptions {
  /**
   * The divisionIds to filter by. If omitted, will return business units in all divisions
   */
  divisionId?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementBusinessunitsDivisionviews calls the GET /api/v2/workforcemanagement/businessunits/divisionviews endpoint. Get business units across divisions
 */
export declare function getWorkforcemanagementBusinessunitsDivisionviews(
  client: GenesysPKCEClient,
  options?: getWorkforcemanagementBusinessunitsDivisionviewsOptions
): Promise<BusinessUnitListing>;

/** Options for {@link getWorkforcemanagementCalendarDataIcs}. */
export interface getWorkforcemanagementCalendarDataIcsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementCalendarDataIcs calls the GET /api/v2/workforcemanagement/calendar/data/ics endpoint. Get ics formatted calendar based on shareable link
 */
export declare function getWorkforcemanagementCalendarDataIcs(
  client: GenesysPKCEClient,
  calendarId: string,
  options?: getWorkforcemanagementCalendarDataIcsOptions
): Promise<string>;

/** Options for {@link getWorkforcemanagementCalendarUrlIcs}. */
export interface getWorkforcemanagementCalendarUrlIcsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementCalendarUrlIcs calls the GET /api/v2/workforcemanagement/calendar/url/ics endpoint. Get existing calendar link for the current user
 */
export declare function getWorkforcemanagementCalendarUrlIcs(
  client: GenesysPKCEClient,
  options?: getWorkforcemanagementCalendarUrlIcsOptions
): Promise<CalendarUrlResponse>;

/** Options for {@link getWorkforcemanagementHistoricaldataBulkRemoveJob}. */
export interface getWorkforcemanagementHistoricaldataBulkRemoveJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementHistoricaldataBulkRemoveJob calls the GET /api/v2/workforcemanagement/historicaldata/bulk/remove/jobs/{jobId} endpoint. Retrieves delete job status for historical data imports associated with the job id
 */
export declare function getWorkforcemanagementHistoricaldataBulkRemoveJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getWorkforcemanagementHistoricaldataBulkRemoveJobOptions
): Promise<HistoricalImportDeleteFilesJobResponse>;

/** Options for {@link getWorkforcemanagementHistoricaldataBulkRemoveJobs}. */
export interface getWorkforcemanagementHistoricaldataBulkRemoveJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementHistoricaldataBulkRemoveJobs calls the GET /api/v2/workforcemanagement/historicaldata/bulk/remove/jobs endpoint. Retrieves all delete job status for historical data
 */
export declare function getWorkforcemanagementHistoricaldataBulkRemoveJobs(
  client: GenesysPKCEClient,
  options?: getWorkforcemanagementHistoricaldataBulkRemoveJobsOptions
): Promise<HistoricalImportOverallDeleteStatusResponse>;

/** Options for {@link getWorkforcemanagementHistoricaldataImportstatus}. */
export interface getWorkforcemanagementHistoricaldataImportstatusOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementHistoricaldataImportstatus calls the GET /api/v2/workforcemanagement/historicaldata/importstatus endpoint. Retrieves status of the historical data imports of the organization
 */
export declare function getWorkforcemanagementHistoricaldataImportstatus(
  client: GenesysPKCEClient,
  options?: getWorkforcemanagementHistoricaldataImportstatusOptions
): Promise<HistoricalImportStatusListing>;

/** Options for {@link getWorkforcemanagementHistoricaldataImportstatusJobId}. */
export interface getWorkforcemanagementHistoricaldataImportstatusJobIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementHistoricaldataImportstatusJobId calls the GET /api/v2/workforcemanagement/historicaldata/importstatus/{jobId} endpoint. Retrieves status of the historical data imports associated with job id
 */
export declare function getWorkforcemanagementHistoricaldataImportstatusJobId(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getWorkforcemanagementHistoricaldataImportstatusJobIdOptions
): Promise<HistoricalImportStatusJobResponse>;

/** Options for {@link getWorkforcemanagementIntegrationsHris}. */
export interface getWorkforcemanagementIntegrationsHrisOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementIntegrationsHris calls the GET /api/v2/workforcemanagement/integrations/hris endpoint. Get integrations
 */
export declare function getWorkforcemanagementIntegrationsHris(
  client: GenesysPKCEClient,
  options?: getWorkforcemanagementIntegrationsHrisOptions
): Promise<WfmIntegrationListing>;

/** Options for {@link getWorkforcemanagementIntegrationsHrisTimeofftypesJob}. */
export interface getWorkforcemanagementIntegrationsHrisTimeofftypesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementIntegrationsHrisTimeofftypesJob calls the GET /api/v2/workforcemanagement/integrations/hris/timeofftypes/jobs/{jobId} endpoint. Query the results of time off types job
 */
export declare function getWorkforcemanagementIntegrationsHrisTimeofftypesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getWorkforcemanagementIntegrationsHrisTimeofftypesJobOptions
): Promise<HrisTimeOffTypesJobResponse>;

/** Options for {@link getWorkforcemanagementManagementunit}. */
export interface getWorkforcemanagementManagementunitOptions {
  /**
   * Allowed values: settings, settings.adherence, settings.timeOff, settings.scheduling, settings.shortTermForecasting, settings.shiftTrading
   */
  expand?: ("settings" | "settings.adherence" | "settings.timeOff" | "settings.scheduling" | "settings.shortTermForecasting" | "settings.shiftTrading")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementManagementunit calls the GET /api/v2/workforcemanagement/managementunits/{managementUnitId} endpoint. Get management unit
 * 
 * settings.shortTermForecasting is deprecated and now lives on the business unit
 */
export declare function getWorkforcemanagementManagementunit(
  client: GenesysPKCEClient,
  managementUnitId: string,
  options?: getWorkforcemanagementManagementunitOptions
): Promise<ManagementUnit>;

/** Options for {@link getWorkforcemanagementManagementunitActivitycodes}. */
export interface getWorkforcemanagementManagementunitActivitycodesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementManagementunitActivitycodes calls the GET /api/v2/workforcemanagement/managementunits/{managementUnitId}/activitycodes endpoint. Deprecated: Instead use /api/v2/workforcemanagement/businessunits/{businessUnitId}/activitycodes. Get the list of activity codes
 * @deprecated
 */
export declare function getWorkforcemanagementManagementunitActivitycodes(
  client: GenesysPKCEClient,
  managementUnitId: string,
  options?: getWorkforcemanagementManagementunitActivitycodesOptions
): Promise<ActivityCodeContainer>;

/** Options for {@link getWorkforcemanagementManagementunitAdherence}. */
export interface getWorkforcemanagementManagementunitAdherenceOptions {
  /**
   * Force the result of this operation to be sent via download service.  For testing/app development purposes
   */
  forceDownloadService?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementManagementunitAdherence calls the GET /api/v2/workforcemanagement/managementunits/{managementUnitId}/adherence endpoint. Get a list of user schedule adherence records for the requested management unit
 */
export declare function getWorkforcemanagementManagementunitAdherence(
  client: GenesysPKCEClient,
  managementUnitId: string,
  options?: getWorkforcemanagementManagementunitAdherenceOptions
): Promise<UserScheduleAdherenceListing>;

/** Options for {@link getWorkforcemanagementManagementunitAgent}. */
export interface getWorkforcemanagementManagementunitAgentOptions {
  /**
   * Excludes all capabilities of the agent such as queues, languages, and skills
   */
  excludeCapabilities?: boolean;
  /**
   * Allowed values: workPlanOverrides
   */
  expand?: ("workPlanOverrides")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementManagementunitAgent calls the GET /api/v2/workforcemanagement/managementunits/{managementUnitId}/agents/{agentId} endpoint. Get data for agent in the management unit
 */
export declare function getWorkforcemanagementManagementunitAgent(
  client: GenesysPKCEClient,
  managementUnitId: string,
  agentId: string,
  options?: getWorkforcemanagementManagementunitAgentOptions
): Promise<WfmAgent>;

/** Options for {@link getWorkforcemanagementManagementunitAgentShifttrades}. */
export interface getWorkforcemanagementManagementunitAgentShifttradesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementManagementunitAgentShifttrades calls the GET /api/v2/workforcemanagement/managementunits/{managementUnitId}/agents/{agentId}/shifttrades endpoint. Gets all the shift trades for a given agent
 * 
 * Deprecated. Use new route instead (/businessunits/{businessUnitId}/shifttrading/trades/query/jobs)
 * @deprecated
 */
export declare function getWorkforcemanagementManagementunitAgentShifttrades(
  client: GenesysPKCEClient,
  managementUnitId: string,
  agentId: string,
  options?: getWorkforcemanagementManagementunitAgentShifttradesOptions
): Promise<ShiftTradeListResponse>;

/** Options for {@link getWorkforcemanagementManagementunitDecisionmetrics}. */
export interface getWorkforcemanagementManagementunitDecisionmetricsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementManagementunitDecisionmetrics calls the GET /api/v2/workforcemanagement/managementunits/{managementUnitId}/decisionmetrics endpoint. Gets the decision metrics of all user in given management unit
 */
export declare function getWorkforcemanagementManagementunitDecisionmetrics(
  client: GenesysPKCEClient,
  managementUnitId: string,
  options?: getWorkforcemanagementManagementunitDecisionmetricsOptions
): Promise<DecisionMetricsResponse>;

/** Options for {@link getWorkforcemanagementManagementunitSelfscheduleSettings}. */
export interface getWorkforcemanagementManagementunitSelfscheduleSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementManagementunitSelfscheduleSettings calls the GET /api/v2/workforcemanagement/managementunits/{managementUnitId}/selfschedule/settings endpoint. Get admin self-scheduling settings for a management unit
 */
export declare function getWorkforcemanagementManagementunitSelfscheduleSettings(
  client: GenesysPKCEClient,
  managementUnitId: string,
  options?: getWorkforcemanagementManagementunitSelfscheduleSettingsOptions
): Promise<SelfScheduleManagementUnitSettings>;

/** Options for {@link getWorkforcemanagementManagementunitShifttradesMatched}. */
export interface getWorkforcemanagementManagementunitShifttradesMatchedOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementManagementunitShifttradesMatched calls the GET /api/v2/workforcemanagement/managementunits/{managementUnitId}/shifttrades/matched endpoint. Gets a summary of all shift trades in the matched state
 * 
 * Deprecated. Use new route instead (/businessunits/{businessUnitId}/shifttrading/weeks/summary/jobs)
 * @deprecated
 */
export declare function getWorkforcemanagementManagementunitShifttradesMatched(
  client: GenesysPKCEClient,
  managementUnitId: string,
  options?: getWorkforcemanagementManagementunitShifttradesMatchedOptions
): Promise<ShiftTradeMatchesSummaryResponse>;

/** Options for {@link getWorkforcemanagementManagementunitShifttradesUsers}. */
export interface getWorkforcemanagementManagementunitShifttradesUsersOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementManagementunitShifttradesUsers calls the GET /api/v2/workforcemanagement/managementunits/{managementUnitId}/shifttrades/users endpoint. Gets list of users available for whom you can send direct shift trade requests
 */
export declare function getWorkforcemanagementManagementunitShifttradesUsers(
  client: GenesysPKCEClient,
  managementUnitId: string,
  options?: getWorkforcemanagementManagementunitShifttradesUsersOptions
): Promise<WfmUserEntityListing>;

/** Options for {@link getWorkforcemanagementManagementunitTimeofflimit}. */
export interface getWorkforcemanagementManagementunitTimeofflimitOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementManagementunitTimeofflimit calls the GET /api/v2/workforcemanagement/managementunits/{managementUnitId}/timeofflimits/{timeOffLimitId} endpoint. Gets a time off limit object
 * 
 * Returns properties of time off limit object, but not daily values. Deprecated: Use /api/v2/workforcemanagement/businessunits/{businessUnitId}/timeofflimits/{timeOffLimitId} instead
 * @deprecated
 */
export declare function getWorkforcemanagementManagementunitTimeofflimit(
  client: GenesysPKCEClient,
  managementUnitId: string,
  timeOffLimitId: string,
  options?: getWorkforcemanagementManagementunitTimeofflimitOptions
): Promise<TimeOffLimit>;

/** Options for {@link getWorkforcemanagementManagementunitTimeofflimits}. */
export interface getWorkforcemanagementManagementunitTimeofflimitsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementManagementunitTimeofflimits calls the GET /api/v2/workforcemanagement/managementunits/{managementUnitId}/timeofflimits endpoint. Gets a list of time off limit objects under management unit.
 * 
 * Currently only one time off limit object is allowed under management unit, so the list contains either 0 or 1 element. Deprecated: Use /api/v2/workforcemanagement/businessunits/{businessUnitId}/timeofflimits instead
 * @deprecated
 */
export declare function getWorkforcemanagementManagementunitTimeofflimits(
  client: GenesysPKCEClient,
  managementUnitId: string,
  options?: getWorkforcemanagementManagementunitTimeofflimitsOptions
): Promise<TimeOffLimitListing>;

/** Options for {@link getWorkforcemanagementManagementunitTimeoffplan}. */
export interface getWorkforcemanagementManagementunitTimeoffplanOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementManagementunitTimeoffplan calls the GET /api/v2/workforcemanagement/managementunits/{managementUnitId}/timeoffplans/{timeOffPlanId} endpoint. Gets a time off plan. Deprecated: Use /api/v2/workforcemanagement/businessunits/{businessUnitId}/timeoffplans/{timeOffPlanId} instead
 * @deprecated
 */
export declare function getWorkforcemanagementManagementunitTimeoffplan(
  client: GenesysPKCEClient,
  managementUnitId: string,
  timeOffPlanId: string,
  options?: getWorkforcemanagementManagementunitTimeoffplanOptions
): Promise<TimeOffPlan>;

/** Options for {@link getWorkforcemanagementManagementunitTimeoffplans}. */
export interface getWorkforcemanagementManagementunitTimeoffplansOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementManagementunitTimeoffplans calls the GET /api/v2/workforcemanagement/managementunits/{managementUnitId}/timeoffplans endpoint. Gets a list of time off plans. Deprecated: Use /api/v2/workforcemanagement/businessunits/{businessUnitId}/timeoffplans instead
 * @deprecated
 */
export declare function getWorkforcemanagementManagementunitTimeoffplans(
  client: GenesysPKCEClient,
  managementUnitId: string,
  options?: getWorkforcemanagementManagementunitTimeoffplansOptions
): Promise<TimeOffPlanListing>;

/** Options for {@link getWorkforcemanagementManagementunitUserTimeoffrequest}. */
export interface getWorkforcemanagementManagementunitUserTimeoffrequestOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementManagementunitUserTimeoffrequest calls the GET /api/v2/workforcemanagement/managementunits/{managementUnitId}/users/{userId}/timeoffrequests/{timeOffRequestId} endpoint. Get a time off request
 */
export declare function getWorkforcemanagementManagementunitUserTimeoffrequest(
  client: GenesysPKCEClient,
  managementUnitId: string,
  userId: string,
  timeOffRequestId: string,
  options?: getWorkforcemanagementManagementunitUserTimeoffrequestOptions
): Promise<TimeOffRequestResponse>;

/** Options for {@link getWorkforcemanagementManagementunitUserTimeoffrequestTimeofflimits}. */
export interface getWorkforcemanagementManagementunitUserTimeoffrequestTimeofflimitsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementManagementunitUserTimeoffrequestTimeofflimits calls the GET /api/v2/workforcemanagement/managementunits/{managementUnitId}/users/{userId}/timeoffrequests/{timeOffRequestId}/timeofflimits endpoint. Retrieves time off limit, allocated and waitlisted values according to specific time off request
 */
export declare function getWorkforcemanagementManagementunitUserTimeoffrequestTimeofflimits(
  client: GenesysPKCEClient,
  managementUnitId: string,
  userId: string,
  timeOffRequestId: string,
  options?: getWorkforcemanagementManagementunitUserTimeoffrequestTimeofflimitsOptions
): Promise<QueryTimeOffLimitValuesResponse>;

/** Options for {@link getWorkforcemanagementManagementunitUserTimeoffrequests}. */
export interface getWorkforcemanagementManagementunitUserTimeoffrequestsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementManagementunitUserTimeoffrequests calls the GET /api/v2/workforcemanagement/managementunits/{managementUnitId}/users/{userId}/timeoffrequests endpoint. Get a list of time off requests for a given user
 */
export declare function getWorkforcemanagementManagementunitUserTimeoffrequests(
  client: GenesysPKCEClient,
  managementUnitId: string,
  userId: string,
  options?: getWorkforcemanagementManagementunitUserTimeoffrequestsOptions
): Promise<TimeOffRequestList>;

/** Options for {@link getWorkforcemanagementManagementunitUsers}. */
export interface getWorkforcemanagementManagementunitUsersOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementManagementunitUsers calls the GET /api/v2/workforcemanagement/managementunits/{managementUnitId}/users endpoint. Get users in the management unit
 */
export declare function getWorkforcemanagementManagementunitUsers(
  client: GenesysPKCEClient,
  managementUnitId: string,
  options?: getWorkforcemanagementManagementunitUsersOptions
): Promise<WfmUserEntityListing>;

/** Options for {@link getWorkforcemanagementManagementunitWeekSchedule}. */
export interface getWorkforcemanagementManagementunitWeekScheduleOptions {
  /**
   * Which fields, if any, to expand
   * Allowed values: generationResults, headcountForecast
   */
  expand?: "generationResults" | "headcountForecast";
  /**
   * Force the result of this operation to be sent via download service.  For testing/app development purposes
   */
  forceDownloadService?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementManagementunitWeekSchedule calls the GET /api/v2/workforcemanagement/managementunits/{managementUnitId}/weeks/{weekId}/schedules/{scheduleId} endpoint. Deprecated.  Use the equivalent business unit resource instead. Get a week schedule
 * @deprecated
 */
export declare function getWorkforcemanagementManagementunitWeekSchedule(
  client: GenesysPKCEClient,
  managementUnitId: string,
  weekId: string,
  scheduleId: string,
  options?: getWorkforcemanagementManagementunitWeekScheduleOptions
): Promise<WeekScheduleResponse>;

/** Options for {@link getWorkforcemanagementManagementunitWeekSchedules}. */
export interface getWorkforcemanagementManagementunitWeekSchedulesOptions {
  /**
   * Return only published schedules
   */
  includeOnlyPublished?: boolean;
  /**
   * The start date of the earliest week to query in yyyy-MM-dd format
   */
  earliestWeekDate?: string;
  /**
   * The start date of the latest week to query in yyyy-MM-dd format
   */
  latestWeekDate?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementManagementunitWeekSchedules calls the GET /api/v2/workforcemanagement/managementunits/{managementUnitId}/weeks/{weekId}/schedules endpoint. Deprecated.  Use the equivalent business unit resource instead. Get the list of schedules in a week in management unit
 * @deprecated
 */
export declare function getWorkforcemanagementManagementunitWeekSchedules(
  client: GenesysPKCEClient,
  managementUnitId: string,
  weekId: string,
  options?: getWorkforcemanagementManagementunitWeekSchedulesOptions
): Promise<WeekScheduleListResponse>;

/** Options for {@link getWorkforcemanagementManagementunitWeekShifttrades}. */
export interface getWorkforcemanagementManagementunitWeekShifttradesOptions {
  /**
   * Whether to evaluate the matches for violations
   * Default: true
   */
  evaluateMatches?: boolean;
  /**
   * Whether to include all shift trades with either the initiating shift or the receiving shift in the week
   * Default: null
   */
  includeCrossWeekShifts?: boolean;
  /**
   * Force the result of this operation to be sent via download service. For testing/app development purposes
   */
  forceDownloadService?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementManagementunitWeekShifttrades calls the GET /api/v2/workforcemanagement/managementunits/{managementUnitId}/weeks/{weekDateId}/shifttrades endpoint. Gets all the shift trades for a given week
 * 
 * Deprecated. Use new route instead (/businessunits/{businessUnitId}/shifttrading/trades/evaluate/jobs)
 * @deprecated
 */
export declare function getWorkforcemanagementManagementunitWeekShifttrades(
  client: GenesysPKCEClient,
  managementUnitId: string,
  weekDateId: string,
  options?: getWorkforcemanagementManagementunitWeekShifttradesOptions
): Promise<WeekShiftTradeListResponse>;

/** Options for {@link getWorkforcemanagementManagementunitWorkplan}. */
export interface getWorkforcemanagementManagementunitWorkplanOptions {
  /**
   * limit response to the specified fields
   * Allowed values: agentCount, agents, optionalDays, shifts, shiftStartVariances
   */
  includeOnly?: ("agentCount" | "agents" | "optionalDays" | "shifts" | "shiftStartVariances")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementManagementunitWorkplan calls the GET /api/v2/workforcemanagement/managementunits/{managementUnitId}/workplans/{workPlanId} endpoint. Get a work plan
 */
export declare function getWorkforcemanagementManagementunitWorkplan(
  client: GenesysPKCEClient,
  managementUnitId: string,
  workPlanId: string,
  options?: getWorkforcemanagementManagementunitWorkplanOptions
): Promise<WorkPlan>;

/** Options for {@link getWorkforcemanagementManagementunitWorkplanrotation}. */
export interface getWorkforcemanagementManagementunitWorkplanrotationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementManagementunitWorkplanrotation calls the GET /api/v2/workforcemanagement/managementunits/{managementUnitId}/workplanrotations/{workPlanRotationId} endpoint. Get a work plan rotation
 */
export declare function getWorkforcemanagementManagementunitWorkplanrotation(
  client: GenesysPKCEClient,
  managementUnitId: string,
  workPlanRotationId: string,
  options?: getWorkforcemanagementManagementunitWorkplanrotationOptions
): Promise<WorkPlanRotationResponse>;

/** Options for {@link getWorkforcemanagementManagementunitWorkplanrotations}. */
export interface getWorkforcemanagementManagementunitWorkplanrotationsOptions {
  /**
   * Allowed values: agents
   */
  expand?: ("agents")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementManagementunitWorkplanrotations calls the GET /api/v2/workforcemanagement/managementunits/{managementUnitId}/workplanrotations endpoint. Get work plan rotations
 */
export declare function getWorkforcemanagementManagementunitWorkplanrotations(
  client: GenesysPKCEClient,
  managementUnitId: string,
  options?: getWorkforcemanagementManagementunitWorkplanrotationsOptions
): Promise<WorkPlanRotationListResponse>;

/** Options for {@link getWorkforcemanagementManagementunitWorkplans}. */
export interface getWorkforcemanagementManagementunitWorkplansOptions {
  /**
   * Include to access additional data on the work plans
   * Allowed values: agentCount, agents, optionalDays, shifts, shiftStartVariances, details
   */
  expand?: ("agentCount" | "agents" | "optionalDays" | "shifts" | "shiftStartVariances" | "details")[];
  /**
   * Exclude specific data on the work plans from the response
   * Allowed values: shifts.activities
   */
  exclude?: ("shifts.activities")[];
  /**
   * Force the result of this operation to be sent via download service. For testing/app development purposes
   */
  forceDownloadService?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementManagementunitWorkplans calls the GET /api/v2/workforcemanagement/managementunits/{managementUnitId}/workplans endpoint. Get work plans
 * 
 * "expand=details" is deprecated
 */
export declare function getWorkforcemanagementManagementunitWorkplans(
  client: GenesysPKCEClient,
  managementUnitId: string,
  options?: getWorkforcemanagementManagementunitWorkplansOptions
): Promise<WorkPlanListResponse>;

/** Options for {@link getWorkforcemanagementManagementunits}. */
export interface getWorkforcemanagementManagementunitsOptions {
  /**
   * Deprecated, paging is not supported
   */
  pageSize?: number;
  /**
   * Deprecated, paging is not supported
   */
  pageNumber?: number;
  /**
   * Deprecated, expand settings on the single MU route
   * Allowed values: details
   */
  expand?: "details";
  /**
   * If specified, the list of management units for which the user is authorized to use the requested feature will be returned
   * Allowed values: AgentHistoricalAdherence, AgentHistoricalAdherenceConformance, AgentSchedule, AgentAdherenceAdjustments, AgentTimeOffRequest, AgentWorkPlanBid, AgentScheduleBid, AgentScheduleChangeConstraint, AgentShiftActivityRule, AgentShiftTrade, AlternativeShift, Coaching, Learning, AgentUnavailableTimes, AgentSelfScheduleJob, AgentSelfScheduleOffers, AgentSelfScheduleQuery, AgentSelfScheduleActivityMove, SelfScheduleSettings, AgentSelfScheduleSettings, AgentOpportunitiesQuery, AgentOpportunitiesEnrollments, AgentOpportunitiesEnrollmentsStatuses, AgentOpportunitySettings, AgentSchedulingPreferencesQuery, AgentSchedulingPreferences, AgentSchedulingPreferencesSettings, ActivityCodes, ActivityPlans, ActivityPlanDeletionJob, ActivityPlanOccurrenceDeletionJob, ActivityPlanOccurrenceRunJob, ActivityPlanOccurrenceSessionDeletionJob, ActivityPlanOccurrenceSessionUsersDeletionJob, ActivityPlanSessionCreateJob, ActivityPlanSessionEditJob, ActivityPlanSummary, ActivityPlanRuleQuery, ActivityPlanRunJob, AdherenceAdjustmentsSettings, AdherenceAdjustmentsReasonCodes, AdherenceAdjustments, UnavailableTimes, Agents, BuActivityCodes, BusinessUnits, CapacityPlan, CapacityPlanForecast, CapacityPlanForecastInputs, CapacityPlanPerformancePrediction, ContinuousForecast, MainForecastDiagnostics, PredictionsForecastingScenarioJobs, PredictionsForecastingScenarios, HistoricalAdherence, HistoricalShrinkage, IntradayMonitoring, BuIntradayMonitoring, ManagementUnits, RealTimeAdherence, Schedules, BuSchedules, ServiceGoalTemplates, PlanningGroups, PlanningGroupsRoutePathsActuals, LongTermStaffing, ShiftTrading, ShortTermForecasts, BuShortTermForecasts, StaffingGroups, TimeOffPlans, TimeOffRequests, TimeOffLimits, WorkPlanBids, WorkPlanBidGroups, WorkPlanRotations, WorkPlans, ScheduleBid, ScheduleBidGroup, ScheduleChangeConstraint, ScheduleChangeConstraintBulk, ScheduleChangeConstraintListing, ScheduleChangeConstraintWorkPlans, ShiftActivityRule, ShiftActivityRuleBulk, ShiftActivityRuleListing, ShiftActivityRuleWorkPlans, Opportunities, OpportunitySettings, OpportunitiesQuery, OpportunitiesEnrollmentsQuery, OpportunitiesExternalActivitiesQuery, OpportunitiesStatuses, OpportunitiesEnrollmentsStatuses, SchedulingPreferencesQuery, SchedulingPreferencesSettings, SchedulingPreferencesSchedulesQuery, SchedulingPreferencesSettingsQuery, DecisionMetrics
   */
  feature?: string;
  /**
   * If specified, the list of management units belonging to the specified division will be returned
   */
  divisionId?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementManagementunits calls the GET /api/v2/workforcemanagement/managementunits endpoint. Get management units
 */
export declare function getWorkforcemanagementManagementunits(
  client: GenesysPKCEClient,
  options?: getWorkforcemanagementManagementunitsOptions
): Promise<ManagementUnitListing>;

/**
 * getWorkforcemanagementManagementunitsAllPages calls the GET /api/v2/workforcemanagement/managementunits endpoint for every page and returns all entities. Get management units
 */
export declare function getWorkforcemanagementManagementunitsAllPages(
  client: GenesysPKCEClient,
  options?: getWorkforcemanagementManagementunitsOptions
): Promise<ManagementUnit[]>;

/** Options for {@link getWorkforcemanagementManagementunitsDivisionviews}. */
export interface getWorkforcemanagementManagementunitsDivisionviewsOptions {
  /**
   * The divisionIds to filter by. If omitted, will return all divisions
   */
  divisionId?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementManagementunitsDivisionviews calls the GET /api/v2/workforcemanagement/managementunits/divisionviews endpoint. Get management units across divisions
 */
export declare function getWorkforcemanagementManagementunitsDivisionviews(
  client: GenesysPKCEClient,
  options?: getWorkforcemanagementManagementunitsDivisionviewsOptions
): Promise<ManagementUnitListing>;

/** Options for {@link getWorkforcemanagementNotifications}. */
export interface getWorkforcemanagementNotificationsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementNotifications calls the GET /api/v2/workforcemanagement/notifications endpoint. Get a list of notifications for the current user
 * 
 * Notifications are only initially sent if you have the relevant Notify and Edit permissions
 */
export declare function getWorkforcemanagementNotifications(
  client: GenesysPKCEClient,
  options?: getWorkforcemanagementNotificationsOptions
): Promise<NotificationsResponse>;

/** Options for {@link getWorkforcemanagementSchedulebidPreference}. */
export interface getWorkforcemanagementSchedulebidPreferenceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementSchedulebidPreference calls the GET /api/v2/workforcemanagement/schedulebids/{bidId}/preference endpoint. Gets an agent's schedule bidding preference
 */
export declare function getWorkforcemanagementSchedulebidPreference(
  client: GenesysPKCEClient,
  bidId: string,
  options?: getWorkforcemanagementSchedulebidPreferenceOptions
): Promise<AgentScheduleBiddingPreferenceResponse>;

/** Options for {@link getWorkforcemanagementSchedulebidSchedulesets}. */
export interface getWorkforcemanagementSchedulebidSchedulesetsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementSchedulebidSchedulesets calls the GET /api/v2/workforcemanagement/schedulebids/{bidId}/schedulesets endpoint. Gets an agent's schedule sets for a bid
 */
export declare function getWorkforcemanagementSchedulebidSchedulesets(
  client: GenesysPKCEClient,
  bidId: string,
  options?: getWorkforcemanagementSchedulebidSchedulesetsOptions
): Promise<AgentScheduleBidScheduleSetResponse>;

/** Options for {@link getWorkforcemanagementSchedulebids}. */
export interface getWorkforcemanagementSchedulebidsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementSchedulebids calls the GET /api/v2/workforcemanagement/schedulebids endpoint. Gets the list of schedule bids that belong to an agent. It will fetch an open bid or upcoming bid or a bid that is closed recently
 */
export declare function getWorkforcemanagementSchedulebids(
  client: GenesysPKCEClient,
  options?: getWorkforcemanagementSchedulebidsOptions
): Promise<AgentScheduleBids>;

/** Options for {@link getWorkforcemanagementSchedulingjob}. */
export interface getWorkforcemanagementSchedulingjobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementSchedulingjob calls the GET /api/v2/workforcemanagement/schedulingjobs/{jobId} endpoint. Get status of the scheduling job
 */
export declare function getWorkforcemanagementSchedulingjob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getWorkforcemanagementSchedulingjobOptions
): Promise<SchedulingStatusResponse>;

/** Options for {@link getWorkforcemanagementSelfscheduleActivitymove}. */
export interface getWorkforcemanagementSelfscheduleActivitymoveOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementSelfscheduleActivitymove calls the GET /api/v2/workforcemanagement/selfschedule/activitymoves/{activityMoveId} endpoint. Lookup a single agent activity move based on its identifier
 */
export declare function getWorkforcemanagementSelfscheduleActivitymove(
  client: GenesysPKCEClient,
  activityMoveId: string,
  options?: getWorkforcemanagementSelfscheduleActivitymoveOptions
): Promise<SelfScheduleActivityMoveListItem>;

/** Options for {@link getWorkforcemanagementSelfscheduleJob}. */
export interface getWorkforcemanagementSelfscheduleJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementSelfscheduleJob calls the GET /api/v2/workforcemanagement/selfschedule/jobs/{jobId} endpoint. View result of create self-schedule activity move operation. Only the user who started the operation can query the status
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 */
export declare function getWorkforcemanagementSelfscheduleJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getWorkforcemanagementSelfscheduleJobOptions
): Promise<SelfScheduleJob>;

/** Options for {@link getWorkforcemanagementSelfscheduleOffersJob}. */
export interface getWorkforcemanagementSelfscheduleOffersJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementSelfscheduleOffersJob calls the GET /api/v2/workforcemanagement/selfschedule/offers/jobs/{jobId} endpoint. View result of self-schedule search for best time for offer operation. Only the user who started the operation can query the status
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 */
export declare function getWorkforcemanagementSelfscheduleOffersJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getWorkforcemanagementSelfscheduleOffersJobOptions
): Promise<SelfScheduleOffersJob>;

/** Options for {@link getWorkforcemanagementSelfscheduleQuery}. */
export interface getWorkforcemanagementSelfscheduleQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementSelfscheduleQuery calls the GET /api/v2/workforcemanagement/selfschedule/query endpoint. Query self-schedule activity moves for agent
 */
export declare function getWorkforcemanagementSelfscheduleQuery(
  client: GenesysPKCEClient,
  options?: getWorkforcemanagementSelfscheduleQueryOptions
): Promise<SelfScheduleQuery>;

/** Options for {@link getWorkforcemanagementSelfscheduleSettings}. */
export interface getWorkforcemanagementSelfscheduleSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementSelfscheduleSettings calls the GET /api/v2/workforcemanagement/selfschedule/settings endpoint. Agent gets the self-schedule management unit settings.
 */
export declare function getWorkforcemanagementSelfscheduleSettings(
  client: GenesysPKCEClient,
  options?: getWorkforcemanagementSelfscheduleSettingsOptions
): Promise<SelfScheduleAgentManagementUnitSettings>;

/** Options for {@link getWorkforcemanagementShifttrades}. */
export interface getWorkforcemanagementShifttradesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementShifttrades calls the GET /api/v2/workforcemanagement/shifttrades endpoint. Gets all of my shift trades
 * 
 * Deprecated. Use new route instead (/shifttrading/trades/mine/query/jobs)
 * @deprecated
 */
export declare function getWorkforcemanagementShifttrades(
  client: GenesysPKCEClient,
  options?: getWorkforcemanagementShifttradesOptions
): Promise<ShiftTradeListResponse>;

/** Options for {@link getWorkforcemanagementShifttradingTradeJob}. */
export interface getWorkforcemanagementShifttradingTradeJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementShifttradingTradeJob calls the GET /api/v2/workforcemanagement/shifttrading/trades/{tradeId}/jobs/{jobId} endpoint. View result of update trade operation. Only the user who started the operation can query the status
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 */
export declare function getWorkforcemanagementShifttradingTradeJob(
  client: GenesysPKCEClient,
  tradeId: string,
  jobId: string,
  options?: getWorkforcemanagementShifttradingTradeJobOptions
): Promise<ShiftTradeUpdateTradeJobResponse>;

/** Options for {@link getWorkforcemanagementShifttradingTradeMatchJob}. */
export interface getWorkforcemanagementShifttradingTradeMatchJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementShifttradingTradeMatchJob calls the GET /api/v2/workforcemanagement/shifttrading/trades/{tradeId}/match/jobs/{jobId} endpoint. View result of match shift trade operation. Only the receiving user who started the operation can query the status.
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 */
export declare function getWorkforcemanagementShifttradingTradeMatchJob(
  client: GenesysPKCEClient,
  tradeId: string,
  jobId: string,
  options?: getWorkforcemanagementShifttradingTradeMatchJobOptions
): Promise<ShiftTradeMatchTradeJobResponse>;

/** Options for {@link getWorkforcemanagementShifttradingTradeStateJob}. */
export interface getWorkforcemanagementShifttradingTradeStateJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementShifttradingTradeStateJob calls the GET /api/v2/workforcemanagement/shifttrading/trades/{tradeId}/state/jobs/{jobId} endpoint. View result of update trade state operation. Only the user who started the operation can query the status.
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 */
export declare function getWorkforcemanagementShifttradingTradeStateJob(
  client: GenesysPKCEClient,
  tradeId: string,
  jobId: string,
  options?: getWorkforcemanagementShifttradingTradeStateJobOptions
): Promise<ShiftTradeUpdateTradeStateJobResponse>;

/** Options for {@link getWorkforcemanagementShifttradingTradesJob}. */
export interface getWorkforcemanagementShifttradingTradesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementShifttradingTradesJob calls the GET /api/v2/workforcemanagement/shifttrading/trades/jobs/{jobId} endpoint. View result of create trade operation. Only the user who started the operation can query the status
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 */
export declare function getWorkforcemanagementShifttradingTradesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getWorkforcemanagementShifttradingTradesJobOptions
): Promise<ShiftTradeAddTradeJobResponse>;

/** Options for {@link getWorkforcemanagementShifttradingTradesMineQueryJob}. */
export interface getWorkforcemanagementShifttradingTradesMineQueryJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementShifttradingTradesMineQueryJob calls the GET /api/v2/workforcemanagement/shifttrading/trades/mine/query/jobs/{jobId} endpoint. View results of retrieve all my shift trade operation. Only the user who started the operation can query the status
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 */
export declare function getWorkforcemanagementShifttradingTradesMineQueryJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getWorkforcemanagementShifttradingTradesMineQueryJobOptions
): Promise<ShiftTradeQueryAgentTradesJobResponse>;

/** Options for {@link getWorkforcemanagementShrinkageJob}. */
export interface getWorkforcemanagementShrinkageJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementShrinkageJob calls the GET /api/v2/workforcemanagement/shrinkage/jobs/{jobId} endpoint. Request to fetch the status of the historical shrinkage query
 */
export declare function getWorkforcemanagementShrinkageJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getWorkforcemanagementShrinkageJobOptions
): Promise<WfmHistoricalShrinkageResponse>;

/** Options for {@link getWorkforcemanagementTeamAdherence}. */
export interface getWorkforcemanagementTeamAdherenceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementTeamAdherence calls the GET /api/v2/workforcemanagement/teams/{teamId}/adherence endpoint. Get a list of user schedule adherence records for the requested team
 */
export declare function getWorkforcemanagementTeamAdherence(
  client: GenesysPKCEClient,
  teamId: string,
  options?: getWorkforcemanagementTeamAdherenceOptions
): Promise<UserScheduleAdherenceListing>;

/** Options for {@link getWorkforcemanagementTimeoffbalanceJob}. */
export interface getWorkforcemanagementTimeoffbalanceJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementTimeoffbalanceJob calls the GET /api/v2/workforcemanagement/timeoffbalance/jobs/{jobId} endpoint. Query the results of time off types job
 */
export declare function getWorkforcemanagementTimeoffbalanceJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getWorkforcemanagementTimeoffbalanceJobOptions
): Promise<TimeOffBalanceJobResponse>;

/** Options for {@link getWorkforcemanagementTimeoffrequest}. */
export interface getWorkforcemanagementTimeoffrequestOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementTimeoffrequest calls the GET /api/v2/workforcemanagement/timeoffrequests/{timeOffRequestId} endpoint. Get a time off request for the current user
 */
export declare function getWorkforcemanagementTimeoffrequest(
  client: GenesysPKCEClient,
  timeOffRequestId: string,
  options?: getWorkforcemanagementTimeoffrequestOptions
): Promise<TimeOffRequestResponse>;

/** Options for {@link getWorkforcemanagementTimeoffrequestWaitlistpositions}. */
export interface getWorkforcemanagementTimeoffrequestWaitlistpositionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementTimeoffrequestWaitlistpositions calls the GET /api/v2/workforcemanagement/timeoffrequests/{timeOffRequestId}/waitlistpositions endpoint. Get the daily waitlist positions of a time off request for the current user
 */
export declare function getWorkforcemanagementTimeoffrequestWaitlistpositions(
  client: GenesysPKCEClient,
  timeOffRequestId: string,
  options?: getWorkforcemanagementTimeoffrequestWaitlistpositionsOptions
): Promise<WaitlistPositionListing>;

/** Options for {@link getWorkforcemanagementTimeoffrequests}. */
export interface getWorkforcemanagementTimeoffrequestsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementTimeoffrequests calls the GET /api/v2/workforcemanagement/timeoffrequests endpoint. Get a list of time off requests for the current user
 */
export declare function getWorkforcemanagementTimeoffrequests(
  client: GenesysPKCEClient,
  options?: getWorkforcemanagementTimeoffrequestsOptions
): Promise<TimeOffRequestList>;

/** Options for {@link getWorkforcemanagementTimeoffrequestsEvaluateJob}. */
export interface getWorkforcemanagementTimeoffrequestsEvaluateJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementTimeoffrequestsEvaluateJob calls the GET /api/v2/workforcemanagement/timeoffrequests/evaluate/jobs/{jobId} endpoint. Query the status of time-off request evaluation job operation. Only the user who started the operation can query the status
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 */
export declare function getWorkforcemanagementTimeoffrequestsEvaluateJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getWorkforcemanagementTimeoffrequestsEvaluateJobOptions
): Promise<EvaluateTimeOffResponse>;

/** Options for {@link getWorkforcemanagementUnavailabletimesSettings}. */
export interface getWorkforcemanagementUnavailabletimesSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementUnavailabletimesSettings calls the GET /api/v2/workforcemanagement/unavailabletimes/settings endpoint. Get availability management unit's settings for agent
 */
export declare function getWorkforcemanagementUnavailabletimesSettings(
  client: GenesysPKCEClient,
  options?: getWorkforcemanagementUnavailabletimesSettingsOptions
): Promise<ManagementUnitAvailabilitySettingsResponse>;

/** Options for {@link getWorkforcemanagementUnavailabletimesValidationJob}. */
export interface getWorkforcemanagementUnavailabletimesValidationJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementUnavailabletimesValidationJob calls the GET /api/v2/workforcemanagement/unavailabletimes/validation/jobs/{jobId} endpoint. Query agent unavailable times validation job
 */
export declare function getWorkforcemanagementUnavailabletimesValidationJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getWorkforcemanagementUnavailabletimesValidationJobOptions
): Promise<QueryAgentUnavailableTimesValidationJobResponse>;

/** Options for {@link getWorkforcemanagementUserWorkplanbidranks}. */
export interface getWorkforcemanagementUserWorkplanbidranksOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementUserWorkplanbidranks calls the GET /api/v2/workforcemanagement/users/{userId}/workplanbidranks endpoint. Get work plan bid ranks for a user
 */
export declare function getWorkforcemanagementUserWorkplanbidranks(
  client: GenesysPKCEClient,
  userId: string,
  options?: getWorkforcemanagementUserWorkplanbidranksOptions
): Promise<WorkPlanBidRanks>;

/** Options for {@link getWorkforcemanagementWorkplanbidPreferences}. */
export interface getWorkforcemanagementWorkplanbidPreferencesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementWorkplanbidPreferences calls the GET /api/v2/workforcemanagement/workplanbids/{bidId}/preferences endpoint. Gets an agent's work plan bidding preference
 */
export declare function getWorkforcemanagementWorkplanbidPreferences(
  client: GenesysPKCEClient,
  bidId: string,
  options?: getWorkforcemanagementWorkplanbidPreferencesOptions
): Promise<AgentWorkPlanBiddingPreferenceResponse>;

/** Options for {@link getWorkforcemanagementWorkplanbidWorkplans}. */
export interface getWorkforcemanagementWorkplanbidWorkplansOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementWorkplanbidWorkplans calls the GET /api/v2/workforcemanagement/workplanbids/{bidId}/workplans endpoint. Gets an agent's work plans for a bid
 */
export declare function getWorkforcemanagementWorkplanbidWorkplans(
  client: GenesysPKCEClient,
  bidId: string,
  options?: getWorkforcemanagementWorkplanbidWorkplansOptions
): Promise<AgentWorkPlanListResponse>;

/** Options for {@link getWorkforcemanagementWorkplanbids}. */
export interface getWorkforcemanagementWorkplanbidsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWorkforcemanagementWorkplanbids calls the GET /api/v2/workforcemanagement/workplanbids endpoint. Gets the list of work plan bids that belong to an agent
 */
export declare function getWorkforcemanagementWorkplanbids(
  client: GenesysPKCEClient,
  options?: getWorkforcemanagementWorkplanbidsOptions
): Promise<AgentWorkPlanBids>;

/** Options for {@link patchWorkforcemanagementAdherenceAdjustment}. */
export interface patchWorkforcemanagementAdherenceAdjustmentOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementAdherenceAdjustment calls the PATCH /api/v2/workforcemanagement/adherence/adjustments/{adjustmentId} endpoint. Update an adherence adjustment for the current user
 */
export declare function patchWorkforcemanagementAdherenceAdjustment(
  client: GenesysPKCEClient,
  adjustmentId: string,
  body: UpdateAdherenceAdjustmentAgentRequest,
  options?: patchWorkforcemanagementAdherenceAdjustmentOptions
): Promise<CurrentAgentAdherenceAdjustment>;

/** Options for {@link patchWorkforcemanagementAgentAdherenceAdjustment}. */
export interface patchWorkforcemanagementAgentAdherenceAdjustmentOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementAgentAdherenceAdjustment calls the PATCH /api/v2/workforcemanagement/agents/{agentId}/adherence/adjustments/{adjustmentId} endpoint. Update an adherence adjustment for the requested agent
 */
export declare function patchWorkforcemanagementAgentAdherenceAdjustment(
  client: GenesysPKCEClient,
  agentId: string,
  adjustmentId: string,
  body: UpdateAdherenceAdjustmentAdminRequest,
  options?: patchWorkforcemanagementAgentAdherenceAdjustmentOptions
): Promise<AdherenceAdjustment>;

/** Options for {@link patchWorkforcemanagementAgentAdherenceExplanation}. */
export interface patchWorkforcemanagementAgentAdherenceExplanationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementAgentAdherenceExplanation calls the PATCH /api/v2/workforcemanagement/agents/{agentId}/adherence/explanations/{explanationId} endpoint. Update an adherence explanation
 */
export declare function patchWorkforcemanagementAgentAdherenceExplanation(
  client: GenesysPKCEClient,
  agentId: string,
  explanationId: string,
  body: UpdateAdherenceExplanationStatusRequest,
  options?: patchWorkforcemanagementAgentAdherenceExplanationOptions
): Promise<AdherenceExplanationAsyncResponse>;

/** Options for {@link patchWorkforcemanagementAgentUnavailabletimes}. */
export interface patchWorkforcemanagementAgentUnavailabletimesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementAgentUnavailabletimes calls the PATCH /api/v2/workforcemanagement/agents/{agentId}/unavailabletimes endpoint. Update unavailable times for the requested agent
 * 
 * Large requests will be partitioned into multiple internal processing batches. Validation will occur against each internal batch independently rather than against the final combined state represented by the entire request
 */
export declare function patchWorkforcemanagementAgentUnavailabletimes(
  client: GenesysPKCEClient,
  agentId: string,
  body: UpdateUnavailableTimesRequest,
  options?: patchWorkforcemanagementAgentUnavailabletimesOptions
): Promise<BulkUpdateAgentUnavailableTimesResponse>;

/** Options for {@link patchWorkforcemanagementAlternativeshiftsTrade}. */
export interface patchWorkforcemanagementAlternativeshiftsTradeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementAlternativeshiftsTrade calls the PATCH /api/v2/workforcemanagement/alternativeshifts/trades/{tradeId} endpoint. Update my alternative shifts trade by trade ID
 */
export declare function patchWorkforcemanagementAlternativeshiftsTrade(
  client: GenesysPKCEClient,
  tradeId: string,
  body: AgentUpdateAlternativeShiftTradeRequest,
  options?: patchWorkforcemanagementAlternativeshiftsTradeOptions
): Promise<AlternativeShiftTradeResponse>;

/** Options for {@link patchWorkforcemanagementAlternativeshiftsTradesStateJobs}. */
export interface patchWorkforcemanagementAlternativeshiftsTradesStateJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementAlternativeshiftsTradesStateJobs calls the PATCH /api/v2/workforcemanagement/alternativeshifts/trades/state/jobs endpoint. Bulk update alternative shift trade states
 */
export declare function patchWorkforcemanagementAlternativeshiftsTradesStateJobs(
  client: GenesysPKCEClient,
  body: AdminBulkUpdateAlternativeShiftTradeStateRequest,
  options?: patchWorkforcemanagementAlternativeshiftsTradesStateJobsOptions
): Promise<AlternativeShiftAsyncResponse>;

/** Options for {@link patchWorkforcemanagementBusinessunit}. */
export interface patchWorkforcemanagementBusinessunitOptions {
  /**
   * Whether to include scheduling default message severities
   */
  includeSchedulingDefaultMessageSeverities?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementBusinessunit calls the PATCH /api/v2/workforcemanagement/businessunits/{businessUnitId} endpoint. Update business unit
 */
export declare function patchWorkforcemanagementBusinessunit(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: UpdateBusinessUnitRequest,
  options?: patchWorkforcemanagementBusinessunitOptions
): Promise<BusinessUnitResponse>;

/** Options for {@link patchWorkforcemanagementBusinessunitActivitycode}. */
export interface patchWorkforcemanagementBusinessunitActivitycodeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementBusinessunitActivitycode calls the PATCH /api/v2/workforcemanagement/businessunits/{businessUnitId}/activitycodes/{activityCodeId} endpoint. Update an activity code
 */
export declare function patchWorkforcemanagementBusinessunitActivitycode(
  client: GenesysPKCEClient,
  businessUnitId: string,
  activityCodeId: string,
  body: UpdateActivityCodeRequest,
  options?: patchWorkforcemanagementBusinessunitActivitycodeOptions
): Promise<BusinessUnitActivityCode>;

/** Options for {@link patchWorkforcemanagementBusinessunitActivitycodesBulk}. */
export interface patchWorkforcemanagementBusinessunitActivitycodesBulkOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementBusinessunitActivitycodesBulk calls the PATCH /api/v2/workforcemanagement/businessunits/{businessUnitId}/activitycodes/bulk endpoint. Update multiple activity codes
 */
export declare function patchWorkforcemanagementBusinessunitActivitycodesBulk(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: BulkUpdateActivityCodeRequest,
  options?: patchWorkforcemanagementBusinessunitActivitycodesBulkOptions
): Promise<BulkUpdateActivityCodeResponse>;

/** Options for {@link patchWorkforcemanagementBusinessunitActivityplan}. */
export interface patchWorkforcemanagementBusinessunitActivityplanOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementBusinessunitActivityplan calls the PATCH /api/v2/workforcemanagement/businessunits/{businessUnitId}/activityplans/{activityPlanId} endpoint. Update an activity plan
 * 
 * If a job associated with the activity plan is in 'Processing' state the activity plan cannot be updated
 */
export declare function patchWorkforcemanagementBusinessunitActivityplan(
  client: GenesysPKCEClient,
  businessUnitId: string,
  activityPlanId: string,
  body: UpdateActivityPlanRequest,
  options?: patchWorkforcemanagementBusinessunitActivityplanOptions
): Promise<ActivityPlanResponse>;

/** Options for {@link patchWorkforcemanagementBusinessunitAdherenceAdjustmentsBulk}. */
export interface patchWorkforcemanagementBusinessunitAdherenceAdjustmentsBulkOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementBusinessunitAdherenceAdjustmentsBulk calls the PATCH /api/v2/workforcemanagement/businessunits/{businessUnitId}/adherence/adjustments/bulk endpoint. Update adherence adjustments in bulk for a business unit
 */
export declare function patchWorkforcemanagementBusinessunitAdherenceAdjustmentsBulk(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: UpdateAdherenceAdjustmentsBulkRequest,
  options?: patchWorkforcemanagementBusinessunitAdherenceAdjustmentsBulkOptions
): Promise<AdherenceAdjustmentsListing>;

/** Options for {@link patchWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncode}. */
export interface patchWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncode calls the PATCH /api/v2/workforcemanagement/businessunits/{businessUnitId}/adherence/adjustments/reasoncodes/{reasonCodeId} endpoint. Update an adherence adjustment reason code for a business unit
 */
export declare function patchWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncode(
  client: GenesysPKCEClient,
  businessUnitId: string,
  reasonCodeId: string,
  body: UpdateAdherenceAdjustmentsReasonCodeRequest,
  options?: patchWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodeOptions
): Promise<AdherenceAdjustmentsReasonCode>;

/** Options for {@link patchWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodesBulk}. */
export interface patchWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodesBulkOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodesBulk calls the PATCH /api/v2/workforcemanagement/businessunits/{businessUnitId}/adherence/adjustments/reasoncodes/bulk endpoint. Update adherence adjustment reason codes in bulk for a business unit
 */
export declare function patchWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodesBulk(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: UpdateAdherenceAdjustmentsReasonCodesBulkRequest,
  options?: patchWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodesBulkOptions
): Promise<AdherenceAdjustmentsReasonCodesListing>;

/** Options for {@link patchWorkforcemanagementBusinessunitAdherenceAdjustmentsSettings}. */
export interface patchWorkforcemanagementBusinessunitAdherenceAdjustmentsSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementBusinessunitAdherenceAdjustmentsSettings calls the PATCH /api/v2/workforcemanagement/businessunits/{businessUnitId}/adherence/adjustments/settings endpoint. Update adherence adjustments settings for a business unit
 */
export declare function patchWorkforcemanagementBusinessunitAdherenceAdjustmentsSettings(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: UpdateBuAdherenceAdjustmentsSettingsRequest,
  options?: patchWorkforcemanagementBusinessunitAdherenceAdjustmentsSettingsOptions
): Promise<BuAdherenceAdjustmentsSettings>;

/** Options for {@link patchWorkforcemanagementBusinessunitAlternativeshiftsSettings}. */
export interface patchWorkforcemanagementBusinessunitAlternativeshiftsSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementBusinessunitAlternativeshiftsSettings calls the PATCH /api/v2/workforcemanagement/businessunits/{businessUnitId}/alternativeshifts/settings endpoint. Update alternative shifts settings for a business unit
 */
export declare function patchWorkforcemanagementBusinessunitAlternativeshiftsSettings(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: UpdateAlternativeShiftBuSettingsRequest,
  options?: patchWorkforcemanagementBusinessunitAlternativeshiftsSettingsOptions
): Promise<AlternativeShiftBuSettingsResponse>;

/** Options for {@link patchWorkforcemanagementBusinessunitCapacityplan}. */
export interface patchWorkforcemanagementBusinessunitCapacityplanOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementBusinessunitCapacityplan calls the PATCH /api/v2/workforcemanagement/businessunits/{businessUnitId}/capacityplans/{capacityPlanId} endpoint. Update a capacity plan configuration
 */
export declare function patchWorkforcemanagementBusinessunitCapacityplan(
  client: GenesysPKCEClient,
  businessUnitId: string,
  capacityPlanId: string,
  body: UpdateCapacityPlanRequest,
  options?: patchWorkforcemanagementBusinessunitCapacityplanOptions
): Promise<CapacityPlanResponse>;

/** Options for {@link patchWorkforcemanagementBusinessunitMinimumstaffingSettings}. */
export interface patchWorkforcemanagementBusinessunitMinimumstaffingSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementBusinessunitMinimumstaffingSettings calls the PATCH /api/v2/workforcemanagement/businessunits/{businessUnitId}/minimumstaffing/settings endpoint. Update minimum staffing settings for a business unit
 */
export declare function patchWorkforcemanagementBusinessunitMinimumstaffingSettings(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: MinimumStaffingRequest,
  options?: patchWorkforcemanagementBusinessunitMinimumstaffingSettingsOptions
): Promise<MinimumStaffingResponse>;

/** Options for {@link patchWorkforcemanagementBusinessunitOpportunity}. */
export interface patchWorkforcemanagementBusinessunitOpportunityOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementBusinessunitOpportunity calls the PATCH /api/v2/workforcemanagement/businessunits/{businessUnitId}/opportunities/{opportunityId} endpoint. Update the opportunity
 * 
 * Only opportunities with Draft status can be updated.
 */
export declare function patchWorkforcemanagementBusinessunitOpportunity(
  client: GenesysPKCEClient,
  businessUnitId: string,
  opportunityId: string,
  body: PatchOpportunityRequest,
  options?: patchWorkforcemanagementBusinessunitOpportunityOptions
): Promise<OpportunityResult>;

/** Options for {@link patchWorkforcemanagementBusinessunitPlanninggroup}. */
export interface patchWorkforcemanagementBusinessunitPlanninggroupOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementBusinessunitPlanninggroup calls the PATCH /api/v2/workforcemanagement/businessunits/{businessUnitId}/planninggroups/{planningGroupId} endpoint. Updates the planning group
 * 
 * If the request body contains queue references in route paths, routing:queue:view is required in each referenced queue's division.
 */
export declare function patchWorkforcemanagementBusinessunitPlanninggroup(
  client: GenesysPKCEClient,
  businessUnitId: string,
  planningGroupId: string,
  body: UpdatePlanningGroupRequest,
  options?: patchWorkforcemanagementBusinessunitPlanninggroupOptions
): Promise<PlanningGroup>;

/** Options for {@link patchWorkforcemanagementBusinessunitSchedulebid}. */
export interface patchWorkforcemanagementBusinessunitSchedulebidOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementBusinessunitSchedulebid calls the PATCH /api/v2/workforcemanagement/businessunits/{businessUnitId}/schedulebids/{bidId} endpoint. Update a schedule bid
 */
export declare function patchWorkforcemanagementBusinessunitSchedulebid(
  client: GenesysPKCEClient,
  businessUnitId: string,
  bidId: string,
  body: UpdateScheduleBid,
  options?: patchWorkforcemanagementBusinessunitSchedulebidOptions
): Promise<ScheduleBid>;

/** Options for {@link patchWorkforcemanagementBusinessunitSchedulebidGroup}. */
export interface patchWorkforcemanagementBusinessunitSchedulebidGroupOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementBusinessunitSchedulebidGroup calls the PATCH /api/v2/workforcemanagement/businessunits/{businessUnitId}/schedulebids/{bidId}/groups/{bidGroupId} endpoint. Update a schedule bid group by bid group Id
 */
export declare function patchWorkforcemanagementBusinessunitSchedulebidGroup(
  client: GenesysPKCEClient,
  businessUnitId: string,
  bidId: string,
  bidGroupId: string,
  body: ScheduleBidGroupUpdate,
  options?: patchWorkforcemanagementBusinessunitSchedulebidGroupOptions
): Promise<ScheduleBidGroupResponse>;

/** Options for {@link patchWorkforcemanagementBusinessunitSchedulebidGroupPreferences}. */
export interface patchWorkforcemanagementBusinessunitSchedulebidGroupPreferencesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementBusinessunitSchedulebidGroupPreferences calls the PATCH /api/v2/workforcemanagement/businessunits/{businessUnitId}/schedulebids/{bidId}/groups/{bidGroupId}/preferences endpoint. Overrides the assigned schedule bid for the specified agents
 */
export declare function patchWorkforcemanagementBusinessunitSchedulebidGroupPreferences(
  client: GenesysPKCEClient,
  businessUnitId: string,
  bidId: string,
  bidGroupId: string,
  body: AgentsBidAssignedScheduleSetOverrideRequest,
  options?: patchWorkforcemanagementBusinessunitSchedulebidGroupPreferencesOptions
): Promise<AdminAgentScheduleBidPreferenceResponse>;

/** Options for {@link patchWorkforcemanagementBusinessunitSchedulerSettings}. */
export interface patchWorkforcemanagementBusinessunitSchedulerSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementBusinessunitSchedulerSettings calls the PATCH /api/v2/workforcemanagement/businessunits/{businessUnitId}/scheduler/settings endpoint. Update scheduler settings for a business unit
 */
export declare function patchWorkforcemanagementBusinessunitSchedulerSettings(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: BuSchedulerSettingsRequest,
  options?: patchWorkforcemanagementBusinessunitSchedulerSettingsOptions
): Promise<BuSchedulerSettingsResponse>;

/** Options for {@link patchWorkforcemanagementBusinessunitSchedulingRun}. */
export interface patchWorkforcemanagementBusinessunitSchedulingRunOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementBusinessunitSchedulingRun calls the PATCH /api/v2/workforcemanagement/businessunits/{businessUnitId}/scheduling/runs/{runId} endpoint. Mark a schedule run as applied
 */
export declare function patchWorkforcemanagementBusinessunitSchedulingRun(
  client: GenesysPKCEClient,
  businessUnitId: string,
  runId: string,
  body: PatchBuScheduleRunRequest,
  options?: patchWorkforcemanagementBusinessunitSchedulingRunOptions
): Promise<void>;

/** Options for {@link patchWorkforcemanagementBusinessunitServicegoaltemplate}. */
export interface patchWorkforcemanagementBusinessunitServicegoaltemplateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementBusinessunitServicegoaltemplate calls the PATCH /api/v2/workforcemanagement/businessunits/{businessUnitId}/servicegoaltemplates/{serviceGoalTemplateId} endpoint. Updates a service goal template
 */
export declare function patchWorkforcemanagementBusinessunitServicegoaltemplate(
  client: GenesysPKCEClient,
  businessUnitId: string,
  serviceGoalTemplateId: string,
  body: UpdateServiceGoalTemplate,
  options?: patchWorkforcemanagementBusinessunitServicegoaltemplateOptions
): Promise<ServiceGoalTemplate>;

/** Options for {@link patchWorkforcemanagementBusinessunitStaffinggroup}. */
export interface patchWorkforcemanagementBusinessunitStaffinggroupOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementBusinessunitStaffinggroup calls the PATCH /api/v2/workforcemanagement/businessunits/{businessUnitId}/staffinggroups/{staffingGroupId} endpoint. Updates a staffing group
 */
export declare function patchWorkforcemanagementBusinessunitStaffinggroup(
  client: GenesysPKCEClient,
  businessUnitId: string,
  staffingGroupId: string,
  body: UpdateStaffingGroupRequest,
  options?: patchWorkforcemanagementBusinessunitStaffinggroupOptions
): Promise<StaffingGroupResponse>;

/** Options for {@link patchWorkforcemanagementBusinessunitTimeoffplan}. */
export interface patchWorkforcemanagementBusinessunitTimeoffplanOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementBusinessunitTimeoffplan calls the PATCH /api/v2/workforcemanagement/businessunits/{businessUnitId}/timeoffplans/{timeOffPlanId} endpoint. Updates a time-off plan
 */
export declare function patchWorkforcemanagementBusinessunitTimeoffplan(
  client: GenesysPKCEClient,
  businessUnitId: string,
  timeOffPlanId: string,
  body: BuUpdateTimeOffPlanRequest,
  options?: patchWorkforcemanagementBusinessunitTimeoffplanOptions
): Promise<BuTimeOffPlanResponse>;

/** Options for {@link patchWorkforcemanagementBusinessunitWorkplanbid}. */
export interface patchWorkforcemanagementBusinessunitWorkplanbidOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementBusinessunitWorkplanbid calls the PATCH /api/v2/workforcemanagement/businessunits/{businessUnitId}/workplanbids/{bidId} endpoint. Update work plan bid
 */
export declare function patchWorkforcemanagementBusinessunitWorkplanbid(
  client: GenesysPKCEClient,
  businessUnitId: string,
  bidId: string,
  body: UpdateWorkPlanBid,
  options?: patchWorkforcemanagementBusinessunitWorkplanbidOptions
): Promise<WorkPlanBid>;

/** Options for {@link patchWorkforcemanagementBusinessunitWorkplanbidGroup}. */
export interface patchWorkforcemanagementBusinessunitWorkplanbidGroupOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementBusinessunitWorkplanbidGroup calls the PATCH /api/v2/workforcemanagement/businessunits/{businessUnitId}/workplanbids/{bidId}/groups/{bidGroupId} endpoint. Update a bid group by bid group Id
 */
export declare function patchWorkforcemanagementBusinessunitWorkplanbidGroup(
  client: GenesysPKCEClient,
  businessUnitId: string,
  bidId: string,
  bidGroupId: string,
  body: WorkPlanBidGroupUpdate,
  options?: patchWorkforcemanagementBusinessunitWorkplanbidGroupOptions
): Promise<WorkPlanBidGroupResponse>;

/** Options for {@link patchWorkforcemanagementBusinessunitWorkplanbidGroupPreferences}. */
export interface patchWorkforcemanagementBusinessunitWorkplanbidGroupPreferencesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementBusinessunitWorkplanbidGroupPreferences calls the PATCH /api/v2/workforcemanagement/businessunits/{businessUnitId}/workplanbids/{bidId}/groups/{bidGroupId}/preferences endpoint. Overrides the assigned work plan for the specified agents
 */
export declare function patchWorkforcemanagementBusinessunitWorkplanbidGroupPreferences(
  client: GenesysPKCEClient,
  businessUnitId: string,
  bidId: string,
  bidGroupId: string,
  body: AgentsBidAssignedWorkPlanOverrideRequest,
  options?: patchWorkforcemanagementBusinessunitWorkplanbidGroupPreferencesOptions
): Promise<AdminAgentWorkPlanPreferenceResponse>;

/** Options for {@link patchWorkforcemanagementManagementunit}. */
export interface patchWorkforcemanagementManagementunitOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementManagementunit calls the PATCH /api/v2/workforcemanagement/managementunits/{managementUnitId} endpoint. Update the requested management unit
 */
export declare function patchWorkforcemanagementManagementunit(
  client: GenesysPKCEClient,
  managementUnitId: string,
  body: UpdateManagementUnitRequest,
  options?: patchWorkforcemanagementManagementunitOptions
): Promise<ManagementUnit>;

/** Options for {@link patchWorkforcemanagementManagementunitAgents}. */
export interface patchWorkforcemanagementManagementunitAgentsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementManagementunitAgents calls the PATCH /api/v2/workforcemanagement/managementunits/{managementUnitId}/agents endpoint. Update agent configurations
 */
export declare function patchWorkforcemanagementManagementunitAgents(
  client: GenesysPKCEClient,
  managementUnitId: string,
  body: UpdateMuAgentsRequest,
  options?: patchWorkforcemanagementManagementunitAgentsOptions
): Promise<void>;

/** Options for {@link patchWorkforcemanagementManagementunitAgentsWorkplansBulk}. */
export interface patchWorkforcemanagementManagementunitAgentsWorkplansBulkOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementManagementunitAgentsWorkplansBulk calls the PATCH /api/v2/workforcemanagement/managementunits/{managementUnitId}/agents/workplans/bulk endpoint. Updates agent work plan configuration
 */
export declare function patchWorkforcemanagementManagementunitAgentsWorkplansBulk(
  client: GenesysPKCEClient,
  managementUnitId: string,
  body: UpdateMuAgentWorkPlansBatchRequest,
  options?: patchWorkforcemanagementManagementunitAgentsWorkplansBulkOptions
): Promise<UpdateMuAgentWorkPlansBatchResponse>;

/** Options for {@link patchWorkforcemanagementManagementunitSelfscheduleSettings}. */
export interface patchWorkforcemanagementManagementunitSelfscheduleSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementManagementunitSelfscheduleSettings calls the PATCH /api/v2/workforcemanagement/managementunits/{managementUnitId}/selfschedule/settings endpoint. Update admin self-scheduling settings for a management unit
 */
export declare function patchWorkforcemanagementManagementunitSelfscheduleSettings(
  client: GenesysPKCEClient,
  managementUnitId: string,
  body: SelfScheduleManagementUnitSettingsRequest,
  options?: patchWorkforcemanagementManagementunitSelfscheduleSettingsOptions
): Promise<SelfScheduleManagementUnitSettings>;

/** Options for {@link patchWorkforcemanagementManagementunitTimeofflimit}. */
export interface patchWorkforcemanagementManagementunitTimeofflimitOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementManagementunitTimeofflimit calls the PATCH /api/v2/workforcemanagement/managementunits/{managementUnitId}/timeofflimits/{timeOffLimitId} endpoint. Updates a time off limit object.
 * 
 * Updates time off limit object properties, but not daily values. Deprecated: Updating defaultLimitMinutes is no longer supported
 * @deprecated
 */
export declare function patchWorkforcemanagementManagementunitTimeofflimit(
  client: GenesysPKCEClient,
  managementUnitId: string,
  timeOffLimitId: string,
  body: UpdateTimeOffLimitRequest,
  options?: patchWorkforcemanagementManagementunitTimeofflimitOptions
): Promise<TimeOffLimit>;

/** Options for {@link patchWorkforcemanagementManagementunitTimeoffplan}. */
export interface patchWorkforcemanagementManagementunitTimeoffplanOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementManagementunitTimeoffplan calls the PATCH /api/v2/workforcemanagement/managementunits/{managementUnitId}/timeoffplans/{timeOffPlanId} endpoint. Updates a time off plan. Deprecated: Use /api/v2/workforcemanagement/businessunits/{businessUnitId}/timeoffplans/{timeOffPlanId} instead
 * @deprecated
 */
export declare function patchWorkforcemanagementManagementunitTimeoffplan(
  client: GenesysPKCEClient,
  managementUnitId: string,
  timeOffPlanId: string,
  body: UpdateTimeOffPlanRequest,
  options?: patchWorkforcemanagementManagementunitTimeoffplanOptions
): Promise<TimeOffPlan>;

/** Options for {@link patchWorkforcemanagementManagementunitTimeoffrequestUserIntegrationstatus}. */
export interface patchWorkforcemanagementManagementunitTimeoffrequestUserIntegrationstatusOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementManagementunitTimeoffrequestUserIntegrationstatus calls the PATCH /api/v2/workforcemanagement/managementunits/{managementUnitId}/timeoffrequests/{timeOffRequestId}/users/{userId}/integrationstatus endpoint. Set integration status for a time off request.
 */
export declare function patchWorkforcemanagementManagementunitTimeoffrequestUserIntegrationstatus(
  client: GenesysPKCEClient,
  managementUnitId: string,
  timeOffRequestId: string,
  userId: string,
  body: SetTimeOffIntegrationStatusRequest,
  options?: patchWorkforcemanagementManagementunitTimeoffrequestUserIntegrationstatusOptions
): Promise<UserTimeOffIntegrationStatusResponse>;

/** Options for {@link patchWorkforcemanagementManagementunitUnavailabletimesSettings}. */
export interface patchWorkforcemanagementManagementunitUnavailabletimesSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementManagementunitUnavailabletimesSettings calls the PATCH /api/v2/workforcemanagement/managementunits/{managementUnitId}/unavailabletimes/settings endpoint. Update management unit availability settings
 */
export declare function patchWorkforcemanagementManagementunitUnavailabletimesSettings(
  client: GenesysPKCEClient,
  managementUnitId: string,
  body: UpdateManagementUnitsSettingsRequest,
  options?: patchWorkforcemanagementManagementunitUnavailabletimesSettingsOptions
): Promise<ManagementUnitAvailabilitySettingsResponse>;

/** Options for {@link patchWorkforcemanagementManagementunitUserTimeoffrequest}. */
export interface patchWorkforcemanagementManagementunitUserTimeoffrequestOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementManagementunitUserTimeoffrequest calls the PATCH /api/v2/workforcemanagement/managementunits/{managementUnitId}/users/{userId}/timeoffrequests/{timeOffRequestId} endpoint. Update a time off request
 */
export declare function patchWorkforcemanagementManagementunitUserTimeoffrequest(
  client: GenesysPKCEClient,
  managementUnitId: string,
  userId: string,
  timeOffRequestId: string,
  body: AdminTimeOffRequestPatch,
  options?: patchWorkforcemanagementManagementunitUserTimeoffrequestOptions
): Promise<TimeOffRequestResponse>;

/** Options for {@link patchWorkforcemanagementManagementunitWeekShifttrade}. */
export interface patchWorkforcemanagementManagementunitWeekShifttradeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementManagementunitWeekShifttrade calls the PATCH /api/v2/workforcemanagement/managementunits/{managementUnitId}/weeks/{weekDateId}/shifttrades/{tradeId} endpoint. Updates a shift trade. This route can only be called by the initiating agent
 * 
 * Deprecated. Use new route instead (/shifttrading/trades/{tradeId}/jobs)
 * @deprecated
 */
export declare function patchWorkforcemanagementManagementunitWeekShifttrade(
  client: GenesysPKCEClient,
  managementUnitId: string,
  weekDateId: string,
  tradeId: string,
  body: PatchShiftTradeRequest,
  options?: patchWorkforcemanagementManagementunitWeekShifttradeOptions
): Promise<ShiftTradeResponse>;

/** Options for {@link patchWorkforcemanagementManagementunitWorkplan}. */
export interface patchWorkforcemanagementManagementunitWorkplanOptions {
  /**
   * Allows to update work plan even if validation result is invalid
   * Allowed values: Ignore
   */
  validationMode?: "Ignore";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementManagementunitWorkplan calls the PATCH /api/v2/workforcemanagement/managementunits/{managementUnitId}/workplans/{workPlanId} endpoint. Update a work plan
 */
export declare function patchWorkforcemanagementManagementunitWorkplan(
  client: GenesysPKCEClient,
  managementUnitId: string,
  workPlanId: string,
  body: WorkPlan,
  options?: patchWorkforcemanagementManagementunitWorkplanOptions
): Promise<WorkPlan>;

/** Options for {@link patchWorkforcemanagementManagementunitWorkplanrotation}. */
export interface patchWorkforcemanagementManagementunitWorkplanrotationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementManagementunitWorkplanrotation calls the PATCH /api/v2/workforcemanagement/managementunits/{managementUnitId}/workplanrotations/{workPlanRotationId} endpoint. Update a work plan rotation
 */
export declare function patchWorkforcemanagementManagementunitWorkplanrotation(
  client: GenesysPKCEClient,
  managementUnitId: string,
  workPlanRotationId: string,
  body: UpdateWorkPlanRotationRequest,
  options?: patchWorkforcemanagementManagementunitWorkplanrotationOptions
): Promise<WorkPlanRotationResponse>;

/** Options for {@link patchWorkforcemanagementTimeoffrequest}. */
export interface patchWorkforcemanagementTimeoffrequestOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementTimeoffrequest calls the PATCH /api/v2/workforcemanagement/timeoffrequests/{timeOffRequestId} endpoint. Update a time off request for the current user
 */
export declare function patchWorkforcemanagementTimeoffrequest(
  client: GenesysPKCEClient,
  timeOffRequestId: string,
  body: AgentTimeOffRequestPatch,
  options?: patchWorkforcemanagementTimeoffrequestOptions
): Promise<TimeOffRequestResponse>;

/** Options for {@link patchWorkforcemanagementTimeoffrequestsEvaluateJobStatus}. */
export interface patchWorkforcemanagementTimeoffrequestsEvaluateJobStatusOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementTimeoffrequestsEvaluateJobStatus calls the PATCH /api/v2/workforcemanagement/timeoffrequests/evaluate/jobs/{jobId}/status endpoint. Update status of time-off request evaluation job operation
 * 
 * This endpoint acknowledges the cancellation request, but does not wait for the job to stop. A successful response only indicates that the cancellation has been requested. The job may continue running until it reaches a cancellation point and terminates
 */
export declare function patchWorkforcemanagementTimeoffrequestsEvaluateJobStatus(
  client: GenesysPKCEClient,
  jobId: string,
  body: UpdateEvaluateTimeOffJobStatus,
  options?: patchWorkforcemanagementTimeoffrequestsEvaluateJobStatusOptions
): Promise<EvaluateTimeOffJobResponse>;

/** Options for {@link patchWorkforcemanagementUnavailabletimes}. */
export interface patchWorkforcemanagementUnavailabletimesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementUnavailabletimes calls the PATCH /api/v2/workforcemanagement/unavailabletimes endpoint. Update agent unavailable times
 */
export declare function patchWorkforcemanagementUnavailabletimes(
  client: GenesysPKCEClient,
  body: UpdateUnavailableTimesRequest,
  options?: patchWorkforcemanagementUnavailabletimesOptions
): Promise<UnavailableTimeListing>;

/** Options for {@link patchWorkforcemanagementUserWorkplanbidranks}. */
export interface patchWorkforcemanagementUserWorkplanbidranksOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementUserWorkplanbidranks calls the PATCH /api/v2/workforcemanagement/users/{userId}/workplanbidranks endpoint. Update work plan bid ranks for a user
 */
export declare function patchWorkforcemanagementUserWorkplanbidranks(
  client: GenesysPKCEClient,
  userId: string,
  body: WorkPlanBidRanks,
  options?: patchWorkforcemanagementUserWorkplanbidranksOptions
): Promise<WorkPlanBidRanks>;

/** Options for {@link patchWorkforcemanagementUsersWorkplanbidranksBulk}. */
export interface patchWorkforcemanagementUsersWorkplanbidranksBulkOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementUsersWorkplanbidranksBulk calls the PATCH /api/v2/workforcemanagement/users/workplanbidranks/bulk endpoint. Update bulk work plan bid ranks on users. Max 50 users can be updated at a time.
 */
export declare function patchWorkforcemanagementUsersWorkplanbidranksBulk(
  client: GenesysPKCEClient,
  body: WorkPlanBidRanks[],
  options?: patchWorkforcemanagementUsersWorkplanbidranksBulkOptions
): Promise<EntityListing>;

/** Options for {@link patchWorkforcemanagementWorkplanbidPreferences}. */
export interface patchWorkforcemanagementWorkplanbidPreferencesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWorkforcemanagementWorkplanbidPreferences calls the PATCH /api/v2/workforcemanagement/workplanbids/{bidId}/preferences endpoint. Update an agent's work plan bidding preference
 */
export declare function patchWorkforcemanagementWorkplanbidPreferences(
  client: GenesysPKCEClient,
  bidId: string,
  body: UpdateAgentWorkPlanBiddingPreference,
  options?: patchWorkforcemanagementWorkplanbidPreferencesOptions
): Promise<AgentWorkPlanBiddingPreferenceResponse>;

/** Options for {@link postWorkforcemanagementAdherenceAdjustments}. */
export interface postWorkforcemanagementAdherenceAdjustmentsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementAdherenceAdjustments calls the POST /api/v2/workforcemanagement/adherence/adjustments endpoint. Submit an adherence adjustment for the current user
 */
export declare function postWorkforcemanagementAdherenceAdjustments(
  client: GenesysPKCEClient,
  body: AddAdherenceAdjustmentAgentRequest,
  options?: postWorkforcemanagementAdherenceAdjustmentsOptions
): Promise<CurrentAgentAdherenceAdjustment>;

/** Options for {@link postWorkforcemanagementAdherenceAdjustmentsQuery}. */
export interface postWorkforcemanagementAdherenceAdjustmentsQueryOptions {
  /**
   * The cursor that points to the start of the set of entities that has been returned.
   */
  before?: string;
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /**
   * The page size for the listing. The maximum page size is 500.
   * Default: 25
   */
  pageSize?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementAdherenceAdjustmentsQuery calls the POST /api/v2/workforcemanagement/adherence/adjustments/query endpoint. Query adherence adjustments for the current user
 */
export declare function postWorkforcemanagementAdherenceAdjustmentsQuery(
  client: GenesysPKCEClient,
  body: AgentQueryAdherenceAdjustmentsRequest,
  options?: postWorkforcemanagementAdherenceAdjustmentsQueryOptions
): Promise<CurrentAgentCursorAdherenceAdjustmentsListing>;

/** Options for {@link postWorkforcemanagementAdherenceExplanations}. */
export interface postWorkforcemanagementAdherenceExplanationsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementAdherenceExplanations calls the POST /api/v2/workforcemanagement/adherence/explanations endpoint. Submit an adherence explanation for the current user
 */
export declare function postWorkforcemanagementAdherenceExplanations(
  client: GenesysPKCEClient,
  body: AddAdherenceExplanationAgentRequest,
  options?: postWorkforcemanagementAdherenceExplanationsOptions
): Promise<AdherenceExplanationAsyncResponse>;

/** Options for {@link postWorkforcemanagementAdherenceExplanationsQuery}. */
export interface postWorkforcemanagementAdherenceExplanationsQueryOptions {
  /**
   * Force the result of this operation to be sent asynchronously via notification. For testing/app development purposes
   */
  forceAsync?: boolean;
  /**
   * Force the result of this operation to be sent via download service. For testing/app development purposes
   */
  forceDownloadService?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementAdherenceExplanationsQuery calls the POST /api/v2/workforcemanagement/adherence/explanations/query endpoint. Query adherence explanations for the current user
 */
export declare function postWorkforcemanagementAdherenceExplanationsQuery(
  client: GenesysPKCEClient,
  body: AgentQueryAdherenceExplanationsRequest,
  options?: postWorkforcemanagementAdherenceExplanationsQueryOptions
): Promise<QueryAdherenceExplanationsResponse>;

/** Options for {@link postWorkforcemanagementAdherenceHistoricalBulk}. */
export interface postWorkforcemanagementAdherenceHistoricalBulkOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementAdherenceHistoricalBulk calls the POST /api/v2/workforcemanagement/adherence/historical/bulk endpoint. Request a historical adherence report in bulk
 */
export declare function postWorkforcemanagementAdherenceHistoricalBulk(
  client: GenesysPKCEClient,
  body: WfmHistoricalAdherenceBulkQuery,
  options?: postWorkforcemanagementAdherenceHistoricalBulkOptions
): Promise<WfmHistoricalAdherenceBulkResponse>;

/** Options for {@link postWorkforcemanagementAgentAdherenceAdjustments}. */
export interface postWorkforcemanagementAgentAdherenceAdjustmentsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementAgentAdherenceAdjustments calls the POST /api/v2/workforcemanagement/agents/{agentId}/adherence/adjustments endpoint. Submit an adherence adjustment on behalf of the requested agent
 */
export declare function postWorkforcemanagementAgentAdherenceAdjustments(
  client: GenesysPKCEClient,
  agentId: string,
  body: AddAdherenceAdjustmentAdminRequest,
  options?: postWorkforcemanagementAgentAdherenceAdjustmentsOptions
): Promise<AdherenceAdjustment>;

/** Options for {@link postWorkforcemanagementAgentAdherenceAdjustmentsQuery}. */
export interface postWorkforcemanagementAgentAdherenceAdjustmentsQueryOptions {
  /**
   * The cursor that points to the start of the set of entities that has been returned.
   */
  before?: string;
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /**
   * The page size for the listing. The maximum page size is 500.
   * Default: 25
   */
  pageSize?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementAgentAdherenceAdjustmentsQuery calls the POST /api/v2/workforcemanagement/agents/{agentId}/adherence/adjustments/query endpoint. Query adherence adjustments for the requested agent
 */
export declare function postWorkforcemanagementAgentAdherenceAdjustmentsQuery(
  client: GenesysPKCEClient,
  agentId: string,
  body: AgentQueryAdherenceAdjustmentsRequest,
  options?: postWorkforcemanagementAgentAdherenceAdjustmentsQueryOptions
): Promise<CursorAdherenceAdjustmentsListing>;

/** Options for {@link postWorkforcemanagementAgentAdherenceExplanations}. */
export interface postWorkforcemanagementAgentAdherenceExplanationsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementAgentAdherenceExplanations calls the POST /api/v2/workforcemanagement/agents/{agentId}/adherence/explanations endpoint. Add an adherence explanation for the requested user
 */
export declare function postWorkforcemanagementAgentAdherenceExplanations(
  client: GenesysPKCEClient,
  agentId: string,
  body: AddAdherenceExplanationAdminRequest,
  options?: postWorkforcemanagementAgentAdherenceExplanationsOptions
): Promise<AdherenceExplanationAsyncResponse>;

/** Options for {@link postWorkforcemanagementAgentAdherenceExplanationsQuery}. */
export interface postWorkforcemanagementAgentAdherenceExplanationsQueryOptions {
  /**
   * Force the result of this operation to be sent asynchronously via notification. For testing/app development purposes
   */
  forceAsync?: boolean;
  /**
   * Force the result of this operation to be sent via download service. For testing/app development purposes
   */
  forceDownloadService?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementAgentAdherenceExplanationsQuery calls the POST /api/v2/workforcemanagement/agents/{agentId}/adherence/explanations/query endpoint. Query adherence explanations for the given agent across a specified range
 */
export declare function postWorkforcemanagementAgentAdherenceExplanationsQuery(
  client: GenesysPKCEClient,
  agentId: string,
  body: AgentQueryAdherenceExplanationsRequest,
  options?: postWorkforcemanagementAgentAdherenceExplanationsQueryOptions
): Promise<AgentQueryAdherenceExplanationsResponse>;

/** Options for {@link postWorkforcemanagementAgentUnavailabletimesQuery}. */
export interface postWorkforcemanagementAgentUnavailabletimesQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementAgentUnavailabletimesQuery calls the POST /api/v2/workforcemanagement/agents/{agentId}/unavailabletimes/query endpoint. Get agent unavailable times
 */
export declare function postWorkforcemanagementAgentUnavailabletimesQuery(
  client: GenesysPKCEClient,
  agentId: string,
  body: QueryAgentUnavailableTimesRequest,
  options?: postWorkforcemanagementAgentUnavailabletimesQueryOptions
): Promise<UnavailableTimeListing>;

/** Options for {@link postWorkforcemanagementAgents}. */
export interface postWorkforcemanagementAgentsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementAgents calls the POST /api/v2/workforcemanagement/agents endpoint. Move agents in and out of management unit
 */
export declare function postWorkforcemanagementAgents(
  client: GenesysPKCEClient,
  body: MoveAgentsRequest,
  options?: postWorkforcemanagementAgentsOptions
): Promise<MoveAgentsResponse>;

/** Options for {@link postWorkforcemanagementAgentsIntegrationsHrisQuery}. */
export interface postWorkforcemanagementAgentsIntegrationsHrisQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementAgentsIntegrationsHrisQuery calls the POST /api/v2/workforcemanagement/agents/integrations/hris/query endpoint. Query integrations for agents
 */
export declare function postWorkforcemanagementAgentsIntegrationsHrisQuery(
  client: GenesysPKCEClient,
  body: QueryAgentsIntegrationsRequest,
  options?: postWorkforcemanagementAgentsIntegrationsHrisQueryOptions
): Promise<AgentsIntegrationsListing>;

/** Options for {@link postWorkforcemanagementAgentsMeAdherenceHistoricalJobs}. */
export interface postWorkforcemanagementAgentsMeAdherenceHistoricalJobsOptions {
  /**
   * Which fields, if any, to expand with. wfm:AgentHistoricalAdherenceConformance:view permission is required for conformance, and wfm:agentSchedule:view permission is required for scheduledActivities.
   * Allowed values: exceptionInfo, actuals, scheduledActivities, conformance
   */
  expand?: ("exceptionInfo" | "actuals" | "scheduledActivities" | "conformance")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementAgentsMeAdherenceHistoricalJobs calls the POST /api/v2/workforcemanagement/agents/me/adherence/historical/jobs endpoint. Request an agent historical adherence report
 * 
 * The maximum supported range for historical adherence queries is 31 days, or 7 days when the expand query parameter includes any of the following: exceptionInfo, actuals, scheduledActivities
 */
export declare function postWorkforcemanagementAgentsMeAdherenceHistoricalJobs(
  client: GenesysPKCEClient,
  body: WfmHistoricalAdherenceQueryForAgent,
  options?: postWorkforcemanagementAgentsMeAdherenceHistoricalJobsOptions
): Promise<WfmAgentHistoricalAdherenceResponse>;

/** Options for {@link postWorkforcemanagementAgentsMePossibleworkshifts}. */
export interface postWorkforcemanagementAgentsMePossibleworkshiftsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementAgentsMePossibleworkshifts calls the POST /api/v2/workforcemanagement/agents/me/possibleworkshifts endpoint. Get agent possible work shifts for requested time frame
 */
export declare function postWorkforcemanagementAgentsMePossibleworkshifts(
  client: GenesysPKCEClient,
  body: AgentPossibleWorkShiftsRequest,
  options?: postWorkforcemanagementAgentsMePossibleworkshiftsOptions
): Promise<AgentPossibleWorkShiftsResponse>;

/** Options for {@link postWorkforcemanagementAgentsOpportunitiesEnrollmentsBulkAdd}. */
export interface postWorkforcemanagementAgentsOpportunitiesEnrollmentsBulkAddOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementAgentsOpportunitiesEnrollmentsBulkAdd calls the POST /api/v2/workforcemanagement/agents/opportunities/enrollments/bulk/add endpoint. Bulk add enrollments to opportunities for the authenticated agent
 * 
 * Allows an agent to enroll in opportunities. This endpoint can return partial success.
 */
export declare function postWorkforcemanagementAgentsOpportunitiesEnrollmentsBulkAdd(
  client: GenesysPKCEClient,
  body: AgentBulkAddOpportunityEnrollmentsRequest,
  options?: postWorkforcemanagementAgentsOpportunitiesEnrollmentsBulkAddOptions
): Promise<AgentBulkAddOpportunityEnrollmentsResponse>;

/** Options for {@link postWorkforcemanagementAgentsOpportunitiesEnrollmentsBulkStatusesUpdate}. */
export interface postWorkforcemanagementAgentsOpportunitiesEnrollmentsBulkStatusesUpdateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementAgentsOpportunitiesEnrollmentsBulkStatusesUpdate calls the POST /api/v2/workforcemanagement/agents/opportunities/enrollments/bulk/statuses/update endpoint. Bulk update enrollment status for the authenticated agent
 * 
 * Allows an agent to update the status of their enrollments (e.g. withdraw). Returns partial success if some enrollments cannot be updated.
 */
export declare function postWorkforcemanagementAgentsOpportunitiesEnrollmentsBulkStatusesUpdate(
  client: GenesysPKCEClient,
  body: AgentBulkStatusUpdateOpportunityEnrollmentsRequest,
  options?: postWorkforcemanagementAgentsOpportunitiesEnrollmentsBulkStatusesUpdateOptions
): Promise<AgentBulkStatusUpdateOpportunityEnrollmentsResponse>;

/** Options for {@link postWorkforcemanagementAgentsOpportunitiesQuery}. */
export interface postWorkforcemanagementAgentsOpportunitiesQueryOptions {
  /**
   * List of resources to expand
   * Allowed values: enrollment
   */
  expand?: "enrollment";
  /**
   * Force the result of this operation to be sent via download service. For testing/app development purposes
   */
  forceDownloadService?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementAgentsOpportunitiesQuery calls the POST /api/v2/workforcemanagement/agents/opportunities/query endpoint. Query opportunities for the authenticated agent
 * 
 * Queries within the specified date range. Each opportunity includes the agent's enrollment details if they have enrolled.
 */
export declare function postWorkforcemanagementAgentsOpportunitiesQuery(
  client: GenesysPKCEClient,
  body: QueryOpportunitiesRequest,
  options?: postWorkforcemanagementAgentsOpportunitiesQueryOptions
): Promise<AgentQueryOpportunitiesResponse>;

/** Options for {@link postWorkforcemanagementAgentschedulesManagementunitsMine}. */
export interface postWorkforcemanagementAgentschedulesManagementunitsMineOptions {
  /**
   * Force the result of this operation to be sent asynchronously via notification. For testing/app development purposes
   */
  forceAsync?: boolean;
  /**
   * Force the result of this operation to be sent via download service. For testing/app development purposes
   */
  forceDownloadService?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementAgentschedulesManagementunitsMine calls the POST /api/v2/workforcemanagement/agentschedules/managementunits/mine endpoint. Fetch agent schedules for the logged in user's management unit
 */
export declare function postWorkforcemanagementAgentschedulesManagementunitsMine(
  client: GenesysPKCEClient,
  body: AgentMuScheduleQuery,
  options?: postWorkforcemanagementAgentschedulesManagementunitsMineOptions
): Promise<AgentMuQueryResponse>;

/** Options for {@link postWorkforcemanagementAgentschedulesMine}. */
export interface postWorkforcemanagementAgentschedulesMineOptions {
  /**
   * Include to access additional data on the agent schedules
   * Allowed values: agentSchedules.workPlansPerWeek
   */
  expand?: ("agentSchedules.workPlansPerWeek")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementAgentschedulesMine calls the POST /api/v2/workforcemanagement/agentschedules/mine endpoint. Get published schedule for the current user
 */
export declare function postWorkforcemanagementAgentschedulesMine(
  client: GenesysPKCEClient,
  body: BuGetCurrentAgentScheduleRequest,
  options?: postWorkforcemanagementAgentschedulesMineOptions
): Promise<BuCurrentAgentScheduleSearchResponse>;

/** Options for {@link postWorkforcemanagementAlternativeshiftsOffersJobs}. */
export interface postWorkforcemanagementAlternativeshiftsOffersJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementAlternativeshiftsOffersJobs calls the POST /api/v2/workforcemanagement/alternativeshifts/offers/jobs endpoint. Request a list of alternative shift offers for a given schedule
 */
export declare function postWorkforcemanagementAlternativeshiftsOffersJobs(
  client: GenesysPKCEClient,
  body: AlternativeShiftOffersRequest,
  options?: postWorkforcemanagementAlternativeshiftsOffersJobsOptions
): Promise<AlternativeShiftAsyncResponse>;

/** Options for {@link postWorkforcemanagementAlternativeshiftsOffersSearchJobs}. */
export interface postWorkforcemanagementAlternativeshiftsOffersSearchJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementAlternativeshiftsOffersSearchJobs calls the POST /api/v2/workforcemanagement/alternativeshifts/offers/search/jobs endpoint. Request a search of alternative shift offers for a given shift
 */
export declare function postWorkforcemanagementAlternativeshiftsOffersSearchJobs(
  client: GenesysPKCEClient,
  body: AlternativeShiftSearchOffersRequest,
  options?: postWorkforcemanagementAlternativeshiftsOffersSearchJobsOptions
): Promise<AlternativeShiftAsyncResponse>;

/** Options for {@link postWorkforcemanagementAlternativeshiftsTrades}. */
export interface postWorkforcemanagementAlternativeshiftsTradesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementAlternativeshiftsTrades calls the POST /api/v2/workforcemanagement/alternativeshifts/trades endpoint. Create my alternative shift trade using an existing offer's jobId
 */
export declare function postWorkforcemanagementAlternativeshiftsTrades(
  client: GenesysPKCEClient,
  body: CreateAlternativeShiftTradeRequest,
  options?: postWorkforcemanagementAlternativeshiftsTradesOptions
): Promise<AlternativeShiftTradeResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitActivitycodes}. */
export interface postWorkforcemanagementBusinessunitActivitycodesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitActivitycodes calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/activitycodes endpoint. Create a new activity code
 */
export declare function postWorkforcemanagementBusinessunitActivitycodes(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: CreateActivityCodeRequest,
  options?: postWorkforcemanagementBusinessunitActivitycodesOptions
): Promise<BusinessUnitActivityCode>;

/** Options for {@link postWorkforcemanagementBusinessunitActivityplanDeletionsJobs}. */
export interface postWorkforcemanagementBusinessunitActivityplanDeletionsJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitActivityplanDeletionsJobs calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/activityplans/{activityPlanId}/deletions/jobs endpoint. Delete an activity plan
 * 
 * Triggers a job to delete the activity plan. No further changes to the activity plan can be made
 */
export declare function postWorkforcemanagementBusinessunitActivityplanDeletionsJobs(
  client: GenesysPKCEClient,
  businessUnitId: string,
  activityPlanId: string,
  options?: postWorkforcemanagementBusinessunitActivityplanDeletionsJobsOptions
): Promise<ActivityPlanJobResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitActivityplanOccurrenceDeletionsJobs}. */
export interface postWorkforcemanagementBusinessunitActivityplanOccurrenceDeletionsJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitActivityplanOccurrenceDeletionsJobs calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/activityplans/{activityPlanId}/occurrences/{occurrenceId}/deletions/jobs endpoint. Delete an occurrence for the activity plan
 * 
 * Triggers a job to delete an occurrence of the activity plan. The activity plan cannot be updated until the job completes
 */
export declare function postWorkforcemanagementBusinessunitActivityplanOccurrenceDeletionsJobs(
  client: GenesysPKCEClient,
  businessUnitId: string,
  activityPlanId: string,
  occurrenceId: string,
  options?: postWorkforcemanagementBusinessunitActivityplanOccurrenceDeletionsJobsOptions
): Promise<ActivityPlanJobResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitActivityplanOccurrenceSessionUsersDeletionsJobs}. */
export interface postWorkforcemanagementBusinessunitActivityplanOccurrenceSessionUsersDeletionsJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitActivityplanOccurrenceSessionUsersDeletionsJobs calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/activityplans/{activityPlanId}/occurrences/{occurrenceId}/sessions/{sessionId}/users/deletions/jobs endpoint. Triggers a job to delete users from a session in the activity plan occurrence
 */
export declare function postWorkforcemanagementBusinessunitActivityplanOccurrenceSessionUsersDeletionsJobs(
  client: GenesysPKCEClient,
  businessUnitId: string,
  activityPlanId: string,
  occurrenceId: string,
  sessionId: string,
  body: ActivityPlanDeletionSessionUserIds,
  options?: postWorkforcemanagementBusinessunitActivityplanOccurrenceSessionUsersDeletionsJobsOptions
): Promise<ActivityPlanJobResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitActivityplanOccurrenceSessionsDeletionsJobs}. */
export interface postWorkforcemanagementBusinessunitActivityplanOccurrenceSessionsDeletionsJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitActivityplanOccurrenceSessionsDeletionsJobs calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/activityplans/{activityPlanId}/occurrences/{occurrenceId}/sessions/deletions/jobs endpoint. Triggers a job to delete sessions for the activity plan occurrence
 */
export declare function postWorkforcemanagementBusinessunitActivityplanOccurrenceSessionsDeletionsJobs(
  client: GenesysPKCEClient,
  businessUnitId: string,
  activityPlanId: string,
  occurrenceId: string,
  body: ActivityPlanDeletionSessionIds,
  options?: postWorkforcemanagementBusinessunitActivityplanOccurrenceSessionsDeletionsJobsOptions
): Promise<ActivityPlanJobResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitActivityplanOccurrencesDeletionsJobs}. */
export interface postWorkforcemanagementBusinessunitActivityplanOccurrencesDeletionsJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitActivityplanOccurrencesDeletionsJobs calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/activityplans/{activityPlanId}/occurrences/deletions/jobs endpoint. Delete occurrences for the activity plan
 * 
 * Triggers a job to delete occurrences of the activity plan. The activity plan cannot be updated until the job completes
 */
export declare function postWorkforcemanagementBusinessunitActivityplanOccurrencesDeletionsJobs(
  client: GenesysPKCEClient,
  businessUnitId: string,
  activityPlanId: string,
  body: ActivityPlanDeletionOccurrenceIds,
  options?: postWorkforcemanagementBusinessunitActivityplanOccurrencesDeletionsJobsOptions
): Promise<ActivityPlanOccurrencesDeletionJobResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitActivityplanRunsJobs}. */
export interface postWorkforcemanagementBusinessunitActivityplanRunsJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitActivityplanRunsJobs calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/activityplans/{activityPlanId}/runs/jobs endpoint. Run an activity plan manually
 * 
 * Triggers a job running the activity plan. The activity plan cannot be updated until the job completes
 */
export declare function postWorkforcemanagementBusinessunitActivityplanRunsJobs(
  client: GenesysPKCEClient,
  businessUnitId: string,
  activityPlanId: string,
  options?: postWorkforcemanagementBusinessunitActivityplanRunsJobsOptions
): Promise<ActivityPlanRunJobResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitActivityplans}. */
export interface postWorkforcemanagementBusinessunitActivityplansOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitActivityplans calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/activityplans endpoint. Create an activity plan
 */
export declare function postWorkforcemanagementBusinessunitActivityplans(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: CreateActivityPlanRequest,
  options?: postWorkforcemanagementBusinessunitActivityplansOptions
): Promise<ActivityPlanResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitAdherenceAdjustmentsQuery}. */
export interface postWorkforcemanagementBusinessunitAdherenceAdjustmentsQueryOptions {
  /**
   * The cursor that points to the start of the set of entities that has been returned.
   */
  before?: string;
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /**
   * The page size for the listing. The maximum page size is 500.
   * Default: 25
   */
  pageSize?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitAdherenceAdjustmentsQuery calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/adherence/adjustments/query endpoint. Query adherence adjustments for a business unit. Results will be returned using cursor pagination
 */
export declare function postWorkforcemanagementBusinessunitAdherenceAdjustmentsQuery(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: BuQueryAdherenceAdjustmentsRequest,
  options?: postWorkforcemanagementBusinessunitAdherenceAdjustmentsQueryOptions
): Promise<CursorAdherenceAdjustmentsListing>;

/** Options for {@link postWorkforcemanagementBusinessunitAdherenceAdjustmentsQueryJobs}. */
export interface postWorkforcemanagementBusinessunitAdherenceAdjustmentsQueryJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitAdherenceAdjustmentsQueryJobs calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/adherence/adjustments/query/jobs endpoint. Creates an async query job for adherence adjustments in a business unit.
 */
export declare function postWorkforcemanagementBusinessunitAdherenceAdjustmentsQueryJobs(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: BuQueryAdherenceAdjustmentsRequest,
  options?: postWorkforcemanagementBusinessunitAdherenceAdjustmentsQueryJobsOptions
): Promise<BuAdherenceAdjustmentsQueryJob>;

/** Options for {@link postWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodes}. */
export interface postWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodes calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/adherence/adjustments/reasoncodes endpoint. Create an adherence adjustment reason code for a business unit
 */
export declare function postWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodes(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: CreateAdherenceAdjustmentsReasonCodeRequest,
  options?: postWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodesOptions
): Promise<AdherenceAdjustmentsReasonCode>;

/** Options for {@link postWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodesBulk}. */
export interface postWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodesBulkOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodesBulk calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/adherence/adjustments/reasoncodes/bulk endpoint. Create adherence adjustment reason codes in bulk for a business unit
 */
export declare function postWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodesBulk(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: CreateAdherenceAdjustmentsReasonCodesBulkRequest,
  options?: postWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodesBulkOptions
): Promise<AdherenceAdjustmentsReasonCodesListing>;

/** Options for {@link postWorkforcemanagementBusinessunitAdherenceExplanationsQuery}. */
export interface postWorkforcemanagementBusinessunitAdherenceExplanationsQueryOptions {
  /**
   * Force the result of this operation to be sent asynchronously via notification. For testing/app development purposes
   */
  forceAsync?: boolean;
  /**
   * Force the result of this operation to be sent via download service. For testing/app development purposes
   */
  forceDownloadService?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitAdherenceExplanationsQuery calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/adherence/explanations/query endpoint. Query adherence explanations across an entire business unit for the requested period
 */
export declare function postWorkforcemanagementBusinessunitAdherenceExplanationsQuery(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: BuQueryAdherenceExplanationsRequest,
  options?: postWorkforcemanagementBusinessunitAdherenceExplanationsQueryOptions
): Promise<BuQueryAdherenceExplanationsResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitAgentschedulesSearch}. */
export interface postWorkforcemanagementBusinessunitAgentschedulesSearchOptions {
  /**
   * Force the result of this operation to be sent asynchronously via notification. For testing/app development purposes
   */
  forceAsync?: boolean;
  /**
   * Force the result of this operation to be sent via download service. For testing/app development purposes
   */
  forceDownloadService?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitAgentschedulesSearch calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/agentschedules/search endpoint. Search published schedules
 */
export declare function postWorkforcemanagementBusinessunitAgentschedulesSearch(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: BuSearchAgentSchedulesRequest,
  options?: postWorkforcemanagementBusinessunitAgentschedulesSearchOptions
): Promise<BuAsyncAgentSchedulesSearchResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitAlternativeshiftsTradesSearch}. */
export interface postWorkforcemanagementBusinessunitAlternativeshiftsTradesSearchOptions {
  /**
   * Force the result of this operation to be sent asynchronously via notification.  For testing/app development purposes
   */
  forceAsync?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitAlternativeshiftsTradesSearch calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/alternativeshifts/trades/search endpoint. List alternative shifts trades for a given management unit or agent
 */
export declare function postWorkforcemanagementBusinessunitAlternativeshiftsTradesSearch(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: SearchAlternativeShiftTradesRequest,
  options?: postWorkforcemanagementBusinessunitAlternativeshiftsTradesSearchOptions
): Promise<BuListAlternativeShiftTradesResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitCapacityplanCopy}. */
export interface postWorkforcemanagementBusinessunitCapacityplanCopyOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitCapacityplanCopy calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/capacityplans/{capacityPlanId}/copy endpoint. Copy a capacity plan
 */
export declare function postWorkforcemanagementBusinessunitCapacityplanCopy(
  client: GenesysPKCEClient,
  businessUnitId: string,
  capacityPlanId: string,
  body: CopyCapacityPlanRequest,
  options?: postWorkforcemanagementBusinessunitCapacityplanCopyOptions
): Promise<CapacityPlanResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitCapacityplanRequirementGenerate}. */
export interface postWorkforcemanagementBusinessunitCapacityplanRequirementGenerateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitCapacityplanRequirementGenerate calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/capacityplans/{capacityPlanId}/requirement/generate endpoint. Regenerate requirements for capacity plan
 */
export declare function postWorkforcemanagementBusinessunitCapacityplanRequirementGenerate(
  client: GenesysPKCEClient,
  businessUnitId: string,
  capacityPlanId: string,
  options?: postWorkforcemanagementBusinessunitCapacityplanRequirementGenerateOptions
): Promise<CapacityPlanStaffingRequirementResult>;

/** Options for {@link postWorkforcemanagementBusinessunitCapacityplanStaffinggroupallocations}. */
export interface postWorkforcemanagementBusinessunitCapacityplanStaffinggroupallocationsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitCapacityplanStaffinggroupallocations calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/capacityplans/{capacityPlanId}/staffinggroupallocations endpoint. Create staffing group allocations for a capacity plan
 */
export declare function postWorkforcemanagementBusinessunitCapacityplanStaffinggroupallocations(
  client: GenesysPKCEClient,
  businessUnitId: string,
  capacityPlanId: string,
  body: CreateCapacityPlanStaffingGroupMetricChangeRequest,
  options?: postWorkforcemanagementBusinessunitCapacityplanStaffinggroupallocationsOptions
): Promise<CapacityPlanStaffingGroupMetricChangeResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitCapacityplanStaffinggroupallocationshistoryQuery}. */
export interface postWorkforcemanagementBusinessunitCapacityplanStaffinggroupallocationshistoryQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitCapacityplanStaffinggroupallocationshistoryQuery calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/capacityplans/{capacityPlanId}/staffinggroupallocationshistory/query endpoint. Query staffing groups allocations history for a capacity plan
 */
export declare function postWorkforcemanagementBusinessunitCapacityplanStaffinggroupallocationshistoryQuery(
  client: GenesysPKCEClient,
  businessUnitId: string,
  capacityPlanId: string,
  body: QueryCapacityPlanStaffingGroupMetricChangeHistory,
  options?: postWorkforcemanagementBusinessunitCapacityplanStaffinggroupallocationshistoryQueryOptions
): Promise<CapacityPlanStaffingGroupMetricChangeHistoryListResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitCapacityplanningLongtermrequirementsAutomaticbestmethodWeekForecastForceregenerate}. */
export interface postWorkforcemanagementBusinessunitCapacityplanningLongtermrequirementsAutomaticbestmethodWeekForecastForceregenerateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitCapacityplanningLongtermrequirementsAutomaticbestmethodWeekForecastForceregenerate calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/capacityplanning/longtermrequirements/automaticbestmethod/weeks/{weekDateId}/forecasts/{forecastId}/forceregenerate endpoint. Force regenerate the latest long term staffing requirements for a business unit
 */
export declare function postWorkforcemanagementBusinessunitCapacityplanningLongtermrequirementsAutomaticbestmethodWeekForecastForceregenerate(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekDateId: string,
  forecastId: string,
  options?: postWorkforcemanagementBusinessunitCapacityplanningLongtermrequirementsAutomaticbestmethodWeekForecastForceregenerateOptions
): Promise<LongTermRequirementsResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitCapacityplans}. */
export interface postWorkforcemanagementBusinessunitCapacityplansOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitCapacityplans calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/capacityplans endpoint. Create a new capacity plan
 */
export declare function postWorkforcemanagementBusinessunitCapacityplans(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: CapacityPlanRequest,
  options?: postWorkforcemanagementBusinessunitCapacityplansOptions
): Promise<CapacityPlanResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitCapacityplansBulkRemove}. */
export interface postWorkforcemanagementBusinessunitCapacityplansBulkRemoveOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitCapacityplansBulkRemove calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/capacityplans/bulk/remove endpoint. Delete capacity plans in a business unit
 */
export declare function postWorkforcemanagementBusinessunitCapacityplansBulkRemove(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: CapacityPlanDeleteRequest,
  options?: postWorkforcemanagementBusinessunitCapacityplansBulkRemoveOptions
): Promise<void>;

/** Options for {@link postWorkforcemanagementBusinessunitCapacityplansForecastUploadurls}. */
export interface postWorkforcemanagementBusinessunitCapacityplansForecastUploadurlsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitCapacityplansForecastUploadurls calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/capacityplans/forecast/uploadurls endpoint. Creates signed upload URLs for importing hourly and daily forecasts for a capacity plan
 * 
 * Returns two upload URLs, one for the hourly forecast and one for the daily forecast. Once both uploads are complete, call POST /capacityplans (new capacity plan) or PATCH /capacityplans/{capacityPlanId} (existing capacity plan) or POST /capacityplans/{capacityPlanId}/copy (copy capacity plan) with both upload keys in importedForecast
 */
export declare function postWorkforcemanagementBusinessunitCapacityplansForecastUploadurls(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: CapacityPlanForecastImportUploadRequest,
  options?: postWorkforcemanagementBusinessunitCapacityplansForecastUploadurlsOptions
): Promise<CapacityPlanForecastImportUploadResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitDecisionmetricsUpdate}. */
export interface postWorkforcemanagementBusinessunitDecisionmetricsUpdateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitDecisionmetricsUpdate calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/decisionmetrics/update endpoint. Initiates the decision metrics update process
 */
export declare function postWorkforcemanagementBusinessunitDecisionmetricsUpdate(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: DecisionMetricsUpdateJobRequest,
  options?: postWorkforcemanagementBusinessunitDecisionmetricsUpdateOptions
): Promise<DecisionMetricsUpdateJobResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitDecisionmetricsUpdateUploadurl}. */
export interface postWorkforcemanagementBusinessunitDecisionmetricsUpdateUploadurlOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitDecisionmetricsUpdateUploadurl calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/decisionmetrics/update/uploadurl endpoint. Creates a signed upload URL for updating decision metrics
 */
export declare function postWorkforcemanagementBusinessunitDecisionmetricsUpdateUploadurl(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: UploadUrlRequestBody,
  options?: postWorkforcemanagementBusinessunitDecisionmetricsUpdateUploadurlOptions
): Promise<DecisionMetricsUploadResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitIntraday}. */
export interface postWorkforcemanagementBusinessunitIntradayOptions {
  /**
   * Force the result of this operation to be sent asynchronously via notification.  For testing/app development purposes
   */
  forceAsync?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitIntraday calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/intraday endpoint. Get intraday data for the given date for the requested planningGroupIds
 */
export declare function postWorkforcemanagementBusinessunitIntraday(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: IntradayPlanningGroupRequest,
  options?: postWorkforcemanagementBusinessunitIntradayOptions
): Promise<AsyncIntradayResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportForecastJobs}. */
export interface postWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportForecastJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportForecastJobs calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/mainforecast/continuousforecast/session/export/forecast/jobs endpoint. Create a session export job
 */
export declare function postWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportForecastJobs(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: AggregatedExportJobRequest,
  options?: postWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportForecastJobsOptions
): Promise<AggregatedSessionExportJobResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportHistoricalJobs}. */
export interface postWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportHistoricalJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportHistoricalJobs calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/mainforecast/continuousforecast/session/export/historical/jobs endpoint. Create a historical export job
 */
export declare function postWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportHistoricalJobs(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: AggregatedExportJobRequest,
  options?: postWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportHistoricalJobsOptions
): Promise<AggregatedHistoricalExportJobResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportSnapshotJobs}. */
export interface postWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportSnapshotJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportSnapshotJobs calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/mainforecast/continuousforecast/session/export/snapshot/jobs endpoint. Create a snapshot export job
 */
export declare function postWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportSnapshotJobs(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: AggregatedExportSnapshotJobRequest,
  options?: postWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportSnapshotJobsOptions
): Promise<AggregatedSnapshotExportJobResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitOpportunitiesBulkAdd}. */
export interface postWorkforcemanagementBusinessunitOpportunitiesBulkAddOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitOpportunitiesBulkAdd calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/opportunities/bulk/add endpoint. Bulk add opportunities
 */
export declare function postWorkforcemanagementBusinessunitOpportunitiesBulkAdd(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: BulkAddOpportunitiesRequest,
  options?: postWorkforcemanagementBusinessunitOpportunitiesBulkAddOptions
): Promise<BulkAddOpportunitiesResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitOpportunitiesBulkPublish}. */
export interface postWorkforcemanagementBusinessunitOpportunitiesBulkPublishOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitOpportunitiesBulkPublish calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/opportunities/bulk/publish endpoint. Bulk publish opportunities
 * 
 * Published opportunities become available for agent enrollment when they open. Returns partial success if some opportunities cannot be published.
 */
export declare function postWorkforcemanagementBusinessunitOpportunitiesBulkPublish(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: BulkOpportunitiesRequest,
  options?: postWorkforcemanagementBusinessunitOpportunitiesBulkPublishOptions
): Promise<BulkPublishOpportunitiesResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitOpportunitiesBulkRemove}. */
export interface postWorkforcemanagementBusinessunitOpportunitiesBulkRemoveOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitOpportunitiesBulkRemove calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/opportunities/bulk/remove endpoint. Bulk remove opportunities
 * 
 * This operation is permanent and cannot be undone. Returns partial success if some opportunities cannot be removed.
 */
export declare function postWorkforcemanagementBusinessunitOpportunitiesBulkRemove(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: BulkOpportunitiesRequest,
  options?: postWorkforcemanagementBusinessunitOpportunitiesBulkRemoveOptions
): Promise<BulkRemoveOpportunitiesResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitOpportunitiesBulkStatusesUpdate}. */
export interface postWorkforcemanagementBusinessunitOpportunitiesBulkStatusesUpdateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitOpportunitiesBulkStatusesUpdate calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/opportunities/bulk/statuses/update endpoint. Bulk update opportunities status
 * 
 * If status is Closed, pending enrollments are automatically denied; approved enrollments remain in schedules. Returns partial success if some opportunities cannot be updated.
 */
export declare function postWorkforcemanagementBusinessunitOpportunitiesBulkStatusesUpdate(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: BulkOpportunitiesStatusUpdateRequest,
  options?: postWorkforcemanagementBusinessunitOpportunitiesBulkStatusesUpdateOptions
): Promise<BulkOpportunitiesStatusUpdateResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitOpportunitiesEnrollmentsBulkStatusesUpdate}. */
export interface postWorkforcemanagementBusinessunitOpportunitiesEnrollmentsBulkStatusesUpdateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitOpportunitiesEnrollmentsBulkStatusesUpdate calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/opportunities/enrollments/bulk/statuses/update endpoint. Bulk update enrollment status
 * 
 * Updates the status of enrollments (approve/deny). Returns partial success if some enrollments cannot be updated.
 */
export declare function postWorkforcemanagementBusinessunitOpportunitiesEnrollmentsBulkStatusesUpdate(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: BulkOpportunityEnrollmentsStatusUpdateRequest,
  options?: postWorkforcemanagementBusinessunitOpportunitiesEnrollmentsBulkStatusesUpdateOptions
): Promise<BulkUpdateOpportunityEnrollmentsStatusResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitOpportunitiesEnrollmentsQuery}. */
export interface postWorkforcemanagementBusinessunitOpportunitiesEnrollmentsQueryOptions {
  /**
   * List of resources to expand
   * Allowed values: opportunities
   */
  expand?: "opportunities";
  /**
   * Force the result of this operation to be sent via download service. For testing/app development purposes
   */
  forceDownloadService?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitOpportunitiesEnrollmentsQuery calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/opportunities/enrollments/query endpoint. Query enrollments
 * 
 * For more information about opportunities, use the expand parameter.
 */
export declare function postWorkforcemanagementBusinessunitOpportunitiesEnrollmentsQuery(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: QueryOpportunityEnrollmentsRequest,
  options?: postWorkforcemanagementBusinessunitOpportunitiesEnrollmentsQueryOptions
): Promise<QueryOpportunityEnrollmentsResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitOpportunitiesExternalactivitiesQuery}. */
export interface postWorkforcemanagementBusinessunitOpportunitiesExternalactivitiesQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitOpportunitiesExternalactivitiesQuery calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/opportunities/externalactivities/query endpoint. Query opportunities by external activity IDs
 */
export declare function postWorkforcemanagementBusinessunitOpportunitiesExternalactivitiesQuery(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: BulkOpportunitiesExternalActivitiesRequest,
  options?: postWorkforcemanagementBusinessunitOpportunitiesExternalactivitiesQueryOptions
): Promise<QueryExternalActivityOpportunitiesResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitOpportunitiesQuery}. */
export interface postWorkforcemanagementBusinessunitOpportunitiesQueryOptions {
  /**
   * Force the result of this operation to be sent via download service. For testing/app development purposes
   */
  forceDownloadService?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitOpportunitiesQuery calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/opportunities/query endpoint. Query opportunities within the specified date range
 */
export declare function postWorkforcemanagementBusinessunitOpportunitiesQuery(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: QueryOpportunitiesRequest,
  options?: postWorkforcemanagementBusinessunitOpportunitiesQueryOptions
): Promise<QueryOpportunitiesResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitPlanninggroups}. */
export interface postWorkforcemanagementBusinessunitPlanninggroupsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitPlanninggroups calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/planninggroups endpoint. Adds a new planning group
 * 
 * If the request body contains queue references in route paths, routing:queue:view is required in each referenced queue's division.
 */
export declare function postWorkforcemanagementBusinessunitPlanninggroups(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: CreatePlanningGroupRequest,
  options?: postWorkforcemanagementBusinessunitPlanninggroupsOptions
): Promise<PlanningGroup>;

/** Options for {@link postWorkforcemanagementBusinessunitSchedulebidCopy}. */
export interface postWorkforcemanagementBusinessunitSchedulebidCopyOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitSchedulebidCopy calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/schedulebids/{bidId}/copy endpoint. Copy a schedule bid
 */
export declare function postWorkforcemanagementBusinessunitSchedulebidCopy(
  client: GenesysPKCEClient,
  businessUnitId: string,
  bidId: string,
  body: CopyScheduleBid,
  options?: postWorkforcemanagementBusinessunitSchedulebidCopyOptions
): Promise<ScheduleBid>;

/** Options for {@link postWorkforcemanagementBusinessunitSchedulebidGroups}. */
export interface postWorkforcemanagementBusinessunitSchedulebidGroupsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitSchedulebidGroups calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/schedulebids/{bidId}/groups endpoint. Add a bid group in a given schedule bid
 */
export declare function postWorkforcemanagementBusinessunitSchedulebidGroups(
  client: GenesysPKCEClient,
  businessUnitId: string,
  bidId: string,
  body: ScheduleBidGroupCreate,
  options?: postWorkforcemanagementBusinessunitSchedulebidGroupsOptions
): Promise<ScheduleBidGroupResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitSchedulebids}. */
export interface postWorkforcemanagementBusinessunitSchedulebidsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitSchedulebids calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/schedulebids endpoint. Create a new schedule bid
 */
export declare function postWorkforcemanagementBusinessunitSchedulebids(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: CreateScheduleBid,
  options?: postWorkforcemanagementBusinessunitSchedulebidsOptions
): Promise<ScheduleBid>;

/** Options for {@link postWorkforcemanagementBusinessunitSchedulebidsEffectiveschedulesets}. */
export interface postWorkforcemanagementBusinessunitSchedulebidsEffectiveschedulesetsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitSchedulebidsEffectiveschedulesets calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/schedulebids/effectiveschedulesets endpoint. Fetch all the agents with effective schedule set for the given BU
 */
export declare function postWorkforcemanagementBusinessunitSchedulebidsEffectiveschedulesets(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: QueryEffectiveScheduleSetsRequest,
  options?: postWorkforcemanagementBusinessunitSchedulebidsEffectiveschedulesetsOptions
): Promise<AgentsEffectiveScheduleSetResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitServicegoaltemplates}. */
export interface postWorkforcemanagementBusinessunitServicegoaltemplatesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitServicegoaltemplates calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/servicegoaltemplates endpoint. Adds a new service goal template
 */
export declare function postWorkforcemanagementBusinessunitServicegoaltemplates(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: CreateServiceGoalTemplate,
  options?: postWorkforcemanagementBusinessunitServicegoaltemplatesOptions
): Promise<ServiceGoalTemplate>;

/** Options for {@link postWorkforcemanagementBusinessunitShifttradingTradesEvaluateJobs}. */
export interface postWorkforcemanagementBusinessunitShifttradingTradesEvaluateJobsOptions {
  /**
   * Force the result of this operation to be sent asynchronously via notification. For testing/app development purposes
   */
  forceAsync?: boolean;
  /**
   * Force the result of this operation to be sent via download service. For testing/app development purposes
   */
  forceDownloadService?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitShifttradingTradesEvaluateJobs calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/shifttrading/trades/evaluate/jobs endpoint. Queries and evaluates against shift trade configuration shift trades in a management unit per week
 */
export declare function postWorkforcemanagementBusinessunitShifttradingTradesEvaluateJobs(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: EvaluateShiftTradeListJobRequest,
  options?: postWorkforcemanagementBusinessunitShifttradingTradesEvaluateJobsOptions
): Promise<ShiftTradeEvaluateTradesBuJobResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitShifttradingTradesQueryJobs}. */
export interface postWorkforcemanagementBusinessunitShifttradingTradesQueryJobsOptions {
  /**
   * Force the result of this operation to be sent asynchronously via notification. For testing/app development purposes
   */
  forceAsync?: boolean;
  /**
   * Force the result of this operation to be sent via download service. For testing/app development purposes
   */
  forceDownloadService?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitShifttradingTradesQueryJobs calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/shifttrading/trades/query/jobs endpoint. Queries shift trades in a management unit per user
 */
export declare function postWorkforcemanagementBusinessunitShifttradingTradesQueryJobs(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: QueryShiftTradeListJobRequest,
  options?: postWorkforcemanagementBusinessunitShifttradingTradesQueryJobsOptions
): Promise<ShiftTradeQueryTradesBuJobResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitShifttradingTradesStateBulkJobs}. */
export interface postWorkforcemanagementBusinessunitShifttradingTradesStateBulkJobsOptions {
  /**
   * Force the result of this operation to be sent asynchronously via notification. For testing/app development purposes
   */
  forceAsync?: boolean;
  /**
   * Force the result of this operation to be sent via download service. For testing/app development purposes
   */
  forceDownloadService?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitShifttradingTradesStateBulkJobs calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/shifttrading/trades/state/bulk/jobs endpoint. Bulk update multiple trade states. Permits a supervisor to approve or deny multiple trades.
 */
export declare function postWorkforcemanagementBusinessunitShifttradingTradesStateBulkJobs(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: BulkUpdateShiftTradeListJobRequest,
  options?: postWorkforcemanagementBusinessunitShifttradingTradesStateBulkJobsOptions
): Promise<ShiftTradeBulkUpdateTradeStateBuJobResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitShifttradingUnmatchedSearchJobs}. */
export interface postWorkforcemanagementBusinessunitShifttradingUnmatchedSearchJobsOptions {
  /**
   * Force the result of this operation to be sent asynchronously via notification. For testing/app development purposes
   */
  forceAsync?: boolean;
  /**
   * Force the result of this operation to be sent via download service. For testing/app development purposes
   */
  forceDownloadService?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitShifttradingUnmatchedSearchJobs calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/shifttrading/unmatched/search/jobs endpoint. Start an async job to find potential shift trade matches for the current receiving user
 */
export declare function postWorkforcemanagementBusinessunitShifttradingUnmatchedSearchJobs(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: SearchUnmatchedShiftTradeListJobRequest,
  options?: postWorkforcemanagementBusinessunitShifttradingUnmatchedSearchJobsOptions
): Promise<ShiftTradeSearchUnmatchedTradesBuJobResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitShifttradingWeeksSummaryJobs}. */
export interface postWorkforcemanagementBusinessunitShifttradingWeeksSummaryJobsOptions {
  /**
   * Force the result of this operation to be sent asynchronously via notification. For testing/app development purposes
   */
  forceAsync?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitShifttradingWeeksSummaryJobs calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/shifttrading/weeks/summary/jobs endpoint. Retrieves the summary of shift trades in a matched state per week
 */
export declare function postWorkforcemanagementBusinessunitShifttradingWeeksSummaryJobs(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: QueryWeekSummaryListJobRequest,
  options?: postWorkforcemanagementBusinessunitShifttradingWeeksSummaryJobsOptions
): Promise<ShiftTradeQueryWeekSummariesBuJobResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitStaffinggroups}. */
export interface postWorkforcemanagementBusinessunitStaffinggroupsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitStaffinggroups calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/staffinggroups endpoint. Creates a new staffing group
 */
export declare function postWorkforcemanagementBusinessunitStaffinggroups(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: CreateStaffingGroupRequest,
  options?: postWorkforcemanagementBusinessunitStaffinggroupsOptions
): Promise<StaffingGroupResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitStaffinggroupsPlanninggroupsQuery}. */
export interface postWorkforcemanagementBusinessunitStaffinggroupsPlanninggroupsQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitStaffinggroupsPlanninggroupsQuery calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/staffinggroups/planninggroups/query endpoint. Gets a list of planning group to staffing groups list association
 */
export declare function postWorkforcemanagementBusinessunitStaffinggroupsPlanninggroupsQuery(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: QueryPlanningGroupToStaffingGroupsRequest,
  options?: postWorkforcemanagementBusinessunitStaffinggroupsPlanninggroupsQueryOptions
): Promise<PlanningGroupToStaffingGroupsListing>;

/** Options for {@link postWorkforcemanagementBusinessunitStaffinggroupsQuery}. */
export interface postWorkforcemanagementBusinessunitStaffinggroupsQueryOptions {
  /**
   * Force the result of this operation to be sent via download service
   */
  forceDownloadService?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitStaffinggroupsQuery calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/staffinggroups/query endpoint. Gets staffing group associations for a list of user IDs
 */
export declare function postWorkforcemanagementBusinessunitStaffinggroupsQuery(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: QueryUserStaffingGroupListRequest,
  options?: postWorkforcemanagementBusinessunitStaffinggroupsQueryOptions
): Promise<UserStaffingGroupListing>;

/** Options for {@link postWorkforcemanagementBusinessunitTimeofflimitGranularityconversion}. */
export interface postWorkforcemanagementBusinessunitTimeofflimitGranularityconversionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitTimeofflimitGranularityconversion calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/timeofflimits/{timeOffLimitId}/granularityconversion endpoint. Converts existing time-off limit to another granularity.
 */
export declare function postWorkforcemanagementBusinessunitTimeofflimitGranularityconversion(
  client: GenesysPKCEClient,
  businessUnitId: string,
  timeOffLimitId: string,
  body: BuConvertTimeOffLimitGranularityJobRequest,
  options?: postWorkforcemanagementBusinessunitTimeofflimitGranularityconversionOptions
): Promise<BuConvertTimeOffLimitGranularityJobResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitTimeofflimitValuesImport}. */
export interface postWorkforcemanagementBusinessunitTimeofflimitValuesImportOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitTimeofflimitValuesImport calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/timeofflimits/{timeOffLimitId}/values/import endpoint. Starts importing the uploaded time-off limit values
 * 
 * Call after uploading the time-off limit values data to the url supplied by the /import/uploadurl route
 */
export declare function postWorkforcemanagementBusinessunitTimeofflimitValuesImport(
  client: GenesysPKCEClient,
  businessUnitId: string,
  timeOffLimitId: string,
  body: BuImportTimeOffLimitValuesRequest,
  options?: postWorkforcemanagementBusinessunitTimeofflimitValuesImportOptions
): Promise<BuTimeOffLimitResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitTimeofflimitValuesImportUploadurl}. */
export interface postWorkforcemanagementBusinessunitTimeofflimitValuesImportUploadurlOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitTimeofflimitValuesImportUploadurl calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/timeofflimits/{timeOffLimitId}/values/import/uploadurl endpoint. Creates a signed upload URL for importing values into time-off limit
 * 
 * Once the upload is complete, call the /import route to start the import process
 */
export declare function postWorkforcemanagementBusinessunitTimeofflimitValuesImportUploadurl(
  client: GenesysPKCEClient,
  businessUnitId: string,
  timeOffLimitId: string,
  body: BuTimeOffLimitValuesImportUploadUrlRequest,
  options?: postWorkforcemanagementBusinessunitTimeofflimitValuesImportUploadurlOptions
): Promise<BuImportTimeOffLimitValuesUploadResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitTimeofflimitValuesQuery}. */
export interface postWorkforcemanagementBusinessunitTimeofflimitValuesQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitTimeofflimitValuesQuery calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/timeofflimits/{timeOffLimitId}/values/query endpoint. Retrieves time-off limit related values based on a given set of filters.
 */
export declare function postWorkforcemanagementBusinessunitTimeofflimitValuesQuery(
  client: GenesysPKCEClient,
  businessUnitId: string,
  timeOffLimitId: string,
  body: QueryTimeOffLimitValuesForGranularityRequest,
  options?: postWorkforcemanagementBusinessunitTimeofflimitValuesQueryOptions
): Promise<BuTimeOffLimitValuesForGranularityResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitTimeofflimits}. */
export interface postWorkforcemanagementBusinessunitTimeofflimitsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitTimeofflimits calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/timeofflimits endpoint. Creates a new time-off limit object
 */
export declare function postWorkforcemanagementBusinessunitTimeofflimits(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: BuCreateTimeOffLimitRequest,
  options?: postWorkforcemanagementBusinessunitTimeofflimitsOptions
): Promise<BuTimeOffLimitResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitTimeofflimitsValuesQuery}. */
export interface postWorkforcemanagementBusinessunitTimeofflimitsValuesQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitTimeofflimitsValuesQuery calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/timeofflimits/values/query endpoint. Retrieves time-off limit related values based on a given set of filters. Deprecated: Use /api/v2/workforcemanagement/businessunits/{businessUnitId}/timeofflimits/{timeOffLimitId}/values/query instead
 * @deprecated
 */
export declare function postWorkforcemanagementBusinessunitTimeofflimitsValuesQuery(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: QueryTimeOffLimitValuesRequest,
  options?: postWorkforcemanagementBusinessunitTimeofflimitsValuesQueryOptions
): Promise<BuTimeOffLimitValuesResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitTimeoffplans}. */
export interface postWorkforcemanagementBusinessunitTimeoffplansOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitTimeoffplans calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/timeoffplans endpoint. Creates a new time-off plan
 */
export declare function postWorkforcemanagementBusinessunitTimeoffplans(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: BuCreateTimeOffPlanRequest,
  options?: postWorkforcemanagementBusinessunitTimeoffplansOptions
): Promise<BuTimeOffPlanResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitUnavailabletimesSchedulesQuery}. */
export interface postWorkforcemanagementBusinessunitUnavailabletimesSchedulesQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitUnavailabletimesSchedulesQuery calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/unavailabletimes/schedules/query endpoint. Get agent schedule generation unavailable times
 */
export declare function postWorkforcemanagementBusinessunitUnavailabletimesSchedulesQuery(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: QueryAgentScheduleUnavailableTimesRequest,
  options?: postWorkforcemanagementBusinessunitUnavailabletimesSchedulesQueryOptions
): Promise<QueryAgentScheduleUnavailableTimesResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitUnavailabletimesSettingsQuery}. */
export interface postWorkforcemanagementBusinessunitUnavailabletimesSettingsQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitUnavailabletimesSettingsQuery calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/unavailabletimes/settings/query endpoint. Query availability management units settings
 */
export declare function postWorkforcemanagementBusinessunitUnavailabletimesSettingsQuery(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: QueryAvailabilityManagementUnitsSettingsRequest,
  options?: postWorkforcemanagementBusinessunitUnavailabletimesSettingsQueryOptions
): Promise<QueryAvailabilityManagementUnitsSettingsResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitWeekScheduleAgentschedulesQuery}. */
export interface postWorkforcemanagementBusinessunitWeekScheduleAgentschedulesQueryOptions {
  /**
   * Force the result of this operation to be sent asynchronously via notification. For testing/app development purposes
   */
  forceAsync?: boolean;
  /**
   * Force the result of this operation to be sent via download service. For testing/app development purposes
   */
  forceDownloadService?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitWeekScheduleAgentschedulesQuery calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekId}/schedules/{scheduleId}/agentschedules/query endpoint. Loads agent schedule data from the schedule. Used in combination with the metadata route
 */
export declare function postWorkforcemanagementBusinessunitWeekScheduleAgentschedulesQuery(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekId: string,
  scheduleId: string,
  body: BuQueryAgentSchedulesRequest,
  options?: postWorkforcemanagementBusinessunitWeekScheduleAgentschedulesQueryOptions
): Promise<BuAsyncAgentSchedulesQueryResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitWeekScheduleCopy}. */
export interface postWorkforcemanagementBusinessunitWeekScheduleCopyOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitWeekScheduleCopy calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekId}/schedules/{scheduleId}/copy endpoint. Copy a schedule
 */
export declare function postWorkforcemanagementBusinessunitWeekScheduleCopy(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekId: string,
  scheduleId: string,
  body: BuCopyScheduleRequest,
  options?: postWorkforcemanagementBusinessunitWeekScheduleCopyOptions
): Promise<BuAsyncScheduleResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitWeekSchedulePerformancepredictionsRecalculations}. */
export interface postWorkforcemanagementBusinessunitWeekSchedulePerformancepredictionsRecalculationsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitWeekSchedulePerformancepredictionsRecalculations calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekId}/schedules/{scheduleId}/performancepredictions/recalculations endpoint. Request a daily recalculation of the performance prediction for the associated schedule
 */
export declare function postWorkforcemanagementBusinessunitWeekSchedulePerformancepredictionsRecalculations(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekId: string,
  scheduleId: string,
  body: WfmProcessUploadRequest,
  options?: postWorkforcemanagementBusinessunitWeekSchedulePerformancepredictionsRecalculationsOptions
): Promise<PerformancePredictionRecalculationResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitWeekSchedulePerformancepredictionsRecalculationsUploadurl}. */
export interface postWorkforcemanagementBusinessunitWeekSchedulePerformancepredictionsRecalculationsUploadurlOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitWeekSchedulePerformancepredictionsRecalculationsUploadurl calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekId}/schedules/{scheduleId}/performancepredictions/recalculations/uploadurl endpoint. Upload daily activity changes to be able to request a performance prediction recalculation
 */
export declare function postWorkforcemanagementBusinessunitWeekSchedulePerformancepredictionsRecalculationsUploadurl(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekId: string,
  scheduleId: string,
  body: UploadUrlRequestBody,
  options?: postWorkforcemanagementBusinessunitWeekSchedulePerformancepredictionsRecalculationsUploadurlOptions
): Promise<PerformancePredictionRecalculationUploadResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitWeekScheduleReschedule}. */
export interface postWorkforcemanagementBusinessunitWeekScheduleRescheduleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitWeekScheduleReschedule calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekId}/schedules/{scheduleId}/reschedule endpoint. Start a rescheduling run
 */
export declare function postWorkforcemanagementBusinessunitWeekScheduleReschedule(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekId: string,
  scheduleId: string,
  body: BuRescheduleRequest,
  options?: postWorkforcemanagementBusinessunitWeekScheduleRescheduleOptions
): Promise<BuAsyncScheduleRunResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitWeekScheduleUpdate}. */
export interface postWorkforcemanagementBusinessunitWeekScheduleUpdateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitWeekScheduleUpdate calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekId}/schedules/{scheduleId}/update endpoint. Starts processing a schedule update
 * 
 * Call after uploading the schedule data to the url supplied by the /update/uploadurl route
 */
export declare function postWorkforcemanagementBusinessunitWeekScheduleUpdate(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekId: string,
  scheduleId: string,
  body: ProcessScheduleUpdateUploadRequest,
  options?: postWorkforcemanagementBusinessunitWeekScheduleUpdateOptions
): Promise<BuAsyncScheduleResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitWeekScheduleUpdateUploadurl}. */
export interface postWorkforcemanagementBusinessunitWeekScheduleUpdateUploadurlOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitWeekScheduleUpdateUploadurl calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekId}/schedules/{scheduleId}/update/uploadurl endpoint. Creates a signed upload URL for updating a schedule
 * 
 * Once the upload is complete, call the /{scheduleId}/update route to start the schedule update process
 */
export declare function postWorkforcemanagementBusinessunitWeekScheduleUpdateUploadurl(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekId: string,
  scheduleId: string,
  body: UploadUrlRequestBody,
  options?: postWorkforcemanagementBusinessunitWeekScheduleUpdateUploadurlOptions
): Promise<UpdateScheduleUploadResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitWeekSchedules}. */
export interface postWorkforcemanagementBusinessunitWeekSchedulesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitWeekSchedules calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekId}/schedules endpoint. Create a blank schedule
 */
export declare function postWorkforcemanagementBusinessunitWeekSchedules(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekId: string,
  body: BuCreateBlankScheduleRequest,
  options?: postWorkforcemanagementBusinessunitWeekSchedulesOptions
): Promise<BuScheduleMetadata>;

/** Options for {@link postWorkforcemanagementBusinessunitWeekSchedulesGenerate}. */
export interface postWorkforcemanagementBusinessunitWeekSchedulesGenerateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitWeekSchedulesGenerate calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekId}/schedules/generate endpoint. Generate a schedule
 */
export declare function postWorkforcemanagementBusinessunitWeekSchedulesGenerate(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekId: string,
  body: BuGenerateScheduleRequest,
  options?: postWorkforcemanagementBusinessunitWeekSchedulesGenerateOptions
): Promise<BuAsyncScheduleRunResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitWeekSchedulesImport}. */
export interface postWorkforcemanagementBusinessunitWeekSchedulesImportOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitWeekSchedulesImport calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekId}/schedules/import endpoint. Starts processing a schedule import
 * 
 * Call after uploading the schedule data to the url supplied by the /import/uploadurl route
 */
export declare function postWorkforcemanagementBusinessunitWeekSchedulesImport(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekId: string,
  body: WfmProcessUploadRequest,
  options?: postWorkforcemanagementBusinessunitWeekSchedulesImportOptions
): Promise<ScheduleUploadProcessingResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitWeekSchedulesImportUploadurl}. */
export interface postWorkforcemanagementBusinessunitWeekSchedulesImportUploadurlOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitWeekSchedulesImportUploadurl calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekId}/schedules/import/uploadurl endpoint. Creates a signed upload URL for importing a schedule
 * 
 * Once the upload is complete, call the /import route to start the schedule import process
 */
export declare function postWorkforcemanagementBusinessunitWeekSchedulesImportUploadurl(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekId: string,
  body: UploadUrlRequestBody,
  options?: postWorkforcemanagementBusinessunitWeekSchedulesImportUploadurlOptions
): Promise<ImportScheduleUploadResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitWeekShorttermforecastCopy}. */
export interface postWorkforcemanagementBusinessunitWeekShorttermforecastCopyOptions {
  /**
   * Force the result of this operation to be sent asynchronously via notification.  For testing/app development purposes
   */
  forceAsync?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitWeekShorttermforecastCopy calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekDateId}/shorttermforecasts/{forecastId}/copy endpoint. Copy a short term forecast
 */
export declare function postWorkforcemanagementBusinessunitWeekShorttermforecastCopy(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekDateId: string,
  forecastId: string,
  body: CopyBuForecastRequest,
  options?: postWorkforcemanagementBusinessunitWeekShorttermforecastCopyOptions
): Promise<AsyncForecastOperationResult>;

/** Options for {@link postWorkforcemanagementBusinessunitWeekShorttermforecastsGenerate}. */
export interface postWorkforcemanagementBusinessunitWeekShorttermforecastsGenerateOptions {
  /**
   * Force the result of this operation to be sent asynchronously via notification.  For testing/app development purposes
   */
  forceAsync?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitWeekShorttermforecastsGenerate calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekDateId}/shorttermforecasts/generate endpoint. Generate a short term forecast
 */
export declare function postWorkforcemanagementBusinessunitWeekShorttermforecastsGenerate(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekDateId: string,
  body: GenerateBuForecastRequest,
  options?: postWorkforcemanagementBusinessunitWeekShorttermforecastsGenerateOptions
): Promise<AsyncForecastOperationResult>;

/** Options for {@link postWorkforcemanagementBusinessunitWeekShorttermforecastsImport}. */
export interface postWorkforcemanagementBusinessunitWeekShorttermforecastsImportOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitWeekShorttermforecastsImport calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekDateId}/shorttermforecasts/import endpoint. Starts importing the uploaded short term forecast
 * 
 * Call after uploading the forecast data to the url supplied by the /import/uploadurl route
 */
export declare function postWorkforcemanagementBusinessunitWeekShorttermforecastsImport(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekDateId: string,
  body: WfmProcessUploadRequest,
  options?: postWorkforcemanagementBusinessunitWeekShorttermforecastsImportOptions
): Promise<ImportForecastResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitWeekShorttermforecastsImportUploadurl}. */
export interface postWorkforcemanagementBusinessunitWeekShorttermforecastsImportUploadurlOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitWeekShorttermforecastsImportUploadurl calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekDateId}/shorttermforecasts/import/uploadurl endpoint. Creates a signed upload URL for importing a short term forecast
 * 
 * Once the upload is complete, call the /import route to start the short term forecast import process
 */
export declare function postWorkforcemanagementBusinessunitWeekShorttermforecastsImportUploadurl(
  client: GenesysPKCEClient,
  businessUnitId: string,
  weekDateId: string,
  body: UploadUrlRequestBody,
  options?: postWorkforcemanagementBusinessunitWeekShorttermforecastsImportUploadurlOptions
): Promise<ImportForecastUploadResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitWorkplanbidCopy}. */
export interface postWorkforcemanagementBusinessunitWorkplanbidCopyOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitWorkplanbidCopy calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/workplanbids/{bidId}/copy endpoint. Copy a work plan bid
 */
export declare function postWorkforcemanagementBusinessunitWorkplanbidCopy(
  client: GenesysPKCEClient,
  businessUnitId: string,
  bidId: string,
  body: CopyWorkPlanBid,
  options?: postWorkforcemanagementBusinessunitWorkplanbidCopyOptions
): Promise<WorkPlanBid>;

/** Options for {@link postWorkforcemanagementBusinessunitWorkplanbidGroups}. */
export interface postWorkforcemanagementBusinessunitWorkplanbidGroupsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitWorkplanbidGroups calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/workplanbids/{bidId}/groups endpoint. Add a bid group in a given work plan bid
 */
export declare function postWorkforcemanagementBusinessunitWorkplanbidGroups(
  client: GenesysPKCEClient,
  businessUnitId: string,
  bidId: string,
  body: WorkPlanBidGroupCreate,
  options?: postWorkforcemanagementBusinessunitWorkplanbidGroupsOptions
): Promise<WorkPlanBidGroupResponse>;

/** Options for {@link postWorkforcemanagementBusinessunitWorkplanbids}. */
export interface postWorkforcemanagementBusinessunitWorkplanbidsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunitWorkplanbids calls the POST /api/v2/workforcemanagement/businessunits/{businessUnitId}/workplanbids endpoint. Create a new work plan bid
 */
export declare function postWorkforcemanagementBusinessunitWorkplanbids(
  client: GenesysPKCEClient,
  businessUnitId: string,
  body: CreateWorkPlanBid,
  options?: postWorkforcemanagementBusinessunitWorkplanbidsOptions
): Promise<WorkPlanBid>;

/** Options for {@link postWorkforcemanagementBusinessunits}. */
export interface postWorkforcemanagementBusinessunitsOptions {
  /**
   * Whether to include scheduling default message severities
   */
  includeSchedulingDefaultMessageSeverities?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementBusinessunits calls the POST /api/v2/workforcemanagement/businessunits endpoint. Add a new business unit
 * 
 * It may take a minute or two for a new business unit to be available for api operations
 */
export declare function postWorkforcemanagementBusinessunits(
  client: GenesysPKCEClient,
  body: CreateBusinessUnitRequest,
  options?: postWorkforcemanagementBusinessunitsOptions
): Promise<BusinessUnitResponse>;

/** Options for {@link postWorkforcemanagementCalendarUrlIcs}. */
export interface postWorkforcemanagementCalendarUrlIcsOptions {
  /**
   * A language tag (which is sometimes referred to as a "locale identifier") to use to localize default activity code names in the ics-formatted calendar
   * Default: en-US
   */
  language?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementCalendarUrlIcs calls the POST /api/v2/workforcemanagement/calendar/url/ics endpoint. Create a newly generated calendar link for the current user; if the current user has previously generated one, the generated link will be returned
 */
export declare function postWorkforcemanagementCalendarUrlIcs(
  client: GenesysPKCEClient,
  options?: postWorkforcemanagementCalendarUrlIcsOptions
): Promise<CalendarUrlResponse>;

/** Options for {@link postWorkforcemanagementHistoricaldataBulkRemoveJobs}. */
export interface postWorkforcemanagementHistoricaldataBulkRemoveJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementHistoricaldataBulkRemoveJobs calls the POST /api/v2/workforcemanagement/historicaldata/bulk/remove/jobs endpoint. Delete the list of the historical data import entries
 */
export declare function postWorkforcemanagementHistoricaldataBulkRemoveJobs(
  client: GenesysPKCEClient,
  body: HistoricalImportDeleteFilesJobRequest,
  options?: postWorkforcemanagementHistoricaldataBulkRemoveJobsOptions
): Promise<HistoricalImportDeleteFilesJobResponse>;

/** Options for {@link postWorkforcemanagementHistoricaldataValidate}. */
export interface postWorkforcemanagementHistoricaldataValidateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementHistoricaldataValidate calls the POST /api/v2/workforcemanagement/historicaldata/validate endpoint. Trigger validation process for historical import
 */
export declare function postWorkforcemanagementHistoricaldataValidate(
  client: GenesysPKCEClient,
  body: ValidationServiceRequest,
  options?: postWorkforcemanagementHistoricaldataValidateOptions
): Promise<ValidationServiceAsyncResponse>;

/** Options for {@link postWorkforcemanagementIntegrationsHriTimeofftypesJobs}. */
export interface postWorkforcemanagementIntegrationsHriTimeofftypesJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementIntegrationsHriTimeofftypesJobs calls the POST /api/v2/workforcemanagement/integrations/hris/{hrisIntegrationId}/timeofftypes/jobs endpoint. Get list of time off types configured in integration
 */
export declare function postWorkforcemanagementIntegrationsHriTimeofftypesJobs(
  client: GenesysPKCEClient,
  hrisIntegrationId: string,
  options?: postWorkforcemanagementIntegrationsHriTimeofftypesJobsOptions
): Promise<HrisTimeOffTypesResponse>;

/** Options for {@link postWorkforcemanagementManagementunitAgentsWorkplansQuery}. */
export interface postWorkforcemanagementManagementunitAgentsWorkplansQueryOptions {
  /**
   * Force the result of this operation to be sent via download service. For testing/app development purposes
   */
  forceDownloadService?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementManagementunitAgentsWorkplansQuery calls the POST /api/v2/workforcemanagement/managementunits/{managementUnitId}/agents/workplans/query endpoint. Get agents work plans configuration
 */
export declare function postWorkforcemanagementManagementunitAgentsWorkplansQuery(
  client: GenesysPKCEClient,
  managementUnitId: string,
  body: GetAgentsWorkPlansRequest,
  options?: postWorkforcemanagementManagementunitAgentsWorkplansQueryOptions
): Promise<AgentsWorkPlansResponse>;

/** Options for {@link postWorkforcemanagementManagementunitAgentschedulesSearch}. */
export interface postWorkforcemanagementManagementunitAgentschedulesSearchOptions {
  /**
   * Force the result of this operation to be sent asynchronously via notification. For testing/app development purposes
   */
  forceAsync?: boolean;
  /**
   * Force the result of this operation to be sent via download service. For testing/app development purposes
   */
  forceDownloadService?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementManagementunitAgentschedulesSearch calls the POST /api/v2/workforcemanagement/managementunits/{managementUnitId}/agentschedules/search endpoint. Query published schedules for given given time range for set of users
 */
export declare function postWorkforcemanagementManagementunitAgentschedulesSearch(
  client: GenesysPKCEClient,
  managementUnitId: string,
  body: BuSearchAgentSchedulesRequest,
  options?: postWorkforcemanagementManagementunitAgentschedulesSearchOptions
): Promise<BuAsyncAgentSchedulesSearchResponse>;

/** Options for {@link postWorkforcemanagementManagementunitHistoricaladherencequery}. */
export interface postWorkforcemanagementManagementunitHistoricaladherencequeryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementManagementunitHistoricaladherencequery calls the POST /api/v2/workforcemanagement/managementunits/{managementUnitId}/historicaladherencequery endpoint. Request a historical adherence report
 * 
 * The maximum supported range for historical adherence queries is 31 days, or 7 days with includeExceptions = true
 */
export declare function postWorkforcemanagementManagementunitHistoricaladherencequery(
  client: GenesysPKCEClient,
  managementUnitId: string,
  body: WfmHistoricalAdherenceQuery,
  options?: postWorkforcemanagementManagementunitHistoricaladherencequeryOptions
): Promise<WfmHistoricalAdherenceResponse>;

/** Options for {@link postWorkforcemanagementManagementunitMove}. */
export interface postWorkforcemanagementManagementunitMoveOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementManagementunitMove calls the POST /api/v2/workforcemanagement/managementunits/{managementUnitId}/move endpoint. Move the requested management unit to a new business unit
 * 
 * Returns status 200 if the management unit is already in the requested business unit
 */
export declare function postWorkforcemanagementManagementunitMove(
  client: GenesysPKCEClient,
  managementUnitId: string,
  body: MoveManagementUnitRequest,
  options?: postWorkforcemanagementManagementunitMoveOptions
): Promise<MoveManagementUnitResponse>;

/** Options for {@link postWorkforcemanagementManagementunitSchedulesSearch}. */
export interface postWorkforcemanagementManagementunitSchedulesSearchOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementManagementunitSchedulesSearch calls the POST /api/v2/workforcemanagement/managementunits/{managementUnitId}/schedules/search endpoint. Query published schedules for given given time range for set of users
 * @deprecated
 */
export declare function postWorkforcemanagementManagementunitSchedulesSearch(
  client: GenesysPKCEClient,
  managementUnitId: string,
  body: UserListScheduleRequestBody,
  options?: postWorkforcemanagementManagementunitSchedulesSearchOptions
): Promise<UserScheduleContainer>;

/** Options for {@link postWorkforcemanagementManagementunitShrinkageJobs}. */
export interface postWorkforcemanagementManagementunitShrinkageJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementManagementunitShrinkageJobs calls the POST /api/v2/workforcemanagement/managementunits/{managementUnitId}/shrinkage/jobs endpoint. Request a historical shrinkage report
 * 
 * The maximum supported range for historical shrinkage queries is up to 32 days. Historical Shrinkage for a given date range can be queried in two modes - granular and aggregated. To see granular shrinkage information, provide granularity in the request body.
 */
export declare function postWorkforcemanagementManagementunitShrinkageJobs(
  client: GenesysPKCEClient,
  managementUnitId: string,
  body: WfmHistoricalShrinkageRequest,
  options?: postWorkforcemanagementManagementunitShrinkageJobsOptions
): Promise<WfmHistoricalShrinkageResponse>;

/** Options for {@link postWorkforcemanagementManagementunitTimeofflimits}. */
export interface postWorkforcemanagementManagementunitTimeofflimitsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementManagementunitTimeofflimits calls the POST /api/v2/workforcemanagement/managementunits/{managementUnitId}/timeofflimits endpoint. Creates a new time off limit object under management unit.
 * 
 * Only one limit object is allowed under management unit, so an attempt to create second object will fail. Deprecated: Use /api/v2/workforcemanagement/businessunits/{businessUnitId}/timeofflimits instead
 * @deprecated
 */
export declare function postWorkforcemanagementManagementunitTimeofflimits(
  client: GenesysPKCEClient,
  managementUnitId: string,
  body: CreateTimeOffLimitRequest,
  options?: postWorkforcemanagementManagementunitTimeofflimitsOptions
): Promise<TimeOffLimit>;

/** Options for {@link postWorkforcemanagementManagementunitTimeofflimitsValuesQuery}. */
export interface postWorkforcemanagementManagementunitTimeofflimitsValuesQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementManagementunitTimeofflimitsValuesQuery calls the POST /api/v2/workforcemanagement/managementunits/{managementUnitId}/timeofflimits/values/query endpoint. Retrieves time off limit related values based on a given set of filters. Deprecated: Use /api/v2/workforcemanagement/businessunits/{businessUnitId}/timeofflimits/{timeOffLimitId}/values/query instead
 * @deprecated
 */
export declare function postWorkforcemanagementManagementunitTimeofflimitsValuesQuery(
  client: GenesysPKCEClient,
  managementUnitId: string,
  body: QueryTimeOffLimitValuesRequest,
  options?: postWorkforcemanagementManagementunitTimeofflimitsValuesQueryOptions
): Promise<QueryTimeOffLimitValuesResponse>;

/** Options for {@link postWorkforcemanagementManagementunitTimeoffplans}. */
export interface postWorkforcemanagementManagementunitTimeoffplansOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementManagementunitTimeoffplans calls the POST /api/v2/workforcemanagement/managementunits/{managementUnitId}/timeoffplans endpoint. Creates a new time off plan. Deprecated: Use /api/v2/workforcemanagement/businessunits/{businessUnitId}/timeoffplans instead
 * @deprecated
 */
export declare function postWorkforcemanagementManagementunitTimeoffplans(
  client: GenesysPKCEClient,
  managementUnitId: string,
  body: CreateTimeOffPlanRequest,
  options?: postWorkforcemanagementManagementunitTimeoffplansOptions
): Promise<TimeOffPlan>;

/** Options for {@link postWorkforcemanagementManagementunitTimeoffrequests}. */
export interface postWorkforcemanagementManagementunitTimeoffrequestsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementManagementunitTimeoffrequests calls the POST /api/v2/workforcemanagement/managementunits/{managementUnitId}/timeoffrequests endpoint. Create a new time off request
 */
export declare function postWorkforcemanagementManagementunitTimeoffrequests(
  client: GenesysPKCEClient,
  managementUnitId: string,
  body: CreateAdminTimeOffRequest,
  options?: postWorkforcemanagementManagementunitTimeoffrequestsOptions
): Promise<TimeOffRequestList>;

/** Options for {@link postWorkforcemanagementManagementunitTimeoffrequestsEvaluateJobs}. */
export interface postWorkforcemanagementManagementunitTimeoffrequestsEvaluateJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementManagementunitTimeoffrequestsEvaluateJobs calls the POST /api/v2/workforcemanagement/managementunits/{managementUnitId}/timeoffrequests/evaluate/jobs endpoint. Evaluate a list of time-off requests for auto-approval
 */
export declare function postWorkforcemanagementManagementunitTimeoffrequestsEvaluateJobs(
  client: GenesysPKCEClient,
  managementUnitId: string,
  body: EvaluateTimeOffRequest,
  options?: postWorkforcemanagementManagementunitTimeoffrequestsEvaluateJobsOptions
): Promise<EvaluateTimeOffJobResponse>;

/** Options for {@link postWorkforcemanagementManagementunitTimeoffrequestsIntegrationstatusQuery}. */
export interface postWorkforcemanagementManagementunitTimeoffrequestsIntegrationstatusQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementManagementunitTimeoffrequestsIntegrationstatusQuery calls the POST /api/v2/workforcemanagement/managementunits/{managementUnitId}/timeoffrequests/integrationstatus/query endpoint. Retrieves integration statuses for a list of time off requests
 */
export declare function postWorkforcemanagementManagementunitTimeoffrequestsIntegrationstatusQuery(
  client: GenesysPKCEClient,
  managementUnitId: string,
  body: QueryTimeOffIntegrationStatusRequest,
  options?: postWorkforcemanagementManagementunitTimeoffrequestsIntegrationstatusQueryOptions
): Promise<UserTimeOffIntegrationStatusResponseListing>;

/** Options for {@link postWorkforcemanagementManagementunitTimeoffrequestsQuery}. */
export interface postWorkforcemanagementManagementunitTimeoffrequestsQueryOptions {
  /**
   * Force the result of this operation to be sent via download service. For testing/app development purposes
   */
  forceDownloadService?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementManagementunitTimeoffrequestsQuery calls the POST /api/v2/workforcemanagement/managementunits/{managementUnitId}/timeoffrequests/query endpoint. Fetches time off requests matching the conditions specified in the request body
 * 
 * Request body requires one of the following: statuses == [Pending] or date range to be specified and less than or equal to 33 days. All other fields are filters
 */
export declare function postWorkforcemanagementManagementunitTimeoffrequestsQuery(
  client: GenesysPKCEClient,
  managementUnitId: string,
  body: TimeOffRequestQueryBody,
  options?: postWorkforcemanagementManagementunitTimeoffrequestsQueryOptions
): Promise<TimeOffRequestListing>;

/** Options for {@link postWorkforcemanagementManagementunitTimeoffrequestsWaitlistpositionsQuery}. */
export interface postWorkforcemanagementManagementunitTimeoffrequestsWaitlistpositionsQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementManagementunitTimeoffrequestsWaitlistpositionsQuery calls the POST /api/v2/workforcemanagement/managementunits/{managementUnitId}/timeoffrequests/waitlistpositions/query endpoint. Retrieves daily waitlist position for a list of time off requests
 */
export declare function postWorkforcemanagementManagementunitTimeoffrequestsWaitlistpositionsQuery(
  client: GenesysPKCEClient,
  managementUnitId: string,
  body: QueryWaitlistPositionsRequest,
  options?: postWorkforcemanagementManagementunitTimeoffrequestsWaitlistpositionsQueryOptions
): Promise<WaitlistPositionListing>;

/** Options for {@link postWorkforcemanagementManagementunitUserTimeoffbalanceJobs}. */
export interface postWorkforcemanagementManagementunitUserTimeoffbalanceJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementManagementunitUserTimeoffbalanceJobs calls the POST /api/v2/workforcemanagement/managementunits/{managementUnitId}/users/{userId}/timeoffbalance/jobs endpoint. Query time off balances for a given user for specified activity code and dates
 */
export declare function postWorkforcemanagementManagementunitUserTimeoffbalanceJobs(
  client: GenesysPKCEClient,
  managementUnitId: string,
  userId: string,
  body: TimeOffBalanceRequest,
  options?: postWorkforcemanagementManagementunitUserTimeoffbalanceJobsOptions
): Promise<TimeOffBalancesResponse>;

/** Options for {@link postWorkforcemanagementManagementunitUserTimeoffrequestTimeoffbalanceJobs}. */
export interface postWorkforcemanagementManagementunitUserTimeoffrequestTimeoffbalanceJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementManagementunitUserTimeoffrequestTimeoffbalanceJobs calls the POST /api/v2/workforcemanagement/managementunits/{managementUnitId}/users/{userId}/timeoffrequests/{timeOffRequestId}/timeoffbalance/jobs endpoint. Query time off balances for dates spanned by a given time off request
 */
export declare function postWorkforcemanagementManagementunitUserTimeoffrequestTimeoffbalanceJobs(
  client: GenesysPKCEClient,
  managementUnitId: string,
  userId: string,
  timeOffRequestId: string,
  options?: postWorkforcemanagementManagementunitUserTimeoffrequestTimeoffbalanceJobsOptions
): Promise<TimeOffBalancesResponse>;

/** Options for {@link postWorkforcemanagementManagementunitUserTimeoffrequestsEstimate}. */
export interface postWorkforcemanagementManagementunitUserTimeoffrequestsEstimateOptions {
  /**
   * Limit response to the specified field
   * Allowed values: overrideDateType
   */
  includeOnly?: "overrideDateType";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementManagementunitUserTimeoffrequestsEstimate calls the POST /api/v2/workforcemanagement/managementunits/{managementUnitId}/users/{userId}/timeoffrequests/estimate endpoint. Estimates available time off for an agent
 */
export declare function postWorkforcemanagementManagementunitUserTimeoffrequestsEstimate(
  client: GenesysPKCEClient,
  managementUnitId: string,
  userId: string,
  body: EstimateAvailableTimeOffRequest,
  options?: postWorkforcemanagementManagementunitUserTimeoffrequestsEstimateOptions
): Promise<EstimateAvailableTimeOffResponse>;

/** Options for {@link postWorkforcemanagementManagementunitWeekShifttradeMatch}. */
export interface postWorkforcemanagementManagementunitWeekShifttradeMatchOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementManagementunitWeekShifttradeMatch calls the POST /api/v2/workforcemanagement/managementunits/{managementUnitId}/weeks/{weekDateId}/shifttrades/{tradeId}/match endpoint. Matches a shift trade. This route can only be called by the receiving agent
 * 
 * Deprecated. Use new route instead (/shifttrading/trades/{tradeId}/match/jobs)
 * @deprecated
 */
export declare function postWorkforcemanagementManagementunitWeekShifttradeMatch(
  client: GenesysPKCEClient,
  managementUnitId: string,
  weekDateId: string,
  tradeId: string,
  body: MatchShiftTradeRequest,
  options?: postWorkforcemanagementManagementunitWeekShifttradeMatchOptions
): Promise<MatchShiftTradeResponse>;

/** Options for {@link postWorkforcemanagementManagementunitWeekShifttrades}. */
export interface postWorkforcemanagementManagementunitWeekShifttradesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementManagementunitWeekShifttrades calls the POST /api/v2/workforcemanagement/managementunits/{managementUnitId}/weeks/{weekDateId}/shifttrades endpoint. Adds a shift trade
 * 
 * Deprecated. Use new route instead (/shifttrading/trades/jobs)
 * @deprecated
 */
export declare function postWorkforcemanagementManagementunitWeekShifttrades(
  client: GenesysPKCEClient,
  managementUnitId: string,
  weekDateId: string,
  body: AddShiftTradeRequest,
  options?: postWorkforcemanagementManagementunitWeekShifttradesOptions
): Promise<ShiftTradeResponse>;

/** Options for {@link postWorkforcemanagementManagementunitWeekShifttradesSearch}. */
export interface postWorkforcemanagementManagementunitWeekShifttradesSearchOptions {
  /**
   * Force the result of this operation to be sent via download service. For testing/app development purposes
   */
  forceDownloadService?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementManagementunitWeekShifttradesSearch calls the POST /api/v2/workforcemanagement/managementunits/{managementUnitId}/weeks/{weekDateId}/shifttrades/search endpoint. Searches for potential shift trade matches for the current agent
 * 
 * Deprecated. Use new route instead (/businessunits/{businessUnitId}/shifttrading/unmatched/search/jobs)
 * @deprecated
 */
export declare function postWorkforcemanagementManagementunitWeekShifttradesSearch(
  client: GenesysPKCEClient,
  managementUnitId: string,
  weekDateId: string,
  body: SearchShiftTradesRequest,
  options?: postWorkforcemanagementManagementunitWeekShifttradesSearchOptions
): Promise<SearchShiftTradesResponse>;

/** Options for {@link postWorkforcemanagementManagementunitWeekShifttradesStateBulk}. */
export interface postWorkforcemanagementManagementunitWeekShifttradesStateBulkOptions {
  /**
   * Force the result of this operation to be sent asynchronously via notification.  For testing/app development purposes
   */
  forceAsync?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementManagementunitWeekShifttradesStateBulk calls the POST /api/v2/workforcemanagement/managementunits/{managementUnitId}/weeks/{weekDateId}/shifttrades/state/bulk endpoint. Updates the state of a batch of shift trades
 * 
 * Admin functionality is not supported with "mine". Deprecated. Use new route instead (/businessunits/{buId}/shifttrading/trades/state/bulk/jobs)
 * @deprecated
 */
export declare function postWorkforcemanagementManagementunitWeekShifttradesStateBulk(
  client: GenesysPKCEClient,
  managementUnitId: string,
  weekDateId: string,
  body: BulkShiftTradeStateUpdateRequest,
  options?: postWorkforcemanagementManagementunitWeekShifttradesStateBulkOptions
): Promise<BulkUpdateShiftTradeStateResponse>;

/** Options for {@link postWorkforcemanagementManagementunitWorkplanCopy}. */
export interface postWorkforcemanagementManagementunitWorkplanCopyOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementManagementunitWorkplanCopy calls the POST /api/v2/workforcemanagement/managementunits/{managementUnitId}/workplans/{workPlanId}/copy endpoint. Create a copy of work plan
 */
export declare function postWorkforcemanagementManagementunitWorkplanCopy(
  client: GenesysPKCEClient,
  managementUnitId: string,
  workPlanId: string,
  body: CopyWorkPlan,
  options?: postWorkforcemanagementManagementunitWorkplanCopyOptions
): Promise<WorkPlan>;

/** Options for {@link postWorkforcemanagementManagementunitWorkplanValidate}. */
export interface postWorkforcemanagementManagementunitWorkplanValidateOptions {
  /**
   * Allowed values: messages
   */
  expand?: ("messages")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementManagementunitWorkplanValidate calls the POST /api/v2/workforcemanagement/managementunits/{managementUnitId}/workplans/{workPlanId}/validate endpoint. Validate Work Plan
 */
export declare function postWorkforcemanagementManagementunitWorkplanValidate(
  client: GenesysPKCEClient,
  managementUnitId: string,
  workPlanId: string,
  body: WorkPlanValidationRequest,
  options?: postWorkforcemanagementManagementunitWorkplanValidateOptions
): Promise<ValidateWorkPlanResponse>;

/** Options for {@link postWorkforcemanagementManagementunitWorkplanrotationCopy}. */
export interface postWorkforcemanagementManagementunitWorkplanrotationCopyOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementManagementunitWorkplanrotationCopy calls the POST /api/v2/workforcemanagement/managementunits/{managementUnitId}/workplanrotations/{workPlanRotationId}/copy endpoint. Create a copy of work plan rotation
 */
export declare function postWorkforcemanagementManagementunitWorkplanrotationCopy(
  client: GenesysPKCEClient,
  managementUnitId: string,
  workPlanRotationId: string,
  body: CopyWorkPlanRotationRequest,
  options?: postWorkforcemanagementManagementunitWorkplanrotationCopyOptions
): Promise<WorkPlanRotationResponse>;

/** Options for {@link postWorkforcemanagementManagementunitWorkplanrotations}. */
export interface postWorkforcemanagementManagementunitWorkplanrotationsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementManagementunitWorkplanrotations calls the POST /api/v2/workforcemanagement/managementunits/{managementUnitId}/workplanrotations endpoint. Create a new work plan rotation
 */
export declare function postWorkforcemanagementManagementunitWorkplanrotations(
  client: GenesysPKCEClient,
  managementUnitId: string,
  body: AddWorkPlanRotationRequest,
  options?: postWorkforcemanagementManagementunitWorkplanrotationsOptions
): Promise<WorkPlanRotationResponse>;

/** Options for {@link postWorkforcemanagementManagementunitWorkplans}. */
export interface postWorkforcemanagementManagementunitWorkplansOptions {
  /**
   * Allows to create work plan even if the validation result is invalid
   * Allowed values: Ignore
   */
  validationMode?: "Ignore";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementManagementunitWorkplans calls the POST /api/v2/workforcemanagement/managementunits/{managementUnitId}/workplans endpoint. Create a new work plan
 */
export declare function postWorkforcemanagementManagementunitWorkplans(
  client: GenesysPKCEClient,
  managementUnitId: string,
  body: CreateWorkPlan,
  options?: postWorkforcemanagementManagementunitWorkplansOptions
): Promise<WorkPlan>;

/** Options for {@link postWorkforcemanagementManagementunits}. */
export interface postWorkforcemanagementManagementunitsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementManagementunits calls the POST /api/v2/workforcemanagement/managementunits endpoint. Add a management unit
 * 
 * It may take a minute or two for a new management unit to be available for api operations
 */
export declare function postWorkforcemanagementManagementunits(
  client: GenesysPKCEClient,
  body: CreateManagementUnitApiRequest,
  options?: postWorkforcemanagementManagementunitsOptions
): Promise<ManagementUnit>;

/** Options for {@link postWorkforcemanagementNotificationsUpdate}. */
export interface postWorkforcemanagementNotificationsUpdateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementNotificationsUpdate calls the POST /api/v2/workforcemanagement/notifications/update endpoint. Mark a list of notifications as read or unread
 */
export declare function postWorkforcemanagementNotificationsUpdate(
  client: GenesysPKCEClient,
  body: UpdateNotificationsRequest,
  options?: postWorkforcemanagementNotificationsUpdateOptions
): Promise<UpdateNotificationsResponse>;

/** Options for {@link postWorkforcemanagementSchedules}. */
export interface postWorkforcemanagementSchedulesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementSchedules calls the POST /api/v2/workforcemanagement/schedules endpoint. Get published schedule for the current user
 * @deprecated
 */
export declare function postWorkforcemanagementSchedules(
  client: GenesysPKCEClient,
  body: CurrentUserScheduleRequestBody,
  options?: postWorkforcemanagementSchedulesOptions
): Promise<UserScheduleContainer>;

/** Options for {@link postWorkforcemanagementSelfscheduleJobs}. */
export interface postWorkforcemanagementSelfscheduleJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementSelfscheduleJobs calls the POST /api/v2/workforcemanagement/selfschedule/jobs endpoint. Agent starts an async job to edit a shift request by updating the start time of one or more activities.
 */
export declare function postWorkforcemanagementSelfscheduleJobs(
  client: GenesysPKCEClient,
  body: SelfScheduleJobRequest,
  options?: postWorkforcemanagementSelfscheduleJobsOptions
): Promise<SelfScheduleJob>;

/** Options for {@link postWorkforcemanagementSelfscheduleOffersJobs}. */
export interface postWorkforcemanagementSelfscheduleOffersJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementSelfscheduleOffersJobs calls the POST /api/v2/workforcemanagement/selfschedule/offers/jobs endpoint. Agent starts async job to search for best time for offers
 */
export declare function postWorkforcemanagementSelfscheduleOffersJobs(
  client: GenesysPKCEClient,
  body: SelfScheduleOffersJobRequest,
  options?: postWorkforcemanagementSelfscheduleOffersJobsOptions
): Promise<SelfScheduleOffersJob>;

/** Options for {@link postWorkforcemanagementShifttradingTradeJobs}. */
export interface postWorkforcemanagementShifttradingTradeJobsOptions {
  /**
   * Force the result of this operation to be sent asynchronously via notification. For testing/app development purposes
   */
  forceAsync?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementShifttradingTradeJobs calls the POST /api/v2/workforcemanagement/shifttrading/trades/{tradeId}/jobs endpoint. Updates a shift trade. This route can only be called by the initiating user
 */
export declare function postWorkforcemanagementShifttradingTradeJobs(
  client: GenesysPKCEClient,
  tradeId: string,
  body: UpdateShiftTradeJobRequest,
  options?: postWorkforcemanagementShifttradingTradeJobsOptions
): Promise<ShiftTradeUpdateTradeJobResponse>;

/** Options for {@link postWorkforcemanagementShifttradingTradeMatchJobs}. */
export interface postWorkforcemanagementShifttradingTradeMatchJobsOptions {
  /**
   * Force the result of this operation to be sent asynchronously via notification. For testing/app development purposes
   */
  forceAsync?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementShifttradingTradeMatchJobs calls the POST /api/v2/workforcemanagement/shifttrading/trades/{tradeId}/match/jobs endpoint. Matches a shift trade. This route can only be called by the receiving user
 */
export declare function postWorkforcemanagementShifttradingTradeMatchJobs(
  client: GenesysPKCEClient,
  tradeId: string,
  body: MatchShiftTradeJobRequest,
  options?: postWorkforcemanagementShifttradingTradeMatchJobsOptions
): Promise<ShiftTradeMatchTradeJobResponse>;

/** Options for {@link postWorkforcemanagementShifttradingTradeStateJobs}. */
export interface postWorkforcemanagementShifttradingTradeStateJobsOptions {
  /**
   * Force the result of this operation to be sent asynchronously via notification. For testing/app development purposes
   */
  forceAsync?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementShifttradingTradeStateJobs calls the POST /api/v2/workforcemanagement/shifttrading/trades/{tradeId}/state/jobs endpoint. Update trade state by a user
 */
export declare function postWorkforcemanagementShifttradingTradeStateJobs(
  client: GenesysPKCEClient,
  tradeId: string,
  body: UpdateShiftTradeStateJobRequest,
  options?: postWorkforcemanagementShifttradingTradeStateJobsOptions
): Promise<ShiftTradeUpdateTradeStateJobResponse>;

/** Options for {@link postWorkforcemanagementShifttradingTradesJobs}. */
export interface postWorkforcemanagementShifttradingTradesJobsOptions {
  /**
   * Force the result of this operation to be sent asynchronously via notification. For testing/app development purposes
   */
  forceAsync?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementShifttradingTradesJobs calls the POST /api/v2/workforcemanagement/shifttrading/trades/jobs endpoint. Add a shift trade job
 */
export declare function postWorkforcemanagementShifttradingTradesJobs(
  client: GenesysPKCEClient,
  body: AddShiftTradeJobRequest,
  options?: postWorkforcemanagementShifttradingTradesJobsOptions
): Promise<ShiftTradeAddTradeJobResponse>;

/** Options for {@link postWorkforcemanagementShifttradingTradesMineQueryJobs}. */
export interface postWorkforcemanagementShifttradingTradesMineQueryJobsOptions {
  /**
   * Force the result of this operation to be sent asynchronously via notification. For testing/app development purposes
   */
  forceAsync?: boolean;
  /**
   * Force the result of this operation to be sent via download service. For testing/app development purposes
   */
  forceDownloadService?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementShifttradingTradesMineQueryJobs calls the POST /api/v2/workforcemanagement/shifttrading/trades/mine/query/jobs endpoint. Retrieve all my shift trades where I am either the initiating or receiving user
 */
export declare function postWorkforcemanagementShifttradingTradesMineQueryJobs(
  client: GenesysPKCEClient,
  body: QueryAgentShiftTradeListJobRequest,
  options?: postWorkforcemanagementShifttradingTradesMineQueryJobsOptions
): Promise<ShiftTradeQueryAgentTradesJobResponse>;

/** Options for {@link postWorkforcemanagementTeamAdherenceHistorical}. */
export interface postWorkforcemanagementTeamAdherenceHistoricalOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementTeamAdherenceHistorical calls the POST /api/v2/workforcemanagement/teams/{teamId}/adherence/historical endpoint. Request a teams historical adherence report
 * 
 * The maximum supported range for historical adherence queries is 31 days, or 7 days with includeExceptions = true
 */
export declare function postWorkforcemanagementTeamAdherenceHistorical(
  client: GenesysPKCEClient,
  teamId: string,
  body: WfmHistoricalAdherenceQueryForTeams,
  options?: postWorkforcemanagementTeamAdherenceHistoricalOptions
): Promise<WfmHistoricalAdherenceResponse>;

/** Options for {@link postWorkforcemanagementTeamShrinkageJobs}. */
export interface postWorkforcemanagementTeamShrinkageJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementTeamShrinkageJobs calls the POST /api/v2/workforcemanagement/teams/{teamId}/shrinkage/jobs endpoint. Request a historical shrinkage report
 * 
 * The maximum supported range for historical shrinkage queries is up to 32 days
 */
export declare function postWorkforcemanagementTeamShrinkageJobs(
  client: GenesysPKCEClient,
  teamId: string,
  body: WfmHistoricalShrinkageTeamsRequest,
  options?: postWorkforcemanagementTeamShrinkageJobsOptions
): Promise<WfmHistoricalShrinkageResponse>;

/** Options for {@link postWorkforcemanagementTimeoffbalanceJobs}. */
export interface postWorkforcemanagementTimeoffbalanceJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementTimeoffbalanceJobs calls the POST /api/v2/workforcemanagement/timeoffbalance/jobs endpoint. Query time off balances for the current user for specified activity code and dates
 */
export declare function postWorkforcemanagementTimeoffbalanceJobs(
  client: GenesysPKCEClient,
  body: TimeOffBalanceRequest,
  options?: postWorkforcemanagementTimeoffbalanceJobsOptions
): Promise<TimeOffBalancesResponse>;

/** Options for {@link postWorkforcemanagementTimeofflimitsAvailableQuery}. */
export interface postWorkforcemanagementTimeofflimitsAvailableQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementTimeofflimitsAvailableQuery calls the POST /api/v2/workforcemanagement/timeofflimits/available/query endpoint. Queries available time off for the current user
 */
export declare function postWorkforcemanagementTimeofflimitsAvailableQuery(
  client: GenesysPKCEClient,
  body: AvailableTimeOffRequest,
  options?: postWorkforcemanagementTimeofflimitsAvailableQueryOptions
): Promise<AvailableTimeOffResponse>;

/** Options for {@link postWorkforcemanagementTimeoffrequests}. */
export interface postWorkforcemanagementTimeoffrequestsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementTimeoffrequests calls the POST /api/v2/workforcemanagement/timeoffrequests endpoint. Create a time off request for the current user
 */
export declare function postWorkforcemanagementTimeoffrequests(
  client: GenesysPKCEClient,
  body: CreateAgentTimeOffRequest,
  options?: postWorkforcemanagementTimeoffrequestsOptions
): Promise<TimeOffRequestResponse>;

/** Options for {@link postWorkforcemanagementTimeoffrequestsEstimate}. */
export interface postWorkforcemanagementTimeoffrequestsEstimateOptions {
  /**
   * Limit response to the specified field
   * Allowed values: overrideDateType
   */
  includeOnly?: "overrideDateType";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementTimeoffrequestsEstimate calls the POST /api/v2/workforcemanagement/timeoffrequests/estimate endpoint. Estimates available time off for current user
 */
export declare function postWorkforcemanagementTimeoffrequestsEstimate(
  client: GenesysPKCEClient,
  body: EstimateAvailableTimeOffRequest,
  options?: postWorkforcemanagementTimeoffrequestsEstimateOptions
): Promise<EstimateAvailableTimeOffResponse>;

/** Options for {@link postWorkforcemanagementTimeoffrequestsIntegrationstatusQuery}. */
export interface postWorkforcemanagementTimeoffrequestsIntegrationstatusQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementTimeoffrequestsIntegrationstatusQuery calls the POST /api/v2/workforcemanagement/timeoffrequests/integrationstatus/query endpoint. Retrieves integration statuses for a list of current user time off requests
 */
export declare function postWorkforcemanagementTimeoffrequestsIntegrationstatusQuery(
  client: GenesysPKCEClient,
  body: CurrentUserTimeOffIntegrationStatusRequest,
  options?: postWorkforcemanagementTimeoffrequestsIntegrationstatusQueryOptions
): Promise<TimeOffIntegrationStatusResponseListing>;

/** Options for {@link postWorkforcemanagementUnavailabletimesQuery}. */
export interface postWorkforcemanagementUnavailabletimesQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementUnavailabletimesQuery calls the POST /api/v2/workforcemanagement/unavailabletimes/query endpoint. Get agent unavailable times
 */
export declare function postWorkforcemanagementUnavailabletimesQuery(
  client: GenesysPKCEClient,
  body: QueryAgentUnavailableTimesRequest,
  options?: postWorkforcemanagementUnavailabletimesQueryOptions
): Promise<UnavailableTimeListing>;

/** Options for {@link postWorkforcemanagementUnavailabletimesValidationJobs}. */
export interface postWorkforcemanagementUnavailabletimesValidationJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementUnavailabletimesValidationJobs calls the POST /api/v2/workforcemanagement/unavailabletimes/validation/jobs endpoint. Validates proposed changes to an agent's unavailable time spans against scheduling rules and constraints for a specific week
 */
export declare function postWorkforcemanagementUnavailabletimesValidationJobs(
  client: GenesysPKCEClient,
  body: ValidateAgentUnavailableTimesRequest,
  options?: postWorkforcemanagementUnavailabletimesValidationJobsOptions
): Promise<ValidateAgentUnavailableTimesResponse>;

/** Options for {@link postWorkforcemanagementUsersActivity}. */
export interface postWorkforcemanagementUsersActivityOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWorkforcemanagementUsersActivity calls the POST /api/v2/workforcemanagement/users/activity endpoint. Get a list of UserScheduleAdherence records for the requested users
 */
export declare function postWorkforcemanagementUsersActivity(
  client: GenesysPKCEClient,
  body: UsersActivityRequest,
  options?: postWorkforcemanagementUsersActivityOptions
): Promise<UserActivityListing>;

/** Options for {@link putWorkforcemanagementAgentIntegrationsHris}. */
export interface putWorkforcemanagementAgentIntegrationsHrisOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putWorkforcemanagementAgentIntegrationsHris calls the PUT /api/v2/workforcemanagement/agents/{agentId}/integrations/hris endpoint. Update integrations for agent
 */
export declare function putWorkforcemanagementAgentIntegrationsHris(
  client: GenesysPKCEClient,
  agentId: string,
  body: AgentIntegrationsRequest,
  options?: putWorkforcemanagementAgentIntegrationsHrisOptions
): Promise<AgentIntegrationsResponse>;

/** Options for {@link putWorkforcemanagementBusinessunitTimeofflimitValues}. */
export interface putWorkforcemanagementBusinessunitTimeofflimitValuesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putWorkforcemanagementBusinessunitTimeofflimitValues calls the PUT /api/v2/workforcemanagement/businessunits/{businessUnitId}/timeofflimits/{timeOffLimitId}/values endpoint. Sets daily values for a date range of time-off limit object
 * 
 * Note that only limit daily values can be set through API, allocated and waitlisted values are read-only for time-off limit API
 */
export declare function putWorkforcemanagementBusinessunitTimeofflimitValues(
  client: GenesysPKCEClient,
  businessUnitId: string,
  timeOffLimitId: string,
  body: BuSetTimeOffLimitValuesRequest,
  options?: putWorkforcemanagementBusinessunitTimeofflimitValuesOptions
): Promise<BuTimeOffLimitResponse>;

/** Options for {@link putWorkforcemanagementManagementunitTimeofflimitValues}. */
export interface putWorkforcemanagementManagementunitTimeofflimitValuesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putWorkforcemanagementManagementunitTimeofflimitValues calls the PUT /api/v2/workforcemanagement/managementunits/{managementUnitId}/timeofflimits/{timeOffLimitId}/values endpoint. Sets daily values for a date range of time off limit object
 * 
 * Note that only limit daily values can be set through API, allocated and waitlisted values are read-only for time off limit API. Deprecated: Use /api/v2/workforcemanagement/businessunits/{businessUnitId}/timeofflimits/{timeOffLimitId}/values instead
 * @deprecated
 */
export declare function putWorkforcemanagementManagementunitTimeofflimitValues(
  client: GenesysPKCEClient,
  managementUnitId: string,
  timeOffLimitId: string,
  body: SetTimeOffLimitValuesRequest,
  options?: putWorkforcemanagementManagementunitTimeofflimitValuesOptions
): Promise<TimeOffLimit>;

/** Options for {@link putWorkforcemanagementSchedulebidPreference}. */
export interface putWorkforcemanagementSchedulebidPreferenceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putWorkforcemanagementSchedulebidPreference calls the PUT /api/v2/workforcemanagement/schedulebids/{bidId}/preference endpoint. Update an agent's schedule set preference
 */
export declare function putWorkforcemanagementSchedulebidPreference(
  client: GenesysPKCEClient,
  bidId: string,
  body: UpdateAgentScheduleBiddingPreference,
  options?: putWorkforcemanagementSchedulebidPreferenceOptions
): Promise<AgentScheduleBiddingPreferenceResponse>;

