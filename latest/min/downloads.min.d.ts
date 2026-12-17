import type { GenesysPKCEClient } from './client.min.js';

export interface UrlResponse {
  url?: string;
}

/** Options for {@link getDownload}. */
export interface getDownloadOptions {
  contentDisposition?: string;
  /**
   * Default: true
   */
  issueRedirect?: boolean;
  /**
   * Default: true
   */
  redirectToAuth?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getDownload calls the GET /api/v2/downloads/{downloadId} endpoint. Issues a redirect to a signed secure download URL for specified download
 * 
 * this method will issue a redirect to the url to the content
 */
export declare function getDownload(
  client: GenesysPKCEClient,
  downloadId: string,
  options?: getDownloadOptions
): Promise<UrlResponse>;

