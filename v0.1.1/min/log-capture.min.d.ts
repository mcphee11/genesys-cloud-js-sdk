import type { GenesysPKCEClient } from './client.min.js';

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface LogCaptureDownloadExecutionResponse {
  /**
   * Start date of file download execution. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateStart: string;
  /**
   * Url of a file with query result.
   * @readonly
   */
  fileUrl: string;
  /**
   * Id of file download job.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Execution state of the download.
   * Allowed values: Running, Failed, Succeeded
   * @readonly
   */
  state: "Running" | "Failed" | "Succeeded";
  /**
   * Details of the user that created the job
   * @readonly
   */
  user: AddressableEntityRef;
}

export interface LogCaptureQueryRequest {
  /**
   * Date and time range to query. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * Order of results. Default order is ASC.
   * Allowed values: ASC, DESC
   */
  sortOrder?: "ASC" | "DESC";
  /**
   * Id of the user to query.
   */
  userId: string;
}

export interface LogCaptureQueryResponse {
  entities?: LogEntry[];
  nextUri?: string;
  selfUri?: string;
}

export interface LogCaptureUserConfiguration {
  /**
   * Indicates the method by which the logs were captured.
   * Allowed values: OnDemand, Scheduled
   * @readonly
   */
  captureMethod?: "OnDemand" | "Scheduled";
  /**
   * Indicates when log capture will be turned off for the user. (Must be within 24 hours). Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateExpired: string;
  /**
   * Indicates when log capture was enabled for the user. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateStarted?: string;
  /**
   * The ID of the user for which log capture is configured.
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
 * List of log capture user configurations including total count and entities
 */
export interface LogCaptureUserConfigurationListing {
  entities?: LogCaptureUserConfiguration[];
  selfUri?: string;
  total?: number;
}

export interface LogCaptureUserConfigurationResponse {
  /**
   * Indicates when log capture will be turned off for the user. (Must be within 24 hours). Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateExpired: string;
  /**
   * Indicates when log capture was enabled for the user. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateStarted?: string;
  /**
   * The ID of the user for which log capture is configured.
   * @readonly
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface LogEntry {
  /**
   * Level of log entry
   */
  level?: string;
  /**
   * Log message
   */
  message?: string;
  /**
   * Timestamp of log entry
   */
  timestamp?: number;
}

/** Options for {@link deleteDiagnosticsLogcaptureBrowserUser}. */
export interface deleteDiagnosticsLogcaptureBrowserUserOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteDiagnosticsLogcaptureBrowserUser calls the DELETE /api/v2/diagnostics/logcapture/browser/users/{userId} endpoint. Disable browser log capture for the user
 */
export declare function deleteDiagnosticsLogcaptureBrowserUser(
  client: GenesysPKCEClient,
  userId: string,
  options?: deleteDiagnosticsLogcaptureBrowserUserOptions
): Promise<void>;

/** Options for {@link getDiagnosticsLogcaptureBrowserEntriesDownloadJob}. */
export interface getDiagnosticsLogcaptureBrowserEntriesDownloadJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getDiagnosticsLogcaptureBrowserEntriesDownloadJob calls the GET /api/v2/diagnostics/logcapture/browser/entries/download/jobs/{jobId} endpoint. Gets status of async download execution
 */
export declare function getDiagnosticsLogcaptureBrowserEntriesDownloadJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getDiagnosticsLogcaptureBrowserEntriesDownloadJobOptions
): Promise<LogCaptureDownloadExecutionResponse>;

/** Options for {@link getDiagnosticsLogcaptureBrowserUser}. */
export interface getDiagnosticsLogcaptureBrowserUserOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getDiagnosticsLogcaptureBrowserUser calls the GET /api/v2/diagnostics/logcapture/browser/users/{userId} endpoint. Get log capture configuration for the user
 */
export declare function getDiagnosticsLogcaptureBrowserUser(
  client: GenesysPKCEClient,
  userId: string,
  options?: getDiagnosticsLogcaptureBrowserUserOptions
): Promise<LogCaptureUserConfigurationResponse>;

/** Options for {@link getDiagnosticsLogcaptureBrowserUsers}. */
export interface getDiagnosticsLogcaptureBrowserUsersOptions {
  /**
   * Include expired users with log captures still available for search or download
   * Default: false
   */
  includeExpired?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getDiagnosticsLogcaptureBrowserUsers calls the GET /api/v2/diagnostics/logcapture/browser/users endpoint. Get all log capture enabled users for an org
 */
export declare function getDiagnosticsLogcaptureBrowserUsers(
  client: GenesysPKCEClient,
  options?: getDiagnosticsLogcaptureBrowserUsersOptions
): Promise<LogCaptureUserConfigurationListing>;

/** Options for {@link postDiagnosticsLogcaptureBrowserEntriesDownloadJobs}. */
export interface postDiagnosticsLogcaptureBrowserEntriesDownloadJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postDiagnosticsLogcaptureBrowserEntriesDownloadJobs calls the POST /api/v2/diagnostics/logcapture/browser/entries/download/jobs endpoint. Creates an async download execution
 */
export declare function postDiagnosticsLogcaptureBrowserEntriesDownloadJobs(
  client: GenesysPKCEClient,
  body: LogCaptureQueryRequest,
  options?: postDiagnosticsLogcaptureBrowserEntriesDownloadJobsOptions
): Promise<LogCaptureDownloadExecutionResponse>;

/** Options for {@link postDiagnosticsLogcaptureBrowserEntriesQuery}. */
export interface postDiagnosticsLogcaptureBrowserEntriesQueryOptions {
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /**
   * Number of entities to return. Maximum of 200.
   */
  pageSize?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postDiagnosticsLogcaptureBrowserEntriesQuery calls the POST /api/v2/diagnostics/logcapture/browser/entries/query endpoint. Query collected log entries. It returns a limited amount of records, to get all records use download endpoint.
 */
export declare function postDiagnosticsLogcaptureBrowserEntriesQuery(
  client: GenesysPKCEClient,
  body: LogCaptureQueryRequest,
  options?: postDiagnosticsLogcaptureBrowserEntriesQueryOptions
): Promise<LogCaptureQueryResponse>;

/** Options for {@link postDiagnosticsLogcaptureBrowserUser}. */
export interface postDiagnosticsLogcaptureBrowserUserOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postDiagnosticsLogcaptureBrowserUser calls the POST /api/v2/diagnostics/logcapture/browser/users/{userId} endpoint. Enable log capture for a user or update expiration
 */
export declare function postDiagnosticsLogcaptureBrowserUser(
  client: GenesysPKCEClient,
  userId: string,
  body: LogCaptureUserConfiguration,
  options?: postDiagnosticsLogcaptureBrowserUserOptions
): Promise<LogCaptureUserConfiguration>;

