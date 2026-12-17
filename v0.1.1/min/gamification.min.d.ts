import type { GenesysPKCEClient } from './client.min.js';

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface AllTimePoints {
  /**
   * All time point collected bt the user
   * @readonly
   */
  allTimePoints?: number;
  /**
   * Queried end workday for all time points to be collected. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   * @readonly
   */
  dateEndWorkday?: string;
  /**
   * Queried user
   * @readonly
   */
  user?: UserReference;
}

export interface AssignUsers {
  /**
   * List of user ids to assign to a performance profile
   */
  membersToAssign: string[];
  /**
   * List of user ids to remove from a performance profile
   */
  membersToRemove: string[];
}

export interface Assignment {
  /**
   * The list of users successfully assigned to the custom performance profile
   */
  assignedMembers?: UserReference[];
  /**
   * The list of users failed assignment or removal for the custom performance profile
   */
  assignmentErrors?: AssignmentError[];
  /**
   * The list of users successfully removed from the custom performance profile
   */
  removedMembers?: UserReference[];
}

export interface AssignmentError {
  /**
   * Error message from membership assignment
   */
  message?: string;
  /**
   * A user that is failed to be removed from the performance profile
   */
  user?: UserReference;
}

export interface AssignmentValidation {
  /**
   * The list of user id that are invalid for the gamfication service to handle
   */
  invalidMemberAssignments?: InvalidAssignment[];
  /**
   * The list of users that are already assigned to the requesting custom performance profile
   */
  membersAlreadyAssigned?: UserReference[];
  /**
   * The list of users that are already assigned to other custom performance profiles
   */
  membersAlreadyAssignedToOther?: OtherProfileAssignment[];
  /**
   * The list of users that are not assigned to any custom performance profile
   */
  membersNotAssigned?: UserReference[];
}

export interface AttendanceStatus {
  /**
   * the attendance status
   * Allowed values: HasData, Scheduled, Absent, Present, NoSchedule
   * @readonly
   */
  attendanceStatusType?: "HasData" | "Scheduled" | "Absent" | "Present" | "NoSchedule";
  /**
   * the workday date of this attendance status. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   * @readonly
   */
  dateWorkday?: string;
  /**
   * the quality evaluation score status
   * Allowed values: HasQualityEvaluation, NoQualityEvaluation
   * @readonly
   */
  hasEvaluation?: "HasQualityEvaluation" | "NoQualityEvaluation";
}

export interface AttendanceStatusListing {
  entities?: AttendanceStatus[];
}

