import { GenesysPKCEClient } from './client.js';

/**
 * Delete an existing response library.
 * 
 * This will remove any responses associated with the library.
 * @param {GenesysPKCEClient} client
 * @param {*} libraryId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteResponsemanagementLibrary(client, libraryId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/responsemanagement/libraries/{libraryId}';
  _path = _path.replace('{' + 'libraryId' + '}', encodeURIComponent(String(libraryId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete an existing response.
 * 
 * This will remove the response from any libraries associated with it.
 * @param {GenesysPKCEClient} client
 * @param {*} responseId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteResponsemanagementResponse(client, responseId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/responsemanagement/responses/{responseId}';
  _path = _path.replace('{' + 'responseId' + '}', encodeURIComponent(String(responseId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete response asset
 * @param {GenesysPKCEClient} client
 * @param {*} responseAssetId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteResponsemanagementResponseasset(client, responseAssetId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/responsemanagement/responseassets/{responseAssetId}';
  _path = _path.replace('{' + 'responseAssetId' + '}', encodeURIComponent(String(responseAssetId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets a list of existing response libraries.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, messagingTemplateFilter?: *, libraryPrefix?: *, signal?: AbortSignal } [options]
 */
export async function getResponsemanagementLibraries(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, messagingTemplateFilter, libraryPrefix, signal } = options || {};
  const _path = '/api/v2/responsemanagement/libraries';

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (messagingTemplateFilter !== undefined && messagingTemplateFilter !== null) {
    _query.set('messagingTemplateFilter', String(messagingTemplateFilter));
  }
  if (libraryPrefix !== undefined && libraryPrefix !== null) {
    _query.set('libraryPrefix', String(libraryPrefix));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getResponsemanagementLibraries and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, messagingTemplateFilter?: *, libraryPrefix?: *, signal?: AbortSignal } [options]
 */
export async function getResponsemanagementLibrariesAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getResponsemanagementLibraries(client, nextOpts);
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
 * Get details about an existing response library.
 * @param {GenesysPKCEClient} client
 * @param {*} libraryId
 * @param { signal?: AbortSignal } [options]
 */
