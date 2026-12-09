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
  let path = '/api/v2/usage/aggregates/query/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (after !== undefined && after !== null) {
    query.set('after', String(after));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/usage/client/{clientId}/aggregates/query/jobs/{jobId}';
  path = path.replace('{' + 'clientId' + '}', encodeURIComponent(String(clientId)));
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (after !== undefined && after !== null) {
    query.set('after', String(after));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/usage/query/{executionId}/results';
  path = path.replace('{' + 'executionId' + '}', encodeURIComponent(String(executionId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/usage/simplesearch/{executionId}/results';
  path = path.replace('{' + 'executionId' + '}', encodeURIComponent(String(executionId)));

  const query = new URLSearchParams();
  if (after !== undefined && after !== null) {
    query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/usage/aggregates/query/jobs';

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
  let path = '/api/v2/usage/client/{clientId}/aggregates/query/jobs';
  path = path.replace('{' + 'clientId' + '}', encodeURIComponent(String(clientId)));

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
  const path = '/api/v2/usage/query';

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
  const path = '/api/v2/usage/simplesearch';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('POST', path, {
    query,
    headers,
    body,
    signal,
  });
}

