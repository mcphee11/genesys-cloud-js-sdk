import { GenesysPKCEClient } from './client.js';

/**
 * Get an existing GDPR request
 * @param {GenesysPKCEClient} client
 * @param {*} requestId
 * @param { signal?: AbortSignal } [options]
 */
export async function getGdprRequest(client, requestId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/gdpr/requests/{requestId}';
  _path = _path.replace('{' + 'requestId' + '}', encodeURIComponent(String(requestId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get all GDPR requests
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getGdprRequests(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, signal } = options || {};
  const _path = '/api/v2/gdpr/requests';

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
 * Fetches all pages for getGdprRequests and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getGdprRequestsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getGdprRequests(client, nextOpts);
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
 * Get GDPR subjects
 * @param {GenesysPKCEClient} client
 * @param {*} searchType
 * @param {*} searchValue
 * @param { signal?: AbortSignal } [options]
 */
export async function getGdprSubjects(client, searchType, searchValue, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/gdpr/subjects';

  const _query = new URLSearchParams();
  if (searchType !== undefined && searchType !== null) {
    _query.set('searchType', String(searchType));
  }
  if (searchValue !== undefined && searchValue !== null) {
    _query.set('searchValue', String(searchValue));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Submit a new GDPR request
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { deleteConfirmed?: *, signal?: AbortSignal } [options]
 */
export async function postGdprRequests(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { deleteConfirmed, signal } = options || {};
  const _path = '/api/v2/gdpr/requests';

  const _query = new URLSearchParams();
  if (deleteConfirmed !== undefined && deleteConfirmed !== null) {
    _query.set('deleteConfirmed', String(deleteConfirmed));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

