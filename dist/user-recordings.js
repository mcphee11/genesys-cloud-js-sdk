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
  let path = '/api/v2/userrecordings/{recordingId}';
  path = path.replace('{' + 'recordingId' + '}', encodeURIComponent(String(recordingId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/userrecordings/{recordingId}';
  path = path.replace('{' + 'recordingId' + '}', encodeURIComponent(String(recordingId)));

  const query = new URLSearchParams();
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) query.append('expand', String(item));
    }
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/userrecordings/{recordingId}/transcoding';
  path = path.replace('{' + 'recordingId' + '}', encodeURIComponent(String(recordingId)));

  const query = new URLSearchParams();
  if (formatId !== undefined && formatId !== null) {
    query.set('formatId', String(formatId));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/userrecordings';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) query.append('expand', String(item));
    }
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/userrecordings/summary';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/userrecordings/{recordingId}';
  path = path.replace('{' + 'recordingId' + '}', encodeURIComponent(String(recordingId)));

  const query = new URLSearchParams();
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) query.append('expand', String(item));
    }
  }

  const headers = {};

  return client.request('PUT', path, {
    query,
    headers,
    body,
    signal,
  });
}

