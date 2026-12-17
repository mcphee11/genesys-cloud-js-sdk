import type { GenesysPKCEClient } from './client.min.js';

export interface ApiUsageClientQuery {
  /**
   * Date granularity of the results
   * Allowed values: Day, Week, Month
   */
  granularity?: "Day" | "Week" | "Month";
  /**
   * Behaves like a SQL GROUPBY. Allows for multiple levels of grouping as a list of dimensions. Partitions resulting aggregate computations into distinct named subgroups rather than across the entire result set as if it were one group.
   */
  groupBy?: string[];
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * Behaves like a SQL SELECT clause. Enables retrieving only named metrics. If omitted, all metrics that are available will be returned (like SELECT *).
   */
  metrics?: string[];
}

export interface ApiUsageQueryResult {
  /**
   * Cursor tokens to be used for navigating paginated results
   */
  cursors?: Cursors;
  /**
   * Query status
   * Allowed values: Complete, Failed, Running
   */
  queryStatus?: "Complete" | "Failed" | "Running";
  /**
   * Query results
   */
  results?: ApiUsageRow[];
}

export interface ApiUsageRow {
  /**
   * Client Id associated with this query result
   */
  clientId?: string;
  /**
   * Client Name associated with this query result
   */
  clientName?: string;
  /**
   * Date of requests, based on granularity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  date?: string;
  /**
   * HTTP Method associated with this query result
   */
  httpMethod?: string;
  /**
   * Organization Id associated with this query result
   */
  organizationId?: string;
  /**
   * Total number of requests
   */
  requests?: number;
  /**
   * Number of requests resulting in a 2xx HTTP status code
   */
  status200?: number;
  /**
   * Number of requests resulting in a 3xx HTTP status code
   */
  status300?: number;
  /**
   * Number of requests resulting in a 4xx HTTP status code
   */
  status400?: number;
  /**
   * Number of requests resulting in a 429 HTTP status code, this is a subset of the count returned with status400
   */
  status429?: number;
  /**
   * Number of requests resulting in a 5xx HTTP status code
   */
  status500?: number;
  /**
   * Template Uri associated with this query result
   */
  templateUri?: string;
  /**
   * User Id associated with this query result
   */
  userId?: string;
}

export interface Cursors {
  after?: string;
  before?: string;
}

