import type { GenesysPKCEClient } from './client.min.js';

export interface DomainEntityRef {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface Entity {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
}

export interface IdleTokenTimeout {
  /**
   * Indicates whether the Token Timeout should be enabled or disabled.
   */
  enableIdleTokenTimeout?: boolean;
  /**
   * Token timeout length in seconds. Must be at least 5 minutes and at most 8 hours. HIPAA-enabled organizations may be subject to a stricter 15-minute maximum during rollout.
   * Minimum: 300
   */
  idleTokenTimeoutSeconds?: number;
  /**
   * Group bundle configuration for inactivity timeout.
   */
  inactivityTimeoutGroupBundles?: InactivityTimeoutGroupBundle[];
  /**
   * Indicates whether inactivity timeout groups are enabled.
   */
  inactivityTimeoutGroupsEnabled?: boolean;
  /**
   * The unit for the inactivity timeout (MINUTES or HOURS).
   * Allowed values: Minutes, Hours
   */
  inactivityTimeoutUnit?: "Minutes" | "Hours";
}

export interface InactivityTimeoutGroupBundle {
  /**
   * The list of group IDs to select.
   */
  groups: string[];
  /**
   * The unit for the timeout (MINUTES or HOURS).
   * Allowed values: Minutes, Hours
   */
  inactivityTimeoutUnit?: "Minutes" | "Hours";
  /**
   * The priority of the group bundle (1-5).
   */
  priority: number;
  /**
   * The timeout value in seconds (300 to 28800, representing 5 to 480 minutes).
   */
  timeoutSeconds: number;
}

export interface NamedEntity {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The name of the object.
   * @readonly
   */
  name?: string;
}

export interface OrgOAuthClient {
  /**
   * The OAuth Grant/Client type supported by this client.
   * Code Authorization Grant/Client type - Preferred client type where the Client ID and Secret are required to create tokens. Used where the secret can be secured.
   * PKCE-Enabled Code Authorization grant type - Code grant type which requires PKCE challenge and verifier to create tokens. Used in public clients for increased security.
   * Implicit grant type - Client ID only is required to create tokens. Used in browser and mobile apps where the secret can not be secured.
   * SAML2-Bearer extension grant type - SAML2 assertion provider for user authentication at the token endpoint.
   * Client Credential grant type - Used to created access tokens that are tied only to the client.
   * Allowed values: CODE, TOKEN, SAML2-BEARER, PASSWORD, CLIENT-CREDENTIALS
   */
  authorizedGrantType: "CODE" | "TOKEN" | "SAML2-BEARER" | "PASSWORD" | "CLIENT-CREDENTIALS";
  /**
   * User that created this client
   */
  createdBy?: DomainEntityRef;
  /**
   * Date this client was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Date this client was last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The time at which this client will be deleted. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateToDelete?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * User that last modified this client
   */
  modifiedBy?: DomainEntityRef;
  /**
   * The name of the OAuth client.
   */
  name: string;
  /**
   * The  oauth client's organization.
   * @readonly
   */
  organization?: NamedEntity;
  /**
   * Set of roles and their corresponding divisions associated with this client. Roles and divisions only apply to clients using the client_credential grant
   */
  roleDivisions?: RoleDivision[];
  /**
   * The scope requested by this client. Scopes only apply to clients not using the client_credential grant
   */
  scope?: string[];
  /**
   * The state of the OAuth client.
   * Active: The OAuth client can be used to create access tokens. This is the default state.
   * Disabled: Access tokens created by the client are invalid and new ones cannot be created.
   * Inactive: Access tokens cannot be created with this OAuth client and it will be deleted.
   * Allowed values: active, disabled, inactive
   */
  state?: "active" | "disabled" | "inactive";
}

export interface RoleDivision {
  /**
   * Division associated with the given role which forms a grant
   */
  divisionId: string;
  /**
   * Role to be associated with the given division which forms a grant
   */
  roleId: string;
}

export interface TokenInfo {
  OAuthClient?: OrgOAuthClient;
  /**
   * The Authentication Methods References (amr, RFC 8176) that produced this token. Typical values are "pwd" for a native password login, "fed" for a federated SSO sign-in, and "mfa" when a second factor was completed. Empty for tokens that were not issued through user authentication (e.g. the client credentials grant).
   * @readonly
   */
  amr?: string[];
  /**
   * The list of scopes authorized for the OAuth client
   * @readonly
   */
  authorizedScope?: string[];
  /**
   * Only present when a user is a clone of trustee user in the trustor org.
   * @readonly
   */
  clonedUser?: TokenInfoClonedUser;
  /**
   * Date/Time when token is due to expire. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateTokenIdles?: string;
  /**
   * The token's home organization
   * @readonly
   */
  homeOrganization?: NamedEntity;
  /**
   * The current organization
   * @readonly
   */
  organization?: NamedEntity;
}

export interface TokenInfoClonedUser {
  /**
   * User id of the original native user
   * @readonly
   */
  id?: string;
  /**
   * Organization of the original native user
   * @readonly
   */
  organization?: Entity;
}

/** Options for {@link deleteToken}. */
export interface deleteTokenOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteToken calls the DELETE /api/v2/tokens/{userId} endpoint. Delete all auth tokens for the specified user.
 */
export declare function deleteToken(
  client: GenesysPKCEClient,
  userId: string,
  options?: deleteTokenOptions
): Promise<void>;

/** Options for {@link deleteTokensMe}. */
export interface deleteTokensMeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteTokensMe calls the DELETE /api/v2/tokens/me endpoint. Delete auth token used to make the request.
 */
export declare function deleteTokensMe(
  client: GenesysPKCEClient,
  options?: deleteTokensMeOptions
): Promise<void>;

/** Options for {@link getTokensMe}. */
export interface getTokensMeOptions {
  /**
   * preserveIdleTTL indicates whether the idle token timeout should be reset or preserved. If preserveIdleTTL is true, then TTL value is not reset. If unset or false, the value is reset.
   */
  preserveIdleTTL?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTokensMe calls the GET /api/v2/tokens/me endpoint. Fetch information about the current token
 */
export declare function getTokensMe(
  client: GenesysPKCEClient,
  options?: getTokensMeOptions
): Promise<TokenInfo>;

/** Options for {@link getTokensTimeout}. */
export interface getTokensTimeoutOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTokensTimeout calls the GET /api/v2/tokens/timeout endpoint. Get the current Idle Token Timeout Value
 */
export declare function getTokensTimeout(
  client: GenesysPKCEClient,
  options?: getTokensTimeoutOptions
): Promise<IdleTokenTimeout>;

/** Options for {@link putTokensTimeout}. */
export interface putTokensTimeoutOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putTokensTimeout calls the PUT /api/v2/tokens/timeout endpoint. Update or Enable/Disable the Idle Token Timeout
 */
export declare function putTokensTimeout(
  client: GenesysPKCEClient,
  body: IdleTokenTimeout,
  options?: putTokensTimeoutOptions
): Promise<IdleTokenTimeout>;

