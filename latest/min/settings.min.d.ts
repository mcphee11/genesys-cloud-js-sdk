import type { GenesysPKCEClient } from './client.min.js';

export interface DomainEntityRef {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface ExecutionDataGlobalSettingsResponse {
  /**
   * The time this setting was set. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * whether or not the setting is enabled.
   */
  enabled?: boolean;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * User that last changed the setting.
   */
  modifiedBy?: UserReference;
  /**
   * OAuth client that last changed the setting.
   */
  modifiedByClient?: DomainEntityRef;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface ExecutionDataSettingsRequest {
  /**
   * whether or not the setting is enabled.
   */
  enabled: boolean;
}

export interface ExternalContactsSettings {
  manuallyAssignDivisionsToContacts?: boolean;
  manuallyAssignDivisionsToInteractions?: boolean;
}

export interface UpdatedSettingsResponse {
  message?: string;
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

/** Options for {@link deleteExternalcontactsSettings}. */
export interface deleteExternalcontactsSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteExternalcontactsSettings calls the DELETE /api/v2/externalcontacts/settings endpoint. Delete settings
 */
export declare function deleteExternalcontactsSettings(
  client: GenesysPKCEClient,
  options?: deleteExternalcontactsSettingsOptions
): Promise<UpdatedSettingsResponse>;

/** Options for {@link getExternalcontactsSettings}. */
export interface getExternalcontactsSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getExternalcontactsSettings calls the GET /api/v2/externalcontacts/settings endpoint. Get settings
 */
export declare function getExternalcontactsSettings(
  client: GenesysPKCEClient,
  options?: getExternalcontactsSettingsOptions
): Promise<ExternalContactsSettings>;

/** Options for {@link getSettingsExecutiondata}. */
export interface getSettingsExecutiondataOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSettingsExecutiondata calls the GET /api/v2/settings/executiondata endpoint. Get the execution history enabled setting.
 */
export declare function getSettingsExecutiondata(
  client: GenesysPKCEClient,
  options?: getSettingsExecutiondataOptions
): Promise<ExecutionDataGlobalSettingsResponse>;

/** Options for {@link patchSettingsExecutiondata}. */
export interface patchSettingsExecutiondataOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchSettingsExecutiondata calls the PATCH /api/v2/settings/executiondata endpoint. Edit the execution history on off setting.
 */
export declare function patchSettingsExecutiondata(
  client: GenesysPKCEClient,
  body: ExecutionDataSettingsRequest,
  options?: patchSettingsExecutiondataOptions
): Promise<ExecutionDataGlobalSettingsResponse>;

/** Options for {@link putExternalcontactsSettings}. */
export interface putExternalcontactsSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putExternalcontactsSettings calls the PUT /api/v2/externalcontacts/settings endpoint. Set settings
 */
export declare function putExternalcontactsSettings(
  client: GenesysPKCEClient,
  body: ExternalContactsSettings,
  options?: putExternalcontactsSettingsOptions
): Promise<UpdatedSettingsResponse>;

