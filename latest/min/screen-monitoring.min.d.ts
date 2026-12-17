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
  /**
   * The total count of screen monitoring sessions in the organization
   */
  count: number;
}

export interface ScreenMonitoringSession {
  /**
   * The conversation being monitored (for conversation-level monitoring)
   */
  conversation?: AddressableEntityRef;
  /**
   * The date and time when the screen monitoring session was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated: string;
  /**
   * The type of screen monitoring session
   * Allowed values: AgentLevel, ConversationLevel
   */
  monitoringType: "AgentLevel" | "ConversationLevel";
  /**
   * The ID of the participant being monitored (for conversation-level monitoring)
   */
  participantId?: string;
  /**
   * The unique identifier for this screen monitoring session
   */
  screenMonitoringId: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The user who initiated the screen monitoring session
   */
  sourceUser: AddressableEntityRef;
  /**
   * The user being monitored (for agent-level monitoring)
   */
  targetUser?: AddressableEntityRef;
}

export interface ScreenMonitoringSessionEntityListing {
  entities?: ScreenMonitoringSession[];
}

export interface ScreenMonitoringUserDetails {
  count?: number;
  /**
   * The user being monitored
   */
  targetUser: AddressableEntityRef;
}

export interface ScreenMonitoringUserDetailsEntityListing {
  entities?: ScreenMonitoringUserDetails[];
}

export interface StartScreenMonitorResponseBody {
  screenMonitoringId?: string;
}

/** Options for {@link deleteConversationParticipantScreenmonitorsSession}. */
export interface deleteConversationParticipantScreenmonitorsSessionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteConversationParticipantScreenmonitorsSession calls the DELETE /api/v2/conversations/{conversationId}/participants/{participantId}/screenmonitors/sessions/{screenMonitoringId} endpoint. Stop a conversation-level screen monitoring session.
 */
export declare function deleteConversationParticipantScreenmonitorsSession(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  screenMonitoringId: string,
  options?: deleteConversationParticipantScreenmonitorsSessionOptions
): Promise<void>;

/** Options for {@link deleteUserScreenmonitorsSession}. */
export interface deleteUserScreenmonitorsSessionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteUserScreenmonitorsSession calls the DELETE /api/v2/users/{userId}/screenmonitors/sessions/{screenMonitoringId} endpoint. Stop an agent-level screen monitoring session.
 */
export declare function deleteUserScreenmonitorsSession(
  client: GenesysPKCEClient,
  userId: string,
  screenMonitoringId: string,
  options?: deleteUserScreenmonitorsSessionOptions
): Promise<void>;

/** Options for {@link getConversationParticipantScreenmonitorsSession}. */
export interface getConversationParticipantScreenmonitorsSessionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationParticipantScreenmonitorsSession calls the GET /api/v2/conversations/{conversationId}/participants/{participantId}/screenmonitors/sessions/{screenMonitoringId} endpoint. Get a conversation-level screen monitoring session object using the supplied screenMonitoringId.
 */
export declare function getConversationParticipantScreenmonitorsSession(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  screenMonitoringId: string,
  options?: getConversationParticipantScreenmonitorsSessionOptions
): Promise<ScreenMonitoringSession>;

/** Options for {@link getScreenmonitorsSessionsDetails}. */
export interface getScreenmonitorsSessionsDetailsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getScreenmonitorsSessionsDetails calls the GET /api/v2/screenmonitors/sessions/details endpoint. Get the details of all screen monitoring sessions for the current organization.
 */
export declare function getScreenmonitorsSessionsDetails(
  client: GenesysPKCEClient,
  options?: getScreenmonitorsSessionsDetailsOptions
): Promise<ScreenMonitoringDetails>;

/** Options for {@link getScreenmonitorsSettings}. */
export interface getScreenmonitorsSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getScreenmonitorsSettings calls the GET /api/v2/screenmonitors/settings endpoint. Get the Screen Monitor Settings for the Organization
 */
export declare function getScreenmonitorsSettings(
  client: GenesysPKCEClient,
  options?: getScreenmonitorsSettingsOptions
): Promise<ScreenMonitorSettings>;

/** Options for {@link getScreenmonitorsUserSessions}. */
export interface getScreenmonitorsUserSessionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getScreenmonitorsUserSessions calls the GET /api/v2/screenmonitors/users/{userId}/sessions endpoint. Get all screen monitoring sessions for the supplied userId.
 */
export declare function getScreenmonitorsUserSessions(
  client: GenesysPKCEClient,
  userId: string,
  options?: getScreenmonitorsUserSessionsOptions
): Promise<ScreenMonitoringSessionEntityListing>;

/** Options for {@link getUserScreenmonitorsSession}. */
export interface getUserScreenmonitorsSessionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUserScreenmonitorsSession calls the GET /api/v2/users/{userId}/screenmonitors/sessions/{screenMonitoringId} endpoint. Get an agent-level screen monitoring session object using the supplied screenMonitoringId.
 */
export declare function getUserScreenmonitorsSession(
  client: GenesysPKCEClient,
  userId: string,
  screenMonitoringId: string,
  options?: getUserScreenmonitorsSessionOptions
): Promise<ScreenMonitoringSession>;

/** Options for {@link postConversationParticipantScreenmonitorsSessions}. */
export interface postConversationParticipantScreenmonitorsSessionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationParticipantScreenmonitorsSessions calls the POST /api/v2/conversations/{conversationId}/participants/{participantId}/screenmonitors/sessions endpoint. Start a conversation-level screen monitoring session.
 */
export declare function postConversationParticipantScreenmonitorsSessions(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  options?: postConversationParticipantScreenmonitorsSessionsOptions
): Promise<StartScreenMonitorResponseBody>;

/** Options for {@link postScreenmonitorsSessionsUsersDetails}. */
export interface postScreenmonitorsSessionsUsersDetailsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postScreenmonitorsSessionsUsersDetails calls the POST /api/v2/screenmonitors/sessions/users/details endpoint. Get screen monitor session details for one or more users.
 */
export declare function postScreenmonitorsSessionsUsersDetails(
  client: GenesysPKCEClient,
  body: string[],
  options?: postScreenmonitorsSessionsUsersDetailsOptions
): Promise<ScreenMonitoringUserDetailsEntityListing>;

/** Options for {@link postUserScreenmonitorsSessions}. */
export interface postUserScreenmonitorsSessionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postUserScreenmonitorsSessions calls the POST /api/v2/users/{userId}/screenmonitors/sessions endpoint. Start an agent-level screen monitoring session.
 */
export declare function postUserScreenmonitorsSessions(
  client: GenesysPKCEClient,
  userId: string,
  options?: postUserScreenmonitorsSessionsOptions
): Promise<StartScreenMonitorResponseBody>;

/** Options for {@link putScreenmonitorsSettings}. */
export interface putScreenmonitorsSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putScreenmonitorsSettings calls the PUT /api/v2/screenmonitors/settings endpoint. Update the Screen Monitor Settings for the Organization
 */
export declare function putScreenmonitorsSettings(
  client: GenesysPKCEClient,
  body: ScreenMonitorSettings,
  options?: putScreenmonitorsSettingsOptions
): Promise<void>;

