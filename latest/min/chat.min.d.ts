import type { GenesysPKCEClient } from './client.min.js';

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface ChatMessageEntityListing {
  entities?: ChatMessageResponse[];
}

export interface ChatMessageResponse {
  /**
   * If message's attachment was deleted
   */
  attachmentDeleted?: boolean;
  /**
   * Message's body
   */
  body: string;
  /**
   * Message's created time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated: string;
  /**
   * Message's last updated time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * If message was edited
   */
  edited?: boolean;
  /**
   * URI of file attachment
   */
  fileUri?: string;
  /**
   * The id of the message
   */
  id: string;
  /**
   * Jid of message's sender (userJid)
   */
  jid: string;
  /**
   * Message's mentions
   */
  mentions?: Record<string, string>;
  /**
   * Parent thread id for thread replies
   */
  parentThread?: Entity;
  /**
   * The emoji reactions to this message
   */
  reactions?: ChatReaction[];
  /**
   * The id for a thread this message corresponds to
   */
  thread: Entity;
  /**
   * Jid of message's recipient (roomJid or userJid)
   */
  toJid: string;
  /**
   * The receiving user of the message
   */
  toUser?: AddressableEntityRef;
  /**
   * The user who sent the message
   */
  user?: AddressableEntityRef;
}

export interface ChatReaction {
  /**
   * The emoji string for the reaction
   */
  emoji: string;
  /**
   * The users that reacted with an emoji
   */
  users: AddressableEntityRef[];
}

export interface ChatReactionUpdate {
  /**
   * Reactions to update
   */
  reactions: string[];
}

export interface ChatSendMessageResponse {
  /**
   * The id of the created message
   */
  id: string;
}

export interface ChatSettings {
  /**
   * Retention time for messages in days, expressed as int in the range [10,3650]
   */
  messageRetentionPeriodDays?: number;
  /**
   * Reactions enabled for org
   */
  reactionsEnabled?: boolean;
}

/**
 * Settings for a chat user
 */
export interface ChatUserSettings {
  /**
   * Settings for mobile devices
   */
  mobile: MobileSettings;
}

export interface CreateRoomRequest {
  /**
   * Room's description
   */
  description?: string;
  /**
   * Room's subject
   */
  subject: string;
  /**
   * Users to add to the room, limit of 25
   */
  userIds?: string[];
}

export interface CreateRoomResponse {
  /**
   * The jid of the room
   */
  jid: string;
}

export interface Entity {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
}

/**
 * Settings for a user's mobile notifications
 */
export interface MobileNotificationSettings {
  /**
   * When the user should receive notifications
   * Allowed values: Always, OnlyWhenInactive
   */
  when: "Always" | "OnlyWhenInactive";
}

/**
 * Settings for mobile devices
 */
export interface MobileSettings {
  /**
   * Settings for a user's mobile notifications
   */
  notifications: MobileNotificationSettings;
}

export interface OneOnOne {
  /**
   * Room's pinned messages
   */
  pinnedMessages?: AddressableEntityRef[];
}

export interface PinnedMessageRequest {
  /**
   * Ids of the messages to pin
   */
  pinnedMessageIds: string[];
}

export interface Room {
  /**
   * Room's created time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Room's description
   */
  description?: string;
  /**
   * The jid of the room if adhoc, the id of the group for group rooms
   * @readonly
   */
  id?: string;
  /**
   * The jid of the room
   */
  jid?: string;
  name?: string;
  /**
   * Room's owners
   */
  owners?: UserReference[];
  /**
   * Room's size limit
   */
  participantLimit?: number;
  /**
   * Room's pinned messages
   */
  pinnedMessages?: AddressableEntityRef[];
  /**
   * The type of room
   * Allowed values: adhoc, acd, group, oneOnOne, supervisorAssistance
   */
  roomType?: "adhoc" | "acd" | "group" | "oneOnOne" | "supervisorAssistance";
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Room's subject
   */
  subject?: string;
}

export interface RoomParticipant {
  /**
   * participantJid
   */
  participantJid: string;
}

export interface RoomParticipantResponse {
  /**
   * jid of the participant
   */
  jid?: string;
  /**
   * User id of the participant
   */
  user?: AddressableEntityRef;
}

