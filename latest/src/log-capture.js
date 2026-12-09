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
  let _path = '/api/v2/diagnostics/logcapture/browser/users/{userId}';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/diagnostics/logcapture/browser/entries/download/jobs/{jobId}';
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/diagnostics/logcapture/browser/users/{userId}';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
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
  const _path = '/api/v2/diagnostics/logcapture/browser/users';

  const _query = new URLSearchParams();
  if (includeExpired !== undefined && includeExpired !== null) {
    _query.set('includeExpired', String(includeExpired));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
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
  const _path = '/api/v2/diagnostics/logcapture/browser/entries/download/jobs';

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
  const _path = '/api/v2/diagnostics/logcapture/browser/entries/query';

  const _query = new URLSearchParams();
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/diagnostics/logcapture/browser/users/{userId}';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

