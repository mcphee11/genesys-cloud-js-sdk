import { GenesysPKCEClient } from './client.js';

/**
 * Get service mapping information used in realtime audits.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getAuditsQueryRealtimeServicemapping(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/audits/query/realtime/servicemapping';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get service mapping information used in audits.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getAuditsQueryServicemapping(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/audits/query/servicemapping';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get status of audit query execution
 * @param {GenesysPKCEClient} client
 * @param {*} transactionId
 * @param { signal?: AbortSignal } [options]
 */
export async function getAuditsQueryTransactionId(client, transactionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/audits/query/{transactionId}';
  path = path.replace('{' + 'transactionId' + '}', encodeURIComponent(String(transactionId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get results of audit query
 * @param {GenesysPKCEClient} client
 * @param {*} transactionId
 * @param { cursor?: *, pageSize?: *, expand?: *, allowRedirect?: *, signal?: AbortSignal } [options]
 */
export async function getAuditsQueryTransactionIdResults(client, transactionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { cursor, pageSize, expand, allowRedirect, signal } = options || {};
  let path = '/api/v2/audits/query/{transactionId}/results';
  path = path.replace('{' + 'transactionId' + '}', encodeURIComponent(String(transactionId)));

  const query = new URLSearchParams();
  if (cursor !== undefined && cursor !== null) {
    query.set('cursor', String(cursor));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) query.append('expand', String(item));
    }
  }
  if (allowRedirect !== undefined && allowRedirect !== null) {
    query.set('allowRedirect', String(allowRedirect));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Create audit query execution
 * 
 * Use /api/v2/audits/query/servicemapping endpoint for a list of valid values
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAuditsQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/audits/query';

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
 * This endpoint will only retrieve 14 days worth of audits for certain services. Please use /query to get a full list and older audits.
 * 
 * Use /api/v2/audits/query/realtime/servicemapping endpoint for a list of valid values
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function postAuditsQueryRealtime(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  const path = '/api/v2/audits/query/realtime';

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
 * Often a single action results in multiple audits. The endpoint retrieves all audits created by the same action as the given audit id.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function postAuditsQueryRealtimeRelated(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  const path = '/api/v2/audits/query/realtime/related';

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