export interface RoomParticipantsResponse {
  /**
   * list of room participants
   */
  participants?: RoomParticipantResponse[];
}

export interface RoomUpdateRequest {
  /**
   * Room's description
   */
  description?: string;
  /**
   * Room's owners
   */
  ownerIds?: string[];
  /**
   * Room's pinned messages
   */
  pinnedMessageIds?: string[];
  /**
   * Room's subject
   */
  subject?: string;
}

export interface SendMessageBody {
  /**
   * user ids to be notified
   */
  mentions?: string[];
  /**
   * The body of the message
   */
  message: string;
  /**
   * The thread id of the message
   */
  threadId?: string;
}

export interface UserChatSettingsPost {
  /**
   * Whether or not to enable notifications for mentions only
   */
  mentionsOnly?: boolean;
  /**
   * Whether or not to enable muting notifications
   */
  muted: boolean;
  /**
   * Whether or not to enable notifications for reactions on a user's own messages
   */
  notifyOnReactions?: boolean;
}

export interface UserReference {
  /**
   * The globally unique identifier for the object.
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface UserSettingsForChat {
  /**
   * Whether or not to enable notifications for mentions only
   */
  mentionsOnly?: boolean;
  /**
   * Settings for mobile devices
   */
  mobile: MobileSettings;
  /**
   * Whether or not to enable muting notifications
   */
  muted?: boolean;
  /**
   * Whether or not to enable notifications for reactions on a user's own messages
   */
  notifyOnReactions?: boolean;
}

/** Options for {@link deleteChatsRoomMessage}. */
export interface deleteChatsRoomMessageOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteChatsRoomMessage calls the DELETE /api/v2/chats/rooms/{roomJid}/messages/{messageId} endpoint. Delete a message in a room
 */
export declare function deleteChatsRoomMessage(
  client: GenesysPKCEClient,
  roomJid: string,
  messageId: string,
  options?: deleteChatsRoomMessageOptions
): Promise<void>;

/** Options for {@link deleteChatsRoomMessagesPin}. */
export interface deleteChatsRoomMessagesPinOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteChatsRoomMessagesPin calls the DELETE /api/v2/chats/rooms/{roomJid}/messages/pins/{pinnedMessageId} endpoint. Remove a pinned message from a room
 */
export declare function deleteChatsRoomMessagesPin(
  client: GenesysPKCEClient,
  roomJid: string,
  pinnedMessageId: string,
  options?: deleteChatsRoomMessagesPinOptions
): Promise<void>;

/** Options for {@link deleteChatsRoomParticipant}. */
export interface deleteChatsRoomParticipantOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteChatsRoomParticipant calls the DELETE /api/v2/chats/rooms/{roomJid}/participants/{userId} endpoint. Remove a user from a room.
 */
export declare function deleteChatsRoomParticipant(
  client: GenesysPKCEClient,
  roomJid: string,
  userId: string,
  options?: deleteChatsRoomParticipantOptions
): Promise<void>;

/** Options for {@link deleteChatsUserMessage}. */
export interface deleteChatsUserMessageOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteChatsUserMessage calls the DELETE /api/v2/chats/users/{userId}/messages/{messageId} endpoint. Delete a message to a user
 */
export declare function deleteChatsUserMessage(
  client: GenesysPKCEClient,
  userId: string,
  messageId: string,
  options?: deleteChatsUserMessageOptions
): Promise<void>;

/** Options for {@link deleteChatsUserMessagesPin}. */
export interface deleteChatsUserMessagesPinOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteChatsUserMessagesPin calls the DELETE /api/v2/chats/users/{userId}/messages/pins/{pinnedMessageId} endpoint. Remove a pinned message from a 1on1
 */
export declare function deleteChatsUserMessagesPin(
  client: GenesysPKCEClient,
  userId: string,
  pinnedMessageId: string,
  options?: deleteChatsUserMessagesPinOptions
): Promise<void>;

/** Options for {@link deleteChatsUsersMeSettings}. */
export interface deleteChatsUsersMeSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteChatsUsersMeSettings calls the DELETE /api/v2/chats/users/me/settings endpoint. Delete a user's chat settings
 */
export declare function deleteChatsUsersMeSettings(
  client: GenesysPKCEClient,
  options?: deleteChatsUsersMeSettingsOptions
): Promise<void>;

