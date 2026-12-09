import { GenesysPKCEClient } from './client.js';

/**
 * Delete connection
 * @param {GenesysPKCEClient} client
 * @param {*} connectionId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteKnowledgeConnection(client, connectionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/connections/{connectionId}';
  _path = _path.replace('{' + 'connectionId' + '}', encodeURIComponent(String(connectionId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete knowledge base
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteKnowledgeKnowledgebase(client, knowledgeBaseId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete category
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} categoryId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteKnowledgeKnowledgebaseCategory(client, knowledgeBaseId, categoryId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/categories/{categoryId}';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
  _path = _path.replace('{' + 'categoryId' + '}', encodeURIComponent(String(categoryId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete document.
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} documentId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteKnowledgeKnowledgebaseDocument(client, knowledgeBaseId, documentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/{documentId}';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
  _path = _path.replace('{' + 'documentId' + '}', encodeURIComponent(String(documentId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a variation for a document.
 * @param {GenesysPKCEClient} client
 * @param {*} documentVariationId
 * @param {*} documentId
 * @param {*} knowledgeBaseId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteKnowledgeKnowledgebaseDocumentVariation(client, documentVariationId, documentId, knowledgeBaseId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/{documentId}/variations/{documentVariationId}';
  _path = _path.replace('{' + 'documentVariationId' + '}', encodeURIComponent(String(documentVariationId)));
  _path = _path.replace('{' + 'documentId' + '}', encodeURIComponent(String(documentId)));
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete export job
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} exportJobId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteKnowledgeKnowledgebaseExportJob(client, knowledgeBaseId, exportJobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/export/jobs/{exportJobId}';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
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
 * Delete import job
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} importJobId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteKnowledgeKnowledgebaseImportJob(client, knowledgeBaseId, importJobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/import/jobs/{importJobId}';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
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
 * Delete label
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} labelId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteKnowledgeKnowledgebaseLabel(client, knowledgeBaseId, labelId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/labels/{labelId}';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
  _path = _path.replace('{' + 'labelId' + '}', encodeURIComponent(String(labelId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete Salesforce Knowledge integration source
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} sourceId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteKnowledgeKnowledgebaseSourcesSalesforceSourceId(client, knowledgeBaseId, sourceId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/sources/salesforce/{sourceId}';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
  _path = _path.replace('{' + 'sourceId' + '}', encodeURIComponent(String(sourceId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete ServiceNow Knowledge integration source
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} sourceId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteKnowledgeKnowledgebaseSourcesServicenowSourceId(client, knowledgeBaseId, sourceId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/sources/servicenow/{sourceId}';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
  _path = _path.replace('{' + 'sourceId' + '}', encodeURIComponent(String(sourceId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete synchronization job
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} syncJobId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteKnowledgeKnowledgebaseSynchronizeJob(client, knowledgeBaseId, syncJobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/synchronize/jobs/{syncJobId}';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
  _path = _path.replace('{' + 'syncJobId' + '}', encodeURIComponent(String(syncJobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete Knowledge setting.
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeSettingId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteKnowledgeSetting(client, knowledgeSettingId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/settings/{knowledgeSettingId}';
  _path = _path.replace('{' + 'knowledgeSettingId' + '}', encodeURIComponent(String(knowledgeSettingId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete source
 * @param {GenesysPKCEClient} client
 * @param {*} sourceId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteKnowledgeSource(client, sourceId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/sources/{sourceId}';
  _path = _path.replace('{' + 'sourceId' + '}', encodeURIComponent(String(sourceId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Remove a deletion entry associated with the synchronization
 * @param {GenesysPKCEClient} client
 * @param {*} sourceId
 * @param {*} synchronizationId
 * @param {*} fileId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteKnowledgeSourceSynchronizationDeletion(client, sourceId, synchronizationId, fileId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/sources/{sourceId}/synchronizations/{synchronizationId}/deletions/{fileId}';
  _path = _path.replace('{' + 'sourceId' + '}', encodeURIComponent(String(sourceId)));
  _path = _path.replace('{' + 'synchronizationId' + '}', encodeURIComponent(String(synchronizationId)));
  _path = _path.replace('{' + 'fileId' + '}', encodeURIComponent(String(fileId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Remove a file upload entry associated with the synchronization
 * @param {GenesysPKCEClient} client
 * @param {*} sourceId
 * @param {*} synchronizationId
 * @param {*} fileId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteKnowledgeSourceSynchronizationUpload(client, sourceId, synchronizationId, fileId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/sources/{sourceId}/synchronizations/{synchronizationId}/uploads/{fileId}';
  _path = _path.replace('{' + 'sourceId' + '}', encodeURIComponent(String(sourceId)));
  _path = _path.replace('{' + 'synchronizationId' + '}', encodeURIComponent(String(synchronizationId)));
  _path = _path.replace('{' + 'fileId' + '}', encodeURIComponent(String(fileId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get connection
 * @param {GenesysPKCEClient} client
 * @param {*} connectionId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getKnowledgeConnection(client, connectionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/knowledge/connections/{connectionId}';
  _path = _path.replace('{' + 'connectionId' + '}', encodeURIComponent(String(connectionId)));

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
 * Get connection options
 * @param {GenesysPKCEClient} client
 * @param {*} connectionId
 * @param { after?: *, pageSize?: *, parentId?: *, signal?: AbortSignal } [options]
 */
