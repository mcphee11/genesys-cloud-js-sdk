import type { GenesysPKCEClient } from './client.min.js';

export interface EmailSettings {
  /**
   * This setting allows a single inbound email that contains multiple routes configured in Genesys Cloud to create a conversation per route. When this setting is disabled only a single conversation will be created
   */
  multipleRouteDestinationsOnInboundEmailEnabled?: boolean;
}

export interface EmailThreadingSettings {
  /**
   * This setting controls whether a new conversation is started if the subject of an inbound email is different from the subject of the current conversation. RE: and FWD: prefixes in any language are ignored.
   */
  startNewConversationOnSubjectChange?: boolean;
  /**
   * In minutes, how long an email conversation should keep being threaded after being disconnected.
   */
  timeoutInMinutes?: number;
}

/** Options for {@link deleteEmailsSettingsThreading}. */
export interface deleteEmailsSettingsThreadingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteEmailsSettingsThreading calls the DELETE /api/v2/emails/settings/threading endpoint. Reset email threading settings to default
 */
export declare function deleteEmailsSettingsThreading(
  client: GenesysPKCEClient,
  options?: deleteEmailsSettingsThreadingOptions
): Promise<void>;

/** Options for {@link getEmailsSettings}. */
export interface getEmailsSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getEmailsSettings calls the GET /api/v2/emails/settings endpoint. Get email Contact Center settings
 */
export declare function getEmailsSettings(
  client: GenesysPKCEClient,
  options?: getEmailsSettingsOptions
): Promise<EmailSettings>;

/** Options for {@link getEmailsSettingsThreading}. */
export interface getEmailsSettingsThreadingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getEmailsSettingsThreading calls the GET /api/v2/emails/settings/threading endpoint. Get email threading settings
 */
export declare function getEmailsSettingsThreading(
  client: GenesysPKCEClient,
  options?: getEmailsSettingsThreadingOptions
): Promise<EmailThreadingSettings>;

/** Options for {@link patchEmailsSettings}. */
export interface patchEmailsSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchEmailsSettings calls the PATCH /api/v2/emails/settings endpoint. Patch email Contact Center settings
 */
export declare function patchEmailsSettings(
  client: GenesysPKCEClient,
  body: EmailSettings,
  options?: patchEmailsSettingsOptions
): Promise<EmailSettings>;

/** Options for {@link patchEmailsSettingsThreading}. */
export interface patchEmailsSettingsThreadingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchEmailsSettingsThreading calls the PATCH /api/v2/emails/settings/threading endpoint. Patch email threading settings
 */
export declare function patchEmailsSettingsThreading(
  client: GenesysPKCEClient,
  body: EmailThreadingSettings,
  options?: patchEmailsSettingsThreadingOptions
): Promise<EmailThreadingSettings>;

