import { GenesysPKCEClient } from './client.js';

/**
 * Delete a message in a room
 * @param {GenesysPKCEClient} client
 * @param {*} roomJid
 * @param {*} messageId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteChatsRoomMessage(client, roomJid, messageId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/chats/rooms/{roomJid}/messages/{messageId}';
  path = path.replace('{' + 'roomJid' + '}', encodeURIComponent(String(roomJid)));
  path = path.replace('{' + 'messageId' + '}', encodeURIComponent(String(messageId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Remove a pinned message from a room
 * @param {GenesysPKCEClient} client
 * @param {*} roomJid
 * @param {*} pinnedMessageId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteChatsRoomMessagesPin(client, roomJid, pinnedMessageId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/chats/rooms/{roomJid}/messages/pins/{pinnedMessageId}';
  path = path.replace('{' + 'roomJid' + '}', encodeURIComponent(String(roomJid)));
  path = path.replace('{' + 'pinnedMessageId' + '}', encodeURIComponent(String(pinnedMessageId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Remove a user from a room.
 * @param {GenesysPKCEClient} client
 * @param {*} roomJid
 * @param {*} userId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteChatsRoomParticipant(client, roomJid, userId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/chats/rooms/{roomJid}/participants/{userId}';
  path = path.replace('{' + 'roomJid' + '}', encodeURIComponent(String(roomJid)));
  path = path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete a message to a user
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param {*} messageId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteChatsUserMessage(client, userId, messageId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/chats/users/{userId}/messages/{messageId}';
  path = path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));
  path = path.replace('{' + 'messageId' + '}', encodeURIComponent(String(messageId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Remove a pinned message from a 1on1
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param {*} pinnedMessageId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteChatsUserMessagesPin(client, userId, pinnedMessageId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/chats/users/{userId}/messages/pins/{pinnedMessageId}';
  path = path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));
  path = path.replace('{' + 'pinnedMessageId' + '}', encodeURIComponent(String(pinnedMessageId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete a user's chat settings
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteChatsUsersMeSettings(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/chats/users/me/settings';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get a message
 * @param {GenesysPKCEClient} client
 * @param {*} messageId
 * @param { signal?: AbortSignal } [options]
 */
