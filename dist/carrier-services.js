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
  const path = '/api/v2/carrierservices/integrations/emergencylocations/me';

  const query = new URLSearchParams();
  if (phoneNumber !== undefined && phoneNumber !== null) {
    query.set('phoneNumber', String(phoneNumber));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/carrierservices/integrations/emergencylocations/me';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('POST', path, {
    query,
    headers,
    body,
    signal,
  });
}

