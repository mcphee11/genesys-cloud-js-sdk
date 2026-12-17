import type { GenesysPKCEClient } from './client.min.js';

export interface AnomalyConsensusAnalysis {
  /**
   * True if this method determined the detected value to be anomalous
   */
  anomalous: boolean;
  /**
   * The name of the anomaly detection algorithm used for this analysis
   * Allowed values: Chronos, IsolationForest, ZScore
   */
  consensusType: "Chronos" | "IsolationForest" | "ZScore";
  /**
   * Percentage value of the deviation from the expected value. Not specified when the expected value is 0
   */
  deviation?: number;
  /**
   * The expected value according to this method. Populated when consensusType is Chronos or ZScore
   */
  expectedValue?: number;
  /**
   * The lower bound of the normal range for this method. Populated when consensusType is Chronos or ZScore
   */
  lowerBound?: number;
  /**
   * The upper bound of the normal range for this method. Populated when consensusType is Chronos or ZScore
   */
  upperBound?: number;
}

export interface AnomalyDetectionAvailableQueue {
  /**
   * Indicates whether the queue is eligible for anomaly detection monitoring
   */
  allowed: boolean;
  /**
   * Average number of interactions offered per day for this queue over the past 90 days, rounded to the nearest whole number
   */
  averageInteractionsPerDay: number;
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
  /**
   * The timestamp when the queue was last evaluated for anomalies, in ISO-8601 format. Only present when the queue has been evaluated by the anomaly detection model
   */
  dateLastEvaluated?: string;
  /**
   * The timestamp when this monitoring configuration was last updated, in ISO-8601 format
   */
  dateModified: string;
  /**
   * The globally unique identifier for the object.
   */
  id?: string;
  /**
   * System-determined numeric value representing how anomalous the queue was when last evaluated. Only present when the queue has been evaluated by the anomaly detection model
   */
  overallAnomalyScore?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface AnomalyDetectionMonitoredQueueListing {
  entities?: AnomalyDetectionMonitoredQueue[];
  /**
   * Total count of queues monitored across all divisions in the organization
   */
  totalQueuesMonitored: number;
}

export interface AnomalyDetectionMonitoredQueuesUpdateRequest {
  /**
   * Operations to perform on queue monitoring configuration. Each operation can only be specified a maximum of once
   */
  operations: AnomalyDetectionMonitoringQueueOperation[];
}

export interface AnomalyDetectionMonitoringQueueOperation {
  /**
   * Operation to perform on the specified queues
   * Allowed values: Add, Remove
   */
  operation: "Add" | "Remove";
  /**
   * The IDs of the queues to which the operation will be applied
   */
  queueIds: string[];
}

export interface AnomalyDetectionQueueAnalysis {
  /**
   * When specified, indicates issues with the anomaly detection analysis
   * Allowed values: ModelingFailed, SparsityCheckFailed
   */
  analysisCode?: "ModelingFailed" | "SparsityCheckFailed";
  /**
   * The timestamp when the model was last updated, in ISO-8601 format
   */
  dateLastUpdated: string;
  /**
   * The media type that was analyzed
   * Allowed values: Email, Message, Voice
   */
  mediaType: "Email" | "Message" | "Voice";
  /**
   * The name of the metric for which analysis was performed
   */
  metric: string;
  /**
   * The time interval data with forecasted bounds. Not populated when analysisCode indicates an issue with the analysis
   */
  timeIntervalData?: AnomalyDetectionTimeIntervalData[];
}

export interface AnomalyDetectionQueueAnalysisResponse {
  /**
   * Anomaly analysis for each signal
   */
  analyses: AnomalyDetectionQueueAnalysis[];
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

export interface AnomalyDetectionSettingsRequest {
  /**
   * The start day of the week that will be used for weekly aggregations
   * Allowed values: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday
   */
  startDayOfWeek: "Sunday" | "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday";
  /**
   * The time zone to be used for both display and time series data evaluation of anomalies, in IANA format
   */
  timeZone: string;
}

export interface AnomalyDetectionSettingsResponse {
  /**
   * Date and time when the anomaly detection configuration was last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified: string;
  /**
   * The start day of the week that will be used for weekly aggregations
   * Allowed values: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday
   */
  startDayOfWeek: "Sunday" | "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday";
  /**
   * The time zone to be used for both display and time series data evaluation of anomalies, in IANA format
   */
  timeZone: string;
}

export interface AnomalyDetectionTimeIntervalData {
  /**
   * End time of the interval, in ISO-8601 format
   */
  dateIntervalEnd: string;
  /**
   * Start time of the interval, in ISO-8601 format
   */
  dateIntervalStart: string;
  /**
   * Expected value for this time interval
   */
  expectedValue: number;
  /**
   * Lower bound of the forecasted range
   */
  lowerBound: number;
  /**
   * Upper bound of the forecasted range
   */
  upperBound: number;
}

export interface AnomalyFilterRequest {
  /**
   * Expresses boolean logical predicates as well as dimensional filters
   */
  filters?: AnomalyQueryFilters;
  /**
   * Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
}

export interface AnomalyQueryClause {
  /**
   * The boolean operation to apply to the provided predicates
   * Allowed values: And, Or
   */
  operator: "And" | "Or";
  /**
   * The predicates within the query clause
   */
  predicates: AnomalyQueryPredicate[];
}

export interface AnomalyQueryFilters {
  /**
   * Boolean 'And/Or' logic with up to two levels of nesting. At least one of clauses or predicates is required
   */
  clauses?: AnomalyQueryClause[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: And, Or
   */
  operator: "And" | "Or";
  /**
   * Predicates to include data in the resulting query. At least one of clauses or predicates is required
   */
  predicates?: AnomalyQueryPredicate[];
}

export interface AnomalyQueryPredicate {
  /**
   * The dimension on which to filter
   * Allowed values: AnomalyScorePercent, DateIntervalStart, DivisionId, FalsePositive, MediaType, Metric, QueueId
   */
  dimension: "AnomalyScorePercent" | "DateIntervalStart" | "DivisionId" | "FalsePositive" | "MediaType" | "Metric" | "QueueId";
  /**
   * The operator to use for the predicate
   * Allowed values: Equals, GreaterThan, GreaterThanOrEquals, LessThan, LessThanOrEquals
   */
  operator: "Equals" | "GreaterThan" | "GreaterThanOrEquals" | "LessThan" | "LessThanOrEquals";
  /**
   * The value against which to compare
   */
  value: Record<string, unknown>;
}

export interface AnomalyQueryRequest {
  /**
   * Expresses boolean logical predicates as well as dimensional filters
   */
  filters?: AnomalyQueryFilters;
  /**
   * Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * The page number to retrieve
   */
  pageNumber: number;
  /**
   * The number of items to return per page
   */
  pageSize: number;
}

export interface AnomalySummary {
  /**
   * The number of anomalies detected in the time window
   */
  anomalyCount: number;
  /**
   * The end of the time interval for the anomaly summary count, in ISO-8601 format
   */
  dateIntervalEnd: string;
  /**
   * The start of the time interval for the anomaly summary count, in ISO-8601 format
   */
  dateIntervalStart: string;
}

export interface AnomalySummaryRequest {
  /**
   * Expresses boolean logical predicates as well as dimensional filters
   */
  filters?: AnomalyQueryFilters;
  /**
   * Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * The summary settings which include the granularity for time window grouping
   */
  settings: AnomalySummarySettings;
}

export interface AnomalySummaryResponse {
  /**
   * Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * The summarized anomaly count for each time window
   */
  summaries: AnomalySummary[];
  /**
   * The time zone identifier for the organization, in IANA format
   */
  timeZone: string;
}

export interface AnomalySummarySettings {
  /**
   * The granularity used for grouping anomaly counts into time windows
   * Allowed values: HalfHour, Day, Week
   */
  granularity: "HalfHour" | "Day" | "Week";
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

export interface QueueAnomalyExport {
  /**
   * Percentage value (0-100) representing confidence that the detected value is anomalous
   */
  anomalyScorePercent: number;
  /**
   * The consensus methods used for analysis and their metadata
   */
  consensusAnalyses: AnomalyConsensusAnalysis[];
  /**
   * The date and time at which the anomaly was detected, in ISO-8601 format
   */
  dateAnomalyDetected: string;
  /**
   * The date and time when this anomaly expires, in ISO-8601 format
   */
  dateExpires: string;
  /**
   * The end of the measured time period during which the anomaly was detected, in ISO-8601 format
   */
  dateIntervalEnd: string;
  /**
   * The beginning of the measured time period during which the anomaly was detected, in ISO-8601 format
   */
  dateIntervalStart: string;
  /**
   * The date and time at which this anomaly was last modified, in ISO-8601 format
   */
  dateModified: string;
  /**
   * The historical value that was analyzed
   */
  detectedValue: number;
  /**
   * Percentage deviation from the expected value
   */
  deviation?: number;
  /**
   * The ID of the division in which the anomaly was detected
   */
  divisionId: string;
  /**
   * The expected value based on historical data
   */
  expectedValue: number;
  /**
   * Indicates whether the anomaly has been flagged as a false positive
   */
  falsePositive: boolean;
  /**
   * The ID of the queue anomaly
   */
  id: string;
  /**
   * The lower bound of the normal range
   */
  lowerBound: number;
  /**
   * The media type associated with the detected anomaly
   * Allowed values: Email, Message, Voice
   */
  mediaType: "Email" | "Message" | "Voice";
  /**
   * The name of the metric for which the anomaly was detected
   */
  metric: string;
  /**
   * The ID of the queue for which the anomaly was detected
   */
  queueId: string;
  /**
   * The upper bound of the normal range
   */
  upperBound: number;
}

export interface QueueAnomalyExportJob {
  /**
   * Anomalies always come through downloadUrl, the schema included here is just for documentation
   */
  downloadTemplate?: QueueAnomalyExportJobTemplate;
  /**
   * The URL from which to download the completed export. Populated when status is Complete
   */
  downloadUrl?: string;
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
   * The status of the export job
   * Allowed values: Processing, Complete, Error
   */
  status: "Processing" | "Complete" | "Error";
}

export interface QueueAnomalyExportJobTemplate {
  entities?: QueueAnomalyExport[];
}

export interface QueueAnomalyQueryListing {
  entities?: QueueAnomalyResponse[];
  firstUri?: string;
  /**
   * Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  selfUri?: string;
  /**
   * The time zone identifier for the organization, in IANA format
   */
  timeZone: string;
  total?: number;
}

export interface QueueAnomalyResponse {
  /**
   * Percentage value (0-100) representing confidence that the detected value is anomalous
   */
  anomalyScorePercent: number;
  /**
   * The consensus methods used for analysis and their metadata
   */
  consensusAnalyses: AnomalyConsensusAnalysis[];
  /**
   * The date and time at which the anomaly was detected, in ISO-8601 format
   */
  dateAnomalyDetected: string;
  /**
   * The date and time when this anomaly expires, in ISO-8601 format
   */
  dateExpires: string;
  /**
   * The end of the measured time period during which the anomaly was detected, in ISO-8601 format
   */
  dateIntervalEnd: string;
  /**
   * The beginning of the measured time period during which the anomaly was detected, in ISO-8601 format
   */
  dateIntervalStart: string;
  /**
   * The date and time at which this anomaly was last modified, in ISO-8601 format
   */
  dateModified: string;
  /**
   * The historical value that was analyzed
   */
  detectedValue: number;
  /**
   * Percentage deviation from the expected value
   */
  deviation?: number;
  /**
   * The division in which the anomaly was detected
   */
  division: DivisionReference;
  /**
   * The expected value based on historical data
   */
  expectedValue: number;
  /**
   * Indicates whether the anomaly has been flagged as a false positive
   */
  falsePositive: boolean;
  /**
   * The ID of the queue anomaly
   */
  id: string;
  /**
   * The lower bound of the normal range
   */
  lowerBound: number;
  /**
   * The media type associated with the detected anomaly
   * Allowed values: Email, Message, Voice
   */
  mediaType: "Email" | "Message" | "Voice";
  /**
   * The name of the metric for which the anomaly was detected
   */
  metric: string;
  /**
   * The queue for which the anomaly was detected
   */
  queue: QueueReference;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The upper bound of the normal range
   */
  upperBound: number;
}

export interface QueueAnomalyUpdateRequest {
  /**
   * Indicates whether the anomaly has been flagged as a false positive
   */
  falsePositive: boolean;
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

/** Options for {@link getSignalsAnomalydetectionQueueAnalysis}. */
export interface getSignalsAnomalydetectionQueueAnalysisOptions {
  /**
   * The metrics by which to filter the analysis. When not specified, returns all metrics
   * Allowed values: nOffered, tTalkCompleteAverage, oAnsweredPercent, oAbandonPercent, oServiceLevel, tAnsweredMax, tAnsweredAverage, tAcwAverage, tHeldCompleteAverage, tHandleMax, tHandleAverage, nHandled, nTransferred
   */
  metrics?: string[];
  /**
   * The media types by which to filter the analysis. When not specified, returns analysis for Email, Message, and Voice
   * Allowed values: Email, Message, Voice
   */
  mediaTypes?: ("Email" | "Message" | "Voice")[];
  /**
   * The start of the time range for the analysis, in ISO-8601 format. If not specified, defaults to 48 hours before the most recent UTC midnight
   */
  startTime?: string;
  /**
   * The end of the time range for the analysis, in ISO-8601 format. If not specified, defaults to 48 hours after the most recent UTC midnight
   */
  endTime?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSignalsAnomalydetectionQueueAnalysis calls the GET /api/v2/signals/anomalydetection/queues/{queueId}/analysis endpoint. Get forecasted bounds and analysis for the specified queue
 */
export declare function getSignalsAnomalydetectionQueueAnalysis(
  client: GenesysPKCEClient,
  queueId: string,
  options?: getSignalsAnomalydetectionQueueAnalysisOptions
): Promise<AnomalyDetectionQueueAnalysisResponse>;

/** Options for {@link getSignalsAnomalydetectionQueueAnomaliesExportsJob}. */
export interface getSignalsAnomalydetectionQueueAnomaliesExportsJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSignalsAnomalydetectionQueueAnomaliesExportsJob calls the GET /api/v2/signals/anomalydetection/queue/anomalies/exports/jobs/{jobId} endpoint. Get status of the queue anomaly export job
 */
export declare function getSignalsAnomalydetectionQueueAnomaliesExportsJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getSignalsAnomalydetectionQueueAnomaliesExportsJobOptions
): Promise<QueueAnomalyExportJob>;

/** Options for {@link getSignalsAnomalydetectionQueueAnomaly}. */
export interface getSignalsAnomalydetectionQueueAnomalyOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSignalsAnomalydetectionQueueAnomaly calls the GET /api/v2/signals/anomalydetection/queue/anomalies/{anomalyId} endpoint. Get a queue anomaly by ID
 */
export declare function getSignalsAnomalydetectionQueueAnomaly(
  client: GenesysPKCEClient,
  anomalyId: string,
  options?: getSignalsAnomalydetectionQueueAnomalyOptions
): Promise<QueueAnomalyResponse>;

/** Options for {@link getSignalsAnomalydetectionQueuesAvailable}. */
export interface getSignalsAnomalydetectionQueuesAvailableOptions {
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Page size. Max is 1000.
   * Default: 50
   */
  pageSize?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSignalsAnomalydetectionQueuesAvailable calls the GET /api/v2/signals/anomalydetection/queues/available endpoint. Get queues available for anomaly detection monitoring
 */
export declare function getSignalsAnomalydetectionQueuesAvailable(
  client: GenesysPKCEClient,
  options?: getSignalsAnomalydetectionQueuesAvailableOptions
): Promise<AnomalyDetectionAvailableQueueListing>;

/**
 * getSignalsAnomalydetectionQueuesAvailableAllPages calls the GET /api/v2/signals/anomalydetection/queues/available endpoint for every page and returns all entities. Get queues available for anomaly detection monitoring
 */
export declare function getSignalsAnomalydetectionQueuesAvailableAllPages(
  client: GenesysPKCEClient,
  options?: getSignalsAnomalydetectionQueuesAvailableOptions
): Promise<AnomalyDetectionAvailableQueue[]>;

/** Options for {@link getSignalsAnomalydetectionQueuesMonitored}. */
export interface getSignalsAnomalydetectionQueuesMonitoredOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSignalsAnomalydetectionQueuesMonitored calls the GET /api/v2/signals/anomalydetection/queues/monitored endpoint. Get the list of queues currently enabled for anomaly detection monitoring
 */
export declare function getSignalsAnomalydetectionQueuesMonitored(
  client: GenesysPKCEClient,
  options?: getSignalsAnomalydetectionQueuesMonitoredOptions
): Promise<AnomalyDetectionMonitoredQueueListing>;

/** Options for {@link getSignalsAnomalydetectionSettings}. */
export interface getSignalsAnomalydetectionSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSignalsAnomalydetectionSettings calls the GET /api/v2/signals/anomalydetection/settings endpoint. Get organization specific anomaly settings
 */
export declare function getSignalsAnomalydetectionSettings(
  client: GenesysPKCEClient,
  options?: getSignalsAnomalydetectionSettingsOptions
): Promise<AnomalyDetectionSettingsResponse>;

/** Options for {@link patchSignalsAnomalydetectionQueueAnomaly}. */
export interface patchSignalsAnomalydetectionQueueAnomalyOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchSignalsAnomalydetectionQueueAnomaly calls the PATCH /api/v2/signals/anomalydetection/queue/anomalies/{anomalyId} endpoint. Update a queue anomaly by ID
 */
export declare function patchSignalsAnomalydetectionQueueAnomaly(
  client: GenesysPKCEClient,
  anomalyId: string,
  body: QueueAnomalyUpdateRequest,
  options?: patchSignalsAnomalydetectionQueueAnomalyOptions
): Promise<QueueAnomalyResponse>;

/** Options for {@link patchSignalsAnomalydetectionQueuesMonitored}. */
export interface patchSignalsAnomalydetectionQueuesMonitoredOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchSignalsAnomalydetectionQueuesMonitored calls the PATCH /api/v2/signals/anomalydetection/queues/monitored endpoint. Add or remove queues from anomaly detection monitoring
 */
export declare function patchSignalsAnomalydetectionQueuesMonitored(
  client: GenesysPKCEClient,
  body: AnomalyDetectionMonitoredQueuesUpdateRequest,
  options?: patchSignalsAnomalydetectionQueuesMonitoredOptions
): Promise<AnomalyDetectionMonitoredQueueListing>;

/** Options for {@link postSignalsAnomalydetectionQueueAnomaliesExportsJobs}. */
export interface postSignalsAnomalydetectionQueueAnomaliesExportsJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postSignalsAnomalydetectionQueueAnomaliesExportsJobs calls the POST /api/v2/signals/anomalydetection/queue/anomalies/exports/jobs endpoint. Create a queue anomaly export job
 */
export declare function postSignalsAnomalydetectionQueueAnomaliesExportsJobs(
  client: GenesysPKCEClient,
  body: AnomalyFilterRequest,
  options?: postSignalsAnomalydetectionQueueAnomaliesExportsJobsOptions
): Promise<QueueAnomalyExportJob>;

/** Options for {@link postSignalsAnomalydetectionQueueAnomaliesQuery}. */
export interface postSignalsAnomalydetectionQueueAnomaliesQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postSignalsAnomalydetectionQueueAnomaliesQuery calls the POST /api/v2/signals/anomalydetection/queue/anomalies/query endpoint. Query for queue anomalies
 */
export declare function postSignalsAnomalydetectionQueueAnomaliesQuery(
  client: GenesysPKCEClient,
  body: AnomalyQueryRequest,
  options?: postSignalsAnomalydetectionQueueAnomaliesQueryOptions
): Promise<QueueAnomalyQueryListing>;

/** Options for {@link postSignalsAnomalydetectionQueueAnomaliesSummary}. */
export interface postSignalsAnomalydetectionQueueAnomaliesSummaryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postSignalsAnomalydetectionQueueAnomaliesSummary calls the POST /api/v2/signals/anomalydetection/queue/anomalies/summary endpoint. Get summary of queue anomalies
 */
export declare function postSignalsAnomalydetectionQueueAnomaliesSummary(
  client: GenesysPKCEClient,
  body: AnomalySummaryRequest,
  options?: postSignalsAnomalydetectionQueueAnomaliesSummaryOptions
): Promise<AnomalySummaryResponse>;

/** Options for {@link putSignalsAnomalydetectionSettings}. */
export interface putSignalsAnomalydetectionSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putSignalsAnomalydetectionSettings calls the PUT /api/v2/signals/anomalydetection/settings endpoint. Update organization specific anomaly settings
 */
export declare function putSignalsAnomalydetectionSettings(
  client: GenesysPKCEClient,
  body: AnomalyDetectionSettingsRequest,
  options?: putSignalsAnomalydetectionSettingsOptions
): Promise<AnomalyDetectionSettingsResponse>;

