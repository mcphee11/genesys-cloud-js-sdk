import type { GenesysPKCEClient } from './client.min.js';

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface ScreenMonitorSettings {
  enableAgentNotifications?: boolean;
  maxSimultaneousScreenMonitoringSessions?: number;
}

export interface ScreenMonitoringDetails {
  count: number;
}

export interface ScreenMonitoringSession {
  conversation?: AddressableEntityRef;
  dateCreated: string;
  monitoringType: "AgentLevel" | "ConversationLevel";
  participantId?: string;
  screenMonitoringId: string;
  selfUri?: string;
  sourceUser: AddressableEntityRef;
  targetUser?: AddressableEntityRef;
}

export interface ScreenMonitoringSessionEntityListing {
  entities?: ScreenMonitoringSession[];
}

export interface ScreenMonitoringUserDetails {
  count?: number;
  targetUser: AddressableEntityRef;
}

export interface ScreenMonitoringUserDetailsEntityListing {
  entities?: ScreenMonitoringUserDetails[];
}

export interface StartScreenMonitorResponseBody {
  screenMonitoringId?: string;
}

export interface deleteConversationParticipantScreenmonitorsSessionOptions {
  signal?: AbortSignal;
}
export declare function deleteConversationParticipantScreenmonitorsSession(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  screenMonitoringId: string,
  options?: deleteConversationParticipantScreenmonitorsSessionOptions
): Promise<void>;

export interface deleteUserScreenmonitorsSessionOptions {
  signal?: AbortSignal;
}
export declare function deleteUserScreenmonitorsSession(
  client: GenesysPKCEClient,
  userId: string,
  screenMonitoringId: string,
  options?: deleteUserScreenmonitorsSessionOptions
): Promise<void>;

export interface getConversationParticipantScreenmonitorsSessionOptions {
  signal?: AbortSignal;
}
export declare function getConversationParticipantScreenmonitorsSession(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  screenMonitoringId: string,
  options?: getConversationParticipantScreenmonitorsSessionOptions
): Promise<ScreenMonitoringSession>;

export interface getScreenmonitorsSessionsDetailsOptions {
  signal?: AbortSignal;
}
export declare function getScreenmonitorsSessionsDetails(
  client: GenesysPKCEClient,
  options?: getScreenmonitorsSessionsDetailsOptions
): Promise<ScreenMonitoringDetails>;

export interface getScreenmonitorsSettingsOptions {
  signal?: AbortSignal;
}
export declare function getScreenmonitorsSettings(
  client: GenesysPKCEClient,
  options?: getScreenmonitorsSettingsOptions
): Promise<ScreenMonitorSettings>;

export interface getScreenmonitorsUserSessionsOptions {
  signal?: AbortSignal;
}
export declare function getScreenmonitorsUserSessions(
  client: GenesysPKCEClient,
  userId: string,
  options?: getScreenmonitorsUserSessionsOptions
): Promise<ScreenMonitoringSessionEntityListing>;

export interface getUserScreenmonitorsSessionOptions {
  signal?: AbortSignal;
}
export declare function getUserScreenmonitorsSession(
  client: GenesysPKCEClient,
  userId: string,
  screenMonitoringId: string,
  options?: getUserScreenmonitorsSessionOptions
): Promise<ScreenMonitoringSession>;

export interface postConversationParticipantScreenmonitorsSessionsOptions {
  signal?: AbortSignal;
}
export declare function postConversationParticipantScreenmonitorsSessions(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  options?: postConversationParticipantScreenmonitorsSessionsOptions
): Promise<StartScreenMonitorResponseBody>;

export interface postScreenmonitorsSessionsUsersDetailsOptions {
  signal?: AbortSignal;
}
export declare function postScreenmonitorsSessionsUsersDetails(
  client: GenesysPKCEClient,
  body: string[],
  options?: postScreenmonitorsSessionsUsersDetailsOptions
): Promise<ScreenMonitoringUserDetailsEntityListing>;

export interface postUserScreenmonitorsSessionsOptions {
  signal?: AbortSignal;
}
export declare function postUserScreenmonitorsSessions(
  client: GenesysPKCEClient,
  userId: string,
  options?: postUserScreenmonitorsSessionsOptions
): Promise<StartScreenMonitorResponseBody>;

export interface putScreenmonitorsSettingsOptions {
  signal?: AbortSignal;
}
export declare function putScreenmonitorsSettings(
  client: GenesysPKCEClient,
  body: ScreenMonitorSettings,
  options?: putScreenmonitorsSettingsOptions
): Promise<void>;

