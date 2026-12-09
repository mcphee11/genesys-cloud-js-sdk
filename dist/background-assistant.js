import { GenesysPKCEClient } from './client.js';

/**
 * Sign identifying information for screen recording
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postScreenrecordingToken(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/screenrecording/token';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('POST', path, {
    query,
    headers,
    body,
    signal,
  });
}

