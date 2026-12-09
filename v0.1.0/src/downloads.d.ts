import type { GenesysPKCEClient } from './client.js';

export interface UrlResponse {
  url?: string;
}

export interface getDownloadOptions {
  contentDisposition?: string;
  issueRedirect?: boolean;
  redirectToAuth?: boolean;
  signal?: AbortSignal;
}
export declare function getDownload(
  client: GenesysPKCEClient,
  downloadId: string,
  options?: getDownloadOptions
): Promise<UrlResponse>;

