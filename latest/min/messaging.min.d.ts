import type { GenesysPKCEClient } from './client.min.js';

export interface ContentSetting {
  /**
   * Settings relating to facebook and instagram stories feature
   */
  story?: StorySetting;
}

export interface DomainEntityRef {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface EventSetting {
  /**
   * Settings regarding typing events
   */
  typing?: TypingSetting;
}

export interface InboundOnlySetting {
  /**
   * Allowed values: Enabled, Disabled
   */
  inbound?: "Enabled" | "Disabled";
}

/**
 * Media type definition
 */
export interface MediaType {
  /**
   * The media type string as defined by RFC 2046. You can define specific types such as 'image/jpeg', 'video/mpeg', or specify wild cards for a range of types, 'image/*', or all types '* /*'. See https://www.iana.org/assignments/media-types/media-types.xhtml for a list of registered media types.
   */
  type?: string;
}

/**
 * Media type access definitions
 */
export interface MediaTypeAccess {
  /**
   * List of media types allowed for inbound messages from customers. If inbound messages from a customer contain media that is not in this list, the media will be dropped from the outbound message.
   */
  inbound?: MediaType[];
  /**
   * List of media types allowed for outbound messages to customers. If an outbound message is sent that contains media that is not in this list, the message will not be sent.
   */
  outbound?: MediaType[];
}

/**
 * Media types
 */
export interface MediaTypes {
  /**
   * Specify allowed media types for inbound and outbound messages. If this field is empty, all inbound and outbound media will be blocked.
   */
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

/**
 * Messaging setting for messaging platform integrations
 */
export interface MessagingSetting {
  /**
   * Configuration relating to message contents
   */
  content?: ContentSetting;
  /**
   * User reference that created this Setting
   * @readonly
   */
  createdBy?: DomainEntityRef;
  /**
   * Date this messaging setting was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Date this messaging setting was modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * Configuration relating to events which may occur
   */
  event?: EventSetting;
  /**
   * The messaging Setting unique identifier associated with this integration
   * @readonly
   */
  id: string;
  /**
   * The messaging Setting profile name
   */
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * User reference that modified this Setting
   * @readonly
   */
  updatedBy?: DomainEntityRef;
  /**
   * Version number
   * @readonly
   */
  version?: string;
}

export interface MessagingSettingDefaultRequest {
  /**
   * Messaging Setting ID to be used as the default for this Organization.
   */
  settingId: string;
}

/**
 * Messaging setting for messaging platform integrations
 */
export interface MessagingSettingRequest {
  /**
   * Settings relating to message contents
   */
  content?: ContentSetting;
  /**
   * Settings relating to events which may occur
   */
  event?: EventSetting;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The messaging Setting profile name
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface SettingDirection {
  /**
   * Status for the Inbound Direction
   * Allowed values: Enabled, Disabled
   */
  inbound?: "Enabled" | "Disabled";
  /**
   * Status for the Outbound Direction
   * Allowed values: Enabled, Disabled
   */
  outbound?: "Enabled" | "Disabled";
}

export interface StorySetting {
  /**
   * Setting relating to Story Mentions
   */
  mention?: InboundOnlySetting;
  /**
   * Setting relating to Story Replies
   */
  reply?: InboundOnlySetting;
}

/**
 * Supported content profile for inbound and outbound messages
 */
export interface SupportedContent {
  /**
   * User reference that created this supported content profile
   * @readonly
   */
  createdBy?: DomainEntityRef;
  /**
   * Date this supported content profile was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Date this supported content profile was modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * A unique supported content Id.
   * @readonly
   */
  id: string;
  /**
   * Defines the allowable media that may be accepted for an inbound message or to be sent in an outbound message. The following is an example of allowing all inbound media, and for outbound all images and only mpeg video: {
   * "mediaTypes": {
   * "allow": {
   * "inbound": [{"type": "* /*"}],
   * "outbound": [{"type": "image/*"}, {"type": "video/mpeg"}]
   * }
   * }
   * }
   */
  mediaTypes?: MediaTypes;
  /**
   * User reference that modified this supported content profile
   * @readonly
   */
  modifiedBy?: DomainEntityRef;
  /**
   * The name of the supported content profile
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Version number
   * @readonly
   */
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
  /**
   * Should typing indication Events be sent
   */
  on?: SettingDirection;
}

/** Options for {@link deleteMessagingSetting}. */
export interface deleteMessagingSettingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteMessagingSetting calls the DELETE /api/v2/messaging/settings/{messageSettingId} endpoint. Delete a messaging setting
 * @deprecated
 */
export declare function deleteMessagingSetting(
  client: GenesysPKCEClient,
  messageSettingId: string,
  options?: deleteMessagingSettingOptions
): Promise<void>;

/** Options for {@link deleteMessagingSettingsDefault}. */
export interface deleteMessagingSettingsDefaultOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteMessagingSettingsDefault calls the DELETE /api/v2/messaging/settings/default endpoint. Delete the organization's default setting, a global default will be applied to integrations without settings
 * 
 * When an integration is created a settings ID may be assigned to it. If the settings ID is not supplied, the default settings will be applied to it.
 * @deprecated
 */
export declare function deleteMessagingSettingsDefault(
  client: GenesysPKCEClient,
  options?: deleteMessagingSettingsDefaultOptions
): Promise<void>;

/** Options for {@link deleteMessagingSupportedcontentSupportedContentId}. */
export interface deleteMessagingSupportedcontentSupportedContentIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteMessagingSupportedcontentSupportedContentId calls the DELETE /api/v2/messaging/supportedcontent/{supportedContentId} endpoint. Delete a supported content profile
 * 
 * Deprecated - use DELETE /api/v2/conversations/messaging/supportedcontent/{supportedContentId} as replacement
 * @deprecated
 */
export declare function deleteMessagingSupportedcontentSupportedContentId(
  client: GenesysPKCEClient,
  supportedContentId: string,
  options?: deleteMessagingSupportedcontentSupportedContentIdOptions
): Promise<void>;

/** Options for {@link getMessagingSetting}. */
export interface getMessagingSettingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getMessagingSetting calls the GET /api/v2/messaging/settings/{messageSettingId} endpoint. Get a messaging setting
 * @deprecated
 */
export declare function getMessagingSetting(
  client: GenesysPKCEClient,
  messageSettingId: string,
  options?: getMessagingSettingOptions
): Promise<MessagingSetting>;

/** Options for {@link getMessagingSettings}. */
export interface getMessagingSettingsOptions {
  /**
   * Page size
   * Default: 25
   */
  pageSize?: number;
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getMessagingSettings calls the GET /api/v2/messaging/settings endpoint. Get a list of messaging settings
 * @deprecated
 */
export declare function getMessagingSettings(
  client: GenesysPKCEClient,
  options?: getMessagingSettingsOptions
): Promise<MessagingConfigListing>;

/**
 * getMessagingSettingsAllPages calls the GET /api/v2/messaging/settings endpoint for every page and returns all entities. Get a list of messaging settings
 * @deprecated
 */
export declare function getMessagingSettingsAllPages(
  client: GenesysPKCEClient,
  options?: getMessagingSettingsOptions
): Promise<MessagingSetting[]>;

/** Options for {@link getMessagingSettingsDefault}. */
export interface getMessagingSettingsDefaultOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getMessagingSettingsDefault calls the GET /api/v2/messaging/settings/default endpoint. Get the organization's default settings that will be used as the default when creating an integration.
 * 
 * When an integration is created a settings ID may be assigned to it. If the settings ID is not supplied, the default settings will be applied to it.
 * @deprecated
 */
export declare function getMessagingSettingsDefault(
  client: GenesysPKCEClient,
  options?: getMessagingSettingsDefaultOptions
): Promise<MessagingSetting>;

/** Options for {@link getMessagingSupportedcontent}. */
export interface getMessagingSupportedcontentOptions {
  /**
   * Page size
   * Default: 25
   */
  pageSize?: number;
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getMessagingSupportedcontent calls the GET /api/v2/messaging/supportedcontent endpoint. Get a list of Supported Content profiles
 * 
 * Deprecated - use GET /api/v2/conversations/messaging/supportedcontent as replacement
 * @deprecated
 */
export declare function getMessagingSupportedcontent(
  client: GenesysPKCEClient,
  options?: getMessagingSupportedcontentOptions
): Promise<SupportedContentListing>;

/**
 * getMessagingSupportedcontentAllPages calls the GET /api/v2/messaging/supportedcontent endpoint for every page and returns all entities. Get a list of Supported Content profiles
 * 
 * Deprecated - use GET /api/v2/conversations/messaging/supportedcontent as replacement
 * @deprecated
 */
export declare function getMessagingSupportedcontentAllPages(
  client: GenesysPKCEClient,
  options?: getMessagingSupportedcontentOptions
): Promise<SupportedContent[]>;

/** Options for {@link getMessagingSupportedcontentSupportedContentId}. */
export interface getMessagingSupportedcontentSupportedContentIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getMessagingSupportedcontentSupportedContentId calls the GET /api/v2/messaging/supportedcontent/{supportedContentId} endpoint. Get a supported content profile
 * 
 * Deprecated - use GET /api/v2/conversations/messaging/supportedcontent/{supportedContentId} as replacement
 * @deprecated
 */
export declare function getMessagingSupportedcontentSupportedContentId(
  client: GenesysPKCEClient,
  supportedContentId: string,
  options?: getMessagingSupportedcontentSupportedContentIdOptions
): Promise<SupportedContent>;

/** Options for {@link patchMessagingSetting}. */
export interface patchMessagingSettingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchMessagingSetting calls the PATCH /api/v2/messaging/settings/{messageSettingId} endpoint. Update a messaging setting
 * @deprecated
 */
export declare function patchMessagingSetting(
  client: GenesysPKCEClient,
  messageSettingId: string,
  body: MessagingSettingRequest,
  options?: patchMessagingSettingOptions
): Promise<MessagingSetting>;

/** Options for {@link patchMessagingSupportedcontentSupportedContentId}. */
export interface patchMessagingSupportedcontentSupportedContentIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchMessagingSupportedcontentSupportedContentId calls the PATCH /api/v2/messaging/supportedcontent/{supportedContentId} endpoint. Update a supported content profile
 * 
 * Deprecated - use PATCH /api/v2/conversations/messaging/supportedcontent/{supportedContentId} as replacement
 * @deprecated
 */
export declare function patchMessagingSupportedcontentSupportedContentId(
  client: GenesysPKCEClient,
  supportedContentId: string,
  body: SupportedContent,
  options?: patchMessagingSupportedcontentSupportedContentIdOptions
): Promise<SupportedContent>;

/** Options for {@link postMessagingSettings}. */
export interface postMessagingSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postMessagingSettings calls the POST /api/v2/messaging/settings endpoint. Create a messaging setting
 * @deprecated
 */
export declare function postMessagingSettings(
  client: GenesysPKCEClient,
  body: MessagingSettingRequest,
  options?: postMessagingSettingsOptions
): Promise<MessagingSetting>;

/** Options for {@link postMessagingSupportedcontent}. */
export interface postMessagingSupportedcontentOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postMessagingSupportedcontent calls the POST /api/v2/messaging/supportedcontent endpoint. Create a Supported Content profile
 * 
 * Deprecated - use POST /api/v2/conversations/messaging/supportedcontent as replacement
 * @deprecated
 */
export declare function postMessagingSupportedcontent(
  client: GenesysPKCEClient,
  body: SupportedContent,
  options?: postMessagingSupportedcontentOptions
): Promise<SupportedContent>;

/** Options for {@link putMessagingSettingsDefault}. */
export interface putMessagingSettingsDefaultOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putMessagingSettingsDefault calls the PUT /api/v2/messaging/settings/default endpoint. Set the organization's default settings that may be applied to an integration when it is created.
 * 
 * When an integration is created a settings ID may be assigned to it. If the settings ID is not supplied, the default settings will be applied to it.
 * @deprecated
 */
export declare function putMessagingSettingsDefault(
  client: GenesysPKCEClient,
  body: MessagingSettingDefaultRequest,
  options?: putMessagingSettingsDefaultOptions
): Promise<MessagingSetting>;

