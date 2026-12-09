import { GenesysPKCEClient } from './client.js';

/**
 * Delete a decision table
 * @param {GenesysPKCEClient} client
 * @param {*} tableId
 * @param { forceDelete?: *, signal?: AbortSignal } [options]
 */
export async function deleteBusinessrulesDecisiontable(client, tableId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { forceDelete, signal } = options || {};
  let _path = '/api/v2/businessrules/decisiontables/{tableId}';
  _path = _path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));

  const _query = new URLSearchParams();
  if (forceDelete !== undefined && forceDelete !== null) {
    _query.set('forceDelete', String(forceDelete));
  }

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete an export job for a decision table
 * @param {GenesysPKCEClient} client
 * @param {*} tableId
 * @param {*} exportJobId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteBusinessrulesDecisiontableExport(client, tableId, exportJobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/businessrules/decisiontables/{tableId}/exports/{exportJobId}';
  _path = _path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  _path = _path.replace('{' + 'exportJobId' + '}', encodeURIComponent(String(exportJobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete decision table row import job
 * @param {GenesysPKCEClient} client
 * @param {*} tableId
 * @param {*} importJobId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteBusinessrulesDecisiontableImport(client, tableId, importJobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/businessrules/decisiontables/{tableId}/imports/{importJobId}';
  _path = _path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  _path = _path.replace('{' + 'importJobId' + '}', encodeURIComponent(String(importJobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a decision table version
 * @param {GenesysPKCEClient} client
 * @param {*} tableId
 * @param {*} tableVersion
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteBusinessrulesDecisiontableVersion(client, tableId, tableVersion, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}';
  _path = _path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  _path = _path.replace('{' + 'tableVersion' + '}', encodeURIComponent(String(tableVersion)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a decision table row
 * 
 * Required permissions depend on table content: if the table or row contains queue references, routing:queue:view is required in each queue's division. Future platform objects will require their associated permissions in the relevant divisions when the table or row contains references to them.
 * @param {GenesysPKCEClient} client
 * @param {*} tableId
 * @param {*} tableVersion
 * @param {*} rowId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteBusinessrulesDecisiontableVersionRow(client, tableId, tableVersion, rowId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/rows/{rowId}';
  _path = _path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  _path = _path.replace('{' + 'tableVersion' + '}', encodeURIComponent(String(tableVersion)));
  _path = _path.replace('{' + 'rowId' + '}', encodeURIComponent(String(rowId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Deletes a decision table version snapshot
 * @param {GenesysPKCEClient} client
 * @param {*} tableId
 * @param {*} tableVersion
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteBusinessrulesDecisiontableVersionSnapshot(client, tableId, tableVersion, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/snapshot';
  _path = _path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  _path = _path.replace('{' + 'tableVersion' + '}', encodeURIComponent(String(tableVersion)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a schema
 * @param {GenesysPKCEClient} client
 * @param {*} schemaId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteBusinessrulesSchema(client, schemaId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/businessrules/schemas/{schemaId}';
  _path = _path.replace('{' + 'schemaId' + '}', encodeURIComponent(String(schemaId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a decision table
 * @param {GenesysPKCEClient} client
 * @param {*} tableId
 * @param { signal?: AbortSignal } [options]
 */
export async function getBusinessrulesDecisiontable(client, tableId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/businessrules/decisiontables/{tableId}';
  _path = _path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get an export job for a decision table
 * @param {GenesysPKCEClient} client
 * @param {*} tableId
 * @param {*} exportJobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getBusinessrulesDecisiontableExport(client, tableId, exportJobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/businessrules/decisiontables/{tableId}/exports/{exportJobId}';
  _path = _path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  _path = _path.replace('{' + 'exportJobId' + '}', encodeURIComponent(String(exportJobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * List export jobs for a decision table
 * @param {GenesysPKCEClient} client
 * @param {*} tableId
 * @param { after?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getBusinessrulesDecisiontableExports(client, tableId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { after, pageSize, signal } = options || {};
  let _path = '/api/v2/businessrules/decisiontables/{tableId}/exports';
  _path = _path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));

  const _query = new URLSearchParams();
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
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
 * Get decision table row import job
 * @param {GenesysPKCEClient} client
 * @param {*} tableId
 * @param {*} importJobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getBusinessrulesDecisiontableImport(client, tableId, importJobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/businessrules/decisiontables/{tableId}/imports/{importJobId}';
  _path = _path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  _path = _path.replace('{' + 'importJobId' + '}', encodeURIComponent(String(importJobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * List decision table row import jobs
 * @param {GenesysPKCEClient} client
 * @param {*} tableId
 * @param { after?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getBusinessrulesDecisiontableImports(client, tableId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { after, pageSize, signal } = options || {};
  let _path = '/api/v2/businessrules/decisiontables/{tableId}/imports';
  _path = _path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));

  const _query = new URLSearchParams();
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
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
 * Get a decision table version
 * @param {GenesysPKCEClient} client
 * @param {*} tableId
 * @param {*} tableVersion
 * @param { signal?: AbortSignal } [options]
 */
export async function getBusinessrulesDecisiontableVersion(client, tableId, tableVersion, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}';
  _path = _path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  _path = _path.replace('{' + 'tableVersion' + '}', encodeURIComponent(String(tableVersion)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a decision table row
 * @param {GenesysPKCEClient} client
 * @param {*} tableId
 * @param {*} tableVersion
 * @param {*} rowId
 * @param { signal?: AbortSignal } [options]
 */
export async function getBusinessrulesDecisiontableVersionRow(client, tableId, tableVersion, rowId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/rows/{rowId}';
  _path = _path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  _path = _path.replace('{' + 'tableVersion' + '}', encodeURIComponent(String(tableVersion)));
  _path = _path.replace('{' + 'rowId' + '}', encodeURIComponent(String(rowId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of decision table rows.
 * @param {GenesysPKCEClient} client
 * @param {*} tableId
 * @param {*} tableVersion
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getBusinessrulesDecisiontableVersionRows(client, tableId, tableVersion, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, signal } = options || {};
  let _path = '/api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/rows';
  _path = _path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  _path = _path.replace('{' + 'tableVersion' + '}', encodeURIComponent(String(tableVersion)));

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
 * Fetches all pages for getBusinessrulesDecisiontableVersionRows and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} tableId
 * @param {*} tableVersion
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getBusinessrulesDecisiontableVersionRowsAllPages(client, tableId, tableVersion, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getBusinessrulesDecisiontableVersionRows(client, tableId, tableVersion, nextOpts);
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
 * Get a list of decision table versions
 * @param {GenesysPKCEClient} client
 * @param {*} tableId
 * @param { after?: *, pageSize?: *, status?: *, hasSnapshot?: *, signal?: AbortSignal } [options]
 */
export async function getBusinessrulesDecisiontableVersions(client, tableId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { after, pageSize, status, hasSnapshot, signal } = options || {};
  let _path = '/api/v2/businessrules/decisiontables/{tableId}/versions';
  _path = _path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));

  const _query = new URLSearchParams();
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (Array.isArray(status)) {
    for (const item of status) {
      if (item !== undefined && item !== null) _query.append('status', String(item));
    }
  }
  if (hasSnapshot !== undefined && hasSnapshot !== null) {
    _query.set('hasSnapshot', String(hasSnapshot));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of decision tables.
 * @param {GenesysPKCEClient} client
 * @param { after?: *, pageSize?: *, divisionIds?: *, name?: *, signal?: AbortSignal } [options]
 */
export async function getBusinessrulesDecisiontables(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { after, pageSize, divisionIds, name, signal } = options || {};
  const _path = '/api/v2/businessrules/decisiontables';

  const _query = new URLSearchParams();
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (Array.isArray(divisionIds)) {
    for (const item of divisionIds) {
      if (item !== undefined && item !== null) _query.append('divisionIds', String(item));
    }
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Search for decision tables.
 * @param {GenesysPKCEClient} client
 * @param { after?: *, pageSize?: *, schemaId?: *, name?: *, withPublishedVersion?: *, expand?: *, ids?: *, signal?: AbortSignal } [options]
 */
export async function getBusinessrulesDecisiontablesSearch(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { after, pageSize, schemaId, name, withPublishedVersion, expand, ids, signal } = options || {};
  const _path = '/api/v2/businessrules/decisiontables/search';

  const _query = new URLSearchParams();
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (schemaId !== undefined && schemaId !== null) {
    _query.set('schemaId', String(schemaId));
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (withPublishedVersion !== undefined && withPublishedVersion !== null) {
    _query.set('withPublishedVersion', String(withPublishedVersion));
  }
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }
  if (Array.isArray(ids)) {
    for (const item of ids) {
      if (item !== undefined && item !== null) _query.append('ids', String(item));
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
 * Get a schema
 * @param {GenesysPKCEClient} client
 * @param {*} schemaId
 * @param { signal?: AbortSignal } [options]
 */
export async function getBusinessrulesSchema(client, schemaId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/businessrules/schemas/{schemaId}';
  _path = _path.replace('{' + 'schemaId' + '}', encodeURIComponent(String(schemaId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a schema version
 * @param {GenesysPKCEClient} client
 * @param {*} schemaId
 * @param {*} schemaVersion
 * @param { signal?: AbortSignal } [options]
 */
export async function getBusinessrulesSchemaVersion(client, schemaId, schemaVersion, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/businessrules/schemas/{schemaId}/versions/{schemaVersion}';
  _path = _path.replace('{' + 'schemaId' + '}', encodeURIComponent(String(schemaId)));
  _path = _path.replace('{' + 'schemaVersion' + '}', encodeURIComponent(String(schemaVersion)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * List schema versions
 * @param {GenesysPKCEClient} client
 * @param {*} schemaId
 * @param { before?: *, after?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getBusinessrulesSchemaVersions(client, schemaId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { before, after, pageSize, signal } = options || {};
  let _path = '/api/v2/businessrules/schemas/{schemaId}/versions';
  _path = _path.replace('{' + 'schemaId' + '}', encodeURIComponent(String(schemaId)));

  const _query = new URLSearchParams();
  if (before !== undefined && before !== null) {
    _query.set('before', String(before));
  }
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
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
 * Get a list of schemas.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getBusinessrulesSchemas(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/businessrules/schemas';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a specific named core type.
 * @param {GenesysPKCEClient} client
 * @param {*} coreTypeName
 * @param { signal?: AbortSignal } [options]
 */
export async function getBusinessrulesSchemasCoretype(client, coreTypeName, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/businessrules/schemas/coretypes/{coreTypeName}';
  _path = _path.replace('{' + 'coreTypeName' + '}', encodeURIComponent(String(coreTypeName)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the core types from which all schemas are built.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getBusinessrulesSchemasCoretypes(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/businessrules/schemas/coretypes';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Update a decision table
 * 
 * Required permissions depend on table content: if the table or row contains queue references, routing:queue:view is required in each queue's division. Future platform objects will require their associated permissions in the relevant divisions when the table or row contains references to them.
 * @param {GenesysPKCEClient} client
 * @param {*} tableId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchBusinessrulesDecisiontable(client, tableId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/businessrules/decisiontables/{tableId}';
  _path = _path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));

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
 * Update decision table row import job
 * 
 * Cancels an in-progress import job by supplying a status of Cancelled. Cancellation is idempotent: cancelling a job that is already Cancelled returns 200 with the cancelled job. Cancelling a job that is still Uploading or Processing returns 200. A job that has already finished (Complete or Failed) can no longer be cancelled.
 * @param {GenesysPKCEClient} client
 * @param {*} tableId
 * @param {*} importJobId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchBusinessrulesDecisiontableImport(client, tableId, importJobId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/businessrules/decisiontables/{tableId}/imports/{importJobId}';
  _path = _path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  _path = _path.replace('{' + 'importJobId' + '}', encodeURIComponent(String(importJobId)));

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
 * Update a decision table version
 * @param {GenesysPKCEClient} client
 * @param {*} tableId
 * @param {*} tableVersion
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchBusinessrulesDecisiontableVersion(client, tableId, tableVersion, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}';
  _path = _path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  _path = _path.replace('{' + 'tableVersion' + '}', encodeURIComponent(String(tableVersion)));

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
 * Execute a published decision table
 * 
 * Example request payload: {"inputs":{"schemaPropertykey1":"inputValue1","schemaPropertykey2":"inputValue2"}}
 * @param {GenesysPKCEClient} client
 * @param {*} tableId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postBusinessrulesDecisiontableExecute(client, tableId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/businessrules/decisiontables/{tableId}/execute';
  _path = _path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));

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
 * Create an export job for a decision table version
 * @param {GenesysPKCEClient} client
 * @param {*} tableId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postBusinessrulesDecisiontableExports(client, tableId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/businessrules/decisiontables/{tableId}/exports';
  _path = _path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));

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
 * Create a decision table row import job
 * @param {GenesysPKCEClient} client
 * @param {*} tableId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postBusinessrulesDecisiontableImports(client, tableId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/businessrules/decisiontables/{tableId}/imports';
  _path = _path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));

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
 * Copy a decision table version
 * @param {GenesysPKCEClient} client
 * @param {*} tableId
 * @param {*} tableVersion
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postBusinessrulesDecisiontableVersionCopy(client, tableId, tableVersion, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/copy';
  _path = _path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  _path = _path.replace('{' + 'tableVersion' + '}', encodeURIComponent(String(tableVersion)));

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
 * Execute a decision table version
 * 
 * Example request payload: {"inputs":{"schemaPropertykey1":"inputValue1","schemaPropertykey2":"inputValue2"}}
 * @param {GenesysPKCEClient} client
 * @param {*} tableId
 * @param {*} tableVersion
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postBusinessrulesDecisiontableVersionExecute(client, tableId, tableVersion, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/execute';
  _path = _path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  _path = _path.replace('{' + 'tableVersion' + '}', encodeURIComponent(String(tableVersion)));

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
 * Re-publish a superseded decision table version as the current published version
 * @param {GenesysPKCEClient} client
 * @param {*} tableId
 * @param {*} tableVersion
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postBusinessrulesDecisiontableVersionRollback(client, tableId, tableVersion, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/rollback';
  _path = _path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  _path = _path.replace('{' + 'tableVersion' + '}', encodeURIComponent(String(tableVersion)));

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
 * Create a decision table row
 * 
 * Required permissions depend on table content: if the table or row contains queue references, routing:queue:view is required in each queue's division. Future platform objects will require their associated permissions in the relevant divisions when the table or row contains references to them.
 * @param {GenesysPKCEClient} client
 * @param {*} tableId
 * @param {*} tableVersion
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postBusinessrulesDecisiontableVersionRows(client, tableId, tableVersion, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/rows';
  _path = _path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  _path = _path.replace('{' + 'tableVersion' + '}', encodeURIComponent(String(tableVersion)));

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
 * Bulk add decision table rows
 * 
 * Required permissions depend on table content: if the table or row contains queue references, routing:queue:view is required in each queue's division. Future platform objects will require their associated permissions in the relevant divisions when the table or row contains references to them.
 * @param {GenesysPKCEClient} client
 * @param {*} tableId
 * @param {*} tableVersion
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postBusinessrulesDecisiontableVersionRowsBulkAdd(client, tableId, tableVersion, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/rows/bulk/add';
  _path = _path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  _path = _path.replace('{' + 'tableVersion' + '}', encodeURIComponent(String(tableVersion)));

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
 * Bulk delete decision table rows
 * 
 * Required permissions depend on table content: if the table or row contains queue references, routing:queue:view is required in each queue's division. Future platform objects will require their associated permissions in the relevant divisions when the table or row contains references to them.
 * @param {GenesysPKCEClient} client
 * @param {*} tableId
 * @param {*} tableVersion
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postBusinessrulesDecisiontableVersionRowsBulkRemove(client, tableId, tableVersion, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/rows/bulk/remove';
  _path = _path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  _path = _path.replace('{' + 'tableVersion' + '}', encodeURIComponent(String(tableVersion)));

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
 * Bulk update decision table rows
 * 
 * Required permissions depend on table content: if the table or row contains queue references, routing:queue:view is required in each queue's division. Future platform objects will require their associated permissions in the relevant divisions when the table or row contains references to them.
 * @param {GenesysPKCEClient} client
 * @param {*} tableId
 * @param {*} tableVersion
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postBusinessrulesDecisiontableVersionRowsBulkUpdate(client, tableId, tableVersion, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/rows/bulk/update';
  _path = _path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  _path = _path.replace('{' + 'tableVersion' + '}', encodeURIComponent(String(tableVersion)));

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
 * Search for decision table rows
 * @param {GenesysPKCEClient} client
 * @param {*} tableId
 * @param {*} tableVersion
 * @param {*} body
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function postBusinessrulesDecisiontableVersionRowsSearch(client, tableId, tableVersion, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, signal } = options || {};
  let _path = '/api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/rows/search';
  _path = _path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  _path = _path.replace('{' + 'tableVersion' + '}', encodeURIComponent(String(tableVersion)));

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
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
 * Creates a decision table version snapshot
 * @param {GenesysPKCEClient} client
 * @param {*} tableId
 * @param {*} tableVersion
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postBusinessrulesDecisiontableVersionSnapshot(client, tableId, tableVersion, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/snapshot';
  _path = _path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  _path = _path.replace('{' + 'tableVersion' + '}', encodeURIComponent(String(tableVersion)));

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
 * Update the Business Rules Schema to the latest version for a given decision table version
 * @param {GenesysPKCEClient} client
 * @param {*} tableId
 * @param {*} tableVersion
 * @param { signal?: AbortSignal } [options]
 */
export async function postBusinessrulesDecisiontableVersionSync(client, tableId, tableVersion, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/sync';
  _path = _path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  _path = _path.replace('{' + 'tableVersion' + '}', encodeURIComponent(String(tableVersion)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Create a new decision table version. When sourceVersion is not provided, the draft is created from the published version.
 * @param {GenesysPKCEClient} client
 * @param {*} tableId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postBusinessrulesDecisiontableVersions(client, tableId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/businessrules/decisiontables/{tableId}/versions';
  _path = _path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));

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
 * Create a decision table
 * 
 * Required permissions depend on table content: if the table or row contains queue references, routing:queue:view is required in each queue's division. Future platform objects will require their associated permissions in the relevant divisions when the table or row contains references to them.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postBusinessrulesDecisiontables(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/businessrules/decisiontables';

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
 * Create a schema
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postBusinessrulesSchemas(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/businessrules/schemas';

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
 * Publish a decision table version
 * @param {GenesysPKCEClient} client
 * @param {*} tableId
 * @param {*} tableVersion
 * @param { signal?: AbortSignal } [options]
 */
export async function putBusinessrulesDecisiontableVersionPublish(client, tableId, tableVersion, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/publish';
  _path = _path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  _path = _path.replace('{' + 'tableVersion' + '}', encodeURIComponent(String(tableVersion)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Full update a decision table row
 * 
 * Required permissions depend on table content: if the table or row contains queue references, routing:queue:view is required in each queue's division. Future platform objects will require their associated permissions in the relevant divisions when the table or row contains references to them.
 * @param {GenesysPKCEClient} client
 * @param {*} tableId
 * @param {*} tableVersion
 * @param {*} rowId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putBusinessrulesDecisiontableVersionRow(client, tableId, tableVersion, rowId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/rows/{rowId}';
  _path = _path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  _path = _path.replace('{' + 'tableVersion' + '}', encodeURIComponent(String(tableVersion)));
  _path = _path.replace('{' + 'rowId' + '}', encodeURIComponent(String(rowId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update a schema
 * @param {GenesysPKCEClient} client
 * @param {*} schemaId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putBusinessrulesSchema(client, schemaId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/businessrules/schemas/{schemaId}';
  _path = _path.replace('{' + 'schemaId' + '}', encodeURIComponent(String(schemaId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

