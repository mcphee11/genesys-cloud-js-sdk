import type { GenesysPKCEClient } from './client.min.js';

export interface Division {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface ExportScriptRequest {
  fileName?: string;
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
  createdDate?: string;
  id?: string;
  modifiedDate?: string;
  name?: string;
  properties?: Record<string, Record<string, unknown>>;
  rootContainer?: Record<string, Record<string, unknown>>;
  selfUri?: string;
  versionId?: string;
}

export interface PublishScriptRequestData {
  scriptId: string;
  versionId?: string;
}

export interface Script {
  createdDate?: string;
  customActions?: Record<string, unknown>;
  division?: Division;
  features?: Record<string, unknown>;
  id?: string;
  modifiedDate?: string;
  name?: string;
  pages?: Page[];
  publishedDate?: string;
  selfUri?: string;
  startPageId?: string;
  startPageName?: string;
  variables?: Record<string, unknown>;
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

export interface getScriptOptions {
  signal?: AbortSignal;
}
export declare function getScript(
  client: GenesysPKCEClient,
  scriptId: string,
  options?: getScriptOptions
): Promise<Script>;

export interface getScriptPageOptions {
  scriptDataVersion?: string;
  signal?: AbortSignal;
}
export declare function getScriptPage(
  client: GenesysPKCEClient,
  scriptId: string,
  pageId: string,
  options?: getScriptPageOptions
): Promise<Page>;

export interface getScriptPagesOptions {
  scriptDataVersion?: string;
  signal?: AbortSignal;
}
export declare function getScriptPages(
  client: GenesysPKCEClient,
  scriptId: string,
  options?: getScriptPagesOptions
): Promise<Page[]>;

export interface getScriptsOptions {
  pageSize?: number;
  pageNumber?: number;
  expand?: string;
  name?: string;
  feature?: string;
  flowId?: string;
  sortBy?: string;
  sortOrder?: string;
  scriptDataVersion?: string;
  divisionIds?: string;
  signal?: AbortSignal;
}
export declare function getScripts(
  client: GenesysPKCEClient,
  options?: getScriptsOptions
): Promise<ScriptEntityListing>;

export declare function getScriptsAllPages(
  client: GenesysPKCEClient,
  options?: getScriptsOptions
): Promise<Script[]>;

export interface getScriptsDivisionviewsOptions {
  pageSize?: number;
  pageNumber?: number;
  expand?: string;
  name?: string;
  feature?: string;
  flowId?: string;
  sortBy?: string;
  sortOrder?: string;
  scriptDataVersion?: string;
  divisionIds?: string;
  signal?: AbortSignal;
}
export declare function getScriptsDivisionviews(
  client: GenesysPKCEClient,
  options?: getScriptsDivisionviewsOptions
): Promise<ScriptEntityListing>;

export declare function getScriptsDivisionviewsAllPages(
  client: GenesysPKCEClient,
  options?: getScriptsDivisionviewsOptions
): Promise<Script[]>;

export interface getScriptsPublishedOptions {
  pageSize?: number;
  pageNumber?: number;
  expand?: string;
  name?: string;
  feature?: string;
  flowId?: string;
  scriptDataVersion?: string;
  divisionIds?: string;
  signal?: AbortSignal;
}
export declare function getScriptsPublished(
  client: GenesysPKCEClient,
  options?: getScriptsPublishedOptions
): Promise<ScriptEntityListing>;

export declare function getScriptsPublishedAllPages(
  client: GenesysPKCEClient,
  options?: getScriptsPublishedOptions
): Promise<Script[]>;

export interface getScriptsPublishedDivisionviewVariablesOptions {
  input?: string;
  output?: string;
  type?: string;
  scriptDataVersion?: string;
  signal?: AbortSignal;
}
export declare function getScriptsPublishedDivisionviewVariables(
  client: GenesysPKCEClient,
  scriptId: string,
  options?: getScriptsPublishedDivisionviewVariablesOptions
): Promise<Record<string, unknown>>;

export interface getScriptsPublishedDivisionviewsOptions {
  pageSize?: number;
  pageNumber?: number;
  expand?: string;
  name?: string;
  feature?: string;
  flowId?: string;
  scriptDataVersion?: string;
  divisionIds?: string;
  signal?: AbortSignal;
}
export declare function getScriptsPublishedDivisionviews(
  client: GenesysPKCEClient,
  options?: getScriptsPublishedDivisionviewsOptions
): Promise<ScriptEntityListing>;

export declare function getScriptsPublishedDivisionviewsAllPages(
  client: GenesysPKCEClient,
  options?: getScriptsPublishedDivisionviewsOptions
): Promise<Script[]>;

export interface getScriptsPublishedScriptIdOptions {
  scriptDataVersion?: string;
  signal?: AbortSignal;
}
export declare function getScriptsPublishedScriptId(
  client: GenesysPKCEClient,
  scriptId: string,
  options?: getScriptsPublishedScriptIdOptions
): Promise<Script>;

export interface getScriptsPublishedScriptIdPageOptions {
  scriptDataVersion?: string;
  signal?: AbortSignal;
}
export declare function getScriptsPublishedScriptIdPage(
  client: GenesysPKCEClient,
  scriptId: string,
  pageId: string,
  options?: getScriptsPublishedScriptIdPageOptions
): Promise<Page>;

export interface getScriptsPublishedScriptIdPagesOptions {
  scriptDataVersion?: string;
  signal?: AbortSignal;
}
export declare function getScriptsPublishedScriptIdPages(
  client: GenesysPKCEClient,
  scriptId: string,
  options?: getScriptsPublishedScriptIdPagesOptions
): Promise<Page[]>;

export interface getScriptsPublishedScriptIdVariablesOptions {
  input?: string;
  output?: string;
  type?: string;
  scriptDataVersion?: string;
  signal?: AbortSignal;
}
export declare function getScriptsPublishedScriptIdVariables(
  client: GenesysPKCEClient,
  scriptId: string,
  options?: getScriptsPublishedScriptIdVariablesOptions
): Promise<Record<string, unknown>>;

export interface getScriptsUploadStatusOptions {
  longPoll?: boolean;
  signal?: AbortSignal;
}
export declare function getScriptsUploadStatus(
  client: GenesysPKCEClient,
  uploadId: string,
  options?: getScriptsUploadStatusOptions
): Promise<ImportScriptStatusResponse>;

export interface postScriptExportOptions {
  signal?: AbortSignal;
}
export declare function postScriptExport(
  client: GenesysPKCEClient,
  scriptId: string,
  body: ExportScriptRequest,
  options?: postScriptExportOptions
): Promise<ExportScriptResponse>;

export interface postScriptsPublishedOptions {
  scriptDataVersion?: string;
  signal?: AbortSignal;
}
export declare function postScriptsPublished(
  client: GenesysPKCEClient,
  body: PublishScriptRequestData,
  options?: postScriptsPublishedOptions
): Promise<Script>;

