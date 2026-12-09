import { GenesysPKCEClient } from './client.js';

/**
 * Delete an assistant.
 * @param {GenesysPKCEClient} client
 * @param {*} assistantId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteAssistant(client, assistantId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/assistants/{assistantId}';
  _path = _path.replace('{' + 'assistantId' + '}', encodeURIComponent(String(assistantId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Disassociate a queue from an assistant.
 * @param {GenesysPKCEClient} client
 * @param {*} assistantId
 * @param {*} queueId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteAssistantQueue(client, assistantId, queueId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/assistants/{assistantId}/queues/{queueId}';
  _path = _path.replace('{' + 'assistantId' + '}', encodeURIComponent(String(assistantId)));
  _path = _path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Disassociate the queues from an assistant for the given assistant ID and queue IDs.
 * @param {GenesysPKCEClient} client
 * @param {*} assistantId
 * @param { queueIds?: *, signal?: AbortSignal } [options]
 */
export async function deleteAssistantQueues(client, assistantId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { queueIds, signal } = options || {};
  let _path = '/api/v2/assistants/{assistantId}/queues';
  _path = _path.replace('{' + 'assistantId' + '}', encodeURIComponent(String(assistantId)));

  const _query = new URLSearchParams();
  if (queueIds !== undefined && queueIds !== null) {
    _query.set('queueIds', String(queueIds));
  }

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete an agent checklist
 * @param {GenesysPKCEClient} client
 * @param {*} agentChecklistId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteAssistantsAgentchecklist(client, agentChecklistId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/assistants/agentchecklists/{agentChecklistId}';
  _path = _path.replace('{' + 'agentChecklistId' + '}', encodeURIComponent(String(agentChecklistId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get an assistant.
 * @param {GenesysPKCEClient} client
 * @param {*} assistantId
 * @param { expand?: *, languageVariation?: *, fallbackToPrimaryAssistant?: *, signal?: AbortSignal } [options]
 */
export async function getAssistant(client, assistantId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, languageVariation, fallbackToPrimaryAssistant, signal } = options || {};
  let _path = '/api/v2/assistants/{assistantId}';
  _path = _path.replace('{' + 'assistantId' + '}', encodeURIComponent(String(assistantId)));

  const _query = new URLSearchParams();
  if (expand !== undefined && expand !== null) {
    _query.set('expand', String(expand));
  }
  if (languageVariation !== undefined && languageVariation !== null) {
    _query.set('languageVariation', String(languageVariation));
  }
  if (fallbackToPrimaryAssistant !== undefined && fallbackToPrimaryAssistant !== null) {
    _query.set('fallbackToPrimaryAssistant', String(fallbackToPrimaryAssistant));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get queue Information for an assistant.
 * @param {GenesysPKCEClient} client
 * @param {*} assistantId
 * @param {*} queueId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getAssistantQueue(client, assistantId, queueId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/assistants/{assistantId}/queues/{queueId}';
  _path = _path.replace('{' + 'assistantId' + '}', encodeURIComponent(String(assistantId)));
  _path = _path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

  const _query = new URLSearchParams();
  if (expand !== undefined && expand !== null) {
    _query.set('expand', String(expand));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get job details.
 * @param {GenesysPKCEClient} client
 * @param {*} assistantId
 * @param {*} queueId
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getAssistantQueueUsersJob(client, assistantId, queueId, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/assistants/{assistantId}/queues/{queueId}/users/jobs/{jobId}';
  _path = _path.replace('{' + 'assistantId' + '}', encodeURIComponent(String(assistantId)));
  _path = _path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get all the queues associated with an assistant.
 * @param {GenesysPKCEClient} client
 * @param {*} assistantId
 * @param { before?: *, after?: *, pageSize?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getAssistantQueues(client, assistantId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { before, after, pageSize, expand, signal } = options || {};
  let _path = '/api/v2/assistants/{assistantId}/queues';
  _path = _path.replace('{' + 'assistantId' + '}', encodeURIComponent(String(assistantId)));

  const _query = new URLSearchParams();
  if (before !== undefined && before !== null) {
    _query.set('before', String(before));
  }
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (expand !== undefined && expand !== null) {
    _query.set('expand', String(expand));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get all assistants.
 * @param {GenesysPKCEClient} client
 * @param { before?: *, after?: *, limit?: *, pageSize?: *, name?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getAssistants(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { before, after, limit, pageSize, name, expand, signal } = options || {};
  const _path = '/api/v2/assistants';

  const _query = new URLSearchParams();
  if (before !== undefined && before !== null) {
    _query.set('before', String(before));
  }
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }
  if (limit !== undefined && limit !== null) {
    _query.set('limit', String(limit));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (expand !== undefined && expand !== null) {
    _query.set('expand', String(expand));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get an agent checklist
 * @param {GenesysPKCEClient} client
 * @param {*} agentChecklistId
 * @param { signal?: AbortSignal } [options]
 */
export async function getAssistantsAgentchecklist(client, agentChecklistId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/assistants/agentchecklists/{agentChecklistId}';
  _path = _path.replace('{' + 'agentChecklistId' + '}', encodeURIComponent(String(agentChecklistId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the list of agent checklists
 * @param {GenesysPKCEClient} client
 * @param { before?: *, after?: *, pageSize?: *, namePrefix?: *, language?: *, sortOrder?: *, sortBy?: *, agentChecklistIds?: *, signal?: AbortSignal } [options]
 */
export async function getAssistantsAgentchecklists(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { before, after, pageSize, namePrefix, language, sortOrder, sortBy, agentChecklistIds, signal } = options || {};
  const _path = '/api/v2/assistants/agentchecklists';

  const _query = new URLSearchParams();
  if (before !== undefined && before !== null) {
    _query.set('before', String(before));
  }
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (namePrefix !== undefined && namePrefix !== null) {
    _query.set('namePrefix', String(namePrefix));
  }
  if (language !== undefined && language !== null) {
    _query.set('language', String(language));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (Array.isArray(agentChecklistIds)) {
    for (const item of agentChecklistIds) {
      if (item !== undefined && item !== null) _query.append('agentChecklistIds', String(item));
    }
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the list of supported languages
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getAssistantsAgentchecklistsLanguages(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/assistants/agentchecklists/languages';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get all queues assigned to any assistant.
 * @param {GenesysPKCEClient} client
 * @param { before?: *, after?: *, pageSize?: *, queueIds?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getAssistantsQueues(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { before, after, pageSize, queueIds, expand, signal } = options || {};
  const _path = '/api/v2/assistants/queues';

  const _query = new URLSearchParams();
  if (before !== undefined && before !== null) {
    _query.set('before', String(before));
  }
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (queueIds !== undefined && queueIds !== null) {
    _query.set('queueIds', String(queueIds));
  }
  if (expand !== undefined && expand !== null) {
    _query.set('expand', String(expand));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Update an assistant.
 * @param {GenesysPKCEClient} client
 * @param {*} assistantId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchAssistant(client, assistantId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/assistants/{assistantId}';
  _path = _path.replace('{' + 'assistantId' + '}', encodeURIComponent(String(assistantId)));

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
 * Update Queues for an Assistant.
 * @param {GenesysPKCEClient} client
 * @param {*} assistantId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchAssistantQueues(client, assistantId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/assistants/{assistantId}/queues';
  _path = _path.replace('{' + 'assistantId' + '}', encodeURIComponent(String(assistantId)));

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
 * Bulk add users to assistant-queue (requires manual assignment mode).
 * @param {GenesysPKCEClient} client
 * @param {*} assistantId
 * @param {*} queueId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAssistantQueueUsersBulkAdd(client, assistantId, queueId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/assistants/{assistantId}/queues/{queueId}/users/bulk/add';
  _path = _path.replace('{' + 'assistantId' + '}', encodeURIComponent(String(assistantId)));
  _path = _path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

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
 * Bulk remove users from assistant-queue (requires manual assignment mode).
 * @param {GenesysPKCEClient} client
 * @param {*} assistantId
 * @param {*} queueId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAssistantQueueUsersBulkRemove(client, assistantId, queueId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/assistants/{assistantId}/queues/{queueId}/users/bulk/remove';
  _path = _path.replace('{' + 'assistantId' + '}', encodeURIComponent(String(assistantId)));
  _path = _path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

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
 * Start a new job to assistant-queue.
 * @param {GenesysPKCEClient} client
 * @param {*} assistantId
 * @param {*} queueId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAssistantQueueUsersJobs(client, assistantId, queueId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/assistants/{assistantId}/queues/{queueId}/users/jobs';
  _path = _path.replace('{' + 'assistantId' + '}', encodeURIComponent(String(assistantId)));
  _path = _path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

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
 * Query for users in the assistant-queue (requires manual assignment mode).
 * @param {GenesysPKCEClient} client
 * @param {*} assistantId
 * @param {*} queueId
 * @param {*} body
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function postAssistantQueueUsersQuery(client, assistantId, queueId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/assistants/{assistantId}/queues/{queueId}/users/query';
  _path = _path.replace('{' + 'assistantId' + '}', encodeURIComponent(String(assistantId)));
  _path = _path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

  const _query = new URLSearchParams();
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Create an Assistant.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAssistants(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/assistants';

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
 * Create an agent checklist
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAssistantsAgentchecklists(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/assistants/agentchecklists';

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
 * Create a queue assistant association.
 * @param {GenesysPKCEClient} client
 * @param {*} assistantId
 * @param {*} queueId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putAssistantQueue(client, assistantId, queueId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/assistants/{assistantId}/queues/{queueId}';
  _path = _path.replace('{' + 'assistantId' + '}', encodeURIComponent(String(assistantId)));
  _path = _path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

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
 * Update an agent checklist
 * @param {GenesysPKCEClient} client
 * @param {*} agentChecklistId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putAssistantsAgentchecklist(client, agentChecklistId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/assistants/agentchecklists/{agentChecklistId}';
  _path = _path.replace('{' + 'agentChecklistId' + '}', encodeURIComponent(String(agentChecklistId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

