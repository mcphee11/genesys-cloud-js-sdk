import type { GenesysPKCEClient } from './client.min.js';

export interface AddConversationRequest {
  conversationId: string;
}

export interface AddConversationResponse {
  appointment?: CoachingAppointmentReference;
  conversation?: ConversationReference;
}

export interface AvailableTime {
  activityCategory?: "OnQueueWork" | "Break" | "Meal" | "Meeting" | "OffQueueWork" | "TimeOff" | "Training" | "Unavailable";
  dateStart?: string;
  isPaid?: boolean;
  lengthInMinutes?: number;
  wfmSchedule?: WfmScheduleReference;
}

export interface CoachingAnnotation {
  accessType?: "Public" | "Private";
  createdBy?: UserReference;
  dateCreated?: string;
  dateModified?: string;
  id?: string;
  isDeleted?: boolean;
  modifiedBy?: UserReference;
  selfUri?: string;
  text: string;
}

export interface CoachingAnnotationCreateRequest {
  accessType: "Public" | "Private";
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
  filter: QueryRequestFilter;
  groupBy?: string[];
  interval: string;
  metrics?: string[];
}

export interface CoachingAppointmentAggregateResponse {
  results?: QueryResponseGroupedData[];
}

export interface CoachingAppointmentReference {
  id?: string;
  selfUri?: string;
}

export interface CoachingAppointmentResponse {
  attendees?: UserReference[];
  conversations?: ConversationReference[];
  createdBy?: UserReference;
  dateCompleted?: string;
  dateCreated?: string;
  dateModified?: string;
  dateStart?: string;
  description?: string;
  documents?: DocumentReference[];
  externalLinks?: string[];
  facilitator?: UserReference;
  id?: string;
  isOverdue?: boolean;
  lengthInMinutes?: number;
  location?: string;
  modifiedBy?: UserReference;
  name?: string;
  selfUri?: string;
  shareInsightsData?: boolean;
  status?: "Scheduled" | "InProgress" | "Completed" | "InvalidSchedule";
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
  status: "Scheduled" | "InProgress" | "Completed";
}

export interface CoachingAppointmentStatusResponse {
  appointment?: CoachingAppointmentReference;
  createdBy?: UserReference;
  dateCreated?: string;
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
  actionType?: "Create" | "Update" | "Delete" | "StatusChange" | "AnnotationAdded" | "AnnotationEdited" | "AnnotationDeleted";
  appointment?: CoachingAppointmentResponse;
  dateStart?: string;
  id?: string;
  lengthInMinutes?: number;
  markedAsRead?: boolean;
  name?: string;
  relationship?: "Attendee" | "Creator" | "Facilitator";
  selfUri?: string;
  status?: "Scheduled" | "InProgress" | "Completed" | "InvalidSchedule";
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
  activityCodeId: string;
  attendeeIds: string[];
  facilitatorIds?: string[];
  intervals: string[];
  lengthInMinutes: number;
  slotsType: "BestTime";
}

export interface CoachingScheduleSlotsJobResponse {
  activityCodeId?: string;
  attendeeIds?: string[];
  businessUnitId?: string;
  facilitatorIds?: string[];
  id?: string;
  lengthInMinutes?: number;
  results?: CoachingScheduleSlotsJobResult[];
  selfUri?: string;
  slotsType?: "BestTime";
}

export interface CoachingScheduleSlotsJobResult {
  hasConflict?: boolean;
  interval?: string;
  slot?: CoachingScheduleSlotsJobSlot;
  status?: "InProgress" | "Complete" | "Error";
}

export interface CoachingScheduleSlotsJobSchedule {
  id?: string;
  selfUri?: string;
  weekCount?: number;
  weekDate?: string;
}

export interface CoachingScheduleSlotsJobSlot {
  dateStart?: string;
  schedule?: CoachingScheduleSlotsJobSchedule;
}

