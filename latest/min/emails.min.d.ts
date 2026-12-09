import type { GenesysPKCEClient } from './client.min.js';

export interface EmailSettings {
  multipleRouteDestinationsOnInboundEmailEnabled?: boolean;
}

export interface EmailThreadingSettings {
  startNewConversationOnSubjectChange?: boolean;
  timeoutInMinutes?: number;
}

export interface deleteEmailsSettingsThreadingOptions {
  signal?: AbortSignal;
}
export declare function deleteEmailsSettingsThreading(
  client: GenesysPKCEClient,
  options?: deleteEmailsSettingsThreadingOptions
): Promise<void>;

export interface getEmailsSettingsOptions {
  signal?: AbortSignal;
}
export declare function getEmailsSettings(
  client: GenesysPKCEClient,
  options?: getEmailsSettingsOptions
): Promise<EmailSettings>;

export interface getEmailsSettingsThreadingOptions {
  signal?: AbortSignal;
}
export declare function getEmailsSettingsThreading(
  client: GenesysPKCEClient,
  options?: getEmailsSettingsThreadingOptions
): Promise<EmailThreadingSettings>;

export interface patchEmailsSettingsOptions {
  signal?: AbortSignal;
}
export declare function patchEmailsSettings(
  client: GenesysPKCEClient,
  body: EmailSettings,
  options?: patchEmailsSettingsOptions
): Promise<EmailSettings>;

export interface patchEmailsSettingsThreadingOptions {
  signal?: AbortSignal;
}
export declare function patchEmailsSettingsThreading(
  client: GenesysPKCEClient,
  body: EmailThreadingSettings,
  options?: patchEmailsSettingsThreadingOptions
): Promise<EmailThreadingSettings>;

