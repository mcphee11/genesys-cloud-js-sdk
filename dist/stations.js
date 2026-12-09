import { GenesysPKCEClient } from './client.js';

/**
 * Unassigns the user assigned to this station
 * @param {GenesysPKCEClient} client
 * @param {*} stationId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteStationAssociateduser(client, stationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/stations/{stationId}/associateduser';
  path = path.replace('{' + 'stationId' + '}', encodeURIComponent(String(stationId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get station.
 * @param {GenesysPKCEClient} client
 * @param {*} stationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getStation(client, stationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/stations/{stationId}';
  path = path.replace('{' + 'stationId' + '}', encodeURIComponent(String(stationId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get the list of available stations.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, name?: *, userSelectable?: *, webRtcUserId?: *, id?: *, lineAppearanceId?: *, signal?: AbortSignal } [options]
 */
export async function getStations(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortBy, name, userSelectable, webRtcUserId, id, lineAppearanceId, signal } = options || {};
  const path = '/api/v2/stations';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (sortBy !== undefined && sortBy !== null) {
    query.set('sortBy', String(sortBy));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (userSelectable !== undefined && userSelectable !== null) {
    query.set('userSelectable', String(userSelectable));
  }
  if (webRtcUserId !== undefined && webRtcUserId !== null) {
    query.set('webRtcUserId', String(webRtcUserId));
  }
  if (id !== undefined && id !== null) {
    query.set('id', String(id));
  }
  if (lineAppearanceId !== undefined && lineAppearanceId !== null) {
    query.set('lineAppearanceId', String(lineAppearanceId));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetches all pages for getStations and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, name?: *, userSelectable?: *, webRtcUserId?: *, id?: *, lineAppearanceId?: *, signal?: AbortSignal } [options]
 */
export async function getStationsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getStations(client, nextOpts);
    if (Array.isArray(page?.entities)) {
      allEntities.push(...page.entities);
    }
    pageCount = typeof page?.pageCount === 'number' && page.pageCount > 0 ? page.pageCount : 1;
    const reportedPage = typeof page?.pageNumber === 'number' && page.pageNumber > 0 ? page.pageNumber : pageNumber;
    pageNumber = reportedPage + 1;
  }

  return allEntities;
}

