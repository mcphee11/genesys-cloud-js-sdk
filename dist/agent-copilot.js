import { GenesysPKCEClient } from './client.js';

/**
 * Get copilot configuration of an assistant.
 * @param {GenesysPKCEClient} client
 * @param {*} assistantId
 * @param { signal?: AbortSignal } [options]
 */
export async function getAssistantCopilot(client, assistantId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/assistants/{assistantId}/copilot';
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
 * Get information about the support of features for all the languages or only for a certain language.
 * @param {GenesysPKCEClient} client
 * @param { language?: *, signal?: AbortSignal } [options]
 */
export async function getAssistantsCopilotFeaturesupport(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { language, signal } = options || {};
  const _path = '/api/v2/assistants/copilot/featuresupport';

  const _query = new URLSearchParams();
  if (language !== undefined && language !== null) {
    _query.set('language', String(language));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Update agent copilot configuration
 * @param {GenesysPKCEClient} client
 * @param {*} assistantId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putAssistantCopilot(client, assistantId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/assistants/{assistantId}/copilot';
  _path = _path.replace('{' + 'assistantId' + '}', encodeURIComponent(String(assistantId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

