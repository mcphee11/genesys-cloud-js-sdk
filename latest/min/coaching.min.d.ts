import type { GenesysPKCEClient } from './client.min.js';

/**
 * Update coaching appointment request
 */
export interface AddConversationRequest {
  /**
   * The id of the conversation to add
   */
  conversationId: string;
}

export interface AddConversationResponse {
  /**
   * The appointment reference
   * @readonly
   */
  appointment?: CoachingAppointmentReference;
  /**
   * The conversation reference
   * @readonly
   */
  conversation?: ConversationReference;
}

export interface AvailableTime {
  /**
   * Workforce Management activity category for this availability period
   * Allowed values: OnQueueWork, Break, Meal, Meeting, OffQueueWork, TimeOff, Training, Unavailable
   * @readonly
   */
  activityCategory?: "OnQueueWork" | "Break" | "Meal" | "Meeting" | "OffQueueWork" | "TimeOff" | "Training" | "Unavailable";
  /**
   * Start of the availability period. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateStart?: string;
  /**
   * Indicates if this availability period is paid in Workforce Management schedule
   * @readonly
   */
  isPaid?: boolean;
  /**
   * Length of availability period in minutes
   * @readonly
   */
  lengthInMinutes?: number;
  /**
   * Workforce Management schedule information associated with the available time
   * @readonly
   */
  wfmSchedule?: WfmScheduleReference;
}

export interface CoachingAnnotation {
  /**
   * Determines the permissions required to view this item.
   * Allowed values: Public, Private
   * @readonly
   */
  accessType?: "Public" | "Private";
  /**
   * The user who created the annotation.
   * @readonly
   */
  createdBy?: UserReference;
  /**
   * The date/time the annotation was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The date/time the annotation was last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Flag indicating whether the annotation is deleted.
   * @readonly
   */
  isDeleted?: boolean;
  /**
   * The last user to modify the annotation.
   * @readonly
   */
  modifiedBy?: UserReference;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The text of the annotation.
   */
  text: string;
}

export interface CoachingAnnotationCreateRequest {
  /**
   * Determines the permissions required to view this item.
   * Allowed values: Public, Private
   */
  accessType: "Public" | "Private";
  /**
   * The text of the annotation.
   */
  text: string;
}

