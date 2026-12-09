import { GenesysPKCEClient } from './client.js';

/**
 * Delete the default search criteria for an itemType.
 * @param {GenesysPKCEClient} client
 * @param {*} itemType
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteAuthorizationCustomattributesItemtype(client, itemType, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/authorization/customattributes/itemtypes/{itemType}';
  _path = _path.replace('{' + 'itemType' + '}', encodeURIComponent(String(itemType)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a division.
 * @param {GenesysPKCEClient} client
 * @param {*} divisionId
 * @param { force?: *, signal?: AbortSignal } [options]
 */
export async function deleteAuthorizationDivision(client, divisionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { force, signal } = options || {};
  let _path = '/api/v2/authorization/divisions/{divisionId}';
  _path = _path.replace('{' + 'divisionId' + '}', encodeURIComponent(String(divisionId)));

  const _query = new URLSearchParams();
  if (force !== undefined && force !== null) {
    _query.set('force', String(force));
  }

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete an access control policy
 * @param {GenesysPKCEClient} client
 * @param {*} targetName
 * @param {*} subjectId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteAuthorizationPoliciesTargetSubjectSubjectId(client, targetName, subjectId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/authorization/policies/targets/{targetName}/subject/{subjectId}';
  _path = _path.replace('{' + 'targetName' + '}', encodeURIComponent(String(targetName)));
  _path = _path.replace('{' + 'subjectId' + '}', encodeURIComponent(String(subjectId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete an organization role.
 * @param {GenesysPKCEClient} client
 * @param {*} roleId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteAuthorizationRole(client, roleId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/authorization/roles/{roleId}';
  _path = _path.replace('{' + 'roleId' + '}', encodeURIComponent(String(roleId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a grant of a role in a division
 * @param {GenesysPKCEClient} client
 * @param {*} subjectId
 * @param {*} divisionId
 * @param {*} roleId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteAuthorizationSubjectDivisionRole(client, subjectId, divisionId, roleId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/authorization/subjects/{subjectId}/divisions/{divisionId}/roles/{roleId}';
  _path = _path.replace('{' + 'subjectId' + '}', encodeURIComponent(String(subjectId)));
  _path = _path.replace('{' + 'divisionId' + '}', encodeURIComponent(String(divisionId)));
  _path = _path.replace('{' + 'roleId' + '}', encodeURIComponent(String(roleId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the default search criteria for an itemType.
 * @param {GenesysPKCEClient} client
 * @param {*} itemType
 * @param { signal?: AbortSignal } [options]
 */
export async function getAuthorizationCustomattributesItemtype(client, itemType, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/authorization/customattributes/itemtypes/{itemType}';
  _path = _path.replace('{' + 'itemType' + '}', encodeURIComponent(String(itemType)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Returns an authorization division.
 * @param {GenesysPKCEClient} client
 * @param {*} divisionId
 * @param { objectCount?: *, signal?: AbortSignal } [options]
 */
export async function getAuthorizationDivision(client, divisionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { objectCount, signal } = options || {};
  let _path = '/api/v2/authorization/divisions/{divisionId}';
  _path = _path.replace('{' + 'divisionId' + '}', encodeURIComponent(String(divisionId)));

  const _query = new URLSearchParams();
  if (objectCount !== undefined && objectCount !== null) {
    _query.set('objectCount', String(objectCount));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets all grants for a given division.
 * 
 * Returns all grants assigned to a given division. Maximum page size is 500.
 * @param {GenesysPKCEClient} client
 * @param {*} divisionId
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getAuthorizationDivisionGrants(client, divisionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, signal } = options || {};
  let _path = '/api/v2/authorization/divisions/{divisionId}/grants';
  _path = _path.replace('{' + 'divisionId' + '}', encodeURIComponent(String(divisionId)));

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getAuthorizationDivisionGrants and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} divisionId
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getAuthorizationDivisionGrantsAllPages(client, divisionId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getAuthorizationDivisionGrants(client, divisionId, nextOpts);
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
 * Retrieve a list of all divisions defined for the organization
 * 
 * Request specific divisions by id using a query param "id", e.g.
 * ?id=5f777167-63be-4c24-ad41-374155d9e28b&id=72e9fb25-c484-488d-9312-7acba82435b3
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, expand?: *, nextPage?: *, previousPage?: *, objectCount?: *, id?: *, name?: *, signal?: AbortSignal } [options]
 */
export async function getAuthorizationDivisions(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortBy, expand, nextPage, previousPage, objectCount, id, name, signal } = options || {};
  const _path = '/api/v2/authorization/divisions';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }
  if (nextPage !== undefined && nextPage !== null) {
    _query.set('nextPage', String(nextPage));
  }
  if (previousPage !== undefined && previousPage !== null) {
    _query.set('previousPage', String(previousPage));
  }
  if (objectCount !== undefined && objectCount !== null) {
    _query.set('objectCount', String(objectCount));
  }
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) _query.append('id', String(item));
    }
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getAuthorizationDivisions and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, expand?: *, nextPage?: *, previousPage?: *, objectCount?: *, id?: *, name?: *, signal?: AbortSignal } [options]
 */
export async function getAuthorizationDivisionsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getAuthorizationDivisions(client, nextOpts);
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
 * Get a list of soft deleted divisions for the org
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getAuthorizationDivisionsDeleted(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, signal } = options || {};
  const _path = '/api/v2/authorization/divisions/deleted';

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getAuthorizationDivisionsDeleted and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getAuthorizationDivisionsDeletedAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getAuthorizationDivisionsDeleted(client, nextOpts);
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
 * Retrieve the home division for the organization.
 * 
 * Will not include object counts.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getAuthorizationDivisionsHome(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/authorization/divisions/home';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Returns the maximum allowed number of divisions.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getAuthorizationDivisionsLimit(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/authorization/divisions/limit';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Retrieve a list of all divisions defined for the organization with cursor
 * 
 * Use "after" and "before" param to fetch next/previous page}
 * @param {GenesysPKCEClient} client
 * @param { before?: *, after?: *, pageSize?: *, id?: *, name?: *, signal?: AbortSignal } [options]
 */
export async function getAuthorizationDivisionsQuery(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { before, after, pageSize, id, name, signal } = options || {};
  const _path = '/api/v2/authorization/divisions/query';

  const _query = new URLSearchParams();
  if (before !== undefined && before !== null) {
    _query.set('before', String(before));
  }
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) _query.append('id', String(item));
    }
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Returns which divisions the current user has the given permission in.
 * 
 * This route is deprecated, use authorization/divisionspermitted/paged/me instead.
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} permission
 * @param { name?: *, signal?: AbortSignal } [options]
 */
export async function getAuthorizationDivisionspermittedMe(client, permission, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { name, signal } = options || {};
  const _path = '/api/v2/authorization/divisionspermitted/me';

  const _query = new URLSearchParams();
  if (permission !== undefined && permission !== null) {
    _query.set('permission', String(permission));
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Returns which divisions the current user has the given permission in.
 * @param {GenesysPKCEClient} client
 * @param {*} permission
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getAuthorizationDivisionspermittedPagedMe(client, permission, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, signal } = options || {};
  const _path = '/api/v2/authorization/divisionspermitted/paged/me';

  const _query = new URLSearchParams();
  if (permission !== undefined && permission !== null) {
    _query.set('permission', String(permission));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getAuthorizationDivisionspermittedPagedMe and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} permission
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getAuthorizationDivisionspermittedPagedMeAllPages(client, permission, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getAuthorizationDivisionspermittedPagedMe(client, permission, nextOpts);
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
 * Returns which divisions the specified user has the given permission in.
 * 
 * This route is deprecated, use authorization/divisionspermitted/paged/me instead.
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} subjectId
 * @param {*} permission
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getAuthorizationDivisionspermittedPagedSubjectId(client, subjectId, permission, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, signal } = options || {};
  let _path = '/api/v2/authorization/divisionspermitted/paged/{subjectId}';
  _path = _path.replace('{' + 'subjectId' + '}', encodeURIComponent(String(subjectId)));

  const _query = new URLSearchParams();
  if (permission !== undefined && permission !== null) {
    _query.set('permission', String(permission));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getAuthorizationDivisionspermittedPagedSubjectId and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} subjectId
 * @param {*} permission
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getAuthorizationDivisionspermittedPagedSubjectIdAllPages(client, subjectId, permission, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getAuthorizationDivisionspermittedPagedSubjectId(client, subjectId, permission, nextOpts);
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
 * Get all permissions.
 * 
 * Retrieve a list of all permission defined in the system.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, queryType?: *, query?: *, signal?: AbortSignal } [options]
 */
export async function getAuthorizationPermissions(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, queryType, query, signal } = options || {};
  const _path = '/api/v2/authorization/permissions';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (queryType !== undefined && queryType !== null) {
    _query.set('queryType', String(queryType));
  }
  if (query !== undefined && query !== null) {
    _query.set('query', String(query));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getAuthorizationPermissions and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, queryType?: *, query?: *, signal?: AbortSignal } [options]
 */
export async function getAuthorizationPermissionsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getAuthorizationPermissions(client, nextOpts);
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
 * Get a page of access policies for an organization
 * @param {GenesysPKCEClient} client
 * @param { after?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getAuthorizationPolicies(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { after, pageSize, signal } = options || {};
  const _path = '/api/v2/authorization/policies';

  const _query = new URLSearchParams();
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a page of access policies for a given subject
 * @param {GenesysPKCEClient} client
 * @param {*} subjectId
 * @param { after?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getAuthorizationPoliciesSubjectSubjectId(client, subjectId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { after, pageSize, signal } = options || {};
  let _path = '/api/v2/authorization/policies/subject/{subjectId}';
  _path = _path.replace('{' + 'subjectId' + '}', encodeURIComponent(String(subjectId)));

  const _query = new URLSearchParams();
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a page of access policies for a given policy target
 * @param {GenesysPKCEClient} client
 * @param {*} targetName
 * @param { after?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getAuthorizationPoliciesTarget(client, targetName, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { after, pageSize, signal } = options || {};
  let _path = '/api/v2/authorization/policies/targets/{targetName}';
  _path = _path.replace('{' + 'targetName' + '}', encodeURIComponent(String(targetName)));

  const _query = new URLSearchParams();
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get an access control policy for a specified resource target and subject
 * @param {GenesysPKCEClient} client
 * @param {*} targetName
 * @param {*} subjectId
 * @param { signal?: AbortSignal } [options]
 */
export async function getAuthorizationPoliciesTargetSubjectSubjectId(client, targetName, subjectId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/authorization/policies/targets/{targetName}/subject/{subjectId}';
  _path = _path.replace('{' + 'targetName' + '}', encodeURIComponent(String(targetName)));
  _path = _path.replace('{' + 'subjectId' + '}', encodeURIComponent(String(subjectId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a map of policy targets to valid attributes for those targets
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getAuthorizationPoliciesTargets(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/authorization/policies/targets';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get an access control policy with the specified policy ID
 * @param {GenesysPKCEClient} client
 * @param {*} policyId
 * @param { signal?: AbortSignal } [options]
 */
export async function getAuthorizationPolicy(client, policyId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/authorization/policies/{policyId}';
  _path = _path.replace('{' + 'policyId' + '}', encodeURIComponent(String(policyId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the list of attributes used to evaluate an access control policy with the specified policy ID
 * @param {GenesysPKCEClient} client
 * @param {*} policyId
 * @param { signal?: AbortSignal } [options]
 */
export async function getAuthorizationPolicyAttributes(client, policyId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/authorization/policies/{policyId}/attributes';
  _path = _path.replace('{' + 'policyId' + '}', encodeURIComponent(String(policyId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the list of enabled products
 * 
 * Gets the list of enabled products. Some example product names are: collaborateFree, collaboratePro, communicate, and engage.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getAuthorizationProducts(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/authorization/products';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a single organization role.
 * 
 * Get the organization role specified by its ID.
 * @param {GenesysPKCEClient} client
 * @param {*} roleId
 * @param { userCount?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getAuthorizationRole(client, roleId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { userCount, expand, signal } = options || {};
  let _path = '/api/v2/authorization/roles/{roleId}';
  _path = _path.replace('{' + 'roleId' + '}', encodeURIComponent(String(roleId)));

  const _query = new URLSearchParams();
  if (userCount !== undefined && userCount !== null) {
    _query.set('userCount', String(userCount));
  }
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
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
 * Get an org role to default role comparison
 * 
 * Compares any organization role to a default role id and show differences
 * @param {GenesysPKCEClient} client
 * @param {*} leftRoleId
 * @param {*} rightRoleId
 * @param { signal?: AbortSignal } [options]
 */
export async function getAuthorizationRoleComparedefaultRightRoleId(client, leftRoleId, rightRoleId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/authorization/roles/{leftRoleId}/comparedefault/{rightRoleId}';
  _path = _path.replace('{' + 'leftRoleId' + '}', encodeURIComponent(String(leftRoleId)));
  _path = _path.replace('{' + 'rightRoleId' + '}', encodeURIComponent(String(rightRoleId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the subjects' granted divisions in the specified role.
 * 
 * Includes the divisions for which the subject has a grant.
 * @param {GenesysPKCEClient} client
 * @param {*} roleId
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, expand?: *, nextPage?: *, previousPage?: *, signal?: AbortSignal } [options]
 */
export async function getAuthorizationRoleSubjectgrants(client, roleId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortBy, expand, nextPage, previousPage, signal } = options || {};
  let _path = '/api/v2/authorization/roles/{roleId}/subjectgrants';
  _path = _path.replace('{' + 'roleId' + '}', encodeURIComponent(String(roleId)));

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }
  if (nextPage !== undefined && nextPage !== null) {
    _query.set('nextPage', String(nextPage));
  }
  if (previousPage !== undefined && previousPage !== null) {
    _query.set('previousPage', String(previousPage));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getAuthorizationRoleSubjectgrants and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} roleId
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, expand?: *, nextPage?: *, previousPage?: *, signal?: AbortSignal } [options]
 */
export async function getAuthorizationRoleSubjectgrantsAllPages(client, roleId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getAuthorizationRoleSubjectgrants(client, roleId, nextOpts);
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
 * Get a list of the users in a specified role.
 * 
 * Get an array of the UUIDs of the users in the specified role.
 * @param {GenesysPKCEClient} client
 * @param {*} roleId
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getAuthorizationRoleUsers(client, roleId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, signal } = options || {};
  let _path = '/api/v2/authorization/roles/{roleId}/users';
  _path = _path.replace('{' + 'roleId' + '}', encodeURIComponent(String(roleId)));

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
 * Fetches all pages for getAuthorizationRoleUsers and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} roleId
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getAuthorizationRoleUsersAllPages(client, roleId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getAuthorizationRoleUsers(client, roleId, nextOpts);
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
 * Retrieve a list of all roles defined for the organization
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, expand?: *, nextPage?: *, previousPage?: *, name?: *, permission?: *, defaultRoleId?: *, userCount?: *, id?: *, signal?: AbortSignal } [options]
 */
export async function getAuthorizationRoles(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortBy, expand, nextPage, previousPage, name, permission, defaultRoleId, userCount, id, signal } = options || {};
  const _path = '/api/v2/authorization/roles';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }
  if (nextPage !== undefined && nextPage !== null) {
    _query.set('nextPage', String(nextPage));
  }
  if (previousPage !== undefined && previousPage !== null) {
    _query.set('previousPage', String(previousPage));
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (Array.isArray(permission)) {
    for (const item of permission) {
      if (item !== undefined && item !== null) _query.append('permission', String(item));
    }
  }
  if (Array.isArray(defaultRoleId)) {
    for (const item of defaultRoleId) {
      if (item !== undefined && item !== null) _query.append('defaultRoleId', String(item));
    }
  }
  if (userCount !== undefined && userCount !== null) {
    _query.set('userCount', String(userCount));
  }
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
 * Fetches all pages for getAuthorizationRoles and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, expand?: *, nextPage?: *, previousPage?: *, name?: *, permission?: *, defaultRoleId?: *, userCount?: *, id?: *, signal?: AbortSignal } [options]
 */
export async function getAuthorizationRolesAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getAuthorizationRoles(client, nextOpts);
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
 * Get authorization role settings
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getAuthorizationRolesSettings(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/authorization/roles/settings';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get authorization settings
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getAuthorizationSettings(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/authorization/settings';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Returns a listing of roles and permissions for a user.
 * @param {GenesysPKCEClient} client
 * @param {*} subjectId
 * @param { includeDuplicates?: *, includeFullRoles?: *, signal?: AbortSignal } [options]
 */
export async function getAuthorizationSubject(client, subjectId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { includeDuplicates, includeFullRoles, signal } = options || {};
  let _path = '/api/v2/authorization/subjects/{subjectId}';
  _path = _path.replace('{' + 'subjectId' + '}', encodeURIComponent(String(subjectId)));

  const _query = new URLSearchParams();
  if (includeDuplicates !== undefined && includeDuplicates !== null) {
    _query.set('includeDuplicates', String(includeDuplicates));
  }
  if (includeFullRoles !== undefined && includeFullRoles !== null) {
    _query.set('includeFullRoles', String(includeFullRoles));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Returns a listing of roles and permissions for the currently authenticated user.
 * @param {GenesysPKCEClient} client
 * @param { includeDuplicates?: *, includeFullRoles?: *, signal?: AbortSignal } [options]
 */
export async function getAuthorizationSubjectsMe(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { includeDuplicates, includeFullRoles, signal } = options || {};
  const _path = '/api/v2/authorization/subjects/me';

  const _query = new URLSearchParams();
  if (includeDuplicates !== undefined && includeDuplicates !== null) {
    _query.set('includeDuplicates', String(includeDuplicates));
  }
  if (includeFullRoles !== undefined && includeFullRoles !== null) {
    _query.set('includeFullRoles', String(includeFullRoles));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the count of roles granted to a list of subjects
 * @param {GenesysPKCEClient} client
 * @param { id?: *, signal?: AbortSignal } [options]
 */
export async function getAuthorizationSubjectsRolecounts(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { id, signal } = options || {};
  const _path = '/api/v2/authorization/subjects/rolecounts';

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
 * Returns a listing of roles and permissions for a user.
 * @param {GenesysPKCEClient} client
 * @param {*} subjectId
 * @param { signal?: AbortSignal } [options]
 */
export async function getUserRoles(client, subjectId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/users/{subjectId}/roles';
  _path = _path.replace('{' + 'subjectId' + '}', encodeURIComponent(String(subjectId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Patch Organization Role for needsUpdate Field
 * @param {GenesysPKCEClient} client
 * @param {*} roleId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchAuthorizationRole(client, roleId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/authorization/roles/{roleId}';
  _path = _path.replace('{' + 'roleId' + '}', encodeURIComponent(String(roleId)));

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
 * Change authorization settings
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchAuthorizationSettings(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/authorization/settings';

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
 * Add a new default search criteria for an itemType.
 * @param {GenesysPKCEClient} client
 * @param {*} itemType
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAuthorizationCustomattributesItemtype(client, itemType, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/authorization/customattributes/itemtypes/{itemType}';
  _path = _path.replace('{' + 'itemType' + '}', encodeURIComponent(String(itemType)));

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
 * Assign a list of objects to a division
 * 
 * Set the division of a specified list of objects. The objects must all be of the same type, one of:
 * CAMPAIGN, MANAGEMENTUNIT, FLOW, QUEUE, DATATABLES or USER.
 * The body of the request is a list of object IDs, which are expected to be
 * GUIDs, e.g. ["206ce31f-61ec-40ed-a8b1-be6f06303998","250a754e-f5e4-4f51-800f-a92f09d3bf8c"]
 * @param {GenesysPKCEClient} client
 * @param {*} divisionId
 * @param {*} objectType
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAuthorizationDivisionObject(client, divisionId, objectType, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/authorization/divisions/{divisionId}/objects/{objectType}';
  _path = _path.replace('{' + 'divisionId' + '}', encodeURIComponent(String(divisionId)));
  _path = _path.replace('{' + 'objectType' + '}', encodeURIComponent(String(objectType)));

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
 * Recreate a previously deleted division.
 * @param {GenesysPKCEClient} client
 * @param {*} divisionId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAuthorizationDivisionRestore(client, divisionId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/authorization/divisions/{divisionId}/restore';
  _path = _path.replace('{' + 'divisionId' + '}', encodeURIComponent(String(divisionId)));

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
 * Create a division.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAuthorizationDivisions(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/authorization/divisions';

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
 * Add an access control policy for a specified resource target and subject
 * @param {GenesysPKCEClient} client
 * @param {*} targetName
 * @param {*} body
 * @param { skipLockoutCheck?: *, signal?: AbortSignal } [options]
 */
export async function postAuthorizationPoliciesTarget(client, targetName, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { skipLockoutCheck, signal } = options || {};
  let _path = '/api/v2/authorization/policies/targets/{targetName}';
  _path = _path.replace('{' + 'targetName' + '}', encodeURIComponent(String(targetName)));

  const _query = new URLSearchParams();
  if (skipLockoutCheck !== undefined && skipLockoutCheck !== null) {
    _query.set('skipLockoutCheck', String(skipLockoutCheck));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Validate the conditions and attributes of an access control policy for a specified resource target
 * @param {GenesysPKCEClient} client
 * @param {*} targetName
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAuthorizationPoliciesTargetValidate(client, targetName, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/authorization/policies/targets/{targetName}/validate';
  _path = _path.replace('{' + 'targetName' + '}', encodeURIComponent(String(targetName)));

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
 * Simulate a request and evaluate the specified policy ID against the provided values
 * @param {GenesysPKCEClient} client
 * @param {*} policyId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAuthorizationPolicySimulate(client, policyId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/authorization/policies/{policyId}/simulate';
  _path = _path.replace('{' + 'policyId' + '}', encodeURIComponent(String(policyId)));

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
 * Bulk-grant subjects and divisions with an organization role.
 * @param {GenesysPKCEClient} client
 * @param {*} roleId
 * @param {*} body
 * @param { subjectType?: *, signal?: AbortSignal } [options]
 */
export async function postAuthorizationRole(client, roleId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { subjectType, signal } = options || {};
  let _path = '/api/v2/authorization/roles/{roleId}';
  _path = _path.replace('{' + 'roleId' + '}', encodeURIComponent(String(roleId)));

  const _query = new URLSearchParams();
  if (subjectType !== undefined && subjectType !== null) {
    _query.set('subjectType', String(subjectType));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Get an unsaved org role to default role comparison
 * 
 * Allows users to compare their existing roles in an unsaved state to its default role
 * @param {GenesysPKCEClient} client
 * @param {*} leftRoleId
 * @param {*} rightRoleId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAuthorizationRoleComparedefaultRightRoleId(client, leftRoleId, rightRoleId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/authorization/roles/{leftRoleId}/comparedefault/{rightRoleId}';
  _path = _path.replace('{' + 'leftRoleId' + '}', encodeURIComponent(String(leftRoleId)));
  _path = _path.replace('{' + 'rightRoleId' + '}', encodeURIComponent(String(rightRoleId)));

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
 * Create an organization role.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAuthorizationRoles(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/authorization/roles';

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
 * Restores all default roles
 * 
 * This endpoint serves several purposes. 1. It provides the org with default roles. This is important for default roles that will be added after go-live (they can retroactively add the new default-role). Note: When not using a query param of force=true, it only adds the default roles not configured for the org; it does not overwrite roles. 2. Using the query param force=true, you can restore all default roles. Note: This does not have an effect on custom roles.
 * @param {GenesysPKCEClient} client
 * @param { force?: *, signal?: AbortSignal } [options]
 */
export async function postAuthorizationRolesDefault(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { force, signal } = options || {};
  const _path = '/api/v2/authorization/roles/default';

  const _query = new URLSearchParams();
  if (force !== undefined && force !== null) {
    _query.set('force', String(force));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Bulk-grant roles and divisions to a subject.
 * @param {GenesysPKCEClient} client
 * @param {*} subjectId
 * @param {*} body
 * @param { subjectType?: *, signal?: AbortSignal } [options]
 */
export async function postAuthorizationSubjectBulkadd(client, subjectId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { subjectType, signal } = options || {};
  let _path = '/api/v2/authorization/subjects/{subjectId}/bulkadd';
  _path = _path.replace('{' + 'subjectId' + '}', encodeURIComponent(String(subjectId)));

  const _query = new URLSearchParams();
  if (subjectType !== undefined && subjectType !== null) {
    _query.set('subjectType', String(subjectType));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Bulk-remove grants from a subject.
 * @param {GenesysPKCEClient} client
 * @param {*} subjectId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAuthorizationSubjectBulkremove(client, subjectId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/authorization/subjects/{subjectId}/bulkremove';
  _path = _path.replace('{' + 'subjectId' + '}', encodeURIComponent(String(subjectId)));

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
 * Replace subject's roles and divisions with the exact list supplied in the request.
 * 
 * This operation will not remove grants that are inherited from group membership. It will only set the grants directly applied to the subject.
 * @param {GenesysPKCEClient} client
 * @param {*} subjectId
 * @param {*} body
 * @param { subjectType?: *, signal?: AbortSignal } [options]
 */
export async function postAuthorizationSubjectBulkreplace(client, subjectId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { subjectType, signal } = options || {};
  let _path = '/api/v2/authorization/subjects/{subjectId}/bulkreplace';
  _path = _path.replace('{' + 'subjectId' + '}', encodeURIComponent(String(subjectId)));

  const _query = new URLSearchParams();
  if (subjectType !== undefined && subjectType !== null) {
    _query.set('subjectType', String(subjectType));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Make a grant of a role in a division
 * @param {GenesysPKCEClient} client
 * @param {*} subjectId
 * @param {*} divisionId
 * @param {*} roleId
 * @param { subjectType?: *, signal?: AbortSignal } [options]
 */
export async function postAuthorizationSubjectDivisionRole(client, subjectId, divisionId, roleId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { subjectType, signal } = options || {};
  let _path = '/api/v2/authorization/subjects/{subjectId}/divisions/{divisionId}/roles/{roleId}';
  _path = _path.replace('{' + 'subjectId' + '}', encodeURIComponent(String(subjectId)));
  _path = _path.replace('{' + 'divisionId' + '}', encodeURIComponent(String(divisionId)));
  _path = _path.replace('{' + 'roleId' + '}', encodeURIComponent(String(roleId)));

  const _query = new URLSearchParams();
  if (subjectType !== undefined && subjectType !== null) {
    _query.set('subjectType', String(subjectType));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets all divisions for a particular user in an org.
 * @param {GenesysPKCEClient} client
 * @param {*} subjectId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAuthorizationSubjectDivisionsQuery(client, subjectId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/authorization/subjects/{subjectId}/divisions/query';
  _path = _path.replace('{' + 'subjectId' + '}', encodeURIComponent(String(subjectId)));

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
 * Update a division.
 * @param {GenesysPKCEClient} client
 * @param {*} divisionId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putAuthorizationDivision(client, divisionId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/authorization/divisions/{divisionId}';
  _path = _path.replace('{' + 'divisionId' + '}', encodeURIComponent(String(divisionId)));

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
 * Add an access control policy for a specified resource target and subject, overwriting any existing policy
 * @param {GenesysPKCEClient} client
 * @param {*} targetName
 * @param {*} body
 * @param { skipLockoutCheck?: *, signal?: AbortSignal } [options]
 */
export async function putAuthorizationPoliciesTarget(client, targetName, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { skipLockoutCheck, signal } = options || {};
  let _path = '/api/v2/authorization/policies/targets/{targetName}';
  _path = _path.replace('{' + 'targetName' + '}', encodeURIComponent(String(targetName)));

  const _query = new URLSearchParams();
  if (skipLockoutCheck !== undefined && skipLockoutCheck !== null) {
    _query.set('skipLockoutCheck', String(skipLockoutCheck));
  }

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update an access control policy with a given ID
 * @param {GenesysPKCEClient} client
 * @param {*} policyId
 * @param {*} body
 * @param { skipLockoutCheck?: *, signal?: AbortSignal } [options]
 */
export async function putAuthorizationPolicy(client, policyId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { skipLockoutCheck, signal } = options || {};
  let _path = '/api/v2/authorization/policies/{policyId}';
  _path = _path.replace('{' + 'policyId' + '}', encodeURIComponent(String(policyId)));

  const _query = new URLSearchParams();
  if (skipLockoutCheck !== undefined && skipLockoutCheck !== null) {
    _query.set('skipLockoutCheck', String(skipLockoutCheck));
  }

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update an organization role.
 * 
 * Update
 * @param {GenesysPKCEClient} client
 * @param {*} roleId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putAuthorizationRole(client, roleId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/authorization/roles/{roleId}';
  _path = _path.replace('{' + 'roleId' + '}', encodeURIComponent(String(roleId)));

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
 * Sets the users for the role
 * @param {GenesysPKCEClient} client
 * @param {*} roleId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putAuthorizationRoleUsersAdd(client, roleId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/authorization/roles/{roleId}/users/add';
  _path = _path.replace('{' + 'roleId' + '}', encodeURIComponent(String(roleId)));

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
 * Removes the users from the role
 * @param {GenesysPKCEClient} client
 * @param {*} roleId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putAuthorizationRoleUsersRemove(client, roleId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/authorization/roles/{roleId}/users/remove';
  _path = _path.replace('{' + 'roleId' + '}', encodeURIComponent(String(roleId)));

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
 * Restore specified default roles
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putAuthorizationRolesDefault(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/authorization/roles/default';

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
 * Change authorization role settings
 * 
 * Change role settings
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putAuthorizationRolesSettings(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/authorization/roles/settings';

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
 * Sets the user's roles
 * @param {GenesysPKCEClient} client
 * @param {*} subjectId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putUserRoles(client, subjectId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/users/{subjectId}/roles';
  _path = _path.replace('{' + 'subjectId' + '}', encodeURIComponent(String(subjectId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

