import { GenesysPKCEClient } from './client.js';

/**
 * Delete agent auto answer settings
 * @param {GenesysPKCEClient} client
 * @param {*} agentId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteUsersAgentuiAgentsAutoanswerAgentIdSettings(client, agentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/users/agentui/agents/autoanswer/{agentId}/settings';
  path = path.replace('{' + 'agentId' + '}', encodeURIComponent(String(agentId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get agent auto answer settings
 * @param {GenesysPKCEClient} client
 * @param {*} agentId
 * @param { signal?: AbortSignal } [options]
 */
export async function getUsersAgentuiAgentsAutoanswerAgentIdSettings(client, agentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/users/agentui/agents/autoanswer/{agentId}/settings';
  path = path.replace('{' + 'agentId' + '}', encodeURIComponent(String(agentId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Update agent auto answer settings
 * @param {GenesysPKCEClient} client
 * @param {*} agentId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchUsersAgentuiAgentsAutoanswerAgentIdSettings(client, agentId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/users/agentui/agents/autoanswer/{agentId}/settings';
  path = path.replace('{' + 'agentId' + '}', encodeURIComponent(String(agentId)));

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
 * Set agent auto answer settings
 * @param {GenesysPKCEClient} client
 * @param {*} agentId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putUsersAgentuiAgentsAutoanswerAgentIdSettings(client, agentId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/users/agentui/agents/autoanswer/{agentId}/settings';
  path = path.replace('{' + 'agentId' + '}', encodeURIComponent(String(agentId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('PUT', path, {
    query,
    headers,
    body,
    signal,
  });
}

