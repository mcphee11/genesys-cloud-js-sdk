import type { GenesysPKCEClient } from './client.min.js';

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface ChatMessageEntityListing {
  entities?: ChatMessageResponse[];
}

export interface ChatMessageResponse {
  attachmentDeleted?: boolean;
  body: string;
  dateCreated: string;
  dateModified?: string;
  edited?: boolean;
  fileUri?: string;
  id: string;
  jid: string;
  mentions?: Record<string, string>;
  parentThread?: Entity;
  reactions?: ChatReaction[];
  thread: Entity;
  toJid: string;
  toUser?: AddressableEntityRef;
  user?: AddressableEntityRef;
}

export interface ChatReaction {
  emoji: string;
  users: AddressableEntityRef[];
}

export interface ChatReactionUpdate {
  reactions: string[];
}

export interface ChatSendMessageResponse {
  id: string;
}

export interface ChatSettings {
  messageRetentionPeriodDays?: number;
  reactionsEnabled?: boolean;
}

export interface ChatUserSettings {
  mobile: MobileSettings;
}

export interface CreateRoomRequest {
  description?: string;
  subject: string;
  userIds?: string[];
}

export interface CreateRoomResponse {
  jid: string;
}

export interface Entity {
  id?: string;
}

export interface MobileNotificationSettings {
  when: "Always" | "OnlyWhenInactive";
}

export interface MobileSettings {
  notifications: MobileNotificationSettings;
}

export interface OneOnOne {
  pinnedMessages?: AddressableEntityRef[];
}

export interface PinnedMessageRequest {
  pinnedMessageIds: string[];
}

export interface Room {
  dateCreated?: string;
  description?: string;
  id?: string;
  jid?: string;
  name?: string;
  owners?: UserReference[];
  participantLimit?: number;
  pinnedMessages?: AddressableEntityRef[];
  roomType?: "adhoc" | "acd" | "group" | "oneOnOne" | "supervisorAssistance";
  selfUri?: string;
  subject?: string;
}

export interface RoomParticipant {
  participantJid: string;
}

export interface RoomParticipantResponse {
  jid?: string;
  user?: AddressableEntityRef;
}

export interface RoomParticipantsResponse {
  participants?: RoomParticipantResponse[];
}

export interface RoomUpdateRequest {
  description?: string;
  ownerIds?: string[];
  pinnedMessageIds?: string[];
  subject?: string;
}

export interface SendMessageBody {
  mentions?: string[];
  message: string;
  threadId?: string;
}

export interface UserChatSettingsPost {
  mentionsOnly?: boolean;
  muted: boolean;
  notifyOnReactions?: boolean;
}

export interface UserReference {
  id?: string;
  selfUri?: string;
}

export interface UserSettingsForChat {
  mentionsOnly?: boolean;
  mobile: MobileSettings;
  muted?: boolean;
  notifyOnReactions?: boolean;
}

export interface deleteChatsRoomMessageOptions {
  signal?: AbortSignal;
}
export declare function deleteChatsRoomMessage(
  client: GenesysPKCEClient,
  roomJid: string,
  messageId: string,
  options?: deleteChatsRoomMessageOptions
): Promise<void>;

export interface deleteChatsRoomMessagesPinOptions {
  signal?: AbortSignal;
}
export declare function deleteChatsRoomMessagesPin(
  client: GenesysPKCEClient,
  roomJid: string,
  pinnedMessageId: string,
  options?: deleteChatsRoomMessagesPinOptions
): Promise<void>;

export interface deleteChatsRoomParticipantOptions {
  signal?: AbortSignal;
}
export declare function deleteChatsRoomParticipant(
  client: GenesysPKCEClient,
  roomJid: string,
  userId: string,
  options?: deleteChatsRoomParticipantOptions
): Promise<void>;

export interface deleteChatsUserMessageOptions {
  signal?: AbortSignal;
}
export declare function deleteChatsUserMessage(
  client: GenesysPKCEClient,
  userId: string,
  messageId: string,
  options?: deleteChatsUserMessageOptions
): Promise<void>;

export interface deleteChatsUserMessagesPinOptions {
  signal?: AbortSignal;
}
export declare function deleteChatsUserMessagesPin(
  client: GenesysPKCEClient,
  userId: string,
  pinnedMessageId: string,
  options?: deleteChatsUserMessagesPinOptions
): Promise<void>;

