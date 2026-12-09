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
  let _path = '/api/v2/users/agentui/agents/autoanswer/{agentId}/settings';
  _path = _path.replace('{' + 'agentId' + '}', encodeURIComponent(String(agentId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/users/agentui/agents/autoanswer/{agentId}/settings';
  _path = _path.replace('{' + 'agentId' + '}', encodeURIComponent(String(agentId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/users/agentui/agents/autoanswer/{agentId}/settings';
  _path = _path.replace('{' + 'agentId' + '}', encodeURIComponent(String(agentId)));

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
  let _path = '/api/v2/users/agentui/agents/autoanswer/{agentId}/settings';
  _path = _path.replace('{' + 'agentId' + '}', encodeURIComponent(String(agentId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

