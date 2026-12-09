import type { GenesysPKCEClient } from './client.min.js';

export interface AnomalyConsensusAnalysis {
  anomalous: boolean;
  consensusType: "Chronos" | "IsolationForest" | "ZScore";
  deviation?: number;
  expectedValue?: number;
  lowerBound?: number;
  upperBound?: number;
}

export interface AnomalyDetectionAvailableQueue {
  allowed: boolean;
  averageInteractionsPerDay: number;
  id?: string;
  selfUri?: string;
}

export interface AnomalyDetectionAvailableQueueListing {
  entities?: AnomalyDetectionAvailableQueue[];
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

export interface AnomalyDetectionMonitoredQueue {
  dateLastEvaluated?: string;
  dateModified: string;
  id?: string;
  overallAnomalyScore?: number;
  selfUri?: string;
}

export interface AnomalyDetectionMonitoredQueueListing {
  entities?: AnomalyDetectionMonitoredQueue[];
  totalQueuesMonitored: number;
}

export interface AnomalyDetectionMonitoredQueuesUpdateRequest {
  operations: AnomalyDetectionMonitoringQueueOperation[];
}

export interface AnomalyDetectionMonitoringQueueOperation {
  operation: "Add" | "Remove";
  queueIds: string[];
}

export interface AnomalyDetectionQueueAnalysis {
  analysisCode?: "ModelingFailed" | "SparsityCheckFailed";
  dateLastUpdated: string;
  mediaType: "Email" | "Message" | "Voice";
  metric: string;
  timeIntervalData?: AnomalyDetectionTimeIntervalData[];
}

export interface AnomalyDetectionQueueAnalysisResponse {
  analyses: AnomalyDetectionQueueAnalysis[];
  id?: string;
  selfUri?: string;
}

export interface AnomalyDetectionSettingsRequest {
  startDayOfWeek: "Sunday" | "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday";
  timeZone: string;
}

export interface AnomalyDetectionSettingsResponse {
  dateModified: string;
  startDayOfWeek: "Sunday" | "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday";
  timeZone: string;
}

export interface AnomalyDetectionTimeIntervalData {
  dateIntervalEnd: string;
  dateIntervalStart: string;
  expectedValue: number;
  lowerBound: number;
  upperBound: number;
}

export interface AnomalyFilterRequest {
  filters?: AnomalyQueryFilters;
  interval: string;
}

export interface AnomalyQueryClause {
  operator: "And" | "Or";
  predicates: AnomalyQueryPredicate[];
}

export interface AnomalyQueryFilters {
  clauses?: AnomalyQueryClause[];
  operator: "And" | "Or";
  predicates?: AnomalyQueryPredicate[];
}

export interface AnomalyQueryPredicate {
  dimension: "AnomalyScorePercent" | "DateIntervalStart" | "DivisionId" | "FalsePositive" | "MediaType" | "Metric" | "QueueId";
  operator: "Equals" | "GreaterThan" | "GreaterThanOrEquals" | "LessThan" | "LessThanOrEquals";
  value: Record<string, unknown>;
}

export interface AnomalyQueryRequest {
  filters?: AnomalyQueryFilters;
  interval: string;
  pageNumber: number;
  pageSize: number;
}

export interface AnomalySummary {
  anomalyCount: number;
  dateIntervalEnd: string;
  dateIntervalStart: string;
}

export interface AnomalySummaryRequest {
  filters?: AnomalyQueryFilters;
  interval: string;
  settings: AnomalySummarySettings;
}

export interface AnomalySummaryResponse {
  interval: string;
  summaries: AnomalySummary[];
  timeZone: string;
}

export interface AnomalySummarySettings {
  granularity: "HalfHour" | "Day" | "Week";
}

export interface DivisionReference {
  id?: string;
  selfUri?: string;
}

export interface QueueAnomalyExport {
  anomalyScorePercent: number;
  consensusAnalyses: AnomalyConsensusAnalysis[];
  dateAnomalyDetected: string;
  dateExpires: string;
  dateIntervalEnd: string;
  dateIntervalStart: string;
  dateModified: string;
  detectedValue: number;
  deviation?: number;
  divisionId: string;
  expectedValue: number;
  falsePositive: boolean;
  id: string;
  lowerBound: number;
  mediaType: "Email" | "Message" | "Voice";
  metric: string;
  queueId: string;
  upperBound: number;
}

export interface QueueAnomalyExportJob {
  downloadTemplate?: QueueAnomalyExportJobTemplate;
  downloadUrl?: string;
  id?: string;
  selfUri?: string;
  status: "Processing" | "Complete" | "Error";
}

export interface QueueAnomalyExportJobTemplate {
  entities?: QueueAnomalyExport[];
}

export interface QueueAnomalyQueryListing {
  entities?: QueueAnomalyResponse[];
  firstUri?: string;
  interval: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  selfUri?: string;
  timeZone: string;
  total?: number;
}

export interface QueueAnomalyResponse {
  anomalyScorePercent: number;
  consensusAnalyses: AnomalyConsensusAnalysis[];
  dateAnomalyDetected: string;
  dateExpires: string;
  dateIntervalEnd: string;
  dateIntervalStart: string;
  dateModified: string;
  detectedValue: number;
  deviation?: number;
  division: DivisionReference;
  expectedValue: number;
  falsePositive: boolean;
  id: string;
  lowerBound: number;
  mediaType: "Email" | "Message" | "Voice";
  metric: string;
  queue: QueueReference;
  selfUri?: string;
  upperBound: number;
}

export interface QueueAnomalyUpdateRequest {
  falsePositive: boolean;
}

export interface QueueReference {
  id?: string;
  selfUri?: string;
}

export interface getSignalsAnomalydetectionQueueAnalysisOptions {
  metrics?: string[];
  mediaTypes?: string[];
  startTime?: string;
  endTime?: string;
  signal?: AbortSignal;
}
export declare function getSignalsAnomalydetectionQueueAnalysis(
  client: GenesysPKCEClient,
  queueId: string,
  options?: getSignalsAnomalydetectionQueueAnalysisOptions
): Promise<AnomalyDetectionQueueAnalysisResponse>;

export interface getSignalsAnomalydetectionQueueAnomaliesExportsJobOptions {
  signal?: AbortSignal;
}
export declare function getSignalsAnomalydetectionQueueAnomaliesExportsJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getSignalsAnomalydetectionQueueAnomaliesExportsJobOptions
): Promise<QueueAnomalyExportJob>;

