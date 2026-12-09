import { GenesysPKCEClient } from './client.js';

/**
 * Delete group
 * @param {GenesysPKCEClient} client
 * @param {*} groupId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteGroup(client, groupId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/groups/{groupId}';
  path = path.replace('{' + 'groupId' + '}', encodeURIComponent(String(groupId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Remove members
 * @param {GenesysPKCEClient} client
 * @param {*} groupId
 * @param {*} ids
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteGroupMembers(client, groupId, ids, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/groups/{groupId}/members';
  path = path.replace('{' + 'groupId' + '}', encodeURIComponent(String(groupId)));

  const query = new URLSearchParams();
  if (ids !== undefined && ids !== null) {
    query.set('ids', String(ids));
  }

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get group
 * @param {GenesysPKCEClient} client
 * @param {*} groupId
 * @param { signal?: AbortSignal } [options]
 */
export async function getGroup(client, groupId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/groups/{groupId}';
  path = path.replace('{' + 'groupId' + '}', encodeURIComponent(String(groupId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get all individuals associated with the group
 * @param {GenesysPKCEClient} client
 * @param {*} groupId
 * @param { signal?: AbortSignal } [options]
 */
export async function getGroupIndividuals(client, groupId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/groups/{groupId}/individuals';
  path = path.replace('{' + 'groupId' + '}', encodeURIComponent(String(groupId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get group members, includes individuals, owners, and dynamically included people
 * @param {GenesysPKCEClient} client
 * @param {*} groupId
 * @param { pageSize?: *, pageNumber?: *, sortOrder?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getGroupMembers(client, groupId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortOrder, expand, signal } = options || {};
  let path = '/api/v2/groups/{groupId}/members';
  path = path.replace('{' + 'groupId' + '}', encodeURIComponent(String(groupId)));

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    query.set('sortOrder', String(sortOrder));
  }
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) query.append('expand', String(item));
    }
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetches all pages for getGroupMembers and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} groupId
 * @param { pageSize?: *, pageNumber?: *, sortOrder?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getGroupMembersAllPages(client, groupId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getGroupMembers(client, groupId, nextOpts);
    if (Array.isArray(page?.entities)) {
      allEntities.push(...page.entities);
    }
    pageCount = typeof page?.pageCount === 'number' && page.pageCount > 0 ? page.pageCount : 1;
    const reportedPage = typeof page?.pageNumber === 'number' && page.pageNumber > 0 ? page.pageNumber : pageNumber;
    pageNumber = reportedPage + 1;
  }

  return allEntities;
}

/**
 * Get group profile
 * 
 * This api is deprecated. Use /api/v2/groups instead
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} groupId
 * @param { fields?: *, signal?: AbortSignal } [options]
 */
export async function getGroupProfile(client, groupId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { fields, signal } = options || {};
  let path = '/api/v2/groups/{groupId}/profile';
  path = path.replace('{' + 'groupId' + '}', encodeURIComponent(String(groupId)));

  const query = new URLSearchParams();
  if (fields !== undefined && fields !== null) {
    query.set('fields', String(fields));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get a group list
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, id?: *, jabberId?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getGroups(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, id, jabberId, sortOrder, signal } = options || {};
  const path = '/api/v2/groups';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) query.append('id', String(item));
    }
  }
  if (Array.isArray(jabberId)) {
    for (const item of jabberId) {
      if (item !== undefined && item !== null) query.append('jabberId', String(item));
    }
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    query.set('sortOrder', String(sortOrder));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetches all pages for getGroups and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, id?: *, jabberId?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getGroupsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getGroups(client, nextOpts);
    if (Array.isArray(page?.entities)) {
      allEntities.push(...page.entities);
    }
    pageCount = typeof page?.pageCount === 'number' && page.pageCount > 0 ? page.pageCount : 1;
    const reportedPage = typeof page?.pageNumber === 'number' && page.pageNumber > 0 ? page.pageNumber : pageNumber;
    pageNumber = reportedPage + 1;
  }

  return allEntities;
}

/**
 * Search groups using the q64 value returned from a previous search
 * @param {GenesysPKCEClient} client
 * @param {*} q64
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getGroupsSearch(client, q64, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  const path = '/api/v2/groups/search';

  const query = new URLSearchParams();
  if (q64 !== undefined && q64 !== null) {
    query.set('q64', String(q64));
  }
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) query.append('expand', String(item));
    }
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get group profile listing
 * 
 * This api is deprecated. Use /api/v2/groups instead.
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, id?: *, jabberId?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getProfilesGroups(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, id, jabberId, sortOrder, signal } = options || {};
  const path = '/api/v2/profiles/groups';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) query.append('id', String(item));
    }
  }
  if (Array.isArray(jabberId)) {
    for (const item of jabberId) {
      if (item !== undefined && item !== null) query.append('jabberId', String(item));
    }
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    query.set('sortOrder', String(sortOrder));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetches all pages for getProfilesGroups and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, id?: *, jabberId?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getProfilesGroupsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getProfilesGroups(client, nextOpts);
    if (Array.isArray(page?.entities)) {
      allEntities.push(...page.entities);
    }
    pageCount = typeof page?.pageCount === 'number' && page.pageCount > 0 ? page.pageCount : 1;
    const reportedPage = typeof page?.pageNumber === 'number' && page.pageNumber > 0 ? page.pageNumber : pageNumber;
    pageNumber = reportedPage + 1;
  }

  return allEntities;
}

/**
 * Add members
 * @param {GenesysPKCEClient} client
 * @param {*} groupId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postGroupMembers(client, groupId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/groups/{groupId}/members';
  path = path.replace('{' + 'groupId' + '}', encodeURIComponent(String(groupId)));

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
 * Create a group
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postGroups(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/groups';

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
 * Search groups
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postGroupsSearch(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/groups/search';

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
 * Update group
 * @param {GenesysPKCEClient} client
 * @param {*} groupId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putGroup(client, groupId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/groups/{groupId}';
  path = path.replace('{' + 'groupId' + '}', encodeURIComponent(String(groupId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('PUT', path, {
    query,
    headers,
    body,
    signal,
  });
}

