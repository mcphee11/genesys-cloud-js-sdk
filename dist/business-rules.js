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
  let path = '/api/v2/businessrules/decisiontables/{tableId}';
  path = path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));

  const query = new URLSearchParams();
  if (forceDelete !== undefined && forceDelete !== null) {
    query.set('forceDelete', String(forceDelete));
  }

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/businessrules/decisiontables/{tableId}/exports/{exportJobId}';
  path = path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  path = path.replace('{' + 'exportJobId' + '}', encodeURIComponent(String(exportJobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/businessrules/decisiontables/{tableId}/imports/{importJobId}';
  path = path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  path = path.replace('{' + 'importJobId' + '}', encodeURIComponent(String(importJobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}';
  path = path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  path = path.replace('{' + 'tableVersion' + '}', encodeURIComponent(String(tableVersion)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/rows/{rowId}';
  path = path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  path = path.replace('{' + 'tableVersion' + '}', encodeURIComponent(String(tableVersion)));
  path = path.replace('{' + 'rowId' + '}', encodeURIComponent(String(rowId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/snapshot';
  path = path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  path = path.replace('{' + 'tableVersion' + '}', encodeURIComponent(String(tableVersion)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/businessrules/schemas/{schemaId}';
  path = path.replace('{' + 'schemaId' + '}', encodeURIComponent(String(schemaId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/businessrules/decisiontables/{tableId}';
  path = path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/businessrules/decisiontables/{tableId}/exports/{exportJobId}';
  path = path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  path = path.replace('{' + 'exportJobId' + '}', encodeURIComponent(String(exportJobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/businessrules/decisiontables/{tableId}/exports';
  path = path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));

  const query = new URLSearchParams();
  if (after !== undefined && after !== null) {
    query.set('after', String(after));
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
  let path = '/api/v2/businessrules/decisiontables/{tableId}/imports/{importJobId}';
  path = path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  path = path.replace('{' + 'importJobId' + '}', encodeURIComponent(String(importJobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/businessrules/decisiontables/{tableId}/imports';
  path = path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));

  const query = new URLSearchParams();
  if (after !== undefined && after !== null) {
    query.set('after', String(after));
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
  let path = '/api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}';
  path = path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  path = path.replace('{' + 'tableVersion' + '}', encodeURIComponent(String(tableVersion)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/rows/{rowId}';
  path = path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  path = path.replace('{' + 'tableVersion' + '}', encodeURIComponent(String(tableVersion)));
  path = path.replace('{' + 'rowId' + '}', encodeURIComponent(String(rowId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/rows';
  path = path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  path = path.replace('{' + 'tableVersion' + '}', encodeURIComponent(String(tableVersion)));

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
  let path = '/api/v2/businessrules/decisiontables/{tableId}/versions';
  path = path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));

  const query = new URLSearchParams();
  if (after !== undefined && after !== null) {
    query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (Array.isArray(status)) {
    for (const item of status) {
      if (item !== undefined && item !== null) query.append('status', String(item));
    }
  }
  if (hasSnapshot !== undefined && hasSnapshot !== null) {
    query.set('hasSnapshot', String(hasSnapshot));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/businessrules/decisiontables';

  const query = new URLSearchParams();
  if (after !== undefined && after !== null) {
    query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (Array.isArray(divisionIds)) {
    for (const item of divisionIds) {
      if (item !== undefined && item !== null) query.append('divisionIds', String(item));
    }
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/businessrules/decisiontables/search';

  const query = new URLSearchParams();
  if (after !== undefined && after !== null) {
    query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (schemaId !== undefined && schemaId !== null) {
    query.set('schemaId', String(schemaId));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (withPublishedVersion !== undefined && withPublishedVersion !== null) {
    query.set('withPublishedVersion', String(withPublishedVersion));
  }
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) query.append('expand', String(item));
    }
  }
  if (Array.isArray(ids)) {
    for (const item of ids) {
      if (item !== undefined && item !== null) query.append('ids', String(item));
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
  let path = '/api/v2/businessrules/schemas/{schemaId}';
  path = path.replace('{' + 'schemaId' + '}', encodeURIComponent(String(schemaId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/businessrules/schemas/{schemaId}/versions/{schemaVersion}';
  path = path.replace('{' + 'schemaId' + '}', encodeURIComponent(String(schemaId)));
  path = path.replace('{' + 'schemaVersion' + '}', encodeURIComponent(String(schemaVersion)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/businessrules/schemas/{schemaId}/versions';
  path = path.replace('{' + 'schemaId' + '}', encodeURIComponent(String(schemaId)));

  const query = new URLSearchParams();
  if (before !== undefined && before !== null) {
    query.set('before', String(before));
  }
  if (after !== undefined && after !== null) {
    query.set('after', String(after));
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
 * Get a list of schemas.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getBusinessrulesSchemas(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/businessrules/schemas';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/businessrules/schemas/coretypes/{coreTypeName}';
  path = path.replace('{' + 'coreTypeName' + '}', encodeURIComponent(String(coreTypeName)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/businessrules/schemas/coretypes';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/businessrules/decisiontables/{tableId}';
  path = path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));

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
  let path = '/api/v2/businessrules/decisiontables/{tableId}/imports/{importJobId}';
  path = path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  path = path.replace('{' + 'importJobId' + '}', encodeURIComponent(String(importJobId)));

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
  let path = '/api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}';
  path = path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  path = path.replace('{' + 'tableVersion' + '}', encodeURIComponent(String(tableVersion)));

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
  let path = '/api/v2/businessrules/decisiontables/{tableId}/execute';
  path = path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));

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
  let path = '/api/v2/businessrules/decisiontables/{tableId}/exports';
  path = path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));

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
  let path = '/api/v2/businessrules/decisiontables/{tableId}/imports';
  path = path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));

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
  let path = '/api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/copy';
  path = path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  path = path.replace('{' + 'tableVersion' + '}', encodeURIComponent(String(tableVersion)));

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
  let path = '/api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/execute';
  path = path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  path = path.replace('{' + 'tableVersion' + '}', encodeURIComponent(String(tableVersion)));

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
  let path = '/api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/rollback';
  path = path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  path = path.replace('{' + 'tableVersion' + '}', encodeURIComponent(String(tableVersion)));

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
  let path = '/api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/rows';
  path = path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  path = path.replace('{' + 'tableVersion' + '}', encodeURIComponent(String(tableVersion)));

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
  let path = '/api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/rows/bulk/add';
  path = path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  path = path.replace('{' + 'tableVersion' + '}', encodeURIComponent(String(tableVersion)));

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
  let path = '/api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/rows/bulk/remove';
  path = path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  path = path.replace('{' + 'tableVersion' + '}', encodeURIComponent(String(tableVersion)));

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
  let path = '/api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/rows/bulk/update';
  path = path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  path = path.replace('{' + 'tableVersion' + '}', encodeURIComponent(String(tableVersion)));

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
  let path = '/api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/rows/search';
  path = path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  path = path.replace('{' + 'tableVersion' + '}', encodeURIComponent(String(tableVersion)));

  const query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }

  const headers = {};

  return client.request('POST', path, {
    query,
    headers,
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
  let path = '/api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/snapshot';
  path = path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  path = path.replace('{' + 'tableVersion' + '}', encodeURIComponent(String(tableVersion)));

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
  let path = '/api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/sync';
  path = path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  path = path.replace('{' + 'tableVersion' + '}', encodeURIComponent(String(tableVersion)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('POST', path, {
    query,
    headers,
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
  let path = '/api/v2/businessrules/decisiontables/{tableId}/versions';
  path = path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));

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
  const path = '/api/v2/businessrules/decisiontables';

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
  const path = '/api/v2/businessrules/schemas';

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
  let path = '/api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/publish';
  path = path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  path = path.replace('{' + 'tableVersion' + '}', encodeURIComponent(String(tableVersion)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('PUT', path, {
    query,
    headers,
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
  let path = '/api/v2/businessrules/decisiontables/{tableId}/versions/{tableVersion}/rows/{rowId}';
  path = path.replace('{' + 'tableId' + '}', encodeURIComponent(String(tableId)));
  path = path.replace('{' + 'tableVersion' + '}', encodeURIComponent(String(tableVersion)));
  path = path.replace('{' + 'rowId' + '}', encodeURIComponent(String(rowId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('PUT', path, {
    query,
    headers,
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
  let path = '/api/v2/businessrules/schemas/{schemaId}';
  path = path.replace('{' + 'schemaId' + '}', encodeURIComponent(String(schemaId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('PUT', path, {
    query,
    headers,
    body,
    signal,
  });
}