export interface DomainEntityRef {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface OAuthAuthorization {
  client?: OAuthClient;
  createdBy?: DomainEntityRef;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  modifiedBy?: DomainEntityRef;
  pending?: boolean;
  resourceOwner?: DomainEntityRef;
  roles?: string[];
  scope?: string[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Allowed values: Unauthorized, Requested, Authorized, Revoked
   */
  state?: "Unauthorized" | "Requested" | "Authorized" | "Revoked";
}

export interface OAuthAuthorizationListing {
  entities?: OAuthAuthorization[];
  selfUri?: string;
  total?: number;
}

export interface OAuthClient {
  /**
   * The number of seconds, between 5mins and 48hrs, until tokens created with this client expire. If this field is omitted, a default of 24 hours will be applied.
   */
  accessTokenValiditySeconds?: number;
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
  description?: string;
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
   * List of allowed callbacks for this client. For example: https://myap.example.com/auth/callback
   */
  registeredRedirectUri?: string[];
  /**
   * Set of roles and their corresponding divisions associated with this client. Roles and divisions only apply to clients using the client_credential grant
   */
  roleDivisions?: RoleDivision[];
  /**
   * Deprecated. Use roleDivisions instead.
   */
  roleIds?: string[];
  /**
   * The scope requested by this client. Scopes only apply to clients not using the client_credential grant
   */
  scope?: string[];
  /**
   * System created secret assigned to this client. Secrets are required for code authorization and client credential grants.
   */
  secret?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The state of the OAuth client.
   * Active: The OAuth client can be used to create access tokens. This is the default state.
   * Disabled: Access tokens created by the client are invalid and new ones cannot be created.
   * Inactive: Access tokens cannot be created with this OAuth client and it will be deleted.
   * Allowed values: active, disabled, inactive
   */
  state?: "active" | "disabled" | "inactive";
}

export interface OAuthClientEntityListing {
  entities?: OAuthClient[];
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

export interface OAuthClientRequest {
  /**
   * The number of seconds, between 5mins and 48hrs, until tokens created with this client expire. If this field is omitted, a default of 24 hours will be applied.
   */
  accessTokenValiditySeconds?: number;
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
   * The time at which this client will be deleted. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateToDelete?: string;
  description?: string;
  /**
   * The name of the OAuth client.
   */
  name: string;
  /**
   * List of allowed callbacks for this client. For example: https://myap.example.com/auth/callback
   */
  registeredRedirectUri?: string[];
  /**
   * Set of roles and their corresponding divisions associated with this client. Roles and divisions only apply to clients using the client_credential grant
   */
  roleDivisions?: RoleDivision[];
  /**
   * Deprecated. Use roleDivisions instead.
   */
  roleIds?: string[];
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

export interface OAuthScope {
  description?: string;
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

export interface OAuthScopeListing {
  entities?: OAuthScope[];
  selfUri?: string;
  total?: number;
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

export interface UsageExecutionResult {
  /**
   * The id of the query execution
   */
  executionId?: string;
  /**
   * URI where the query results can be retrieved
   */
  resultsUri?: string;
}

/** Options for {@link deleteOauthClient}. */
export interface deleteOauthClientOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteOauthClient calls the DELETE /api/v2/oauth/clients/{clientId} endpoint. Delete OAuth Client
 */
export declare function deleteOauthClient(
  client: GenesysPKCEClient,
  clientId: string,
  options?: deleteOauthClientOptions
): Promise<void>;

/** Options for {@link getOauthAuthorization}. */
export interface getOauthAuthorizationOptions {
  /**
   * The language in which to display the client descriptions.
   * Default: en-us
   */
  acceptLanguage?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOauthAuthorization calls the GET /api/v2/oauth/authorizations/{clientId} endpoint. Get a client that is authorized by the resource owner
 */
export declare function getOauthAuthorization(
  client: GenesysPKCEClient,
  clientId: string,
  options?: getOauthAuthorizationOptions
): Promise<OAuthAuthorization>;

/** Options for {@link getOauthAuthorizations}. */
export interface getOauthAuthorizationsOptions {
  /**
   * The language in which to display the client descriptions.
   * Default: en-us
   */
  acceptLanguage?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOauthAuthorizations calls the GET /api/v2/oauth/authorizations endpoint. List clients that have been authorized, requested, or revoked by the resource owner
 */
export declare function getOauthAuthorizations(
  client: GenesysPKCEClient,
  options?: getOauthAuthorizationsOptions
): Promise<OAuthAuthorizationListing>;

/** Options for {@link getOauthClient}. */
export interface getOauthClientOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOauthClient calls the GET /api/v2/oauth/clients/{clientId} endpoint. Get OAuth Client
 */
export declare function getOauthClient(
  client: GenesysPKCEClient,
  clientId: string,
  options?: getOauthClientOptions
): Promise<OAuthClient>;

/** Options for {@link getOauthClientUsageQueryResult}. */
export interface getOauthClientUsageQueryResultOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOauthClientUsageQueryResult calls the GET /api/v2/oauth/clients/{clientId}/usage/query/results/{executionId} endpoint. Get the results of a usage query
 * 
 * Deprecated - use GET /api/v2/usage/client/{clientId}/aggregates/query/jobs/{jobId} instead.
 * @deprecated
 */
export declare function getOauthClientUsageQueryResult(
  client: GenesysPKCEClient,
  executionId: string,
  clientId: string,
  options?: getOauthClientUsageQueryResultOptions
): Promise<ApiUsageQueryResult>;

/** Options for {@link getOauthClientUsageSummary}. */
export interface getOauthClientUsageSummaryOptions {
  /**
   * Previous number of days to query
   * Default: 7
   */
  days?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOauthClientUsageSummary calls the GET /api/v2/oauth/clients/{clientId}/usage/summary endpoint. Get a summary of OAuth client API usage
 * 
 * Deprecated - use POST /api/v2/usage/client/{clientId}/aggregates/query/jobs instead. After calling this method, you will then need to poll for the query results based on the returned execution Id
 * @deprecated
 */
export declare function getOauthClientUsageSummary(
  client: GenesysPKCEClient,
  clientId: string,
  options?: getOauthClientUsageSummaryOptions
): Promise<UsageExecutionResult>;

/** Options for {@link getOauthClients}. */
export interface getOauthClientsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOauthClients calls the GET /api/v2/oauth/clients endpoint. The list of OAuth clients
 */
export declare function getOauthClients(
  client: GenesysPKCEClient,
  options?: getOauthClientsOptions
): Promise<OAuthClientEntityListing>;

/** Options for {@link getOauthScope}. */
export interface getOauthScopeOptions {
  /**
   * The language with which to display the scope description.
   * Default: en-us
   */
  acceptLanguage?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOauthScope calls the GET /api/v2/oauth/scopes/{scopeId} endpoint. An OAuth scope
 */
export declare function getOauthScope(
  client: GenesysPKCEClient,
  scopeId: string,
  options?: getOauthScopeOptions
): Promise<OAuthScope>;

/** Options for {@link getOauthScopes}. */
export interface getOauthScopesOptions {
  /**
   * The language with which to display the scope descriptions.
   * Default: en-us
   */
  acceptLanguage?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOauthScopes calls the GET /api/v2/oauth/scopes endpoint. The list of OAuth scopes
 */
export declare function getOauthScopes(
  client: GenesysPKCEClient,
  options?: getOauthScopesOptions
): Promise<OAuthScopeListing>;

/** Options for {@link postOauthClientSecret}. */
export interface postOauthClientSecretOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOauthClientSecret calls the POST /api/v2/oauth/clients/{clientId}/secret endpoint. Regenerate Client Secret
 * 
 * This operation will set the client secret to a randomly generated cryptographically random value. All clients must be updated with the new secret. This operation should be used with caution.
 */
export declare function postOauthClientSecret(
  client: GenesysPKCEClient,
  clientId: string,
  options?: postOauthClientSecretOptions
): Promise<OAuthClient>;

/** Options for {@link postOauthClientUsageQuery}. */
export interface postOauthClientUsageQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOauthClientUsageQuery calls the POST /api/v2/oauth/clients/{clientId}/usage/query endpoint. Query for OAuth client API usage
 * 
 * Deprecated - use POST /api/v2/usage/client/{clientId}/aggregates/query/jobs instead. After calling this method, you will then need to poll for the query results based on the returned execution Id
 * @deprecated
 */
export declare function postOauthClientUsageQuery(
  client: GenesysPKCEClient,
  clientId: string,
  body: ApiUsageClientQuery,
  options?: postOauthClientUsageQueryOptions
): Promise<UsageExecutionResult>;

/** Options for {@link postOauthClients}. */
export interface postOauthClientsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOauthClients calls the POST /api/v2/oauth/clients endpoint. Create OAuth client
 * 
 * The OAuth Grant/Client is required in order to create an authentication token and gain access to PureCloud.
 * The preferred authorizedGrantTypes is 'CODE' which requires applications to send a client ID and client secret. This is typically a web server.
 * If the client is unable to secure the client secret then the 'TOKEN' grant type aka IMPLICIT should be used. This is would be for browser or mobile apps.
 * If a client is to be used outside of the context of a user then the 'CLIENT-CREDENTIALS' grant may be used. In this case the client must be granted roles
 * via the 'roleIds' field.
 */
export declare function postOauthClients(
  client: GenesysPKCEClient,
  body: OAuthClientRequest,
  options?: postOauthClientsOptions
): Promise<OAuthClient>;

/** Options for {@link putOauthClient}. */
export interface putOauthClientOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putOauthClient calls the PUT /api/v2/oauth/clients/{clientId} endpoint. Update OAuth Client
 */
export declare function putOauthClient(
  client: GenesysPKCEClient,
  clientId: string,
  body: OAuthClientRequest,
  options?: putOauthClientOptions
): Promise<OAuthClient>;

