import { GenesysPKCEClient } from './client.js';

/**
 * Delete an existing users rule
 * @param {GenesysPKCEClient} client
 * @param {*} ruleId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteUsersRule(client, ruleId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/users/rules/{ruleId}';
  _path = _path.replace('{' + 'ruleId' + '}', encodeURIComponent(String(ruleId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a users rule
 * @param {GenesysPKCEClient} client
 * @param {*} ruleId
 * @param { signal?: AbortSignal } [options]
 */
export async function getUsersRule(client, ruleId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/users/rules/{ruleId}';
  _path = _path.replace('{' + 'ruleId' + '}', encodeURIComponent(String(ruleId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get dependent of a users rule
 * @param {GenesysPKCEClient} client
 * @param {*} ruleId
 * @param {*} ruleType
 * @param {*} typeId
 * @param { signal?: AbortSignal } [options]
 */
export async function getUsersRuleDependentTypeId(client, ruleId, ruleType, typeId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/users/rules/{ruleId}/dependents/{ruleType}/{typeId}';
  _path = _path.replace('{' + 'ruleId' + '}', encodeURIComponent(String(ruleId)));
  _path = _path.replace('{' + 'ruleType' + '}', encodeURIComponent(String(ruleType)));
  _path = _path.replace('{' + 'typeId' + '}', encodeURIComponent(String(typeId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get dependents for a users rule
 * @param {GenesysPKCEClient} client
 * @param {*} ruleId
 * @param { pageSize?: *, pageNumber?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getUsersRuleDependents(client, ruleId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortOrder, signal } = options || {};
  let _path = '/api/v2/users/rules/{ruleId}/dependents';
  _path = _path.replace('{' + 'ruleId' + '}', encodeURIComponent(String(ruleId)));

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getUsersRuleDependents and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} ruleId
 * @param { pageSize?: *, pageNumber?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getUsersRuleDependentsAllPages(client, ruleId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getUsersRuleDependents(client, ruleId, nextOpts);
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
 * Get the list of users rules
 * @param {GenesysPKCEClient} client
 * @param {*} types
 * @param { pageNumber?: *, pageSize?: *, expand?: *, enabled?: *, searchTerm?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getUsersRules(client, types, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, expand, enabled, searchTerm, sortOrder, signal } = options || {};
  const _path = '/api/v2/users/rules';

  const _query = new URLSearchParams();
  if (Array.isArray(types)) {
    for (const item of types) {
      if (item !== undefined && item !== null) _query.append('types', String(item));
    }
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }
  if (enabled !== undefined && enabled !== null) {
    _query.set('enabled', String(enabled));
  }
  if (searchTerm !== undefined && searchTerm !== null) {
    _query.set('searchTerm', String(searchTerm));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getUsersRules and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} types
 * @param { pageNumber?: *, pageSize?: *, expand?: *, enabled?: *, searchTerm?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getUsersRulesAllPages(client, types, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getUsersRules(client, types, nextOpts);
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
 * Get the settings for a specific users rule type
 * @param {GenesysPKCEClient} client
 * @param {*} ruleType
 * @param { signal?: AbortSignal } [options]
 */
export async function getUsersRulesSetting(client, ruleType, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/users/rules/settings/{ruleType}';
  _path = _path.replace('{' + 'ruleType' + '}', encodeURIComponent(String(ruleType)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Update an existing users rule
 * 
 * This will update an existing users rule with the specified fields.
 * @param {GenesysPKCEClient} client
 * @param {*} ruleId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchUsersRule(client, ruleId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/users/rules/{ruleId}';
  _path = _path.replace('{' + 'ruleId' + '}', encodeURIComponent(String(ruleId)));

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
 * Create a new rule
 * 
 * This will create a new rule with the specified fields.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postUsersRules(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/users/rules';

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
 * Query the result of a users rule
 * 
 * This will query the result of a rule.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function postUsersRulesQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, signal } = options || {};
  const _path = '/api/v2/users/rules/query';

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

