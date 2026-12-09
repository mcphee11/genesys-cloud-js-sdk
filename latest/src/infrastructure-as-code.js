import { GenesysPKCEClient } from './client.js';

/**
 * Get information about an accelerator
 * 
 * Get the complete metadata specification for an accelerator, including requirements and parameters.
 * @param {GenesysPKCEClient} client
 * @param {*} acceleratorId
 * @param { preferredLanguage?: *, signal?: AbortSignal } [options]
 */
export async function getInfrastructureascodeAccelerator(client, acceleratorId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { preferredLanguage, signal } = options || {};
  let _path = '/api/v2/infrastructureascode/accelerators/{acceleratorId}';
  _path = _path.replace('{' + 'acceleratorId' + '}', encodeURIComponent(String(acceleratorId)));

  const _query = new URLSearchParams();
  if (preferredLanguage !== undefined && preferredLanguage !== null) {
    _query.set('preferredLanguage', String(preferredLanguage));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of available accelerators
 * 
 * Search for accelerators that can be run.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, sortOrder?: *, name?: *, description?: *, origin?: *, type?: *, classification?: *, tags?: *, signal?: AbortSignal } [options]
 */
export async function getInfrastructureascodeAccelerators(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortBy, sortOrder, name, description, origin, type, classification, tags, signal } = options || {};
  const _path = '/api/v2/infrastructureascode/accelerators';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (description !== undefined && description !== null) {
    _query.set('description', String(description));
  }
  if (origin !== undefined && origin !== null) {
    _query.set('origin', String(origin));
  }
  if (type !== undefined && type !== null) {
    _query.set('type', String(type));
  }
  if (classification !== undefined && classification !== null) {
    _query.set('classification', String(classification));
  }
  if (tags !== undefined && tags !== null) {
    _query.set('tags', String(tags));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getInfrastructureascodeAccelerators and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, sortOrder?: *, name?: *, description?: *, origin?: *, type?: *, classification?: *, tags?: *, signal?: AbortSignal } [options]
 */
export async function getInfrastructureascodeAcceleratorsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getInfrastructureascodeAccelerators(client, nextOpts);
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
 * Get job status and results
 * 
 * Get the execution status of a submitted job, optionally including results and error details.
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { details?: *, signal?: AbortSignal } [options]
 */
export async function getInfrastructureascodeJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { details, signal } = options || {};
  let _path = '/api/v2/infrastructureascode/jobs/{jobId}';
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();
  if (details !== undefined && details !== null) {
    _query.set('details', String(details));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get job history
 * 
 * Get a history of submitted jobs, optionally including error messages.
 * @param {GenesysPKCEClient} client
 * @param { maxResults?: *, includeErrors?: *, sortBy?: *, sortOrder?: *, acceleratorId?: *, submittedBy?: *, status?: *, signal?: AbortSignal } [options]
 */
export async function getInfrastructureascodeJobs(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { maxResults, includeErrors, sortBy, sortOrder, acceleratorId, submittedBy, status, signal } = options || {};
  const _path = '/api/v2/infrastructureascode/jobs';

  const _query = new URLSearchParams();
  if (maxResults !== undefined && maxResults !== null) {
    _query.set('maxResults', String(maxResults));
  }
  if (includeErrors !== undefined && includeErrors !== null) {
    _query.set('includeErrors', String(includeErrors));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (acceleratorId !== undefined && acceleratorId !== null) {
    _query.set('acceleratorId', String(acceleratorId));
  }
  if (submittedBy !== undefined && submittedBy !== null) {
    _query.set('submittedBy', String(submittedBy));
  }
  if (status !== undefined && status !== null) {
    _query.set('status', String(status));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Create a Job
 * 
 * Create and submit a job for remote execution or see job planning results.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postInfrastructureascodeJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/infrastructureascode/jobs';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

