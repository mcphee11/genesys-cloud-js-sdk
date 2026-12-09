import type { GenesysPKCEClient } from './client.min.js';

export interface DomainEntityRef {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface Entity {
  id?: string;
}

export interface IdleTokenTimeout {
  enableIdleTokenTimeout?: boolean;
  idleTokenTimeoutSeconds?: number;
  inactivityTimeoutGroupBundles?: InactivityTimeoutGroupBundle[];
  inactivityTimeoutGroupsEnabled?: boolean;
  inactivityTimeoutUnit?: "Minutes" | "Hours";
}

export interface InactivityTimeoutGroupBundle {
  groups: string[];
  inactivityTimeoutUnit?: "Minutes" | "Hours";
  priority: number;
  timeoutSeconds: number;
}

export interface NamedEntity {
  id?: string;
  name?: string;
}

export interface OrgOAuthClient {
  authorizedGrantType: "CODE" | "TOKEN" | "SAML2-BEARER" | "PASSWORD" | "CLIENT-CREDENTIALS";
  createdBy?: DomainEntityRef;
  dateCreated?: string;
  dateModified?: string;
  dateToDelete?: string;
  id?: string;
  modifiedBy?: DomainEntityRef;
  name: string;
  organization?: NamedEntity;
  roleDivisions?: RoleDivision[];
  scope?: string[];
  state?: "active" | "disabled" | "inactive";
}

export interface RoleDivision {
  divisionId: string;
  roleId: string;
}

export interface TokenInfo {
  OAuthClient?: OrgOAuthClient;
  amr?: string[];
  authorizedScope?: string[];
  clonedUser?: TokenInfoClonedUser;
  dateTokenIdles?: string;
  homeOrganization?: NamedEntity;
  organization?: NamedEntity;
}

export interface TokenInfoClonedUser {
  id?: string;
  organization?: Entity;
}

export interface deleteTokenOptions {
  signal?: AbortSignal;
}
export declare function deleteToken(
  client: GenesysPKCEClient,
  userId: string,
  options?: deleteTokenOptions
): Promise<void>;

export interface deleteTokensMeOptions {
  signal?: AbortSignal;
}
export declare function deleteTokensMe(
  client: GenesysPKCEClient,
  options?: deleteTokensMeOptions
): Promise<void>;

export interface getTokensMeOptions {
  preserveIdleTTL?: boolean;
  signal?: AbortSignal;
}
export declare function getTokensMe(
  client: GenesysPKCEClient,
  options?: getTokensMeOptions
): Promise<TokenInfo>;

export interface getTokensTimeoutOptions {
  signal?: AbortSignal;
}
export declare function getTokensTimeout(
  client: GenesysPKCEClient,
  options?: getTokensTimeoutOptions
): Promise<IdleTokenTimeout>;

export interface putTokensTimeoutOptions {
  signal?: AbortSignal;
}
export declare function putTokensTimeout(
  client: GenesysPKCEClient,
  body: IdleTokenTimeout,
  options?: putTokensTimeoutOptions
): Promise<IdleTokenTimeout>;

