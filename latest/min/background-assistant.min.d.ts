import type { GenesysPKCEClient } from './client.min.js';

export interface BackgroundAssistantUserAuthenticatedInfo {
  backgroundAssistantId: string;
}

export interface SignedData {
  jwt?: string;
}

export interface postScreenrecordingTokenOptions {
  signal?: AbortSignal;
}
export declare function postScreenrecordingToken(
  client: GenesysPKCEClient,
  body: BackgroundAssistantUserAuthenticatedInfo,
  options?: postScreenrecordingTokenOptions
): Promise<SignedData>;

