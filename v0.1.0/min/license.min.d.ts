import type { GenesysPKCEClient } from './client.min.js';

export interface AddressableLicenseDefinition {
  id?: string;
  selfUri?: string;
}

export interface LicenseAssignmentRequest {
  licenseId: string;
  userIdsAdd: string[];
  userIdsRemove: string[];
}

export interface LicenseBatchAssignmentRequest {
  assignments: LicenseAssignmentRequest[];
}

export interface LicenseDefinition {
  comprises?: LicenseDefinition[];
  description?: string;
  id?: string;
  permissions?: Permissions;
  prerequisites?: AddressableLicenseDefinition[];
  selfUri?: string;
}

export interface LicenseOrgToggle {
  enabled?: boolean;
  featureName?: string;
}

export interface LicenseUpdateStatus {
  licenseId?: string;
  result?: string;
  userId?: string;
}

export interface LicenseUser {
  id?: string;
  licenses?: LicenseDefinition[];
  selfUri?: string;
}

export interface Permissions {
  ids: string[];
}

export interface UserLicenses {
  id?: string;
  licenses?: string[];
  selfUri?: string;
}

export interface UserLicensesEntityListing {
  entities?: UserLicenses[];
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  total?: number;
}

export interface getLicenseDefinitionOptions {
  signal?: AbortSignal;
}
export declare function getLicenseDefinition(
  client: GenesysPKCEClient,
  licenseId: string,
  options?: getLicenseDefinitionOptions
): Promise<LicenseDefinition>;

export interface getLicenseDefinitionsOptions {
  signal?: AbortSignal;
}
export declare function getLicenseDefinitions(
  client: GenesysPKCEClient,
  options?: getLicenseDefinitionsOptions
): Promise<LicenseDefinition[]>;

export interface getLicenseToggleOptions {
  signal?: AbortSignal;
}
export declare function getLicenseToggle(
  client: GenesysPKCEClient,
  featureName: string,
  options?: getLicenseToggleOptions
): Promise<LicenseOrgToggle>;

export interface getLicenseUserOptions {
  signal?: AbortSignal;
}
export declare function getLicenseUser(
  client: GenesysPKCEClient,
  userId: string,
  options?: getLicenseUserOptions
): Promise<LicenseUser>;

export interface getLicenseUsersOptions {
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function getLicenseUsers(
  client: GenesysPKCEClient,
  options?: getLicenseUsersOptions
): Promise<UserLicensesEntityListing>;

export declare function getLicenseUsersAllPages(
  client: GenesysPKCEClient,
  options?: getLicenseUsersOptions
): Promise<UserLicenses[]>;

export interface postLicenseInferOptions {
  signal?: AbortSignal;
}
export declare function postLicenseInfer(
  client: GenesysPKCEClient,
  body: string[],
  options?: postLicenseInferOptions
): Promise<string[]>;

export interface postLicenseOrganizationOptions {
  signal?: AbortSignal;
}
export declare function postLicenseOrganization(
  client: GenesysPKCEClient,
  body: LicenseBatchAssignmentRequest,
  options?: postLicenseOrganizationOptions
): Promise<LicenseUpdateStatus[]>;

export interface postLicenseToggleOptions {
  signal?: AbortSignal;
}
export declare function postLicenseToggle(
  client: GenesysPKCEClient,
  featureName: string,
  options?: postLicenseToggleOptions
): Promise<LicenseOrgToggle>;

export interface postLicenseUsersOptions {
  signal?: AbortSignal;
}
export declare function postLicenseUsers(
  client: GenesysPKCEClient,
  body: string[],
  options?: postLicenseUsersOptions
): Promise<Record<string, Record<string, unknown>>>;

