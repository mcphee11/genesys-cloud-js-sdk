import { GenesysPKCEClient } from './client.js';

/**
 * Delete category for categoryId
 * @param {GenesysPKCEClient} client
 * @param {*} categoryId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteIntentsCategory(client, categoryId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/intents/categories/{categoryId}';
  _path = _path.replace('{' + 'categoryId' + '}', encodeURIComponent(String(categoryId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete customer intent for customerIntentId
 * @param {GenesysPKCEClient} client
 * @param {*} customerIntentId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteIntentsCustomerintent(client, customerIntentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/intents/customerintents/{customerIntentId}';
  _path = _path.replace('{' + 'customerIntentId' + '}', encodeURIComponent(String(customerIntentId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get customer intent assignments for externalContactId
 * @param {GenesysPKCEClient} client
 * @param {*} externalContactId
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getIntentsAssignmentsExternalcontact(client, externalContactId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, signal } = options || {};
  let _path = '/api/v2/intents/assignments/externalcontacts/{externalContactId}';
  _path = _path.replace('{' + 'externalContactId' + '}', encodeURIComponent(String(externalContactId)));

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
 * Fetches all pages for getIntentsAssignmentsExternalcontact and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} externalContactId
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getIntentsAssignmentsExternalcontactAllPages(client, externalContactId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getIntentsAssignmentsExternalcontact(client, externalContactId, nextOpts);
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
 * Get categories
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, queryValue?: *, signal?: AbortSignal } [options]
 */
export async function getIntentsCategories(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, queryValue, signal } = options || {};
  const _path = '/api/v2/intents/categories';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (queryValue !== undefined && queryValue !== null) {
    _query.set('queryValue', String(queryValue));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getIntentsCategories and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, queryValue?: *, signal?: AbortSignal } [options]
 */
export async function getIntentsCategoriesAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getIntentsCategories(client, nextOpts);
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
 * Get category for categoryId
 * @param {GenesysPKCEClient} client
 * @param {*} categoryId
 * @param { includeUsage?: *, signal?: AbortSignal } [options]
 */
