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
  let path = '/api/v2/gdpr/requests/{requestId}';
  path = path.replace('{' + 'requestId' + '}', encodeURIComponent(String(requestId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/gdpr/requests';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/gdpr/subjects';

  const query = new URLSearchParams();
  if (searchType !== undefined && searchType !== null) {
    query.set('searchType', String(searchType));
  }
  if (searchValue !== undefined && searchValue !== null) {
    query.set('searchValue', String(searchValue));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/gdpr/requests';

  const query = new URLSearchParams();
  if (deleteConfirmed !== undefined && deleteConfirmed !== null) {
    query.set('deleteConfirmed', String(deleteConfirmed));
  }

  const headers = {};

  return client.request('POST', path, {
    query,
    headers,
    body,
    signal,
  });
}