export interface getSignalsAnomalydetectionQueueAnomalyOptions {
  signal?: AbortSignal;
}
export declare function getSignalsAnomalydetectionQueueAnomaly(
  client: GenesysPKCEClient,
  anomalyId: string,
  options?: getSignalsAnomalydetectionQueueAnomalyOptions
): Promise<QueueAnomalyResponse>;

export interface getSignalsAnomalydetectionQueuesAvailableOptions {
  pageNumber?: number;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getSignalsAnomalydetectionQueuesAvailable(
  client: GenesysPKCEClient,
  options?: getSignalsAnomalydetectionQueuesAvailableOptions
): Promise<AnomalyDetectionAvailableQueueListing>;

export declare function getSignalsAnomalydetectionQueuesAvailableAllPages(
  client: GenesysPKCEClient,
  options?: getSignalsAnomalydetectionQueuesAvailableOptions
): Promise<AnomalyDetectionAvailableQueue[]>;

export interface getSignalsAnomalydetectionQueuesMonitoredOptions {
  signal?: AbortSignal;
}
export declare function getSignalsAnomalydetectionQueuesMonitored(
  client: GenesysPKCEClient,
  options?: getSignalsAnomalydetectionQueuesMonitoredOptions
): Promise<AnomalyDetectionMonitoredQueueListing>;

export interface getSignalsAnomalydetectionSettingsOptions {
  signal?: AbortSignal;
}
export declare function getSignalsAnomalydetectionSettings(
  client: GenesysPKCEClient,
  options?: getSignalsAnomalydetectionSettingsOptions
): Promise<AnomalyDetectionSettingsResponse>;

export interface patchSignalsAnomalydetectionQueueAnomalyOptions {
  signal?: AbortSignal;
}
export declare function patchSignalsAnomalydetectionQueueAnomaly(
  client: GenesysPKCEClient,
  anomalyId: string,
  body: QueueAnomalyUpdateRequest,
  options?: patchSignalsAnomalydetectionQueueAnomalyOptions
): Promise<QueueAnomalyResponse>;

export interface patchSignalsAnomalydetectionQueuesMonitoredOptions {
  signal?: AbortSignal;
}
export declare function patchSignalsAnomalydetectionQueuesMonitored(
  client: GenesysPKCEClient,
  body: AnomalyDetectionMonitoredQueuesUpdateRequest,
  options?: patchSignalsAnomalydetectionQueuesMonitoredOptions
): Promise<AnomalyDetectionMonitoredQueueListing>;

export interface postSignalsAnomalydetectionQueueAnomaliesExportsJobsOptions {
  signal?: AbortSignal;
}
export declare function postSignalsAnomalydetectionQueueAnomaliesExportsJobs(
  client: GenesysPKCEClient,
  body: AnomalyFilterRequest,
  options?: postSignalsAnomalydetectionQueueAnomaliesExportsJobsOptions
): Promise<QueueAnomalyExportJob>;

export interface postSignalsAnomalydetectionQueueAnomaliesQueryOptions {
  signal?: AbortSignal;
}
export declare function postSignalsAnomalydetectionQueueAnomaliesQuery(
  client: GenesysPKCEClient,
  body: AnomalyQueryRequest,
  options?: postSignalsAnomalydetectionQueueAnomaliesQueryOptions
): Promise<QueueAnomalyQueryListing>;

export interface postSignalsAnomalydetectionQueueAnomaliesSummaryOptions {
  signal?: AbortSignal;
}
export declare function postSignalsAnomalydetectionQueueAnomaliesSummary(
  client: GenesysPKCEClient,
  body: AnomalySummaryRequest,
  options?: postSignalsAnomalydetectionQueueAnomaliesSummaryOptions
): Promise<AnomalySummaryResponse>;

export interface putSignalsAnomalydetectionSettingsOptions {
  signal?: AbortSignal;
}
export declare function putSignalsAnomalydetectionSettings(
  client: GenesysPKCEClient,
  body: AnomalyDetectionSettingsRequest,
  options?: putSignalsAnomalydetectionSettingsOptions
): Promise<AnomalyDetectionSettingsResponse>;