/** Options for {@link getChatsMessage}. */
export interface getChatsMessageOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getChatsMessage calls the GET /api/v2/chats/messages/{messageId} endpoint. Get a message
 */
export declare function getChatsMessage(
  client: GenesysPKCEClient,
  messageId: string,
  options?: getChatsMessageOptions
): Promise<ChatMessageResponse>;

/** Options for {@link getChatsRoom}. */
export interface getChatsRoomOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getChatsRoom calls the GET /api/v2/chats/rooms/{roomJid} endpoint. Get a room
 */
export declare function getChatsRoom(
  client: GenesysPKCEClient,
  roomJid: string,
  options?: getChatsRoomOptions
): Promise<Room>;

/** Options for {@link getChatsRoomMessage}. */
export interface getChatsRoomMessageOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getChatsRoomMessage calls the GET /api/v2/chats/rooms/{roomJid}/messages/{messageIds} endpoint. Get messages by id(s) from a room
 */
export declare function getChatsRoomMessage(
  client: GenesysPKCEClient,
  roomJid: string,
  messageIds: string,
  options?: getChatsRoomMessageOptions
): Promise<ChatMessageEntityListing>;

/** Options for {@link getChatsRoomMessages}. */
export interface getChatsRoomMessagesOptions {
  /**
   * The maximum number of messages to retrieve
   */
  limit?: string;
  /**
   * The cutoff date for messages to retrieve
   */
  before?: string;
  /**
   * The beginning date for messages to retrieve
   */
  after?: string;
  /**
   * Whether to exclude metadata for messages
   */
  excludeMetadata?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getChatsRoomMessages calls the GET /api/v2/chats/rooms/{roomJid}/messages endpoint. Get a room's message history
 */
export declare function getChatsRoomMessages(
  client: GenesysPKCEClient,
  roomJid: string,
  options?: getChatsRoomMessagesOptions
): Promise<ChatMessageEntityListing>;

/** Options for {@link getChatsRoomParticipant}. */
export interface getChatsRoomParticipantOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getChatsRoomParticipant calls the GET /api/v2/chats/rooms/{roomJid}/participants/{participantJid} endpoint. Get a room participant
 */
export declare function getChatsRoomParticipant(
  client: GenesysPKCEClient,
  roomJid: string,
  participantJid: string,
  options?: getChatsRoomParticipantOptions
): Promise<RoomParticipant>;

/** Options for {@link getChatsRoomParticipants}. */
export interface getChatsRoomParticipantsOptions {
  /**
   * Whether to get users to notify
   */
  notify?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getChatsRoomParticipants calls the GET /api/v2/chats/rooms/{roomJid}/participants endpoint. Get room participants in a room
 */
export declare function getChatsRoomParticipants(
  client: GenesysPKCEClient,
  roomJid: string,
  options?: getChatsRoomParticipantsOptions
): Promise<RoomParticipantsResponse>;

/** Options for {@link getChatsSettings}. */
export interface getChatsSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getChatsSettings calls the GET /api/v2/chats/settings endpoint. Get Chat Settings.
 */
export declare function getChatsSettings(
  client: GenesysPKCEClient,
  options?: getChatsSettingsOptions
): Promise<ChatSettings>;

/** Options for {@link getChatsThreadMessages}. */
export interface getChatsThreadMessagesOptions {
  /**
   * The maximum number of messages to retrieve
   */
  limit?: string;
  /**
   * The cutoff date for messages to retrieve
   */
  before?: string;
  /**
   * The beginning date for messages to retrieve
   */
  after?: string;
  /**
   * Whether to exclude metadata for messages
   */
  excludeMetadata?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getChatsThreadMessages calls the GET /api/v2/chats/threads/{threadId}/messages endpoint. Get history by thread
 */
export declare function getChatsThreadMessages(
  client: GenesysPKCEClient,
  threadId: string,
  options?: getChatsThreadMessagesOptions
): Promise<ChatMessageEntityListing>;

/** Options for {@link getChatsUser}. */
export interface getChatsUserOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getChatsUser calls the GET /api/v2/chats/users/{userId} endpoint. Get information for a 1on1
 */
export declare function getChatsUser(
  client: GenesysPKCEClient,
  userId: string,
  options?: getChatsUserOptions
): Promise<OneOnOne>;

/** Options for {@link getChatsUserMessage}. */
export interface getChatsUserMessageOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getChatsUserMessage calls the GET /api/v2/chats/users/{userId}/messages/{messageIds} endpoint. Get messages by id(s) from a 1on1
 */
export declare function getChatsUserMessage(
  client: GenesysPKCEClient,
  userId: string,
  messageIds: string,
  options?: getChatsUserMessageOptions
): Promise<ChatMessageEntityListing>;

/** Options for {@link getChatsUserMessages}. */
export interface getChatsUserMessagesOptions {
  /**
   * The maximum number of messages to retrieve
   */
  limit?: string;
  /**
   * The cutoff date for messages to retrieve
   */
  before?: string;
  /**
   * The beginning date for messages to retrieve
   */
  after?: string;
  /**
   * Whether to exclude metadata for messages
   */
  excludeMetadata?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getChatsUserMessages calls the GET /api/v2/chats/users/{userId}/messages endpoint. Get 1on1 History between a user
 */
export declare function getChatsUserMessages(
  client: GenesysPKCEClient,
  userId: string,
  options?: getChatsUserMessagesOptions
): Promise<ChatMessageResponse>;

/** Options for {@link getChatsUserSettings}. */
export interface getChatsUserSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getChatsUserSettings calls the GET /api/v2/chats/users/{userId}/settings endpoint. Get a user's chat settings
 */
export declare function getChatsUserSettings(
  client: GenesysPKCEClient,
  userId: string,
  options?: getChatsUserSettingsOptions
): Promise<ChatUserSettings>;

/** Options for {@link getChatsUsersMeSettings}. */
export interface getChatsUsersMeSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getChatsUsersMeSettings calls the GET /api/v2/chats/users/me/settings endpoint. Get a user's chat settings
 */
export declare function getChatsUsersMeSettings(
  client: GenesysPKCEClient,
  options?: getChatsUsersMeSettingsOptions
): Promise<UserSettingsForChat>;

/** Options for {@link patchChatsRoom}. */
export interface patchChatsRoomOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchChatsRoom calls the PATCH /api/v2/chats/rooms/{roomJid} endpoint. Set properties for a room
 */
export declare function patchChatsRoom(
  client: GenesysPKCEClient,
  roomJid: string,
  body: RoomUpdateRequest,
  options?: patchChatsRoomOptions
): Promise<void>;

/** Options for {@link patchChatsRoomMessage}. */
export interface patchChatsRoomMessageOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchChatsRoomMessage calls the PATCH /api/v2/chats/rooms/{roomJid}/messages/{messageId} endpoint. Edit a message in a room
 */
export declare function patchChatsRoomMessage(
  client: GenesysPKCEClient,
  roomJid: string,
  messageId: string,
  body: SendMessageBody,
  options?: patchChatsRoomMessageOptions
): Promise<ChatSendMessageResponse>;

/** Options for {@link patchChatsSettings}. */
export interface patchChatsSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchChatsSettings calls the PATCH /api/v2/chats/settings endpoint. Patch Chat Settings.
 */
export declare function patchChatsSettings(
  client: GenesysPKCEClient,
  body: ChatSettings,
  options?: patchChatsSettingsOptions
): Promise<ChatSettings>;

/** Options for {@link patchChatsUserMessage}. */
export interface patchChatsUserMessageOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchChatsUserMessage calls the PATCH /api/v2/chats/users/{userId}/messages/{messageId} endpoint. Edit a message to a user
 */
export declare function patchChatsUserMessage(
  client: GenesysPKCEClient,
  userId: string,
  messageId: string,
  body: SendMessageBody,
  options?: patchChatsUserMessageOptions
): Promise<ChatSendMessageResponse>;

/** Options for {@link patchChatsUserSettings}. */
export interface patchChatsUserSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchChatsUserSettings calls the PATCH /api/v2/chats/users/{userId}/settings endpoint. Update a user's chat settings
 */
export declare function patchChatsUserSettings(
  client: GenesysPKCEClient,
  userId: string,
  body: ChatUserSettings,
  options?: patchChatsUserSettingsOptions
): Promise<ChatUserSettings>;

/** Options for {@link patchChatsUsersMeSettings}. */
export interface patchChatsUsersMeSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchChatsUsersMeSettings calls the PATCH /api/v2/chats/users/me/settings endpoint. Update a user's chat settings
 */
export declare function patchChatsUsersMeSettings(
  client: GenesysPKCEClient,
  body: UserSettingsForChat,
  options?: patchChatsUsersMeSettingsOptions
): Promise<UserSettingsForChat>;

/** Options for {@link postChatsRoomMessages}. */
export interface postChatsRoomMessagesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postChatsRoomMessages calls the POST /api/v2/chats/rooms/{roomJid}/messages endpoint. Send a message to a room
 */
export declare function postChatsRoomMessages(
  client: GenesysPKCEClient,
  roomJid: string,
  body: SendMessageBody,
  options?: postChatsRoomMessagesOptions
): Promise<ChatSendMessageResponse>;

/** Options for {@link postChatsRoomMessagesPins}. */
export interface postChatsRoomMessagesPinsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postChatsRoomMessagesPins calls the POST /api/v2/chats/rooms/{roomJid}/messages/pins endpoint. Add pinned messages for a room, up to a maximum of 5 pinned messages
 */
export declare function postChatsRoomMessagesPins(
  client: GenesysPKCEClient,
  roomJid: string,
  body: PinnedMessageRequest,
  options?: postChatsRoomMessagesPinsOptions
): Promise<void>;

/** Options for {@link postChatsRoomParticipant}. */
export interface postChatsRoomParticipantOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postChatsRoomParticipant calls the POST /api/v2/chats/rooms/{roomJid}/participants/{userId} endpoint. Join a room
 */
export declare function postChatsRoomParticipant(
  client: GenesysPKCEClient,
  roomJid: string,
  userId: string,
  options?: postChatsRoomParticipantOptions
): Promise<void>;

/** Options for {@link postChatsRooms}. */
export interface postChatsRoomsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postChatsRooms calls the POST /api/v2/chats/rooms endpoint. Create an adhoc room
 */
export declare function postChatsRooms(
  client: GenesysPKCEClient,
  body: CreateRoomRequest,
  options?: postChatsRoomsOptions
): Promise<CreateRoomResponse>;

/** Options for {@link postChatsUserMessages}. */
export interface postChatsUserMessagesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postChatsUserMessages calls the POST /api/v2/chats/users/{userId}/messages endpoint. Send a message to a user
 */
export declare function postChatsUserMessages(
  client: GenesysPKCEClient,
  userId: string,
  body: SendMessageBody,
  options?: postChatsUserMessagesOptions
): Promise<ChatSendMessageResponse>;

/** Options for {@link postChatsUserMessagesPins}. */
export interface postChatsUserMessagesPinsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postChatsUserMessagesPins calls the POST /api/v2/chats/users/{userId}/messages/pins endpoint. Add pinned messages for a 1on1, up to a maximum of 5 pinned messages
 */
export declare function postChatsUserMessagesPins(
  client: GenesysPKCEClient,
  userId: string,
  body: PinnedMessageRequest,
  options?: postChatsUserMessagesPinsOptions
): Promise<void>;

/** Options for {@link postChatsUsersMeSettings}. */
export interface postChatsUsersMeSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postChatsUsersMeSettings calls the POST /api/v2/chats/users/me/settings endpoint. Create a user's chat settings
 */
export declare function postChatsUsersMeSettings(
  client: GenesysPKCEClient,
  body: UserChatSettingsPost,
  options?: postChatsUsersMeSettingsOptions
): Promise<void>;

/** Options for {@link putChatsMessageReactions}. */
export interface putChatsMessageReactionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putChatsMessageReactions calls the PUT /api/v2/chats/messages/{messageId}/reactions endpoint. Update reactions to a message
 */
export declare function putChatsMessageReactions(
  client: GenesysPKCEClient,
  messageId: string,
  body: ChatReactionUpdate,
  options?: putChatsMessageReactionsOptions
): Promise<void>;

/** Options for {@link putChatsSettings}. */
export interface putChatsSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putChatsSettings calls the PUT /api/v2/chats/settings endpoint. Update Chat Settings.
 */
export declare function putChatsSettings(
  client: GenesysPKCEClient,
  body: ChatSettings,
  options?: putChatsSettingsOptions
): Promise<ChatSettings>;

