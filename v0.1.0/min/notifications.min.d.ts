import type { GenesysPKCEClient } from './client.min.js';

export interface AvailableTopic {
  description?: string;
  enforced?: boolean;
  id?: string;
  permissionDetails?: PermissionDetails[];
  publicApiTemplateUriPaths?: string[];
  requiresAnyValidator?: boolean;
  requiresCurrentUser?: boolean;
  requiresCurrentUserOrPermission?: boolean;
  requiresDivisionPermissions?: boolean;
  requiresPermissions?: string[];
  schema?: Record<string, Record<string, unknown>>;
  topicParameters?: string[];
  transports?: string[];
  visibility?: "Public" | "Preview";
}

export interface AvailableTopicEntityListing {
  entities?: AvailableTopic[];
}

export interface Channel {
  connectUri?: string;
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
  selfUri?: string;
  state?: "Permitted" | "Rejected";
}

export interface ChannelTopicEntityListing {
  entities?: ChannelTopic[];
}

export interface PermissionDetails {
  allowsCurrentUser?: boolean;
  enforced?: boolean;
  permissions?: string[];
  type?: "requiresCurrentUser" | "requiresPermissions" | "requiresDivisionPermissions" | "requiresAnyDivisionPermissions" | "requiresUserBeConversationParticipant";
}

export interface deleteNotificationsChannelSubscriptionsOptions {
  signal?: AbortSignal;
}
export declare function deleteNotificationsChannelSubscriptions(
  client: GenesysPKCEClient,
  channelId: string,
  options?: deleteNotificationsChannelSubscriptionsOptions
): Promise<void>;

export interface getNotificationsAvailabletopicsOptions {
  expand?: string[];
  includePreview?: boolean;
  signal?: AbortSignal;
}
export declare function getNotificationsAvailabletopics(
  client: GenesysPKCEClient,
  options?: getNotificationsAvailabletopicsOptions
): Promise<AvailableTopicEntityListing>;

export interface getNotificationsChannelSubscriptionsOptions {
  signal?: AbortSignal;
}
export declare function getNotificationsChannelSubscriptions(
  client: GenesysPKCEClient,
  channelId: string,
  options?: getNotificationsChannelSubscriptionsOptions
): Promise<ChannelTopicEntityListing>;

export interface getNotificationsChannelsOptions {
  includechannels?: string;
  signal?: AbortSignal;
}
export declare function getNotificationsChannels(
  client: GenesysPKCEClient,
  options?: getNotificationsChannelsOptions
): Promise<ChannelEntityListing>;

export interface postNotificationsChannelSubscriptionsOptions {
  ignoreErrors?: boolean;
  signal?: AbortSignal;
}
export declare function postNotificationsChannelSubscriptions(
  client: GenesysPKCEClient,
  channelId: string,
  body: ChannelTopic[],
  options?: postNotificationsChannelSubscriptionsOptions
): Promise<ChannelTopicEntityListing>;

export interface postNotificationsChannelsOptions {
  signal?: AbortSignal;
}
export declare function postNotificationsChannels(
  client: GenesysPKCEClient,
  options?: postNotificationsChannelsOptions
): Promise<Channel>;

export interface putNotificationsChannelSubscriptionsOptions {
  ignoreErrors?: boolean;
  signal?: AbortSignal;
}
export declare function putNotificationsChannelSubscriptions(
  client: GenesysPKCEClient,
  channelId: string,
  body: ChannelTopic[],
  options?: putNotificationsChannelSubscriptionsOptions
): Promise<ChannelTopicEntityListing>;

