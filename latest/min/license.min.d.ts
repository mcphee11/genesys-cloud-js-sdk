import type { GenesysPKCEClient } from './client.min.js';

export interface AddressableLicenseDefinition {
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

export interface LicenseAssignmentRequest {
  /**
   * The id of the license to assign/unassign.
   */
  licenseId: string;
  /**
   * The ids of users to assign this license to.
   */
  userIdsAdd: string[];
  /**
   * The ids of users to unassign this license from.
   */
  userIdsRemove: string[];
}

export interface LicenseBatchAssignmentRequest {
  /**
   * The list of license assignment updates to make.
   */
  assignments: LicenseAssignmentRequest[];
}

export interface LicenseDefinition {
  comprises?: LicenseDefinition[];
  description?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  permissions?: Permissions;
  prerequisites?: AddressableLicenseDefinition[];
  /**
   * The URI for this object
   * @readonly
   */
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
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  licenses?: LicenseDefinition[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface Permissions {
  /**
   * List of permission ids.
   */
  ids: string[];
}

export interface UserLicenses {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  licenses?: string[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface UserLicensesEntityListing {
  entities?: UserLicenses[];
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  total?: number;
}

/** Options for {@link getLicenseDefinition}. */
export interface getLicenseDefinitionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLicenseDefinition calls the GET /api/v2/license/definitions/{licenseId} endpoint. Get PureCloud license definition.
 */
export declare function getLicenseDefinition(
  client: GenesysPKCEClient,
  licenseId: string,
  options?: getLicenseDefinitionOptions
): Promise<LicenseDefinition>;

/** Options for {@link getLicenseDefinitions}. */
export interface getLicenseDefinitionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLicenseDefinitions calls the GET /api/v2/license/definitions endpoint. Get all PureCloud license definitions available for the organization.
 */
export declare function getLicenseDefinitions(
  client: GenesysPKCEClient,
  options?: getLicenseDefinitionsOptions
): Promise<LicenseDefinition[]>;

/** Options for {@link getLicenseToggle}. */
export interface getLicenseToggleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLicenseToggle calls the GET /api/v2/license/toggles/{featureName} endpoint. Deprecated - no alternative required. This operation will always return 'true' for requested toggles
 */
export declare function getLicenseToggle(
  client: GenesysPKCEClient,
  featureName: string,
  options?: getLicenseToggleOptions
): Promise<LicenseOrgToggle>;

/** Options for {@link getLicenseUser}. */
export interface getLicenseUserOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLicenseUser calls the GET /api/v2/license/users/{userId} endpoint. Get licenses for specified user.
 */
export declare function getLicenseUser(
  client: GenesysPKCEClient,
  userId: string,
  options?: getLicenseUserOptions
): Promise<LicenseUser>;

/** Options for {@link getLicenseUsers}. */
export interface getLicenseUsersOptions {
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
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLicenseUsers calls the GET /api/v2/license/users endpoint. Get a page of users and their licenses
 * 
 * Retrieve a page of users in an organization along with the licenses they possess.
 */
export declare function getLicenseUsers(
  client: GenesysPKCEClient,
  options?: getLicenseUsersOptions
): Promise<UserLicensesEntityListing>;

/**
 * getLicenseUsersAllPages calls the GET /api/v2/license/users endpoint for every page and returns all entities. Get a page of users and their licenses
 * 
 * Retrieve a page of users in an organization along with the licenses they possess.
 */
export declare function getLicenseUsersAllPages(
  client: GenesysPKCEClient,
  options?: getLicenseUsersOptions
): Promise<UserLicenses[]>;

/** Options for {@link postLicenseInfer}. */
export interface postLicenseInferOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postLicenseInfer calls the POST /api/v2/license/infer endpoint. Get a list of licenses inferred based on a list of roleIds
 */
export declare function postLicenseInfer(
  client: GenesysPKCEClient,
  body: string[],
  options?: postLicenseInferOptions
): Promise<string[]>;

/** Options for {@link postLicenseOrganization}. */
export interface postLicenseOrganizationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postLicenseOrganization calls the POST /api/v2/license/organization endpoint. Update the organization's license assignments in a batch.
 */
export declare function postLicenseOrganization(
  client: GenesysPKCEClient,
  body: LicenseBatchAssignmentRequest,
  options?: postLicenseOrganizationOptions
): Promise<LicenseUpdateStatus[]>;

/** Options for {@link postLicenseToggle}. */
export interface postLicenseToggleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postLicenseToggle calls the POST /api/v2/license/toggles/{featureName} endpoint. Deprecated. No alternative required - this endpoint has no effect
 */
export declare function postLicenseToggle(
  client: GenesysPKCEClient,
  featureName: string,
  options?: postLicenseToggleOptions
): Promise<LicenseOrgToggle>;

/** Options for {@link postLicenseUsers}. */
export interface postLicenseUsersOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postLicenseUsers calls the POST /api/v2/license/users endpoint. Fetch user licenses in a batch.
 */
export declare function postLicenseUsers(
  client: GenesysPKCEClient,
  body: string[],
  options?: postLicenseUsersOptions
): Promise<Record<string, Record<string, unknown>>>;

