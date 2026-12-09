import type { GenesysPKCEClient } from './client.min.js';

export interface ContentSetting {
  story?: StorySetting;
}

export interface DomainEntityRef {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface EventSetting {
  typing?: TypingSetting;
}

export interface InboundOnlySetting {
  inbound?: "Enabled" | "Disabled";
}

export interface MediaType {
  type?: string;
}

export interface MediaTypeAccess {
  inbound?: MediaType[];
  outbound?: MediaType[];
}

export interface MediaTypes {
  allow?: MediaTypeAccess;
}

export interface MessagingConfigListing {
  entities?: MessagingSetting[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  selfUri?: string;
  total?: number;
}

export interface MessagingSetting {
  content?: ContentSetting;
  createdBy?: DomainEntityRef;
  dateCreated?: string;
  dateModified?: string;
  event?: EventSetting;
  id: string;
  name?: string;
  selfUri?: string;
  updatedBy?: DomainEntityRef;
  version?: string;
}

export interface MessagingSettingDefaultRequest {
  settingId: string;
}

export interface MessagingSettingRequest {
  content?: ContentSetting;
  event?: EventSetting;
  id?: string;
  name: string;
  selfUri?: string;
}

export interface SettingDirection {
  inbound?: "Enabled" | "Disabled";
  outbound?: "Enabled" | "Disabled";
}

export interface StorySetting {
  mention?: InboundOnlySetting;
  reply?: InboundOnlySetting;
}

export interface SupportedContent {
  createdBy?: DomainEntityRef;
  dateCreated?: string;
  dateModified?: string;
  id: string;
  mediaTypes?: MediaTypes;
  modifiedBy?: DomainEntityRef;
  name: string;
  selfUri?: string;
  version?: number;
}

export interface SupportedContentListing {
  entities?: SupportedContent[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  selfUri?: string;
  total?: number;
}

export interface TypingSetting {
  on?: SettingDirection;
}

export interface deleteMessagingSettingOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function deleteMessagingSetting(
  client: GenesysPKCEClient,
  messageSettingId: string,
  options?: deleteMessagingSettingOptions
): Promise<void>;

export interface deleteMessagingSettingsDefaultOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function deleteMessagingSettingsDefault(
  client: GenesysPKCEClient,
  options?: deleteMessagingSettingsDefaultOptions
): Promise<void>;

export interface deleteMessagingSupportedcontentSupportedContentIdOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function deleteMessagingSupportedcontentSupportedContentId(
  client: GenesysPKCEClient,
  supportedContentId: string,
  options?: deleteMessagingSupportedcontentSupportedContentIdOptions
): Promise<void>;

export interface getMessagingSettingOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getMessagingSetting(
  client: GenesysPKCEClient,
  messageSettingId: string,
  options?: getMessagingSettingOptions
): Promise<MessagingSetting>;

export interface getMessagingSettingsOptions {
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getMessagingSettings(
  client: GenesysPKCEClient,
  options?: getMessagingSettingsOptions
): Promise<MessagingConfigListing>;

/** @deprecated */
export declare function getMessagingSettingsAllPages(
  client: GenesysPKCEClient,
  options?: getMessagingSettingsOptions
): Promise<MessagingSetting[]>;

export interface getMessagingSettingsDefaultOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getMessagingSettingsDefault(
  client: GenesysPKCEClient,
  options?: getMessagingSettingsDefaultOptions
): Promise<MessagingSetting>;

export interface getMessagingSupportedcontentOptions {
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getMessagingSupportedcontent(
  client: GenesysPKCEClient,
  options?: getMessagingSupportedcontentOptions
): Promise<SupportedContentListing>;

/** @deprecated */
export declare function getMessagingSupportedcontentAllPages(
  client: GenesysPKCEClient,
  options?: getMessagingSupportedcontentOptions
): Promise<SupportedContent[]>;

export interface getMessagingSupportedcontentSupportedContentIdOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getMessagingSupportedcontentSupportedContentId(
  client: GenesysPKCEClient,
  supportedContentId: string,
  options?: getMessagingSupportedcontentSupportedContentIdOptions
): Promise<SupportedContent>;

export interface patchMessagingSettingOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function patchMessagingSetting(
  client: GenesysPKCEClient,
  messageSettingId: string,
  body: MessagingSettingRequest,
  options?: patchMessagingSettingOptions
): Promise<MessagingSetting>;

export interface patchMessagingSupportedcontentSupportedContentIdOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function patchMessagingSupportedcontentSupportedContentId(
  client: GenesysPKCEClient,
  supportedContentId: string,
  body: SupportedContent,
  options?: patchMessagingSupportedcontentSupportedContentIdOptions
): Promise<SupportedContent>;

export interface postMessagingSettingsOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function postMessagingSettings(
  client: GenesysPKCEClient,
  body: MessagingSettingRequest,
  options?: postMessagingSettingsOptions
): Promise<MessagingSetting>;

export interface postMessagingSupportedcontentOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function postMessagingSupportedcontent(
  client: GenesysPKCEClient,
  body: SupportedContent,
  options?: postMessagingSupportedcontentOptions
): Promise<SupportedContent>;

export interface putMessagingSettingsDefaultOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function putMessagingSettingsDefault(
  client: GenesysPKCEClient,
  body: MessagingSettingDefaultRequest,
  options?: putMessagingSettingsDefaultOptions
): Promise<MessagingSetting>;

