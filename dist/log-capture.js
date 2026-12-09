import { GenesysPKCEClient } from './client.js';

/**
 * Disable browser log capture for the user
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteDiagnosticsLogcaptureBrowserUser(client, userId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/diagnostics/logcapture/browser/users/{userId}';
  path = path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Gets status of async download execution
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getDiagnosticsLogcaptureBrowserEntriesDownloadJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/diagnostics/logcapture/browser/entries/download/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get log capture configuration for the user
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param { signal?: AbortSignal } [options]
 */
export async function getDiagnosticsLogcaptureBrowserUser(client, userId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/diagnostics/logcapture/browser/users/{userId}';
  path = path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get all log capture enabled users for an org
 * @param {GenesysPKCEClient} client
 * @param { includeExpired?: *, signal?: AbortSignal } [options]
 */
export async function getDiagnosticsLogcaptureBrowserUsers(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { includeExpired, signal } = options || {};
  const path = '/api/v2/diagnostics/logcapture/browser/users';

  const query = new URLSearchParams();
  if (includeExpired !== undefined && includeExpired !== null) {
    query.set('includeExpired', String(includeExpired));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Creates an async download execution
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postDiagnosticsLogcaptureBrowserEntriesDownloadJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/diagnostics/logcapture/browser/entries/download/jobs';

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
 * Query collected log entries. It returns a limited amount of records, to get all records use download endpoint.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { after?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function postDiagnosticsLogcaptureBrowserEntriesQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { after, pageSize, signal } = options || {};
  const path = '/api/v2/diagnostics/logcapture/browser/entries/query';

  const query = new URLSearchParams();
  if (after !== undefined && after !== null) {
    query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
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
 * Enable log capture for a user or update expiration
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postDiagnosticsLogcaptureBrowserUser(client, userId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/diagnostics/logcapture/browser/users/{userId}';
  path = path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('POST', path, {
    query,
    headers,
    body,
    signal,
  });
}

