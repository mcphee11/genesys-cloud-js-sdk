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
  let _path = '/api/v2/scripts/{scriptId}';
  _path = _path.replace('{' + 'scriptId' + '}', encodeURIComponent(String(scriptId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/scripts/{scriptId}/pages/{pageId}';
  _path = _path.replace('{' + 'scriptId' + '}', encodeURIComponent(String(scriptId)));
  _path = _path.replace('{' + 'pageId' + '}', encodeURIComponent(String(pageId)));

  const _query = new URLSearchParams();
  if (scriptDataVersion !== undefined && scriptDataVersion !== null) {
    _query.set('scriptDataVersion', String(scriptDataVersion));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/scripts/{scriptId}/pages';
  _path = _path.replace('{' + 'scriptId' + '}', encodeURIComponent(String(scriptId)));

  const _query = new URLSearchParams();
  if (scriptDataVersion !== undefined && scriptDataVersion !== null) {
    _query.set('scriptDataVersion', String(scriptDataVersion));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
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
  const _path = '/api/v2/scripts';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (expand !== undefined && expand !== null) {
    _query.set('expand', String(expand));
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (feature !== undefined && feature !== null) {
    _query.set('feature', String(feature));
  }
  if (flowId !== undefined && flowId !== null) {
    _query.set('flowId', String(flowId));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (scriptDataVersion !== undefined && scriptDataVersion !== null) {
    _query.set('scriptDataVersion', String(scriptDataVersion));
  }
  if (divisionIds !== undefined && divisionIds !== null) {
    _query.set('divisionIds', String(divisionIds));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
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
  const _path = '/api/v2/scripts/divisionviews';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (expand !== undefined && expand !== null) {
    _query.set('expand', String(expand));
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (feature !== undefined && feature !== null) {
    _query.set('feature', String(feature));
  }
  if (flowId !== undefined && flowId !== null) {
    _query.set('flowId', String(flowId));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (scriptDataVersion !== undefined && scriptDataVersion !== null) {
    _query.set('scriptDataVersion', String(scriptDataVersion));
  }
  if (divisionIds !== undefined && divisionIds !== null) {
    _query.set('divisionIds', String(divisionIds));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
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
  const _path = '/api/v2/scripts/published';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (expand !== undefined && expand !== null) {
    _query.set('expand', String(expand));
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (feature !== undefined && feature !== null) {
    _query.set('feature', String(feature));
  }
  if (flowId !== undefined && flowId !== null) {
    _query.set('flowId', String(flowId));
  }
  if (scriptDataVersion !== undefined && scriptDataVersion !== null) {
    _query.set('scriptDataVersion', String(scriptDataVersion));
  }
  if (divisionIds !== undefined && divisionIds !== null) {
    _query.set('divisionIds', String(divisionIds));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/scripts/published/divisionviews/{scriptId}/variables';
  _path = _path.replace('{' + 'scriptId' + '}', encodeURIComponent(String(scriptId)));

  const _query = new URLSearchParams();
  if (input !== undefined && input !== null) {
    _query.set('input', String(input));
  }
  if (output !== undefined && output !== null) {
    _query.set('output', String(output));
  }
  if (type !== undefined && type !== null) {
    _query.set('type', String(type));
  }
  if (scriptDataVersion !== undefined && scriptDataVersion !== null) {
    _query.set('scriptDataVersion', String(scriptDataVersion));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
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
  const _path = '/api/v2/scripts/published/divisionviews';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (expand !== undefined && expand !== null) {
    _query.set('expand', String(expand));
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (feature !== undefined && feature !== null) {
    _query.set('feature', String(feature));
  }
  if (flowId !== undefined && flowId !== null) {
    _query.set('flowId', String(flowId));
  }
  if (scriptDataVersion !== undefined && scriptDataVersion !== null) {
    _query.set('scriptDataVersion', String(scriptDataVersion));
  }
  if (divisionIds !== undefined && divisionIds !== null) {
    _query.set('divisionIds', String(divisionIds));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/scripts/published/{scriptId}';
  _path = _path.replace('{' + 'scriptId' + '}', encodeURIComponent(String(scriptId)));

  const _query = new URLSearchParams();
  if (scriptDataVersion !== undefined && scriptDataVersion !== null) {
    _query.set('scriptDataVersion', String(scriptDataVersion));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/scripts/published/{scriptId}/pages/{pageId}';
  _path = _path.replace('{' + 'scriptId' + '}', encodeURIComponent(String(scriptId)));
  _path = _path.replace('{' + 'pageId' + '}', encodeURIComponent(String(pageId)));

  const _query = new URLSearchParams();
  if (scriptDataVersion !== undefined && scriptDataVersion !== null) {
    _query.set('scriptDataVersion', String(scriptDataVersion));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/scripts/published/{scriptId}/pages';
  _path = _path.replace('{' + 'scriptId' + '}', encodeURIComponent(String(scriptId)));

  const _query = new URLSearchParams();
  if (scriptDataVersion !== undefined && scriptDataVersion !== null) {
    _query.set('scriptDataVersion', String(scriptDataVersion));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/scripts/published/{scriptId}/variables';
  _path = _path.replace('{' + 'scriptId' + '}', encodeURIComponent(String(scriptId)));

  const _query = new URLSearchParams();
  if (input !== undefined && input !== null) {
    _query.set('input', String(input));
  }
  if (output !== undefined && output !== null) {
    _query.set('output', String(output));
  }
  if (type !== undefined && type !== null) {
    _query.set('type', String(type));
  }
  if (scriptDataVersion !== undefined && scriptDataVersion !== null) {
    _query.set('scriptDataVersion', String(scriptDataVersion));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/scripts/uploads/{uploadId}/status';
  _path = _path.replace('{' + 'uploadId' + '}', encodeURIComponent(String(uploadId)));

  const _query = new URLSearchParams();
  if (longPoll !== undefined && longPoll !== null) {
    _query.set('longPoll', String(longPoll));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/scripts/{scriptId}/export';
  _path = _path.replace('{' + 'scriptId' + '}', encodeURIComponent(String(scriptId)));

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
  const _path = '/api/v2/scripts/published';

  const _query = new URLSearchParams();
  if (scriptDataVersion !== undefined && scriptDataVersion !== null) {
    _query.set('scriptDataVersion', String(scriptDataVersion));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

