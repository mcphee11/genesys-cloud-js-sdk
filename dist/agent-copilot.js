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
  let path = '/api/v2/assistants/{assistantId}/copilot';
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
 * Get information about the support of features for all the languages or only for a certain language.
 * @param {GenesysPKCEClient} client
 * @param { language?: *, signal?: AbortSignal } [options]
 */
export async function getAssistantsCopilotFeaturesupport(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { language, signal } = options || {};
  const path = '/api/v2/assistants/copilot/featuresupport';

  const query = new URLSearchParams();
  if (language !== undefined && language !== null) {
    query.set('language', String(language));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/assistants/{assistantId}/copilot';
  path = path.replace('{' + 'assistantId' + '}', encodeURIComponent(String(assistantId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('PUT', path, {
    query,
    headers,
    body,
    signal,
  });
}

