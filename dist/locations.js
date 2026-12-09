import { GenesysPKCEClient } from './client.js';

/**
 * Delete a location
 * @param {GenesysPKCEClient} client
 * @param {*} locationId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteLocation(client, locationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/locations/{locationId}';
  path = path.replace('{' + 'locationId' + '}', encodeURIComponent(String(locationId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get Location by ID.
 * @param {GenesysPKCEClient} client
 * @param {*} locationId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getLocation(client, locationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let path = '/api/v2/locations/{locationId}';
  path = path.replace('{' + 'locationId' + '}', encodeURIComponent(String(locationId)));

  const query = new URLSearchParams();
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
 * Get sublocations for location ID.
 * @param {GenesysPKCEClient} client
 * @param {*} locationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getLocationSublocations(client, locationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/locations/{locationId}/sublocations';
  path = path.replace('{' + 'locationId' + '}', encodeURIComponent(String(locationId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get a list of all locations.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, id?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getLocations(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, id, sortOrder, signal } = options || {};
  const path = '/api/v2/locations';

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
 * Fetches all pages for getLocations and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, id?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getLocationsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getLocations(client, nextOpts);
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
 * Search locations using the q64 value returned from a previous search
 * @param {GenesysPKCEClient} client
 * @param {*} q64
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getLocationsSearch(client, q64, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  const path = '/api/v2/locations/search';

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
 * Update a location
 * @param {GenesysPKCEClient} client
 * @param {*} locationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchLocation(client, locationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/locations/{locationId}';
  path = path.replace('{' + 'locationId' + '}', encodeURIComponent(String(locationId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('PATCH', path, {
    query,
    headers,
    body,
    signal,
  });
}

/**
 * Create a location
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postLocations(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/locations';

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
 * Search locations
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postLocationsSearch(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/locations/search';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('POST', path, {
    query,
    headers,
    body,
    signal,
  });
}