export async function getKnowledgeConnectionOptions(client, connectionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { after, pageSize, parentId, signal } = options || {};
  let _path = '/api/v2/knowledge/connections/{connectionId}/options';
  _path = _path.replace('{' + 'connectionId' + '}', encodeURIComponent(String(connectionId)));

  const _query = new URLSearchParams();
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (parentId !== undefined && parentId !== null) {
    _query.set('parentId', String(parentId));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get connections
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getKnowledgeConnections(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/knowledge/connections';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get categories
 * @param {GenesysPKCEClient} client
 * @param {*} sessionId
 * @param { before?: *, after?: *, pageSize?: *, parentId?: *, isRoot?: *, name?: *, sortBy?: *, expand?: *, includeDocumentCount?: *, signal?: AbortSignal } [options]
 */
export async function getKnowledgeGuestSessionCategories(client, sessionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { before, after, pageSize, parentId, isRoot, name, sortBy, expand, includeDocumentCount, signal } = options || {};
  let _path = '/api/v2/knowledge/guest/sessions/{sessionId}/categories';
  _path = _path.replace('{' + 'sessionId' + '}', encodeURIComponent(String(sessionId)));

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
  if (parentId !== undefined && parentId !== null) {
    _query.set('parentId', String(parentId));
  }
  if (isRoot !== undefined && isRoot !== null) {
    _query.set('isRoot', String(isRoot));
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (expand !== undefined && expand !== null) {
    _query.set('expand', String(expand));
  }
  if (includeDocumentCount !== undefined && includeDocumentCount !== null) {
    _query.set('includeDocumentCount', String(includeDocumentCount));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a knowledge document by ID.
 * @param {GenesysPKCEClient} client
 * @param {*} sessionId
 * @param {*} documentId
 * @param { signal?: AbortSignal } [options]
 */
export async function getKnowledgeGuestSessionDocument(client, sessionId, documentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/guest/sessions/{sessionId}/documents/{documentId}';
  _path = _path.replace('{' + 'sessionId' + '}', encodeURIComponent(String(sessionId)));
  _path = _path.replace('{' + 'documentId' + '}', encodeURIComponent(String(documentId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get documents.
 * @param {GenesysPKCEClient} client
 * @param {*} sessionId
 * @param { categoryId?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getKnowledgeGuestSessionDocuments(client, sessionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { categoryId, pageSize, signal } = options || {};
  let _path = '/api/v2/knowledge/guest/sessions/{sessionId}/documents';
  _path = _path.replace('{' + 'sessionId' + '}', encodeURIComponent(String(sessionId)));

  const _query = new URLSearchParams();
  if (Array.isArray(categoryId)) {
    for (const item of categoryId) {
      if (item !== undefined && item !== null) _query.append('categoryId', String(item));
    }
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
 * Get sync options available for a knowledge-connect integration
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param { knowledgeBaseIds?: *, signal?: AbortSignal } [options]
 */
export async function getKnowledgeIntegrationOptions(client, integrationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { knowledgeBaseIds, signal } = options || {};
  let _path = '/api/v2/knowledge/integrations/{integrationId}/options';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

  const _query = new URLSearchParams();
  if (Array.isArray(knowledgeBaseIds)) {
    for (const item of knowledgeBaseIds) {
      if (item !== undefined && item !== null) _query.append('knowledgeBaseIds', String(item));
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
 * Get knowledge base
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param { signal?: AbortSignal } [options]
 */
export async function getKnowledgeKnowledgebase(client, knowledgeBaseId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get categories
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param { before?: *, after?: *, pageSize?: *, parentId?: *, isRoot?: *, name?: *, sortBy?: *, expand?: *, includeDocumentCount?: *, signal?: AbortSignal } [options]
 */
export async function getKnowledgeKnowledgebaseCategories(client, knowledgeBaseId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { before, after, pageSize, parentId, isRoot, name, sortBy, expand, includeDocumentCount, signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/categories';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));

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
  if (parentId !== undefined && parentId !== null) {
    _query.set('parentId', String(parentId));
  }
  if (isRoot !== undefined && isRoot !== null) {
    _query.set('isRoot', String(isRoot));
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (expand !== undefined && expand !== null) {
    _query.set('expand', String(expand));
  }
  if (includeDocumentCount !== undefined && includeDocumentCount !== null) {
    _query.set('includeDocumentCount', String(includeDocumentCount));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get category
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} categoryId
 * @param { signal?: AbortSignal } [options]
 */
export async function getKnowledgeKnowledgebaseCategory(client, knowledgeBaseId, categoryId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/categories/{categoryId}';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
  _path = _path.replace('{' + 'categoryId' + '}', encodeURIComponent(String(categoryId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get document.
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} documentId
 * @param { expand?: *, state?: *, signal?: AbortSignal } [options]
 */
export async function getKnowledgeKnowledgebaseDocument(client, knowledgeBaseId, documentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, state, signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/{documentId}';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
  _path = _path.replace('{' + 'documentId' + '}', encodeURIComponent(String(documentId)));

  const _query = new URLSearchParams();
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }
  if (state !== undefined && state !== null) {
    _query.set('state', String(state));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of feedback records given on a document
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} documentId
 * @param { before?: *, after?: *, pageSize?: *, onlyCommented?: *, documentVersionId?: *, documentVariationId?: *, appType?: *, queryType?: *, userId?: *, queueId?: *, state?: *, signal?: AbortSignal } [options]
 */
export async function getKnowledgeKnowledgebaseDocumentFeedback(client, knowledgeBaseId, documentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { before, after, pageSize, onlyCommented, documentVersionId, documentVariationId, appType, queryType, userId, queueId, state, signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/{documentId}/feedback';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
  _path = _path.replace('{' + 'documentId' + '}', encodeURIComponent(String(documentId)));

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
  if (onlyCommented !== undefined && onlyCommented !== null) {
    _query.set('onlyCommented', String(onlyCommented));
  }
  if (documentVersionId !== undefined && documentVersionId !== null) {
    _query.set('documentVersionId', String(documentVersionId));
  }
  if (documentVariationId !== undefined && documentVariationId !== null) {
    _query.set('documentVariationId', String(documentVariationId));
  }
  if (appType !== undefined && appType !== null) {
    _query.set('appType', String(appType));
  }
  if (queryType !== undefined && queryType !== null) {
    _query.set('queryType', String(queryType));
  }
  if (userId !== undefined && userId !== null) {
    _query.set('userId', String(userId));
  }
  if (queueId !== undefined && queueId !== null) {
    _query.set('queueId', String(queueId));
  }
  if (state !== undefined && state !== null) {
    _query.set('state', String(state));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a single feedback record given on a document
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} documentId
 * @param {*} feedbackId
 * @param { signal?: AbortSignal } [options]
 */
export async function getKnowledgeKnowledgebaseDocumentFeedbackFeedbackId(client, knowledgeBaseId, documentId, feedbackId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/{documentId}/feedback/{feedbackId}';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
  _path = _path.replace('{' + 'documentId' + '}', encodeURIComponent(String(documentId)));
  _path = _path.replace('{' + 'feedbackId' + '}', encodeURIComponent(String(feedbackId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a variation for a document.
 * @param {GenesysPKCEClient} client
 * @param {*} documentVariationId
 * @param {*} documentId
 * @param {*} knowledgeBaseId
 * @param { documentState?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getKnowledgeKnowledgebaseDocumentVariation(client, documentVariationId, documentId, knowledgeBaseId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { documentState, expand, signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/{documentId}/variations/{documentVariationId}';
  _path = _path.replace('{' + 'documentVariationId' + '}', encodeURIComponent(String(documentVariationId)));
  _path = _path.replace('{' + 'documentId' + '}', encodeURIComponent(String(documentId)));
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));

  const _query = new URLSearchParams();
  if (documentState !== undefined && documentState !== null) {
    _query.set('documentState', String(documentState));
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
 * Get variations for a document.
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} documentId
 * @param { before?: *, after?: *, pageSize?: *, documentState?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getKnowledgeKnowledgebaseDocumentVariations(client, knowledgeBaseId, documentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { before, after, pageSize, documentState, expand, signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/{documentId}/variations';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
  _path = _path.replace('{' + 'documentId' + '}', encodeURIComponent(String(documentId)));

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
  if (documentState !== undefined && documentState !== null) {
    _query.set('documentState', String(documentState));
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
 * Get document version.
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} documentId
 * @param {*} versionId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getKnowledgeKnowledgebaseDocumentVersion(client, knowledgeBaseId, documentId, versionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/{documentId}/versions/{versionId}';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
  _path = _path.replace('{' + 'documentId' + '}', encodeURIComponent(String(documentId)));
  _path = _path.replace('{' + 'versionId' + '}', encodeURIComponent(String(versionId)));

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
 * Get variation for the given document version.
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} documentId
 * @param {*} versionId
 * @param {*} variationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getKnowledgeKnowledgebaseDocumentVersionVariation(client, knowledgeBaseId, documentId, versionId, variationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/{documentId}/versions/{versionId}/variations/{variationId}';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
  _path = _path.replace('{' + 'documentId' + '}', encodeURIComponent(String(documentId)));
  _path = _path.replace('{' + 'versionId' + '}', encodeURIComponent(String(versionId)));
  _path = _path.replace('{' + 'variationId' + '}', encodeURIComponent(String(variationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get variations for the given document version.
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} documentId
 * @param {*} versionId
 * @param { before?: *, after?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getKnowledgeKnowledgebaseDocumentVersionVariations(client, knowledgeBaseId, documentId, versionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { before, after, pageSize, signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/{documentId}/versions/{versionId}/variations';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
  _path = _path.replace('{' + 'documentId' + '}', encodeURIComponent(String(documentId)));
  _path = _path.replace('{' + 'versionId' + '}', encodeURIComponent(String(versionId)));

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
 * Get document versions.
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} documentId
 * @param { before?: *, after?: *, pageSize?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getKnowledgeKnowledgebaseDocumentVersions(client, knowledgeBaseId, documentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { before, after, pageSize, expand, signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/{documentId}/versions';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
  _path = _path.replace('{' + 'documentId' + '}', encodeURIComponent(String(documentId)));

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
 * Get documents.
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param { before?: *, after?: *, pageSize?: *, interval?: *, documentId?: *, categoryId?: *, includeSubcategories?: *, includeDrafts?: *, labelIds?: *, expand?: *, externalIds?: *, signal?: AbortSignal } [options]
 */
export async function getKnowledgeKnowledgebaseDocuments(client, knowledgeBaseId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { before, after, pageSize, interval, documentId, categoryId, includeSubcategories, includeDrafts, labelIds, expand, externalIds, signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));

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
  if (interval !== undefined && interval !== null) {
    _query.set('interval', String(interval));
  }
  if (Array.isArray(documentId)) {
    for (const item of documentId) {
      if (item !== undefined && item !== null) _query.append('documentId', String(item));
    }
  }
  if (Array.isArray(categoryId)) {
    for (const item of categoryId) {
      if (item !== undefined && item !== null) _query.append('categoryId', String(item));
    }
  }
  if (includeSubcategories !== undefined && includeSubcategories !== null) {
    _query.set('includeSubcategories', String(includeSubcategories));
  }
  if (includeDrafts !== undefined && includeDrafts !== null) {
    _query.set('includeDrafts', String(includeDrafts));
  }
  if (Array.isArray(labelIds)) {
    for (const item of labelIds) {
      if (item !== undefined && item !== null) _query.append('labelIds', String(item));
    }
  }
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }
  if (Array.isArray(externalIds)) {
    for (const item of externalIds) {
      if (item !== undefined && item !== null) _query.append('externalIds', String(item));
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
 * Get a list of feedback records given on documents in a knowledge base
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param { before?: *, after?: *, pageSize?: *, onlyCommented?: *, documentVersionId?: *, documentVariationId?: *, appType?: *, queryType?: *, userId?: *, queueId?: *, state?: *, signal?: AbortSignal } [options]
 */
export async function getKnowledgeKnowledgebaseDocumentsFeedback(client, knowledgeBaseId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { before, after, pageSize, onlyCommented, documentVersionId, documentVariationId, appType, queryType, userId, queueId, state, signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/feedback';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));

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
  if (onlyCommented !== undefined && onlyCommented !== null) {
    _query.set('onlyCommented', String(onlyCommented));
  }
  if (documentVersionId !== undefined && documentVersionId !== null) {
    _query.set('documentVersionId', String(documentVersionId));
  }
  if (documentVariationId !== undefined && documentVariationId !== null) {
    _query.set('documentVariationId', String(documentVariationId));
  }
  if (appType !== undefined && appType !== null) {
    _query.set('appType', String(appType));
  }
  if (queryType !== undefined && queryType !== null) {
    _query.set('queryType', String(queryType));
  }
  if (userId !== undefined && userId !== null) {
    _query.set('userId', String(userId));
  }
  if (queueId !== undefined && queueId !== null) {
    _query.set('queueId', String(queueId));
  }
  if (state !== undefined && state !== null) {
    _query.set('state', String(state));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get export job report
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} exportJobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getKnowledgeKnowledgebaseExportJob(client, knowledgeBaseId, exportJobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/export/jobs/{exportJobId}';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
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
 * Get import job report
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} importJobId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getKnowledgeKnowledgebaseImportJob(client, knowledgeBaseId, importJobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/import/jobs/{importJobId}';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
  _path = _path.replace('{' + 'importJobId' + '}', encodeURIComponent(String(importJobId)));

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
 * Get label
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} labelId
 * @param { signal?: AbortSignal } [options]
 */
export async function getKnowledgeKnowledgebaseLabel(client, knowledgeBaseId, labelId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/labels/{labelId}';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
  _path = _path.replace('{' + 'labelId' + '}', encodeURIComponent(String(labelId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get labels
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param { before?: *, after?: *, pageSize?: *, name?: *, includeDocumentCount?: *, signal?: AbortSignal } [options]
 */
export async function getKnowledgeKnowledgebaseLabels(client, knowledgeBaseId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { before, after, pageSize, name, includeDocumentCount, signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/labels';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));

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
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (includeDocumentCount !== undefined && includeDocumentCount !== null) {
    _query.set('includeDocumentCount', String(includeDocumentCount));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get operations
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param { before?: *, after?: *, pageSize?: *, userId?: *, type?: *, status?: *, interval?: *, sourceId?: *, signal?: AbortSignal } [options]
 */
export async function getKnowledgeKnowledgebaseOperations(client, knowledgeBaseId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { before, after, pageSize, userId, type, status, interval, sourceId, signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/operations';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));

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
  if (Array.isArray(userId)) {
    for (const item of userId) {
      if (item !== undefined && item !== null) _query.append('userId', String(item));
    }
  }
  if (Array.isArray(type)) {
    for (const item of type) {
      if (item !== undefined && item !== null) _query.append('type', String(item));
    }
  }
  if (Array.isArray(status)) {
    for (const item of status) {
      if (item !== undefined && item !== null) _query.append('status', String(item));
    }
  }
  if (interval !== undefined && interval !== null) {
    _query.set('interval', String(interval));
  }
  if (Array.isArray(sourceId)) {
    for (const item of sourceId) {
      if (item !== undefined && item !== null) _query.append('sourceId', String(item));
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
 * Get ids of operation creator users and oauth clients
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param { signal?: AbortSignal } [options]
 */
export async function getKnowledgeKnowledgebaseOperationsUsersQuery(client, knowledgeBaseId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/operations/users/query';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get parse job report
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} parseJobId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getKnowledgeKnowledgebaseParseJob(client, knowledgeBaseId, parseJobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/parse/jobs/{parseJobId}';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
  _path = _path.replace('{' + 'parseJobId' + '}', encodeURIComponent(String(parseJobId)));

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
 * Get Knowledge integration sources
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param { type?: *, expand?: *, ids?: *, signal?: AbortSignal } [options]
 */
export async function getKnowledgeKnowledgebaseSources(client, knowledgeBaseId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { type, expand, ids, signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/sources';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));

  const _query = new URLSearchParams();
  if (type !== undefined && type !== null) {
    _query.set('type', String(type));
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
 * Get Salesforce Knowledge integration source
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} sourceId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getKnowledgeKnowledgebaseSourcesSalesforceSourceId(client, knowledgeBaseId, sourceId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/sources/salesforce/{sourceId}';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
  _path = _path.replace('{' + 'sourceId' + '}', encodeURIComponent(String(sourceId)));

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
 * Get ServiceNow Knowledge integration source
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} sourceId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getKnowledgeKnowledgebaseSourcesServicenowSourceId(client, knowledgeBaseId, sourceId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/sources/servicenow/{sourceId}';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
  _path = _path.replace('{' + 'sourceId' + '}', encodeURIComponent(String(sourceId)));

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
 * Get synchronization job report
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} syncJobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getKnowledgeKnowledgebaseSynchronizeJob(client, knowledgeBaseId, syncJobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/synchronize/jobs/{syncJobId}';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
  _path = _path.replace('{' + 'syncJobId' + '}', encodeURIComponent(String(syncJobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get knowledge base unanswered group for a particular groupId
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} groupId
 * @param { app?: *, dateStart?: *, dateEnd?: *, signal?: AbortSignal } [options]
 */
export async function getKnowledgeKnowledgebaseUnansweredGroup(client, knowledgeBaseId, groupId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { app, dateStart, dateEnd, signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/unanswered/groups/{groupId}';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
  _path = _path.replace('{' + 'groupId' + '}', encodeURIComponent(String(groupId)));

  const _query = new URLSearchParams();
  if (app !== undefined && app !== null) {
    _query.set('app', String(app));
  }
  if (dateStart !== undefined && dateStart !== null) {
    _query.set('dateStart', String(dateStart));
  }
  if (dateEnd !== undefined && dateEnd !== null) {
    _query.set('dateEnd', String(dateEnd));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get knowledge base unanswered phrase group for a particular phraseGroupId
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} groupId
 * @param {*} phraseGroupId
 * @param { app?: *, dateStart?: *, dateEnd?: *, signal?: AbortSignal } [options]
 */
export async function getKnowledgeKnowledgebaseUnansweredGroupPhrasegroup(client, knowledgeBaseId, groupId, phraseGroupId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { app, dateStart, dateEnd, signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/unanswered/groups/{groupId}/phrasegroups/{phraseGroupId}';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
  _path = _path.replace('{' + 'groupId' + '}', encodeURIComponent(String(groupId)));
  _path = _path.replace('{' + 'phraseGroupId' + '}', encodeURIComponent(String(phraseGroupId)));

  const _query = new URLSearchParams();
  if (app !== undefined && app !== null) {
    _query.set('app', String(app));
  }
  if (dateStart !== undefined && dateStart !== null) {
    _query.set('dateStart', String(dateStart));
  }
  if (dateEnd !== undefined && dateEnd !== null) {
    _query.set('dateEnd', String(dateEnd));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get knowledge base unanswered groups
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param { app?: *, dateStart?: *, dateEnd?: *, signal?: AbortSignal } [options]
 */
export async function getKnowledgeKnowledgebaseUnansweredGroups(client, knowledgeBaseId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { app, dateStart, dateEnd, signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/unanswered/groups';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));

  const _query = new URLSearchParams();
  if (app !== undefined && app !== null) {
    _query.set('app', String(app));
  }
  if (dateStart !== undefined && dateStart !== null) {
    _query.set('dateStart', String(dateStart));
  }
  if (dateEnd !== undefined && dateEnd !== null) {
    _query.set('dateEnd', String(dateEnd));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get content upload from URL job status
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getKnowledgeKnowledgebaseUploadsUrlsJob(client, knowledgeBaseId, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/uploads/urls/jobs/{jobId}';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get knowledge bases
 * @param {GenesysPKCEClient} client
 * @param { before?: *, after?: *, limit?: *, pageSize?: *, name?: *, coreLanguage?: *, published?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getKnowledgeKnowledgebases(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { before, after, limit, pageSize, name, coreLanguage, published, sortBy, sortOrder, signal } = options || {};
  const _path = '/api/v2/knowledge/knowledgebases';

  const _query = new URLSearchParams();
  if (before !== undefined && before !== null) {
    _query.set('before', String(before));
  }
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }
  if (limit !== undefined && limit !== null) {
    _query.set('limit', String(limit));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (coreLanguage !== undefined && coreLanguage !== null) {
    _query.set('coreLanguage', String(coreLanguage));
  }
  if (published !== undefined && published !== null) {
    _query.set('published', String(published));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get Knowledge setting.
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeSettingId
 * @param { signal?: AbortSignal } [options]
 */
export async function getKnowledgeSetting(client, knowledgeSettingId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/settings/{knowledgeSettingId}';
  _path = _path.replace('{' + 'knowledgeSettingId' + '}', encodeURIComponent(String(knowledgeSettingId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get Knowledge settings.
 * @param {GenesysPKCEClient} client
 * @param { before?: *, after?: *, pageSize?: *, name?: *, sourceId?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getKnowledgeSettings(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { before, after, pageSize, name, sourceId, sortBy, sortOrder, signal } = options || {};
  const _path = '/api/v2/knowledge/settings';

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
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (sourceId !== undefined && sourceId !== null) {
    _query.set('sourceId', String(sourceId));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get source
 * @param {GenesysPKCEClient} client
 * @param {*} sourceId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getKnowledgeSource(client, sourceId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/knowledge/sources/{sourceId}';
  _path = _path.replace('{' + 'sourceId' + '}', encodeURIComponent(String(sourceId)));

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
 * Get a specific synchronization of a source.
 * @param {GenesysPKCEClient} client
 * @param {*} sourceId
 * @param {*} synchronizationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getKnowledgeSourceSynchronization(client, sourceId, synchronizationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/sources/{sourceId}/synchronizations/{synchronizationId}';
  _path = _path.replace('{' + 'sourceId' + '}', encodeURIComponent(String(sourceId)));
  _path = _path.replace('{' + 'synchronizationId' + '}', encodeURIComponent(String(synchronizationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a deletion entry associated with the synchronization
 * @param {GenesysPKCEClient} client
 * @param {*} sourceId
 * @param {*} synchronizationId
 * @param {*} fileId
 * @param { signal?: AbortSignal } [options]
 */
export async function getKnowledgeSourceSynchronizationDeletion(client, sourceId, synchronizationId, fileId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/sources/{sourceId}/synchronizations/{synchronizationId}/deletions/{fileId}';
  _path = _path.replace('{' + 'sourceId' + '}', encodeURIComponent(String(sourceId)));
  _path = _path.replace('{' + 'synchronizationId' + '}', encodeURIComponent(String(synchronizationId)));
  _path = _path.replace('{' + 'fileId' + '}', encodeURIComponent(String(fileId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get deletion entries associated with the synchronization.
 * @param {GenesysPKCEClient} client
 * @param {*} sourceId
 * @param {*} synchronizationId
 * @param { before?: *, after?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getKnowledgeSourceSynchronizationDeletions(client, sourceId, synchronizationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { before, after, pageSize, signal } = options || {};
  let _path = '/api/v2/knowledge/sources/{sourceId}/synchronizations/{synchronizationId}/deletions';
  _path = _path.replace('{' + 'sourceId' + '}', encodeURIComponent(String(sourceId)));
  _path = _path.replace('{' + 'synchronizationId' + '}', encodeURIComponent(String(synchronizationId)));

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
 * Get a file upload entry associated with the synchronization
 * @param {GenesysPKCEClient} client
 * @param {*} sourceId
 * @param {*} synchronizationId
 * @param {*} fileId
 * @param { signal?: AbortSignal } [options]
 */
export async function getKnowledgeSourceSynchronizationUpload(client, sourceId, synchronizationId, fileId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/sources/{sourceId}/synchronizations/{synchronizationId}/uploads/{fileId}';
  _path = _path.replace('{' + 'sourceId' + '}', encodeURIComponent(String(sourceId)));
  _path = _path.replace('{' + 'synchronizationId' + '}', encodeURIComponent(String(synchronizationId)));
  _path = _path.replace('{' + 'fileId' + '}', encodeURIComponent(String(fileId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get file upload entries associated with the synchronization
 * @param {GenesysPKCEClient} client
 * @param {*} sourceId
 * @param {*} synchronizationId
 * @param { before?: *, after?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getKnowledgeSourceSynchronizationUploads(client, sourceId, synchronizationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { before, after, pageSize, signal } = options || {};
  let _path = '/api/v2/knowledge/sources/{sourceId}/synchronizations/{synchronizationId}/uploads';
  _path = _path.replace('{' + 'sourceId' + '}', encodeURIComponent(String(sourceId)));
  _path = _path.replace('{' + 'synchronizationId' + '}', encodeURIComponent(String(synchronizationId)));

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
 * Get synchronizations of a source.
 * @param {GenesysPKCEClient} client
 * @param {*} sourceId
 * @param { before?: *, after?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getKnowledgeSourceSynchronizations(client, sourceId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { before, after, pageSize, signal } = options || {};
  let _path = '/api/v2/knowledge/sources/{sourceId}/synchronizations';
  _path = _path.replace('{' + 'sourceId' + '}', encodeURIComponent(String(sourceId)));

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
 * List sources
 * @param {GenesysPKCEClient} client
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getKnowledgeSources(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  const _path = '/api/v2/knowledge/sources';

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
 * Get synchronizations of all sources of the organization.
 * @param {GenesysPKCEClient} client
 * @param { before?: *, after?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getKnowledgeSourcesSynchronizations(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { before, after, pageSize, signal } = options || {};
  const _path = '/api/v2/knowledge/sources/synchronizations';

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
 * Get tags across sources for the organization
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, tagName?: *, sourceIds?: *, signal?: AbortSignal } [options]
 */
export async function getKnowledgeSourcesTags(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, tagName, sourceIds, signal } = options || {};
  const _path = '/api/v2/knowledge/sources/tags';

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (tagName !== undefined && tagName !== null) {
    _query.set('tagName', String(tagName));
  }
  if (sourceIds !== undefined && sourceIds !== null) {
    _query.set('sourceIds', String(sourceIds));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getKnowledgeSourcesTags and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, tagName?: *, sourceIds?: *, signal?: AbortSignal } [options]
 */
export async function getKnowledgeSourcesTagsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getKnowledgeSourcesTags(client, nextOpts);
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
 * Get tags grouped by source for the organization
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, tagName?: *, signal?: AbortSignal } [options]
 */
export async function getKnowledgeSourcesTagsGrouped(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, tagName, signal } = options || {};
  const _path = '/api/v2/knowledge/sources/tags/grouped';

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (tagName !== undefined && tagName !== null) {
    _query.set('tagName', String(tagName));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getKnowledgeSourcesTagsGrouped and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, tagName?: *, signal?: AbortSignal } [options]
 */
export async function getKnowledgeSourcesTagsGroupedAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getKnowledgeSourcesTagsGrouped(client, nextOpts);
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
 * Update connection
 * @param {GenesysPKCEClient} client
 * @param {*} connectionId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchKnowledgeConnection(client, connectionId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/connections/{connectionId}';
  _path = _path.replace('{' + 'connectionId' + '}', encodeURIComponent(String(connectionId)));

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
 * Update search result.
 * @param {GenesysPKCEClient} client
 * @param {*} sessionId
 * @param {*} searchId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchKnowledgeGuestSessionDocumentsSearchSearchId(client, sessionId, searchId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/guest/sessions/{sessionId}/documents/search/{searchId}';
  _path = _path.replace('{' + 'sessionId' + '}', encodeURIComponent(String(sessionId)));
  _path = _path.replace('{' + 'searchId' + '}', encodeURIComponent(String(searchId)));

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
 * Update knowledge base
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchKnowledgeKnowledgebase(client, knowledgeBaseId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));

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
 * Update category
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} categoryId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchKnowledgeKnowledgebaseCategory(client, knowledgeBaseId, categoryId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/categories/{categoryId}';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
  _path = _path.replace('{' + 'categoryId' + '}', encodeURIComponent(String(categoryId)));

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
 * Register chunk search result.
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} searchId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchKnowledgeKnowledgebaseChunksSearchSearchId(client, knowledgeBaseId, searchId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/chunks/search/{searchId}';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
  _path = _path.replace('{' + 'searchId' + '}', encodeURIComponent(String(searchId)));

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
 * Update document.
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} documentId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchKnowledgeKnowledgebaseDocument(client, knowledgeBaseId, documentId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/{documentId}';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
  _path = _path.replace('{' + 'documentId' + '}', encodeURIComponent(String(documentId)));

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
 * Update feedback on a document
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} documentId
 * @param {*} feedbackId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchKnowledgeKnowledgebaseDocumentFeedbackFeedbackId(client, knowledgeBaseId, documentId, feedbackId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/{documentId}/feedback/{feedbackId}';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
  _path = _path.replace('{' + 'documentId' + '}', encodeURIComponent(String(documentId)));
  _path = _path.replace('{' + 'feedbackId' + '}', encodeURIComponent(String(feedbackId)));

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
 * Update a variation for a document.
 * @param {GenesysPKCEClient} client
 * @param {*} documentVariationId
 * @param {*} documentId
 * @param {*} knowledgeBaseId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchKnowledgeKnowledgebaseDocumentVariation(client, documentVariationId, documentId, knowledgeBaseId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/{documentId}/variations/{documentVariationId}';
  _path = _path.replace('{' + 'documentVariationId' + '}', encodeURIComponent(String(documentVariationId)));
  _path = _path.replace('{' + 'documentId' + '}', encodeURIComponent(String(documentId)));
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));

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
 * Update search result.
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} searchId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchKnowledgeKnowledgebaseDocumentsSearchSearchId(client, knowledgeBaseId, searchId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/search/{searchId}';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
  _path = _path.replace('{' + 'searchId' + '}', encodeURIComponent(String(searchId)));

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
 * Start import job
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} importJobId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchKnowledgeKnowledgebaseImportJob(client, knowledgeBaseId, importJobId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/import/jobs/{importJobId}';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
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
 * Update label
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} labelId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchKnowledgeKnowledgebaseLabel(client, knowledgeBaseId, labelId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/labels/{labelId}';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
  _path = _path.replace('{' + 'labelId' + '}', encodeURIComponent(String(labelId)));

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
 * Send update to the parse operation
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} parseJobId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchKnowledgeKnowledgebaseParseJob(client, knowledgeBaseId, parseJobId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/parse/jobs/{parseJobId}';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
  _path = _path.replace('{' + 'parseJobId' + '}', encodeURIComponent(String(parseJobId)));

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
 * Update synchronization job
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} syncJobId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchKnowledgeKnowledgebaseSynchronizeJob(client, knowledgeBaseId, syncJobId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/synchronize/jobs/{syncJobId}';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
  _path = _path.replace('{' + 'syncJobId' + '}', encodeURIComponent(String(syncJobId)));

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
 * Update a Knowledge base unanswered phrase group
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} groupId
 * @param {*} phraseGroupId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchKnowledgeKnowledgebaseUnansweredGroupPhrasegroup(client, knowledgeBaseId, groupId, phraseGroupId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/unanswered/groups/{groupId}/phrasegroups/{phraseGroupId}';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
  _path = _path.replace('{' + 'groupId' + '}', encodeURIComponent(String(groupId)));
  _path = _path.replace('{' + 'phraseGroupId' + '}', encodeURIComponent(String(phraseGroupId)));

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
 * Update Knowledge setting.
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeSettingId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchKnowledgeSetting(client, knowledgeSettingId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/settings/{knowledgeSettingId}';
  _path = _path.replace('{' + 'knowledgeSettingId' + '}', encodeURIComponent(String(knowledgeSettingId)));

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
 * Update synchronization.
 * @param {GenesysPKCEClient} client
 * @param {*} sourceId
 * @param {*} synchronizationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchKnowledgeSourceSynchronization(client, sourceId, synchronizationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/sources/{sourceId}/synchronizations/{synchronizationId}';
  _path = _path.replace('{' + 'sourceId' + '}', encodeURIComponent(String(sourceId)));
  _path = _path.replace('{' + 'synchronizationId' + '}', encodeURIComponent(String(synchronizationId)));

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
 * Create new connection
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postKnowledgeConnections(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/knowledge/connections';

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
 * Creates a presigned URL for uploading a knowledge import file with a set of documents
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postKnowledgeDocumentuploads(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/knowledge/documentuploads';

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
 * Indicate that the document was copied by the user.
 * @param {GenesysPKCEClient} client
 * @param {*} sessionId
 * @param {*} documentId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postKnowledgeGuestSessionDocumentCopies(client, sessionId, documentId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/guest/sessions/{sessionId}/documents/{documentId}/copies';
  _path = _path.replace('{' + 'sessionId' + '}', encodeURIComponent(String(sessionId)));
  _path = _path.replace('{' + 'documentId' + '}', encodeURIComponent(String(documentId)));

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
 * Give feedback on a document
 * @param {GenesysPKCEClient} client
 * @param {*} sessionId
 * @param {*} documentId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postKnowledgeGuestSessionDocumentFeedback(client, sessionId, documentId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/guest/sessions/{sessionId}/documents/{documentId}/feedback';
  _path = _path.replace('{' + 'sessionId' + '}', encodeURIComponent(String(sessionId)));
  _path = _path.replace('{' + 'documentId' + '}', encodeURIComponent(String(documentId)));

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
 * Create view event for a document.
 * @param {GenesysPKCEClient} client
 * @param {*} sessionId
 * @param {*} documentId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postKnowledgeGuestSessionDocumentViews(client, sessionId, documentId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/guest/sessions/{sessionId}/documents/{documentId}/views';
  _path = _path.replace('{' + 'sessionId' + '}', encodeURIComponent(String(sessionId)));
  _path = _path.replace('{' + 'documentId' + '}', encodeURIComponent(String(documentId)));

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
 * Answer documents.
 * @param {GenesysPKCEClient} client
 * @param {*} sessionId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postKnowledgeGuestSessionDocumentsAnswers(client, sessionId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/guest/sessions/{sessionId}/documents/answers';
  _path = _path.replace('{' + 'sessionId' + '}', encodeURIComponent(String(sessionId)));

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
 * Indicate that documents were presented to the user.
 * @param {GenesysPKCEClient} client
 * @param {*} sessionId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postKnowledgeGuestSessionDocumentsPresentations(client, sessionId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/guest/sessions/{sessionId}/documents/presentations';
  _path = _path.replace('{' + 'sessionId' + '}', encodeURIComponent(String(sessionId)));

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
 * Search the documents in a guest session.
 * @param {GenesysPKCEClient} client
 * @param {*} sessionId
 * @param {*} body
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function postKnowledgeGuestSessionDocumentsSearch(client, sessionId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/knowledge/guest/sessions/{sessionId}/documents/search';
  _path = _path.replace('{' + 'sessionId' + '}', encodeURIComponent(String(sessionId)));

  const _query = new URLSearchParams();
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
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
 * Query the knowledge documents to provide suggestions for auto completion.
 * @param {GenesysPKCEClient} client
 * @param {*} sessionId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postKnowledgeGuestSessionDocumentsSearchSuggestions(client, sessionId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/guest/sessions/{sessionId}/documents/search/suggestions';
  _path = _path.replace('{' + 'sessionId' + '}', encodeURIComponent(String(sessionId)));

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
 * Create guest session
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postKnowledgeGuestSessions(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/knowledge/guest/sessions';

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
 * Create new category
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postKnowledgeKnowledgebaseCategories(client, knowledgeBaseId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/categories';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));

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
 * Search for chunks in a knowledge base
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postKnowledgeKnowledgebaseChunksSearch(client, knowledgeBaseId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/chunks/search';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));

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
 * Indicate that the document was copied by the user.
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} documentId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postKnowledgeKnowledgebaseDocumentCopies(client, knowledgeBaseId, documentId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/{documentId}/copies';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
  _path = _path.replace('{' + 'documentId' + '}', encodeURIComponent(String(documentId)));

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
 * Give feedback on a document
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} documentId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postKnowledgeKnowledgebaseDocumentFeedback(client, knowledgeBaseId, documentId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/{documentId}/feedback';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
  _path = _path.replace('{' + 'documentId' + '}', encodeURIComponent(String(documentId)));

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
 * Create a variation for a document.
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} documentId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postKnowledgeKnowledgebaseDocumentVariations(client, knowledgeBaseId, documentId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/{documentId}/variations';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
  _path = _path.replace('{' + 'documentId' + '}', encodeURIComponent(String(documentId)));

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
 * Creates or restores a document version.
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} documentId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postKnowledgeKnowledgebaseDocumentVersions(client, knowledgeBaseId, documentId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/{documentId}/versions';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
  _path = _path.replace('{' + 'documentId' + '}', encodeURIComponent(String(documentId)));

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
 * Create view for a document.
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} documentId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postKnowledgeKnowledgebaseDocumentViews(client, knowledgeBaseId, documentId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/{documentId}/views';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
  _path = _path.replace('{' + 'documentId' + '}', encodeURIComponent(String(documentId)));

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
 * Create document.
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postKnowledgeKnowledgebaseDocuments(client, knowledgeBaseId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));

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
 * Answer documents.
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postKnowledgeKnowledgebaseDocumentsAnswers(client, knowledgeBaseId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/answers';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));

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
 * Bulk remove documents.
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postKnowledgeKnowledgebaseDocumentsBulkRemove(client, knowledgeBaseId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/bulk/remove';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));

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
 * Bulk update documents.
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postKnowledgeKnowledgebaseDocumentsBulkUpdate(client, knowledgeBaseId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/bulk/update';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));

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
 * Indicate that documents were presented to the user.
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postKnowledgeKnowledgebaseDocumentsPresentations(client, knowledgeBaseId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/presentations';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));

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
 * Query for knowledge documents.
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} body
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function postKnowledgeKnowledgebaseDocumentsQuery(client, knowledgeBaseId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/query';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));

  const _query = new URLSearchParams();
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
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
 * Search the documents in a knowledge base.
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} body
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function postKnowledgeKnowledgebaseDocumentsSearch(client, knowledgeBaseId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/search';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));

  const _query = new URLSearchParams();
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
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
 * Query the knowledge documents to provide suggestions for auto completion.
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postKnowledgeKnowledgebaseDocumentsSearchSuggestions(client, knowledgeBaseId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/search/suggestions';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));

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
 * Bulk add document versions.
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postKnowledgeKnowledgebaseDocumentsVersionsBulkAdd(client, knowledgeBaseId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/versions/bulk/add';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));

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
 * Create export job
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postKnowledgeKnowledgebaseExportJobs(client, knowledgeBaseId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/export/jobs';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));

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
 * Create import job
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postKnowledgeKnowledgebaseImportJobs(client, knowledgeBaseId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/import/jobs';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));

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
 * Create new label
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postKnowledgeKnowledgebaseLabels(client, knowledgeBaseId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/labels';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));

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
 * Import the parsed articles
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} parseJobId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postKnowledgeKnowledgebaseParseJobImport(client, knowledgeBaseId, parseJobId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/parse/jobs/{parseJobId}/import';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
  _path = _path.replace('{' + 'parseJobId' + '}', encodeURIComponent(String(parseJobId)));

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
 * Create parse job
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postKnowledgeKnowledgebaseParseJobs(client, knowledgeBaseId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/parse/jobs';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));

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
 * Create Salesforce Knowledge integration source
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postKnowledgeKnowledgebaseSourcesSalesforce(client, knowledgeBaseId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/sources/salesforce';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));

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
 * Start sync on Salesforce Knowledge integration source
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} sourceId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postKnowledgeKnowledgebaseSourcesSalesforceSourceIdSync(client, knowledgeBaseId, sourceId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/sources/salesforce/{sourceId}/sync';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
  _path = _path.replace('{' + 'sourceId' + '}', encodeURIComponent(String(sourceId)));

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
 * Create ServiceNow Knowledge integration source
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postKnowledgeKnowledgebaseSourcesServicenow(client, knowledgeBaseId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/sources/servicenow';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));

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
 * Start synchronization on ServiceNow Knowledge integration source
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} sourceId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postKnowledgeKnowledgebaseSourcesServicenowSourceIdSync(client, knowledgeBaseId, sourceId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/sources/servicenow/{sourceId}/sync';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
  _path = _path.replace('{' + 'sourceId' + '}', encodeURIComponent(String(sourceId)));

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
 * Create synchronization job
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postKnowledgeKnowledgebaseSynchronizeJobs(client, knowledgeBaseId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/synchronize/jobs';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));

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
 * Create content upload from URL job
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postKnowledgeKnowledgebaseUploadsUrlsJobs(client, knowledgeBaseId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/uploads/urls/jobs';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));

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
 * Create new knowledge base
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postKnowledgeKnowledgebases(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/knowledge/knowledgebases';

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
 * Get Knowledge Search
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postKnowledgeSearch(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/knowledge/search';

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
 * Get Knowledge Search Preview
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postKnowledgeSearchPreview(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/knowledge/search/preview';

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
 * Create Knowledge setting.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postKnowledgeSettings(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/knowledge/settings';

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
 * Mark a previously synced file for deletion in the synchronization.
 * @param {GenesysPKCEClient} client
 * @param {*} sourceId
 * @param {*} synchronizationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postKnowledgeSourceSynchronizationDeletions(client, sourceId, synchronizationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/sources/{sourceId}/synchronizations/{synchronizationId}/deletions';
  _path = _path.replace('{' + 'sourceId' + '}', encodeURIComponent(String(sourceId)));
  _path = _path.replace('{' + 'synchronizationId' + '}', encodeURIComponent(String(synchronizationId)));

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
 * Create presigned URL for uploading a file in the synchronization.
 * @param {GenesysPKCEClient} client
 * @param {*} sourceId
 * @param {*} synchronizationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postKnowledgeSourceSynchronizationUploads(client, sourceId, synchronizationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/sources/{sourceId}/synchronizations/{synchronizationId}/uploads';
  _path = _path.replace('{' + 'sourceId' + '}', encodeURIComponent(String(sourceId)));
  _path = _path.replace('{' + 'synchronizationId' + '}', encodeURIComponent(String(synchronizationId)));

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
 * Start a manual synchronization from a source.
 * @param {GenesysPKCEClient} client
 * @param {*} sourceId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postKnowledgeSourceSynchronizations(client, sourceId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/sources/{sourceId}/synchronizations';
  _path = _path.replace('{' + 'sourceId' + '}', encodeURIComponent(String(sourceId)));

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
 * Create a new source
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postKnowledgeSources(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/knowledge/sources';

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
 * Get per-source file counts for the selected tag filter
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postKnowledgeSourcesFilesCounts(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/knowledge/sources/files/counts';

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
 * Update Salesforce Knowledge integration source
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} sourceId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putKnowledgeKnowledgebaseSourcesSalesforceSourceId(client, knowledgeBaseId, sourceId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/sources/salesforce/{sourceId}';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
  _path = _path.replace('{' + 'sourceId' + '}', encodeURIComponent(String(sourceId)));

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
 * Update ServiceNow Knowledge integration source
 * @param {GenesysPKCEClient} client
 * @param {*} knowledgeBaseId
 * @param {*} sourceId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putKnowledgeKnowledgebaseSourcesServicenowSourceId(client, knowledgeBaseId, sourceId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/knowledgebases/{knowledgeBaseId}/sources/servicenow/{sourceId}';
  _path = _path.replace('{' + 'knowledgeBaseId' + '}', encodeURIComponent(String(knowledgeBaseId)));
  _path = _path.replace('{' + 'sourceId' + '}', encodeURIComponent(String(sourceId)));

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
 * Update the source
 * @param {GenesysPKCEClient} client
 * @param {*} sourceId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putKnowledgeSource(client, sourceId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/knowledge/sources/{sourceId}';
  _path = _path.replace('{' + 'sourceId' + '}', encodeURIComponent(String(sourceId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

