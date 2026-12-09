import type { GenesysPKCEClient } from './client.min.js';

export interface AutoAnswerSetting {
  enabled: boolean;
}

export interface AutoAnswerSettings {
  settings: Record<string, AutoAnswerSetting>;
}

export interface deleteUsersAgentuiAgentsAutoanswerAgentIdSettingsOptions {
  signal?: AbortSignal;
}
export declare function deleteUsersAgentuiAgentsAutoanswerAgentIdSettings(
  client: GenesysPKCEClient,
  agentId: string,
  options?: deleteUsersAgentuiAgentsAutoanswerAgentIdSettingsOptions
): Promise<void>;

export interface getUsersAgentuiAgentsAutoanswerAgentIdSettingsOptions {
  signal?: AbortSignal;
}
export declare function getUsersAgentuiAgentsAutoanswerAgentIdSettings(
  client: GenesysPKCEClient,
  agentId: string,
  options?: getUsersAgentuiAgentsAutoanswerAgentIdSettingsOptions
): Promise<AutoAnswerSettings>;

export interface patchUsersAgentuiAgentsAutoanswerAgentIdSettingsOptions {
  signal?: AbortSignal;
}
export declare function patchUsersAgentuiAgentsAutoanswerAgentIdSettings(
  client: GenesysPKCEClient,
  agentId: string,
  body: AutoAnswerSettings,
  options?: patchUsersAgentuiAgentsAutoanswerAgentIdSettingsOptions
): Promise<AutoAnswerSettings>;

export interface putUsersAgentuiAgentsAutoanswerAgentIdSettingsOptions {
  signal?: AbortSignal;
}
export declare function putUsersAgentuiAgentsAutoanswerAgentIdSettings(
  client: GenesysPKCEClient,
  agentId: string,
  body: AutoAnswerSettings,
  options?: putUsersAgentuiAgentsAutoanswerAgentIdSettingsOptions
): Promise<AutoAnswerSettings>;

