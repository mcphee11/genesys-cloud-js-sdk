import { GenesysPKCEClient } from './client.js';

/**
 * Deletes a celebration
 * @param {GenesysPKCEClient} client
 * @param {*} celebrationId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteEmployeeengagementCelebration(client, celebrationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/employeeengagement/celebrations/{celebrationId}';
  _path = _path.replace('{' + 'celebrationId' + '}', encodeURIComponent(String(celebrationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get all celebrations
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getEmployeeengagementCelebrations(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, signal } = options || {};
  const _path = '/api/v2/employeeengagement/celebrations';

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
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
 * Fetches all pages for getEmployeeengagementCelebrations and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getEmployeeengagementCelebrationsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getEmployeeengagementCelebrations(client, nextOpts);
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
 * Gets a single recognition
 * @param {GenesysPKCEClient} client
 * @param {*} recognitionId
 * @param { signal?: AbortSignal } [options]
 */
export async function getEmployeeengagementRecognition(client, recognitionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/employeeengagement/recognitions/{recognitionId}';
  _path = _path.replace('{' + 'recognitionId' + '}', encodeURIComponent(String(recognitionId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets sent recognitions
 * @param {GenesysPKCEClient} client
 * @param { direction?: *, recipient?: *, dateStart?: *, dateEnd?: *, pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getEmployeeengagementRecognitions(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { direction, recipient, dateStart, dateEnd, pageSize, pageNumber, signal } = options || {};
  const _path = '/api/v2/employeeengagement/recognitions';

  const _query = new URLSearchParams();
  if (direction !== undefined && direction !== null) {
    _query.set('direction', String(direction));
  }
  if (recipient !== undefined && recipient !== null) {
    _query.set('recipient', String(recipient));
  }
  if (dateStart !== undefined && dateStart !== null) {
    _query.set('dateStart', String(dateStart));
  }
  if (dateEnd !== undefined && dateEnd !== null) {
    _query.set('dateEnd', String(dateEnd));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getEmployeeengagementRecognitions and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { direction?: *, recipient?: *, dateStart?: *, dateEnd?: *, pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getEmployeeengagementRecognitionsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getEmployeeengagementRecognitions(client, nextOpts);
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
 * Set a state for a celebration
 * @param {GenesysPKCEClient} client
 * @param {*} celebrationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchEmployeeengagementCelebration(client, celebrationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/employeeengagement/celebrations/{celebrationId}';
  _path = _path.replace('{' + 'celebrationId' + '}', encodeURIComponent(String(celebrationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Creates a recognition
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postEmployeeengagementRecognitions(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/employeeengagement/recognitions';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

