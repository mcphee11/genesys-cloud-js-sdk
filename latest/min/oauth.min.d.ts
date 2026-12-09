import type { GenesysPKCEClient } from './client.min.js';

export interface ApiUsageClientQuery {
  granularity?: "Day" | "Week" | "Month";
  groupBy?: string[];
  interval: string;
  metrics?: string[];
}

export interface ApiUsageQueryResult {
  cursors?: Cursors;
  queryStatus?: "Complete" | "Failed" | "Running";
  results?: ApiUsageRow[];
}

export interface ApiUsageRow {
  clientId?: string;
  clientName?: string;
  date?: string;
  httpMethod?: string;
  organizationId?: string;
  requests?: number;
  status200?: number;
  status300?: number;
  status400?: number;
  status429?: number;
  status500?: number;
  templateUri?: string;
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
  dateCreated?: string;
  dateModified?: string;
  modifiedBy?: DomainEntityRef;
  pending?: boolean;
  resourceOwner?: DomainEntityRef;
  roles?: string[];
  scope?: string[];
  selfUri?: string;
  state?: "Unauthorized" | "Requested" | "Authorized" | "Revoked";
}

export interface OAuthAuthorizationListing {
  entities?: OAuthAuthorization[];
  selfUri?: string;
  total?: number;
}

export interface OAuthClient {
  accessTokenValiditySeconds?: number;
  authorizedGrantType: "CODE" | "TOKEN" | "SAML2-BEARER" | "PASSWORD" | "CLIENT-CREDENTIALS";
  createdBy?: DomainEntityRef;
  dateCreated?: string;
  dateModified?: string;
  dateToDelete?: string;
  description?: string;
  id?: string;
  modifiedBy?: DomainEntityRef;
  name: string;
  registeredRedirectUri?: string[];
  roleDivisions?: RoleDivision[];
  roleIds?: string[];
  scope?: string[];
  secret?: string;
  selfUri?: string;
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
  accessTokenValiditySeconds?: number;
  authorizedGrantType: "CODE" | "TOKEN" | "SAML2-BEARER" | "PASSWORD" | "CLIENT-CREDENTIALS";
  dateToDelete?: string;
  description?: string;
  name: string;
  registeredRedirectUri?: string[];
  roleDivisions?: RoleDivision[];
  roleIds?: string[];
  scope?: string[];
  state?: "active" | "disabled" | "inactive";
}

export interface OAuthScope {
  description?: string;
  id?: string;
  selfUri?: string;
}

export interface OAuthScopeListing {
  entities?: OAuthScope[];
  selfUri?: string;
  total?: number;
}

export interface RoleDivision {
  divisionId: string;
  roleId: string;
}

export interface UsageExecutionResult {
  executionId?: string;
  resultsUri?: string;
}

export interface deleteOauthClientOptions {
  signal?: AbortSignal;
}
export declare function deleteOauthClient(
  client: GenesysPKCEClient,
  clientId: string,
  options?: deleteOauthClientOptions
): Promise<void>;

export interface getOauthAuthorizationOptions {
  acceptLanguage?: string;
  signal?: AbortSignal;
}
export declare function getOauthAuthorization(
  client: GenesysPKCEClient,
  clientId: string,
  options?: getOauthAuthorizationOptions
): Promise<OAuthAuthorization>;

export interface getOauthAuthorizationsOptions {
  acceptLanguage?: string;
  signal?: AbortSignal;
}
export declare function getOauthAuthorizations(
  client: GenesysPKCEClient,
  options?: getOauthAuthorizationsOptions
): Promise<OAuthAuthorizationListing>;

export interface getOauthClientOptions {
  signal?: AbortSignal;
}
export declare function getOauthClient(
  client: GenesysPKCEClient,
  clientId: string,
  options?: getOauthClientOptions
): Promise<OAuthClient>;

export interface getOauthClientUsageQueryResultOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getOauthClientUsageQueryResult(
  client: GenesysPKCEClient,
  executionId: string,
  clientId: string,
  options?: getOauthClientUsageQueryResultOptions
): Promise<ApiUsageQueryResult>;

export interface getOauthClientUsageSummaryOptions {
  days?: string;
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getOauthClientUsageSummary(
  client: GenesysPKCEClient,
  clientId: string,
  options?: getOauthClientUsageSummaryOptions
): Promise<UsageExecutionResult>;

export interface getOauthClientsOptions {
  signal?: AbortSignal;
}
export declare function getOauthClients(
  client: GenesysPKCEClient,
  options?: getOauthClientsOptions
): Promise<OAuthClientEntityListing>;

export interface getOauthScopeOptions {
  acceptLanguage?: string;
  signal?: AbortSignal;
}
export declare function getOauthScope(
  client: GenesysPKCEClient,
  scopeId: string,
  options?: getOauthScopeOptions
): Promise<OAuthScope>;

export interface getOauthScopesOptions {
  acceptLanguage?: string;
  signal?: AbortSignal;
}
export declare function getOauthScopes(
  client: GenesysPKCEClient,
  options?: getOauthScopesOptions
): Promise<OAuthScopeListing>;

export interface postOauthClientSecretOptions {
  signal?: AbortSignal;
}
export declare function postOauthClientSecret(
  client: GenesysPKCEClient,
  clientId: string,
  options?: postOauthClientSecretOptions
): Promise<OAuthClient>;

export interface postOauthClientUsageQueryOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function postOauthClientUsageQuery(
  client: GenesysPKCEClient,
  clientId: string,
  body: ApiUsageClientQuery,
  options?: postOauthClientUsageQueryOptions
): Promise<UsageExecutionResult>;

export interface postOauthClientsOptions {
  signal?: AbortSignal;
}
export declare function postOauthClients(
  client: GenesysPKCEClient,
  body: OAuthClientRequest,
  options?: postOauthClientsOptions
): Promise<OAuthClient>;

export interface putOauthClientOptions {
  signal?: AbortSignal;
}
export declare function putOauthClient(
  client: GenesysPKCEClient,
  clientId: string,
  body: OAuthClientRequest,
  options?: putOauthClientOptions
): Promise<OAuthClient>;