export interface CoachingSlot {
  dateStart?: string;
  differenceRating?: "Poor" | "Neutral" | "Good";
  lengthInMinutes?: number;
  staffingDifference?: number;
  wfmSchedule?: WfmScheduleReference;
}

export interface CoachingSlotsRequest {
  attendeeIds: string[];
  facilitatorIds?: string[];
  interruptibleAppointmentIds?: string[];
  interval: string;
  lengthInMinutes: number;
}

export interface CoachingSlotsResponse {
  attendeeSchedules?: UserAvailableTimes[];
  facilitatorSchedules?: UserAvailableTimes[];
  suggestedSlots?: CoachingSlot[];
  wfmScheduleActivities?: WfmScheduleActivity[];
}

export interface ConversationReference {
  id?: string;
  selfUri?: string;
}

export interface CreateCoachingAppointmentRequest {
  addToSchedule?: boolean;
  attendeeIds: string[];
  conversationIds?: string[];
  dateStart: string;
  description: string;
  documentIds?: string[];
  externalLinks?: string[];
  facilitatorId?: string;
  lengthInMinutes: number;
  location?: string;
  name: string;
  shareInsightsData?: boolean;
  wfmSchedule?: WfmScheduleReference;
}

export interface DocumentReference {
  id?: string;
  selfUri?: string;
}

export interface FullDayTimeOffMarker {
  activityCodeId?: string;
  businessUnitDate?: string;
  description?: string;
  lengthMinutes?: number;
  paid?: boolean;
  timeOffRequestId?: string;
}

export interface QueryRequestClause {
  predicates: QueryRequestPredicate[];
  type: "And" | "Or";
}

export interface QueryRequestFilter {
  clauses: QueryRequestClause[];
  type: "And" | "Or";
}

export interface QueryRequestPredicate {
  dimension: "attendeeId" | "facilitatorId" | "status";
  value: string;
}

export interface QueryResponseData {
  interval?: string;
  metrics?: QueryResponseMetric[];
}

export interface QueryResponseGroupedData {
  data?: QueryResponseData[];
  group?: Record<string, string>;
}

export interface QueryResponseMetric {
  metric?: "nActivities" | "nPlannedActivities" | "nInProgressActivities" | "nCompleteActivities" | "nOverdueActivities" | "nInvalidScheduleActivities";
  stats?: QueryResponseStats;
}

export interface QueryResponseStats {
  count?: number;
}

export interface ScheduleActivity {
  activityCodeId?: string;
  dateStart?: string;
  description?: string;
  externalActivityId?: string;
  externalActivityType?: "ActivityPlan" | "Coaching" | "Learning" | "Opportunity";
  lengthMinutes?: number;
  paid?: boolean;
  timeOffRequestId?: string;
}

export interface UpdateCoachingAppointmentRequest {
  addToSchedule?: boolean;
  conversationIds?: string[];
  dateStart?: string;
  description?: string;
  documentIds?: string[];
  externalLinks?: string[];
  lengthInMinutes?: number;
  location?: string;
  name?: string;
  shareInsightsData?: boolean;
  status?: "Scheduled" | "InProgress" | "Completed";
  wfmSchedule?: WfmScheduleReference;
}

export interface UserAvailableTimes {
  availableTimes?: AvailableTime[];
  user?: UserReference;
}

export interface UserReference {
  id?: string;
  selfUri?: string;
}

export interface WfmBusinessUnitReference {
  id: string;
  selfUri?: string;
}

export interface WfmScheduleActivity {
  activities?: ScheduleActivity[];
  fullDayTimeOffMarkers?: FullDayTimeOffMarker[];
  userReference?: UserReference;
}

export interface WfmScheduleReference {
  businessUnit: WfmBusinessUnitReference;
  id: string;
  selfUri?: string;
  weekDate: string;
}

export interface deleteCoachingAppointmentOptions {
  signal?: AbortSignal;
}
export declare function deleteCoachingAppointment(
  client: GenesysPKCEClient,
  appointmentId: string,
  options?: deleteCoachingAppointmentOptions
): Promise<CoachingAppointmentReference>;

