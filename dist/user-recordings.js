import { GenesysPKCEClient } from './client.js';

/**
 * Delete a user recording.
 * @param {GenesysPKCEClient} client
 * @param {*} recordingId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteUserrecording(client, recordingId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/userrecordings/{recordingId}';
  _path = _path.replace('{' + 'recordingId' + '}', encodeURIComponent(String(recordingId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a user recording.
 * @param {GenesysPKCEClient} client
 * @param {*} recordingId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getUserrecording(client, recordingId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/userrecordings/{recordingId}';
  _path = _path.replace('{' + 'recordingId' + '}', encodeURIComponent(String(recordingId)));

  const _query = new URLSearchParams();
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Download a user recording.
 * @param {GenesysPKCEClient} client
 * @param {*} recordingId
 * @param { formatId?: *, signal?: AbortSignal } [options]
 */
export async function getUserrecordingTranscoding(client, recordingId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { formatId, signal } = options || {};
  let _path = '/api/v2/userrecordings/{recordingId}/transcoding';
  _path = _path.replace('{' + 'recordingId' + '}', encodeURIComponent(String(recordingId)));

  const _query = new URLSearchParams();
  if (formatId !== undefined && formatId !== null) {
    _query.set('formatId', String(formatId));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of user recordings.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getUserrecordings(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, expand, signal } = options || {};
  const _path = '/api/v2/userrecordings';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getUserrecordings and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getUserrecordingsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getUserrecordings(client, nextOpts);
    if (Array.isArray(page?.entities)) {
      allEntities.push(...page.entities);
    }
    pageCount = typeof page?.pageCount === 'number' && page.pageCount > 0 ? page.pageCount : 1;
    const reportedPage = typeof page?.pageNumber === 'number' && page.pageNumber > 0 ? page.pageNumber : pageNumber;
    pageNumber = reportedPage + 1;
  }

  return allEntities;
}

/**
 * Get user recording summary
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getUserrecordingsSummary(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/userrecordings/summary';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Update a user recording.
 * @param {GenesysPKCEClient} client
 * @param {*} recordingId
 * @param {*} body
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function putUserrecording(client, recordingId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/userrecordings/{recordingId}';
  _path = _path.replace('{' + 'recordingId' + '}', encodeURIComponent(String(recordingId)));

  const _query = new URLSearchParams();
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