export async function getIntentsCategory(client, categoryId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { includeUsage, signal } = options || {};
  let _path = '/api/v2/intents/categories/{categoryId}';
  _path = _path.replace('{' + 'categoryId' + '}', encodeURIComponent(String(categoryId)));

  const _query = new URLSearchParams();
  if (includeUsage !== undefined && includeUsage !== null) {
    _query.set('includeUsage', String(includeUsage));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get customer intent for customerIntentId
 * @param {GenesysPKCEClient} client
 * @param {*} customerIntentId
 * @param { includeUsage?: *, signal?: AbortSignal } [options]
 */
export async function getIntentsCustomerintent(client, customerIntentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { includeUsage, signal } = options || {};
  let _path = '/api/v2/intents/customerintents/{customerIntentId}';
  _path = _path.replace('{' + 'customerIntentId' + '}', encodeURIComponent(String(customerIntentId)));

  const _query = new URLSearchParams();
  if (includeUsage !== undefined && includeUsage !== null) {
    _query.set('includeUsage', String(includeUsage));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get source intents mapped to a customer intent
 * @param {GenesysPKCEClient} client
 * @param {*} customerIntentId
 * @param { pageSize?: *, pageNumber?: *, queryValue?: *, signal?: AbortSignal } [options]
 */
export async function getIntentsCustomerintentSourceintents(client, customerIntentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, queryValue, signal } = options || {};
  let _path = '/api/v2/intents/customerintents/{customerIntentId}/sourceintents';
  _path = _path.replace('{' + 'customerIntentId' + '}', encodeURIComponent(String(customerIntentId)));

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (queryValue !== undefined && queryValue !== null) {
    _query.set('queryValue', String(queryValue));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getIntentsCustomerintentSourceintents and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} customerIntentId
 * @param { pageSize?: *, pageNumber?: *, queryValue?: *, signal?: AbortSignal } [options]
 */
export async function getIntentsCustomerintentSourceintentsAllPages(client, customerIntentId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getIntentsCustomerintentSourceintents(client, customerIntentId, nextOpts);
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
 * Get customer intents
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, queryValue?: *, categoryId?: *, signal?: AbortSignal } [options]
 */
export async function getIntentsCustomerintents(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, queryValue, categoryId, signal } = options || {};
  const _path = '/api/v2/intents/customerintents';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (queryValue !== undefined && queryValue !== null) {
    _query.set('queryValue', String(queryValue));
  }
  if (categoryId !== undefined && categoryId !== null) {
    _query.set('categoryId', String(categoryId));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getIntentsCustomerintents and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, queryValue?: *, categoryId?: *, signal?: AbortSignal } [options]
 */
export async function getIntentsCustomerintentsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getIntentsCustomerintents(client, nextOpts);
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
 * Get all mapped source intents by type. If no type selected default is type Segment
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, type?: *, sourceId?: *, signal?: AbortSignal } [options]
 */
export async function getIntentsSourceintents(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, type, sourceId, signal } = options || {};
  const _path = '/api/v2/intents/sourceintents';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (type !== undefined && type !== null) {
    _query.set('type', String(type));
  }
  if (sourceId !== undefined && sourceId !== null) {
    _query.set('sourceId', String(sourceId));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getIntentsSourceintents and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, type?: *, sourceId?: *, signal?: AbortSignal } [options]
 */
export async function getIntentsSourceintentsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getIntentsSourceintents(client, nextOpts);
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
 * Patch category for categoryId
 * @param {GenesysPKCEClient} client
 * @param {*} categoryId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchIntentsCategory(client, categoryId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/intents/categories/{categoryId}';
  _path = _path.replace('{' + 'categoryId' + '}', encodeURIComponent(String(categoryId)));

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
 * Patch customer intent for customerIntentId
 * @param {GenesysPKCEClient} client
 * @param {*} customerIntentId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchIntentsCustomerintent(client, customerIntentId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/intents/customerintents/{customerIntentId}';
  _path = _path.replace('{' + 'customerIntentId' + '}', encodeURIComponent(String(customerIntentId)));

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
 * Create customer intent assignment for external contact
 * @param {GenesysPKCEClient} client
 * @param {*} externalContactId
 * @param {*} customerIntentId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postIntentsAssignmentsExternalcontactCustomerintentAssignment(client, externalContactId, customerIntentId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/intents/assignments/externalcontacts/{externalContactId}/customerintents/{customerIntentId}/assignment';
  _path = _path.replace('{' + 'externalContactId' + '}', encodeURIComponent(String(externalContactId)));
  _path = _path.replace('{' + 'customerIntentId' + '}', encodeURIComponent(String(customerIntentId)));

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
 * Create category
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postIntentsCategories(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/intents/categories';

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
 * Bulk add source intents to a customer intent
 * @param {GenesysPKCEClient} client
 * @param {*} customerIntentId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postIntentsCustomerintentSourceintentsBulkAdd(client, customerIntentId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/intents/customerintents/{customerIntentId}/sourceintents/bulk/add';
  _path = _path.replace('{' + 'customerIntentId' + '}', encodeURIComponent(String(customerIntentId)));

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
 * Bulk remove source intents mapped to a customer intent
 * @param {GenesysPKCEClient} client
 * @param {*} customerIntentId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postIntentsCustomerintentSourceintentsBulkRemove(client, customerIntentId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/intents/customerintents/{customerIntentId}/sourceintents/bulk/remove';
  _path = _path.replace('{' + 'customerIntentId' + '}', encodeURIComponent(String(customerIntentId)));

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
 * Create customer intents
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postIntentsCustomerintents(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/intents/customerintents';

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
 * Get customer intents by IDs
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postIntentsCustomerintentsBulkRetrieve(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/intents/customerintents/bulk/retrieve';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

