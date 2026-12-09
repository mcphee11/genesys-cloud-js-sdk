import type { GenesysPKCEClient } from './client.min.js';

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface AllTimePoints {
  allTimePoints?: number;
  dateEndWorkday?: string;
  user?: UserReference;
}

export interface AssignUsers {
  membersToAssign: string[];
  membersToRemove: string[];
}

export interface Assignment {
  assignedMembers?: UserReference[];
  assignmentErrors?: AssignmentError[];
  removedMembers?: UserReference[];
}

export interface AssignmentError {
  message?: string;
  user?: UserReference;
}

export interface AssignmentValidation {
  invalidMemberAssignments?: InvalidAssignment[];
  membersAlreadyAssigned?: UserReference[];
  membersAlreadyAssignedToOther?: OtherProfileAssignment[];
  membersNotAssigned?: UserReference[];
}

export interface AttendanceStatus {
  attendanceStatusType?: "HasData" | "Scheduled" | "Absent" | "Present" | "NoSchedule";
  dateWorkday?: string;
  hasEvaluation?: "HasQualityEvaluation" | "NoQualityEvaluation";
}

export interface AttendanceStatusListing {
  entities?: AttendanceStatus[];
}

export interface ContestDisqualifiedAgents {
  id?: string;
  note?: string;
  selfUri?: string;
}

export interface ContestMetricScore {
  metric?: AddressableEntityRef;
  percentOfGoal?: number;
  score?: number;
  totalPoints?: number;
}

export interface ContestMetricScoreRanked {
  metric?: AddressableEntityRef;
  percentOfGoal?: number;
  rank?: number;
  score?: number;
  totalPoints?: number;
}

export interface ContestMetrics {
  id: string;
  minimumQualifier: number;
  name?: string;
  selfUri?: string;
  weight: number;
}

export interface ContestPrizes {
  description: string;
  imageId: string;
  imageUrl?: string;
  name: string;
  tier: number;
  winnersCount: number;
}

export interface ContestProfile {
  id: string;
  name?: string;
  selfUri?: string;
}

export interface ContestRequesingParticipantDailyInfo {
  contestScore?: ContestScoreRanked;
  dateWorkday?: string;
}

export interface ContestScore {
  percentOfGoal?: number;
  score?: number;
  totalPoints?: number;
}

export interface ContestScoreRanked {
  percentOfGoal?: number;
  rank?: number;
  score?: number;
  tier?: number;
  totalPoints?: number;
}

export interface ContestScoresAgentTrend {
  contestScore?: ContestScoreRanked;
  dateWorkday?: string;
  disqualified?: boolean;
  metricScores?: ContestMetricScoreRanked[];
}

export interface ContestScoresAgentTrendList {
  entities?: ContestScoresAgentTrend[];
  user?: UserReference;
}

export interface ContestScoresAgents {
  contestScore?: ContestScoreRanked;
  disqualified?: boolean;
  metricScores?: ContestMetricScoreRanked[];
  user?: UserReference;
}

export interface ContestScoresAgentsPagedList {
  dateWorkday?: string;
  entities?: ContestScoresAgents[];
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  total?: number;
}

export interface ContestScoresGroupTrend {
  contestScore?: ContestScore;
  dateWorkday?: string;
  metricScores?: ContestMetricScore[];
}

export interface ContestScoresGroupTrendList {
  entities?: ContestScoresGroupTrend[];
}

export interface ContestUserRank {
  id?: string;
  rank?: number;
  score?: number;
  selfUri?: string;
}

export interface ContestWinners {
  tier?: number;
  users?: ContestUserRank[];
  winnersCount?: number;
}

export interface ContestWinnersRequest {
  tier?: number;
  userIds?: string[];
}

export interface ContestsCreateRequest {
  announcementTimezone: string;
  anonymization: "NoAnonymization" | "All" | "AllExceptTop";
  dateAnnounced: string;
  dateEnd: string;
  dateStart: string;
  description: string;
  division?: WritableDivision;
  id?: string;
  metrics: ContestMetrics[];
  participantIds: string[];
  prizes: ContestPrizes[];
  profileId: string;
  selfUri?: string;
  title: string;
  winningCriteria: "HighestOverallScore" | "HighestOverallPercentOfGoal";
}

export interface ContestsEssentials {
  dateAnnounced: string;
  dateCancelled?: string;
  dateEnd: string;
  dateFinalized?: string;
  dateModified?: string;
  dateScoresModified?: string;
  dateStart: string;
  id?: string;
  metrics: ContestMetrics[];
  participantCount?: number;
  profile?: ContestProfile;
  requestingParticipantContestInfo?: ContestRequesingParticipantDailyInfo;
  selfUri?: string;
  status?: "Upcoming" | "Ongoing" | "Pending" | "RecentlyCompleted" | "Completed" | "Cancelled";
  title: string;
}

export interface ContestsFinalizeRequest {
  disqualifiedAgents?: ContestDisqualifiedAgents[];
  status: "Completed" | "Cancelled";
  winners?: ContestWinnersRequest[];
}

export interface ContestsResponse {
  announcementTimezone: string;
  anonymization: "NoAnonymization" | "All" | "AllExceptTop";
  createdBy?: UserReference;
  dateAnnounced: string;
  dateCancelled?: string;
  dateEnd: string;
  dateFinalized?: string;
  dateModified?: string;
  dateScoresModified?: string;
  dateStart: string;
  description: string;
  disqualifiedAgents?: ContestDisqualifiedAgents[];
  division?: WritableDivision;
  id?: string;
  metrics: ContestMetrics[];
  participantCount?: number;
  participants?: UserReference[];
  prizes: ContestPrizes[];
  profile?: ContestProfile;
  selfUri?: string;
  status?: "Upcoming" | "Ongoing" | "Pending" | "RecentlyCompleted" | "Completed" | "Cancelled";
  title: string;
  version?: number;
  winners?: ContestWinners[];
  winningCriteria: "HighestOverallScore" | "HighestOverallPercentOfGoal";
}

export interface CreateMetric {
  externalMetricDefinitionId?: string;
  metricDefinitionId?: string;
  name: string;
  objective?: CreateObjective;
  performanceProfileId?: string;
  precision?: number;
  timeDisplayUnit?: "None" | "Seconds" | "Minutes" | "Hours";
}

export interface CreateObjective {
  dateStart?: string;
  enabled?: boolean;
  evaluationFormContextIds?: string[];
  id?: string;
  initialDirection?: "inbound" | "outbound";
  mediaTypes?: string[];
  queueIds?: string[];
  templateId?: string;
  topicIds?: string[];
  topicIdsFilterType?: "and" | "or";
  zones?: ObjectiveZone[];
}