export interface deleteChatsUsersMeSettingsOptions {
  signal?: AbortSignal;
}
export declare function deleteChatsUsersMeSettings(
  client: GenesysPKCEClient,
  options?: deleteChatsUsersMeSettingsOptions
): Promise<void>;

export interface getChatsMessageOptions {
  signal?: AbortSignal;
}
export declare function getChatsMessage(
  client: GenesysPKCEClient,
  messageId: string,
  options?: getChatsMessageOptions
): Promise<ChatMessageResponse>;

export interface getChatsRoomOptions {
  signal?: AbortSignal;
}
export declare function getChatsRoom(
  client: GenesysPKCEClient,
  roomJid: string,
  options?: getChatsRoomOptions
): Promise<Room>;

export interface getChatsRoomMessageOptions {
  signal?: AbortSignal;
}
export declare function getChatsRoomMessage(
  client: GenesysPKCEClient,
  roomJid: string,
  messageIds: string,
  options?: getChatsRoomMessageOptions
): Promise<ChatMessageEntityListing>;

export interface getChatsRoomMessagesOptions {
  limit?: string;
  before?: string;
  after?: string;
  excludeMetadata?: boolean;
  signal?: AbortSignal;
}
export declare function getChatsRoomMessages(
  client: GenesysPKCEClient,
  roomJid: string,
  options?: getChatsRoomMessagesOptions
): Promise<ChatMessageEntityListing>;

export interface getChatsRoomParticipantOptions {
  signal?: AbortSignal;
}
export declare function getChatsRoomParticipant(
  client: GenesysPKCEClient,
  roomJid: string,
  participantJid: string,
  options?: getChatsRoomParticipantOptions
): Promise<RoomParticipant>;

export interface getChatsRoomParticipantsOptions {
  notify?: boolean;
  signal?: AbortSignal;
}
export declare function getChatsRoomParticipants(
  client: GenesysPKCEClient,
  roomJid: string,
  options?: getChatsRoomParticipantsOptions
): Promise<RoomParticipantsResponse>;

export interface getChatsSettingsOptions {
  signal?: AbortSignal;
}
export declare function getChatsSettings(
  client: GenesysPKCEClient,
  options?: getChatsSettingsOptions
): Promise<ChatSettings>;

export interface getChatsThreadMessagesOptions {
  limit?: string;
  before?: string;
  after?: string;
  excludeMetadata?: boolean;
  signal?: AbortSignal;
}
export declare function getChatsThreadMessages(
  client: GenesysPKCEClient,
  threadId: string,
  options?: getChatsThreadMessagesOptions
): Promise<ChatMessageEntityListing>;

export interface getChatsUserOptions {
  signal?: AbortSignal;
}
export declare function getChatsUser(
  client: GenesysPKCEClient,
  userId: string,
  options?: getChatsUserOptions
): Promise<OneOnOne>;

export interface getChatsUserMessageOptions {
  signal?: AbortSignal;
}
export declare function getChatsUserMessage(
  client: GenesysPKCEClient,
  userId: string,
  messageIds: string,
  options?: getChatsUserMessageOptions
): Promise<ChatMessageEntityListing>;

export interface getChatsUserMessagesOptions {
  limit?: string;
  before?: string;
  after?: string;
  excludeMetadata?: boolean;
  signal?: AbortSignal;
}
export declare function getChatsUserMessages(
  client: GenesysPKCEClient,
  userId: string,
  options?: getChatsUserMessagesOptions
): Promise<ChatMessageResponse>;

export interface getChatsUserSettingsOptions {
  signal?: AbortSignal;
}
export declare function getChatsUserSettings(
  client: GenesysPKCEClient,
  userId: string,
  options?: getChatsUserSettingsOptions
): Promise<ChatUserSettings>;

export interface getChatsUsersMeSettingsOptions {
  signal?: AbortSignal;
}
export declare function getChatsUsersMeSettings(
  client: GenesysPKCEClient,
  options?: getChatsUsersMeSettingsOptions
): Promise<UserSettingsForChat>;

export interface patchChatsRoomOptions {
  signal?: AbortSignal;
}
export declare function patchChatsRoom(
  client: GenesysPKCEClient,
  roomJid: string,
  body: RoomUpdateRequest,
  options?: patchChatsRoomOptions
): Promise<void>;

