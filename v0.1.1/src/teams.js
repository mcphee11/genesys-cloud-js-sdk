import { GenesysPKCEClient } from './client.js';

/**
 * Delete team
 * @param {GenesysPKCEClient} client
 * @param {*} teamId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteTeam(client, teamId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/teams/{teamId}';
  _path = _path.replace('{' + 'teamId' + '}', encodeURIComponent(String(teamId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete team members
 * @param {GenesysPKCEClient} client
 * @param {*} teamId
 * @param {*} id
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteTeamMembers(client, teamId, id, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/teams/{teamId}/members';
  _path = _path.replace('{' + 'teamId' + '}', encodeURIComponent(String(teamId)));

  const _query = new URLSearchParams();
  if (id !== undefined && id !== null) {
    _query.set('id', String(id));
  }

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get team
 * @param {GenesysPKCEClient} client
 * @param {*} teamId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getTeam(client, teamId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/teams/{teamId}';
  _path = _path.replace('{' + 'teamId' + '}', encodeURIComponent(String(teamId)));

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
 * Get team membership
 * @param {GenesysPKCEClient} client
 * @param {*} teamId
 * @param { pageSize?: *, before?: *, after?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getTeamMembers(client, teamId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, before, after, expand, signal } = options || {};
  let _path = '/api/v2/teams/{teamId}/members';
  _path = _path.replace('{' + 'teamId' + '}', encodeURIComponent(String(teamId)));

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (before !== undefined && before !== null) {
    _query.set('before', String(before));
  }
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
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
 * Get Team listing
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, name?: *, after?: *, before?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getTeams(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, name, after, before, expand, signal } = options || {};
  const _path = '/api/v2/teams';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }
  if (before !== undefined && before !== null) {
    _query.set('before', String(before));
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
 * Update team
 * @param {GenesysPKCEClient} client
 * @param {*} teamId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchTeam(client, teamId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/teams/{teamId}';
  _path = _path.replace('{' + 'teamId' + '}', encodeURIComponent(String(teamId)));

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
 * Add team members
 * @param {GenesysPKCEClient} client
 * @param {*} teamId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTeamMembers(client, teamId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/teams/{teamId}/members';
  _path = _path.replace('{' + 'teamId' + '}', encodeURIComponent(String(teamId)));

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
 * Create a team
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTeams(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/teams';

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
 * Search resources.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTeamsSearch(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/teams/search';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

