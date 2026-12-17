import type { GenesysPKCEClient } from './client.min.js';

export interface AutoAnswerSetting {
  /**
   * The media type status.
   */
  enabled: boolean;
}

export interface AutoAnswerSettings {
  /**
   * Map of conversation media type enabled status.
   */
  settings: Record<string, AutoAnswerSetting>;
}

/** Options for {@link deleteUsersAgentuiAgentsAutoanswerAgentIdSettings}. */
export interface deleteUsersAgentuiAgentsAutoanswerAgentIdSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteUsersAgentuiAgentsAutoanswerAgentIdSettings calls the DELETE /api/v2/users/agentui/agents/autoanswer/{agentId}/settings endpoint. Delete agent auto answer settings
 */
export declare function deleteUsersAgentuiAgentsAutoanswerAgentIdSettings(
  client: GenesysPKCEClient,
  agentId: string,
  options?: deleteUsersAgentuiAgentsAutoanswerAgentIdSettingsOptions
): Promise<void>;

/** Options for {@link getUsersAgentuiAgentsAutoanswerAgentIdSettings}. */
export interface getUsersAgentuiAgentsAutoanswerAgentIdSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUsersAgentuiAgentsAutoanswerAgentIdSettings calls the GET /api/v2/users/agentui/agents/autoanswer/{agentId}/settings endpoint. Get agent auto answer settings
 */
export declare function getUsersAgentuiAgentsAutoanswerAgentIdSettings(
  client: GenesysPKCEClient,
  agentId: string,
  options?: getUsersAgentuiAgentsAutoanswerAgentIdSettingsOptions
): Promise<AutoAnswerSettings>;

/** Options for {@link patchUsersAgentuiAgentsAutoanswerAgentIdSettings}. */
export interface patchUsersAgentuiAgentsAutoanswerAgentIdSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchUsersAgentuiAgentsAutoanswerAgentIdSettings calls the PATCH /api/v2/users/agentui/agents/autoanswer/{agentId}/settings endpoint. Update agent auto answer settings
 */
export declare function patchUsersAgentuiAgentsAutoanswerAgentIdSettings(
  client: GenesysPKCEClient,
  agentId: string,
  body: AutoAnswerSettings,
  options?: patchUsersAgentuiAgentsAutoanswerAgentIdSettingsOptions
): Promise<AutoAnswerSettings>;

/** Options for {@link putUsersAgentuiAgentsAutoanswerAgentIdSettings}. */
export interface putUsersAgentuiAgentsAutoanswerAgentIdSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putUsersAgentuiAgentsAutoanswerAgentIdSettings calls the PUT /api/v2/users/agentui/agents/autoanswer/{agentId}/settings endpoint. Set agent auto answer settings
 */
export declare function putUsersAgentuiAgentsAutoanswerAgentIdSettings(
  client: GenesysPKCEClient,
  agentId: string,
  body: AutoAnswerSettings,
  options?: putUsersAgentuiAgentsAutoanswerAgentIdSettingsOptions
): Promise<AutoAnswerSettings>;

