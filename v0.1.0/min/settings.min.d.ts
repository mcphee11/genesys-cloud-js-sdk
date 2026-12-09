import type { GenesysPKCEClient } from './client.min.js';

export interface DomainEntityRef {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface ExecutionDataGlobalSettingsResponse {
  dateModified?: string;
  enabled?: boolean;
  id?: string;
  modifiedBy?: UserReference;
  modifiedByClient?: DomainEntityRef;
  name?: string;
  selfUri?: string;
}

export interface ExecutionDataSettingsRequest {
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
  id?: string;
  selfUri?: string;
}

export interface deleteExternalcontactsSettingsOptions {
  signal?: AbortSignal;
}
export declare function deleteExternalcontactsSettings(
  client: GenesysPKCEClient,
  options?: deleteExternalcontactsSettingsOptions
): Promise<UpdatedSettingsResponse>;

export interface getExternalcontactsSettingsOptions {
  signal?: AbortSignal;
}
export declare function getExternalcontactsSettings(
  client: GenesysPKCEClient,
  options?: getExternalcontactsSettingsOptions
): Promise<ExternalContactsSettings>;

export interface getSettingsExecutiondataOptions {
  signal?: AbortSignal;
}
export declare function getSettingsExecutiondata(
  client: GenesysPKCEClient,
  options?: getSettingsExecutiondataOptions
): Promise<ExecutionDataGlobalSettingsResponse>;

export interface patchSettingsExecutiondataOptions {
  signal?: AbortSignal;
}
export declare function patchSettingsExecutiondata(
  client: GenesysPKCEClient,
  body: ExecutionDataSettingsRequest,
  options?: patchSettingsExecutiondataOptions
): Promise<ExecutionDataGlobalSettingsResponse>;

export interface putExternalcontactsSettingsOptions {
  signal?: AbortSignal;
}
export declare function putExternalcontactsSettings(
  client: GenesysPKCEClient,
  body: ExternalContactsSettings,
  options?: putExternalcontactsSettingsOptions
): Promise<UpdatedSettingsResponse>;