export async function getChatsMessage(client, messageId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/chats/messages/{messageId}';
  path = path.replace('{' + 'messageId' + '}', encodeURIComponent(String(messageId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get a room
 * @param {GenesysPKCEClient} client
 * @param {*} roomJid
 * @param { signal?: AbortSignal } [options]
 */
export async function getChatsRoom(client, roomJid, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/chats/rooms/{roomJid}';
  path = path.replace('{' + 'roomJid' + '}', encodeURIComponent(String(roomJid)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get messages by id(s) from a room
 * @param {GenesysPKCEClient} client
 * @param {*} roomJid
 * @param {*} messageIds
 * @param { signal?: AbortSignal } [options]
 */
export async function getChatsRoomMessage(client, roomJid, messageIds, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/chats/rooms/{roomJid}/messages/{messageIds}';
  path = path.replace('{' + 'roomJid' + '}', encodeURIComponent(String(roomJid)));
  path = path.replace('{' + 'messageIds' + '}', encodeURIComponent(String(messageIds)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get a room's message history
 * @param {GenesysPKCEClient} client
 * @param {*} roomJid
 * @param { limit?: *, before?: *, after?: *, excludeMetadata?: *, signal?: AbortSignal } [options]
 */
export async function getChatsRoomMessages(client, roomJid, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { limit, before, after, excludeMetadata, signal } = options || {};
  let path = '/api/v2/chats/rooms/{roomJid}/messages';
  path = path.replace('{' + 'roomJid' + '}', encodeURIComponent(String(roomJid)));

  const query = new URLSearchParams();
  if (limit !== undefined && limit !== null) {
    query.set('limit', String(limit));
  }
  if (before !== undefined && before !== null) {
    query.set('before', String(before));
  }
  if (after !== undefined && after !== null) {
    query.set('after', String(after));
  }
  if (excludeMetadata !== undefined && excludeMetadata !== null) {
    query.set('excludeMetadata', String(excludeMetadata));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get a room participant
 * @param {GenesysPKCEClient} client
 * @param {*} roomJid
 * @param {*} participantJid
 * @param { signal?: AbortSignal } [options]
 */
export async function getChatsRoomParticipant(client, roomJid, participantJid, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/chats/rooms/{roomJid}/participants/{participantJid}';
  path = path.replace('{' + 'roomJid' + '}', encodeURIComponent(String(roomJid)));
  path = path.replace('{' + 'participantJid' + '}', encodeURIComponent(String(participantJid)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get room participants in a room
 * @param {GenesysPKCEClient} client
 * @param {*} roomJid
 * @param { notify?: *, signal?: AbortSignal } [options]
 */
export async function getChatsRoomParticipants(client, roomJid, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { notify, signal } = options || {};
  let path = '/api/v2/chats/rooms/{roomJid}/participants';
  path = path.replace('{' + 'roomJid' + '}', encodeURIComponent(String(roomJid)));

  const query = new URLSearchParams();
  if (notify !== undefined && notify !== null) {
    query.set('notify', String(notify));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get Chat Settings.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getChatsSettings(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/chats/settings';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get history by thread
 * @param {GenesysPKCEClient} client
 * @param {*} threadId
 * @param { limit?: *, before?: *, after?: *, excludeMetadata?: *, signal?: AbortSignal } [options]
 */
export async function getChatsThreadMessages(client, threadId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { limit, before, after, excludeMetadata, signal } = options || {};
  let path = '/api/v2/chats/threads/{threadId}/messages';
  path = path.replace('{' + 'threadId' + '}', encodeURIComponent(String(threadId)));

  const query = new URLSearchParams();
  if (limit !== undefined && limit !== null) {
    query.set('limit', String(limit));
  }
  if (before !== undefined && before !== null) {
    query.set('before', String(before));
  }
  if (after !== undefined && after !== null) {
    query.set('after', String(after));
  }
  if (excludeMetadata !== undefined && excludeMetadata !== null) {
    query.set('excludeMetadata', String(excludeMetadata));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get information for a 1on1
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param { signal?: AbortSignal } [options]
 */
export async function getChatsUser(client, userId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/chats/users/{userId}';
  path = path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get messages by id(s) from a 1on1
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param {*} messageIds
 * @param { signal?: AbortSignal } [options]
 */
export async function getChatsUserMessage(client, userId, messageIds, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/chats/users/{userId}/messages/{messageIds}';
  path = path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));
  path = path.replace('{' + 'messageIds' + '}', encodeURIComponent(String(messageIds)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get 1on1 History between a user
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param { limit?: *, before?: *, after?: *, excludeMetadata?: *, signal?: AbortSignal } [options]
 */
export async function getChatsUserMessages(client, userId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { limit, before, after, excludeMetadata, signal } = options || {};
  let path = '/api/v2/chats/users/{userId}/messages';
  path = path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const query = new URLSearchParams();
  if (limit !== undefined && limit !== null) {
    query.set('limit', String(limit));
  }
  if (before !== undefined && before !== null) {
    query.set('before', String(before));
  }
  if (after !== undefined && after !== null) {
    query.set('after', String(after));
  }
  if (excludeMetadata !== undefined && excludeMetadata !== null) {
    query.set('excludeMetadata', String(excludeMetadata));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get a user's chat settings
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param { signal?: AbortSignal } [options]
 */
export async function getChatsUserSettings(client, userId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/chats/users/{userId}/settings';
  path = path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get a user's chat settings
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getChatsUsersMeSettings(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/chats/users/me/settings';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Set properties for a room
 * @param {GenesysPKCEClient} client
 * @param {*} roomJid
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchChatsRoom(client, roomJid, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/chats/rooms/{roomJid}';
  path = path.replace('{' + 'roomJid' + '}', encodeURIComponent(String(roomJid)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('PATCH', path, {
    query,
    headers,
    body,
    signal,
  });
}

/**
 * Edit a message in a room
 * @param {GenesysPKCEClient} client
 * @param {*} roomJid
 * @param {*} messageId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchChatsRoomMessage(client, roomJid, messageId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/chats/rooms/{roomJid}/messages/{messageId}';
  path = path.replace('{' + 'roomJid' + '}', encodeURIComponent(String(roomJid)));
  path = path.replace('{' + 'messageId' + '}', encodeURIComponent(String(messageId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('PATCH', path, {
    query,
    headers,
    body,
    signal,
  });
}

/**
 * Patch Chat Settings.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchChatsSettings(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/chats/settings';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('PATCH', path, {
    query,
    headers,
    body,
    signal,
  });
}

/**
 * Edit a message to a user
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param {*} messageId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchChatsUserMessage(client, userId, messageId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/chats/users/{userId}/messages/{messageId}';
  path = path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));
  path = path.replace('{' + 'messageId' + '}', encodeURIComponent(String(messageId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('PATCH', path, {
    query,
    headers,
    body,
    signal,
  });
}

/**
 * Update a user's chat settings
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchChatsUserSettings(client, userId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/chats/users/{userId}/settings';
  path = path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('PATCH', path, {
    query,
    headers,
    body,
    signal,
  });
}

/**
 * Update a user's chat settings
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchChatsUsersMeSettings(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/chats/users/me/settings';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('PATCH', path, {
    query,
    headers,
    body,
    signal,
  });
}

/**
 * Send a message to a room
 * @param {GenesysPKCEClient} client
 * @param {*} roomJid
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postChatsRoomMessages(client, roomJid, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/chats/rooms/{roomJid}/messages';
  path = path.replace('{' + 'roomJid' + '}', encodeURIComponent(String(roomJid)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('POST', path, {
    query,
    headers,
    body,
    signal,
  });
}

/**
 * Add pinned messages for a room, up to a maximum of 5 pinned messages
 * @param {GenesysPKCEClient} client
 * @param {*} roomJid
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postChatsRoomMessagesPins(client, roomJid, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/chats/rooms/{roomJid}/messages/pins';
  path = path.replace('{' + 'roomJid' + '}', encodeURIComponent(String(roomJid)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('POST', path, {
    query,
    headers,
    body,
    signal,
  });
}

/**
 * Join a room
 * @param {GenesysPKCEClient} client
 * @param {*} roomJid
 * @param {*} userId
 * @param { signal?: AbortSignal } [options]
 */
export async function postChatsRoomParticipant(client, roomJid, userId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/chats/rooms/{roomJid}/participants/{userId}';
  path = path.replace('{' + 'roomJid' + '}', encodeURIComponent(String(roomJid)));
  path = path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('POST', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Create an adhoc room
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postChatsRooms(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/chats/rooms';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('POST', path, {
    query,
    headers,
    body,
    signal,
  });
}

/**
 * Send a message to a user
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postChatsUserMessages(client, userId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/chats/users/{userId}/messages';
  path = path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('POST', path, {
    query,
    headers,
    body,
    signal,
  });
}

/**
 * Add pinned messages for a 1on1, up to a maximum of 5 pinned messages
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postChatsUserMessagesPins(client, userId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/chats/users/{userId}/messages/pins';
  path = path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('POST', path, {
    query,
    headers,
    body,
    signal,
  });
}

/**
 * Create a user's chat settings
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postChatsUsersMeSettings(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/chats/users/me/settings';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('POST', path, {
    query,
    headers,
    body,
    signal,
  });
}

/**
 * Update reactions to a message
 * @param {GenesysPKCEClient} client
 * @param {*} messageId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putChatsMessageReactions(client, messageId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/chats/messages/{messageId}/reactions';
  path = path.replace('{' + 'messageId' + '}', encodeURIComponent(String(messageId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('PUT', path, {
    query,
    headers,
    body,
    signal,
  });
}

/**
 * Update Chat Settings.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putChatsSettings(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/chats/settings';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('PUT', path, {
    query,
    headers,
    body,
    signal,
  });
}

