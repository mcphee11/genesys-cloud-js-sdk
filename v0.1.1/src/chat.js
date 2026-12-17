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
  let _path = '/api/v2/chats/rooms/{roomJid}/messages/{messageId}';
  _path = _path.replace('{' + 'roomJid' + '}', encodeURIComponent(String(roomJid)));
  _path = _path.replace('{' + 'messageId' + '}', encodeURIComponent(String(messageId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/chats/rooms/{roomJid}/messages/pins/{pinnedMessageId}';
  _path = _path.replace('{' + 'roomJid' + '}', encodeURIComponent(String(roomJid)));
  _path = _path.replace('{' + 'pinnedMessageId' + '}', encodeURIComponent(String(pinnedMessageId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/chats/rooms/{roomJid}/participants/{userId}';
  _path = _path.replace('{' + 'roomJid' + '}', encodeURIComponent(String(roomJid)));
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/chats/users/{userId}/messages/{messageId}';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));
  _path = _path.replace('{' + 'messageId' + '}', encodeURIComponent(String(messageId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/chats/users/{userId}/messages/pins/{pinnedMessageId}';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));
  _path = _path.replace('{' + 'pinnedMessageId' + '}', encodeURIComponent(String(pinnedMessageId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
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
  const _path = '/api/v2/chats/users/me/settings';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/chats/messages/{messageId}';
  _path = _path.replace('{' + 'messageId' + '}', encodeURIComponent(String(messageId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/chats/rooms/{roomJid}';
  _path = _path.replace('{' + 'roomJid' + '}', encodeURIComponent(String(roomJid)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/chats/rooms/{roomJid}/messages/{messageIds}';
  _path = _path.replace('{' + 'roomJid' + '}', encodeURIComponent(String(roomJid)));
  _path = _path.replace('{' + 'messageIds' + '}', encodeURIComponent(String(messageIds)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/chats/rooms/{roomJid}/messages';
  _path = _path.replace('{' + 'roomJid' + '}', encodeURIComponent(String(roomJid)));

  const _query = new URLSearchParams();
  if (limit !== undefined && limit !== null) {
    _query.set('limit', String(limit));
  }
  if (before !== undefined && before !== null) {
    _query.set('before', String(before));
  }
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }
  if (excludeMetadata !== undefined && excludeMetadata !== null) {
    _query.set('excludeMetadata', String(excludeMetadata));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/chats/rooms/{roomJid}/participants/{participantJid}';
  _path = _path.replace('{' + 'roomJid' + '}', encodeURIComponent(String(roomJid)));
  _path = _path.replace('{' + 'participantJid' + '}', encodeURIComponent(String(participantJid)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/chats/rooms/{roomJid}/participants';
  _path = _path.replace('{' + 'roomJid' + '}', encodeURIComponent(String(roomJid)));

  const _query = new URLSearchParams();
  if (notify !== undefined && notify !== null) {
    _query.set('notify', String(notify));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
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
  const _path = '/api/v2/chats/settings';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/chats/threads/{threadId}/messages';
  _path = _path.replace('{' + 'threadId' + '}', encodeURIComponent(String(threadId)));

  const _query = new URLSearchParams();
  if (limit !== undefined && limit !== null) {
    _query.set('limit', String(limit));
  }
  if (before !== undefined && before !== null) {
    _query.set('before', String(before));
  }
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }
  if (excludeMetadata !== undefined && excludeMetadata !== null) {
    _query.set('excludeMetadata', String(excludeMetadata));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/chats/users/{userId}';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/chats/users/{userId}/messages/{messageIds}';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));
  _path = _path.replace('{' + 'messageIds' + '}', encodeURIComponent(String(messageIds)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/chats/users/{userId}/messages';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const _query = new URLSearchParams();
  if (limit !== undefined && limit !== null) {
    _query.set('limit', String(limit));
  }
  if (before !== undefined && before !== null) {
    _query.set('before', String(before));
  }
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }
  if (excludeMetadata !== undefined && excludeMetadata !== null) {
    _query.set('excludeMetadata', String(excludeMetadata));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/chats/users/{userId}/settings';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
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
  const _path = '/api/v2/chats/users/me/settings';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/chats/rooms/{roomJid}';
  _path = _path.replace('{' + 'roomJid' + '}', encodeURIComponent(String(roomJid)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/chats/rooms/{roomJid}/messages/{messageId}';
  _path = _path.replace('{' + 'roomJid' + '}', encodeURIComponent(String(roomJid)));
  _path = _path.replace('{' + 'messageId' + '}', encodeURIComponent(String(messageId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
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
  const _path = '/api/v2/chats/settings';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/chats/users/{userId}/messages/{messageId}';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));
  _path = _path.replace('{' + 'messageId' + '}', encodeURIComponent(String(messageId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/chats/users/{userId}/settings';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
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
  const _path = '/api/v2/chats/users/me/settings';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/chats/rooms/{roomJid}/messages';
  _path = _path.replace('{' + 'roomJid' + '}', encodeURIComponent(String(roomJid)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/chats/rooms/{roomJid}/messages/pins';
  _path = _path.replace('{' + 'roomJid' + '}', encodeURIComponent(String(roomJid)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/chats/rooms/{roomJid}/participants/{userId}';
  _path = _path.replace('{' + 'roomJid' + '}', encodeURIComponent(String(roomJid)));
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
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
  const _path = '/api/v2/chats/rooms';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/chats/users/{userId}/messages';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/chats/users/{userId}/messages/pins';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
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
  const _path = '/api/v2/chats/users/me/settings';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/chats/messages/{messageId}/reactions';
  _path = _path.replace('{' + 'messageId' + '}', encodeURIComponent(String(messageId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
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
  const _path = '/api/v2/chats/settings';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

