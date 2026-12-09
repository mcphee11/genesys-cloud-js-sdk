import { GenesysPKCEClient } from './client.js';

/**
 * Get the status and results of the usage query
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { pageSize?: *, after?: *, signal?: AbortSignal } [options]
 */
export async function getUsageAggregatesQueryJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, after, signal } = options || {};
  let _path = '/api/v2/usage/aggregates/query/jobs/{jobId}';
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the status and results of the usage query
 * @param {GenesysPKCEClient} client
 * @param {*} clientId
 * @param {*} jobId
 * @param { pageSize?: *, after?: *, signal?: AbortSignal } [options]
 */
export async function getUsageClientClientIdAggregatesQueryJob(client, clientId, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, after, signal } = options || {};
  let _path = '/api/v2/usage/client/{clientId}/aggregates/query/jobs/{jobId}';
  _path = _path.replace('{' + 'clientId' + '}', encodeURIComponent(String(clientId)));
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the results of a usage query
 * 
 * Deprecated - use GET /api/v2/usage/aggregates/query/jobs/{jobId} instead.
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} executionId
 * @param { signal?: AbortSignal } [options]
 */
export async function getUsageQueryExecutionIdResults(client, executionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/usage/query/{executionId}/results';
  _path = _path.replace('{' + 'executionId' + '}', encodeURIComponent(String(executionId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the results of a usage search. Number of records to be returned is limited to 20,000 results.
 * 
 * Deprecated - use GET /api/v2/usage/aggregates/query/jobs/{jobId} instead.
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} executionId
 * @param { after?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getUsageSimplesearchExecutionIdResults(client, executionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { after, pageSize, signal } = options || {};
  let _path = '/api/v2/usage/simplesearch/{executionId}/results';
  _path = _path.replace('{' + 'executionId' + '}', encodeURIComponent(String(executionId)));

  const _query = new URLSearchParams();
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Query your organization's public api usage.
 * 
 * After calling this method, you will need to save the queryExecutionId from the response and use it in a call to the results endpoint to get the results
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postUsageAggregatesQueryJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/usage/aggregates/query/jobs';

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
 * Query your client's public api usage.
 * 
 * After calling this method, you will need to save the queryExecutionId from the response and use it in a call to the results endpoint to get the results
 * @param {GenesysPKCEClient} client
 * @param {*} clientId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postUsageClientClientIdAggregatesQueryJobs(client, clientId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/usage/client/{clientId}/aggregates/query/jobs';
  _path = _path.replace('{' + 'clientId' + '}', encodeURIComponent(String(clientId)));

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
 * Query organization API Usage -
 * 
 * Deprecated - use POST /api/v2/usage/aggregates/query/jobs instead. After calling this method, you will then need to poll for the query results based on the returned execution Id
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postUsageQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/usage/query';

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
 * Search organization API Usage
 * 
 * Deprecated - use POST /api/v2/usage/aggregates/query/jobs instead. After calling this method, you will then need to poll for the query results based on the returned execution Id. The number of records is limited to 20,000 results
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postUsageSimplesearch(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/usage/simplesearch';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

