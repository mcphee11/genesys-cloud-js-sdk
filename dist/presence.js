import { GenesysPKCEClient } from './client.js';

/**
 * Delete a Presence Definition
 * @param {GenesysPKCEClient} client
 * @param {*} definitionId
 * @param { signal?: AbortSignal } [options]
 */
export async function deletePresenceDefinition(client, definitionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/presence/definitions/{definitionId}';
  _path = _path.replace('{' + 'definitionId' + '}', encodeURIComponent(String(definitionId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a Presence Source
 * @param {GenesysPKCEClient} client
 * @param {*} sourceId
 * @param { signal?: AbortSignal } [options]
 */
export async function deletePresenceSource(client, sourceId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/presence/sources/{sourceId}';
  _path = _path.replace('{' + 'sourceId' + '}', encodeURIComponent(String(sourceId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a Presence Definition. Apps should migrate to use DELETE /api/v2/presence/definitions/{definitionId} instead
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} presenceId
 * @param { signal?: AbortSignal } [options]
 */
export async function deletePresencedefinition(client, presenceId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/presencedefinitions/{presenceId}';
  _path = _path.replace('{' + 'presenceId' + '}', encodeURIComponent(String(presenceId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a Presence Definition
 * @param {GenesysPKCEClient} client
 * @param {*} definitionId
 * @param { localeCode?: *, signal?: AbortSignal } [options]
 */
export async function getPresenceDefinition(client, definitionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { localeCode, signal } = options || {};
  let _path = '/api/v2/presence/definitions/{definitionId}';
  _path = _path.replace('{' + 'definitionId' + '}', encodeURIComponent(String(definitionId)));

  const _query = new URLSearchParams();
  if (localeCode !== undefined && localeCode !== null) {
    _query.set('localeCode', String(localeCode));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of Presence Definitions. View permission enforcement only applies to presence definitions assigned to a division
 * @param {GenesysPKCEClient} client
 * @param { deactivated?: *, divisionId?: *, localeCode?: *, signal?: AbortSignal } [options]
 */
export async function getPresenceDefinitions(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { deactivated, divisionId, localeCode, signal } = options || {};
  const _path = '/api/v2/presence/definitions';

  const _query = new URLSearchParams();
  if (deactivated !== undefined && deactivated !== null) {
    _query.set('deactivated', String(deactivated));
  }
  if (Array.isArray(divisionId)) {
    for (const item of divisionId) {
      if (item !== undefined && item !== null) _query.append('divisionId', String(item));
    }
  }
  if (localeCode !== undefined && localeCode !== null) {
    _query.set('localeCode', String(localeCode));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the presence settings
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getPresenceSettings(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/presence/settings';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a Presence Source
 * @param {GenesysPKCEClient} client
 * @param {*} sourceId
 * @param { signal?: AbortSignal } [options]
 */
export async function getPresenceSource(client, sourceId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/presence/sources/{sourceId}';
  _path = _path.replace('{' + 'sourceId' + '}', encodeURIComponent(String(sourceId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of Presence Sources
 * @param {GenesysPKCEClient} client
 * @param { deactivated?: *, signal?: AbortSignal } [options]
 */
export async function getPresenceSources(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { deactivated, signal } = options || {};
  const _path = '/api/v2/presence/sources';

  const _query = new URLSearchParams();
  if (deactivated !== undefined && deactivated !== null) {
    _query.set('deactivated', String(deactivated));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a user's Primary Presence Source
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param { signal?: AbortSignal } [options]
 */
export async function getPresenceUserPrimarysource(client, userId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/presence/users/{userId}/primarysource';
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
 * Get a Presence Definition. Apps should migrate to use GET /api/v2/presence/definitions/{definitionId} instead
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} presenceId
 * @param { localeCode?: *, signal?: AbortSignal } [options]
 */
export async function getPresencedefinition(client, presenceId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { localeCode, signal } = options || {};
  let _path = '/api/v2/presencedefinitions/{presenceId}';
  _path = _path.replace('{' + 'presenceId' + '}', encodeURIComponent(String(presenceId)));

  const _query = new URLSearchParams();
  if (localeCode !== undefined && localeCode !== null) {
    _query.set('localeCode', String(localeCode));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get an Organization's list of Presence Definitions. Apps should migrate to use GET /api/v2/presence/definitions instead
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, deleted?: *, localeCode?: *, signal?: AbortSignal } [options]
 */
export async function getPresencedefinitions(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, deleted, localeCode, signal } = options || {};
  const _path = '/api/v2/presencedefinitions';

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (deleted !== undefined && deleted !== null) {
    _query.set('deleted', String(deleted));
  }
  if (localeCode !== undefined && localeCode !== null) {
    _query.set('localeCode', String(localeCode));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getPresencedefinitions and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, deleted?: *, localeCode?: *, signal?: AbortSignal } [options]
 */
export async function getPresencedefinitionsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getPresencedefinitions(client, nextOpts);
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
 * Get the list of SystemPresences
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getSystempresences(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/systempresences';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a user's Presence
 * 
 * Get a user's presence for the specified source that is not specifically listed.  Used to support custom presence sources. This endpoint does not support registered presence sources.
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param {*} sourceId
 * @param { signal?: AbortSignal } [options]
 */
export async function getUserPresence(client, userId, sourceId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/users/{userId}/presences/{sourceId}';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));
  _path = _path.replace('{' + 'sourceId' + '}', encodeURIComponent(String(sourceId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a user's Genesys Cloud presence.
 * 
 * Get the default Genesys Cloud user presence source PURECLOUD
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param { signal?: AbortSignal } [options]
 */
export async function getUserPresencesPurecloud(client, userId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/users/{userId}/presences/purecloud';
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
 * Get bulk user presences for a single presence source
 * @param {GenesysPKCEClient} client
 * @param {*} sourceId
 * @param { id?: *, signal?: AbortSignal } [options]
 */
export async function getUsersPresenceBulk(client, sourceId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { id, signal } = options || {};
  let _path = '/api/v2/users/presences/{sourceId}/bulk';
  _path = _path.replace('{' + 'sourceId' + '}', encodeURIComponent(String(sourceId)));

  const _query = new URLSearchParams();
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) _query.append('id', String(item));
    }
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get bulk user presences for a Genesys Cloud (PURECLOUD) presence source
 * @param {GenesysPKCEClient} client
 * @param { id?: *, signal?: AbortSignal } [options]
 */
export async function getUsersPresencesPurecloudBulk(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { id, signal } = options || {};
  const _path = '/api/v2/users/presences/purecloud/bulk';

  const _query = new URLSearchParams();
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) _query.append('id', String(item));
    }
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Patch a user's Presence
 * 
 * Patch a user's presence for the specified source that is not specifically listed. This endpoint does not support registered presence sources. The presence object can be patched one of three ways. Option 1: Set the 'primary' property to true. This will set the 'source' defined in the path as the user's primary presence source. Option 2: Provide the presenceDefinition value. The 'id' is the only value required within the presenceDefinition. Option 3: Provide the message value. Option 1 can be combined with Option 2 and/or Option 3.
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param {*} sourceId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchUserPresence(client, userId, sourceId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/users/{userId}/presences/{sourceId}';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));
  _path = _path.replace('{' + 'sourceId' + '}', encodeURIComponent(String(sourceId)));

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
 * Patch a Genesys Cloud user's presence
 * 
 * The presence object can be patched one of three ways. Option 1: Set the 'primary' property to true. This will set the PURECLOUD source as the user's primary presence source. Option 2: Provide the presenceDefinition value. The 'id' is the only value required within the presenceDefinition. Option 3: Provide the message value. Option 1 can be combined with Option 2 and/or Option 3.
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchUserPresencesPurecloud(client, userId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/users/{userId}/presences/purecloud';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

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
 * Create a Presence Definition
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postPresenceDefinitions(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/presence/definitions';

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
 * Create a Presence Source
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postPresenceSources(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/presence/sources';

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
 * Create a Presence Definition. Apps should migrate to use POST /api/v2/presence/definitions instead
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postPresencedefinitions(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/presencedefinitions';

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
 * Update a Presence Definition
 * @param {GenesysPKCEClient} client
 * @param {*} definitionId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putPresenceDefinition(client, definitionId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/presence/definitions/{definitionId}';
  _path = _path.replace('{' + 'definitionId' + '}', encodeURIComponent(String(definitionId)));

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
 * Update the presence settings
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putPresenceSettings(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/presence/settings';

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
 * Update a Presence Source
 * @param {GenesysPKCEClient} client
 * @param {*} sourceId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putPresenceSource(client, sourceId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/presence/sources/{sourceId}';
  _path = _path.replace('{' + 'sourceId' + '}', encodeURIComponent(String(sourceId)));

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
 * Update a user's Primary Presence Source
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putPresenceUserPrimarysource(client, userId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/presence/users/{userId}/primarysource';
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

/**
 * Update a Presence Definition. Apps should migrate to use PUT /api/v2/presence/definitions/{definitionId} instead)
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} presenceId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putPresencedefinition(client, presenceId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/presencedefinitions/{presenceId}';
  _path = _path.replace('{' + 'presenceId' + '}', encodeURIComponent(String(presenceId)));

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
 * Update bulk user Presences
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putUsersPresencesBulk(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/users/presences/bulk';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