export interface CoachingAnnotationList {
  entities?: CoachingAnnotation[];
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

export interface CoachingAppointmentAggregateRequest {
  /**
   * The filter applied to the data
   */
  filter: QueryRequestFilter;
  /**
   * An optional list of items by which to group the result data.
   */
  groupBy?: string[];
  /**
   * Interval to aggregate across. End date is not inclusive. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * A list of metrics to aggregate.  If omitted, all metrics are returned.
   */
  metrics?: string[];
}

export interface CoachingAppointmentAggregateResponse {
  /**
   * The results of the query
   */
  results?: QueryResponseGroupedData[];
}

export interface CoachingAppointmentReference {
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

/**
 * Coaching appointment response
 */
export interface CoachingAppointmentResponse {
  /**
   * The list of attendees attending the coaching
   * @readonly
   */
  attendees?: UserReference[];
  /**
   * The list of conversations associated with coaching appointment.
   * @readonly
   */
  conversations?: ConversationReference[];
  /**
   * The user who created the coaching appointment
   * @readonly
   */
  createdBy?: UserReference;
  /**
   * The date/time the coaching appointment was set to completed status. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCompleted?: string;
  /**
   * The date/time the coaching appointment was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The date/time the coaching appointment was last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The date/time the coaching appointment starts. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateStart?: string;
  /**
   * The description of coaching appointment
   * @readonly
   */
  description?: string;
  /**
   * The list of documents associated with coaching appointment.
   * @readonly
   */
  documents?: DocumentReference[];
  /**
   * The list of external links related to the appointment
   * @readonly
   */
  externalLinks?: string[];
  /**
   * The facilitator of coaching appointment
   * @readonly
   */
  facilitator?: UserReference;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Whether the appointment is overdue.
   * @readonly
   */
  isOverdue?: boolean;
  /**
   * The duration of coaching appointment in minutes
   * @readonly
   */
  lengthInMinutes?: number;
  /**
   * The location of the appointment
   * @readonly
   */
  location?: string;
  /**
   * The last user to modify the coaching appointment
   * @readonly
   */
  modifiedBy?: UserReference;
  /**
   * The name of coaching appointment
   * @readonly
   */
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Whether to share the insight data
   * @readonly
   */
  shareInsightsData?: boolean;
  /**
   * The status of coaching appointment
   * Allowed values: Scheduled, InProgress, Completed, InvalidSchedule
   * @readonly
   */
  status?: "Scheduled" | "InProgress" | "Completed" | "InvalidSchedule";
  /**
   * The Workforce Management schedule the appointment is associated with.
   * @readonly
   */
  wfmSchedule?: WfmScheduleReference;
}

export interface CoachingAppointmentResponseList {
  entities?: CoachingAppointmentResponse[];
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

export interface CoachingAppointmentStatusRequest {
  /**
   * The status of the coaching appointment
   * Allowed values: Scheduled, InProgress, Completed
   */
  status: "Scheduled" | "InProgress" | "Completed";
}

export interface CoachingAppointmentStatusResponse {
  /**
   * The coaching appointment this status belongs to
   * @readonly
   */
  appointment?: CoachingAppointmentReference;
  /**
   * User who updated the status
   * @readonly
   */
  createdBy?: UserReference;
  /**
   * Creation time of the status. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The status of the coaching appointment
   * Allowed values: Scheduled, InProgress, Completed, InvalidSchedule
   * @readonly
   */
  status?: "Scheduled" | "InProgress" | "Completed" | "InvalidSchedule";
}

export interface CoachingAppointmentStatusResponseList {
  entities?: CoachingAppointmentStatusResponse[];
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  total?: number;
}

export interface CoachingNotification {
  /**
   * Action causing the notification.
   * Allowed values: Create, Update, Delete, StatusChange, AnnotationAdded, AnnotationEdited, AnnotationDeleted
   * @readonly
   */
  actionType?: "Create" | "Update" | "Delete" | "StatusChange" | "AnnotationAdded" | "AnnotationEdited" | "AnnotationDeleted";
  /**
   * The appointment
   * @readonly
   */
  appointment?: CoachingAppointmentResponse;
  /**
   * The start time of the appointment relating to this notification. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateStart?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The duration of the appointment on this notification
   * @readonly
   */
  lengthInMinutes?: number;
  /**
   * Indicates if notification is read or unread
   */
  markedAsRead?: boolean;
  /**
   * The name of the appointment for this notification.
   * @readonly
   */
  name?: string;
  /**
   * The relationship of this user to this notification's appointment
   * Allowed values: Attendee, Creator, Facilitator
   * @readonly
   */
  relationship?: "Attendee" | "Creator" | "Facilitator";
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the appointment for this notification
   * Allowed values: Scheduled, InProgress, Completed, InvalidSchedule
   * @readonly
   */
  status?: "Scheduled" | "InProgress" | "Completed" | "InvalidSchedule";
  /**
   * The user of this notification
   * @readonly
   */
  user?: UserReference;
}

export interface CoachingNotificationList {
  entities?: CoachingNotification[];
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

export interface CoachingScheduleSlotsJobRequest {
  /**
   * The Activity Code Id of the slots.
   */
  activityCodeId: string;
  /**
   * The attendee IDs to fetch the slots for.
   */
  attendeeIds: string[];
  /**
   * The facilitator IDs to fetch the slots for.
   */
  facilitatorIds?: string[];
  /**
   * The intervals to fetch the slots for. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  intervals: string[];
  /**
   * The length in minutes of the slots, in 15 minutes granularity.
   */
  lengthInMinutes: number;
  /**
   * The type of slots to fetch in the job.
   * Allowed values: BestTime
   */
  slotsType: "BestTime";
}

export interface CoachingScheduleSlotsJobResponse {
  /**
   * The Activity Code Id of the slots.
   */
  activityCodeId?: string;
  /**
   * The attendee IDs to fetch the slots for.
   */
  attendeeIds?: string[];
  /**
   * The Business Unit Id of the users.
   */
  businessUnitId?: string;
  /**
   * The facilitator IDs to fetch the slots for.
   */
  facilitatorIds?: string[];
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The length in minutes of the slots.
   */
  lengthInMinutes?: number;
  /**
   * The results of the job.
   */
  results?: CoachingScheduleSlotsJobResult[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The type of slots fetched in the job.
   * Allowed values: BestTime
   */
  slotsType?: "BestTime";
}

export interface CoachingScheduleSlotsJobResult {
  /**
   * True if the slot conflicts with a Coaching Appointment
   */
  hasConflict?: boolean;
  /**
   * The interval of the job. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval?: string;
  /**
   * The slot found from the job
   */
  slot?: CoachingScheduleSlotsJobSlot;
  /**
   * The status of the job
   * Allowed values: InProgress, Complete, Error
   */
  status?: "InProgress" | "Complete" | "Error";
}

export interface CoachingScheduleSlotsJobSchedule {
  id?: string;
  selfUri?: string;
  /**
   * The number of weeks in this schedule
   */
  weekCount?: number;
  /**
   * The start week date for this schedule. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  weekDate?: string;
}

export interface CoachingScheduleSlotsJobSlot {
  /**
   * Start date and time of the slot. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateStart?: string;
  /**
   * The schedule information of the slot
   */
  schedule?: CoachingScheduleSlotsJobSchedule;
}

export interface CoachingSlot {
  /**
   * Start date and time of scheduled coaching appointment slot. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateStart?: string;
  /**
   * Rating based on the staffing difference for scheduled slot
   * Allowed values: Poor, Neutral, Good
   * @readonly
   */
  differenceRating?: "Poor" | "Neutral" | "Good";
  /**
   * Length of coaching appointment slot in minutes
   * @readonly
   */
  lengthInMinutes?: number;
  /**
   * Difference between scheduled and forecast headcount for this slot after scheduling the coaching appointment
   * @readonly
   */
  staffingDifference?: number;
  /**
   * Workforce Management schedule information associated with the slot
   * @readonly
   */
  wfmSchedule?: WfmScheduleReference;
}

export interface CoachingSlotsRequest {
  /**
   * List of attendees to determine coaching appointment slots
   */
  attendeeIds: string[];
  /**
   * List of facilitators to determine coaching appointment slots
   */
  facilitatorIds?: string[];
  /**
   * List of appointment ids to exclude from consideration when determining blocked slots
   */
  interruptibleAppointmentIds?: string[];
  /**
   * Range of time to get slots for scheduling coaching appointments. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * The duration of coaching appointment to schedule in 15 minutes granularity up to maximum of 60 minutes
   */
  lengthInMinutes: number;
}

export interface CoachingSlotsResponse {
  /**
   * Periods of availability for attendees to schedule coaching appointment
   * @readonly
   */
  attendeeSchedules?: UserAvailableTimes[];
  /**
   * Periods of availability for facilitators to schedule coaching appointment
   * @readonly
   */
  facilitatorSchedules?: UserAvailableTimes[];
  /**
   * List of slots where coaching appointment can be scheduled
   * @readonly
   */
  suggestedSlots?: CoachingSlot[];
  /**
   * Detailed data for WFM scheduled activities
   * @readonly
   */
  wfmScheduleActivities?: WfmScheduleActivity[];
}

export interface ConversationReference {
  id?: string;
  selfUri?: string;
}

/**
 * Create coaching appointment request
 */
export interface CreateCoachingAppointmentRequest {
  /**
   * If True, adds the appointment to their schedule
   */
  addToSchedule?: boolean;
  /**
   * IDs of attendees in the coaching appointment.
   */
  attendeeIds: string[];
  /**
   * IDs of conversations associated with this coaching appointment.
   */
  conversationIds?: string[];
  /**
   * The date/time the coaching appointment starts. Times will be rounded down to the minute. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateStart: string;
  /**
   * The description of coaching appointment.
   */
  description: string;
  /**
   * IDs of documents associated with this coaching appointment.
   */
  documentIds?: string[];
  /**
   * The list of external links related to the appointment
   */
  externalLinks?: string[];
  /**
   * The facilitator ID of coaching appointment.
   */
  facilitatorId?: string;
  /**
   * The duration of coaching appointment in minutes.
   */
  lengthInMinutes: number;
  /**
   * The location of the appointment
   */
  location?: string;
  /**
   * The name of coaching appointment.
   */
  name: string;
  /**
   * Whether to share the insight data
   */
  shareInsightsData?: boolean;
  /**
   * The Workforce Management schedule the appointment is associated with.
   */
  wfmSchedule?: WfmScheduleReference;
}

export interface DocumentReference {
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

export interface FullDayTimeOffMarker {
  /**
   * The ID of the activity code associated with the time off marker
   */
  activityCodeId?: string;
  /**
   * The date of the time off marker, interpreted in the business unit's time zone. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  businessUnitDate?: string;
  /**
   * The description of the time off marker
   */
  description?: string;
  /**
   * The length of the time off marker in minutes
   */
  lengthMinutes?: number;
  /**
   * Whether the time off marker is paid
   */
  paid?: boolean;
  /**
   * The ID of the time off request
   */
  timeOffRequestId?: string;
}

export interface QueryRequestClause {
  /**
   * The list of predicates used to filter the data
   */
  predicates: QueryRequestPredicate[];
  /**
   * The logic used to combine the predicates
   * Allowed values: And, Or
   */
  type: "And" | "Or";
}

export interface QueryRequestFilter {
  /**
   * The list of clauses used to filter the data
   */
  clauses: QueryRequestClause[];
  /**
   * The logic used to combine the clauses
   * Allowed values: And, Or
   */
  type: "And" | "Or";
}

export interface QueryRequestPredicate {
  /**
   * The dimension to be filtered
   * Allowed values: attendeeId, facilitatorId, status
   */
  dimension: "attendeeId" | "facilitatorId" | "status";
  /**
   * The value to filter by
   */
  value: string;
}

export interface QueryResponseData {
  /**
   * Interval with start and end represented as ISO-8601 string. i.e: yyyy-MM-dd'T'HH:mm:ss.SSS'Z'/yyyy-MM-dd'T'HH:mm:ss.SSS'Z'
   */
  interval?: string;
  /**
   * A list of aggregated metrics
   */
  metrics?: QueryResponseMetric[];
}

export interface QueryResponseGroupedData {
  /**
   * The metrics in this group
   */
  data?: QueryResponseData[];
  /**
   * The group values for this data
   */
  group?: Record<string, string>;
}

export interface QueryResponseMetric {
  /**
   * The metric this applies to
   * Allowed values: nActivities, nPlannedActivities, nInProgressActivities, nCompleteActivities, nOverdueActivities, nInvalidScheduleActivities
   */
  metric?: "nActivities" | "nPlannedActivities" | "nInProgressActivities" | "nCompleteActivities" | "nOverdueActivities" | "nInvalidScheduleActivities";
  /**
   * The aggregated values for this metric
   */
  stats?: QueryResponseStats;
}

export interface QueryResponseStats {
  /**
   * The count for this metric
   */
  count?: number;
}

export interface ScheduleActivity {
  /**
   * The ID of the activity code associated with this activity
   */
  activityCodeId?: string;
  /**
   * The start date/time of this activity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateStart?: string;
  /**
   * The description of this activity
   */
  description?: string;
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
  lengthMinutes?: number;
  /**
   * Whether this activity is paid
   */
  paid?: boolean;
  /**
   * The ID of the time off request associated with this activity, if applicable
   */
  timeOffRequestId?: string;
}

/**
 * Update coaching appointment request
 */
export interface UpdateCoachingAppointmentRequest {
  /**
   * If True, adds the appointment to their schedule
   */
  addToSchedule?: boolean;
  /**
   * IDs of conversations associated with this coaching appointment.
   */
  conversationIds?: string[];
  /**
   * The date/time the coaching appointment starts. Times will be rounded down to the minute. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateStart?: string;
  /**
   * The description of coaching appointment.
   */
  description?: string;
  /**
   * IDs of documents associated with this coaching appointment.
   */
  documentIds?: string[];
  /**
   * The list of external links related to the appointment
   */
  externalLinks?: string[];
  /**
   * The duration of coaching appointment in minutes.
   */
  lengthInMinutes?: number;
  /**
   * The location of the appointment
   */
  location?: string;
  /**
   * The name of coaching appointment.
   */
  name?: string;
  /**
   * Whether to share the insight data
   */
  shareInsightsData?: boolean;
  /**
   * The status of the coaching appointment.
   * Allowed values: Scheduled, InProgress, Completed
   */
  status?: "Scheduled" | "InProgress" | "Completed";
  /**
   * The Workforce Management schedule the appointment is associated with.
   */
  wfmSchedule?: WfmScheduleReference;
}

export interface UserAvailableTimes {
  /**
   * Periods of availability to schedule coaching appointment for an user
   * @readonly
   */
  availableTimes?: AvailableTime[];
  /**
   * User reference
   * @readonly
   */
  user?: UserReference;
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

export interface WfmBusinessUnitReference {
  /**
   * The ID of the business unit
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface WfmScheduleActivity {
  /**
   * List of user's scheduled activities
   * @readonly
   */
  activities?: ScheduleActivity[];
  /**
   * List of user's days off
   * @readonly
   */
  fullDayTimeOffMarkers?: FullDayTimeOffMarker[];
  /**
   * ID of user that the schedule is for
   * @readonly
   */
  userReference?: UserReference;
}

export interface WfmScheduleReference {
  /**
   * A reference to a Workforce Management Business Unit
   */
  businessUnit: WfmBusinessUnitReference;
  /**
   * The ID of the WFM schedule
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The start week date for this schedule. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  weekDate: string;
}

/** Options for {@link deleteCoachingAppointment}. */
export interface deleteCoachingAppointmentOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteCoachingAppointment calls the DELETE /api/v2/coaching/appointments/{appointmentId} endpoint. Delete an existing appointment
 * 
 * Permission not required if you are the creator of the appointment
 */
export declare function deleteCoachingAppointment(
  client: GenesysPKCEClient,
  appointmentId: string,
  options?: deleteCoachingAppointmentOptions
): Promise<CoachingAppointmentReference>;

/** Options for {@link deleteCoachingAppointmentAnnotation}. */
export interface deleteCoachingAppointmentAnnotationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteCoachingAppointmentAnnotation calls the DELETE /api/v2/coaching/appointments/{appointmentId}/annotations/{annotationId} endpoint. Delete an existing annotation
 * 
 * You must have the appropriate permission for the type of annotation you are updating. Permission not required if you are the creator or facilitator of the appointment
 */
export declare function deleteCoachingAppointmentAnnotation(
  client: GenesysPKCEClient,
  appointmentId: string,
  annotationId: string,
  options?: deleteCoachingAppointmentAnnotationOptions
): Promise<void>;

/** Options for {@link getCoachingAppointment}. */
export interface getCoachingAppointmentOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getCoachingAppointment calls the GET /api/v2/coaching/appointments/{appointmentId} endpoint. Retrieve an appointment
 * 
 * Permission not required if you are the attendee, creator or facilitator of the appointment
 */
export declare function getCoachingAppointment(
  client: GenesysPKCEClient,
  appointmentId: string,
  options?: getCoachingAppointmentOptions
): Promise<CoachingAppointmentResponse>;

/** Options for {@link getCoachingAppointmentAnnotation}. */
export interface getCoachingAppointmentAnnotationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getCoachingAppointmentAnnotation calls the GET /api/v2/coaching/appointments/{appointmentId}/annotations/{annotationId} endpoint. Retrieve an annotation.
 * 
 * You must have the appropriate permission for the type of annotation you are creating. Permission not required if you are related to the appointment (only the creator or facilitator can view private annotations).
 */
export declare function getCoachingAppointmentAnnotation(
  client: GenesysPKCEClient,
  appointmentId: string,
  annotationId: string,
  options?: getCoachingAppointmentAnnotationOptions
): Promise<CoachingAnnotation>;

/** Options for {@link getCoachingAppointmentAnnotations}. */
export interface getCoachingAppointmentAnnotationsOptions {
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
 * getCoachingAppointmentAnnotations calls the GET /api/v2/coaching/appointments/{appointmentId}/annotations endpoint. Get a list of annotations.
 * 
 * You must have the appropriate permission for the type of annotation you are creating. Permission not required if you are related to the appointment (only the creator or facilitator can view private annotations).
 */
export declare function getCoachingAppointmentAnnotations(
  client: GenesysPKCEClient,
  appointmentId: string,
  options?: getCoachingAppointmentAnnotationsOptions
): Promise<CoachingAnnotationList>;

/**
 * getCoachingAppointmentAnnotationsAllPages calls the GET /api/v2/coaching/appointments/{appointmentId}/annotations endpoint for every page and returns all entities. Get a list of annotations.
 * 
 * You must have the appropriate permission for the type of annotation you are creating. Permission not required if you are related to the appointment (only the creator or facilitator can view private annotations).
 */
export declare function getCoachingAppointmentAnnotationsAllPages(
  client: GenesysPKCEClient,
  appointmentId: string,
  options?: getCoachingAppointmentAnnotationsOptions
): Promise<CoachingAnnotation[]>;

/** Options for {@link getCoachingAppointmentStatuses}. */
export interface getCoachingAppointmentStatusesOptions {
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
 * getCoachingAppointmentStatuses calls the GET /api/v2/coaching/appointments/{appointmentId}/statuses endpoint. Get the list of status changes for a coaching appointment.
 * 
 * Permission not required if you are an attendee, creator or facilitator of the appointment
 */
export declare function getCoachingAppointmentStatuses(
  client: GenesysPKCEClient,
  appointmentId: string,
  options?: getCoachingAppointmentStatusesOptions
): Promise<CoachingAppointmentStatusResponseList>;

/**
 * getCoachingAppointmentStatusesAllPages calls the GET /api/v2/coaching/appointments/{appointmentId}/statuses endpoint for every page and returns all entities. Get the list of status changes for a coaching appointment.
 * 
 * Permission not required if you are an attendee, creator or facilitator of the appointment
 */
export declare function getCoachingAppointmentStatusesAllPages(
  client: GenesysPKCEClient,
  appointmentId: string,
  options?: getCoachingAppointmentStatusesOptions
): Promise<CoachingAppointmentStatusResponse[]>;

/** Options for {@link getCoachingAppointments}. */
export interface getCoachingAppointmentsOptions {
  /**
   * Interval to filter data by. End date is not inclusive. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval?: string;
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
  /**
   * Appointment Statuses to filter by
   * Allowed values: Scheduled, InProgress, Completed, InvalidSchedule
   */
  statuses?: ("Scheduled" | "InProgress" | "Completed" | "InvalidSchedule")[];
  /**
   * The facilitator IDs for which to retrieve appointments
   */
  facilitatorIds?: string[];
  /**
   * Sort (by due date) either Asc or Desc
   * Allowed values: Desc, Asc
   */
  sortOrder?: "Desc" | "Asc";
  /**
   * Relationships to filter by
   * Allowed values: Creator, Facilitator, Attendee
   */
  relationships?: ("Creator" | "Facilitator" | "Attendee")[];
  /**
   * Appointment completion start and end to filter by. End date is not inclusive. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  completionInterval?: string;
  /**
   * Overdue status to filter by
   * Allowed values: True, False, Any
   */
  overdue?: "True" | "False" | "Any";
  /**
   * Filter condition for interval
   * Allowed values: StartsIn, Overlaps
   */
  intervalCondition?: "StartsIn" | "Overlaps";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getCoachingAppointments calls the GET /api/v2/coaching/appointments endpoint. Get appointments for users and optional date range
 */
export declare function getCoachingAppointments(
  client: GenesysPKCEClient,
  userIds: string[],
  options?: getCoachingAppointmentsOptions
): Promise<CoachingAppointmentResponseList>;

/**
 * getCoachingAppointmentsAllPages calls the GET /api/v2/coaching/appointments endpoint for every page and returns all entities. Get appointments for users and optional date range
 */
export declare function getCoachingAppointmentsAllPages(
  client: GenesysPKCEClient,
  userIds: string[],
  options?: getCoachingAppointmentsOptions
): Promise<CoachingAppointmentResponse[]>;

/** Options for {@link getCoachingAppointmentsMe}. */
export interface getCoachingAppointmentsMeOptions {
  /**
   * Interval to filter data by. End date is not inclusive. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval?: string;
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
  /**
   * Appointment Statuses to filter by
   * Allowed values: Scheduled, InProgress, Completed, InvalidSchedule
   */
  statuses?: ("Scheduled" | "InProgress" | "Completed" | "InvalidSchedule")[];
  /**
   * The facilitator IDs for which to retrieve appointments
   */
  facilitatorIds?: string[];
  /**
   * Sort (by due date) either Asc or Desc
   * Allowed values: Desc, Asc
   */
  sortOrder?: "Desc" | "Asc";
  /**
   * Relationships to filter by
   * Allowed values: Creator, Facilitator, Attendee
   */
  relationships?: ("Creator" | "Facilitator" | "Attendee")[];
  /**
   * Appointment completion start and end to filter by. End date is not inclusive. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  completionInterval?: string;
  /**
   * Overdue status to filter by
   * Allowed values: True, False, Any
   */
  overdue?: "True" | "False" | "Any";
  /**
   * Filter condition for interval
   * Allowed values: StartsIn, Overlaps
   */
  intervalCondition?: "StartsIn" | "Overlaps";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getCoachingAppointmentsMe calls the GET /api/v2/coaching/appointments/me endpoint. Get my appointments for a given date range
 */
export declare function getCoachingAppointmentsMe(
  client: GenesysPKCEClient,
  options?: getCoachingAppointmentsMeOptions
): Promise<CoachingAppointmentResponseList>;

/**
 * getCoachingAppointmentsMeAllPages calls the GET /api/v2/coaching/appointments/me endpoint for every page and returns all entities. Get my appointments for a given date range
 */
export declare function getCoachingAppointmentsMeAllPages(
  client: GenesysPKCEClient,
  options?: getCoachingAppointmentsMeOptions
): Promise<CoachingAppointmentResponse[]>;

/** Options for {@link getCoachingNotification}. */
export interface getCoachingNotificationOptions {
  /**
   * Indicates a field in the response which should be expanded.
   * Allowed values: appointment
   */
  expand?: ("appointment")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getCoachingNotification calls the GET /api/v2/coaching/notifications/{notificationId} endpoint. Get an existing notification
 * 
 * Permission not required if you are the owner of the notification.
 */
export declare function getCoachingNotification(
  client: GenesysPKCEClient,
  notificationId: string,
  options?: getCoachingNotificationOptions
): Promise<CoachingNotification>;

/** Options for {@link getCoachingNotifications}. */
export interface getCoachingNotificationsOptions {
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
  /**
   * Indicates a field in the response which should be expanded.
   * Allowed values: appointment
   */
  expand?: ("appointment")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getCoachingNotifications calls the GET /api/v2/coaching/notifications endpoint. Retrieve the list of your notifications.
 */
export declare function getCoachingNotifications(
  client: GenesysPKCEClient,
  options?: getCoachingNotificationsOptions
): Promise<CoachingNotificationList>;

/**
 * getCoachingNotificationsAllPages calls the GET /api/v2/coaching/notifications endpoint for every page and returns all entities. Retrieve the list of your notifications.
 */
export declare function getCoachingNotificationsAllPages(
  client: GenesysPKCEClient,
  options?: getCoachingNotificationsOptions
): Promise<CoachingNotification[]>;

/** Options for {@link getCoachingScheduleslotsJob}. */
export interface getCoachingScheduleslotsJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getCoachingScheduleslotsJob calls the GET /api/v2/coaching/scheduleslots/jobs/{jobId} endpoint. Retrieve the status of the job for the slots where a coaching appointment can be scheduled.
 */
export declare function getCoachingScheduleslotsJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getCoachingScheduleslotsJobOptions
): Promise<CoachingScheduleSlotsJobResponse>;

/** Options for {@link patchCoachingAppointment}. */
export interface patchCoachingAppointmentOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchCoachingAppointment calls the PATCH /api/v2/coaching/appointments/{appointmentId} endpoint. Update an existing appointment
 * 
 * Permission not required if you are the creator or facilitator of the appointment
 */
export declare function patchCoachingAppointment(
  client: GenesysPKCEClient,
  appointmentId: string,
  body: UpdateCoachingAppointmentRequest,
  options?: patchCoachingAppointmentOptions
): Promise<CoachingAppointmentResponse>;

/** Options for {@link patchCoachingAppointmentAnnotation}. */
export interface patchCoachingAppointmentAnnotationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchCoachingAppointmentAnnotation calls the PATCH /api/v2/coaching/appointments/{appointmentId}/annotations/{annotationId} endpoint. Update an existing annotation.
 * 
 * You must have the appropriate permission for the type of annotation you are updating. Permission not required if you are the creator or facilitator of the appointment
 */
export declare function patchCoachingAppointmentAnnotation(
  client: GenesysPKCEClient,
  appointmentId: string,
  annotationId: string,
  body: CoachingAnnotation,
  options?: patchCoachingAppointmentAnnotationOptions
): Promise<CoachingAnnotation>;

/** Options for {@link patchCoachingAppointmentStatus}. */
export interface patchCoachingAppointmentStatusOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchCoachingAppointmentStatus calls the PATCH /api/v2/coaching/appointments/{appointmentId}/status endpoint. Update the status of a coaching appointment
 * 
 * Permission not required if you are an attendee, creator or facilitator of the appointment
 */
export declare function patchCoachingAppointmentStatus(
  client: GenesysPKCEClient,
  appointmentId: string,
  body: CoachingAppointmentStatusRequest,
  options?: patchCoachingAppointmentStatusOptions
): Promise<CoachingAppointmentStatusResponse>;

/** Options for {@link patchCoachingNotification}. */
export interface patchCoachingNotificationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchCoachingNotification calls the PATCH /api/v2/coaching/notifications/{notificationId} endpoint. Update an existing notification.
 * 
 * Can only update your own notifications.
 */
export declare function patchCoachingNotification(
  client: GenesysPKCEClient,
  notificationId: string,
  body: CoachingNotification,
  options?: patchCoachingNotificationOptions
): Promise<CoachingNotification>;

/** Options for {@link postCoachingAppointmentAnnotations}. */
export interface postCoachingAppointmentAnnotationsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postCoachingAppointmentAnnotations calls the POST /api/v2/coaching/appointments/{appointmentId}/annotations endpoint. Create a new annotation.
 * 
 * You must have the appropriate permission for the type of annotation you are creating. Permission not required if you are related to the appointment (only the creator or facilitator can create private annotations).
 */
export declare function postCoachingAppointmentAnnotations(
  client: GenesysPKCEClient,
  appointmentId: string,
  body: CoachingAnnotationCreateRequest,
  options?: postCoachingAppointmentAnnotationsOptions
): Promise<CoachingAnnotation>;

/** Options for {@link postCoachingAppointmentConversations}. */
export interface postCoachingAppointmentConversationsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postCoachingAppointmentConversations calls the POST /api/v2/coaching/appointments/{appointmentId}/conversations endpoint. Add a conversation to an appointment
 * 
 * Permission not required if you are the creator or facilitator of the appointment
 */
export declare function postCoachingAppointmentConversations(
  client: GenesysPKCEClient,
  appointmentId: string,
  body: AddConversationRequest,
  options?: postCoachingAppointmentConversationsOptions
): Promise<AddConversationResponse>;

/** Options for {@link postCoachingAppointments}. */
export interface postCoachingAppointmentsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postCoachingAppointments calls the POST /api/v2/coaching/appointments endpoint. Create a new appointment
 */
export declare function postCoachingAppointments(
  client: GenesysPKCEClient,
  body: CreateCoachingAppointmentRequest,
  options?: postCoachingAppointmentsOptions
): Promise<CoachingAppointmentResponse>;

/** Options for {@link postCoachingAppointmentsAggregatesQuery}. */
export interface postCoachingAppointmentsAggregatesQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postCoachingAppointmentsAggregatesQuery calls the POST /api/v2/coaching/appointments/aggregates/query endpoint. Retrieve aggregated appointment data
 */
export declare function postCoachingAppointmentsAggregatesQuery(
  client: GenesysPKCEClient,
  body: CoachingAppointmentAggregateRequest,
  options?: postCoachingAppointmentsAggregatesQueryOptions
): Promise<CoachingAppointmentAggregateResponse>;

/** Options for {@link postCoachingScheduleslotsJobs}. */
export interface postCoachingScheduleslotsJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postCoachingScheduleslotsJobs calls the POST /api/v2/coaching/scheduleslots/jobs endpoint. Start job to retrieve the slots where a coaching appointment can be scheduled.
 */
export declare function postCoachingScheduleslotsJobs(
  client: GenesysPKCEClient,
  body: CoachingScheduleSlotsJobRequest,
  options?: postCoachingScheduleslotsJobsOptions
): Promise<CoachingScheduleSlotsJobResponse>;

/** Options for {@link postCoachingScheduleslotsQuery}. */
export interface postCoachingScheduleslotsQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postCoachingScheduleslotsQuery calls the POST /api/v2/coaching/scheduleslots/query endpoint. Get list of possible slots where a coaching appointment can be scheduled.
 */
export declare function postCoachingScheduleslotsQuery(
  client: GenesysPKCEClient,
  body: CoachingSlotsRequest,
  options?: postCoachingScheduleslotsQueryOptions
): Promise<CoachingSlotsResponse>;

