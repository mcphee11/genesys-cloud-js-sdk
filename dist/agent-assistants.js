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
  let path = '/api/v2/assistants/{assistantId}';
  path = path.replace('{' + 'assistantId' + '}', encodeURIComponent(String(assistantId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/assistants/{assistantId}/queues/{queueId}';
  path = path.replace('{' + 'assistantId' + '}', encodeURIComponent(String(assistantId)));
  path = path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/assistants/{assistantId}/queues';
  path = path.replace('{' + 'assistantId' + '}', encodeURIComponent(String(assistantId)));

  const query = new URLSearchParams();
  if (queueIds !== undefined && queueIds !== null) {
    query.set('queueIds', String(queueIds));
  }

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/assistants/agentchecklists/{agentChecklistId}';
  path = path.replace('{' + 'agentChecklistId' + '}', encodeURIComponent(String(agentChecklistId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/assistants/{assistantId}';
  path = path.replace('{' + 'assistantId' + '}', encodeURIComponent(String(assistantId)));

  const query = new URLSearchParams();
  if (expand !== undefined && expand !== null) {
    query.set('expand', String(expand));
  }
  if (languageVariation !== undefined && languageVariation !== null) {
    query.set('languageVariation', String(languageVariation));
  }
  if (fallbackToPrimaryAssistant !== undefined && fallbackToPrimaryAssistant !== null) {
    query.set('fallbackToPrimaryAssistant', String(fallbackToPrimaryAssistant));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/assistants/{assistantId}/queues/{queueId}';
  path = path.replace('{' + 'assistantId' + '}', encodeURIComponent(String(assistantId)));
  path = path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

  const query = new URLSearchParams();
  if (expand !== undefined && expand !== null) {
    query.set('expand', String(expand));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/assistants/{assistantId}/queues/{queueId}/users/jobs/{jobId}';
  path = path.replace('{' + 'assistantId' + '}', encodeURIComponent(String(assistantId)));
  path = path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/assistants/{assistantId}/queues';
  path = path.replace('{' + 'assistantId' + '}', encodeURIComponent(String(assistantId)));

  const query = new URLSearchParams();
  if (before !== undefined && before !== null) {
    query.set('before', String(before));
  }
  if (after !== undefined && after !== null) {
    query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (expand !== undefined && expand !== null) {
    query.set('expand', String(expand));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/assistants';

  const query = new URLSearchParams();
  if (before !== undefined && before !== null) {
    query.set('before', String(before));
  }
  if (after !== undefined && after !== null) {
    query.set('after', String(after));
  }
  if (limit !== undefined && limit !== null) {
    query.set('limit', String(limit));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (expand !== undefined && expand !== null) {
    query.set('expand', String(expand));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/assistants/agentchecklists/{agentChecklistId}';
  path = path.replace('{' + 'agentChecklistId' + '}', encodeURIComponent(String(agentChecklistId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/assistants/agentchecklists';

  const query = new URLSearchParams();
  if (before !== undefined && before !== null) {
    query.set('before', String(before));
  }
  if (after !== undefined && after !== null) {
    query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (namePrefix !== undefined && namePrefix !== null) {
    query.set('namePrefix', String(namePrefix));
  }
  if (language !== undefined && language !== null) {
    query.set('language', String(language));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    query.set('sortOrder', String(sortOrder));
  }
  if (sortBy !== undefined && sortBy !== null) {
    query.set('sortBy', String(sortBy));
  }
  if (Array.isArray(agentChecklistIds)) {
    for (const item of agentChecklistIds) {
      if (item !== undefined && item !== null) query.append('agentChecklistIds', String(item));
    }
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/assistants/agentchecklists/languages';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/assistants/queues';

  const query = new URLSearchParams();
  if (before !== undefined && before !== null) {
    query.set('before', String(before));
  }
  if (after !== undefined && after !== null) {
    query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (queueIds !== undefined && queueIds !== null) {
    query.set('queueIds', String(queueIds));
  }
  if (expand !== undefined && expand !== null) {
    query.set('expand', String(expand));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/assistants/{assistantId}';
  path = path.replace('{' + 'assistantId' + '}', encodeURIComponent(String(assistantId)));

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
  let path = '/api/v2/assistants/{assistantId}/queues';
  path = path.replace('{' + 'assistantId' + '}', encodeURIComponent(String(assistantId)));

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
  let path = '/api/v2/assistants/{assistantId}/queues/{queueId}/users/bulk/add';
  path = path.replace('{' + 'assistantId' + '}', encodeURIComponent(String(assistantId)));
  path = path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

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
  let path = '/api/v2/assistants/{assistantId}/queues/{queueId}/users/bulk/remove';
  path = path.replace('{' + 'assistantId' + '}', encodeURIComponent(String(assistantId)));
  path = path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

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
  let path = '/api/v2/assistants/{assistantId}/queues/{queueId}/users/jobs';
  path = path.replace('{' + 'assistantId' + '}', encodeURIComponent(String(assistantId)));
  path = path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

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
  let path = '/api/v2/assistants/{assistantId}/queues/{queueId}/users/query';
  path = path.replace('{' + 'assistantId' + '}', encodeURIComponent(String(assistantId)));
  path = path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

  const query = new URLSearchParams();
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) query.append('expand', String(item));
    }
  }

  const headers = {};

  return client.request('POST', path, {
    query,
    headers,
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
  const path = '/api/v2/assistants';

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
  const path = '/api/v2/assistants/agentchecklists';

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
  let path = '/api/v2/assistants/{assistantId}/queues/{queueId}';
  path = path.replace('{' + 'assistantId' + '}', encodeURIComponent(String(assistantId)));
  path = path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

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
  let path = '/api/v2/assistants/agentchecklists/{agentChecklistId}';
  path = path.replace('{' + 'agentChecklistId' + '}', encodeURIComponent(String(agentChecklistId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('PUT', path, {
    query,
    headers,
    body,
    signal,
  });
}