export async function getResponsemanagementLibrariesDivisionview(client, libraryId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/responsemanagement/libraries/divisionviews/{libraryId}';
  _path = _path.replace('{' + 'libraryId' + '}', encodeURIComponent(String(libraryId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets a list of existing response libraries.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, messagingTemplateFilter?: *, libraryPrefix?: *, signal?: AbortSignal } [options]
 */
export async function getResponsemanagementLibrariesDivisionviews(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, messagingTemplateFilter, libraryPrefix, signal } = options || {};
  const _path = '/api/v2/responsemanagement/libraries/divisionviews';

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (messagingTemplateFilter !== undefined && messagingTemplateFilter !== null) {
    _query.set('messagingTemplateFilter', String(messagingTemplateFilter));
  }
  if (libraryPrefix !== undefined && libraryPrefix !== null) {
    _query.set('libraryPrefix', String(libraryPrefix));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getResponsemanagementLibrariesDivisionviews and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, messagingTemplateFilter?: *, libraryPrefix?: *, signal?: AbortSignal } [options]
 */
export async function getResponsemanagementLibrariesDivisionviewsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getResponsemanagementLibrariesDivisionviews(client, nextOpts);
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
 * Get details about an existing response library.
 * @param {GenesysPKCEClient} client
 * @param {*} libraryId
 * @param { signal?: AbortSignal } [options]
 */
export async function getResponsemanagementLibrary(client, libraryId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/responsemanagement/libraries/{libraryId}';
  _path = _path.replace('{' + 'libraryId' + '}', encodeURIComponent(String(libraryId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get details about an existing response.
 * @param {GenesysPKCEClient} client
 * @param {*} responseId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getResponsemanagementResponse(client, responseId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/responsemanagement/responses/{responseId}';
  _path = _path.replace('{' + 'responseId' + '}', encodeURIComponent(String(responseId)));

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
 * Get response asset information
 * @param {GenesysPKCEClient} client
 * @param {*} responseAssetId
 * @param { signal?: AbortSignal } [options]
 */
export async function getResponsemanagementResponseasset(client, responseAssetId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/responsemanagement/responseassets/{responseAssetId}';
  _path = _path.replace('{' + 'responseAssetId' + '}', encodeURIComponent(String(responseAssetId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get response asset upload status
 * @param {GenesysPKCEClient} client
 * @param {*} statusId
 * @param { signal?: AbortSignal } [options]
 */
export async function getResponsemanagementResponseassetsStatusStatusId(client, statusId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/responsemanagement/responseassets/status/{statusId}';
  _path = _path.replace('{' + 'statusId' + '}', encodeURIComponent(String(statusId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets a list of existing responses.
 * @param {GenesysPKCEClient} client
 * @param {*} libraryId
 * @param { pageNumber?: *, pageSize?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getResponsemanagementResponses(client, libraryId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, expand, signal } = options || {};
  const _path = '/api/v2/responsemanagement/responses';

  const _query = new URLSearchParams();
  if (libraryId !== undefined && libraryId !== null) {
    _query.set('libraryId', String(libraryId));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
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
 * Fetches all pages for getResponsemanagementResponses and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} libraryId
 * @param { pageNumber?: *, pageSize?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getResponsemanagementResponsesAllPages(client, libraryId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getResponsemanagementResponses(client, libraryId, nextOpts);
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
 * Get details about an existing response.
 * @param {GenesysPKCEClient} client
 * @param {*} responseId
 * @param { signal?: AbortSignal } [options]
 */
export async function getResponsemanagementResponsesDivisionview(client, responseId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/responsemanagement/responses/divisionviews/{responseId}';
  _path = _path.replace('{' + 'responseId' + '}', encodeURIComponent(String(responseId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Create a response library.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postResponsemanagementLibraries(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/responsemanagement/libraries';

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
 * Get response libraries.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postResponsemanagementLibrariesBulk(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/responsemanagement/libraries/bulk';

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
 * Query libraries using criteria.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function postResponsemanagementLibrariesDivisionviewsQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, signal } = options || {};
  const _path = '/api/v2/responsemanagement/libraries/divisionviews/query';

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

/**
 * Query libraries using criteria. Users can set DivisionId parameter as '*' to fetch libraries that aren't associated with any divisions.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function postResponsemanagementLibrariesQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, signal } = options || {};
  const _path = '/api/v2/responsemanagement/libraries/query';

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

/**
 * Get response assets.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postResponsemanagementResponseassetsBulk(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/responsemanagement/responseassets/bulk';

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
 * Search response assets
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function postResponsemanagementResponseassetsSearch(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  const _path = '/api/v2/responsemanagement/responseassets/search';

  const _query = new URLSearchParams();
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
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
 * Creates pre-signed url for uploading response asset
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postResponsemanagementResponseassetsUploads(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/responsemanagement/responseassets/uploads';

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
 * Create a response.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function postResponsemanagementResponses(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  const _path = '/api/v2/responsemanagement/responses';

  const _query = new URLSearchParams();
  if (expand !== undefined && expand !== null) {
    _query.set('expand', String(expand));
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
 * Query responses
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postResponsemanagementResponsesDivisionviewsQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/responsemanagement/responses/divisionviews/query';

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
 * Query responses
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postResponsemanagementResponsesQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/responsemanagement/responses/query';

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
 * Update an existing response library.
 * 
 * Fields that can be updated: name. The most recent version is required for updates.
 * @param {GenesysPKCEClient} client
 * @param {*} libraryId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putResponsemanagementLibrary(client, libraryId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/responsemanagement/libraries/{libraryId}';
  _path = _path.replace('{' + 'libraryId' + '}', encodeURIComponent(String(libraryId)));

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
 * Update an existing response.
 * 
 * Fields that can be updated: name, libraries, and texts. The most recent version is required for updates.
 * @param {GenesysPKCEClient} client
 * @param {*} responseId
 * @param {*} body
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function putResponsemanagementResponse(client, responseId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/responsemanagement/responses/{responseId}';
  _path = _path.replace('{' + 'responseId' + '}', encodeURIComponent(String(responseId)));

  const _query = new URLSearchParams();
  if (expand !== undefined && expand !== null) {
    _query.set('expand', String(expand));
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
 * Update response asset
 * @param {GenesysPKCEClient} client
 * @param {*} responseAssetId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putResponsemanagementResponseasset(client, responseAssetId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/responsemanagement/responseassets/{responseAssetId}';
  _path = _path.replace('{' + 'responseAssetId' + '}', encodeURIComponent(String(responseAssetId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

