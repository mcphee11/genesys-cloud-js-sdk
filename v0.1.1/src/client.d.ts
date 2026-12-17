export declare const DEFAULT_REGION: string;

export type StorageMode = 'local' | 'session' | 'memory';

export interface RegionURLs {
  region: string;
  baseUrl: string;
  authBaseUrl: string;
  authorizeUrl: string;
  tokenUrl: string;
}

export interface PopupLoginOptions {
  redirectUri?: string;
  state?: string;
  windowFeatures?: string;
  timeoutMs?: number;
}

export interface RedirectLoginOptions {
  redirectUri?: string;
  state?: string;
}

export interface CallbackInput {
  code?: string;
  state?: string;
  callbackUrl?: string;
}

export interface TokenResponse {
  access_token: string;
  token_type?: string;
  expires_in?: number;
  refresh_token?: string;
  [key: string]: unknown;
}

export interface RequestOptions {
  query?: Record<string, unknown> | URLSearchParams;
  headers?: Record<string, unknown>;
  body?: unknown;
  signal?: AbortSignal;
}

export interface GenesysPKCEClientConfig {
  region?: string;
  baseUrl?: string;
  authorizeUrl?: string;
  tokenUrl?: string;
  clientId: string;
  redirectUri?: string;
  scope?: string;
  maxRetries?: number;
  maxConcurrency?: number;
  storageType?: StorageMode;
  storage?: Storage | null;
  onAuthRequired?: (err: Error) => void | Promise<void>;
  fetch?: typeof fetch;
}

export declare class APIError extends Error {
  readonly status: number;
  readonly body: string;
  readonly url: string;
  constructor(status: number, body: string, url: string);
}

export declare function resolveRegionURLs(region?: string): RegionURLs;

export declare class GenesysPKCEClient {
  readonly baseUrl: string;
  readonly authorizeUrl: string;
  readonly tokenUrl: string;
  readonly clientId: string;
  readonly redirectUri: string;
  readonly scope: string;
  readonly maxRetries: number;

  constructor(cfg: GenesysPKCEClientConfig);

  hasValidSession(): boolean;
  clearSession(): void;
  startLogin(opts?: RedirectLoginOptions): Promise<string>;
  loginPopup(opts?: PopupLoginOptions): Promise<TokenResponse>;
  handleCallback(input?: CallbackInput): Promise<TokenResponse>;
  getToken(opts?: { forceRefresh?: boolean; staleToken?: string }): Promise<string>;
  request<T = unknown>(method: string, path: string, opts?: RequestOptions): Promise<T>;
}
