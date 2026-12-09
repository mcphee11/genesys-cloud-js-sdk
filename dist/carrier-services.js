import { GenesysPKCEClient } from './client.js';

/**
 * Get location for the logged in user
 * @param {GenesysPKCEClient} client
 * @param {*} phoneNumber
 * @param { signal?: AbortSignal } [options]
 */
export async function getCarrierservicesIntegrationsEmergencylocationsMe(client, phoneNumber, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/carrierservices/integrations/emergencylocations/me';

  const _query = new URLSearchParams();
  if (phoneNumber !== undefined && phoneNumber !== null) {
    _query.set('phoneNumber', String(phoneNumber));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Set current location for the logged in user
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postCarrierservicesIntegrationsEmergencylocationsMe(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/carrierservices/integrations/emergencylocations/me';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

