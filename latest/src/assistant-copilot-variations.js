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
  let _path = '/api/v2/assistants/{assistantId}/variations/{variationId}';
  _path = _path.replace('{' + 'assistantId' + '}', encodeURIComponent(String(assistantId)));
  _path = _path.replace('{' + 'variationId' + '}', encodeURIComponent(String(variationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/assistants/{assistantId}/variations/{variationId}';
  _path = _path.replace('{' + 'assistantId' + '}', encodeURIComponent(String(assistantId)));
  _path = _path.replace('{' + 'variationId' + '}', encodeURIComponent(String(variationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/assistants/{assistantId}/variations';
  _path = _path.replace('{' + 'assistantId' + '}', encodeURIComponent(String(assistantId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/assistants/{assistantId}/variations';
  _path = _path.replace('{' + 'assistantId' + '}', encodeURIComponent(String(assistantId)));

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
  let _path = '/api/v2/assistants/{assistantId}/variations/{variationId}';
  _path = _path.replace('{' + 'assistantId' + '}', encodeURIComponent(String(assistantId)));
  _path = _path.replace('{' + 'variationId' + '}', encodeURIComponent(String(variationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

