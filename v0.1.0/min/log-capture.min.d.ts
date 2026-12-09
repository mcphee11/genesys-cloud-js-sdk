import type { GenesysPKCEClient } from './client.min.js';

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface LogCaptureDownloadExecutionResponse {
  dateStart: string;
  fileUrl: string;
  id: string;
  selfUri?: string;
  state: "Running" | "Failed" | "Succeeded";
  user: AddressableEntityRef;
}

export interface LogCaptureQueryRequest {
  interval: string;
  sortOrder?: "ASC" | "DESC";
  userId: string;
}

export interface LogCaptureQueryResponse {
  entities?: LogEntry[];
  nextUri?: string;
  selfUri?: string;
}

export interface LogCaptureUserConfiguration {
  captureMethod?: "OnDemand" | "Scheduled";
  dateExpired: string;
  dateStarted?: string;
  id?: string;
  selfUri?: string;
}

export interface LogCaptureUserConfigurationListing {
  entities?: LogCaptureUserConfiguration[];
  selfUri?: string;
  total?: number;
}

export interface LogCaptureUserConfigurationResponse {
  dateExpired: string;
  dateStarted?: string;
  id?: string;
  selfUri?: string;
}

export interface LogEntry {
  level?: string;
  message?: string;
  timestamp?: number;
}

export interface deleteDiagnosticsLogcaptureBrowserUserOptions {
  signal?: AbortSignal;
}
export declare function deleteDiagnosticsLogcaptureBrowserUser(
  client: GenesysPKCEClient,
  userId: string,
  options?: deleteDiagnosticsLogcaptureBrowserUserOptions
): Promise<void>;

export interface getDiagnosticsLogcaptureBrowserEntriesDownloadJobOptions {
  signal?: AbortSignal;
}
export declare function getDiagnosticsLogcaptureBrowserEntriesDownloadJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getDiagnosticsLogcaptureBrowserEntriesDownloadJobOptions
): Promise<LogCaptureDownloadExecutionResponse>;

export interface getDiagnosticsLogcaptureBrowserUserOptions {
  signal?: AbortSignal;
}
export declare function getDiagnosticsLogcaptureBrowserUser(
  client: GenesysPKCEClient,
  userId: string,
  options?: getDiagnosticsLogcaptureBrowserUserOptions
): Promise<LogCaptureUserConfigurationResponse>;

export interface getDiagnosticsLogcaptureBrowserUsersOptions {
  includeExpired?: boolean;
  signal?: AbortSignal;
}
export declare function getDiagnosticsLogcaptureBrowserUsers(
  client: GenesysPKCEClient,
  options?: getDiagnosticsLogcaptureBrowserUsersOptions
): Promise<LogCaptureUserConfigurationListing>;

export interface postDiagnosticsLogcaptureBrowserEntriesDownloadJobsOptions {
  signal?: AbortSignal;
}
export declare function postDiagnosticsLogcaptureBrowserEntriesDownloadJobs(
  client: GenesysPKCEClient,
  body: LogCaptureQueryRequest,
  options?: postDiagnosticsLogcaptureBrowserEntriesDownloadJobsOptions
): Promise<LogCaptureDownloadExecutionResponse>;

export interface postDiagnosticsLogcaptureBrowserEntriesQueryOptions {
  after?: string;
  pageSize?: string;
  signal?: AbortSignal;
}
export declare function postDiagnosticsLogcaptureBrowserEntriesQuery(
  client: GenesysPKCEClient,
  body: LogCaptureQueryRequest,
  options?: postDiagnosticsLogcaptureBrowserEntriesQueryOptions
): Promise<LogCaptureQueryResponse>;

export interface postDiagnosticsLogcaptureBrowserUserOptions {
  signal?: AbortSignal;
}
export declare function postDiagnosticsLogcaptureBrowserUser(
  client: GenesysPKCEClient,
  userId: string,
  body: LogCaptureUserConfiguration,
  options?: postDiagnosticsLogcaptureBrowserUserOptions
): Promise<LogCaptureUserConfiguration>;

