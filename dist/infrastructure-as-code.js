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
  let path = '/api/v2/infrastructureascode/accelerators/{acceleratorId}';
  path = path.replace('{' + 'acceleratorId' + '}', encodeURIComponent(String(acceleratorId)));

  const query = new URLSearchParams();
  if (preferredLanguage !== undefined && preferredLanguage !== null) {
    query.set('preferredLanguage', String(preferredLanguage));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/infrastructureascode/accelerators';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (sortBy !== undefined && sortBy !== null) {
    query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    query.set('sortOrder', String(sortOrder));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (description !== undefined && description !== null) {
    query.set('description', String(description));
  }
  if (origin !== undefined && origin !== null) {
    query.set('origin', String(origin));
  }
  if (type !== undefined && type !== null) {
    query.set('type', String(type));
  }
  if (classification !== undefined && classification !== null) {
    query.set('classification', String(classification));
  }
  if (tags !== undefined && tags !== null) {
    query.set('tags', String(tags));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/infrastructureascode/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();
  if (details !== undefined && details !== null) {
    query.set('details', String(details));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/infrastructureascode/jobs';

  const query = new URLSearchParams();
  if (maxResults !== undefined && maxResults !== null) {
    query.set('maxResults', String(maxResults));
  }
  if (includeErrors !== undefined && includeErrors !== null) {
    query.set('includeErrors', String(includeErrors));
  }
  if (sortBy !== undefined && sortBy !== null) {
    query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    query.set('sortOrder', String(sortOrder));
  }
  if (acceleratorId !== undefined && acceleratorId !== null) {
    query.set('acceleratorId', String(acceleratorId));
  }
  if (submittedBy !== undefined && submittedBy !== null) {
    query.set('submittedBy', String(submittedBy));
  }
  if (status !== undefined && status !== null) {
    query.set('status', String(status));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/infrastructureascode/jobs';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('POST', path, {
    query,
    headers,
    body,
    signal,
  });
}

