import type { GenesysPKCEClient } from './client.min.js';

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

/**
 * Creating an exported script via Download Service
 */
export interface ExportScriptRequest {
  /**
   * The final file name (no extension) of the script download: <fileName>.script
   */
  fileName?: string;
  /**
   * The UUID version of the script to be exported.  Defaults to the current editable version.
   */
  versionId?: string;
}

export interface ExportScriptResponse {
  url?: string;
}

export interface ImportScriptStatusResponse {
  message?: string;
  succeeded?: boolean;
  url?: string;
}

export interface Page {
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  createdDate?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  modifiedDate?: string;
  name?: string;
  properties?: Record<string, Record<string, unknown>>;
  rootContainer?: Record<string, Record<string, unknown>>;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  versionId?: string;
}

export interface PublishScriptRequestData {
  /**
   * The id of the script to publish
   */
  scriptId: string;
  versionId?: string;
}

export interface Script {
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  createdDate?: string;
  customActions?: Record<string, unknown>;
  /**
   * The division to which this entity belongs.
   */
  division?: Division;
  features?: Record<string, unknown>;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  modifiedDate?: string;
  name?: string;
  pages?: Page[];
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  publishedDate?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  startPageId?: string;
  startPageName?: string;
  variables?: Record<string, unknown>;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  versionDate?: string;
  versionId?: string;
}

