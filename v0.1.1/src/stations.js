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
  let _path = '/api/v2/stations/{stationId}/associateduser';
  _path = _path.replace('{' + 'stationId' + '}', encodeURIComponent(String(stationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/stations/{stationId}';
  _path = _path.replace('{' + 'stationId' + '}', encodeURIComponent(String(stationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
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
  const _path = '/api/v2/stations';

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
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (userSelectable !== undefined && userSelectable !== null) {
    _query.set('userSelectable', String(userSelectable));
  }
  if (webRtcUserId !== undefined && webRtcUserId !== null) {
    _query.set('webRtcUserId', String(webRtcUserId));
  }
  if (id !== undefined && id !== null) {
    _query.set('id', String(id));
  }
  if (lineAppearanceId !== undefined && lineAppearanceId !== null) {
    _query.set('lineAppearanceId', String(lineAppearanceId));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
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