export interface CreatePerformanceProfile {
  active: boolean;
  dateCreated?: string;
  description: string;
  division: WritableDivision;
  id?: string;
  maxLeaderboardRankSize: number;
  memberCount?: number;
  metricOrders?: string[];
  name: string;
  reportingIntervals: ReportingInterval[];
  selfUri?: string;
}

export interface DefaultObjective {
  enabled?: boolean;
  evaluationFormContextIds?: string[];
  id?: string;
  initialDirection?: "inbound" | "outbound";
  mediaTypes?: string[];
  queues?: AddressableEntityRef[];
  templateId?: string;
  topicIdsFilterType?: "and" | "or";
  topics?: AddressableEntityRef[];
  zones?: ObjectiveZone[];
}

export interface Division {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface DivisionReference {
  id?: string;
  selfUri?: string;
}

export interface DomainEntityRef {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface ExternalMetricDataItem {
  count?: number;
  dateOccurred: string;
  metricId: string;
  type?: "Total" | "Cumulative";
  userEmail?: string;
  userId?: string;
  value: number;
}

export interface ExternalMetricDataProcessedItem {
  count?: number;
  dateOccurred: string;
  metricId: string;
  totalCount?: number;
  totalValue?: number;
  type?: "Total" | "Cumulative";
  userEmail?: string;
  userId?: string;
  value: number;
}

export interface ExternalMetricDataUnprocessedItem {
  code?: string;
  count?: number;
  dateOccurred: string;
  message?: string;
  metricId: string;
  type?: "Total" | "Cumulative";
  userEmail?: string;
  userId?: string;
  value: number;
}

export interface ExternalMetricDataWriteRequest {
  items: ExternalMetricDataItem[];
}

export interface ExternalMetricDataWriteResponse {
  processedEntities?: ExternalMetricDataProcessedItem[];
  unprocessedEntities?: ExternalMetricDataUnprocessedItem[];
}

export interface ExternalMetricDefinition {
  dateLastRefreshed?: string;
  defaultObjectiveType?: "HigherIsBetter" | "LowerIsBetter" | "TargetArea";
  enabled?: boolean;
  id?: string;
  inUse?: boolean;
  name?: string;
  precision?: number;
  retentionMonths?: number;
  selfUri?: string;
  unit?: "Seconds" | "Percent" | "Number" | "Currency";
  unitDefinition?: string;
}

export interface ExternalMetricDefinitionCreateRequest {
  defaultObjectiveType: "HigherIsBetter" | "LowerIsBetter" | "TargetArea";
  enabled: boolean;
  name: string;
  precision: number;
  unit: "Seconds" | "Percent" | "Number" | "Currency";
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
  defaultObjectiveType?: "HigherIsBetter" | "LowerIsBetter" | "TargetArea";
  enabled?: boolean;
  name?: string;
  precision?: number;
}

export interface GamificationContestPrizeImageUploadUrlRequest {
  contentLength: number;
  contentMd5?: string;
  contentType: "image/jpeg" | "image/jpg" | "image/png";
  fileName?: string;
  serverSideEncryption?: "AES256";
  signedUrlTimeoutSeconds?: number;
}

export interface GamificationStatus {
  automaticUserAssignment?: boolean;
  dateStart?: string;
  dateStartPersonalBest?: string;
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
  id?: string;
  manager?: DomainEntityRef;
  name?: string;
  selfUri?: string;
}

export interface InsightsAgents {
  dateEndWorkday?: string;
  dateStartWorkday?: string;
  division?: DivisionReference;
  entities?: InsightsAgentItem[];
  granularity?: "Daily" | "Weekly" | "Monthly";
  performanceProfile?: AddressableEntityRef;
}

export interface InsightsDetails {
  comparativePeriod?: WorkdayPeriod;
  division?: DivisionReference;
  granularity?: "Daily" | "Weekly" | "Monthly";
  metricData?: InsightsDetailsMetricItem[];
  overallData?: InsightsDetailsOverallItem;
  performanceProfile?: AddressableEntityRef;
  primaryPeriod?: WorkdayPeriod;
  user?: UserReference;
}

export interface InsightsDetailsMetricItem {
  comparativePeriod?: InsightsDetailsMetricPeriodPoints;
  metric?: AddressableEntityRef;
  percentOfGoalChange?: number;
  primaryPeriod?: InsightsDetailsMetricPeriodPoints;
  valueChange?: number;
}

export interface InsightsDetailsMetricPeriodPoints {
  dataPointCount?: number;
  maxPoints?: number;
  percentOfGoal?: number;
  points?: number;
  rankPercentagePoints?: number;
  rankTotalPoints?: number;
  value?: number;
}

export interface InsightsDetailsOverallItem {
  comparativePeriod?: InsightsDetailsOverallPeriodPoints;
  percentOfGoalChange?: number;
  primaryPeriod?: InsightsDetailsOverallPeriodPoints;
}

export interface InsightsDetailsOverallPeriodPoints {
  dataPointCount?: number;
  maxPoints?: number;
  percentOfGoal?: number;
  points?: number;
  rankPercentagePoints?: number;
  rankTotalPoints?: number;
}

export interface InsightsRankings {
  comparativePeriod?: WorkdayPeriod;
  division?: DivisionReference;
  granularity?: "Daily" | "Weekly" | "Monthly";
  leaders?: InsightsSummaryUserItem[];
  performanceProfile?: AddressableEntityRef;
  primaryPeriod?: WorkdayPeriod;
  trailers?: InsightsSummaryUserItem[];
}

export interface InsightsSummary {
  comparativePeriod?: WorkdayPeriod;
  division?: DivisionReference;
  entities?: InsightsSummaryUserItem[];
  granularity?: "Daily" | "Weekly" | "Monthly";
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  performanceProfile?: AddressableEntityRef;
  primaryPeriod?: WorkdayPeriod;
  total?: number;
}

export interface InsightsSummaryMetricItem {
  comparativePeriod?: InsightsSummaryMetricPeriodPoints;
  metric?: AddressableEntityRef;
  percentOfGoalChange?: number;
  primaryPeriod?: InsightsSummaryMetricPeriodPoints;
  valueChange?: number;
}

export interface InsightsSummaryMetricPeriodPoints {
  dataPointCount?: number;
  maxPoints?: number;
  percentOfGoal?: number;
  points?: number;
  value?: number;
}

export interface InsightsSummaryOverallItem {
  comparativePeriod?: InsightsSummaryOverallPeriodPoints;
  percentOfGoalChange?: number;
  primaryPeriod?: InsightsSummaryOverallPeriodPoints;
}

export interface InsightsSummaryOverallPeriodPoints {
  dataPointCount?: number;
  maxPoints?: number;
  percentOfGoal?: number;
  points?: number;
}

export interface InsightsSummaryUserItem {
  metricData?: InsightsSummaryMetricItem[];
  overallData?: InsightsSummaryOverallItem;
  ranking?: number;
  user?: UserReference;
}

export interface InsightsTrend {
  comparativePeriod?: WorkdayPeriod;
  division?: DivisionReference;
  entities?: InsightsTrendMetricItem[];
  granularity?: "Daily" | "Weekly" | "Monthly";
  performanceProfile?: AddressableEntityRef;
  primaryPeriod?: WorkdayPeriod;
  total?: InsightsTrendTotalItem;
}

export interface InsightsTrendMetricItem {
  metric?: AddressableEntityRef;
  trends?: InsightsTrends;
}

export interface InsightsTrendTotalItem {
  trends?: InsightsTrends;
}

export interface InsightsTrends {
  comparativePeriod?: TrendData[];
  primaryPeriod?: TrendData[];
}

export interface InvalidAssignment {
  message?: string;
  user?: UserReference;
}

export interface Leaderboard {
  dateEndWorkday?: string;
  dateStartWorkday?: string;
  division?: Division;
  leaders?: LeaderboardItem[];
  metric?: AddressableEntityRef;
  performanceProfile?: AddressableEntityRef;
  userRank?: LeaderboardItem;
}

export interface LeaderboardItem {
  points?: number;
  rank?: number;
  user?: UserReference;
}

export interface Member {
  id: string;
  selfUri?: string;
}

export interface MemberListing {
  entities?: Member[];
}

export interface Metric {
  dateCreated?: string;
  dateUnlinked?: string;
  externalMetricDefinitionId?: string;
  id?: string;
  linkedMetric?: AddressableEntityRef;
  metricDefinitionId?: string;
  name: string;
  objective?: Objective;
  performanceProfileId?: string;
  precision?: number;
  selfUri?: string;
  sourcePerformanceProfile?: PerformanceProfile;
  timeDisplayUnit?: "None" | "Seconds" | "Minutes" | "Hours";
}

export interface MetricDefinition {
  defaultObjective?: DefaultObjective;
  dividendMetrics?: string[];
  divisorMetrics?: string[];
  id?: string;
  initialDirectionFilteringAllowed?: boolean;
  lockTemplateId?: string;
  mediaTypeFilteringAllowed?: boolean;
  name?: string;
  queueFilteringAllowed?: boolean;
  selfUri?: string;
  shortName?: string;
  unitType?: "None" | "Percent" | "Currency" | "Seconds" | "Number" | "AttendanceStatus" | "Unit";
}

export interface MetricValueTrendAverage {
  dateEndWorkday?: string;
  dateReferenceWorkday?: string;
  dateStartWorkday?: string;
  division?: Division;
  metric?: AddressableEntityRef;
  performanceProfile?: AddressableEntityRef;
  result?: WorkdayValuesMetricItem;
  timezone?: string;
  user?: UserReference;
}

export interface Metrics {
  dateCreated?: string;
  dateUnlinked?: string;
  enabled?: boolean;
  externalMetricDefinitionId?: string;
  id?: string;
  linkedMetric?: AddressableEntityRef;
  maxPoints?: number;
  metricDefinitionId?: string;
  metricDefinitionName?: string;
  name?: string;
  order?: number;
  performanceProfileId?: string;
  precision?: number;
  selfUri?: string;
  sourcePerformanceProfile?: PerformanceProfile;
  templateName?: string;
  timeDisplayUnit?: "None" | "Seconds" | "Minutes" | "Hours";
  unitDefinition?: string;
  unitType?: "None" | "Percent" | "Currency" | "Seconds" | "Number" | "AttendanceStatus" | "Unit";
}

export interface Objective {
  dateStart?: string;
  enabled?: boolean;
  evaluationFormContextIds?: string[];
  id?: string;
  initialDirection?: "inbound" | "outbound";
  mediaTypes?: string[];
  queues?: AddressableEntityRef[];
  templateId?: string;
  topicIdsFilterType?: "and" | "or";
  topics?: AddressableEntityRef[];
  zones?: ObjectiveZone[];
}

export interface ObjectiveTemplate {
  id?: string;
  name?: string;
  selfUri?: string;
  zones?: ObjectiveZone[];
}

export interface ObjectiveZone {
  directionType: "Up" | "Down" | "Flat";
  label: string;
  lowerLimitPoints: number;
  lowerLimitValue?: number;
  upperLimitPoints: number;
  upperLimitValue?: number;
  zoneType: "Good" | "Target" | "Great" | "Out";
}

export interface OtherProfileAssignment {
  currentProfile?: DomainEntityRef;
  id?: string;
  selfUri?: string;
}

export interface OverallBestPoints {
  bestPoints?: OverallBestPointsItem[];
  division?: Division;
  performanceProfile?: AddressableEntityRef;
}

export interface OverallBestPointsItem {
  count?: number;
  dateEndWorkday?: string;
  dateStartWorkday?: string;
  granularityType?: "Daily" | "Weekly" | "Monthly";
  points?: number;
  users?: UserReference[];
}

export interface PerformanceProfile {
  active?: boolean;
  dateCreated?: string;
  description: string;
  division?: Division;
  id?: string;
  maxLeaderboardRankSize?: number;
  memberCount?: number;
  metricOrders: string[];
  name: string;
  reportingIntervals?: ReportingInterval[];
  selfUri?: string;
}

export interface PrizeImages {
  imageUrl?: string;
}

export interface ProfileWithDateRange {
  dateEndWorkday?: string;
  dateStartWorkday?: string;
  division?: Division;
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface PunctualityEvent {
  activityCode?: string;
  activityCodeId?: string;
  activityColor?: string;
  activityName?: string;
  bullseye?: boolean;
  category?: string;
  dateScheduleStart?: string;
  dateStart?: string;
  delta?: number;
  description?: string;
  lengthMinutes?: number;
  points?: number;
}

export interface QualityEvaluationScoreItem {
  conversationDate?: string;
  conversationEndDate?: string;
  conversationId?: string;
  evaluationId?: string;
  evaluationScore?: number;
  formName?: string;
  maxPoints?: number;
  mediaTypes?: string[];
  points?: number;
}

export interface ReportingInterval {
  intervalType: "Day" | "Week" | "Month";
  intervalValue: number;
}

export interface SingleWorkdayAveragePoints {
  averagePoints?: number;
  dateWorkday?: string;
  division?: Division;
  performanceProfile?: AddressableEntityRef;
}

export interface SingleWorkdayAverageValues {
  dateWorkday?: string;
  division?: Division;
  performanceProfile?: AddressableEntityRef;
  results?: WorkdayValuesMetricItem[];
  timezone?: string;
  user?: UserReference;
}

export interface TargetPerformanceProfile {
  targetPerformanceProfileId: string;
}

export interface TrendData {
  averageValue?: number;
  dateEndWorkday?: string;
  dateStartWorkday?: string;
  percentOfGoal?: number;
}

export interface UploadUrlResponse {
  headers?: Record<string, string>;
  uploadKey?: string;
  url?: string;
}

export interface UserBestPoints {
  bestPoints?: UserBestPointsItem[];
  user?: UserReference;
}

export interface UserBestPointsItem {
  dateEndWorkday?: string;
  dateStartWorkday?: string;
  granularityType?: "Daily" | "Weekly" | "Monthly";
  points?: number;
  rank?: number;
}

export interface UserInsightsTrend {
  comparativePeriod?: WorkdayPeriod;
  division?: DivisionReference;
  entities?: UserInsightsTrendMetricItem[];
  granularity?: "Daily" | "Weekly" | "Monthly";
  performanceProfile?: AddressableEntityRef;
  primaryPeriod?: WorkdayPeriod;
  total?: UserInsightsTrendTotalItem;
  user?: UserReference;
}

export interface UserInsightsTrendMetricItem {
  metric?: AddressableEntityRef;
  trends?: UserInsightsTrends;
}

export interface UserInsightsTrendTotalItem {
  trends?: UserInsightsTrends;
}

export interface UserInsightsTrends {
  comparativePeriod?: UserTrendData[];
  primaryPeriod?: UserTrendData[];
}

export interface UserProfilesInDateRange {
  dateEndWorkday?: string;
  dateStartWorkday?: string;
  profiles?: ProfileWithDateRange[];
  user?: UserReference;
}

export interface UserProfilesInDateRangeRequest {
  endWorkday: string;
  startWorkday: string;
}

export interface UserReference {
  id?: string;
  selfUri?: string;
}

export interface UserTrendData {
  averageValue?: number;
  dateEndWorkday?: string;
  dateStartWorkday?: string;
  percentOfGoal?: number;
  rankPercentagePoints?: number;
  rankTotalPoints?: number;
}

export interface ValidateAssignUsers {
  membersToAssign: string[];
}

export interface WorkdayMetric {
  businessUnitId?: string;
  evaluationDetails?: QualityEvaluationScoreItem[];
  maxPoints?: number;
  metric?: Metric;
  objective?: Objective;
  points?: number;
  punctualityEvents?: PunctualityEvent[];
  value?: number;
}

export interface WorkdayMetricListing {
  entities?: WorkdayMetric[];
}

export interface WorkdayPeriod {
  dateEndWorkday?: string;
  dateStartWorkday?: string;
}

export interface WorkdayPointsTrend {
  averagePoints?: number;
  dateEndWorkday?: string;
  dateStartWorkday?: string;
  dayOfWeek?: "Sunday" | "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday";
  trend?: WorkdayPointsTrendItem[];
  user?: UserReference;
}

export interface WorkdayPointsTrendItem {
  dateWorkday?: string;
  points?: number;
}

export interface WorkdayValuesMetricItem {
  average?: number;
  metric?: AddressableEntityRef;
  metricDefinition?: DomainEntityRef;
  trend?: WorkdayValuesTrendItem[];
  unitType?: "None" | "Percent" | "Currency" | "Seconds" | "Number" | "AttendanceStatus" | "Unit";
}

export interface WorkdayValuesTrend {
  dateEndWorkday?: string;
  dateReferenceWorkday?: string;
  dateStartWorkday?: string;
  division?: Division;
  metric?: AddressableEntityRef;
  performanceProfile?: AddressableEntityRef;
  results?: WorkdayValuesMetricItem[];
  timezone?: string;
  user?: UserReference;
}

export interface WorkdayValuesTrendItem {
  dateWorkday?: string;
  value?: number;
}

export interface WritableDivision {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface deleteEmployeeperformanceExternalmetricsDefinitionOptions {
  signal?: AbortSignal;
}
export declare function deleteEmployeeperformanceExternalmetricsDefinition(
  client: GenesysPKCEClient,
  metricId: string,
  options?: deleteEmployeeperformanceExternalmetricsDefinitionOptions
): Promise<void>;

export interface deleteGamificationContestOptions {
  signal?: AbortSignal;
}
export declare function deleteGamificationContest(
  client: GenesysPKCEClient,
  contestId: string,
  options?: deleteGamificationContestOptions
): Promise<void>;

export interface getEmployeeperformanceExternalmetricsDefinitionOptions {
  signal?: AbortSignal;
}
export declare function getEmployeeperformanceExternalmetricsDefinition(
  client: GenesysPKCEClient,
  metricId: string,
  options?: getEmployeeperformanceExternalmetricsDefinitionOptions
): Promise<ExternalMetricDefinition>;

export interface getEmployeeperformanceExternalmetricsDefinitionsOptions {
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function getEmployeeperformanceExternalmetricsDefinitions(
  client: GenesysPKCEClient,
  options?: getEmployeeperformanceExternalmetricsDefinitionsOptions
): Promise<ExternalMetricDefinitionListing>;

export declare function getEmployeeperformanceExternalmetricsDefinitionsAllPages(
  client: GenesysPKCEClient,
  options?: getEmployeeperformanceExternalmetricsDefinitionsOptions
): Promise<ExternalMetricDefinition[]>;

export interface getGamificationContestOptions {
  signal?: AbortSignal;
}
export declare function getGamificationContest(
  client: GenesysPKCEClient,
  contestId: string,
  options?: getGamificationContestOptions
): Promise<ContestsResponse>;

export interface getGamificationContestAgentsScoresOptions {
  pageNumber?: number;
  pageSize?: number;
  workday?: string;
  returnsView?: string;
  signal?: AbortSignal;
}
export declare function getGamificationContestAgentsScores(
  client: GenesysPKCEClient,
  contestId: string,
  options?: getGamificationContestAgentsScoresOptions
): Promise<ContestScoresAgentsPagedList>;

export declare function getGamificationContestAgentsScoresAllPages(
  client: GenesysPKCEClient,
  contestId: string,
  options?: getGamificationContestAgentsScoresOptions
): Promise<ContestScoresAgents[]>;

export interface getGamificationContestAgentsScoresMeOptions {
  pageNumber?: number;
  pageSize?: number;
  workday?: string;
  returnsView?: string;
  signal?: AbortSignal;
}
export declare function getGamificationContestAgentsScoresMe(
  client: GenesysPKCEClient,
  contestId: string,
  options?: getGamificationContestAgentsScoresMeOptions
): Promise<ContestScoresAgentsPagedList>;

export declare function getGamificationContestAgentsScoresMeAllPages(
  client: GenesysPKCEClient,
  contestId: string,
  options?: getGamificationContestAgentsScoresMeOptions
): Promise<ContestScoresAgents[]>;

export interface getGamificationContestAgentsScoresTrendsOptions {
  signal?: AbortSignal;
}
export declare function getGamificationContestAgentsScoresTrends(
  client: GenesysPKCEClient,
  contestId: string,
  options?: getGamificationContestAgentsScoresTrendsOptions
): Promise<ContestScoresGroupTrendList>;

export interface getGamificationContestAgentsScoresTrendsMeOptions {
  signal?: AbortSignal;
}
export declare function getGamificationContestAgentsScoresTrendsMe(
  client: GenesysPKCEClient,
  contestId: string,
  options?: getGamificationContestAgentsScoresTrendsMeOptions
): Promise<ContestScoresAgentTrendList>;

export interface getGamificationContestPrizeimageOptions {
  signal?: AbortSignal;
}
export declare function getGamificationContestPrizeimage(
  client: GenesysPKCEClient,
  contestId: string,
  prizeImageId: string,
  options?: getGamificationContestPrizeimageOptions
): Promise<PrizeImages>;

export interface getGamificationContestsOptions {
  pageNumber?: number;
  pageSize?: number;
  dateStart?: string;
  dateEnd?: string;
  status?: string[];
  sortBy?: string;
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getGamificationContests(
  client: GenesysPKCEClient,
  options?: getGamificationContestsOptions
): Promise<GetContestsEssentialsListing>;

export declare function getGamificationContestsAllPages(
  client: GenesysPKCEClient,
  options?: getGamificationContestsOptions
): Promise<ContestsEssentials[]>;

export interface getGamificationContestsMeOptions {
  pageNumber?: number;
  pageSize?: number;
  dateStart?: string;
  dateEnd?: string;
  status?: string[];
  sortBy?: string;
  sortOrder?: string;
  view?: string;
  signal?: AbortSignal;
}
export declare function getGamificationContestsMe(
  client: GenesysPKCEClient,
  options?: getGamificationContestsMeOptions
): Promise<GetContestsEssentialsListing>;

export declare function getGamificationContestsMeAllPages(
  client: GenesysPKCEClient,
  options?: getGamificationContestsMeOptions
): Promise<ContestsEssentials[]>;

export interface getGamificationInsightsOptions {
  pageSize?: number;
  pageNumber?: number;
  sortKey?: string;
  sortMetricId?: string;
  sortOrder?: string;
  userIds?: string;
  reportsTo?: string;
  signal?: AbortSignal;
}
export declare function getGamificationInsights(
  client: GenesysPKCEClient,
  filterType: string,
  filterId: string,
  granularity: string,
  comparativePeriodStartWorkday: string,
  primaryPeriodStartWorkday: string,
  options?: getGamificationInsightsOptions
): Promise<InsightsSummary>;

export declare function getGamificationInsightsAllPages(
  client: GenesysPKCEClient,
  filterType: string,
  filterId: string,
  granularity: string,
  comparativePeriodStartWorkday: string,
  primaryPeriodStartWorkday: string,
  options?: getGamificationInsightsOptions
): Promise<InsightsSummaryUserItem[]>;

export interface getGamificationInsightsDetailsOptions {
  signal?: AbortSignal;
}
export declare function getGamificationInsightsDetails(
  client: GenesysPKCEClient,
  filterType: string,
  filterId: string,
  granularity: string,
  comparativePeriodStartWorkday: string,
  primaryPeriodStartWorkday: string,
  options?: getGamificationInsightsDetailsOptions
): Promise<InsightsDetails>;

export interface getGamificationInsightsGroupsTrendsOptions {
  signal?: AbortSignal;
}
export declare function getGamificationInsightsGroupsTrends(
  client: GenesysPKCEClient,
  filterType: string,
  filterId: string,
  granularity: string,
  comparativePeriodStartWorkday: string,
  comparativePeriodEndWorkday: string,
  primaryPeriodStartWorkday: string,
  primaryPeriodEndWorkday: string,
  options?: getGamificationInsightsGroupsTrendsOptions
): Promise<InsightsTrend>;

export interface getGamificationInsightsGroupsTrendsAllOptions {
  signal?: AbortSignal;
}
export declare function getGamificationInsightsGroupsTrendsAll(
  client: GenesysPKCEClient,
  filterType: string,
  filterId: string,
  granularity: string,
  comparativePeriodStartWorkday: string,
  comparativePeriodEndWorkday: string,
  primaryPeriodStartWorkday: string,
  primaryPeriodEndWorkday: string,
  options?: getGamificationInsightsGroupsTrendsAllOptions
): Promise<InsightsTrend>;

export interface getGamificationInsightsManagersOptions {
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function getGamificationInsightsManagers(
  client: GenesysPKCEClient,
  filterType: string,
  filterId: string,
  granularity: string,
  startWorkday: string,
  options?: getGamificationInsightsManagersOptions
): Promise<InsightsAgents>;

export interface getGamificationInsightsMembersOptions {
  reportsTo?: string;
  signal?: AbortSignal;
}
export declare function getGamificationInsightsMembers(
  client: GenesysPKCEClient,
  filterType: string,
  filterId: string,
  granularity: string,
  startWorkday: string,
  options?: getGamificationInsightsMembersOptions
): Promise<InsightsAgents>;

export interface getGamificationInsightsRankingsOptions {
  sortMetricId?: string;
  sectionSize?: number;
  userIds?: string;
  reportsTo?: string;
  signal?: AbortSignal;
}
export declare function getGamificationInsightsRankings(
  client: GenesysPKCEClient,
  filterType: string,
  filterId: string,
  granularity: string,
  comparativePeriodStartWorkday: string,
  primaryPeriodStartWorkday: string,
  sortKey: string,
  options?: getGamificationInsightsRankingsOptions
): Promise<InsightsRankings>;

export interface getGamificationInsightsTrendsOptions {
  signal?: AbortSignal;
}
export declare function getGamificationInsightsTrends(
  client: GenesysPKCEClient,
  filterType: string,
  filterId: string,
  granularity: string,
  comparativePeriodStartWorkday: string,
  comparativePeriodEndWorkday: string,
  primaryPeriodStartWorkday: string,
  primaryPeriodEndWorkday: string,
  options?: getGamificationInsightsTrendsOptions
): Promise<UserInsightsTrend>;

export interface getGamificationInsightsUserDetailsOptions {
  signal?: AbortSignal;
}
export declare function getGamificationInsightsUserDetails(
  client: GenesysPKCEClient,
  userId: string,
  filterType: string,
  filterId: string,
  granularity: string,
  comparativePeriodStartWorkday: string,
  primaryPeriodStartWorkday: string,
  options?: getGamificationInsightsUserDetailsOptions
): Promise<InsightsDetails>;

export interface getGamificationInsightsUserTrendsOptions {
  signal?: AbortSignal;
}
export declare function getGamificationInsightsUserTrends(
  client: GenesysPKCEClient,
  userId: string,
  filterType: string,
  filterId: string,
  granularity: string,
  comparativePeriodStartWorkday: string,
  comparativePeriodEndWorkday: string,
  primaryPeriodStartWorkday: string,
  primaryPeriodEndWorkday: string,
  options?: getGamificationInsightsUserTrendsOptions
): Promise<UserInsightsTrend>;

export interface getGamificationLeaderboardOptions {
  metricId?: string;
  signal?: AbortSignal;
}
export declare function getGamificationLeaderboard(
  client: GenesysPKCEClient,
  startWorkday: string,
  endWorkday: string,
  options?: getGamificationLeaderboardOptions
): Promise<Leaderboard>;

export interface getGamificationLeaderboardAllOptions {
  metricId?: string;
  signal?: AbortSignal;
}
export declare function getGamificationLeaderboardAll(
  client: GenesysPKCEClient,
  filterType: string,
  filterId: string,
  startWorkday: string,
  endWorkday: string,
  options?: getGamificationLeaderboardAllOptions
): Promise<Leaderboard>;

export interface getGamificationLeaderboardAllBestpointsOptions {
  signal?: AbortSignal;
}
export declare function getGamificationLeaderboardAllBestpoints(
  client: GenesysPKCEClient,
  filterType: string,
  filterId: string,
  options?: getGamificationLeaderboardAllBestpointsOptions
): Promise<OverallBestPoints>;

export interface getGamificationLeaderboardBestpointsOptions {
  signal?: AbortSignal;
}
export declare function getGamificationLeaderboardBestpoints(
  client: GenesysPKCEClient,
  options?: getGamificationLeaderboardBestpointsOptions
): Promise<OverallBestPoints>;

export interface getGamificationMetricdefinitionOptions {
  signal?: AbortSignal;
}
export declare function getGamificationMetricdefinition(
  client: GenesysPKCEClient,
  metricDefinitionId: string,
  options?: getGamificationMetricdefinitionOptions
): Promise<MetricDefinition>;

export interface getGamificationMetricdefinitionsOptions {
  signal?: AbortSignal;
}
export declare function getGamificationMetricdefinitions(
  client: GenesysPKCEClient,
  options?: getGamificationMetricdefinitionsOptions
): Promise<GetMetricDefinitionsResponse>;

export interface getGamificationProfileOptions {
  signal?: AbortSignal;
}
export declare function getGamificationProfile(
  client: GenesysPKCEClient,
  profileId: string,
  options?: getGamificationProfileOptions
): Promise<PerformanceProfile>;

export interface getGamificationProfileMembersOptions {
  signal?: AbortSignal;
}
export declare function getGamificationProfileMembers(
  client: GenesysPKCEClient,
  profileId: string,
  options?: getGamificationProfileMembersOptions
): Promise<MemberListing>;

export interface getGamificationProfileMetricOptions {
  workday?: string;
  signal?: AbortSignal;
}
export declare function getGamificationProfileMetric(
  client: GenesysPKCEClient,
  profileId: string,
  metricId: string,
  options?: getGamificationProfileMetricOptions
): Promise<Metric>;

export interface getGamificationProfileMetricsOptions {
  expand?: string[];
  workday?: string;
  metricIds?: string;
  signal?: AbortSignal;
}
export declare function getGamificationProfileMetrics(
  client: GenesysPKCEClient,
  profileId: string,
  options?: getGamificationProfileMetricsOptions
): Promise<GetMetricResponse>;

export interface getGamificationProfileMetricsObjectivedetailsOptions {
  workday?: string;
  signal?: AbortSignal;
}
export declare function getGamificationProfileMetricsObjectivedetails(
  client: GenesysPKCEClient,
  profileId: string,
  options?: getGamificationProfileMetricsObjectivedetailsOptions
): Promise<GetMetricsResponse>;

export interface getGamificationProfilesOptions {
  signal?: AbortSignal;
}
export declare function getGamificationProfiles(
  client: GenesysPKCEClient,
  options?: getGamificationProfilesOptions
): Promise<GetProfilesResponse>;

export interface getGamificationProfilesUserOptions {
  workday?: string;
  signal?: AbortSignal;
}
export declare function getGamificationProfilesUser(
  client: GenesysPKCEClient,
  userId: string,
  options?: getGamificationProfilesUserOptions
): Promise<PerformanceProfile>;

export interface getGamificationProfilesUsersMeOptions {
  workday?: string;
  signal?: AbortSignal;
}
export declare function getGamificationProfilesUsersMe(
  client: GenesysPKCEClient,
  options?: getGamificationProfilesUsersMeOptions
): Promise<PerformanceProfile>;

export interface getGamificationScorecardsOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getGamificationScorecards(
  client: GenesysPKCEClient,
  workday: string,
  options?: getGamificationScorecardsOptions
): Promise<WorkdayMetricListing>;

export interface getGamificationScorecardsAttendanceOptions {
  signal?: AbortSignal;
}
export declare function getGamificationScorecardsAttendance(
  client: GenesysPKCEClient,
  startWorkday: string,
  endWorkday: string,
  options?: getGamificationScorecardsAttendanceOptions
): Promise<AttendanceStatusListing>;

export interface getGamificationScorecardsBestpointsOptions {
  signal?: AbortSignal;
}
export declare function getGamificationScorecardsBestpoints(
  client: GenesysPKCEClient,
  options?: getGamificationScorecardsBestpointsOptions
): Promise<UserBestPoints>;

export interface getGamificationScorecardsPointsAlltimeOptions {
  signal?: AbortSignal;
}
export declare function getGamificationScorecardsPointsAlltime(
  client: GenesysPKCEClient,
  endWorkday: string,
  options?: getGamificationScorecardsPointsAlltimeOptions
): Promise<AllTimePoints>;

export interface getGamificationScorecardsPointsAverageOptions {
  signal?: AbortSignal;
}
export declare function getGamificationScorecardsPointsAverage(
  client: GenesysPKCEClient,
  workday: string,
  options?: getGamificationScorecardsPointsAverageOptions
): Promise<SingleWorkdayAveragePoints>;

export interface getGamificationScorecardsPointsTrendsOptions {
  dayOfWeek?: string;
  signal?: AbortSignal;
}
export declare function getGamificationScorecardsPointsTrends(
  client: GenesysPKCEClient,
  startWorkday: string,
  endWorkday: string,
  options?: getGamificationScorecardsPointsTrendsOptions
): Promise<WorkdayPointsTrend>;

export interface getGamificationScorecardsProfileMetricUserValuesTrendsOptions {
  referenceWorkday?: string;
  timeZone?: string;
  signal?: AbortSignal;
}
export declare function getGamificationScorecardsProfileMetricUserValuesTrends(
  client: GenesysPKCEClient,
  profileId: string,
  metricId: string,
  userId: string,
  startWorkday: string,
  endWorkday: string,
  options?: getGamificationScorecardsProfileMetricUserValuesTrendsOptions
): Promise<MetricValueTrendAverage>;

export interface getGamificationScorecardsProfileMetricUsersValuesTrendsOptions {
  filterId?: string;
  referenceWorkday?: string;
  timeZone?: string;
  signal?: AbortSignal;
}
export declare function getGamificationScorecardsProfileMetricUsersValuesTrends(
  client: GenesysPKCEClient,
  profileId: string,
  metricId: string,
  filterType: string,
  startWorkday: string,
  endWorkday: string,
  options?: getGamificationScorecardsProfileMetricUsersValuesTrendsOptions
): Promise<MetricValueTrendAverage>;

export interface getGamificationScorecardsProfileMetricValuesTrendsOptions {
  filterType?: string;
  referenceWorkday?: string;
  timeZone?: string;
  signal?: AbortSignal;
}
export declare function getGamificationScorecardsProfileMetricValuesTrends(
  client: GenesysPKCEClient,
  profileId: string,
  metricId: string,
  startWorkday: string,
  endWorkday: string,
  options?: getGamificationScorecardsProfileMetricValuesTrendsOptions
): Promise<MetricValueTrendAverage>;

export interface getGamificationScorecardsUserOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getGamificationScorecardsUser(
  client: GenesysPKCEClient,
  userId: string,
  workday: string,
  options?: getGamificationScorecardsUserOptions
): Promise<WorkdayMetricListing>;

export interface getGamificationScorecardsUserAttendanceOptions {
  signal?: AbortSignal;
}
export declare function getGamificationScorecardsUserAttendance(
  client: GenesysPKCEClient,
  userId: string,
  startWorkday: string,
  endWorkday: string,
  options?: getGamificationScorecardsUserAttendanceOptions
): Promise<AttendanceStatusListing>;

export interface getGamificationScorecardsUserBestpointsOptions {
  signal?: AbortSignal;
}
export declare function getGamificationScorecardsUserBestpoints(
  client: GenesysPKCEClient,
  userId: string,
  options?: getGamificationScorecardsUserBestpointsOptions
): Promise<UserBestPoints>;

export interface getGamificationScorecardsUserPointsAlltimeOptions {
  signal?: AbortSignal;
}
export declare function getGamificationScorecardsUserPointsAlltime(
  client: GenesysPKCEClient,
  userId: string,
  endWorkday: string,
  options?: getGamificationScorecardsUserPointsAlltimeOptions
): Promise<AllTimePoints>;

export interface getGamificationScorecardsUserPointsTrendsOptions {
  dayOfWeek?: string;
  signal?: AbortSignal;
}
export declare function getGamificationScorecardsUserPointsTrends(
  client: GenesysPKCEClient,
  userId: string,
  startWorkday: string,
  endWorkday: string,
  options?: getGamificationScorecardsUserPointsTrendsOptions
): Promise<WorkdayPointsTrend>;

export interface getGamificationScorecardsUserValuesTrendsOptions {
  timeZone?: string;
  signal?: AbortSignal;
}
export declare function getGamificationScorecardsUserValuesTrends(
  client: GenesysPKCEClient,
  userId: string,
  startWorkday: string,
  endWorkday: string,
  options?: getGamificationScorecardsUserValuesTrendsOptions
): Promise<WorkdayValuesTrend>;

export interface getGamificationScorecardsUsersPointsAverageOptions {
  signal?: AbortSignal;
}
export declare function getGamificationScorecardsUsersPointsAverage(
  client: GenesysPKCEClient,
  filterType: string,
  filterId: string,
  workday: string,
  options?: getGamificationScorecardsUsersPointsAverageOptions
): Promise<SingleWorkdayAveragePoints>;

export interface getGamificationScorecardsUsersValuesAverageOptions {
  timeZone?: string;
  signal?: AbortSignal;
}
export declare function getGamificationScorecardsUsersValuesAverage(
  client: GenesysPKCEClient,
  filterType: string,
  filterId: string,
  workday: string,
  options?: getGamificationScorecardsUsersValuesAverageOptions
): Promise<SingleWorkdayAverageValues>;

export interface getGamificationScorecardsUsersValuesTrendsOptions {
  timeZone?: string;
  signal?: AbortSignal;
}
export declare function getGamificationScorecardsUsersValuesTrends(
  client: GenesysPKCEClient,
  filterType: string,
  filterId: string,
  startWorkday: string,
  endWorkday: string,
  options?: getGamificationScorecardsUsersValuesTrendsOptions
): Promise<WorkdayValuesTrend>;

export interface getGamificationScorecardsValuesAverageOptions {
  timeZone?: string;
  signal?: AbortSignal;
}
export declare function getGamificationScorecardsValuesAverage(
  client: GenesysPKCEClient,
  workday: string,
  options?: getGamificationScorecardsValuesAverageOptions
): Promise<SingleWorkdayAverageValues>;

export interface getGamificationScorecardsValuesTrendsOptions {
  filterType?: string;
  referenceWorkday?: string;
  timeZone?: string;
  signal?: AbortSignal;
}
export declare function getGamificationScorecardsValuesTrends(
  client: GenesysPKCEClient,
  startWorkday: string,
  endWorkday: string,
  options?: getGamificationScorecardsValuesTrendsOptions
): Promise<WorkdayValuesTrend>;

export interface getGamificationStatusOptions {
  signal?: AbortSignal;
}
export declare function getGamificationStatus(
  client: GenesysPKCEClient,
  options?: getGamificationStatusOptions
): Promise<GamificationStatus>;

export interface getGamificationTemplateOptions {
  signal?: AbortSignal;
}
export declare function getGamificationTemplate(
  client: GenesysPKCEClient,
  templateId: string,
  options?: getGamificationTemplateOptions
): Promise<ObjectiveTemplate>;

export interface getGamificationTemplatesOptions {
  signal?: AbortSignal;
}
export declare function getGamificationTemplates(
  client: GenesysPKCEClient,
  options?: getGamificationTemplatesOptions
): Promise<GetTemplatesResponse>;

export interface patchEmployeeperformanceExternalmetricsDefinitionOptions {
  signal?: AbortSignal;
}
export declare function patchEmployeeperformanceExternalmetricsDefinition(
  client: GenesysPKCEClient,
  metricId: string,
  body: ExternalMetricDefinitionUpdateRequest,
  options?: patchEmployeeperformanceExternalmetricsDefinitionOptions
): Promise<ExternalMetricDefinition>;

export interface patchGamificationContestOptions {
  signal?: AbortSignal;
}
export declare function patchGamificationContest(
  client: GenesysPKCEClient,
  contestId: string,
  body: ContestsFinalizeRequest,
  options?: patchGamificationContestOptions
): Promise<ContestsResponse>;

export interface postEmployeeperformanceExternalmetricsDataOptions {
  signal?: AbortSignal;
}
export declare function postEmployeeperformanceExternalmetricsData(
  client: GenesysPKCEClient,
  body: ExternalMetricDataWriteRequest,
  options?: postEmployeeperformanceExternalmetricsDataOptions
): Promise<ExternalMetricDataWriteResponse>;

export interface postEmployeeperformanceExternalmetricsDefinitionsOptions {
  signal?: AbortSignal;
}
export declare function postEmployeeperformanceExternalmetricsDefinitions(
  client: GenesysPKCEClient,
  body: ExternalMetricDefinitionCreateRequest,
  options?: postEmployeeperformanceExternalmetricsDefinitionsOptions
): Promise<ExternalMetricDefinition>;

export interface postGamificationContestsOptions {
  signal?: AbortSignal;
}
export declare function postGamificationContests(
  client: GenesysPKCEClient,
  body: ContestsCreateRequest,
  options?: postGamificationContestsOptions
): Promise<ContestsResponse>;

export interface postGamificationContestsUploadsPrizeimagesOptions {
  signal?: AbortSignal;
}
export declare function postGamificationContestsUploadsPrizeimages(
  client: GenesysPKCEClient,
  body: GamificationContestPrizeImageUploadUrlRequest,
  options?: postGamificationContestsUploadsPrizeimagesOptions
): Promise<UploadUrlResponse>;

export interface postGamificationProfileActivateOptions {
  signal?: AbortSignal;
}
export declare function postGamificationProfileActivate(
  client: GenesysPKCEClient,
  profileId: string,
  options?: postGamificationProfileActivateOptions
): Promise<PerformanceProfile>;

export interface postGamificationProfileDeactivateOptions {
  signal?: AbortSignal;
}
export declare function postGamificationProfileDeactivate(
  client: GenesysPKCEClient,
  profileId: string,
  options?: postGamificationProfileDeactivateOptions
): Promise<PerformanceProfile>;

export interface postGamificationProfileMembersOptions {
  signal?: AbortSignal;
}
export declare function postGamificationProfileMembers(
  client: GenesysPKCEClient,
  profileId: string,
  body: AssignUsers,
  options?: postGamificationProfileMembersOptions
): Promise<Assignment>;

export interface postGamificationProfileMembersValidateOptions {
  signal?: AbortSignal;
}
export declare function postGamificationProfileMembersValidate(
  client: GenesysPKCEClient,
  profileId: string,
  body: ValidateAssignUsers,
  options?: postGamificationProfileMembersValidateOptions
): Promise<AssignmentValidation>;

export interface postGamificationProfileMetricLinkOptions {
  signal?: AbortSignal;
}
export declare function postGamificationProfileMetricLink(
  client: GenesysPKCEClient,
  sourceProfileId: string,
  sourceMetricId: string,
  body: TargetPerformanceProfile,
  options?: postGamificationProfileMetricLinkOptions
): Promise<Metric>;

export interface postGamificationProfileMetricsOptions {
  signal?: AbortSignal;
}
export declare function postGamificationProfileMetrics(
  client: GenesysPKCEClient,
  profileId: string,
  body: CreateMetric,
  options?: postGamificationProfileMetricsOptions
): Promise<Metric>;

export interface postGamificationProfilesOptions {
  copyMetrics?: boolean;
  signal?: AbortSignal;
}
export declare function postGamificationProfiles(
  client: GenesysPKCEClient,
  body: CreatePerformanceProfile,
  options?: postGamificationProfilesOptions
): Promise<PerformanceProfile>;

export interface postGamificationProfilesUserQueryOptions {
  signal?: AbortSignal;
}
export declare function postGamificationProfilesUserQuery(
  client: GenesysPKCEClient,
  userId: string,
  body: UserProfilesInDateRangeRequest,
  options?: postGamificationProfilesUserQueryOptions
): Promise<UserProfilesInDateRange>;

export interface postGamificationProfilesUsersMeQueryOptions {
  signal?: AbortSignal;
}
export declare function postGamificationProfilesUsersMeQuery(
  client: GenesysPKCEClient,
  body: UserProfilesInDateRangeRequest,
  options?: postGamificationProfilesUsersMeQueryOptions
): Promise<UserProfilesInDateRange>;

export interface putGamificationContestOptions {
  signal?: AbortSignal;
}
export declare function putGamificationContest(
  client: GenesysPKCEClient,
  contestId: string,
  body: ContestsCreateRequest,
  options?: putGamificationContestOptions
): Promise<ContestsResponse>;

export interface putGamificationProfileOptions {
  signal?: AbortSignal;
}
export declare function putGamificationProfile(
  client: GenesysPKCEClient,
  profileId: string,
  body: PerformanceProfile,
  options?: putGamificationProfileOptions
): Promise<PerformanceProfile>;

export interface putGamificationProfileMetricOptions {
  signal?: AbortSignal;
}
export declare function putGamificationProfileMetric(
  client: GenesysPKCEClient,
  profileId: string,
  metricId: string,
  body: CreateMetric,
  options?: putGamificationProfileMetricOptions
): Promise<Metric>;

export interface putGamificationStatusOptions {
  signal?: AbortSignal;
}
export declare function putGamificationStatus(
  client: GenesysPKCEClient,
  body: GamificationStatus,
  options?: putGamificationStatusOptions
): Promise<GamificationStatus>;

