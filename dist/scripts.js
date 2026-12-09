import { GenesysPKCEClient } from './client.js';

/**
 * Get a script
 * @param {GenesysPKCEClient} client
 * @param {*} scriptId
 * @param { signal?: AbortSignal } [options]
 */
export async function getScript(client, scriptId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/scripts/{scriptId}';
  path = path.replace('{' + 'scriptId' + '}', encodeURIComponent(String(scriptId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get a page
 * @param {GenesysPKCEClient} client
 * @param {*} scriptId
 * @param {*} pageId
 * @param { scriptDataVersion?: *, signal?: AbortSignal } [options]
 */
export async function getScriptPage(client, scriptId, pageId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { scriptDataVersion, signal } = options || {};
  let path = '/api/v2/scripts/{scriptId}/pages/{pageId}';
  path = path.replace('{' + 'scriptId' + '}', encodeURIComponent(String(scriptId)));
  path = path.replace('{' + 'pageId' + '}', encodeURIComponent(String(pageId)));

  const query = new URLSearchParams();
  if (scriptDataVersion !== undefined && scriptDataVersion !== null) {
    query.set('scriptDataVersion', String(scriptDataVersion));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get the list of pages
 * @param {GenesysPKCEClient} client
 * @param {*} scriptId
 * @param { scriptDataVersion?: *, signal?: AbortSignal } [options]
 */
export async function getScriptPages(client, scriptId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { scriptDataVersion, signal } = options || {};
  let path = '/api/v2/scripts/{scriptId}/pages';
  path = path.replace('{' + 'scriptId' + '}', encodeURIComponent(String(scriptId)));

  const query = new URLSearchParams();
  if (scriptDataVersion !== undefined && scriptDataVersion !== null) {
    query.set('scriptDataVersion', String(scriptDataVersion));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get the list of scripts
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, expand?: *, name?: *, feature?: *, flowId?: *, sortBy?: *, sortOrder?: *, scriptDataVersion?: *, divisionIds?: *, signal?: AbortSignal } [options]
 */
export async function getScripts(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, expand, name, feature, flowId, sortBy, sortOrder, scriptDataVersion, divisionIds, signal } = options || {};
  const path = '/api/v2/scripts';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (expand !== undefined && expand !== null) {
    query.set('expand', String(expand));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (feature !== undefined && feature !== null) {
    query.set('feature', String(feature));
  }
  if (flowId !== undefined && flowId !== null) {
    query.set('flowId', String(flowId));
  }
  if (sortBy !== undefined && sortBy !== null) {
    query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    query.set('sortOrder', String(sortOrder));
  }
  if (scriptDataVersion !== undefined && scriptDataVersion !== null) {
    query.set('scriptDataVersion', String(scriptDataVersion));
  }
  if (divisionIds !== undefined && divisionIds !== null) {
    query.set('divisionIds', String(divisionIds));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetches all pages for getScripts and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, expand?: *, name?: *, feature?: *, flowId?: *, sortBy?: *, sortOrder?: *, scriptDataVersion?: *, divisionIds?: *, signal?: AbortSignal } [options]
 */
export async function getScriptsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getScripts(client, nextOpts);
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
 * Get the metadata for a list of scripts
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, expand?: *, name?: *, feature?: *, flowId?: *, sortBy?: *, sortOrder?: *, scriptDataVersion?: *, divisionIds?: *, signal?: AbortSignal } [options]
 */
export async function getScriptsDivisionviews(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, expand, name, feature, flowId, sortBy, sortOrder, scriptDataVersion, divisionIds, signal } = options || {};
  const path = '/api/v2/scripts/divisionviews';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (expand !== undefined && expand !== null) {
    query.set('expand', String(expand));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (feature !== undefined && feature !== null) {
    query.set('feature', String(feature));
  }
  if (flowId !== undefined && flowId !== null) {
    query.set('flowId', String(flowId));
  }
  if (sortBy !== undefined && sortBy !== null) {
    query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    query.set('sortOrder', String(sortOrder));
  }
  if (scriptDataVersion !== undefined && scriptDataVersion !== null) {
    query.set('scriptDataVersion', String(scriptDataVersion));
  }
  if (divisionIds !== undefined && divisionIds !== null) {
    query.set('divisionIds', String(divisionIds));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetches all pages for getScriptsDivisionviews and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, expand?: *, name?: *, feature?: *, flowId?: *, sortBy?: *, sortOrder?: *, scriptDataVersion?: *, divisionIds?: *, signal?: AbortSignal } [options]
 */
export async function getScriptsDivisionviewsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getScriptsDivisionviews(client, nextOpts);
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
 * Get the published scripts.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, expand?: *, name?: *, feature?: *, flowId?: *, scriptDataVersion?: *, divisionIds?: *, signal?: AbortSignal } [options]
 */
export async function getScriptsPublished(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, expand, name, feature, flowId, scriptDataVersion, divisionIds, signal } = options || {};
  const path = '/api/v2/scripts/published';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (expand !== undefined && expand !== null) {
    query.set('expand', String(expand));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (feature !== undefined && feature !== null) {
    query.set('feature', String(feature));
  }
  if (flowId !== undefined && flowId !== null) {
    query.set('flowId', String(flowId));
  }
  if (scriptDataVersion !== undefined && scriptDataVersion !== null) {
    query.set('scriptDataVersion', String(scriptDataVersion));
  }
  if (divisionIds !== undefined && divisionIds !== null) {
    query.set('divisionIds', String(divisionIds));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetches all pages for getScriptsPublished and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, expand?: *, name?: *, feature?: *, flowId?: *, scriptDataVersion?: *, divisionIds?: *, signal?: AbortSignal } [options]
 */
export async function getScriptsPublishedAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getScriptsPublished(client, nextOpts);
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
 * Get the published variables
 * @param {GenesysPKCEClient} client
 * @param {*} scriptId
 * @param { input?: *, output?: *, type?: *, scriptDataVersion?: *, signal?: AbortSignal } [options]
 */
export async function getScriptsPublishedDivisionviewVariables(client, scriptId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { input, output, type, scriptDataVersion, signal } = options || {};
  let path = '/api/v2/scripts/published/divisionviews/{scriptId}/variables';
  path = path.replace('{' + 'scriptId' + '}', encodeURIComponent(String(scriptId)));

  const query = new URLSearchParams();
  if (input !== undefined && input !== null) {
    query.set('input', String(input));
  }
  if (output !== undefined && output !== null) {
    query.set('output', String(output));
  }
  if (type !== undefined && type !== null) {
    query.set('type', String(type));
  }
  if (scriptDataVersion !== undefined && scriptDataVersion !== null) {
    query.set('scriptDataVersion', String(scriptDataVersion));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get the published scripts metadata.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, expand?: *, name?: *, feature?: *, flowId?: *, scriptDataVersion?: *, divisionIds?: *, signal?: AbortSignal } [options]
 */
export async function getScriptsPublishedDivisionviews(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, expand, name, feature, flowId, scriptDataVersion, divisionIds, signal } = options || {};
  const path = '/api/v2/scripts/published/divisionviews';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (expand !== undefined && expand !== null) {
    query.set('expand', String(expand));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (feature !== undefined && feature !== null) {
    query.set('feature', String(feature));
  }
  if (flowId !== undefined && flowId !== null) {
    query.set('flowId', String(flowId));
  }
  if (scriptDataVersion !== undefined && scriptDataVersion !== null) {
    query.set('scriptDataVersion', String(scriptDataVersion));
  }
  if (divisionIds !== undefined && divisionIds !== null) {
    query.set('divisionIds', String(divisionIds));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetches all pages for getScriptsPublishedDivisionviews and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, expand?: *, name?: *, feature?: *, flowId?: *, scriptDataVersion?: *, divisionIds?: *, signal?: AbortSignal } [options]
 */
export async function getScriptsPublishedDivisionviewsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getScriptsPublishedDivisionviews(client, nextOpts);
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
 * Get the published script.
 * @param {GenesysPKCEClient} client
 * @param {*} scriptId
 * @param { scriptDataVersion?: *, signal?: AbortSignal } [options]
 */
export async function getScriptsPublishedScriptId(client, scriptId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { scriptDataVersion, signal } = options || {};
  let path = '/api/v2/scripts/published/{scriptId}';
  path = path.replace('{' + 'scriptId' + '}', encodeURIComponent(String(scriptId)));

  const query = new URLSearchParams();
  if (scriptDataVersion !== undefined && scriptDataVersion !== null) {
    query.set('scriptDataVersion', String(scriptDataVersion));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get the published page.
 * @param {GenesysPKCEClient} client
 * @param {*} scriptId
 * @param {*} pageId
 * @param { scriptDataVersion?: *, signal?: AbortSignal } [options]
 */
export async function getScriptsPublishedScriptIdPage(client, scriptId, pageId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { scriptDataVersion, signal } = options || {};
  let path = '/api/v2/scripts/published/{scriptId}/pages/{pageId}';
  path = path.replace('{' + 'scriptId' + '}', encodeURIComponent(String(scriptId)));
  path = path.replace('{' + 'pageId' + '}', encodeURIComponent(String(pageId)));

  const query = new URLSearchParams();
  if (scriptDataVersion !== undefined && scriptDataVersion !== null) {
    query.set('scriptDataVersion', String(scriptDataVersion));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get the list of published pages
 * @param {GenesysPKCEClient} client
 * @param {*} scriptId
 * @param { scriptDataVersion?: *, signal?: AbortSignal } [options]
 */
export async function getScriptsPublishedScriptIdPages(client, scriptId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { scriptDataVersion, signal } = options || {};
  let path = '/api/v2/scripts/published/{scriptId}/pages';
  path = path.replace('{' + 'scriptId' + '}', encodeURIComponent(String(scriptId)));

  const query = new URLSearchParams();
  if (scriptDataVersion !== undefined && scriptDataVersion !== null) {
    query.set('scriptDataVersion', String(scriptDataVersion));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get the published variables
 * @param {GenesysPKCEClient} client
 * @param {*} scriptId
 * @param { input?: *, output?: *, type?: *, scriptDataVersion?: *, signal?: AbortSignal } [options]
 */
export async function getScriptsPublishedScriptIdVariables(client, scriptId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { input, output, type, scriptDataVersion, signal } = options || {};
  let path = '/api/v2/scripts/published/{scriptId}/variables';
  path = path.replace('{' + 'scriptId' + '}', encodeURIComponent(String(scriptId)));

  const query = new URLSearchParams();
  if (input !== undefined && input !== null) {
    query.set('input', String(input));
  }
  if (output !== undefined && output !== null) {
    query.set('output', String(output));
  }
  if (type !== undefined && type !== null) {
    query.set('type', String(type));
  }
  if (scriptDataVersion !== undefined && scriptDataVersion !== null) {
    query.set('scriptDataVersion', String(scriptDataVersion));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get the upload status of an imported script
 * @param {GenesysPKCEClient} client
 * @param {*} uploadId
 * @param { longPoll?: *, signal?: AbortSignal } [options]
 */
export async function getScriptsUploadStatus(client, uploadId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { longPoll, signal } = options || {};
  let path = '/api/v2/scripts/uploads/{uploadId}/status';
  path = path.replace('{' + 'uploadId' + '}', encodeURIComponent(String(uploadId)));

  const query = new URLSearchParams();
  if (longPoll !== undefined && longPoll !== null) {
    query.set('longPoll', String(longPoll));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Export a script via download service.
 * @param {GenesysPKCEClient} client
 * @param {*} scriptId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postScriptExport(client, scriptId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/scripts/{scriptId}/export';
  path = path.replace('{' + 'scriptId' + '}', encodeURIComponent(String(scriptId)));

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
 * Publish a script.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { scriptDataVersion?: *, signal?: AbortSignal } [options]
 */
export async function postScriptsPublished(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { scriptDataVersion, signal } = options || {};
  const path = '/api/v2/scripts/published';

  const query = new URLSearchParams();
  if (scriptDataVersion !== undefined && scriptDataVersion !== null) {
    query.set('scriptDataVersion', String(scriptDataVersion));
  }

  const headers = {};

  return client.request('POST', path, {
    query,
    headers,
    body,
    signal,
  });
}

