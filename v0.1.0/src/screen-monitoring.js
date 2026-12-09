import { GenesysPKCEClient } from './client.js';

/**
 * Stop a conversation-level screen monitoring session.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} screenMonitoringId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteConversationParticipantScreenmonitorsSession(client, conversationId, participantId, screenMonitoringId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/participants/{participantId}/screenmonitors/sessions/{screenMonitoringId}';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));
  _path = _path.replace('{' + 'screenMonitoringId' + '}', encodeURIComponent(String(screenMonitoringId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Stop an agent-level screen monitoring session.
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param {*} screenMonitoringId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteUserScreenmonitorsSession(client, userId, screenMonitoringId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/users/{userId}/screenmonitors/sessions/{screenMonitoringId}';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));
  _path = _path.replace('{' + 'screenMonitoringId' + '}', encodeURIComponent(String(screenMonitoringId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a conversation-level screen monitoring session object using the supplied screenMonitoringId.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} screenMonitoringId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationParticipantScreenmonitorsSession(client, conversationId, participantId, screenMonitoringId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/participants/{participantId}/screenmonitors/sessions/{screenMonitoringId}';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));
  _path = _path.replace('{' + 'screenMonitoringId' + '}', encodeURIComponent(String(screenMonitoringId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the details of all screen monitoring sessions for the current organization.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getScreenmonitorsSessionsDetails(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/screenmonitors/sessions/details';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the Screen Monitor Settings for the Organization
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getScreenmonitorsSettings(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/screenmonitors/settings';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get all screen monitoring sessions for the supplied userId.
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param { signal?: AbortSignal } [options]
 */
export async function getScreenmonitorsUserSessions(client, userId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/screenmonitors/users/{userId}/sessions';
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
 * Get an agent-level screen monitoring session object using the supplied screenMonitoringId.
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param {*} screenMonitoringId
 * @param { signal?: AbortSignal } [options]
 */
export async function getUserScreenmonitorsSession(client, userId, screenMonitoringId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/users/{userId}/screenmonitors/sessions/{screenMonitoringId}';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));
  _path = _path.replace('{' + 'screenMonitoringId' + '}', encodeURIComponent(String(screenMonitoringId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Start a conversation-level screen monitoring session.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationParticipantScreenmonitorsSessions(client, conversationId, participantId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/participants/{participantId}/screenmonitors/sessions';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get screen monitor session details for one or more users.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postScreenmonitorsSessionsUsersDetails(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/screenmonitors/sessions/users/details';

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
 * Start an agent-level screen monitoring session.
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param { signal?: AbortSignal } [options]
 */
export async function postUserScreenmonitorsSessions(client, userId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/users/{userId}/screenmonitors/sessions';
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
 * Update the Screen Monitor Settings for the Organization
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putScreenmonitorsSettings(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/screenmonitors/settings';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

