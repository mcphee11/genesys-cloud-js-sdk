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
  let path = '/api/v2/employeeengagement/celebrations/{celebrationId}';
  path = path.replace('{' + 'celebrationId' + '}', encodeURIComponent(String(celebrationId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  const path = '/api/v2/employeeengagement/celebrations';

  const query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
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
  let path = '/api/v2/employeeengagement/recognitions/{recognitionId}';
  path = path.replace('{' + 'recognitionId' + '}', encodeURIComponent(String(recognitionId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/employeeengagement/recognitions';

  const query = new URLSearchParams();
  if (direction !== undefined && direction !== null) {
    query.set('direction', String(direction));
  }
  if (recipient !== undefined && recipient !== null) {
    query.set('recipient', String(recipient));
  }
  if (dateStart !== undefined && dateStart !== null) {
    query.set('dateStart', String(dateStart));
  }
  if (dateEnd !== undefined && dateEnd !== null) {
    query.set('dateEnd', String(dateEnd));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/employeeengagement/celebrations/{celebrationId}';
  path = path.replace('{' + 'celebrationId' + '}', encodeURIComponent(String(celebrationId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('PATCH', path, {
    query,
    headers,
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
  const path = '/api/v2/employeeengagement/recognitions';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('POST', path, {
    query,
    headers,
    body,
    signal,
  });
}

