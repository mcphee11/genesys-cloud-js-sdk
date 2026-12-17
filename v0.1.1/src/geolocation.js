import { GenesysPKCEClient } from './client.js';

/**
 * Get a organization's GeolocationSettings
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getGeolocationsSettings(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/geolocations/settings';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a user's Geolocation
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param {*} clientId
 * @param { signal?: AbortSignal } [options]
 */
export async function getUserGeolocation(client, userId, clientId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/users/{userId}/geolocations/{clientId}';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));
  _path = _path.replace('{' + 'clientId' + '}', encodeURIComponent(String(clientId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Patch a organization's GeolocationSettings
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchGeolocationsSettings(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/geolocations/settings';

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
 * Patch a user's Geolocation
 * 
 * The geolocation object can be patched one of three ways. Option 1: Set the 'primary' property to true. This will set the client as the user's primary geolocation source.  Option 2: Provide the 'latitude' and 'longitude' values.  This will enqueue an asynchronous update of the 'city', 'region', and 'country', generating a notification. A subsequent GET operation will include the new values for 'city', 'region' and 'country'.  Option 3:  Provide the 'city', 'region', 'country' values.  Option 1 can be combined with Option 2 or Option 3.  For example, update the client as primary and provide latitude and longitude values.
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param {*} clientId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchUserGeolocation(client, userId, clientId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/users/{userId}/geolocations/{clientId}';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));
  _path = _path.replace('{' + 'clientId' + '}', encodeURIComponent(String(clientId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

