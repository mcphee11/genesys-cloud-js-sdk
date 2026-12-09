import { GenesysPKCEClient } from './client.js';

/**
 * Deletes a Greeting with the given GreetingId
 * @param {GenesysPKCEClient} client
 * @param {*} greetingId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteGreeting(client, greetingId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/greetings/{greetingId}';
  _path = _path.replace('{' + 'greetingId' + '}', encodeURIComponent(String(greetingId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a Greeting with the given GreetingId
 * @param {GenesysPKCEClient} client
 * @param {*} greetingId
 * @param { signal?: AbortSignal } [options]
 */
export async function getGreeting(client, greetingId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/greetings/{greetingId}';
  _path = _path.replace('{' + 'greetingId' + '}', encodeURIComponent(String(greetingId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Download a organization greeting recording
 * @param {GenesysPKCEClient} client
 * @param {*} greetingId
 * @param { formatId?: *, signal?: AbortSignal } [options]
 */
export async function getGreetingDownloads(client, greetingId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { formatId, signal } = options || {};
  let _path = '/api/v2/greetings/{greetingId}/downloads';
  _path = _path.replace('{' + 'greetingId' + '}', encodeURIComponent(String(greetingId)));

  const _query = new URLSearchParams();
  if (formatId !== undefined && formatId !== null) {
    _query.set('formatId', String(formatId));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Download a group greeting recording
 * @param {GenesysPKCEClient} client
 * @param {*} greetingId
 * @param { formatId?: *, signal?: AbortSignal } [options]
 */
export async function getGreetingGroupsDownloads(client, greetingId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { formatId, signal } = options || {};
  let _path = '/api/v2/greetings/{greetingId}/groups/downloads';
  _path = _path.replace('{' + 'greetingId' + '}', encodeURIComponent(String(greetingId)));

  const _query = new URLSearchParams();
  if (formatId !== undefined && formatId !== null) {
    _query.set('formatId', String(formatId));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get media playback URI for this greeting
 * 
 * API should migrate to use GET api/v2/greetings/{greetingId}/downloads
 * @param {GenesysPKCEClient} client
 * @param {*} greetingId
 * @param { formatId?: *, signal?: AbortSignal } [options]
 */
export async function getGreetingMedia(client, greetingId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { formatId, signal } = options || {};
  let _path = '/api/v2/greetings/{greetingId}/media';
  _path = _path.replace('{' + 'greetingId' + '}', encodeURIComponent(String(greetingId)));

  const _query = new URLSearchParams();
  if (formatId !== undefined && formatId !== null) {
    _query.set('formatId', String(formatId));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Download a user greeting recording
 * @param {GenesysPKCEClient} client
 * @param {*} greetingId
 * @param { formatId?: *, signal?: AbortSignal } [options]
 */
export async function getGreetingUsersDownloads(client, greetingId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { formatId, signal } = options || {};
  let _path = '/api/v2/greetings/{greetingId}/users/downloads';
  _path = _path.replace('{' + 'greetingId' + '}', encodeURIComponent(String(greetingId)));

  const _query = new URLSearchParams();
  if (formatId !== undefined && formatId !== null) {
    _query.set('formatId', String(formatId));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets an Organization's Greetings
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getGreetings(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, signal } = options || {};
  const _path = '/api/v2/greetings';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getGreetings and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getGreetingsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getGreetings(client, nextOpts);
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
 * Get an Organization's DefaultGreetingList
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getGreetingsDefaults(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/greetings/defaults';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of the Group's Greetings
 * @param {GenesysPKCEClient} client
 * @param {*} groupId
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getGroupGreetings(client, groupId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, signal } = options || {};
  let _path = '/api/v2/groups/{groupId}/greetings';
  _path = _path.replace('{' + 'groupId' + '}', encodeURIComponent(String(groupId)));

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getGroupGreetings and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} groupId
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getGroupGreetingsAllPages(client, groupId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getGroupGreetings(client, groupId, nextOpts);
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
 * Grabs the list of Default Greetings given a Group's ID
 * @param {GenesysPKCEClient} client
 * @param {*} groupId
 * @param { signal?: AbortSignal } [options]
 */
export async function getGroupGreetingsDefaults(client, groupId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/groups/{groupId}/greetings/defaults';
  _path = _path.replace('{' + 'groupId' + '}', encodeURIComponent(String(groupId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of the User's Greetings
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getUserGreetings(client, userId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, signal } = options || {};
  let _path = '/api/v2/users/{userId}/greetings';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getUserGreetings and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getUserGreetingsAllPages(client, userId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getUserGreetings(client, userId, nextOpts);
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
 * Grabs the list of Default Greetings given a User's ID
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param { signal?: AbortSignal } [options]
 */
export async function getUserGreetingsDefaults(client, userId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/users/{userId}/greetings/defaults';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Create a Greeting for an Organization
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postGreetings(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/greetings';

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
 * Creates a Greeting for a Group
 * @param {GenesysPKCEClient} client
 * @param {*} groupId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postGroupGreetings(client, groupId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/groups/{groupId}/greetings';
  _path = _path.replace('{' + 'groupId' + '}', encodeURIComponent(String(groupId)));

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
 * Creates a Greeting for a User
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postUserGreetings(client, userId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/users/{userId}/greetings';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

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
 * Updates the Greeting with the given GreetingId
 * @param {GenesysPKCEClient} client
 * @param {*} greetingId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putGreeting(client, greetingId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/greetings/{greetingId}';
  _path = _path.replace('{' + 'greetingId' + '}', encodeURIComponent(String(greetingId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update an Organization's DefaultGreetingList
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putGreetingsDefaults(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/greetings/defaults';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Updates the DefaultGreetingList of the specified Group
 * @param {GenesysPKCEClient} client
 * @param {*} groupId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putGroupGreetingsDefaults(client, groupId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/groups/{groupId}/greetings/defaults';
  _path = _path.replace('{' + 'groupId' + '}', encodeURIComponent(String(groupId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Updates the DefaultGreetingList of the specified User
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putUserGreetingsDefaults(client, userId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/users/{userId}/greetings/defaults';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