export interface ContestDisqualifiedAgents {
  /**
   * The globally unique identifier for the object.
   */
  id?: string;
  /**
   * The disqualification explanation
   */
  note?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface ContestMetricScore {
  /**
   * The gamification metric for the data
   */
  metric?: AddressableEntityRef;
  /**
   * The Contest Metric percentOfGoal
   */
  percentOfGoal?: number;
  /**
   * The Contest Metric score
   */
  score?: number;
  /**
   * The Contest Metric totalPoints
   */
  totalPoints?: number;
}

export interface ContestMetricScoreRanked {
  /**
   * The gamification metric for the data
   */
  metric?: AddressableEntityRef;
  /**
   * The Contest Metric percentOfGoal
   */
  percentOfGoal?: number;
  /**
   * The Contest Score rank, a lower rank is better (1 is the best)
   */
  rank?: number;
  /**
   * The Contest Metric score
   */
  score?: number;
  /**
   * The Contest Metric totalPoints
   */
  totalPoints?: number;
}

export interface ContestMetrics {
  /**
   * The globally unique identifier for the object.
   */
  id: string;
  /**
   * The Contest Metrics minimum qualifier. Min value is 0, no Max value
   */
  minimumQualifier: number;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The Contest Metrics weight, allowed values are 1-100
   */
  weight: number;
}

export interface ContestPrizes {
  /**
   * The Contest Prize description
   */
  description: string;
  /**
   * The Contest Prize image id
   */
  imageId: string;
  /**
   * The Contest Prize image url
   * @readonly
   */
  imageUrl?: string;
  /**
   * The Contest Prize name
   */
  name: string;
  /**
   * The Contest Prize tier
   */
  tier: number;
  /**
   * The Contest Prize winner Count
   */
  winnersCount: number;
}

export interface ContestProfile {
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

export interface ContestRequesingParticipantDailyInfo {
  /**
   * The Contest score
   */
  contestScore?: ContestScoreRanked;
  /**
   * Workday of the contest info. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateWorkday?: string;
}

export interface ContestScore {
  /**
   * The Contest percentOfGoal
   */
  percentOfGoal?: number;
  /**
   * The Contest score
   */
  score?: number;
  /**
   * The Contest totalPoints
   */
  totalPoints?: number;
}

export interface ContestScoreRanked {
  /**
   * The Contest percentOfGoal
   */
  percentOfGoal?: number;
  /**
   * The Contest Score rank
   */
  rank?: number;
  /**
   * The Contest score
   */
  score?: number;
  /**
   * The Contest Score tier
   */
  tier?: number;
  /**
   * The Contest totalPoints
   */
  totalPoints?: number;
}

export interface ContestScoresAgentTrend {
  /**
   * The Contest score
   */
  contestScore?: ContestScoreRanked;
  /**
   * Workday of the contest scores leaderboard. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateWorkday?: string;
  /**
   * Indicates whether an agent is disqualified or not
   */
  disqualified?: boolean;
  /**
   * The Contest metric scores
   */
  metricScores?: ContestMetricScoreRanked[];
}

export interface ContestScoresAgentTrendList {
  entities?: ContestScoresAgentTrend[];
  /**
   * The Contest Scores Leaderboard user
   */
  user?: UserReference;
}

export interface ContestScoresAgents {
  /**
   * The Contest score
   */
  contestScore?: ContestScoreRanked;
  /**
   * Indicates whether an agent is disqualified or not
   */
  disqualified?: boolean;
  /**
   * The Contest metric scores
   */
  metricScores?: ContestMetricScoreRanked[];
  /**
   * The Contest Scores Leaderboard user
   */
  user?: UserReference;
}

export interface ContestScoresAgentsPagedList {
  /**
   * Workday of the contest scores leaderboard. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateWorkday?: string;
  entities?: ContestScoresAgents[];
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  total?: number;
}

export interface ContestScoresGroupTrend {
  /**
   * The Contest score
   */
  contestScore?: ContestScore;
  /**
   * Workday of the contest score. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateWorkday?: string;
  /**
   * The Contest metric scores
   */
  metricScores?: ContestMetricScore[];
}

export interface ContestScoresGroupTrendList {
  entities?: ContestScoresGroupTrend[];
}

export interface ContestUserRank {
  /**
   * The globally unique identifier for the object.
   */
  id?: string;
  /**
   * The user's rank in contest, a lower rank is better (1 is the best)
   */
  rank?: number;
  /**
   * The user's contest score
   */
  score?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface ContestWinners {
  /**
   * The Contest Winner tier
   */
  tier?: number;
  /**
   * The Contest Winner users at the tier
   */
  users?: ContestUserRank[];
  /**
   * The number of Contest Winners in a tier
   */
  winnersCount?: number;
}

export interface ContestWinnersRequest {
  /**
   * The Contest Winner tier
   */
  tier?: number;
  /**
   * The Contest Winner users at the tier
   */
  userIds?: string[];
}

export interface ContestsCreateRequest {
  /**
   * The Contest's Announcement Timezone. Valid values are strings of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  announcementTimezone: string;
  /**
   * The Contest anonymization
   * Allowed values: NoAnonymization, All, AllExceptTop
   */
  anonymization: "NoAnonymization" | "All" | "AllExceptTop";
  /**
   * The Contest's Announcement Datetime. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateAnnounced: string;
  /**
   * End date of the contest. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateEnd: string;
  /**
   * Start date of the contest. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateStart: string;
  /**
   * The Contest description
   */
  description: string;
  /**
   * The division for this performance profile associate to. Only set for DEFAULT profile.
   */
  division?: WritableDivision;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The Contest's Metrics
   */
  metrics: ContestMetrics[];
  /**
   * The Contest's participants
   */
  participantIds: string[];
  /**
   * The Contest Prizes
   */
  prizes: ContestPrizes[];
  /**
   * The Contest profile
   */
  profileId: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The Contest title
   */
  title: string;
  /**
   * The Contest winning criteria
   * Allowed values: HighestOverallScore, HighestOverallPercentOfGoal
   */
  winningCriteria: "HighestOverallScore" | "HighestOverallPercentOfGoal";
}

export interface ContestsEssentials {
  /**
   * The Contest's Announcement datetime. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateAnnounced: string;
  /**
   * The Contest's cancelled datetime, returned when a contest is complete. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCancelled?: string;
  /**
   * End date of the contest. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateEnd: string;
  /**
   * The Contest's finalize datetime, returned when a contest is complete. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateFinalized?: string;
  /**
   * The Contest's last modified datetime. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The datetime the contest scores were last updated. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateScoresModified?: string;
  /**
   * Start date of the contest. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateStart: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The Contest's Metrics
   */
  metrics: ContestMetrics[];
  /**
   * The Number of participants in the contest
   */
  participantCount?: number;
  /**
   * The performance profile
   */
  profile?: ContestProfile;
  /**
   * The Most Recent Contest Info for the requesting participant
   */
  requestingParticipantContestInfo?: ContestRequesingParticipantDailyInfo;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The Contest status
   * Allowed values: Upcoming, Ongoing, Pending, RecentlyCompleted, Completed, Cancelled
   */
  status?: "Upcoming" | "Ongoing" | "Pending" | "RecentlyCompleted" | "Completed" | "Cancelled";
  /**
   * The Contest title
   */
  title: string;
}

export interface ContestsFinalizeRequest {
  /**
   * The Contest finalization disqualified agents
   */
  disqualifiedAgents?: ContestDisqualifiedAgents[];
  /**
   * The Contest finalization status
   * Allowed values: Completed, Cancelled
   */
  status: "Completed" | "Cancelled";
  /**
   * The Contest finalization winners
   */
  winners?: ContestWinnersRequest[];
}

export interface ContestsResponse {
  /**
   * The Contest's Announcement Timezone. Valid values are strings of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  announcementTimezone: string;
  /**
   * The Contest anonymization
   * Allowed values: NoAnonymization, All, AllExceptTop
   */
  anonymization: "NoAnonymization" | "All" | "AllExceptTop";
  /**
   * The creator of the contest
   */
  createdBy?: UserReference;
  /**
   * The Contest's Announcement Datetime. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateAnnounced: string;
  /**
   * The Contest's cancelled datetime, returned when a contest is complete. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCancelled?: string;
  /**
   * End date of the contest. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateEnd: string;
  /**
   * The Contest's finalize datetime, returned when a contest is complete. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateFinalized?: string;
  /**
   * The Contest's last modified datetime. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The datetime the contest scores were last updated. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateScoresModified?: string;
  /**
   * Start date of the contest. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateStart: string;
  /**
   * The Contest description
   */
  description: string;
  /**
   * The Contest's disqualified agents, returned when a contest is complete
   */
  disqualifiedAgents?: ContestDisqualifiedAgents[];
  /**
   * The division for this performance profile associate to
   */
  division?: WritableDivision;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The Contest's Metrics
   */
  metrics: ContestMetrics[];
  /**
   * The Number of participants in the contest
   */
  participantCount?: number;
  /**
   * The Contest's participants
   */
  participants?: UserReference[];
  /**
   * The Contest Prizes
   */
  prizes: ContestPrizes[];
  /**
   * The performance profile
   */
  profile?: ContestProfile;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The Contest status
   * Allowed values: Upcoming, Ongoing, Pending, RecentlyCompleted, Completed, Cancelled
   */
  status?: "Upcoming" | "Ongoing" | "Pending" | "RecentlyCompleted" | "Completed" | "Cancelled";
  /**
   * The Contest title
   */
  title: string;
  /**
   * The Contest Version
   */
  version?: number;
  /**
   * The Contest Winners
   */
  winners?: ContestWinners[];
  /**
   * The Contest winning criteria
   * Allowed values: HighestOverallScore, HighestOverallPercentOfGoal
   */
  winningCriteria: "HighestOverallScore" | "HighestOverallPercentOfGoal";
}

export interface CreateMetric {
  /**
   * The id of associated external metric definition
   */
  externalMetricDefinitionId?: string;
  /**
   * The id of associated metric definition
   */
  metricDefinitionId?: string;
  /**
   * The name of this metric
   */
  name: string;
  /**
   * Associated objective for this metric
   */
  objective?: CreateObjective;
  /**
   * Performance profile id of this metric
   */
  performanceProfileId?: string;
  /**
   * The precision of the metric, must be between 0 and 5
   */
  precision?: number;
  /**
   * The time unit in which the metric should be displayed -- this parameter is ignored when displaying non-time values
   * Allowed values: None, Seconds, Minutes, Hours
   */
  timeDisplayUnit?: "None" | "Seconds" | "Minutes" | "Hours";
}

export interface CreateObjective {
  /**
   * start date of the objective. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateStart?: string;
  /**
   * A flag for whether this objective is enabled for the related metric
   */
  enabled?: boolean;
  /**
   * The ids of associated evaluation form context, for Quality Evaluation Score metrics
   */
  evaluationFormContextIds?: string[];
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The initial direction to filter on
   * Allowed values: inbound, outbound
   */
  initialDirection?: "inbound" | "outbound";
  /**
   * A list of media types for the metric
   */
  mediaTypes?: string[];
  /**
   * A list of queue ids for the metric
   */
  queueIds?: string[];
  /**
   * The id of this objective's base template
   */
  templateId?: string;
  /**
   * A list of topic ids for detected topic metrics
   */
  topicIds?: string[];
  /**
   * A filter type for topic Ids. It's only used for objectives with topicIds. Default filter behavior is "or".
   * Allowed values: and, or
   */
  topicIdsFilterType?: "and" | "or";
  /**
   * Objective zone specifies min,max points and values for the associated metric
   */
  zones?: ObjectiveZone[];
}

export interface CreatePerformanceProfile {
  /**
   * The flag for active profiles
   */
  active: boolean;
  /**
   * Creation date for this performance profile. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * A description about this performance profile
   */
  description: string;
  /**
   * The associated division for this Performance Profile
   */
  division: WritableDivision;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The maximum rank size for the leaderboard. This counts the number of ranks can be retrieved in a leaderboard queries
   */
  maxLeaderboardRankSize: number;
  /**
   * The number of members in this performance profile
   * @readonly
   */
  memberCount?: number;
  /**
   * Order of the associated metrics. The list should contain valid ids for metrics
   * @readonly
   */
  metricOrders?: string[];
  /**
   * A name for this performance profile
   */
  name: string;
  /**
   * The reporting interval periods for this performance profile
   */
  reportingIntervals: ReportingInterval[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface DefaultObjective {
  /**
   * A flag for whether this objective is enabled for the related metric
   */
  enabled?: boolean;
  /**
   * The ids of associated evaluation form context, for Quality Evaluation Score metrics
   */
  evaluationFormContextIds?: string[];
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The initial direction to filter on
   * Allowed values: inbound, outbound
   */
  initialDirection?: "inbound" | "outbound";
  /**
   * A list of media types for the metric
   */
  mediaTypes?: string[];
  /**
   * A list of queues for the metric
   */
  queues?: AddressableEntityRef[];
  /**
   * The id of this objective's base template
   */
  templateId?: string;
  /**
   * A filter type for topic Ids. It's only used for objectives with topicIds. Default filter behavior is "or".
   * Allowed values: and, or
   */
  topicIdsFilterType?: "and" | "or";
  /**
   * A list of topic ids for detected topic metrics
   */
  topics?: AddressableEntityRef[];
  /**
   * Objective zone specifies min,max points and values for the associated metric
   */
  zones?: ObjectiveZone[];
}

export interface Division {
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

export interface DomainEntityRef {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface ExternalMetricDataItem {
  /**
   * The number of data points. The default value is 0 when type is Cumulative and the metric data already exists, otherwise 1. When total count reaches 0, the metric data will be deleted.
   */
  count?: number;
  /**
   * The date of the metric data. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateOccurred: string;
  /**
   * The ID of the external metric definition
   */
  metricId: string;
  /**
   * The type of the metric data. The default value is Total.
   * Allowed values: Total, Cumulative
   */
  type?: "Total" | "Cumulative";
  /**
   * The user main email used in user's GenesysCloud account. Must provide either userId or userEmail, but not both.
   */
  userEmail?: string;
  /**
   * The user ID. Must provide either userId or userEmail, but not both.
   */
  userId?: string;
  /**
   * The value of the metric data. When value is null, the metric data will be deleted.
   */
  value: number;
}

export interface ExternalMetricDataProcessedItem {
  /**
   * The number of data points. The default value is 0 when type is Cumulative and the metric data already exists, otherwise 1. When total count reaches 0, the metric data will be deleted.
   */
  count?: number;
  /**
   * The date of the metric data. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateOccurred: string;
  /**
   * The ID of the external metric definition
   */
  metricId: string;
  /**
   * The total number of data points.
   */
  totalCount?: number;
  /**
   * The total value of the metric data.
   */
  totalValue?: number;
  /**
   * The type of the metric data. The default value is Total.
   * Allowed values: Total, Cumulative
   */
  type?: "Total" | "Cumulative";
  /**
   * The user main email used in user's GenesysCloud account. Must provide either userId or userEmail, but not both.
   */
  userEmail?: string;
  /**
   * The user ID. Must provide either userId or userEmail, but not both.
   */
  userId?: string;
  /**
   * The value of the metric data. When value is null, the metric data will be deleted.
   */
  value: number;
}

export interface ExternalMetricDataUnprocessedItem {
  /**
   * The error code
   */
  code?: string;
  /**
   * The number of data points. The default value is 0 when type is Cumulative and the metric data already exists, otherwise 1. When total count reaches 0, the metric data will be deleted.
   */
  count?: number;
  /**
   * The date of the metric data. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateOccurred: string;
  /**
   * The error message
   */
  message?: string;
  /**
   * The ID of the external metric definition
   */
  metricId: string;
  /**
   * The type of the metric data. The default value is Total.
   * Allowed values: Total, Cumulative
   */
  type?: "Total" | "Cumulative";
  /**
   * The user main email used in user's GenesysCloud account. Must provide either userId or userEmail, but not both.
   */
  userEmail?: string;
  /**
   * The user ID. Must provide either userId or userEmail, but not both.
   */
  userId?: string;
  /**
   * The value of the metric data. When value is null, the metric data will be deleted.
   */
  value: number;
}

export interface ExternalMetricDataWriteRequest {
  /**
   * A list of external metric data items. A maximum of 100 items are allowed.
   */
  items: ExternalMetricDataItem[];
}

/**
 * External metric data write response
 */
export interface ExternalMetricDataWriteResponse {
  /**
   * The list of processed entities
   */
  processedEntities?: ExternalMetricDataProcessedItem[];
  /**
   * The list of unprocessed entities
   */
  unprocessedEntities?: ExternalMetricDataUnprocessedItem[];
}

export interface ExternalMetricDefinition {
  /**
   * The last date and time that the metric data was refreshed. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateLastRefreshed?: string;
  /**
   * The default objective type of the External Metric Definition
   * Allowed values: HigherIsBetter, LowerIsBetter, TargetArea
   */
  defaultObjectiveType?: "HigherIsBetter" | "LowerIsBetter" | "TargetArea";
  /**
   * True if the External Metric Definition is enabled
   */
  enabled?: boolean;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * True if the External Metric Definition is in use
   * @readonly
   */
  inUse?: boolean;
  /**
   * The name of the External Metric Definition
   */
  name?: string;
  /**
   * The decimal precision of the External Metric Definition
   */
  precision?: number;
  /**
   * The retention in months of the External Metric Definition
   */
  retentionMonths?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The unit of the External Metric Definition
   * Allowed values: Seconds, Percent, Number, Currency
   */
  unit?: "Seconds" | "Percent" | "Number" | "Currency";
  /**
   * The unit definition of the External Metric Definition
   */
  unitDefinition?: string;
}

export interface ExternalMetricDefinitionCreateRequest {
  /**
   * The default objective type of the External Metric Definition
   * Allowed values: HigherIsBetter, LowerIsBetter, TargetArea
   */
  defaultObjectiveType: "HigherIsBetter" | "LowerIsBetter" | "TargetArea";
  /**
   * True if the External Metric Definition is enabled
   */
  enabled: boolean;
  /**
   * The name of the External Metric Definition
   */
  name: string;
  /**
   * The decimal precision of the External Metric Definition. Must be at least 0 and at most 5
   * Minimum: 0
   * Maximum: 5
   */
  precision: number;
  /**
   * The unit of the External Metric Definition
   * Allowed values: Seconds, Percent, Number, Currency
   */
  unit: "Seconds" | "Percent" | "Number" | "Currency";
  /**
   * The unit definition of the External Metric Definition
   */
  unitDefinition?: string;
}

export interface ExternalMetricDefinitionListing {
  entities?: ExternalMetricDefinition[];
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

export interface ExternalMetricDefinitionUpdateRequest {
  /**
   * The default objective type of the External Metric Definition
   * Allowed values: HigherIsBetter, LowerIsBetter, TargetArea
   */
  defaultObjectiveType?: "HigherIsBetter" | "LowerIsBetter" | "TargetArea";
  /**
   * True if the External Metric Definition is enabled
   */
  enabled?: boolean;
  /**
   * The name of the External Metric Definition
   */
  name?: string;
  /**
   * The decimal precision of the External Metric Definition. Must be at least 0 and at most 5
   * Minimum: 0
   * Maximum: 5
   */
  precision?: number;
}

export interface GamificationContestPrizeImageUploadUrlRequest {
  /**
   * The size of the file to upload.
   */
  contentLength: number;
  /**
   * Content MD5 of the file to upload
   */
  contentMd5?: string;
  /**
   * The content type of the file to upload.
   * Allowed values: image/jpeg, image/jpg, image/png
   */
  contentType: "image/jpeg" | "image/jpg" | "image/png";
  /**
   * Name of the file to upload. It must not start with a dot and not end with a forward slash. Whitespace and the following characters are not allowed: \{^}%`]">[~<#|
   */
  fileName?: string;
  /**
   * Allowed values: AES256
   */
  serverSideEncryption?: "AES256";
  /**
   * The number of seconds the presigned URL is valid for (from 1 to 604800 seconds). If none provided, defaults to 600 seconds
   */
  signedUrlTimeoutSeconds?: number;
}

export interface GamificationStatus {
  /**
   * Automatic assignment of users to the default profile
   */
  automaticUserAssignment?: boolean;
  /**
   * Gamification start date. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateStart?: string;
  /**
   * Personal best aggregation starting date. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateStartPersonalBest?: string;
  /**
   * Gamification status of the organization.
   */
  isActive?: boolean;
}

export interface GetContestsEssentialsListing {
  entities?: ContestsEssentials[];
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

export interface GetMetricDefinitionsResponse {
  entities?: MetricDefinition[];
  selfUri?: string;
  total?: number;
}

export interface GetMetricResponse {
  entities?: Metric[];
  selfUri?: string;
  total?: number;
}

export interface GetMetricsResponse {
  entities?: Metrics[];
  selfUri?: string;
  total?: number;
}

export interface GetProfilesResponse {
  entities?: PerformanceProfile[];
  selfUri?: string;
  total?: number;
}

export interface GetTemplatesResponse {
  entities?: ObjectiveTemplate[];
  selfUri?: string;
  total?: number;
}

export interface InsightsAgentItem {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * This user's manager.
   */
  manager?: DomainEntityRef;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface InsightsAgents {
  /**
   * End workday used as the date range. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateEndWorkday?: string;
  /**
   * Start workday used as the date range. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateStartWorkday?: string;
  /**
   * The division
   */
  division?: DivisionReference;
  /**
   * The list of insights agents
   */
  entities?: InsightsAgentItem[];
  /**
   * Granularity
   * Allowed values: Daily, Weekly, Monthly
   */
  granularity?: "Daily" | "Weekly" | "Monthly";
  /**
   * The performance profile
   */
  performanceProfile?: AddressableEntityRef;
}

export interface InsightsDetails {
  /**
   * The comparative period work day date range
   */
  comparativePeriod?: WorkdayPeriod;
  /**
   * The division
   */
  division?: DivisionReference;
  /**
   * Granularity
   * Allowed values: Daily, Weekly, Monthly
   */
  granularity?: "Daily" | "Weekly" | "Monthly";
  /**
   * The list of insights data for each metric of the user
   */
  metricData?: InsightsDetailsMetricItem[];
  /**
   * Overall insights data of the user
   */
  overallData?: InsightsDetailsOverallItem;
  /**
   * The performance profile
   */
  performanceProfile?: AddressableEntityRef;
  /**
   * The primary period work day date range
   */
  primaryPeriod?: WorkdayPeriod;
  /**
   * The query user
   */
  user?: UserReference;
}

export interface InsightsDetailsMetricItem {
  /**
   * Insights data in the comparative period
   */
  comparativePeriod?: InsightsDetailsMetricPeriodPoints;
  /**
   * The gamification metric for the data
   */
  metric?: AddressableEntityRef;
  /**
   * Percent of goal change
   */
  percentOfGoalChange?: number;
  /**
   * Insights data in the primary period
   */
  primaryPeriod?: InsightsDetailsMetricPeriodPoints;
  /**
   * Value change
   */
  valueChange?: number;
}

export interface InsightsDetailsMetricPeriodPoints {
  /**
   * Number of data points
   */
  dataPointCount?: number;
  /**
   * Max possible points
   */
  maxPoints?: number;
  /**
   * Percentage of the goal
   */
  percentOfGoal?: number;
  /**
   * Points scored
   */
  points?: number;
  /**
   * The agent's rank in leader board for percentage on this metric
   */
  rankPercentagePoints?: number;
  /**
   * The agent's rank in leader board for points on this metric
   */
  rankTotalPoints?: number;
  /**
   * Average value
   */
  value?: number;
}

export interface InsightsDetailsOverallItem {
  /**
   * Insights data in the comparative period
   */
  comparativePeriod?: InsightsDetailsOverallPeriodPoints;
  /**
   * Percent of goal change
   */
  percentOfGoalChange?: number;
  /**
   * Insights data in the primary period
   */
  primaryPeriod?: InsightsDetailsOverallPeriodPoints;
}

export interface InsightsDetailsOverallPeriodPoints {
  /**
   * Number of data points
   */
  dataPointCount?: number;
  /**
   * Max possible points
   */
  maxPoints?: number;
  /**
   * Percentage of the goal
   */
  percentOfGoal?: number;
  /**
   * Points scored
   */
  points?: number;
  /**
   * The agent's rank in leader board for percentage on this metric
   */
  rankPercentagePoints?: number;
  /**
   * The agent's rank in leader board for points on this metric
   */
  rankTotalPoints?: number;
}

export interface InsightsRankings {
  /**
   * The comparative period work day date range
   */
  comparativePeriod?: WorkdayPeriod;
  /**
   * The division
   */
  division?: DivisionReference;
  /**
   * Granularity
   * Allowed values: Daily, Weekly, Monthly
   */
  granularity?: "Daily" | "Weekly" | "Monthly";
  /**
   * The leaders users
   */
  leaders?: InsightsSummaryUserItem[];
  /**
   * The performance profile
   */
  performanceProfile?: AddressableEntityRef;
  /**
   * The primary period work day date range
   */
  primaryPeriod?: WorkdayPeriod;
  /**
   * The trailing users
   */
  trailers?: InsightsSummaryUserItem[];
}

export interface InsightsSummary {
  /**
   * The comparative period work day date range
   */
  comparativePeriod?: WorkdayPeriod;
  /**
   * The division
   */
  division?: DivisionReference;
  entities?: InsightsSummaryUserItem[];
  /**
   * Granularity
   * Allowed values: Daily, Weekly, Monthly
   */
  granularity?: "Daily" | "Weekly" | "Monthly";
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  /**
   * The performance profile
   */
  performanceProfile?: AddressableEntityRef;
  /**
   * The primary period work day date range
   */
  primaryPeriod?: WorkdayPeriod;
  total?: number;
}

export interface InsightsSummaryMetricItem {
  /**
   * Insights data in the comparative period
   */
  comparativePeriod?: InsightsSummaryMetricPeriodPoints;
  /**
   * The gamification metric for the data
   */
  metric?: AddressableEntityRef;
  /**
   * Percent of goal change
   */
  percentOfGoalChange?: number;
  /**
   * Insights data in the primary period
   */
  primaryPeriod?: InsightsSummaryMetricPeriodPoints;
  /**
   * Value change
   */
  valueChange?: number;
}

export interface InsightsSummaryMetricPeriodPoints {
  /**
   * Number of data points
   */
  dataPointCount?: number;
  /**
   * Max possible points
   */
  maxPoints?: number;
  /**
   * Percentage of the goal
   */
  percentOfGoal?: number;
  /**
   * Points scored
   */
  points?: number;
  /**
   * Average value
   */
  value?: number;
}

export interface InsightsSummaryOverallItem {
  /**
   * Insights data in the comparative period
   */
  comparativePeriod?: InsightsSummaryOverallPeriodPoints;
  /**
   * Percent of goal change
   */
  percentOfGoalChange?: number;
  /**
   * Insights data in the primary period
   */
  primaryPeriod?: InsightsSummaryOverallPeriodPoints;
}

export interface InsightsSummaryOverallPeriodPoints {
  /**
   * Number of data points
   */
  dataPointCount?: number;
  /**
   * Max possible points
   */
  maxPoints?: number;
  /**
   * Percentage of the goal
   */
  percentOfGoal?: number;
  /**
   * Points scored
   */
  points?: number;
}

export interface InsightsSummaryUserItem {
  /**
   * The list of insights data for each metric of the user
   */
  metricData?: InsightsSummaryMetricItem[];
  /**
   * Overall insights data of the user
   */
  overallData?: InsightsSummaryOverallItem;
  /**
   * Ranking of the user
   */
  ranking?: number;
  /**
   * Queried user
   */
  user?: UserReference;
}

export interface InsightsTrend {
  /**
   * The comparative period work day date range
   */
  comparativePeriod?: WorkdayPeriod;
  /**
   * The division
   */
  division?: DivisionReference;
  /**
   * The list of insights trend for each metric
   */
  entities?: InsightsTrendMetricItem[];
  /**
   * Granularity
   * Allowed values: Daily, Weekly, Monthly
   */
  granularity?: "Daily" | "Weekly" | "Monthly";
  /**
   * The performance profile
   */
  performanceProfile?: AddressableEntityRef;
  /**
   * The primary period work day date range
   */
  primaryPeriod?: WorkdayPeriod;
  /**
   * The insights trend in total
   */
  total?: InsightsTrendTotalItem;
}

export interface InsightsTrendMetricItem {
  /**
   * The gamification metric for the trend
   */
  metric?: AddressableEntityRef;
  /**
   * Trends for the metric
   */
  trends?: InsightsTrends;
}

export interface InsightsTrendTotalItem {
  /**
   * Trends for the metric
   */
  trends?: InsightsTrends;
}

export interface InsightsTrends {
  /**
   * List of trend data in the comparative period
   */
  comparativePeriod?: TrendData[];
  /**
   * List of trend data in the primary period
   */
  primaryPeriod?: TrendData[];
}

export interface InvalidAssignment {
  /**
   * The reason for the invalid input for validation
   */
  message?: string;
  /**
   * Invalid user for validation
   */
  user?: UserReference;
}

export interface Leaderboard {
  /**
   * End workday used as the date range. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   * @readonly
   */
  dateEndWorkday?: string;
  /**
   * Start workday used as the date range. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   * @readonly
   */
  dateStartWorkday?: string;
  /**
   * The targeted division for this leaderboard
   * @readonly
   */
  division?: Division;
  /**
   * The list of leaders generated.
   * @readonly
   */
  leaders?: LeaderboardItem[];
  /**
   * The metric id if the leaderboard is about a specific metric
   * @readonly
   */
  metric?: AddressableEntityRef;
  /**
   * The targeted performance profile for the average points
   * @readonly
   */
  performanceProfile?: AddressableEntityRef;
  /**
   * The requesting user's rank
   * @readonly
   */
  userRank?: LeaderboardItem;
}

export interface LeaderboardItem {
  /**
   * The points collected by the user
   * @readonly
   */
  points?: number;
  /**
   * The rank of the user
   * @readonly
   */
  rank?: number;
  /**
   * The user object for this leaderboard rank
   * @readonly
   */
  user?: UserReference;
}

/**
 * The associated user reference as a member of a performance profile
 */
export interface Member {
  /**
   * The user's id
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface MemberListing {
  entities?: Member[];
}

export interface Metric {
  /**
   * The created date of this metric. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The unlinked workday for this metric if this metric was ever unlinked. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   * @readonly
   */
  dateUnlinked?: string;
  /**
   * The id of associated external metric definition
   */
  externalMetricDefinitionId?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The linked metric entity reference
   * @readonly
   */
  linkedMetric?: AddressableEntityRef;
  /**
   * The id of associated metric definition
   */
  metricDefinitionId?: string;
  /**
   * The name of this metric
   */
  name: string;
  /**
   * Associated objective for this metric
   */
  objective?: Objective;
  /**
   * Performance profile id of this metric
   */
  performanceProfileId?: string;
  /**
   * The precision of the metric, must be between 0 and 5
   * @readonly
   */
  precision?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The source performance profile when this metric is linked
   * @readonly
   */
  sourcePerformanceProfile?: PerformanceProfile;
  /**
   * The time unit in which the metric should be displayed -- this parameter is ignored when displaying non-time values
   * Allowed values: None, Seconds, Minutes, Hours
   */
  timeDisplayUnit?: "None" | "Seconds" | "Minutes" | "Hours";
}

export interface MetricDefinition {
  /**
   * A predefined default objective for this metric
   */
  defaultObjective?: DefaultObjective;
  /**
   * Metric names used as dividend
   */
  dividendMetrics?: string[];
  /**
   * Metric names used as divisor
   */
  divisorMetrics?: string[];
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Flag to indicate if this metricDefinition allows filter based on initial direction
   */
  initialDirectionFilteringAllowed?: boolean;
  /**
   * An optional field to specify if this metric definition is locked to certain template. e.g. punctuality
   */
  lockTemplateId?: string;
  /**
   * Flag to indicate if this metricDefinition allows filter based on media types
   */
  mediaTypeFilteringAllowed?: boolean;
  name?: string;
  /**
   * Flag to indicate if this metricDefinition allows filter based on queues
   */
  queueFilteringAllowed?: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * An alternate name for this metric definition, often abbreviation
   */
  shortName?: string;
  /**
   * The type of associated metric unit
   * Allowed values: None, Percent, Currency, Seconds, Number, AttendanceStatus, Unit
   */
  unitType?: "None" | "Percent" | "Currency" | "Seconds" | "Number" | "AttendanceStatus" | "Unit";
}

export interface MetricValueTrendAverage {
  /**
   * The targeted end workday. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   * @readonly
   */
  dateEndWorkday?: string;
  /**
   * The targeted reference workday. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   * @readonly
   */
  dateReferenceWorkday?: string;
  /**
   * The targeted start workday. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   * @readonly
   */
  dateStartWorkday?: string;
  /**
   * The targeted division for the metrics
   * @readonly
   */
  division?: Division;
  /**
   * The targeted performance profile for the average points
   * @readonly
   */
  metric?: AddressableEntityRef;
  /**
   * The targeted performance profile for the average points
   * @readonly
   */
  performanceProfile?: AddressableEntityRef;
  /**
   * The metric value trend and average
   * @readonly
   */
  result?: WorkdayValuesMetricItem;
  /**
   * The time zone used for aggregating metric values
   * @readonly
   */
  timezone?: string;
  /**
   * The targeted user for the metrics
   * @readonly
   */
  user?: UserReference;
}

export interface Metrics {
  /**
   * The created date of this metric. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The unlinked workday for this metric if this metric was ever unlinked. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   * @readonly
   */
  dateUnlinked?: string;
  /**
   * A flag for whether this metric is enabled for a performance profile
   */
  enabled?: boolean;
  /**
   * The id of associated external metric definition
   */
  externalMetricDefinitionId?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The linked metric entity reference
   * @readonly
   */
  linkedMetric?: AddressableEntityRef;
  /**
   * Achievable maximum points for this metric
   */
  maxPoints?: number;
  /**
   * The id of associated metric definition
   */
  metricDefinitionId?: string;
  /**
   * The name of associated metric definition
   */
  metricDefinitionName?: string;
  name?: string;
  /**
   * The order of metric within a performance profile
   */
  order?: number;
  /**
   * Performance profile id of this metric
   */
  performanceProfileId?: string;
  /**
   * Precision of linked external metric
   * @readonly
   */
  precision?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The source performance profile when this metric is linked
   * @readonly
   */
  sourcePerformanceProfile?: PerformanceProfile;
  /**
   * The name of associated objective template
   */
  templateName?: string;
  /**
   * The time unit in which the metric should be displayed -- this parameter is ignored when displaying non-time values
   * Allowed values: None, Seconds, Minutes, Hours
   */
  timeDisplayUnit?: "None" | "Seconds" | "Minutes" | "Hours";
  /**
   * Unit definition of linked external metric
   * @readonly
   */
  unitDefinition?: string;
  /**
   * Corresponding unit type for this metric
   * Allowed values: None, Percent, Currency, Seconds, Number, AttendanceStatus, Unit
   */
  unitType?: "None" | "Percent" | "Currency" | "Seconds" | "Number" | "AttendanceStatus" | "Unit";
}

export interface Objective {
  /**
   * start date of the objective. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateStart?: string;
  /**
   * A flag for whether this objective is enabled for the related metric
   */
  enabled?: boolean;
  /**
   * The ids of associated evaluation form context, for Quality Evaluation Score metrics
   */
  evaluationFormContextIds?: string[];
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The initial direction to filter on
   * Allowed values: inbound, outbound
   */
  initialDirection?: "inbound" | "outbound";
  /**
   * A list of media types for the metric
   */
  mediaTypes?: string[];
  /**
   * A list of queues for the metric
   */
  queues?: AddressableEntityRef[];
  /**
   * The id of this objective's base template
   */
  templateId?: string;
  /**
   * A filter type for topic Ids. It's only used for objectives with topicIds. Default filter behavior is "or".
   * Allowed values: and, or
   */
  topicIdsFilterType?: "and" | "or";
  /**
   * A list of topic ids for detected topic metrics
   */
  topics?: AddressableEntityRef[];
  /**
   * Objective zone specifies min,max points and values for the associated metric
   */
  zones?: ObjectiveZone[];
}

export interface ObjectiveTemplate {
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
  zones?: ObjectiveZone[];
}

export interface ObjectiveZone {
  /**
   * direction type
   * Allowed values: Up, Down, Flat
   */
  directionType: "Up" | "Down" | "Flat";
  /**
   * label
   */
  label: string;
  /**
   * lower limit points
   */
  lowerLimitPoints: number;
  /**
   * lower limit value
   */
  lowerLimitValue?: number;
  /**
   * upper limit points
   */
  upperLimitPoints: number;
  /**
   * upper limit value
   */
  upperLimitValue?: number;
  /**
   * zone type
   * Allowed values: Good, Target, Great, Out
   */
  zoneType: "Good" | "Target" | "Great" | "Out";
}

export interface OtherProfileAssignment {
  /**
   * The current performance profile that this user belongs to
   */
  currentProfile?: DomainEntityRef;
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

export interface OverallBestPoints {
  /**
   * List of gamification best point items
   * @readonly
   */
  bestPoints?: OverallBestPointsItem[];
  /**
   * The requested division
   * @readonly
   */
  division?: Division;
  /**
   * The targeted performance profile for the average points
   * @readonly
   */
  performanceProfile?: AddressableEntityRef;
}

export interface OverallBestPointsItem {
  /**
   * The count of the user IDs in the list
   * @readonly
   */
  count?: number;
  /**
   * End workday of the best points aggregation interval. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   * @readonly
   */
  dateEndWorkday?: string;
  /**
   * Start workday of the best points aggregation interval. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   * @readonly
   */
  dateStartWorkday?: string;
  /**
   * Best points aggregation interval granularity
   * Allowed values: Daily, Weekly, Monthly
   * @readonly
   */
  granularityType?: "Daily" | "Weekly" | "Monthly";
  /**
   * Gamification points
   * @readonly
   */
  points?: number;
  /**
   * List of associated users with the equal points.
   * @readonly
   */
  users?: UserReference[];
}

export interface PerformanceProfile {
  /**
   * The flag for active profiles
   * @readonly
   */
  active?: boolean;
  /**
   * Creation date for this performance profile. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * A description about this performance profile
   */
  description: string;
  /**
   * The division for this performance profile associate to
   * @readonly
   */
  division?: Division;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The maximum rank size for the leaderboard. This counts the number of ranks can be retrieved in a leaderboard queries
   */
  maxLeaderboardRankSize?: number;
  /**
   * The number of members in this performance profile
   * @readonly
   */
  memberCount?: number;
  /**
   * Order of the associated metrics. The list should contain valid ids for metrics
   */
  metricOrders: string[];
  /**
   * A name for this performance profile
   */
  name: string;
  /**
   * The reporting interval periods for this performance profile
   */
  reportingIntervals?: ReportingInterval[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface PrizeImages {
  /**
   * The Contest Prize image url
   * @readonly
   */
  imageUrl?: string;
}

export interface ProfileWithDateRange {
  /**
   * End workday used as the date range. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateEndWorkday?: string;
  /**
   * Start workday used as the date range. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateStartWorkday?: string;
  /**
   * The division to which this entity belongs.
   */
  division?: Division;
  /**
   * Profile ID
   */
  id?: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface PunctualityEvent {
  /**
   * The activity code
   * @readonly
   */
  activityCode?: string;
  /**
   * The ID of the activity code associated with this activity
   * @readonly
   */
  activityCodeId?: string;
  /**
   * The activity color
   * @readonly
   */
  activityColor?: string;
  /**
   * The activity name
   * @readonly
   */
  activityName?: string;
  bullseye?: boolean;
  /**
   * The category for the activity
   * @readonly
   */
  category?: string;
  /**
   * The scheduled activity start time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateScheduleStart?: string;
  /**
   * The time the user started the activity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateStart?: string;
  /**
   * Difference between this activity and the last activity in seconds
   * @readonly
   */
  delta?: number;
  /**
   * The description of the activity
   * @readonly
   */
  description?: string;
  /**
   * The length of the activity in minutes
   * @readonly
   */
  lengthMinutes?: number;
  /**
   * The points earned for this activity
   * @readonly
   */
  points?: number;
}

export interface QualityEvaluationScoreItem {
  /**
   * The date of conversation. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  conversationDate?: string;
  /**
   * The end date of conversation. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  conversationEndDate?: string;
  /**
   * The id of conversation
   * @readonly
   */
  conversationId?: string;
  /**
   * The id of evaluation
   * @readonly
   */
  evaluationId?: string;
  /**
   * The quality score of evaluation as a percentage
   * @readonly
   */
  evaluationScore?: number;
  /**
   * The name of form
   * @readonly
   */
  formName?: string;
  /**
   * The maximum Gamification points a user may earn for this metric
   * @readonly
   */
  maxPoints?: number;
  /**
   * A list of media types for the metric
   */
  mediaTypes?: string[];
  /**
   * Gamification points earned for this metric
   * @readonly
   */
  points?: number;
}

export interface ReportingInterval {
  /**
   * The granularity of the reporting interval period
   * Allowed values: Day, Week, Month
   */
  intervalType: "Day" | "Week" | "Month";
  /**
   * The value of the reporting interval period for a given interval type
   */
  intervalValue: number;
}

export interface SingleWorkdayAveragePoints {
  /**
   * The average points per agent earned within the division
   * @readonly
   */
  averagePoints?: number;
  /**
   * Queried target workday. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   * @readonly
   */
  dateWorkday?: string;
  /**
   * The targeted division for the average points
   * @readonly
   */
  division?: Division;
  /**
   * The targeted performance profile for the average points
   * @readonly
   */
  performanceProfile?: AddressableEntityRef;
}

export interface SingleWorkdayAverageValues {
  /**
   * The targeted workday for average value query. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   * @readonly
   */
  dateWorkday?: string;
  /**
   * The targeted division for the metrics
   * @readonly
   */
  division?: Division;
  /**
   * The targeted performance profile for the average points
   * @readonly
   */
  performanceProfile?: AddressableEntityRef;
  /**
   * The metric value averages
   * @readonly
   */
  results?: WorkdayValuesMetricItem[];
  /**
   * The time zone used for aggregating metric values
   * @readonly
   */
  timezone?: string;
  /**
   * The targeted user for the metrics
   * @readonly
   */
  user?: UserReference;
}

export interface TargetPerformanceProfile {
  /**
   * The target destination performanceProfileId for the linked metric.
   */
  targetPerformanceProfileId: string;
}

export interface TrendData {
  /**
   * Average metric value
   */
  averageValue?: number;
  /**
   * End workday used as the date range. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateEndWorkday?: string;
  /**
   * Start workday used as the date range. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateStartWorkday?: string;
  /**
   * Percent of goal
   */
  percentOfGoal?: number;
}

export interface UploadUrlResponse {
  /**
   * Required headers when uploading a file through PUT request to the URL
   * @readonly
   */
  headers?: Record<string, string>;
  /**
   * Key that identifies the file in the storage including the file name
   * @readonly
   */
  uploadKey?: string;
  /**
   * Presigned URL to PUT the file to
   * @readonly
   */
  url?: string;
}

export interface UserBestPoints {
  /**
   * List of best point for the requested user
   * @readonly
   */
  bestPoints?: UserBestPointsItem[];
  /**
   * The requested user for the best points
   * @readonly
   */
  user?: UserReference;
}

export interface UserBestPointsItem {
  /**
   * End workday of the best points aggregation interval. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   * @readonly
   */
  dateEndWorkday?: string;
  /**
   * Start workday of the best points aggregation interval. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   * @readonly
   */
  dateStartWorkday?: string;
  /**
   * Best points aggregation interval granularity
   * Allowed values: Daily, Weekly, Monthly
   * @readonly
   */
  granularityType?: "Daily" | "Weekly" | "Monthly";
  /**
   * Gamification points
   * @readonly
   */
  points?: number;
  /**
   * The rank of this user
   * @readonly
   */
  rank?: number;
}

export interface UserInsightsTrend {
  /**
   * The comparative period work day date range
   */
  comparativePeriod?: WorkdayPeriod;
  /**
   * The division
   */
  division?: DivisionReference;
  /**
   * The list of insights trend for each metric
   */
  entities?: UserInsightsTrendMetricItem[];
  /**
   * Granularity
   * Allowed values: Daily, Weekly, Monthly
   */
  granularity?: "Daily" | "Weekly" | "Monthly";
  /**
   * The performance profile
   */
  performanceProfile?: AddressableEntityRef;
  /**
   * The primary period work day date range
   */
  primaryPeriod?: WorkdayPeriod;
  /**
   * The insights trend in total
   */
  total?: UserInsightsTrendTotalItem;
  /**
   * The query user
   */
  user?: UserReference;
}

export interface UserInsightsTrendMetricItem {
  /**
   * The gamification metric for the trend
   */
  metric?: AddressableEntityRef;
  /**
   * Trends for the metric
   */
  trends?: UserInsightsTrends;
}

export interface UserInsightsTrendTotalItem {
  /**
   * Trends for the metric
   */
  trends?: UserInsightsTrends;
}

export interface UserInsightsTrends {
  /**
   * List of trend data in the comparative period
   */
  comparativePeriod?: UserTrendData[];
  /**
   * List of trend data in the primary period
   */
  primaryPeriod?: UserTrendData[];
}

export interface UserProfilesInDateRange {
  /**
   * End workday used as the date range. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateEndWorkday?: string;
  /**
   * Start workday used as the date range. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateStartWorkday?: string;
  /**
   * The list of profiles of the agent
   */
  profiles?: ProfileWithDateRange[];
  /**
   * The query agent
   */
  user?: UserReference;
}

export interface UserProfilesInDateRangeRequest {
  /**
   * End work day in ISO-8601 format used in the date range.
   */
  endWorkday: string;
  /**
   * Start work day in ISO-8601 format used in the date range.
   */
  startWorkday: string;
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

export interface UserTrendData {
  /**
   * Average metric value
   */
  averageValue?: number;
  /**
   * End workday used as the date range. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateEndWorkday?: string;
  /**
   * Start workday used as the date range. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateStartWorkday?: string;
  /**
   * Percent of goal
   */
  percentOfGoal?: number;
  /**
   * Rank, ordered by percentage of points
   */
  rankPercentagePoints?: number;
  /**
   * Rank, ordered by total points
   */
  rankTotalPoints?: number;
}

export interface ValidateAssignUsers {
  /**
   * List of user ids to assign to a performance profile
   */
  membersToAssign: string[];
}

export interface WorkdayMetric {
  /**
   * The id of the business unit associated with this metric, only returned for metrics with punctuality events
   * @readonly
   */
  businessUnitId?: string;
  /**
   * List of evaluations for quality evaluation score metrics
   * @readonly
   */
  evaluationDetails?: QualityEvaluationScoreItem[];
  /**
   * The maximum Gamification points a user may earn for this metric
   * @readonly
   */
  maxPoints?: number;
  /**
   * Gamification metric
   * @readonly
   */
  metric?: Metric;
  /**
   * Current objective for this metric
   * @readonly
   */
  objective?: Objective;
  /**
   * Gamification points earned for this metric
   * @readonly
   */
  points?: number;
  /**
   * List of schedule activity events for punctuality metrics
   * @readonly
   */
  punctualityEvents?: PunctualityEvent[];
  /**
   * Value of this metric
   * @readonly
   */
  value?: number;
}

export interface WorkdayMetricListing {
  entities?: WorkdayMetric[];
}

export interface WorkdayPeriod {
  /**
   * End workday used as the date range. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateEndWorkday?: string;
  /**
   * Start workday used as the date range. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateStartWorkday?: string;
}

export interface WorkdayPointsTrend {
  /**
   * The total average points
   * @readonly
   */
  averagePoints?: number;
  /**
   * The end workday for the query range for the gamification points trend. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   * @readonly
   */
  dateEndWorkday?: string;
  /**
   * The start workday for the query range for the gamification points trend. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   * @readonly
   */
  dateStartWorkday?: string;
  /**
   * Aggregated for same day comparison
   * Allowed values: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday
   * @readonly
   */
  dayOfWeek?: "Sunday" | "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday";
  /**
   * Daily points trends
   * @readonly
   */
  trend?: WorkdayPointsTrendItem[];
  /**
   * The targeted user for the query
   * @readonly
   */
  user?: UserReference;
}

export interface WorkdayPointsTrendItem {
  /**
   * workday date for the points trend. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   * @readonly
   */
  dateWorkday?: string;
  /**
   * workday points for the date
   * @readonly
   */
  points?: number;
}

export interface WorkdayValuesMetricItem {
  /**
   * The average value of the metric
   * @readonly
   */
  average?: number;
  /**
   * Gamification metric for the average and the trend
   * @readonly
   */
  metric?: AddressableEntityRef;
  /**
   * Gamification metric definition for the average and the trend
   * @readonly
   */
  metricDefinition?: DomainEntityRef;
  /**
   * The metric value trend
   * @readonly
   */
  trend?: WorkdayValuesTrendItem[];
  /**
   * The unit type of the metric value
   * Allowed values: None, Percent, Currency, Seconds, Number, AttendanceStatus, Unit
   * @readonly
   */
  unitType?: "None" | "Percent" | "Currency" | "Seconds" | "Number" | "AttendanceStatus" | "Unit";
}

export interface WorkdayValuesTrend {
  /**
   * The end workday for the query range for the metric value trend. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   * @readonly
   */
  dateEndWorkday?: string;
  /**
   * The reference workday used to determine the metric definition. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   * @readonly
   */
  dateReferenceWorkday?: string;
  /**
   * The start workday for the query range for the metric value trend. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   * @readonly
   */
  dateStartWorkday?: string;
  /**
   * The targeted division for the query
   * @readonly
   */
  division?: Division;
  /**
   * The targeted metric for the average points
   * @readonly
   */
  metric?: AddressableEntityRef;
  /**
   * The targeted performance profile for the average points
   * @readonly
   */
  performanceProfile?: AddressableEntityRef;
  /**
   * The metric value trends
   * @readonly
   */
  results?: WorkdayValuesMetricItem[];
  /**
   * The time zone used for aggregating metric values
   * @readonly
   */
  timezone?: string;
  /**
   * The targeted user for the query
   * @readonly
   */
  user?: UserReference;
}

export interface WorkdayValuesTrendItem {
  /**
   * The workday for the metric value. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   * @readonly
   */
  dateWorkday?: string;
  /**
   * The metric value
   * @readonly
   */
  value?: number;
}

export interface WritableDivision {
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

/** Options for {@link deleteEmployeeperformanceExternalmetricsDefinition}. */
export interface deleteEmployeeperformanceExternalmetricsDefinitionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteEmployeeperformanceExternalmetricsDefinition calls the DELETE /api/v2/employeeperformance/externalmetrics/definitions/{metricId} endpoint. Delete an External Metric Definition
 */
export declare function deleteEmployeeperformanceExternalmetricsDefinition(
  client: GenesysPKCEClient,
  metricId: string,
  options?: deleteEmployeeperformanceExternalmetricsDefinitionOptions
): Promise<void>;

/** Options for {@link deleteGamificationContest}. */
export interface deleteGamificationContestOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteGamificationContest calls the DELETE /api/v2/gamification/contests/{contestId} endpoint. Delete a Contest by Id
 */
export declare function deleteGamificationContest(
  client: GenesysPKCEClient,
  contestId: string,
  options?: deleteGamificationContestOptions
): Promise<void>;

/** Options for {@link getEmployeeperformanceExternalmetricsDefinition}. */
export interface getEmployeeperformanceExternalmetricsDefinitionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getEmployeeperformanceExternalmetricsDefinition calls the GET /api/v2/employeeperformance/externalmetrics/definitions/{metricId} endpoint. Get an External Metric Definition
 */
export declare function getEmployeeperformanceExternalmetricsDefinition(
  client: GenesysPKCEClient,
  metricId: string,
  options?: getEmployeeperformanceExternalmetricsDefinitionOptions
): Promise<ExternalMetricDefinition>;

/** Options for {@link getEmployeeperformanceExternalmetricsDefinitions}. */
export interface getEmployeeperformanceExternalmetricsDefinitionsOptions {
  /**
   * Page size
   * Default: 25
   */
  pageSize?: number;
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getEmployeeperformanceExternalmetricsDefinitions calls the GET /api/v2/employeeperformance/externalmetrics/definitions endpoint. Get a list of External Metric Definitions of an organization, sorted by name in ascending order
 */
export declare function getEmployeeperformanceExternalmetricsDefinitions(
  client: GenesysPKCEClient,
  options?: getEmployeeperformanceExternalmetricsDefinitionsOptions
): Promise<ExternalMetricDefinitionListing>;

/**
 * getEmployeeperformanceExternalmetricsDefinitionsAllPages calls the GET /api/v2/employeeperformance/externalmetrics/definitions endpoint for every page and returns all entities. Get a list of External Metric Definitions of an organization, sorted by name in ascending order
 */
export declare function getEmployeeperformanceExternalmetricsDefinitionsAllPages(
  client: GenesysPKCEClient,
  options?: getEmployeeperformanceExternalmetricsDefinitionsOptions
): Promise<ExternalMetricDefinition[]>;

/** Options for {@link getGamificationContest}. */
export interface getGamificationContestOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationContest calls the GET /api/v2/gamification/contests/{contestId} endpoint. Get a Contest by Id
 */
export declare function getGamificationContest(
  client: GenesysPKCEClient,
  contestId: string,
  options?: getGamificationContestOptions
): Promise<ContestsResponse>;

/** Options for {@link getGamificationContestAgentsScores}. */
export interface getGamificationContestAgentsScoresOptions {
  /**
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Default: 25
   */
  pageSize?: number;
  /**
   * Target querying workday. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  workday?: string;
  /**
   * Desired response results
   * Allowed values: All, TopAndBottom
   * Default: All
   */
  returnsView?: "All" | "TopAndBottom";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationContestAgentsScores calls the GET /api/v2/gamification/contests/{contestId}/agents/scores endpoint. Get Contest Scores (Admin)
 */
export declare function getGamificationContestAgentsScores(
  client: GenesysPKCEClient,
  contestId: string,
  options?: getGamificationContestAgentsScoresOptions
): Promise<ContestScoresAgentsPagedList>;

/**
 * getGamificationContestAgentsScoresAllPages calls the GET /api/v2/gamification/contests/{contestId}/agents/scores endpoint for every page and returns all entities. Get Contest Scores (Admin)
 */
export declare function getGamificationContestAgentsScoresAllPages(
  client: GenesysPKCEClient,
  contestId: string,
  options?: getGamificationContestAgentsScoresOptions
): Promise<ContestScoresAgents[]>;

/** Options for {@link getGamificationContestAgentsScoresMe}. */
export interface getGamificationContestAgentsScoresMeOptions {
  /**
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Default: 25
   */
  pageSize?: number;
  /**
   * Target querying workday. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  workday?: string;
  /**
   * Desired response results (Supervisor Only)
   * Allowed values: All, TopAndBottom
   * Default: All
   */
  returnsView?: "All" | "TopAndBottom";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationContestAgentsScoresMe calls the GET /api/v2/gamification/contests/{contestId}/agents/scores/me endpoint. Get Contest Scores for the requesting Agent/Supervisor
 */
export declare function getGamificationContestAgentsScoresMe(
  client: GenesysPKCEClient,
  contestId: string,
  options?: getGamificationContestAgentsScoresMeOptions
): Promise<ContestScoresAgentsPagedList>;

/**
 * getGamificationContestAgentsScoresMeAllPages calls the GET /api/v2/gamification/contests/{contestId}/agents/scores/me endpoint for every page and returns all entities. Get Contest Scores for the requesting Agent/Supervisor
 */
export declare function getGamificationContestAgentsScoresMeAllPages(
  client: GenesysPKCEClient,
  contestId: string,
  options?: getGamificationContestAgentsScoresMeOptions
): Promise<ContestScoresAgents[]>;

/** Options for {@link getGamificationContestAgentsScoresTrends}. */
export interface getGamificationContestAgentsScoresTrendsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationContestAgentsScoresTrends calls the GET /api/v2/gamification/contests/{contestId}/agents/scores/trends endpoint. Get a Contest Score Trend (Average Trend)
 */
export declare function getGamificationContestAgentsScoresTrends(
  client: GenesysPKCEClient,
  contestId: string,
  options?: getGamificationContestAgentsScoresTrendsOptions
): Promise<ContestScoresGroupTrendList>;

/** Options for {@link getGamificationContestAgentsScoresTrendsMe}. */
export interface getGamificationContestAgentsScoresTrendsMeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationContestAgentsScoresTrendsMe calls the GET /api/v2/gamification/contests/{contestId}/agents/scores/trends/me endpoint. Get a Contest Score Trend for the requesting Agent
 */
export declare function getGamificationContestAgentsScoresTrendsMe(
  client: GenesysPKCEClient,
  contestId: string,
  options?: getGamificationContestAgentsScoresTrendsMeOptions
): Promise<ContestScoresAgentTrendList>;

/** Options for {@link getGamificationContestPrizeimage}. */
export interface getGamificationContestPrizeimageOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationContestPrizeimage calls the GET /api/v2/gamification/contests/{contestId}/prizeimages/{prizeImageId} endpoint. Get a Contest Prize Image by Id
 */
export declare function getGamificationContestPrizeimage(
  client: GenesysPKCEClient,
  contestId: string,
  prizeImageId: string,
  options?: getGamificationContestPrizeimageOptions
): Promise<PrizeImages>;

/** Options for {@link getGamificationContests}. */
export interface getGamificationContestsOptions {
  /**
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Default: 25
   */
  pageSize?: number;
  /**
   * Start date for the query. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateStart?: string;
  /**
   * End date for the query. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateEnd?: string;
  /**
   * Allowed values: Upcoming, Ongoing, Pending, RecentlyCompleted, Completed, Cancelled
   */
  status?: ("Upcoming" | "Ongoing" | "Pending" | "RecentlyCompleted" | "Completed" | "Cancelled")[];
  /**
   * Allowed values: title, dateStart, dateEnd, dateFinalized, status, profile, participantCount
   * Default: dateStart
   */
  sortBy?: "title" | "dateStart" | "dateEnd" | "dateFinalized" | "status" | "profile" | "participantCount";
  /**
   * Allowed values: asc, desc
   * Default: desc
   */
  sortOrder?: "asc" | "desc";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationContests calls the GET /api/v2/gamification/contests endpoint. Get a List of Contests (Admin)
 */
export declare function getGamificationContests(
  client: GenesysPKCEClient,
  options?: getGamificationContestsOptions
): Promise<GetContestsEssentialsListing>;

/**
 * getGamificationContestsAllPages calls the GET /api/v2/gamification/contests endpoint for every page and returns all entities. Get a List of Contests (Admin)
 */
export declare function getGamificationContestsAllPages(
  client: GenesysPKCEClient,
  options?: getGamificationContestsOptions
): Promise<ContestsEssentials[]>;

/** Options for {@link getGamificationContestsMe}. */
export interface getGamificationContestsMeOptions {
  /**
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Default: 25
   */
  pageSize?: number;
  /**
   * Start date for the query. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateStart?: string;
  /**
   * End date for the query. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateEnd?: string;
  /**
   * Allowed values: Upcoming, Ongoing, Pending, RecentlyCompleted, Completed, Cancelled
   */
  status?: ("Upcoming" | "Ongoing" | "Pending" | "RecentlyCompleted" | "Completed" | "Cancelled")[];
  /**
   * Allowed values: title, dateStart, dateEnd, dateFinalized, status, profile, participantCount
   * Default: dateStart
   */
  sortBy?: "title" | "dateStart" | "dateEnd" | "dateFinalized" | "status" | "profile" | "participantCount";
  /**
   * Allowed values: asc, desc
   * Default: desc
   */
  sortOrder?: "asc" | "desc";
  /**
   * Allowed values: participant, creator
   * Default: participant
   */
  view?: "participant" | "creator";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationContestsMe calls the GET /api/v2/gamification/contests/me endpoint. Get a List of Contests (Agent/Supervisor)
 */
export declare function getGamificationContestsMe(
  client: GenesysPKCEClient,
  options?: getGamificationContestsMeOptions
): Promise<GetContestsEssentialsListing>;

/**
 * getGamificationContestsMeAllPages calls the GET /api/v2/gamification/contests/me endpoint for every page and returns all entities. Get a List of Contests (Agent/Supervisor)
 */
export declare function getGamificationContestsMeAllPages(
  client: GenesysPKCEClient,
  options?: getGamificationContestsMeOptions
): Promise<ContestsEssentials[]>;

/** Options for {@link getGamificationInsights}. */
export interface getGamificationInsightsOptions {
  /**
   * Page size
   * Default: 25
   */
  pageSize?: number;
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Sort key
   * Allowed values: percentOfGoal, percentOfGoalChange, overallPercentOfGoal, overallPercentOfGoalChange, value, valueChange
   */
  sortKey?: "percentOfGoal" | "percentOfGoalChange" | "overallPercentOfGoal" | "overallPercentOfGoalChange" | "value" | "valueChange";
  /**
   * Sort Metric Id
   */
  sortMetricId?: string;
  /**
   * Sort order
   * Allowed values: asc, desc
   * Default: asc
   */
  sortOrder?: "asc" | "desc";
  /**
   * A list of up to 100 comma-separated user Ids
   */
  userIds?: string;
  /**
   * The reportsTo used by ABAC policies.
   */
  reportsTo?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationInsights calls the GET /api/v2/gamification/insights endpoint. Get insights summary
 */
export declare function getGamificationInsights(
  client: GenesysPKCEClient,
  filterType: "PerformanceProfile" | "Division",
  filterId: string,
  granularity: "Weekly" | "Monthly",
  comparativePeriodStartWorkday: string,
  primaryPeriodStartWorkday: string,
  options?: getGamificationInsightsOptions
): Promise<InsightsSummary>;

/**
 * getGamificationInsightsAllPages calls the GET /api/v2/gamification/insights endpoint for every page and returns all entities. Get insights summary
 */
export declare function getGamificationInsightsAllPages(
  client: GenesysPKCEClient,
  filterType: "PerformanceProfile" | "Division",
  filterId: string,
  granularity: "Weekly" | "Monthly",
  comparativePeriodStartWorkday: string,
  primaryPeriodStartWorkday: string,
  options?: getGamificationInsightsOptions
): Promise<InsightsSummaryUserItem[]>;

/** Options for {@link getGamificationInsightsDetails}. */
export interface getGamificationInsightsDetailsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationInsightsDetails calls the GET /api/v2/gamification/insights/details endpoint. Get insights details for the current user
 */
export declare function getGamificationInsightsDetails(
  client: GenesysPKCEClient,
  filterType: "PerformanceProfile" | "Division",
  filterId: string,
  granularity: "Weekly" | "Monthly",
  comparativePeriodStartWorkday: string,
  primaryPeriodStartWorkday: string,
  options?: getGamificationInsightsDetailsOptions
): Promise<InsightsDetails>;

/** Options for {@link getGamificationInsightsGroupsTrends}. */
export interface getGamificationInsightsGroupsTrendsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationInsightsGroupsTrends calls the GET /api/v2/gamification/insights/groups/trends endpoint. Get insights overall trend for the current user
 */
export declare function getGamificationInsightsGroupsTrends(
  client: GenesysPKCEClient,
  filterType: "PerformanceProfile" | "Division",
  filterId: string,
  granularity: "Daily" | "Weekly" | "Monthly",
  comparativePeriodStartWorkday: string,
  comparativePeriodEndWorkday: string,
  primaryPeriodStartWorkday: string,
  primaryPeriodEndWorkday: string,
  options?: getGamificationInsightsGroupsTrendsOptions
): Promise<InsightsTrend>;

/** Options for {@link getGamificationInsightsGroupsTrendsAll}. */
export interface getGamificationInsightsGroupsTrendsAllOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationInsightsGroupsTrendsAll calls the GET /api/v2/gamification/insights/groups/trends/all endpoint. Get insights overall trend
 */
export declare function getGamificationInsightsGroupsTrendsAll(
  client: GenesysPKCEClient,
  filterType: "PerformanceProfile" | "Division",
  filterId: string,
  granularity: "Daily" | "Weekly" | "Monthly",
  comparativePeriodStartWorkday: string,
  comparativePeriodEndWorkday: string,
  primaryPeriodStartWorkday: string,
  primaryPeriodEndWorkday: string,
  options?: getGamificationInsightsGroupsTrendsAllOptions
): Promise<InsightsTrend>;

/** Options for {@link getGamificationInsightsManagers}. */
export interface getGamificationInsightsManagersOptions {
  /**
   * Page size
   * Default: 100
   */
  pageSize?: number;
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationInsightsManagers calls the GET /api/v2/gamification/insights/managers endpoint. Query managers in a profile during a period of time
 */
export declare function getGamificationInsightsManagers(
  client: GenesysPKCEClient,
  filterType: "PerformanceProfile" | "Division",
  filterId: string,
  granularity: "Weekly" | "Monthly",
  startWorkday: string,
  options?: getGamificationInsightsManagersOptions
): Promise<InsightsAgents>;

/** Options for {@link getGamificationInsightsMembers}. */
export interface getGamificationInsightsMembersOptions {
  /**
   * The reportsTo used by ABAC policies.
   */
  reportsTo?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationInsightsMembers calls the GET /api/v2/gamification/insights/members endpoint. Query users in a profile during a period of time
 */
export declare function getGamificationInsightsMembers(
  client: GenesysPKCEClient,
  filterType: "PerformanceProfile" | "Division",
  filterId: string,
  granularity: "Weekly" | "Monthly",
  startWorkday: string,
  options?: getGamificationInsightsMembersOptions
): Promise<InsightsAgents>;

/** Options for {@link getGamificationInsightsRankings}. */
export interface getGamificationInsightsRankingsOptions {
  /**
   * Sort Metric Id
   */
  sortMetricId?: string;
  /**
   * The number of top and bottom users to return before ties
   */
  sectionSize?: number;
  /**
   * A list of up to 100 comma-separated user Ids
   */
  userIds?: string;
  /**
   * The reportsTo used by ABAC policies.
   */
  reportsTo?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationInsightsRankings calls the GET /api/v2/gamification/insights/rankings endpoint. Get insights rankings
 */
export declare function getGamificationInsightsRankings(
  client: GenesysPKCEClient,
  filterType: "PerformanceProfile" | "Division",
  filterId: string,
  granularity: "Weekly" | "Monthly",
  comparativePeriodStartWorkday: string,
  primaryPeriodStartWorkday: string,
  sortKey: "percentOfGoal" | "percentOfGoalChange" | "overallPercentOfGoal" | "overallPercentOfGoalChange" | "value" | "valueChange",
  options?: getGamificationInsightsRankingsOptions
): Promise<InsightsRankings>;

/** Options for {@link getGamificationInsightsTrends}. */
export interface getGamificationInsightsTrendsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationInsightsTrends calls the GET /api/v2/gamification/insights/trends endpoint. Get insights user trend for the current user
 */
export declare function getGamificationInsightsTrends(
  client: GenesysPKCEClient,
  filterType: "PerformanceProfile" | "Division",
  filterId: string,
  granularity: "Daily" | "Weekly",
  comparativePeriodStartWorkday: string,
  comparativePeriodEndWorkday: string,
  primaryPeriodStartWorkday: string,
  primaryPeriodEndWorkday: string,
  options?: getGamificationInsightsTrendsOptions
): Promise<UserInsightsTrend>;

/** Options for {@link getGamificationInsightsUserDetails}. */
export interface getGamificationInsightsUserDetailsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationInsightsUserDetails calls the GET /api/v2/gamification/insights/users/{userId}/details endpoint. Get insights details for the user
 */
export declare function getGamificationInsightsUserDetails(
  client: GenesysPKCEClient,
  userId: string,
  filterType: "PerformanceProfile" | "Division",
  filterId: string,
  granularity: "Weekly" | "Monthly",
  comparativePeriodStartWorkday: string,
  primaryPeriodStartWorkday: string,
  options?: getGamificationInsightsUserDetailsOptions
): Promise<InsightsDetails>;

/** Options for {@link getGamificationInsightsUserTrends}. */
export interface getGamificationInsightsUserTrendsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationInsightsUserTrends calls the GET /api/v2/gamification/insights/users/{userId}/trends endpoint. Get insights user trend for the user
 */
export declare function getGamificationInsightsUserTrends(
  client: GenesysPKCEClient,
  userId: string,
  filterType: "PerformanceProfile" | "Division",
  filterId: string,
  granularity: "Daily" | "Weekly",
  comparativePeriodStartWorkday: string,
  comparativePeriodEndWorkday: string,
  primaryPeriodStartWorkday: string,
  primaryPeriodEndWorkday: string,
  options?: getGamificationInsightsUserTrendsOptions
): Promise<UserInsightsTrend>;

/** Options for {@link getGamificationLeaderboard}. */
export interface getGamificationLeaderboardOptions {
  /**
   * Metric Id for which the leaderboard is to be generated. The total points is used if nothing is given.
   */
  metricId?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationLeaderboard calls the GET /api/v2/gamification/leaderboard endpoint. Leaderboard of the requesting user's division or performance profile
 */
export declare function getGamificationLeaderboard(
  client: GenesysPKCEClient,
  startWorkday: string,
  endWorkday: string,
  options?: getGamificationLeaderboardOptions
): Promise<Leaderboard>;

/** Options for {@link getGamificationLeaderboardAll}. */
export interface getGamificationLeaderboardAllOptions {
  /**
   * Metric Id for which the leaderboard is to be generated. The total points is used if nothing is given.
   */
  metricId?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationLeaderboardAll calls the GET /api/v2/gamification/leaderboard/all endpoint. Leaderboard by filter type
 */
export declare function getGamificationLeaderboardAll(
  client: GenesysPKCEClient,
  filterType: "PerformanceProfile" | "Division",
  filterId: string,
  startWorkday: string,
  endWorkday: string,
  options?: getGamificationLeaderboardAllOptions
): Promise<Leaderboard>;

/** Options for {@link getGamificationLeaderboardAllBestpoints}. */
export interface getGamificationLeaderboardAllBestpointsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationLeaderboardAllBestpoints calls the GET /api/v2/gamification/leaderboard/all/bestpoints endpoint. Best Points by division or performance profile
 */
export declare function getGamificationLeaderboardAllBestpoints(
  client: GenesysPKCEClient,
  filterType: "PerformanceProfile" | "Division",
  filterId: string,
  options?: getGamificationLeaderboardAllBestpointsOptions
): Promise<OverallBestPoints>;

/** Options for {@link getGamificationLeaderboardBestpoints}. */
export interface getGamificationLeaderboardBestpointsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationLeaderboardBestpoints calls the GET /api/v2/gamification/leaderboard/bestpoints endpoint. Best Points of the requesting user's current performance profile or division
 */
export declare function getGamificationLeaderboardBestpoints(
  client: GenesysPKCEClient,
  options?: getGamificationLeaderboardBestpointsOptions
): Promise<OverallBestPoints>;

/** Options for {@link getGamificationMetricdefinition}. */
export interface getGamificationMetricdefinitionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationMetricdefinition calls the GET /api/v2/gamification/metricdefinitions/{metricDefinitionId} endpoint. Metric definition by id
 */
export declare function getGamificationMetricdefinition(
  client: GenesysPKCEClient,
  metricDefinitionId: string,
  options?: getGamificationMetricdefinitionOptions
): Promise<MetricDefinition>;

/** Options for {@link getGamificationMetricdefinitions}. */
export interface getGamificationMetricdefinitionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationMetricdefinitions calls the GET /api/v2/gamification/metricdefinitions endpoint. All metric definitions
 * 
 * Retrieves the metric definitions and their corresponding default objectives used to create a gamified metric
 */
export declare function getGamificationMetricdefinitions(
  client: GenesysPKCEClient,
  options?: getGamificationMetricdefinitionsOptions
): Promise<GetMetricDefinitionsResponse>;

/** Options for {@link getGamificationProfile}. */
export interface getGamificationProfileOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationProfile calls the GET /api/v2/gamification/profiles/{profileId} endpoint. Performance profile by id
 */
export declare function getGamificationProfile(
  client: GenesysPKCEClient,
  profileId: string,
  options?: getGamificationProfileOptions
): Promise<PerformanceProfile>;

/** Options for {@link getGamificationProfileMembers}. */
export interface getGamificationProfileMembersOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationProfileMembers calls the GET /api/v2/gamification/profiles/{profileId}/members endpoint. Members of a given performance profile
 */
export declare function getGamificationProfileMembers(
  client: GenesysPKCEClient,
  profileId: string,
  options?: getGamificationProfileMembersOptions
): Promise<MemberListing>;

/** Options for {@link getGamificationProfileMetric}. */
export interface getGamificationProfileMetricOptions {
  /**
   * The objective query workday. If not specified, then it retrieves the current objective. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  workday?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationProfileMetric calls the GET /api/v2/gamification/profiles/{profileId}/metrics/{metricId} endpoint. Performance profile gamified metric by id
 */
export declare function getGamificationProfileMetric(
  client: GenesysPKCEClient,
  profileId: string,
  metricId: string,
  options?: getGamificationProfileMetricOptions
): Promise<Metric>;

/** Options for {@link getGamificationProfileMetrics}. */
export interface getGamificationProfileMetricsOptions {
  /**
   * Which fields, if any, to expand.
   * Allowed values: objective
   */
  expand?: ("objective")[];
  /**
   * The objective query workday. If not specified, then it retrieves the current objective. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  workday?: string;
  /**
   * List of metric ids to filter the response (Optional, comma-separated).
   */
  metricIds?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationProfileMetrics calls the GET /api/v2/gamification/profiles/{profileId}/metrics endpoint. All gamified metrics for a given performance profile
 */
export declare function getGamificationProfileMetrics(
  client: GenesysPKCEClient,
  profileId: string,
  options?: getGamificationProfileMetricsOptions
): Promise<GetMetricResponse>;

/** Options for {@link getGamificationProfileMetricsObjectivedetails}. */
export interface getGamificationProfileMetricsObjectivedetailsOptions {
  /**
   * The objective query workday. If not specified, then it retrieves the current objective. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  workday?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationProfileMetricsObjectivedetails calls the GET /api/v2/gamification/profiles/{profileId}/metrics/objectivedetails endpoint. All metrics for a given performance profile with objective details such as order and maxPoints
 */
export declare function getGamificationProfileMetricsObjectivedetails(
  client: GenesysPKCEClient,
  profileId: string,
  options?: getGamificationProfileMetricsObjectivedetailsOptions
): Promise<GetMetricsResponse>;

/** Options for {@link getGamificationProfiles}. */
export interface getGamificationProfilesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationProfiles calls the GET /api/v2/gamification/profiles endpoint. All performance profiles
 */
export declare function getGamificationProfiles(
  client: GenesysPKCEClient,
  options?: getGamificationProfilesOptions
): Promise<GetProfilesResponse>;

/** Options for {@link getGamificationProfilesUser}. */
export interface getGamificationProfilesUserOptions {
  /**
   * Target querying workday. If not provided, then queries the current performance profile. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  workday?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationProfilesUser calls the GET /api/v2/gamification/profiles/users/{userId} endpoint. Performance profile of a user
 */
export declare function getGamificationProfilesUser(
  client: GenesysPKCEClient,
  userId: string,
  options?: getGamificationProfilesUserOptions
): Promise<PerformanceProfile>;

/** Options for {@link getGamificationProfilesUsersMe}. */
export interface getGamificationProfilesUsersMeOptions {
  /**
   * Target querying workday. If not provided, then queries the current performance profile. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  workday?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationProfilesUsersMe calls the GET /api/v2/gamification/profiles/users/me endpoint. Performance profile of the requesting user
 */
export declare function getGamificationProfilesUsersMe(
  client: GenesysPKCEClient,
  options?: getGamificationProfilesUsersMeOptions
): Promise<PerformanceProfile>;

/** Options for {@link getGamificationScorecards}. */
export interface getGamificationScorecardsOptions {
  /**
   * Which fields, if any, to expand.
   * Allowed values: objective
   */
  expand?: ("objective")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationScorecards calls the GET /api/v2/gamification/scorecards endpoint. Workday performance metrics of the requesting user
 */
export declare function getGamificationScorecards(
  client: GenesysPKCEClient,
  workday: string,
  options?: getGamificationScorecardsOptions
): Promise<WorkdayMetricListing>;

/** Options for {@link getGamificationScorecardsAttendance}. */
export interface getGamificationScorecardsAttendanceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationScorecardsAttendance calls the GET /api/v2/gamification/scorecards/attendance endpoint. Attendance status metrics of the requesting user
 */
export declare function getGamificationScorecardsAttendance(
  client: GenesysPKCEClient,
  startWorkday: string,
  endWorkday: string,
  options?: getGamificationScorecardsAttendanceOptions
): Promise<AttendanceStatusListing>;

/** Options for {@link getGamificationScorecardsBestpoints}. */
export interface getGamificationScorecardsBestpointsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationScorecardsBestpoints calls the GET /api/v2/gamification/scorecards/bestpoints endpoint. Best points of the requesting user
 */
export declare function getGamificationScorecardsBestpoints(
  client: GenesysPKCEClient,
  options?: getGamificationScorecardsBestpointsOptions
): Promise<UserBestPoints>;

/** Options for {@link getGamificationScorecardsPointsAlltime}. */
export interface getGamificationScorecardsPointsAlltimeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationScorecardsPointsAlltime calls the GET /api/v2/gamification/scorecards/points/alltime endpoint. All-time points of the requesting user
 */
export declare function getGamificationScorecardsPointsAlltime(
  client: GenesysPKCEClient,
  endWorkday: string,
  options?: getGamificationScorecardsPointsAlltimeOptions
): Promise<AllTimePoints>;

/** Options for {@link getGamificationScorecardsPointsAverage}. */
export interface getGamificationScorecardsPointsAverageOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationScorecardsPointsAverage calls the GET /api/v2/gamification/scorecards/points/average endpoint. Average points of the requesting user's division or performance profile
 */
export declare function getGamificationScorecardsPointsAverage(
  client: GenesysPKCEClient,
  workday: string,
  options?: getGamificationScorecardsPointsAverageOptions
): Promise<SingleWorkdayAveragePoints>;

/** Options for {@link getGamificationScorecardsPointsTrends}. */
export interface getGamificationScorecardsPointsTrendsOptions {
  /**
   * Optional filter to specify which day of weeks to be included in the response
   * Allowed values: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday
   */
  dayOfWeek?: "Sunday" | "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationScorecardsPointsTrends calls the GET /api/v2/gamification/scorecards/points/trends endpoint. Points trends of the requesting user
 */
export declare function getGamificationScorecardsPointsTrends(
  client: GenesysPKCEClient,
  startWorkday: string,
  endWorkday: string,
  options?: getGamificationScorecardsPointsTrendsOptions
): Promise<WorkdayPointsTrend>;

/** Options for {@link getGamificationScorecardsProfileMetricUserValuesTrends}. */
export interface getGamificationScorecardsProfileMetricUserValuesTrendsOptions {
  /**
   * Reference workday for the trend. Used to determine the associated metric definition. If not set, then the value of endWorkday is used. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  referenceWorkday?: string;
  /**
   * Timezone for the workday. Defaults to UTC
   * Default: UTC
   */
  timeZone?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationScorecardsProfileMetricUserValuesTrends calls the GET /api/v2/gamification/scorecards/profiles/{profileId}/metrics/{metricId}/users/{userId}/values/trends endpoint. Average performance values trends by metric of a user
 */
export declare function getGamificationScorecardsProfileMetricUserValuesTrends(
  client: GenesysPKCEClient,
  profileId: string,
  metricId: string,
  userId: string,
  startWorkday: string,
  endWorkday: string,
  options?: getGamificationScorecardsProfileMetricUserValuesTrendsOptions
): Promise<MetricValueTrendAverage>;

/** Options for {@link getGamificationScorecardsProfileMetricUsersValuesTrends}. */
export interface getGamificationScorecardsProfileMetricUsersValuesTrendsOptions {
  /**
   * ID for the filter type. Only required when filterType is Division.
   */
  filterId?: string;
  /**
   * Reference workday for the trend. Used to determine the associated metric definition. If not set, then the value of endWorkday is used. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  referenceWorkday?: string;
  /**
   * Timezone for the workday. Defaults to UTC
   * Default: UTC
   */
  timeZone?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationScorecardsProfileMetricUsersValuesTrends calls the GET /api/v2/gamification/scorecards/profiles/{profileId}/metrics/{metricId}/users/values/trends endpoint. Average performance values trends by metric of a division or a performance profile
 */
export declare function getGamificationScorecardsProfileMetricUsersValuesTrends(
  client: GenesysPKCEClient,
  profileId: string,
  metricId: string,
  filterType: "PerformanceProfile" | "Division",
  startWorkday: string,
  endWorkday: string,
  options?: getGamificationScorecardsProfileMetricUsersValuesTrendsOptions
): Promise<MetricValueTrendAverage>;

/** Options for {@link getGamificationScorecardsProfileMetricValuesTrends}. */
export interface getGamificationScorecardsProfileMetricValuesTrendsOptions {
  /**
   * Filter type for the query request. If not set, returns the values trends of the requesting user
   * Allowed values: PerformanceProfile, Division
   */
  filterType?: "PerformanceProfile" | "Division";
  /**
   * Reference workday for the trend. Used to determine the associated metric definition. If not set, then the value of endWorkday is used. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  referenceWorkday?: string;
  /**
   * Timezone for the workday. Defaults to UTC
   * Default: UTC
   */
  timeZone?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationScorecardsProfileMetricValuesTrends calls the GET /api/v2/gamification/scorecards/profiles/{profileId}/metrics/{metricId}/values/trends endpoint. Average performance values trends by metric of the requesting user
 */
export declare function getGamificationScorecardsProfileMetricValuesTrends(
  client: GenesysPKCEClient,
  profileId: string,
  metricId: string,
  startWorkday: string,
  endWorkday: string,
  options?: getGamificationScorecardsProfileMetricValuesTrendsOptions
): Promise<MetricValueTrendAverage>;

/** Options for {@link getGamificationScorecardsUser}. */
export interface getGamificationScorecardsUserOptions {
  /**
   * Which fields, if any, to expand.
   * Allowed values: objective
   */
  expand?: ("objective")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationScorecardsUser calls the GET /api/v2/gamification/scorecards/users/{userId} endpoint. Workday performance metrics for a user
 */
export declare function getGamificationScorecardsUser(
  client: GenesysPKCEClient,
  userId: string,
  workday: string,
  options?: getGamificationScorecardsUserOptions
): Promise<WorkdayMetricListing>;

/** Options for {@link getGamificationScorecardsUserAttendance}. */
export interface getGamificationScorecardsUserAttendanceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationScorecardsUserAttendance calls the GET /api/v2/gamification/scorecards/users/{userId}/attendance endpoint. Attendance status metrics for a user
 */
export declare function getGamificationScorecardsUserAttendance(
  client: GenesysPKCEClient,
  userId: string,
  startWorkday: string,
  endWorkday: string,
  options?: getGamificationScorecardsUserAttendanceOptions
): Promise<AttendanceStatusListing>;

/** Options for {@link getGamificationScorecardsUserBestpoints}. */
export interface getGamificationScorecardsUserBestpointsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationScorecardsUserBestpoints calls the GET /api/v2/gamification/scorecards/users/{userId}/bestpoints endpoint. Best points of a user
 */
export declare function getGamificationScorecardsUserBestpoints(
  client: GenesysPKCEClient,
  userId: string,
  options?: getGamificationScorecardsUserBestpointsOptions
): Promise<UserBestPoints>;

/** Options for {@link getGamificationScorecardsUserPointsAlltime}. */
export interface getGamificationScorecardsUserPointsAlltimeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationScorecardsUserPointsAlltime calls the GET /api/v2/gamification/scorecards/users/{userId}/points/alltime endpoint. All-time points for a user
 */
export declare function getGamificationScorecardsUserPointsAlltime(
  client: GenesysPKCEClient,
  userId: string,
  endWorkday: string,
  options?: getGamificationScorecardsUserPointsAlltimeOptions
): Promise<AllTimePoints>;

/** Options for {@link getGamificationScorecardsUserPointsTrends}. */
export interface getGamificationScorecardsUserPointsTrendsOptions {
  /**
   * Optional filter to specify which day of weeks to be included in the response
   * Allowed values: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday
   */
  dayOfWeek?: "Sunday" | "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationScorecardsUserPointsTrends calls the GET /api/v2/gamification/scorecards/users/{userId}/points/trends endpoint. Points trend for a user
 */
export declare function getGamificationScorecardsUserPointsTrends(
  client: GenesysPKCEClient,
  userId: string,
  startWorkday: string,
  endWorkday: string,
  options?: getGamificationScorecardsUserPointsTrendsOptions
): Promise<WorkdayPointsTrend>;

/** Options for {@link getGamificationScorecardsUserValuesTrends}. */
export interface getGamificationScorecardsUserValuesTrendsOptions {
  /**
   * Timezone for the workday. Defaults to UTC
   * Default: UTC
   */
  timeZone?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationScorecardsUserValuesTrends calls the GET /api/v2/gamification/scorecards/users/{userId}/values/trends endpoint. Values trends of a user
 */
export declare function getGamificationScorecardsUserValuesTrends(
  client: GenesysPKCEClient,
  userId: string,
  startWorkday: string,
  endWorkday: string,
  options?: getGamificationScorecardsUserValuesTrendsOptions
): Promise<WorkdayValuesTrend>;

/** Options for {@link getGamificationScorecardsUsersPointsAverage}. */
export interface getGamificationScorecardsUsersPointsAverageOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationScorecardsUsersPointsAverage calls the GET /api/v2/gamification/scorecards/users/points/average endpoint. Workday average points by target group
 */
export declare function getGamificationScorecardsUsersPointsAverage(
  client: GenesysPKCEClient,
  filterType: "PerformanceProfile" | "Division",
  filterId: string,
  workday: string,
  options?: getGamificationScorecardsUsersPointsAverageOptions
): Promise<SingleWorkdayAveragePoints>;

/** Options for {@link getGamificationScorecardsUsersValuesAverage}. */
export interface getGamificationScorecardsUsersValuesAverageOptions {
  /**
   * Timezone for the workday. Defaults to UTC
   * Default: UTC
   */
  timeZone?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationScorecardsUsersValuesAverage calls the GET /api/v2/gamification/scorecards/users/values/average endpoint. Workday average values by target group
 */
export declare function getGamificationScorecardsUsersValuesAverage(
  client: GenesysPKCEClient,
  filterType: "PerformanceProfile" | "Division",
  filterId: string,
  workday: string,
  options?: getGamificationScorecardsUsersValuesAverageOptions
): Promise<SingleWorkdayAverageValues>;

/** Options for {@link getGamificationScorecardsUsersValuesTrends}. */
export interface getGamificationScorecardsUsersValuesTrendsOptions {
  /**
   * Timezone for the workday. Defaults to UTC
   * Default: UTC
   */
  timeZone?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationScorecardsUsersValuesTrends calls the GET /api/v2/gamification/scorecards/users/values/trends endpoint. Values trend by target group
 */
export declare function getGamificationScorecardsUsersValuesTrends(
  client: GenesysPKCEClient,
  filterType: "PerformanceProfile" | "Division",
  filterId: string,
  startWorkday: string,
  endWorkday: string,
  options?: getGamificationScorecardsUsersValuesTrendsOptions
): Promise<WorkdayValuesTrend>;

/** Options for {@link getGamificationScorecardsValuesAverage}. */
export interface getGamificationScorecardsValuesAverageOptions {
  /**
   * Timezone for the workday. Defaults to UTC
   * Default: UTC
   */
  timeZone?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationScorecardsValuesAverage calls the GET /api/v2/gamification/scorecards/values/average endpoint. Average values of the requesting user's division or performance profile
 */
export declare function getGamificationScorecardsValuesAverage(
  client: GenesysPKCEClient,
  workday: string,
  options?: getGamificationScorecardsValuesAverageOptions
): Promise<SingleWorkdayAverageValues>;

/** Options for {@link getGamificationScorecardsValuesTrends}. */
export interface getGamificationScorecardsValuesTrendsOptions {
  /**
   * Filter type for the query request. If not set, then the request is for the requesting user.
   * Allowed values: PerformanceProfile, Division
   */
  filterType?: "PerformanceProfile" | "Division";
  /**
   * Reference workday for the trend. Used to determine the profile of the user as of this date. If not set, then the user's current profile will be used. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  referenceWorkday?: string;
  /**
   * Timezone for the workday. Defaults to UTC
   * Default: UTC
   */
  timeZone?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationScorecardsValuesTrends calls the GET /api/v2/gamification/scorecards/values/trends endpoint. Values trends of the requesting user or group
 */
export declare function getGamificationScorecardsValuesTrends(
  client: GenesysPKCEClient,
  startWorkday: string,
  endWorkday: string,
  options?: getGamificationScorecardsValuesTrendsOptions
): Promise<WorkdayValuesTrend>;

/** Options for {@link getGamificationStatus}. */
export interface getGamificationStatusOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationStatus calls the GET /api/v2/gamification/status endpoint. Gamification activation status
 */
export declare function getGamificationStatus(
  client: GenesysPKCEClient,
  options?: getGamificationStatusOptions
): Promise<GamificationStatus>;

/** Options for {@link getGamificationTemplate}. */
export interface getGamificationTemplateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationTemplate calls the GET /api/v2/gamification/templates/{templateId} endpoint. Objective template by id
 */
export declare function getGamificationTemplate(
  client: GenesysPKCEClient,
  templateId: string,
  options?: getGamificationTemplateOptions
): Promise<ObjectiveTemplate>;

/** Options for {@link getGamificationTemplates}. */
export interface getGamificationTemplatesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGamificationTemplates calls the GET /api/v2/gamification/templates endpoint. All objective templates
 */
export declare function getGamificationTemplates(
  client: GenesysPKCEClient,
  options?: getGamificationTemplatesOptions
): Promise<GetTemplatesResponse>;

/** Options for {@link patchEmployeeperformanceExternalmetricsDefinition}. */
export interface patchEmployeeperformanceExternalmetricsDefinitionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchEmployeeperformanceExternalmetricsDefinition calls the PATCH /api/v2/employeeperformance/externalmetrics/definitions/{metricId} endpoint. Update External Metric Definition
 */
export declare function patchEmployeeperformanceExternalmetricsDefinition(
  client: GenesysPKCEClient,
  metricId: string,
  body: ExternalMetricDefinitionUpdateRequest,
  options?: patchEmployeeperformanceExternalmetricsDefinitionOptions
): Promise<ExternalMetricDefinition>;

/** Options for {@link patchGamificationContest}. */
export interface patchGamificationContestOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchGamificationContest calls the PATCH /api/v2/gamification/contests/{contestId} endpoint. Finalize a Contest by Id
 */
export declare function patchGamificationContest(
  client: GenesysPKCEClient,
  contestId: string,
  body: ContestsFinalizeRequest,
  options?: patchGamificationContestOptions
): Promise<ContestsResponse>;

/** Options for {@link postEmployeeperformanceExternalmetricsData}. */
export interface postEmployeeperformanceExternalmetricsDataOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postEmployeeperformanceExternalmetricsData calls the POST /api/v2/employeeperformance/externalmetrics/data endpoint. Write External Metric Data
 */
export declare function postEmployeeperformanceExternalmetricsData(
  client: GenesysPKCEClient,
  body: ExternalMetricDataWriteRequest,
  options?: postEmployeeperformanceExternalmetricsDataOptions
): Promise<ExternalMetricDataWriteResponse>;

/** Options for {@link postEmployeeperformanceExternalmetricsDefinitions}. */
export interface postEmployeeperformanceExternalmetricsDefinitionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postEmployeeperformanceExternalmetricsDefinitions calls the POST /api/v2/employeeperformance/externalmetrics/definitions endpoint. Create External Metric Definition
 */
export declare function postEmployeeperformanceExternalmetricsDefinitions(
  client: GenesysPKCEClient,
  body: ExternalMetricDefinitionCreateRequest,
  options?: postEmployeeperformanceExternalmetricsDefinitionsOptions
): Promise<ExternalMetricDefinition>;

/** Options for {@link postGamificationContests}. */
export interface postGamificationContestsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postGamificationContests calls the POST /api/v2/gamification/contests endpoint. Creates a Contest
 */
export declare function postGamificationContests(
  client: GenesysPKCEClient,
  body: ContestsCreateRequest,
  options?: postGamificationContestsOptions
): Promise<ContestsResponse>;

/** Options for {@link postGamificationContestsUploadsPrizeimages}. */
export interface postGamificationContestsUploadsPrizeimagesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postGamificationContestsUploadsPrizeimages calls the POST /api/v2/gamification/contests/uploads/prizeimages endpoint. Generates pre-signed URL to upload a prize image for gamification contests
 */
export declare function postGamificationContestsUploadsPrizeimages(
  client: GenesysPKCEClient,
  body: GamificationContestPrizeImageUploadUrlRequest,
  options?: postGamificationContestsUploadsPrizeimagesOptions
): Promise<UploadUrlResponse>;

/** Options for {@link postGamificationProfileActivate}. */
export interface postGamificationProfileActivateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postGamificationProfileActivate calls the POST /api/v2/gamification/profiles/{profileId}/activate endpoint. Activate a performance profile
 */
export declare function postGamificationProfileActivate(
  client: GenesysPKCEClient,
  profileId: string,
  options?: postGamificationProfileActivateOptions
): Promise<PerformanceProfile>;

/** Options for {@link postGamificationProfileDeactivate}. */
export interface postGamificationProfileDeactivateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postGamificationProfileDeactivate calls the POST /api/v2/gamification/profiles/{profileId}/deactivate endpoint. Deactivate a performance profile
 */
export declare function postGamificationProfileDeactivate(
  client: GenesysPKCEClient,
  profileId: string,
  options?: postGamificationProfileDeactivateOptions
): Promise<PerformanceProfile>;

/** Options for {@link postGamificationProfileMembers}. */
export interface postGamificationProfileMembersOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postGamificationProfileMembers calls the POST /api/v2/gamification/profiles/{profileId}/members endpoint. Assign members to a given performance profile
 */
export declare function postGamificationProfileMembers(
  client: GenesysPKCEClient,
  profileId: string,
  body: AssignUsers,
  options?: postGamificationProfileMembersOptions
): Promise<Assignment>;

/** Options for {@link postGamificationProfileMembersValidate}. */
export interface postGamificationProfileMembersValidateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postGamificationProfileMembersValidate calls the POST /api/v2/gamification/profiles/{profileId}/members/validate endpoint. Validate member assignment
 */
export declare function postGamificationProfileMembersValidate(
  client: GenesysPKCEClient,
  profileId: string,
  body: ValidateAssignUsers,
  options?: postGamificationProfileMembersValidateOptions
): Promise<AssignmentValidation>;

/** Options for {@link postGamificationProfileMetricLink}. */
export interface postGamificationProfileMetricLinkOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postGamificationProfileMetricLink calls the POST /api/v2/gamification/profiles/{sourceProfileId}/metrics/{sourceMetricId}/link endpoint. Creates a linked metric
 */
export declare function postGamificationProfileMetricLink(
  client: GenesysPKCEClient,
  sourceProfileId: string,
  sourceMetricId: string,
  body: TargetPerformanceProfile,
  options?: postGamificationProfileMetricLinkOptions
): Promise<Metric>;

/** Options for {@link postGamificationProfileMetrics}. */
export interface postGamificationProfileMetricsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postGamificationProfileMetrics calls the POST /api/v2/gamification/profiles/{profileId}/metrics endpoint. Creates a gamified metric with a given metric definition and metric objective under in a performance profile
 */
export declare function postGamificationProfileMetrics(
  client: GenesysPKCEClient,
  profileId: string,
  body: CreateMetric,
  options?: postGamificationProfileMetricsOptions
): Promise<Metric>;

/** Options for {@link postGamificationProfiles}. */
export interface postGamificationProfilesOptions {
  /**
   * Flag to copy metrics. If set to false, there will be no metrics associated with the new profile. If set to true or is absent (the default behavior), all metrics from the default profile will be copied over into the new profile.
   * Default: true
   */
  copyMetrics?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postGamificationProfiles calls the POST /api/v2/gamification/profiles endpoint. Create a new custom performance profile
 */
export declare function postGamificationProfiles(
  client: GenesysPKCEClient,
  body: CreatePerformanceProfile,
  options?: postGamificationProfilesOptions
): Promise<PerformanceProfile>;

/** Options for {@link postGamificationProfilesUserQuery}. */
export interface postGamificationProfilesUserQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postGamificationProfilesUserQuery calls the POST /api/v2/gamification/profiles/users/{userId}/query endpoint. Query performance profiles in date range for a user
 */
export declare function postGamificationProfilesUserQuery(
  client: GenesysPKCEClient,
  userId: string,
  body: UserProfilesInDateRangeRequest,
  options?: postGamificationProfilesUserQueryOptions
): Promise<UserProfilesInDateRange>;

/** Options for {@link postGamificationProfilesUsersMeQuery}. */
export interface postGamificationProfilesUsersMeQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postGamificationProfilesUsersMeQuery calls the POST /api/v2/gamification/profiles/users/me/query endpoint. Query performance profiles in date range for the current user
 */
export declare function postGamificationProfilesUsersMeQuery(
  client: GenesysPKCEClient,
  body: UserProfilesInDateRangeRequest,
  options?: postGamificationProfilesUsersMeQueryOptions
): Promise<UserProfilesInDateRange>;

/** Options for {@link putGamificationContest}. */
export interface putGamificationContestOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putGamificationContest calls the PUT /api/v2/gamification/contests/{contestId} endpoint. Update a Contest by Id
 */
export declare function putGamificationContest(
  client: GenesysPKCEClient,
  contestId: string,
  body: ContestsCreateRequest,
  options?: putGamificationContestOptions
): Promise<ContestsResponse>;

/** Options for {@link putGamificationProfile}. */
export interface putGamificationProfileOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putGamificationProfile calls the PUT /api/v2/gamification/profiles/{profileId} endpoint. Updates a performance profile
 */
export declare function putGamificationProfile(
  client: GenesysPKCEClient,
  profileId: string,
  body: PerformanceProfile,
  options?: putGamificationProfileOptions
): Promise<PerformanceProfile>;

/** Options for {@link putGamificationProfileMetric}. */
export interface putGamificationProfileMetricOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putGamificationProfileMetric calls the PUT /api/v2/gamification/profiles/{profileId}/metrics/{metricId} endpoint. Updates a metric in performance profile
 */
export declare function putGamificationProfileMetric(
  client: GenesysPKCEClient,
  profileId: string,
  metricId: string,
  body: CreateMetric,
  options?: putGamificationProfileMetricOptions
): Promise<Metric>;

/** Options for {@link putGamificationStatus}. */
export interface putGamificationStatusOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putGamificationStatus calls the PUT /api/v2/gamification/status endpoint. Update gamification activation status
 */
export declare function putGamificationStatus(
  client: GenesysPKCEClient,
  body: GamificationStatus,
  options?: putGamificationStatusOptions
): Promise<GamificationStatus>;

