import { GenesysPKCEClient } from './client.js';

/**
 * Delete a document.
 * @param {GenesysPKCEClient} client
 * @param {*} documentId
 * @param { override?: *, signal?: AbortSignal } [options]
 */
export async function deleteContentmanagementDocument(client, documentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { override, signal } = options || {};
  let _path = '/api/v2/contentmanagement/documents/{documentId}';
  _path = _path.replace('{' + 'documentId' + '}', encodeURIComponent(String(documentId)));

  const _query = new URLSearchParams();
  if (override !== undefined && override !== null) {
    _query.set('override', String(override));
  }

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Deletes an existing share.
 * 
 * This revokes sharing rights specified in the share record
 * @param {GenesysPKCEClient} client
 * @param {*} shareId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteContentmanagementShare(client, shareId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/contentmanagement/shares/{shareId}';
  _path = _path.replace('{' + 'shareId' + '}', encodeURIComponent(String(shareId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Cancel the command for this status
 * @param {GenesysPKCEClient} client
 * @param {*} statusId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteContentmanagementStatusStatusId(client, statusId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/contentmanagement/status/{statusId}';
  _path = _path.replace('{' + 'statusId' + '}', encodeURIComponent(String(statusId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a workspace
 * @param {GenesysPKCEClient} client
 * @param {*} workspaceId
 * @param { moveChildrenToWorkspaceId?: *, signal?: AbortSignal } [options]
 */
export async function deleteContentmanagementWorkspace(client, workspaceId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { moveChildrenToWorkspaceId, signal } = options || {};
  let _path = '/api/v2/contentmanagement/workspaces/{workspaceId}';
  _path = _path.replace('{' + 'workspaceId' + '}', encodeURIComponent(String(workspaceId)));

  const _query = new URLSearchParams();
  if (moveChildrenToWorkspaceId !== undefined && moveChildrenToWorkspaceId !== null) {
    _query.set('moveChildrenToWorkspaceId', String(moveChildrenToWorkspaceId));
  }

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a member from a workspace
 * @param {GenesysPKCEClient} client
 * @param {*} workspaceId
 * @param {*} memberId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteContentmanagementWorkspaceMember(client, workspaceId, memberId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/contentmanagement/workspaces/{workspaceId}/members/{memberId}';
  _path = _path.replace('{' + 'workspaceId' + '}', encodeURIComponent(String(workspaceId)));
  _path = _path.replace('{' + 'memberId' + '}', encodeURIComponent(String(memberId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete workspace tag
 * 
 * Delete a tag from a workspace. Will remove this tag from all documents.
 * @param {GenesysPKCEClient} client
 * @param {*} workspaceId
 * @param {*} tagId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteContentmanagementWorkspaceTagvalue(client, workspaceId, tagId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/contentmanagement/workspaces/{workspaceId}/tagvalues/{tagId}';
  _path = _path.replace('{' + 'workspaceId' + '}', encodeURIComponent(String(workspaceId)));
  _path = _path.replace('{' + 'tagId' + '}', encodeURIComponent(String(tagId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a document.
 * @param {GenesysPKCEClient} client
 * @param {*} documentId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getContentmanagementDocument(client, documentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/contentmanagement/documents/{documentId}';
  _path = _path.replace('{' + 'documentId' + '}', encodeURIComponent(String(documentId)));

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
 * Download a document.
 * @param {GenesysPKCEClient} client
 * @param {*} documentId
 * @param { disposition?: *, contentType?: *, signal?: AbortSignal } [options]
 */
export async function getContentmanagementDocumentContent(client, documentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { disposition, contentType, signal } = options || {};
  let _path = '/api/v2/contentmanagement/documents/{documentId}/content';
  _path = _path.replace('{' + 'documentId' + '}', encodeURIComponent(String(documentId)));

  const _query = new URLSearchParams();
  if (disposition !== undefined && disposition !== null) {
    _query.set('disposition', String(disposition));
  }
  if (contentType !== undefined && contentType !== null) {
    _query.set('contentType', String(contentType));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of documents.
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} workspaceId
 * @param { name?: *, expand?: *, pageSize?: *, pageNumber?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getContentmanagementDocuments(client, workspaceId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { name, expand, pageSize, pageNumber, sortBy, sortOrder, signal } = options || {};
  const _path = '/api/v2/contentmanagement/documents';

  const _query = new URLSearchParams();
  if (workspaceId !== undefined && workspaceId !== null) {
    _query.set('workspaceId', String(workspaceId));
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }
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

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getContentmanagementDocuments and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} workspaceId
 * @param { name?: *, expand?: *, pageSize?: *, pageNumber?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getContentmanagementDocumentsAllPages(client, workspaceId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getContentmanagementDocuments(client, workspaceId, nextOpts);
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
 * Query content
 * @param {GenesysPKCEClient} client
 * @param {*} queryPhrase
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, sortOrder?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getContentmanagementQuery(client, queryPhrase, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortBy, sortOrder, expand, signal } = options || {};
  const _path = '/api/v2/contentmanagement/query';

  const _query = new URLSearchParams();
  if (queryPhrase !== undefined && queryPhrase !== null) {
    _query.set('queryPhrase', String(queryPhrase));
  }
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
 * Get a Security Profile
 * @param {GenesysPKCEClient} client
 * @param {*} securityProfileId
 * @param { signal?: AbortSignal } [options]
 */
export async function getContentmanagementSecurityprofile(client, securityProfileId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/contentmanagement/securityprofiles/{securityProfileId}';
  _path = _path.replace('{' + 'securityProfileId' + '}', encodeURIComponent(String(securityProfileId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a List of Security Profiles
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getContentmanagementSecurityprofiles(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/contentmanagement/securityprofiles';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Retrieve details about an existing share.
 * @param {GenesysPKCEClient} client
 * @param {*} shareId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getContentmanagementShare(client, shareId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/contentmanagement/shares/{shareId}';
  _path = _path.replace('{' + 'shareId' + '}', encodeURIComponent(String(shareId)));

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
 * Get shared documents. Securely download a shared document.
 * 
 * This method requires the download sharing URI obtained in the get document response (downloadSharingUri). Documents may be shared between users in the same workspace. Documents may also be shared between any user by creating a content management share.
 * @param {GenesysPKCEClient} client
 * @param {*} sharedId
 * @param { disposition?: *, contentType?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getContentmanagementSharedSharedId(client, sharedId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { disposition, contentType, expand, signal } = options || {};
  let _path = '/api/v2/contentmanagement/shared/{sharedId}';
  _path = _path.replace('{' + 'sharedId' + '}', encodeURIComponent(String(sharedId)));

  const _query = new URLSearchParams();
  if (disposition !== undefined && disposition !== null) {
    _query.set('disposition', String(disposition));
  }
  if (contentType !== undefined && contentType !== null) {
    _query.set('contentType', String(contentType));
  }
  if (expand !== undefined && expand !== null) {
    _query.set('expand', String(expand));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets a list of shares.  You must specify at least one filter (e.g. entityId).
 * 
 * Failing to specify a filter will return 400.
 * @param {GenesysPKCEClient} client
 * @param { entityId?: *, expand?: *, pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getContentmanagementShares(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { entityId, expand, pageSize, pageNumber, signal } = options || {};
  const _path = '/api/v2/contentmanagement/shares';

  const _query = new URLSearchParams();
  if (entityId !== undefined && entityId !== null) {
    _query.set('entityId', String(entityId));
  }
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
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
 * Fetches all pages for getContentmanagementShares and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { entityId?: *, expand?: *, pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getContentmanagementSharesAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getContentmanagementShares(client, nextOpts);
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
 * Get a list of statuses for pending operations
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getContentmanagementStatus(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, signal } = options || {};
  const _path = '/api/v2/contentmanagement/status';

  const _query = new URLSearchParams();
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
 * Fetches all pages for getContentmanagementStatus and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getContentmanagementStatusAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getContentmanagementStatus(client, nextOpts);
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
 * Get a status.
 * @param {GenesysPKCEClient} client
 * @param {*} statusId
 * @param { signal?: AbortSignal } [options]
 */
export async function getContentmanagementStatusStatusId(client, statusId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/contentmanagement/status/{statusId}';
  _path = _path.replace('{' + 'statusId' + '}', encodeURIComponent(String(statusId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get usage details.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getContentmanagementUsage(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/contentmanagement/usage';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a workspace.
 * @param {GenesysPKCEClient} client
 * @param {*} workspaceId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getContentmanagementWorkspace(client, workspaceId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/contentmanagement/workspaces/{workspaceId}';
  _path = _path.replace('{' + 'workspaceId' + '}', encodeURIComponent(String(workspaceId)));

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
 * Get a list of documents.
 * @param {GenesysPKCEClient} client
 * @param {*} workspaceId
 * @param { expand?: *, pageSize?: *, pageNumber?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getContentmanagementWorkspaceDocuments(client, workspaceId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, pageSize, pageNumber, sortBy, sortOrder, signal } = options || {};
  let _path = '/api/v2/contentmanagement/workspaces/{workspaceId}/documents';
  _path = _path.replace('{' + 'workspaceId' + '}', encodeURIComponent(String(workspaceId)));

  const _query = new URLSearchParams();
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }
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

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getContentmanagementWorkspaceDocuments and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} workspaceId
 * @param { expand?: *, pageSize?: *, pageNumber?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getContentmanagementWorkspaceDocumentsAllPages(client, workspaceId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getContentmanagementWorkspaceDocuments(client, workspaceId, nextOpts);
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
 * Get a workspace member
 * @param {GenesysPKCEClient} client
 * @param {*} workspaceId
 * @param {*} memberId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getContentmanagementWorkspaceMember(client, workspaceId, memberId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/contentmanagement/workspaces/{workspaceId}/members/{memberId}';
  _path = _path.replace('{' + 'workspaceId' + '}', encodeURIComponent(String(workspaceId)));
  _path = _path.replace('{' + 'memberId' + '}', encodeURIComponent(String(memberId)));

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
 * Get a list workspace members
 * @param {GenesysPKCEClient} client
 * @param {*} workspaceId
 * @param { pageSize?: *, pageNumber?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getContentmanagementWorkspaceMembers(client, workspaceId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, expand, signal } = options || {};
  let _path = '/api/v2/contentmanagement/workspaces/{workspaceId}/members';
  _path = _path.replace('{' + 'workspaceId' + '}', encodeURIComponent(String(workspaceId)));

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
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
 * Fetches all pages for getContentmanagementWorkspaceMembers and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} workspaceId
 * @param { pageSize?: *, pageNumber?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getContentmanagementWorkspaceMembersAllPages(client, workspaceId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getContentmanagementWorkspaceMembers(client, workspaceId, nextOpts);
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
 * Get a workspace tag
 * @param {GenesysPKCEClient} client
 * @param {*} workspaceId
 * @param {*} tagId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getContentmanagementWorkspaceTagvalue(client, workspaceId, tagId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/contentmanagement/workspaces/{workspaceId}/tagvalues/{tagId}';
  _path = _path.replace('{' + 'workspaceId' + '}', encodeURIComponent(String(workspaceId)));
  _path = _path.replace('{' + 'tagId' + '}', encodeURIComponent(String(tagId)));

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
 * Get a list of workspace tags
 * @param {GenesysPKCEClient} client
 * @param {*} workspaceId
 * @param { value?: *, pageSize?: *, pageNumber?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getContentmanagementWorkspaceTagvalues(client, workspaceId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { value, pageSize, pageNumber, expand, signal } = options || {};
  let _path = '/api/v2/contentmanagement/workspaces/{workspaceId}/tagvalues';
  _path = _path.replace('{' + 'workspaceId' + '}', encodeURIComponent(String(workspaceId)));

  const _query = new URLSearchParams();
  if (value !== undefined && value !== null) {
    _query.set('value', String(value));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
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
 * Fetches all pages for getContentmanagementWorkspaceTagvalues and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} workspaceId
 * @param { value?: *, pageSize?: *, pageNumber?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getContentmanagementWorkspaceTagvaluesAllPages(client, workspaceId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getContentmanagementWorkspaceTagvalues(client, workspaceId, nextOpts);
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
 * Get a list of workspaces.
 * 
 * Specifying 'content' access will return all workspaces the user has document access to, while 'admin' access will return all group workspaces the user has administrative rights to.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, access?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getContentmanagementWorkspaces(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, access, expand, signal } = options || {};
  const _path = '/api/v2/contentmanagement/workspaces';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (Array.isArray(access)) {
    for (const item of access) {
      if (item !== undefined && item !== null) _query.append('access', String(item));
    }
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
 * Fetches all pages for getContentmanagementWorkspaces and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, access?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getContentmanagementWorkspacesAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getContentmanagementWorkspaces(client, nextOpts);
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
 * Update a document.
 * @param {GenesysPKCEClient} client
 * @param {*} documentId
 * @param {*} body
 * @param { expand?: *, override?: *, signal?: AbortSignal } [options]
 */
export async function postContentmanagementDocument(client, documentId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, override, signal } = options || {};
  let _path = '/api/v2/contentmanagement/documents/{documentId}';
  _path = _path.replace('{' + 'documentId' + '}', encodeURIComponent(String(documentId)));

  const _query = new URLSearchParams();
  if (expand !== undefined && expand !== null) {
    _query.set('expand', String(expand));
  }
  if (override !== undefined && override !== null) {
    _query.set('override', String(override));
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
 * Replace the contents of a document.
 * @param {GenesysPKCEClient} client
 * @param {*} documentId
 * @param {*} body
 * @param { override?: *, signal?: AbortSignal } [options]
 */
export async function postContentmanagementDocumentContent(client, documentId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { override, signal } = options || {};
  let _path = '/api/v2/contentmanagement/documents/{documentId}/content';
  _path = _path.replace('{' + 'documentId' + '}', encodeURIComponent(String(documentId)));

  const _query = new URLSearchParams();
  if (override !== undefined && override !== null) {
    _query.set('override', String(override));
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
 * Add a document.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { copySource?: *, moveSource?: *, override?: *, signal?: AbortSignal } [options]
 */
export async function postContentmanagementDocuments(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { copySource, moveSource, override, signal } = options || {};
  const _path = '/api/v2/contentmanagement/documents';

  const _query = new URLSearchParams();
  if (copySource !== undefined && copySource !== null) {
    _query.set('copySource', String(copySource));
  }
  if (moveSource !== undefined && moveSource !== null) {
    _query.set('moveSource', String(moveSource));
  }
  if (override !== undefined && override !== null) {
    _query.set('override', String(override));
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
 * Query content
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function postContentmanagementQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  const _path = '/api/v2/contentmanagement/query';

  const _query = new URLSearchParams();
  if (expand !== undefined && expand !== null) {
    _query.set('expand', String(expand));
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
 * Creates a new share or updates an existing share if the entity has already been shared
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postContentmanagementShares(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/contentmanagement/shares';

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
 * Create a workspace tag
 * @param {GenesysPKCEClient} client
 * @param {*} workspaceId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postContentmanagementWorkspaceTagvalues(client, workspaceId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/contentmanagement/workspaces/{workspaceId}/tagvalues';
  _path = _path.replace('{' + 'workspaceId' + '}', encodeURIComponent(String(workspaceId)));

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
 * Perform a prefix query on tags in the workspace
 * @param {GenesysPKCEClient} client
 * @param {*} workspaceId
 * @param {*} body
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function postContentmanagementWorkspaceTagvaluesQuery(client, workspaceId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/contentmanagement/workspaces/{workspaceId}/tagvalues/query';
  _path = _path.replace('{' + 'workspaceId' + '}', encodeURIComponent(String(workspaceId)));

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
 * Create a group workspace
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postContentmanagementWorkspaces(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/contentmanagement/workspaces';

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
 * Update a workspace
 * @param {GenesysPKCEClient} client
 * @param {*} workspaceId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putContentmanagementWorkspace(client, workspaceId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/contentmanagement/workspaces/{workspaceId}';
  _path = _path.replace('{' + 'workspaceId' + '}', encodeURIComponent(String(workspaceId)));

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
 * Add a member to a workspace
 * @param {GenesysPKCEClient} client
 * @param {*} workspaceId
 * @param {*} memberId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putContentmanagementWorkspaceMember(client, workspaceId, memberId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/contentmanagement/workspaces/{workspaceId}/members/{memberId}';
  _path = _path.replace('{' + 'workspaceId' + '}', encodeURIComponent(String(workspaceId)));
  _path = _path.replace('{' + 'memberId' + '}', encodeURIComponent(String(memberId)));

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
 * Update a workspace tag. Will update all documents with the new tag value.
 * @param {GenesysPKCEClient} client
 * @param {*} workspaceId
 * @param {*} tagId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putContentmanagementWorkspaceTagvalue(client, workspaceId, tagId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/contentmanagement/workspaces/{workspaceId}/tagvalues/{tagId}';
  _path = _path.replace('{' + 'workspaceId' + '}', encodeURIComponent(String(workspaceId)));
  _path = _path.replace('{' + 'tagId' + '}', encodeURIComponent(String(tagId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