export interface ScriptEntityListing {
  entities?: Script[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  selfUri?: string;
  total?: number;
  truncatedDivisions?: boolean;
}

/** Options for {@link getScript}. */
export interface getScriptOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getScript calls the GET /api/v2/scripts/{scriptId} endpoint. Get a script
 */
export declare function getScript(
  client: GenesysPKCEClient,
  scriptId: string,
  options?: getScriptOptions
): Promise<Script>;

/** Options for {@link getScriptPage}. */
export interface getScriptPageOptions {
  /**
   * Advanced usage - controls the data version of the script
   */
  scriptDataVersion?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getScriptPage calls the GET /api/v2/scripts/{scriptId}/pages/{pageId} endpoint. Get a page
 */
export declare function getScriptPage(
  client: GenesysPKCEClient,
  scriptId: string,
  pageId: string,
  options?: getScriptPageOptions
): Promise<Page>;

/** Options for {@link getScriptPages}. */
export interface getScriptPagesOptions {
  /**
   * Advanced usage - controls the data version of the script
   */
  scriptDataVersion?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getScriptPages calls the GET /api/v2/scripts/{scriptId}/pages endpoint. Get the list of pages
 */
export declare function getScriptPages(
  client: GenesysPKCEClient,
  scriptId: string,
  options?: getScriptPagesOptions
): Promise<Page[]>;

/** Options for {@link getScripts}. */
export interface getScriptsOptions {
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
   * Expand
   */
  expand?: string;
  /**
   * Name filter
   */
  name?: string;
  /**
   * Feature filter
   */
  feature?: string;
  /**
   * Secure flow id filter
   */
  flowId?: string;
  /**
   * SortBy
   * Allowed values: modifiedDate, createdDate, name
   */
  sortBy?: "modifiedDate" | "createdDate" | "name";
  /**
   * SortOrder
   * Allowed values: ascending, descending
   */
  sortOrder?: "ascending" | "descending";
  /**
   * Advanced usage - controls the data version of the script
   */
  scriptDataVersion?: string;
  /**
   * Filters scripts to requested divisionIds
   */
  divisionIds?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getScripts calls the GET /api/v2/scripts endpoint. Get the list of scripts
 */
export declare function getScripts(
  client: GenesysPKCEClient,
  options?: getScriptsOptions
): Promise<ScriptEntityListing>;

/**
 * getScriptsAllPages calls the GET /api/v2/scripts endpoint for every page and returns all entities. Get the list of scripts
 */
export declare function getScriptsAllPages(
  client: GenesysPKCEClient,
  options?: getScriptsOptions
): Promise<Script[]>;

/** Options for {@link getScriptsDivisionviews}. */
export interface getScriptsDivisionviewsOptions {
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
   * Expand
   */
  expand?: string;
  /**
   * Name filter
   */
  name?: string;
  /**
   * Feature filter
   */
  feature?: string;
  /**
   * Secure flow id filter
   */
  flowId?: string;
  /**
   * SortBy
   * Allowed values: modifiedDate, createdDate, name
   */
  sortBy?: "modifiedDate" | "createdDate" | "name";
  /**
   * SortOrder
   * Allowed values: ascending, descending
   */
  sortOrder?: "ascending" | "descending";
  /**
   * Advanced usage - controls the data version of the script
   */
  scriptDataVersion?: string;
  /**
   * Filters scripts to requested divisionIds
   */
  divisionIds?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getScriptsDivisionviews calls the GET /api/v2/scripts/divisionviews endpoint. Get the metadata for a list of scripts
 */
export declare function getScriptsDivisionviews(
  client: GenesysPKCEClient,
  options?: getScriptsDivisionviewsOptions
): Promise<ScriptEntityListing>;

/**
 * getScriptsDivisionviewsAllPages calls the GET /api/v2/scripts/divisionviews endpoint for every page and returns all entities. Get the metadata for a list of scripts
 */
export declare function getScriptsDivisionviewsAllPages(
  client: GenesysPKCEClient,
  options?: getScriptsDivisionviewsOptions
): Promise<Script[]>;

/** Options for {@link getScriptsPublished}. */
export interface getScriptsPublishedOptions {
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
   * Expand
   */
  expand?: string;
  /**
   * Name filter
   */
  name?: string;
  /**
   * Feature filter
   */
  feature?: string;
  /**
   * Secure flow id filter
   */
  flowId?: string;
  /**
   * Advanced usage - controls the data version of the script
   */
  scriptDataVersion?: string;
  /**
   * Filters scripts to requested divisionIds
   */
  divisionIds?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getScriptsPublished calls the GET /api/v2/scripts/published endpoint. Get the published scripts.
 */
export declare function getScriptsPublished(
  client: GenesysPKCEClient,
  options?: getScriptsPublishedOptions
): Promise<ScriptEntityListing>;

/**
 * getScriptsPublishedAllPages calls the GET /api/v2/scripts/published endpoint for every page and returns all entities. Get the published scripts.
 */
export declare function getScriptsPublishedAllPages(
  client: GenesysPKCEClient,
  options?: getScriptsPublishedOptions
): Promise<Script[]>;

/** Options for {@link getScriptsPublishedDivisionviewVariables}. */
export interface getScriptsPublishedDivisionviewVariablesOptions {
  /**
   * input
   * Allowed values: true, false
   */
  input?: "true" | "false";
  /**
   * output
   * Allowed values: true, false
   */
  output?: "true" | "false";
  /**
   * type
   * Allowed values: string, number, boolean
   */
  type?: "string" | "number" | "boolean";
  /**
   * Advanced usage - controls the data version of the script
   */
  scriptDataVersion?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getScriptsPublishedDivisionviewVariables calls the GET /api/v2/scripts/published/divisionviews/{scriptId}/variables endpoint. Get the published variables
 */
export declare function getScriptsPublishedDivisionviewVariables(
  client: GenesysPKCEClient,
  scriptId: string,
  options?: getScriptsPublishedDivisionviewVariablesOptions
): Promise<Record<string, unknown>>;

/** Options for {@link getScriptsPublishedDivisionviews}. */
export interface getScriptsPublishedDivisionviewsOptions {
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
   * Expand
   */
  expand?: string;
  /**
   * Name filter
   */
  name?: string;
  /**
   * Feature filter
   */
  feature?: string;
  /**
   * Secure flow id filter
   */
  flowId?: string;
  /**
   * Advanced usage - controls the data version of the script
   */
  scriptDataVersion?: string;
  /**
   * Filters scripts to requested divisionIds
   */
  divisionIds?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getScriptsPublishedDivisionviews calls the GET /api/v2/scripts/published/divisionviews endpoint. Get the published scripts metadata.
 */
export declare function getScriptsPublishedDivisionviews(
  client: GenesysPKCEClient,
  options?: getScriptsPublishedDivisionviewsOptions
): Promise<ScriptEntityListing>;

/**
 * getScriptsPublishedDivisionviewsAllPages calls the GET /api/v2/scripts/published/divisionviews endpoint for every page and returns all entities. Get the published scripts metadata.
 */
export declare function getScriptsPublishedDivisionviewsAllPages(
  client: GenesysPKCEClient,
  options?: getScriptsPublishedDivisionviewsOptions
): Promise<Script[]>;

/** Options for {@link getScriptsPublishedScriptId}. */
export interface getScriptsPublishedScriptIdOptions {
  /**
   * Advanced usage - controls the data version of the script
   */
  scriptDataVersion?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getScriptsPublishedScriptId calls the GET /api/v2/scripts/published/{scriptId} endpoint. Get the published script.
 */
export declare function getScriptsPublishedScriptId(
  client: GenesysPKCEClient,
  scriptId: string,
  options?: getScriptsPublishedScriptIdOptions
): Promise<Script>;

/** Options for {@link getScriptsPublishedScriptIdPage}. */
export interface getScriptsPublishedScriptIdPageOptions {
  /**
   * Advanced usage - controls the data version of the script
   */
  scriptDataVersion?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getScriptsPublishedScriptIdPage calls the GET /api/v2/scripts/published/{scriptId}/pages/{pageId} endpoint. Get the published page.
 */
export declare function getScriptsPublishedScriptIdPage(
  client: GenesysPKCEClient,
  scriptId: string,
  pageId: string,
  options?: getScriptsPublishedScriptIdPageOptions
): Promise<Page>;

/** Options for {@link getScriptsPublishedScriptIdPages}. */
export interface getScriptsPublishedScriptIdPagesOptions {
  /**
   * Advanced usage - controls the data version of the script
   */
  scriptDataVersion?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getScriptsPublishedScriptIdPages calls the GET /api/v2/scripts/published/{scriptId}/pages endpoint. Get the list of published pages
 */
export declare function getScriptsPublishedScriptIdPages(
  client: GenesysPKCEClient,
  scriptId: string,
  options?: getScriptsPublishedScriptIdPagesOptions
): Promise<Page[]>;

/** Options for {@link getScriptsPublishedScriptIdVariables}. */
export interface getScriptsPublishedScriptIdVariablesOptions {
  /**
   * input
   * Allowed values: true, false
   */
  input?: "true" | "false";
  /**
   * output
   * Allowed values: true, false
   */
  output?: "true" | "false";
  /**
   * type
   * Allowed values: string, number, boolean
   */
  type?: "string" | "number" | "boolean";
  /**
   * Advanced usage - controls the data version of the script
   */
  scriptDataVersion?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getScriptsPublishedScriptIdVariables calls the GET /api/v2/scripts/published/{scriptId}/variables endpoint. Get the published variables
 */
export declare function getScriptsPublishedScriptIdVariables(
  client: GenesysPKCEClient,
  scriptId: string,
  options?: getScriptsPublishedScriptIdVariablesOptions
): Promise<Record<string, unknown>>;

/** Options for {@link getScriptsUploadStatus}. */
export interface getScriptsUploadStatusOptions {
  /**
   * Enable longPolling endpoint
   * Default: false
   */
  longPoll?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getScriptsUploadStatus calls the GET /api/v2/scripts/uploads/{uploadId}/status endpoint. Get the upload status of an imported script
 */
export declare function getScriptsUploadStatus(
  client: GenesysPKCEClient,
  uploadId: string,
  options?: getScriptsUploadStatusOptions
): Promise<ImportScriptStatusResponse>;

/** Options for {@link postScriptExport}. */
export interface postScriptExportOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postScriptExport calls the POST /api/v2/scripts/{scriptId}/export endpoint. Export a script via download service.
 */
export declare function postScriptExport(
  client: GenesysPKCEClient,
  scriptId: string,
  body: ExportScriptRequest,
  options?: postScriptExportOptions
): Promise<ExportScriptResponse>;

/** Options for {@link postScriptsPublished}. */
export interface postScriptsPublishedOptions {
  /**
   * Advanced usage - controls the data version of the script
   */
  scriptDataVersion?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postScriptsPublished calls the POST /api/v2/scripts/published endpoint. Publish a script.
 */
export declare function postScriptsPublished(
  client: GenesysPKCEClient,
  body: PublishScriptRequestData,
  options?: postScriptsPublishedOptions
): Promise<Script>;

