import { GenesysPKCEClient } from './client.js';

/**
 * Delete a Scheduled Trigger
 * @param {GenesysPKCEClient} client
 * @param {*} scheduledTriggerId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteProcessautomationScheduledtrigger(client, scheduledTriggerId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/processautomation/scheduledtriggers/{scheduledTriggerId}';
  _path = _path.replace('{' + 'scheduledTriggerId' + '}', encodeURIComponent(String(scheduledTriggerId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a Trigger
 * @param {GenesysPKCEClient} client
 * @param {*} triggerId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteProcessautomationTrigger(client, triggerId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/processautomation/triggers/{triggerId}';
  _path = _path.replace('{' + 'triggerId' + '}', encodeURIComponent(String(triggerId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Retrieve a single Scheduled Trigger matching id
 * @param {GenesysPKCEClient} client
 * @param {*} scheduledTriggerId
 * @param { signal?: AbortSignal } [options]
 */
export async function getProcessautomationScheduledtrigger(client, scheduledTriggerId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/processautomation/scheduledtriggers/{scheduledTriggerId}';
  _path = _path.replace('{' + 'scheduledTriggerId' + '}', encodeURIComponent(String(scheduledTriggerId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Retrieves all scheduled triggers, optionally filtered by query parameters.
 * @param {GenesysPKCEClient} client
 * @param { before?: *, after?: *, pageSize?: *, enabled?: *, signal?: AbortSignal } [options]
 */
export async function getProcessautomationScheduledtriggers(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { before, after, pageSize, enabled, signal } = options || {};
  const _path = '/api/v2/processautomation/scheduledtriggers';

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
  if (enabled !== undefined && enabled !== null) {
    _query.set('enabled', String(enabled));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Retrieve a single Trigger matching id
 * @param {GenesysPKCEClient} client
 * @param {*} triggerId
 * @param { signal?: AbortSignal } [options]
 */
export async function getProcessautomationTrigger(client, triggerId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/processautomation/triggers/{triggerId}';
  _path = _path.replace('{' + 'triggerId' + '}', encodeURIComponent(String(triggerId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Retrieves all triggers, optionally filtered by query parameters.
 * @param {GenesysPKCEClient} client
 * @param { before?: *, after?: *, pageSize?: *, topicName?: *, enabled?: *, hasDelayBy?: *, signal?: AbortSignal } [options]
 */
export async function getProcessautomationTriggers(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { before, after, pageSize, topicName, enabled, hasDelayBy, signal } = options || {};
  const _path = '/api/v2/processautomation/triggers';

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
  if (topicName !== undefined && topicName !== null) {
    _query.set('topicName', String(topicName));
  }
  if (enabled !== undefined && enabled !== null) {
    _query.set('enabled', String(enabled));
  }
  if (hasDelayBy !== undefined && hasDelayBy !== null) {
    _query.set('hasDelayBy', String(hasDelayBy));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get topics available for organization
 * @param {GenesysPKCEClient} client
 * @param { before?: *, after?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getProcessautomationTriggersTopics(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { before, after, pageSize, signal } = options || {};
  const _path = '/api/v2/processautomation/triggers/topics';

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

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Create a scheduled Trigger
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postProcessautomationScheduledtriggers(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/processautomation/scheduledtriggers';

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
 * Test the matching of a Trigger based on provided event body
 * @param {GenesysPKCEClient} client
 * @param {*} triggerId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postProcessautomationTriggerTest(client, triggerId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/processautomation/triggers/{triggerId}/test';
  _path = _path.replace('{' + 'triggerId' + '}', encodeURIComponent(String(triggerId)));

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
 * Create a Trigger
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postProcessautomationTriggers(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/processautomation/triggers';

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
 * Test the matching of all organization Triggers on given topic using provided event body
 * @param {GenesysPKCEClient} client
 * @param {*} topicName
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postProcessautomationTriggersTopicTest(client, topicName, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/processautomation/triggers/topics/{topicName}/test';
  _path = _path.replace('{' + 'topicName' + '}', encodeURIComponent(String(topicName)));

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
 * Update a Scheduled Trigger
 * @param {GenesysPKCEClient} client
 * @param {*} scheduledTriggerId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putProcessautomationScheduledtrigger(client, scheduledTriggerId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/processautomation/scheduledtriggers/{scheduledTriggerId}';
  _path = _path.replace('{' + 'scheduledTriggerId' + '}', encodeURIComponent(String(scheduledTriggerId)));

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
 * Update a Trigger
 * @param {GenesysPKCEClient} client
 * @param {*} triggerId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putProcessautomationTrigger(client, triggerId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/processautomation/triggers/{triggerId}';
  _path = _path.replace('{' + 'triggerId' + '}', encodeURIComponent(String(triggerId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