export interface patchChatsRoomMessageOptions {
  signal?: AbortSignal;
}
export declare function patchChatsRoomMessage(
  client: GenesysPKCEClient,
  roomJid: string,
  messageId: string,
  body: SendMessageBody,
  options?: patchChatsRoomMessageOptions
): Promise<ChatSendMessageResponse>;

export interface patchChatsSettingsOptions {
  signal?: AbortSignal;
}
export declare function patchChatsSettings(
  client: GenesysPKCEClient,
  body: ChatSettings,
  options?: patchChatsSettingsOptions
): Promise<ChatSettings>;

export interface patchChatsUserMessageOptions {
  signal?: AbortSignal;
}
export declare function patchChatsUserMessage(
  client: GenesysPKCEClient,
  userId: string,
  messageId: string,
  body: SendMessageBody,
  options?: patchChatsUserMessageOptions
): Promise<ChatSendMessageResponse>;

export interface patchChatsUserSettingsOptions {
  signal?: AbortSignal;
}
export declare function patchChatsUserSettings(
  client: GenesysPKCEClient,
  userId: string,
  body: ChatUserSettings,
  options?: patchChatsUserSettingsOptions
): Promise<ChatUserSettings>;

export interface patchChatsUsersMeSettingsOptions {
  signal?: AbortSignal;
}
export declare function patchChatsUsersMeSettings(
  client: GenesysPKCEClient,
  body: UserSettingsForChat,
  options?: patchChatsUsersMeSettingsOptions
): Promise<UserSettingsForChat>;

export interface postChatsRoomMessagesOptions {
  signal?: AbortSignal;
}
export declare function postChatsRoomMessages(
  client: GenesysPKCEClient,
  roomJid: string,
  body: SendMessageBody,
  options?: postChatsRoomMessagesOptions
): Promise<ChatSendMessageResponse>;

export interface postChatsRoomMessagesPinsOptions {
  signal?: AbortSignal;
}
export declare function postChatsRoomMessagesPins(
  client: GenesysPKCEClient,
  roomJid: string,
  body: PinnedMessageRequest,
  options?: postChatsRoomMessagesPinsOptions
): Promise<void>;

export interface postChatsRoomParticipantOptions {
  signal?: AbortSignal;
}
export declare function postChatsRoomParticipant(
  client: GenesysPKCEClient,
  roomJid: string,
  userId: string,
  options?: postChatsRoomParticipantOptions
): Promise<void>;

export interface postChatsRoomsOptions {
  signal?: AbortSignal;
}
export declare function postChatsRooms(
  client: GenesysPKCEClient,
  body: CreateRoomRequest,
  options?: postChatsRoomsOptions
): Promise<CreateRoomResponse>;

export interface postChatsUserMessagesOptions {
  signal?: AbortSignal;
}
export declare function postChatsUserMessages(
  client: GenesysPKCEClient,
  userId: string,
  body: SendMessageBody,
  options?: postChatsUserMessagesOptions
): Promise<ChatSendMessageResponse>;

export interface postChatsUserMessagesPinsOptions {
  signal?: AbortSignal;
}
export declare function postChatsUserMessagesPins(
  client: GenesysPKCEClient,
  userId: string,
  body: PinnedMessageRequest,
  options?: postChatsUserMessagesPinsOptions
): Promise<void>;

export interface postChatsUsersMeSettingsOptions {
  signal?: AbortSignal;
}
export declare function postChatsUsersMeSettings(
  client: GenesysPKCEClient,
  body: UserChatSettingsPost,
  options?: postChatsUsersMeSettingsOptions
): Promise<void>;

export interface putChatsMessageReactionsOptions {
  signal?: AbortSignal;
}
export declare function putChatsMessageReactions(
  client: GenesysPKCEClient,
  messageId: string,
  body: ChatReactionUpdate,
  options?: putChatsMessageReactionsOptions
): Promise<void>;

export interface putChatsSettingsOptions {
  signal?: AbortSignal;
}
export declare function putChatsSettings(
  client: GenesysPKCEClient,
  body: ChatSettings,
  options?: putChatsSettingsOptions
): Promise<ChatSettings>;

