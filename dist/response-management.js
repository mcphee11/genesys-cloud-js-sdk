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
  let path = '/api/v2/responsemanagement/libraries/{libraryId}';
  path = path.replace('{' + 'libraryId' + '}', encodeURIComponent(String(libraryId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/responsemanagement/responses/{responseId}';
  path = path.replace('{' + 'responseId' + '}', encodeURIComponent(String(responseId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/responsemanagement/responseassets/{responseAssetId}';
  path = path.replace('{' + 'responseAssetId' + '}', encodeURIComponent(String(responseAssetId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  const path = '/api/v2/responsemanagement/libraries';

  const query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (messagingTemplateFilter !== undefined && messagingTemplateFilter !== null) {
    query.set('messagingTemplateFilter', String(messagingTemplateFilter));
  }
  if (libraryPrefix !== undefined && libraryPrefix !== null) {
    query.set('libraryPrefix', String(libraryPrefix));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/responsemanagement/libraries/divisionviews/{libraryId}';
  path = path.replace('{' + 'libraryId' + '}', encodeURIComponent(String(libraryId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/responsemanagement/libraries/divisionviews';

  const query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (messagingTemplateFilter !== undefined && messagingTemplateFilter !== null) {
    query.set('messagingTemplateFilter', String(messagingTemplateFilter));
  }
  if (libraryPrefix !== undefined && libraryPrefix !== null) {
    query.set('libraryPrefix', String(libraryPrefix));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/responsemanagement/libraries/{libraryId}';
  path = path.replace('{' + 'libraryId' + '}', encodeURIComponent(String(libraryId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/responsemanagement/responses/{responseId}';
  path = path.replace('{' + 'responseId' + '}', encodeURIComponent(String(responseId)));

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
  let path = '/api/v2/responsemanagement/responseassets/{responseAssetId}';
  path = path.replace('{' + 'responseAssetId' + '}', encodeURIComponent(String(responseAssetId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/responsemanagement/responseassets/status/{statusId}';
  path = path.replace('{' + 'statusId' + '}', encodeURIComponent(String(statusId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/responsemanagement/responses';

  const query = new URLSearchParams();
  if (libraryId !== undefined && libraryId !== null) {
    query.set('libraryId', String(libraryId));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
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
  let path = '/api/v2/responsemanagement/responses/divisionviews/{responseId}';
  path = path.replace('{' + 'responseId' + '}', encodeURIComponent(String(responseId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/responsemanagement/libraries';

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
  const path = '/api/v2/responsemanagement/libraries/bulk';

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
  const path = '/api/v2/responsemanagement/libraries/divisionviews/query';

  const query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }

  const headers = {};

  return client.request('POST', path, {
    query,
    headers,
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
  const path = '/api/v2/responsemanagement/libraries/query';

  const query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }

  const headers = {};

  return client.request('POST', path, {
    query,
    headers,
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
  const path = '/api/v2/responsemanagement/responseassets/bulk';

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
  const path = '/api/v2/responsemanagement/responseassets/search';

  const query = new URLSearchParams();
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) query.append('expand', String(item));
    }
  }

  const headers = {};

  return client.request('POST', path, {
    query,
    headers,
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
  const path = '/api/v2/responsemanagement/responseassets/uploads';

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
  const path = '/api/v2/responsemanagement/responses';

  const query = new URLSearchParams();
  if (expand !== undefined && expand !== null) {
    query.set('expand', String(expand));
  }

  const headers = {};

  return client.request('POST', path, {
    query,
    headers,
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
  const path = '/api/v2/responsemanagement/responses/divisionviews/query';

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
  const path = '/api/v2/responsemanagement/responses/query';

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
  let path = '/api/v2/responsemanagement/libraries/{libraryId}';
  path = path.replace('{' + 'libraryId' + '}', encodeURIComponent(String(libraryId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('PUT', path, {
    query,
    headers,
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
  let path = '/api/v2/responsemanagement/responses/{responseId}';
  path = path.replace('{' + 'responseId' + '}', encodeURIComponent(String(responseId)));

  const query = new URLSearchParams();
  if (expand !== undefined && expand !== null) {
    query.set('expand', String(expand));
  }

  const headers = {};

  return client.request('PUT', path, {
    query,
    headers,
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
  let path = '/api/v2/responsemanagement/responseassets/{responseAssetId}';
  path = path.replace('{' + 'responseAssetId' + '}', encodeURIComponent(String(responseAssetId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('PUT', path, {
    query,
    headers,
    body,
    signal,
  });
}

