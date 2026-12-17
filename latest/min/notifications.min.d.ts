import type { GenesysPKCEClient } from './client.min.js';

export interface AvailableTopic {
  description?: string;
  /**
   * Whether or not the permissions on this topic are enforced
   */
  enforced?: boolean;
  id?: string;
  /**
   * Full detailed permissions required to subscribe to the topic
   */
  permissionDetails?: PermissionDetails[];
  publicApiTemplateUriPaths?: string[];
  /**
   * If multiple permissions are required for this topic, such as both requiresCurrentUser and requiresDivisionPermissions, then true here indicates that meeting any one condition will satisfy the requirements; false indicates all conditions must be met.
   */
  requiresAnyValidator?: boolean;
  /**
   * True if the topic user ID is required to match the subscribing user ID
   */
  requiresCurrentUser?: boolean;
  /**
   * True if permissions are only required when the topic user ID does not match the subscribing user ID
   */
  requiresCurrentUserOrPermission?: boolean;
  /**
   * True if the subscribing user must belong to the same division as the topic object ID
   */
  requiresDivisionPermissions?: boolean;
  /**
   * Permissions required to subscribe to the topic
   */
  requiresPermissions?: string[];
  schema?: Record<string, Record<string, unknown>>;
  /**
   * Parameters in the topic name that can be substituted, in the order they appear in the topic name
   */
  topicParameters?: string[];
  /**
   * Transports that support events for the topic
   */
  transports?: string[];
  /**
   * Visibility of this topic (Public or Preview)
   * Allowed values: Public, Preview
   */
  visibility?: "Public" | "Preview";
}

export interface AvailableTopicEntityListing {
  entities?: AvailableTopic[];
}

export interface Channel {
  connectUri?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  expires?: string;
  id?: string;
}

export interface ChannelEntityListing {
  entities?: Channel[];
}

export interface ChannelTopic {
  id?: string;
  missingPermissions?: string[];
  rejectionReason?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Allowed values: Permitted, Rejected
   */
  state?: "Permitted" | "Rejected";
}

export interface ChannelTopicEntityListing {
  entities?: ChannelTopic[];
}

export interface PermissionDetails {
  /**
   * Whether the current user can subscribe, when division permissions are otherwise required
   */
  allowsCurrentUser?: boolean;
  /**
   * Whether or not this permission requirement is enforced
   */
  enforced?: boolean;
  /**
   * List of required permissions
   */
  permissions?: string[];
  /**
   * The type of permission requirement
   * Allowed values: requiresCurrentUser, requiresPermissions, requiresDivisionPermissions, requiresAnyDivisionPermissions, requiresUserBeConversationParticipant
   */
  type?: "requiresCurrentUser" | "requiresPermissions" | "requiresDivisionPermissions" | "requiresAnyDivisionPermissions" | "requiresUserBeConversationParticipant";
}

/** Options for {@link deleteNotificationsChannelSubscriptions}. */
export interface deleteNotificationsChannelSubscriptionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteNotificationsChannelSubscriptions calls the DELETE /api/v2/notifications/channels/{channelId}/subscriptions endpoint. Remove all subscriptions
 */
export declare function deleteNotificationsChannelSubscriptions(
  client: GenesysPKCEClient,
  channelId: string,
  options?: deleteNotificationsChannelSubscriptionsOptions
): Promise<void>;

/** Options for {@link getNotificationsAvailabletopics}. */
export interface getNotificationsAvailabletopicsOptions {
  /**
   * Which fields, if any, to expand
   * Allowed values: description, enforced, schema, visibility, transports, publicApiTemplateUriPaths, requiresPermissions, permissionDetails, topicParameters
   */
  expand?: ("description" | "enforced" | "schema" | "visibility" | "transports" | "publicApiTemplateUriPaths" | "requiresPermissions" | "permissionDetails" | "topicParameters")[];
  /**
   * Whether or not to include Preview topics
   * Default: true
   */
  includePreview?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getNotificationsAvailabletopics calls the GET /api/v2/notifications/availabletopics endpoint. Get available notification topics.
 */
export declare function getNotificationsAvailabletopics(
  client: GenesysPKCEClient,
  options?: getNotificationsAvailabletopicsOptions
): Promise<AvailableTopicEntityListing>;

/** Options for {@link getNotificationsChannelSubscriptions}. */
export interface getNotificationsChannelSubscriptionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getNotificationsChannelSubscriptions calls the GET /api/v2/notifications/channels/{channelId}/subscriptions endpoint. The list of all subscriptions for this channel
 */
export declare function getNotificationsChannelSubscriptions(
  client: GenesysPKCEClient,
  channelId: string,
  options?: getNotificationsChannelSubscriptionsOptions
): Promise<ChannelTopicEntityListing>;

/** Options for {@link getNotificationsChannels}. */
export interface getNotificationsChannelsOptions {
  /**
   * Show user's channels for this specific token or across all tokens for this user and app.  Channel Ids for other access tokens will not be shown, but will be presented to show their existence.
   * Allowed values: token, oauthclient
   * Default: token
   */
  includechannels?: "token" | "oauthclient";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getNotificationsChannels calls the GET /api/v2/notifications/channels endpoint. The list of existing channels
 */
export declare function getNotificationsChannels(
  client: GenesysPKCEClient,
  options?: getNotificationsChannelsOptions
): Promise<ChannelEntityListing>;

/** Options for {@link postNotificationsChannelSubscriptions}. */
export interface postNotificationsChannelSubscriptionsOptions {
  /**
   * Optionally prevent throwing of errors for failed permissions checks.
   * Default: false
   */
  ignoreErrors?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postNotificationsChannelSubscriptions calls the POST /api/v2/notifications/channels/{channelId}/subscriptions endpoint. Add a list of subscriptions to the existing list of subscriptions
 */
export declare function postNotificationsChannelSubscriptions(
  client: GenesysPKCEClient,
  channelId: string,
  body: ChannelTopic[],
  options?: postNotificationsChannelSubscriptionsOptions
): Promise<ChannelTopicEntityListing>;

/** Options for {@link postNotificationsChannels}. */
export interface postNotificationsChannelsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postNotificationsChannels calls the POST /api/v2/notifications/channels endpoint. Create a new channel
 * 
 * There is a limit of 20 channels per user/app combination. Creating a 21st channel will remove the channel with oldest last used date. Channels without an active connection will be removed first.
 */
export declare function postNotificationsChannels(
  client: GenesysPKCEClient,
  options?: postNotificationsChannelsOptions
): Promise<Channel>;

/** Options for {@link putNotificationsChannelSubscriptions}. */
export interface putNotificationsChannelSubscriptionsOptions {
  /**
   * Optionally prevent throwing of errors for failed permissions checks.
   * Default: false
   */
  ignoreErrors?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putNotificationsChannelSubscriptions calls the PUT /api/v2/notifications/channels/{channelId}/subscriptions endpoint. Replace the current list of subscriptions with a new list.
 */
export declare function putNotificationsChannelSubscriptions(
  client: GenesysPKCEClient,
  channelId: string,
  body: ChannelTopic[],
  options?: putNotificationsChannelSubscriptionsOptions
): Promise<ChannelTopicEntityListing>;

