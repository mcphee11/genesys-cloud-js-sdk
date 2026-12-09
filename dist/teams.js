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
  let path = '/api/v2/teams/{teamId}';
  path = path.replace('{' + 'teamId' + '}', encodeURIComponent(String(teamId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/teams/{teamId}/members';
  path = path.replace('{' + 'teamId' + '}', encodeURIComponent(String(teamId)));

  const query = new URLSearchParams();
  if (id !== undefined && id !== null) {
    query.set('id', String(id));
  }

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/teams/{teamId}';
  path = path.replace('{' + 'teamId' + '}', encodeURIComponent(String(teamId)));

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
  let path = '/api/v2/teams/{teamId}/members';
  path = path.replace('{' + 'teamId' + '}', encodeURIComponent(String(teamId)));

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (before !== undefined && before !== null) {
    query.set('before', String(before));
  }
  if (after !== undefined && after !== null) {
    query.set('after', String(after));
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
 * Get Team listing
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, name?: *, after?: *, before?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getTeams(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, name, after, before, expand, signal } = options || {};
  const path = '/api/v2/teams';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (after !== undefined && after !== null) {
    query.set('after', String(after));
  }
  if (before !== undefined && before !== null) {
    query.set('before', String(before));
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
  let path = '/api/v2/teams/{teamId}';
  path = path.replace('{' + 'teamId' + '}', encodeURIComponent(String(teamId)));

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
  let path = '/api/v2/teams/{teamId}/members';
  path = path.replace('{' + 'teamId' + '}', encodeURIComponent(String(teamId)));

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
  const path = '/api/v2/teams';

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
  const path = '/api/v2/teams/search';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('POST', path, {
    query,
    headers,
    body,
    signal,
  });
}