export interface deleteCoachingAppointmentAnnotationOptions {
  signal?: AbortSignal;
}
export declare function deleteCoachingAppointmentAnnotation(
  client: GenesysPKCEClient,
  appointmentId: string,
  annotationId: string,
  options?: deleteCoachingAppointmentAnnotationOptions
): Promise<void>;

export interface getCoachingAppointmentOptions {
  signal?: AbortSignal;
}
export declare function getCoachingAppointment(
  client: GenesysPKCEClient,
  appointmentId: string,
  options?: getCoachingAppointmentOptions
): Promise<CoachingAppointmentResponse>;

export interface getCoachingAppointmentAnnotationOptions {
  signal?: AbortSignal;
}
export declare function getCoachingAppointmentAnnotation(
  client: GenesysPKCEClient,
  appointmentId: string,
  annotationId: string,
  options?: getCoachingAppointmentAnnotationOptions
): Promise<CoachingAnnotation>;

export interface getCoachingAppointmentAnnotationsOptions {
  pageNumber?: number;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getCoachingAppointmentAnnotations(
  client: GenesysPKCEClient,
  appointmentId: string,
  options?: getCoachingAppointmentAnnotationsOptions
): Promise<CoachingAnnotationList>;

export declare function getCoachingAppointmentAnnotationsAllPages(
  client: GenesysPKCEClient,
  appointmentId: string,
  options?: getCoachingAppointmentAnnotationsOptions
): Promise<CoachingAnnotation[]>;

export interface getCoachingAppointmentStatusesOptions {
  pageNumber?: number;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getCoachingAppointmentStatuses(
  client: GenesysPKCEClient,
  appointmentId: string,
  options?: getCoachingAppointmentStatusesOptions
): Promise<CoachingAppointmentStatusResponseList>;

export declare function getCoachingAppointmentStatusesAllPages(
  client: GenesysPKCEClient,
  appointmentId: string,
  options?: getCoachingAppointmentStatusesOptions
): Promise<CoachingAppointmentStatusResponse[]>;

export interface getCoachingAppointmentsOptions {
  interval?: string;
  pageNumber?: number;
  pageSize?: number;
  statuses?: string[];
  facilitatorIds?: string[];
  sortOrder?: string;
  relationships?: string[];
  completionInterval?: string;
  overdue?: string;
  intervalCondition?: string;
  signal?: AbortSignal;
}
export declare function getCoachingAppointments(
  client: GenesysPKCEClient,
  userIds: string[],
  options?: getCoachingAppointmentsOptions
): Promise<CoachingAppointmentResponseList>;

export declare function getCoachingAppointmentsAllPages(
  client: GenesysPKCEClient,
  userIds: string[],
  options?: getCoachingAppointmentsOptions
): Promise<CoachingAppointmentResponse[]>;

export interface getCoachingAppointmentsMeOptions {
  interval?: string;
  pageNumber?: number;
  pageSize?: number;
  statuses?: string[];
  facilitatorIds?: string[];
  sortOrder?: string;
  relationships?: string[];
  completionInterval?: string;
  overdue?: string;
  intervalCondition?: string;
  signal?: AbortSignal;
}
export declare function getCoachingAppointmentsMe(
  client: GenesysPKCEClient,
  options?: getCoachingAppointmentsMeOptions
): Promise<CoachingAppointmentResponseList>;

export declare function getCoachingAppointmentsMeAllPages(
  client: GenesysPKCEClient,
  options?: getCoachingAppointmentsMeOptions
): Promise<CoachingAppointmentResponse[]>;

export interface getCoachingNotificationOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getCoachingNotification(
  client: GenesysPKCEClient,
  notificationId: string,
  options?: getCoachingNotificationOptions
): Promise<CoachingNotification>;

export interface getCoachingNotificationsOptions {
  pageNumber?: number;
  pageSize?: number;
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getCoachingNotifications(
  client: GenesysPKCEClient,
  options?: getCoachingNotificationsOptions
): Promise<CoachingNotificationList>;

export declare function getCoachingNotificationsAllPages(
  client: GenesysPKCEClient,
  options?: getCoachingNotificationsOptions
): Promise<CoachingNotification[]>;

export interface getCoachingScheduleslotsJobOptions {
  signal?: AbortSignal;
}
export declare function getCoachingScheduleslotsJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getCoachingScheduleslotsJobOptions
): Promise<CoachingScheduleSlotsJobResponse>;

export interface patchCoachingAppointmentOptions {
  signal?: AbortSignal;
}
export declare function patchCoachingAppointment(
  client: GenesysPKCEClient,
  appointmentId: string,
  body: UpdateCoachingAppointmentRequest,
  options?: patchCoachingAppointmentOptions
): Promise<CoachingAppointmentResponse>;

export interface patchCoachingAppointmentAnnotationOptions {
  signal?: AbortSignal;
}
export declare function patchCoachingAppointmentAnnotation(
  client: GenesysPKCEClient,
  appointmentId: string,
  annotationId: string,
  body: CoachingAnnotation,
  options?: patchCoachingAppointmentAnnotationOptions
): Promise<CoachingAnnotation>;

export interface patchCoachingAppointmentStatusOptions {
  signal?: AbortSignal;
}
export declare function patchCoachingAppointmentStatus(
  client: GenesysPKCEClient,
  appointmentId: string,
  body: CoachingAppointmentStatusRequest,
  options?: patchCoachingAppointmentStatusOptions
): Promise<CoachingAppointmentStatusResponse>;

export interface patchCoachingNotificationOptions {
  signal?: AbortSignal;
}
export declare function patchCoachingNotification(
  client: GenesysPKCEClient,
  notificationId: string,
  body: CoachingNotification,
  options?: patchCoachingNotificationOptions
): Promise<CoachingNotification>;

export interface postCoachingAppointmentAnnotationsOptions {
  signal?: AbortSignal;
}
export declare function postCoachingAppointmentAnnotations(
  client: GenesysPKCEClient,
  appointmentId: string,
  body: CoachingAnnotationCreateRequest,
  options?: postCoachingAppointmentAnnotationsOptions
): Promise<CoachingAnnotation>;

export interface postCoachingAppointmentConversationsOptions {
  signal?: AbortSignal;
}
export declare function postCoachingAppointmentConversations(
  client: GenesysPKCEClient,
  appointmentId: string,
  body: AddConversationRequest,
  options?: postCoachingAppointmentConversationsOptions
): Promise<AddConversationResponse>;

export interface postCoachingAppointmentsOptions {
  signal?: AbortSignal;
}
export declare function postCoachingAppointments(
  client: GenesysPKCEClient,
  body: CreateCoachingAppointmentRequest,
  options?: postCoachingAppointmentsOptions
): Promise<CoachingAppointmentResponse>;

export interface postCoachingAppointmentsAggregatesQueryOptions {
  signal?: AbortSignal;
}
export declare function postCoachingAppointmentsAggregatesQuery(
  client: GenesysPKCEClient,
  body: CoachingAppointmentAggregateRequest,
  options?: postCoachingAppointmentsAggregatesQueryOptions
): Promise<CoachingAppointmentAggregateResponse>;

export interface postCoachingScheduleslotsJobsOptions {
  signal?: AbortSignal;
}
export declare function postCoachingScheduleslotsJobs(
  client: GenesysPKCEClient,
  body: CoachingScheduleSlotsJobRequest,
  options?: postCoachingScheduleslotsJobsOptions
): Promise<CoachingScheduleSlotsJobResponse>;

export interface postCoachingScheduleslotsQueryOptions {
  signal?: AbortSignal;
}
export declare function postCoachingScheduleslotsQuery(
  client: GenesysPKCEClient,
  body: CoachingSlotsRequest,
  options?: postCoachingScheduleslotsQueryOptions
): Promise<CoachingSlotsResponse>;

