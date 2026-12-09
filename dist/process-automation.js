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
  let path = '/api/v2/processautomation/scheduledtriggers/{scheduledTriggerId}';
  path = path.replace('{' + 'scheduledTriggerId' + '}', encodeURIComponent(String(scheduledTriggerId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/processautomation/triggers/{triggerId}';
  path = path.replace('{' + 'triggerId' + '}', encodeURIComponent(String(triggerId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/processautomation/scheduledtriggers/{scheduledTriggerId}';
  path = path.replace('{' + 'scheduledTriggerId' + '}', encodeURIComponent(String(scheduledTriggerId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/processautomation/scheduledtriggers';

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
  if (enabled !== undefined && enabled !== null) {
    query.set('enabled', String(enabled));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/processautomation/triggers/{triggerId}';
  path = path.replace('{' + 'triggerId' + '}', encodeURIComponent(String(triggerId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/processautomation/triggers';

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
  if (topicName !== undefined && topicName !== null) {
    query.set('topicName', String(topicName));
  }
  if (enabled !== undefined && enabled !== null) {
    query.set('enabled', String(enabled));
  }
  if (hasDelayBy !== undefined && hasDelayBy !== null) {
    query.set('hasDelayBy', String(hasDelayBy));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/processautomation/triggers/topics';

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

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/processautomation/scheduledtriggers';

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
  let path = '/api/v2/processautomation/triggers/{triggerId}/test';
  path = path.replace('{' + 'triggerId' + '}', encodeURIComponent(String(triggerId)));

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
  const path = '/api/v2/processautomation/triggers';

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
  let path = '/api/v2/processautomation/triggers/topics/{topicName}/test';
  path = path.replace('{' + 'topicName' + '}', encodeURIComponent(String(topicName)));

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
  let path = '/api/v2/processautomation/scheduledtriggers/{scheduledTriggerId}';
  path = path.replace('{' + 'scheduledTriggerId' + '}', encodeURIComponent(String(scheduledTriggerId)));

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
  let path = '/api/v2/processautomation/triggers/{triggerId}';
  path = path.replace('{' + 'triggerId' + '}', encodeURIComponent(String(triggerId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('PUT', path, {
    query,
    headers,
    body,
    signal,
  });
}

