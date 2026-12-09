import { GenesysPKCEClient } from './client.js';

/**
 * Delete assistant copilot variation by id
 * @param {GenesysPKCEClient} client
 * @param {*} assistantId
 * @param {*} variationId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteAssistantVariation(client, assistantId, variationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/assistants/{assistantId}/variations/{variationId}';
  path = path.replace('{' + 'assistantId' + '}', encodeURIComponent(String(assistantId)));
  path = path.replace('{' + 'variationId' + '}', encodeURIComponent(String(variationId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get assistant copilot variation by id
 * @param {GenesysPKCEClient} client
 * @param {*} assistantId
 * @param {*} variationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getAssistantVariation(client, assistantId, variationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/assistants/{assistantId}/variations/{variationId}';
  path = path.replace('{' + 'assistantId' + '}', encodeURIComponent(String(assistantId)));
  path = path.replace('{' + 'variationId' + '}', encodeURIComponent(String(variationId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get variations of an assistant copilot
 * @param {GenesysPKCEClient} client
 * @param {*} assistantId
 * @param { signal?: AbortSignal } [options]
 */
export async function getAssistantVariations(client, assistantId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/assistants/{assistantId}/variations';
  path = path.replace('{' + 'assistantId' + '}', encodeURIComponent(String(assistantId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Create assistant copilot variation
 * @param {GenesysPKCEClient} client
 * @param {*} assistantId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAssistantVariations(client, assistantId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/assistants/{assistantId}/variations';
  path = path.replace('{' + 'assistantId' + '}', encodeURIComponent(String(assistantId)));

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
 * Update assistant copilot variation by id
 * @param {GenesysPKCEClient} client
 * @param {*} assistantId
 * @param {*} variationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putAssistantVariation(client, assistantId, variationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/assistants/{assistantId}/variations/{variationId}';
  path = path.replace('{' + 'assistantId' + '}', encodeURIComponent(String(assistantId)));
  path = path.replace('{' + 'variationId' + '}', encodeURIComponent(String(variationId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('PUT', path, {
    query,
    headers,
    body,
    signal,
  });
}

