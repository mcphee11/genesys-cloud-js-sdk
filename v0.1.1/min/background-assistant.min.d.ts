import type { GenesysPKCEClient } from './client.min.js';

export interface BackgroundAssistantUserAuthenticatedInfo {
  /**
   * Id of Genesys Cloud Background Assistant
   */
  backgroundAssistantId: string;
}

export interface SignedData {
  jwt?: string;
}

/** Options for {@link postScreenrecordingToken}. */
export interface postScreenrecordingTokenOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postScreenrecordingToken calls the POST /api/v2/screenrecording/token endpoint. Sign identifying information for screen recording
 */
export declare function postScreenrecordingToken(
  client: GenesysPKCEClient,
  body: BackgroundAssistantUserAuthenticatedInfo,
  options?: postScreenrecordingTokenOptions
): Promise<SignedData>;

