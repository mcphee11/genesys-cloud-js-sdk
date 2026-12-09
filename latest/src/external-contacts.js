import { GenesysPKCEClient } from './client.js';

/**
 * Delete an external contact
 * @param {GenesysPKCEClient} client
 * @param {*} contactId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteExternalcontactsContact(client, contactId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/contacts/{contactId}';
  _path = _path.replace('{' + 'contactId' + '}', encodeURIComponent(String(contactId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a note for an external contact
 * @param {GenesysPKCEClient} client
 * @param {*} contactId
 * @param {*} noteId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteExternalcontactsContactNote(client, contactId, noteId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/contacts/{contactId}/notes/{noteId}';
  _path = _path.replace('{' + 'contactId' + '}', encodeURIComponent(String(contactId)));
  _path = _path.replace('{' + 'noteId' + '}', encodeURIComponent(String(noteId)));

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
export async function deleteExternalcontactsContactsSchema(client, schemaId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/contacts/schemas/{schemaId}';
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
 * Delete an External Source. WARNING: Any records that reference this External Source will not be automatically cleaned up. Those records will still be editable, but their External IDs may not be fully viewable.
 * @param {GenesysPKCEClient} client
 * @param {*} externalSourceId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteExternalcontactsExternalsource(client, externalSourceId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/externalsources/{externalSourceId}';
  _path = _path.replace('{' + 'externalSourceId' + '}', encodeURIComponent(String(externalSourceId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete settings for CSV import
 * @param {GenesysPKCEClient} client
 * @param {*} settingsId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteExternalcontactsImportCsvSetting(client, settingsId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/import/csv/settings/{settingsId}';
  _path = _path.replace('{' + 'settingsId' + '}', encodeURIComponent(String(settingsId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete Settings
 * @param {GenesysPKCEClient} client
 * @param {*} settingsId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteExternalcontactsImportSetting(client, settingsId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/import/settings/{settingsId}';
  _path = _path.replace('{' + 'settingsId' + '}', encodeURIComponent(String(settingsId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete an external organization
 * @param {GenesysPKCEClient} client
 * @param {*} externalOrganizationId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteExternalcontactsOrganization(client, externalOrganizationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/organizations/{externalOrganizationId}';
  _path = _path.replace('{' + 'externalOrganizationId' + '}', encodeURIComponent(String(externalOrganizationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a note for an external organization
 * @param {GenesysPKCEClient} client
 * @param {*} externalOrganizationId
 * @param {*} noteId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteExternalcontactsOrganizationNote(client, externalOrganizationId, noteId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/organizations/{externalOrganizationId}/notes/{noteId}';
  _path = _path.replace('{' + 'externalOrganizationId' + '}', encodeURIComponent(String(externalOrganizationId)));
  _path = _path.replace('{' + 'noteId' + '}', encodeURIComponent(String(noteId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Unlink the Trustor for this External Organization
 * @param {GenesysPKCEClient} client
 * @param {*} externalOrganizationId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteExternalcontactsOrganizationTrustor(client, externalOrganizationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/organizations/{externalOrganizationId}/trustor';
  _path = _path.replace('{' + 'externalOrganizationId' + '}', encodeURIComponent(String(externalOrganizationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a relationship
 * @param {GenesysPKCEClient} client
 * @param {*} relationshipId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteExternalcontactsRelationship(client, relationshipId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/relationships/{relationshipId}';
  _path = _path.replace('{' + 'relationshipId' + '}', encodeURIComponent(String(relationshipId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetch an external contact
 * @param {GenesysPKCEClient} client
 * @param {*} contactId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getExternalcontactsContact(client, contactId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/externalcontacts/contacts/{contactId}';
  _path = _path.replace('{' + 'contactId' + '}', encodeURIComponent(String(contactId)));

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
 * List the identifiers for a contact
 * @param {GenesysPKCEClient} client
 * @param {*} contactId
 * @param { signal?: AbortSignal } [options]
 */
export async function getExternalcontactsContactIdentifiers(client, contactId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/contacts/{contactId}/identifiers';
  _path = _path.replace('{' + 'contactId' + '}', encodeURIComponent(String(contactId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Retrieve segment assignments by external contact ID.
 * @param {GenesysPKCEClient} client
 * @param {*} contactId
 * @param { includeMerged?: *, limit?: *, expand?: *, segmentIds?: *, signal?: AbortSignal } [options]
 */
export async function getExternalcontactsContactJourneySegments(client, contactId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { includeMerged, limit, expand, segmentIds, signal } = options || {};
  let _path = '/api/v2/externalcontacts/contacts/{contactId}/journey/segments';
  _path = _path.replace('{' + 'contactId' + '}', encodeURIComponent(String(contactId)));

  const _query = new URLSearchParams();
  if (includeMerged !== undefined && includeMerged !== null) {
    _query.set('includeMerged', String(includeMerged));
  }
  if (limit !== undefined && limit !== null) {
    _query.set('limit', String(limit));
  }
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }
  if (Array.isArray(segmentIds)) {
    for (const item of segmentIds) {
      if (item !== undefined && item !== null) _query.append('segmentIds', String(item));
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
 * Retrieve all sessions for a given external contact.
 * @param {GenesysPKCEClient} client
 * @param {*} contactId
 * @param { pageSize?: *, after?: *, includeMerged?: *, signal?: AbortSignal } [options]
 */
export async function getExternalcontactsContactJourneySessions(client, contactId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, after, includeMerged, signal } = options || {};
  let _path = '/api/v2/externalcontacts/contacts/{contactId}/journey/sessions';
  _path = _path.replace('{' + 'contactId' + '}', encodeURIComponent(String(contactId)));

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }
  if (includeMerged !== undefined && includeMerged !== null) {
    _query.set('includeMerged', String(includeMerged));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetch a note for an external contact
 * @param {GenesysPKCEClient} client
 * @param {*} contactId
 * @param {*} noteId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getExternalcontactsContactNote(client, contactId, noteId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/externalcontacts/contacts/{contactId}/notes/{noteId}';
  _path = _path.replace('{' + 'contactId' + '}', encodeURIComponent(String(contactId)));
  _path = _path.replace('{' + 'noteId' + '}', encodeURIComponent(String(noteId)));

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
 * List notes for an external contact
 * @param {GenesysPKCEClient} client
 * @param {*} contactId
 * @param { pageSize?: *, pageNumber?: *, sortOrder?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getExternalcontactsContactNotes(client, contactId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortOrder, expand, signal } = options || {};
  let _path = '/api/v2/externalcontacts/contacts/{contactId}/notes';
  _path = _path.replace('{' + 'contactId' + '}', encodeURIComponent(String(contactId)));

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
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
 * Fetches all pages for getExternalcontactsContactNotes and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} contactId
 * @param { pageSize?: *, pageNumber?: *, sortOrder?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getExternalcontactsContactNotesAllPages(client, contactId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getExternalcontactsContactNotes(client, contactId, nextOpts);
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
 * Fetch an unresolved external contact
 * @param {GenesysPKCEClient} client
 * @param {*} contactId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getExternalcontactsContactUnresolved(client, contactId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/externalcontacts/contacts/{contactId}/unresolved';
  _path = _path.replace('{' + 'contactId' + '}', encodeURIComponent(String(contactId)));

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
 * Search for external contacts
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, q?: *, sortOrder?: *, expand?: *, divisionIds?: *, signal?: AbortSignal } [options]
 */
export async function getExternalcontactsContacts(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, q, sortOrder, expand, divisionIds, signal } = options || {};
  const _path = '/api/v2/externalcontacts/contacts';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (q !== undefined && q !== null) {
    _query.set('q', String(q));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }
  if (Array.isArray(divisionIds)) {
    for (const item of divisionIds) {
      if (item !== undefined && item !== null) _query.append('divisionIds', String(item));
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
 * Fetches all pages for getExternalcontactsContacts and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, q?: *, sortOrder?: *, expand?: *, divisionIds?: *, signal?: AbortSignal } [options]
 */
export async function getExternalcontactsContactsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getExternalcontactsContacts(client, nextOpts);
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
 * Get export for exportId
 * @param {GenesysPKCEClient} client
 * @param {*} exportId
 * @param { signal?: AbortSignal } [options]
 */
export async function getExternalcontactsContactsExport(client, exportId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/contacts/exports/{exportId}';
  _path = _path.replace('{' + 'exportId' + '}', encodeURIComponent(String(exportId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * List contact exports for organization
 * @param {GenesysPKCEClient} client
 * @param { divisionIds?: *, after?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getExternalcontactsContactsExports(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { divisionIds, after, pageSize, signal } = options || {};
  const _path = '/api/v2/externalcontacts/contacts/exports';

  const _query = new URLSearchParams();
  if (Array.isArray(divisionIds)) {
    for (const item of divisionIds) {
      if (item !== undefined && item !== null) _query.append('divisionIds', String(item));
    }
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
 * Get a schema
 * @param {GenesysPKCEClient} client
 * @param {*} schemaId
 * @param { signal?: AbortSignal } [options]
 */
export async function getExternalcontactsContactsSchema(client, schemaId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/contacts/schemas/{schemaId}';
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
 * Get a specific version of a schema
 * @param {GenesysPKCEClient} client
 * @param {*} schemaId
 * @param {*} versionId
 * @param { signal?: AbortSignal } [options]
 */
export async function getExternalcontactsContactsSchemaVersion(client, schemaId, versionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/contacts/schemas/{schemaId}/versions/{versionId}';
  _path = _path.replace('{' + 'schemaId' + '}', encodeURIComponent(String(schemaId)));
  _path = _path.replace('{' + 'versionId' + '}', encodeURIComponent(String(versionId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get all versions of an external contact's schema
 * @param {GenesysPKCEClient} client
 * @param {*} schemaId
 * @param { signal?: AbortSignal } [options]
 */
export async function getExternalcontactsContactsSchemaVersions(client, schemaId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/contacts/schemas/{schemaId}/versions';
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
 * Get a list of schemas.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getExternalcontactsContactsSchemas(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/contacts/schemas';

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
export async function getExternalcontactsContactsSchemasCoretype(client, coreTypeName, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/contacts/schemas/coretypes/{coreTypeName}';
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
export async function getExternalcontactsContactsSchemasCoretypes(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/contacts/schemas/coretypes';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get quantitative limits on schemas
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getExternalcontactsContactsSchemasLimits(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/contacts/schemas/limits';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetch an External Source
 * @param {GenesysPKCEClient} client
 * @param {*} externalSourceId
 * @param { signal?: AbortSignal } [options]
 */
export async function getExternalcontactsExternalsource(client, externalSourceId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/externalsources/{externalSourceId}';
  _path = _path.replace('{' + 'externalSourceId' + '}', encodeURIComponent(String(externalSourceId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetch a list of External Sources
 * @param {GenesysPKCEClient} client
 * @param { cursor?: *, limit?: *, name?: *, active?: *, signal?: AbortSignal } [options]
 */
export async function getExternalcontactsExternalsources(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { cursor, limit, name, active, signal } = options || {};
  const _path = '/api/v2/externalcontacts/externalsources';

  const _query = new URLSearchParams();
  if (cursor !== undefined && cursor !== null) {
    _query.set('cursor', String(cursor));
  }
  if (limit !== undefined && limit !== null) {
    _query.set('limit', String(limit));
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (active !== undefined && active !== null) {
    _query.set('active', String(active));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Returns a single cluster scan
 * @param {GenesysPKCEClient} client
 * @param {*} scanId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getExternalcontactsGraphsClusterscan(client, scanId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/externalcontacts/graphs/clusterscans/{scanId}';
  _path = _path.replace('{' + 'scanId' + '}', encodeURIComponent(String(scanId)));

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
 * Returns a single cluster found by a scan
 * @param {GenesysPKCEClient} client
 * @param {*} scanId
 * @param {*} clusterId
 * @param { signal?: AbortSignal } [options]
 */
export async function getExternalcontactsGraphsClusterscanCluster(client, scanId, clusterId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/graphs/clusterscans/{scanId}/clusters/{clusterId}';
  _path = _path.replace('{' + 'scanId' + '}', encodeURIComponent(String(scanId)));
  _path = _path.replace('{' + 'clusterId' + '}', encodeURIComponent(String(clusterId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Returns a list of clusters found by a scan
 * @param {GenesysPKCEClient} client
 * @param {*} scanId
 * @param { limit?: *, cursor?: *, divisionIds?: *, mergeInfoStatus?: *, signal?: AbortSignal } [options]
 */
export async function getExternalcontactsGraphsClusterscanClusters(client, scanId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { limit, cursor, divisionIds, mergeInfoStatus, signal } = options || {};
  let _path = '/api/v2/externalcontacts/graphs/clusterscans/{scanId}/clusters';
  _path = _path.replace('{' + 'scanId' + '}', encodeURIComponent(String(scanId)));

  const _query = new URLSearchParams();
  if (limit !== undefined && limit !== null) {
    _query.set('limit', String(limit));
  }
  if (cursor !== undefined && cursor !== null) {
    _query.set('cursor', String(cursor));
  }
  if (Array.isArray(divisionIds)) {
    for (const item of divisionIds) {
      if (item !== undefined && item !== null) _query.append('divisionIds', String(item));
    }
  }
  if (mergeInfoStatus !== undefined && mergeInfoStatus !== null) {
    _query.set('mergeInfo.status', String(mergeInfoStatus));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Returns the statistics about a single cluster scan
 * @param {GenesysPKCEClient} client
 * @param {*} scanId
 * @param { signal?: AbortSignal } [options]
 */
export async function getExternalcontactsGraphsClusterscanStatistics(client, scanId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/graphs/clusterscans/{scanId}/statistics';
  _path = _path.replace('{' + 'scanId' + '}', encodeURIComponent(String(scanId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Returns a list of cluster scans
 * @param {GenesysPKCEClient} client
 * @param { limit?: *, cursor?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getExternalcontactsGraphsClusterscans(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { limit, cursor, expand, signal } = options || {};
  const _path = '/api/v2/externalcontacts/graphs/clusterscans';

  const _query = new URLSearchParams();
  if (limit !== undefined && limit !== null) {
    _query.set('limit', String(limit));
  }
  if (cursor !== undefined && cursor !== null) {
    _query.set('cursor', String(cursor));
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
 * Returns the latest cluster scan
 * @param {GenesysPKCEClient} client
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getExternalcontactsGraphsClusterscansLatest(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  const _path = '/api/v2/externalcontacts/graphs/clusterscans/latest';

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
 * Returns the statistics about the latest cluster scan
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getExternalcontactsGraphsClusterscansLatestStatistics(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/graphs/clusterscans/latest/statistics';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Returns the org-wide settings for ExternalContact graph operations
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getExternalcontactsGraphsSettings(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/graphs/settings';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get settings for CSV import
 * @param {GenesysPKCEClient} client
 * @param {*} settingsId
 * @param { signal?: AbortSignal } [options]
 */
export async function getExternalcontactsImportCsvSetting(client, settingsId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/import/csv/settings/{settingsId}';
  _path = _path.replace('{' + 'settingsId' + '}', encodeURIComponent(String(settingsId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Retrieve all settings for organization filtered by externalSettingsId if provided
 * @param {GenesysPKCEClient} client
 * @param { after?: *, pageSize?: *, externalSettingsId?: *, signal?: AbortSignal } [options]
 */
export async function getExternalcontactsImportCsvSettings(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { after, pageSize, externalSettingsId, signal } = options || {};
  const _path = '/api/v2/externalcontacts/import/csv/settings';

  const _query = new URLSearchParams();
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (externalSettingsId !== undefined && externalSettingsId !== null) {
    _query.set('externalSettingsId', String(externalSettingsId));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get details for CSV upload
 * @param {GenesysPKCEClient} client
 * @param {*} uploadId
 * @param { signal?: AbortSignal } [options]
 */
export async function getExternalcontactsImportCsvUploadDetails(client, uploadId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/import/csv/uploads/{uploadId}/details';
  _path = _path.replace('{' + 'uploadId' + '}', encodeURIComponent(String(uploadId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get preview for CSV upload
 * @param {GenesysPKCEClient} client
 * @param {*} uploadId
 * @param { signal?: AbortSignal } [options]
 */
export async function getExternalcontactsImportCsvUploadPreview(client, uploadId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/import/csv/uploads/{uploadId}/preview';
  _path = _path.replace('{' + 'uploadId' + '}', encodeURIComponent(String(uploadId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get job based on id
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getExternalcontactsImportJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/externalcontacts/import/jobs/{jobId}';
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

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
 * List jobs for organization
 * @param {GenesysPKCEClient} client
 * @param { expand?: *, after?: *, pageSize?: *, sortOrder?: *, jobStatus?: *, signal?: AbortSignal } [options]
 */
export async function getExternalcontactsImportJobs(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, after, pageSize, sortOrder, jobStatus, signal } = options || {};
  const _path = '/api/v2/externalcontacts/import/jobs';

  const _query = new URLSearchParams();
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (jobStatus !== undefined && jobStatus !== null) {
    _query.set('jobStatus', String(jobStatus));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get setting based on id
 * @param {GenesysPKCEClient} client
 * @param {*} settingsId
 * @param { signal?: AbortSignal } [options]
 */
export async function getExternalcontactsImportSetting(client, settingsId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/import/settings/{settingsId}';
  _path = _path.replace('{' + 'settingsId' + '}', encodeURIComponent(String(settingsId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * List settings for organization
 * @param {GenesysPKCEClient} client
 * @param { after?: *, pageSize?: *, sortOrder?: *, name?: *, signal?: AbortSignal } [options]
 */
export async function getExternalcontactsImportSettings(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { after, pageSize, sortOrder, name, signal } = options || {};
  const _path = '/api/v2/externalcontacts/import/settings';

  const _query = new URLSearchParams();
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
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
 * Get notes export for exportId
 * @param {GenesysPKCEClient} client
 * @param {*} exportId
 * @param { signal?: AbortSignal } [options]
 */
export async function getExternalcontactsNotesExport(client, exportId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/notes/exports/{exportId}';
  _path = _path.replace('{' + 'exportId' + '}', encodeURIComponent(String(exportId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * List note exports for organization
 * @param {GenesysPKCEClient} client
 * @param { divisionIds?: *, after?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getExternalcontactsNotesExports(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { divisionIds, after, pageSize, signal } = options || {};
  const _path = '/api/v2/externalcontacts/notes/exports';

  const _query = new URLSearchParams();
  if (Array.isArray(divisionIds)) {
    for (const item of divisionIds) {
      if (item !== undefined && item !== null) _query.append('divisionIds', String(item));
    }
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
 * Fetch an external organization
 * @param {GenesysPKCEClient} client
 * @param {*} externalOrganizationId
 * @param { expand?: *, includeTrustors?: *, signal?: AbortSignal } [options]
 */
export async function getExternalcontactsOrganization(client, externalOrganizationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, includeTrustors, signal } = options || {};
  let _path = '/api/v2/externalcontacts/organizations/{externalOrganizationId}';
  _path = _path.replace('{' + 'externalOrganizationId' + '}', encodeURIComponent(String(externalOrganizationId)));

  const _query = new URLSearchParams();
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }
  if (includeTrustors !== undefined && includeTrustors !== null) {
    _query.set('includeTrustors', String(includeTrustors));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Search for external contacts in an external organization
 * @param {GenesysPKCEClient} client
 * @param {*} externalOrganizationId
 * @param { pageSize?: *, pageNumber?: *, q?: *, sortOrder?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getExternalcontactsOrganizationContacts(client, externalOrganizationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, q, sortOrder, expand, signal } = options || {};
  let _path = '/api/v2/externalcontacts/organizations/{externalOrganizationId}/contacts';
  _path = _path.replace('{' + 'externalOrganizationId' + '}', encodeURIComponent(String(externalOrganizationId)));

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (q !== undefined && q !== null) {
    _query.set('q', String(q));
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
 * Fetches all pages for getExternalcontactsOrganizationContacts and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} externalOrganizationId
 * @param { pageSize?: *, pageNumber?: *, q?: *, sortOrder?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getExternalcontactsOrganizationContactsAllPages(client, externalOrganizationId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getExternalcontactsOrganizationContacts(client, externalOrganizationId, nextOpts);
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
 * List the identifiers for an external organization
 * @param {GenesysPKCEClient} client
 * @param {*} externalOrganizationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getExternalcontactsOrganizationIdentifiers(client, externalOrganizationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/organizations/{externalOrganizationId}/identifiers';
  _path = _path.replace('{' + 'externalOrganizationId' + '}', encodeURIComponent(String(externalOrganizationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetch a note for an external organization
 * @param {GenesysPKCEClient} client
 * @param {*} externalOrganizationId
 * @param {*} noteId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getExternalcontactsOrganizationNote(client, externalOrganizationId, noteId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/externalcontacts/organizations/{externalOrganizationId}/notes/{noteId}';
  _path = _path.replace('{' + 'externalOrganizationId' + '}', encodeURIComponent(String(externalOrganizationId)));
  _path = _path.replace('{' + 'noteId' + '}', encodeURIComponent(String(noteId)));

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
 * List notes for an external organization
 * @param {GenesysPKCEClient} client
 * @param {*} externalOrganizationId
 * @param { pageSize?: *, pageNumber?: *, sortOrder?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getExternalcontactsOrganizationNotes(client, externalOrganizationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortOrder, expand, signal } = options || {};
  let _path = '/api/v2/externalcontacts/organizations/{externalOrganizationId}/notes';
  _path = _path.replace('{' + 'externalOrganizationId' + '}', encodeURIComponent(String(externalOrganizationId)));

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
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
 * Fetches all pages for getExternalcontactsOrganizationNotes and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} externalOrganizationId
 * @param { pageSize?: *, pageNumber?: *, sortOrder?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getExternalcontactsOrganizationNotesAllPages(client, externalOrganizationId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getExternalcontactsOrganizationNotes(client, externalOrganizationId, nextOpts);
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
 * Fetch a relationship for an external organization
 * @param {GenesysPKCEClient} client
 * @param {*} externalOrganizationId
 * @param { pageSize?: *, pageNumber?: *, expand?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getExternalcontactsOrganizationRelationships(client, externalOrganizationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, expand, sortOrder, signal } = options || {};
  let _path = '/api/v2/externalcontacts/organizations/{externalOrganizationId}/relationships';
  _path = _path.replace('{' + 'externalOrganizationId' + '}', encodeURIComponent(String(externalOrganizationId)));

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
 * Fetches all pages for getExternalcontactsOrganizationRelationships and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} externalOrganizationId
 * @param { pageSize?: *, pageNumber?: *, expand?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getExternalcontactsOrganizationRelationshipsAllPages(client, externalOrganizationId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getExternalcontactsOrganizationRelationships(client, externalOrganizationId, nextOpts);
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
 * Search for external organizations
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, q?: *, trustorId?: *, sortOrder?: *, expand?: *, includeTrustors?: *, divisionIds?: *, signal?: AbortSignal } [options]
 */
export async function getExternalcontactsOrganizations(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, q, trustorId, sortOrder, expand, includeTrustors, divisionIds, signal } = options || {};
  const _path = '/api/v2/externalcontacts/organizations';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (q !== undefined && q !== null) {
    _query.set('q', String(q));
  }
  if (Array.isArray(trustorId)) {
    for (const item of trustorId) {
      if (item !== undefined && item !== null) _query.append('trustorId', String(item));
    }
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }
  if (includeTrustors !== undefined && includeTrustors !== null) {
    _query.set('includeTrustors', String(includeTrustors));
  }
  if (Array.isArray(divisionIds)) {
    for (const item of divisionIds) {
      if (item !== undefined && item !== null) _query.append('divisionIds', String(item));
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
 * Fetches all pages for getExternalcontactsOrganizations and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, q?: *, trustorId?: *, sortOrder?: *, expand?: *, includeTrustors?: *, divisionIds?: *, signal?: AbortSignal } [options]
 */
export async function getExternalcontactsOrganizationsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getExternalcontactsOrganizations(client, nextOpts);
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
 * Get organizations export for exportId
 * @param {GenesysPKCEClient} client
 * @param {*} exportId
 * @param { signal?: AbortSignal } [options]
 */
export async function getExternalcontactsOrganizationsExport(client, exportId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/organizations/exports/{exportId}';
  _path = _path.replace('{' + 'exportId' + '}', encodeURIComponent(String(exportId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * List organization exports for organization
 * @param {GenesysPKCEClient} client
 * @param { divisionIds?: *, after?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getExternalcontactsOrganizationsExports(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { divisionIds, after, pageSize, signal } = options || {};
  const _path = '/api/v2/externalcontacts/organizations/exports';

  const _query = new URLSearchParams();
  if (Array.isArray(divisionIds)) {
    for (const item of divisionIds) {
      if (item !== undefined && item !== null) _query.append('divisionIds', String(item));
    }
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
 * Get a schema
 * @param {GenesysPKCEClient} client
 * @param {*} schemaId
 * @param { signal?: AbortSignal } [options]
 */
export async function getExternalcontactsOrganizationsSchema(client, schemaId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/organizations/schemas/{schemaId}';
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
 * Get a specific version of a schema
 * @param {GenesysPKCEClient} client
 * @param {*} schemaId
 * @param {*} versionId
 * @param { signal?: AbortSignal } [options]
 */
export async function getExternalcontactsOrganizationsSchemaVersion(client, schemaId, versionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/organizations/schemas/{schemaId}/versions/{versionId}';
  _path = _path.replace('{' + 'schemaId' + '}', encodeURIComponent(String(schemaId)));
  _path = _path.replace('{' + 'versionId' + '}', encodeURIComponent(String(versionId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get all versions of an external organization's schema
 * @param {GenesysPKCEClient} client
 * @param {*} schemaId
 * @param { signal?: AbortSignal } [options]
 */
export async function getExternalcontactsOrganizationsSchemaVersions(client, schemaId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/organizations/schemas/{schemaId}/versions';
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
 * Get a list of schemas.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getExternalcontactsOrganizationsSchemas(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/organizations/schemas';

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
export async function getExternalcontactsOrganizationsSchemasCoretype(client, coreTypeName, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/organizations/schemas/coretypes/{coreTypeName}';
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
export async function getExternalcontactsOrganizationsSchemasCoretypes(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/organizations/schemas/coretypes';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get quantitative limits on schemas
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getExternalcontactsOrganizationsSchemasLimits(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/organizations/schemas/limits';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetch a relationship
 * @param {GenesysPKCEClient} client
 * @param {*} relationshipId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getExternalcontactsRelationship(client, relationshipId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/externalcontacts/relationships/{relationshipId}';
  _path = _path.replace('{' + 'relationshipId' + '}', encodeURIComponent(String(relationshipId)));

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
 * Get relationships export for exportId
 * @param {GenesysPKCEClient} client
 * @param {*} exportId
 * @param { signal?: AbortSignal } [options]
 */
export async function getExternalcontactsRelationshipsExport(client, exportId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/relationships/exports/{exportId}';
  _path = _path.replace('{' + 'exportId' + '}', encodeURIComponent(String(exportId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * List relationship exports for organization
 * @param {GenesysPKCEClient} client
 * @param { divisionIds?: *, after?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getExternalcontactsRelationshipsExports(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { divisionIds, after, pageSize, signal } = options || {};
  const _path = '/api/v2/externalcontacts/relationships/exports';

  const _query = new URLSearchParams();
  if (Array.isArray(divisionIds)) {
    for (const item of divisionIds) {
      if (item !== undefined && item !== null) _query.append('divisionIds', String(item));
    }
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
 * Look up contacts based on an attribute. Maximum of 25 values returned.
 * @param {GenesysPKCEClient} client
 * @param {*} lookupVal
 * @param { expand?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getExternalcontactsReversewhitepageslookup(client, lookupVal, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, divisionId, signal } = options || {};
  const _path = '/api/v2/externalcontacts/reversewhitepageslookup';

  const _query = new URLSearchParams();
  if (lookupVal !== undefined && lookupVal !== null) {
    _query.set('lookupVal', String(lookupVal));
  }
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }
  if (divisionId !== undefined && divisionId !== null) {
    _query.set('divisionId', String(divisionId));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Scan for external contacts using paging
 * @param {GenesysPKCEClient} client
 * @param { limit?: *, cursor?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getExternalcontactsScanContacts(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { limit, cursor, divisionId, signal } = options || {};
  const _path = '/api/v2/externalcontacts/scan/contacts';

  const _query = new URLSearchParams();
  if (limit !== undefined && limit !== null) {
    _query.set('limit', String(limit));
  }
  if (cursor !== undefined && cursor !== null) {
    _query.set('cursor', String(cursor));
  }
  if (divisionId !== undefined && divisionId !== null) {
    _query.set('divisionId', String(divisionId));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Scan for external contacts using paging
 * @param {GenesysPKCEClient} client
 * @param { limit?: *, cursor?: *, signal?: AbortSignal } [options]
 */
export async function getExternalcontactsScanContactsDivisionviewsAll(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { limit, cursor, signal } = options || {};
  const _path = '/api/v2/externalcontacts/scan/contacts/divisionviews/all';

  const _query = new URLSearchParams();
  if (limit !== undefined && limit !== null) {
    _query.set('limit', String(limit));
  }
  if (cursor !== undefined && cursor !== null) {
    _query.set('cursor', String(cursor));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Scan for notes using paging
 * @param {GenesysPKCEClient} client
 * @param { limit?: *, cursor?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getExternalcontactsScanNotes(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { limit, cursor, divisionId, signal } = options || {};
  const _path = '/api/v2/externalcontacts/scan/notes';

  const _query = new URLSearchParams();
  if (limit !== undefined && limit !== null) {
    _query.set('limit', String(limit));
  }
  if (cursor !== undefined && cursor !== null) {
    _query.set('cursor', String(cursor));
  }
  if (divisionId !== undefined && divisionId !== null) {
    _query.set('divisionId', String(divisionId));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Scan for notes using paging
 * @param {GenesysPKCEClient} client
 * @param { limit?: *, cursor?: *, signal?: AbortSignal } [options]
 */
export async function getExternalcontactsScanNotesDivisionviewsAll(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { limit, cursor, signal } = options || {};
  const _path = '/api/v2/externalcontacts/scan/notes/divisionviews/all';

  const _query = new URLSearchParams();
  if (limit !== undefined && limit !== null) {
    _query.set('limit', String(limit));
  }
  if (cursor !== undefined && cursor !== null) {
    _query.set('cursor', String(cursor));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Scan for external organizations using paging
 * @param {GenesysPKCEClient} client
 * @param { limit?: *, cursor?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getExternalcontactsScanOrganizations(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { limit, cursor, divisionId, signal } = options || {};
  const _path = '/api/v2/externalcontacts/scan/organizations';

  const _query = new URLSearchParams();
  if (limit !== undefined && limit !== null) {
    _query.set('limit', String(limit));
  }
  if (cursor !== undefined && cursor !== null) {
    _query.set('cursor', String(cursor));
  }
  if (divisionId !== undefined && divisionId !== null) {
    _query.set('divisionId', String(divisionId));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Scan for external organizations using paging
 * @param {GenesysPKCEClient} client
 * @param { limit?: *, cursor?: *, signal?: AbortSignal } [options]
 */
export async function getExternalcontactsScanOrganizationsDivisionviewsAll(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { limit, cursor, signal } = options || {};
  const _path = '/api/v2/externalcontacts/scan/organizations/divisionviews/all';

  const _query = new URLSearchParams();
  if (limit !== undefined && limit !== null) {
    _query.set('limit', String(limit));
  }
  if (cursor !== undefined && cursor !== null) {
    _query.set('cursor', String(cursor));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Scan for relationships
 * @param {GenesysPKCEClient} client
 * @param { limit?: *, cursor?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getExternalcontactsScanRelationships(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { limit, cursor, divisionId, signal } = options || {};
  const _path = '/api/v2/externalcontacts/scan/relationships';

  const _query = new URLSearchParams();
  if (limit !== undefined && limit !== null) {
    _query.set('limit', String(limit));
  }
  if (cursor !== undefined && cursor !== null) {
    _query.set('cursor', String(cursor));
  }
  if (divisionId !== undefined && divisionId !== null) {
    _query.set('divisionId', String(divisionId));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Scan for relationships
 * @param {GenesysPKCEClient} client
 * @param { limit?: *, cursor?: *, signal?: AbortSignal } [options]
 */
export async function getExternalcontactsScanRelationshipsDivisionviewsAll(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { limit, cursor, signal } = options || {};
  const _path = '/api/v2/externalcontacts/scan/relationships/divisionviews/all';

  const _query = new URLSearchParams();
  if (limit !== undefined && limit !== null) {
    _query.set('limit', String(limit));
  }
  if (cursor !== undefined && cursor !== null) {
    _query.set('cursor', String(cursor));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Update specific fields of an external contact
 * @param {GenesysPKCEClient} client
 * @param {*} contactId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchExternalcontactsContact(client, contactId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/contacts/{contactId}';
  _path = _path.replace('{' + 'contactId' + '}', encodeURIComponent(String(contactId)));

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
 * Claim or release identifiers for a contact
 * @param {GenesysPKCEClient} client
 * @param {*} contactId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchExternalcontactsContactIdentifiers(client, contactId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/contacts/{contactId}/identifiers';
  _path = _path.replace('{' + 'contactId' + '}', encodeURIComponent(String(contactId)));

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
 * Update a Contact Note
 * @param {GenesysPKCEClient} client
 * @param {*} contactId
 * @param {*} noteId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchExternalcontactsContactNote(client, contactId, noteId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/contacts/{contactId}/notes/{noteId}';
  _path = _path.replace('{' + 'contactId' + '}', encodeURIComponent(String(contactId)));
  _path = _path.replace('{' + 'noteId' + '}', encodeURIComponent(String(noteId)));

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
 * Update specific fields of an external organization
 * @param {GenesysPKCEClient} client
 * @param {*} externalOrganizationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchExternalcontactsOrganization(client, externalOrganizationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/organizations/{externalOrganizationId}';
  _path = _path.replace('{' + 'externalOrganizationId' + '}', encodeURIComponent(String(externalOrganizationId)));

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
 * Claim or release identifiers for an external organization
 * @param {GenesysPKCEClient} client
 * @param {*} externalOrganizationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchExternalcontactsOrganizationIdentifiers(client, externalOrganizationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/organizations/{externalOrganizationId}/identifiers';
  _path = _path.replace('{' + 'externalOrganizationId' + '}', encodeURIComponent(String(externalOrganizationId)));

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
 * Update an External Organization Note
 * @param {GenesysPKCEClient} client
 * @param {*} externalOrganizationId
 * @param {*} noteId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchExternalcontactsOrganizationNote(client, externalOrganizationId, noteId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/organizations/{externalOrganizationId}/notes/{noteId}';
  _path = _path.replace('{' + 'externalOrganizationId' + '}', encodeURIComponent(String(externalOrganizationId)));
  _path = _path.replace('{' + 'noteId' + '}', encodeURIComponent(String(noteId)));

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
 * Update specific fields of a relationship
 * @param {GenesysPKCEClient} client
 * @param {*} relationshipId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchExternalcontactsRelationship(client, relationshipId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/relationships/{relationshipId}';
  _path = _path.replace('{' + 'relationshipId' + '}', encodeURIComponent(String(relationshipId)));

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
 * Bulk fetch contacts
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postExternalcontactsBulkContacts(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/bulk/contacts';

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
 * Bulk add contacts
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postExternalcontactsBulkContactsAdd(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/bulk/contacts/add';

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
 * Bulk fetch contacts across divisions
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postExternalcontactsBulkContactsDivisionviews(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/bulk/contacts/divisionviews';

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
 * Bulk Enrich Contacts - Run up to 10 Enrich operations per request
 * 
 * See the API endpoint /externalcontacts/contacts/enrich for docs on individual Enrich operations.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { dryRun?: *, signal?: AbortSignal } [options]
 */
export async function postExternalcontactsBulkContactsEnrich(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { dryRun, signal } = options || {};
  const _path = '/api/v2/externalcontacts/bulk/contacts/enrich';

  const _query = new URLSearchParams();
  if (dryRun !== undefined && dryRun !== null) {
    _query.set('dryRun', String(dryRun));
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
 * Bulk remove contacts
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postExternalcontactsBulkContactsRemove(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/bulk/contacts/remove';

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
 * Bulk fetch unresolved ancestor contacts
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postExternalcontactsBulkContactsUnresolved(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/bulk/contacts/unresolved';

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
 * Bulk update contacts
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postExternalcontactsBulkContactsUpdate(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/bulk/contacts/update';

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
 * Bulk fetch notes
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postExternalcontactsBulkNotes(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/bulk/notes';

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
 * Bulk add notes
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postExternalcontactsBulkNotesAdd(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/bulk/notes/add';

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
 * Bulk remove notes
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postExternalcontactsBulkNotesRemove(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/bulk/notes/remove';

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
 * Bulk update notes
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postExternalcontactsBulkNotesUpdate(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/bulk/notes/update';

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
 * Bulk fetch organizations
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postExternalcontactsBulkOrganizations(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/bulk/organizations';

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
 * Bulk add organizations
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postExternalcontactsBulkOrganizationsAdd(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/bulk/organizations/add';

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
 * Bulk fetch organizations across divisions
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postExternalcontactsBulkOrganizationsDivisionviews(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/bulk/organizations/divisionviews';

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
 * Bulk enrich external organizations - Run up to 10 Enrich operations per request
 * 
 * See the API endpoint /externalcontacts/organizations/enrich for docs on individual Enrich operations.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { dryRun?: *, signal?: AbortSignal } [options]
 */
export async function postExternalcontactsBulkOrganizationsEnrich(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { dryRun, signal } = options || {};
  const _path = '/api/v2/externalcontacts/bulk/organizations/enrich';

  const _query = new URLSearchParams();
  if (dryRun !== undefined && dryRun !== null) {
    _query.set('dryRun', String(dryRun));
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
 * Bulk remove organizations
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postExternalcontactsBulkOrganizationsRemove(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/bulk/organizations/remove';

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
 * Bulk update organizations
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postExternalcontactsBulkOrganizationsUpdate(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/bulk/organizations/update';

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
 * Bulk fetch relationships
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postExternalcontactsBulkRelationships(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/bulk/relationships';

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
 * Bulk add relationships
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postExternalcontactsBulkRelationshipsAdd(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/bulk/relationships/add';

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
 * Bulk remove relationships
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postExternalcontactsBulkRelationshipsRemove(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/bulk/relationships/remove';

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
 * Bulk update relationships
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postExternalcontactsBulkRelationshipsUpdate(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/bulk/relationships/update';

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
 * Assign/Unassign up to 10 segments to/from an external contact or, if a segment is already assigned, update the expiry date of the segment assignment. Any unprocessed segment assignments are returned in the body for the client to retry, in the event of a partial success.
 * @param {GenesysPKCEClient} client
 * @param {*} contactId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postExternalcontactsContactJourneySegments(client, contactId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/contacts/{contactId}/journey/segments';
  _path = _path.replace('{' + 'contactId' + '}', encodeURIComponent(String(contactId)));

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
 * Create a note for an external contact
 * @param {GenesysPKCEClient} client
 * @param {*} contactId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postExternalcontactsContactNotes(client, contactId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/contacts/{contactId}/notes';
  _path = _path.replace('{' + 'contactId' + '}', encodeURIComponent(String(contactId)));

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
 * Promote an observed contact (ephemeral or identified) to a curated contact
 * @param {GenesysPKCEClient} client
 * @param {*} contactId
 * @param { signal?: AbortSignal } [options]
 */
export async function postExternalcontactsContactPromotion(client, contactId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/contacts/{contactId}/promotion';
  _path = _path.replace('{' + 'contactId' + '}', encodeURIComponent(String(contactId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Create an external contact
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postExternalcontactsContacts(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/contacts';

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
 * Modify or create an External Contact, with powerful behaviors for finding and combining data with pre-existing Contacts.
 * 
 * You may also submit multiple Enrich operations in one request via the Bulk Enrich API at /externalcontacts/bulk/contacts. A 201 response status indicates that a new Contact was created, whereas a 200 status indicates that a Contact was updated or a merge occurred.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { dryRun?: *, signal?: AbortSignal } [options]
 */
export async function postExternalcontactsContactsEnrich(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { dryRun, signal } = options || {};
  const _path = '/api/v2/externalcontacts/contacts/enrich';

  const _query = new URLSearchParams();
  if (dryRun !== undefined && dryRun !== null) {
    _query.set('dryRun', String(dryRun));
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
 * Create bulk export
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postExternalcontactsContactsExports(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/contacts/exports';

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
 * Merge up to 25 contacts into a new contact record
 * 
 * Merge operation may fail if the resulting mergeset exceeds our default limit of 52. The valueOverride field lets you override any of the Contact fields post-merge. If any Contact field is left null in `valueOverride`, it will be taken from the most recently-modified contact in the merge set. Exception for *phone/*email fields: Conflicting data will be moved to any other available phone/email fields in the merged contact.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postExternalcontactsContactsMerge(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/contacts/merge';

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
export async function postExternalcontactsContactsSchemas(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/contacts/schemas';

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
 * Search for external contacts
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postExternalcontactsContactsSearch(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/contacts/search';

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
 * Create an External Source
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postExternalcontactsExternalsources(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/externalsources';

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
 * Fetch a contact using an identifier type and value.
 * 
 * NOTE: Deprecated. Please use /api/v2/externalcontacts/identifierlookup/contacts as an alternative endpoint instead. Phone number identifier values must be provided with the country code and a leading '+' symbol. Example: "+1 704 298 4733"
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function postExternalcontactsIdentifierlookup(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  const _path = '/api/v2/externalcontacts/identifierlookup';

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
 * Fetch a contact using an identifier type and value.
 * 
 * Phone number identifier values must be provided with the country code and a leading '+' symbol. Example: "+1 704 298 4733"
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function postExternalcontactsIdentifierlookupContacts(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  const _path = '/api/v2/externalcontacts/identifierlookup/contacts';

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
 * Fetch an external organization using an identifier type and value.
 * 
 * This endpoint will only accept ExternalId type identifiers.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function postExternalcontactsIdentifierlookupOrganizations(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  const _path = '/api/v2/externalcontacts/identifierlookup/organizations';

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
 * Create CSV import job
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postExternalcontactsImportCsvJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/import/csv/jobs';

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
 * Create settings for CSV import
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postExternalcontactsImportCsvSettings(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/import/csv/settings';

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
 * Get url for CSV upload
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postExternalcontactsImportCsvUploads(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/import/csv/uploads';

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
 * Create a new job
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postExternalcontactsImportJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/import/jobs';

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
 * Create a new settings
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postExternalcontactsImportSettings(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/import/settings';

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
 * Merge two contacts into a new contact record
 * 
 * Two curated contacts cannot be merged. Refer to the Contact Merging article on the Developer Center for details. Deprecated: This API has been superseded by a new merge API. You are encouraged to instead use /api/v2/externalcontacts/contacts/merge, which supports merging up to 25 Contacts of any type, and overriding specific fields in the resulting Contact.
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postExternalcontactsMergeContacts(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/merge/contacts';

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
 * Create notes export
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postExternalcontactsNotesExports(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/notes/exports';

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
 * Create a note for an external organization
 * @param {GenesysPKCEClient} client
 * @param {*} externalOrganizationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postExternalcontactsOrganizationNotes(client, externalOrganizationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/organizations/{externalOrganizationId}/notes';
  _path = _path.replace('{' + 'externalOrganizationId' + '}', encodeURIComponent(String(externalOrganizationId)));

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
 * Create an external organization
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postExternalcontactsOrganizations(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/organizations';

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
 * Modify or create an External Org, with powerful behaviors for finding and combining data with pre-existing External Orgs.
 * 
 * You may also submit multiple Enrich operations in one request via the Bulk Enrich API at /externalcontacts/bulk/organizations. A 201 response status indicates that a new External Organization was created, whereas a 200 status indicates that an External Organization was updated
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { dryRun?: *, signal?: AbortSignal } [options]
 */
export async function postExternalcontactsOrganizationsEnrich(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { dryRun, signal } = options || {};
  const _path = '/api/v2/externalcontacts/organizations/enrich';

  const _query = new URLSearchParams();
  if (dryRun !== undefined && dryRun !== null) {
    _query.set('dryRun', String(dryRun));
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
 * Create organizations export
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postExternalcontactsOrganizationsExports(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/organizations/exports';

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
export async function postExternalcontactsOrganizationsSchemas(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/organizations/schemas';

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
 * Create a relationship
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postExternalcontactsRelationships(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/relationships';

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
 * Create relationships export
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postExternalcontactsRelationshipsExports(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/relationships/exports';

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
 * Update an external contact
 * @param {GenesysPKCEClient} client
 * @param {*} contactId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putExternalcontactsContact(client, contactId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/contacts/{contactId}';
  _path = _path.replace('{' + 'contactId' + '}', encodeURIComponent(String(contactId)));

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
 * Update a note for an external contact
 * @param {GenesysPKCEClient} client
 * @param {*} contactId
 * @param {*} noteId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putExternalcontactsContactNote(client, contactId, noteId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/contacts/{contactId}/notes/{noteId}';
  _path = _path.replace('{' + 'contactId' + '}', encodeURIComponent(String(contactId)));
  _path = _path.replace('{' + 'noteId' + '}', encodeURIComponent(String(noteId)));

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
export async function putExternalcontactsContactsSchema(client, schemaId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/contacts/schemas/{schemaId}';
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

/**
 * Associate/disassociate an external contact with a conversation
 * 
 * To associate, supply a value for the externalContactId.  To disassociate, do not include the property at all.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putExternalcontactsConversation(client, conversationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/conversations/{conversationId}';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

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
 * Update an External Source
 * @param {GenesysPKCEClient} client
 * @param {*} externalSourceId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putExternalcontactsExternalsource(client, externalSourceId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/externalsources/{externalSourceId}';
  _path = _path.replace('{' + 'externalSourceId' + '}', encodeURIComponent(String(externalSourceId)));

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
 * Merge a single cluster found by a scan
 * @param {GenesysPKCEClient} client
 * @param {*} scanId
 * @param {*} clusterId
 * @param { signal?: AbortSignal } [options]
 */
export async function putExternalcontactsGraphsClusterscanClusterMerge(client, scanId, clusterId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/graphs/clusterscans/{scanId}/clusters/{clusterId}/merge';
  _path = _path.replace('{' + 'scanId' + '}', encodeURIComponent(String(scanId)));
  _path = _path.replace('{' + 'clusterId' + '}', encodeURIComponent(String(clusterId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Updates the org-wide settings for ExternalContact graph operations
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putExternalcontactsGraphsSettings(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/externalcontacts/graphs/settings';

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
 * Update settings for CSV import
 * @param {GenesysPKCEClient} client
 * @param {*} settingsId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putExternalcontactsImportCsvSetting(client, settingsId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/import/csv/settings/{settingsId}';
  _path = _path.replace('{' + 'settingsId' + '}', encodeURIComponent(String(settingsId)));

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
 * Update Job's workflow status
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putExternalcontactsImportJob(client, jobId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/import/jobs/{jobId}';
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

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
 * Update settings
 * @param {GenesysPKCEClient} client
 * @param {*} settingsId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putExternalcontactsImportSetting(client, settingsId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/import/settings/{settingsId}';
  _path = _path.replace('{' + 'settingsId' + '}', encodeURIComponent(String(settingsId)));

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
 * Update an external organization
 * @param {GenesysPKCEClient} client
 * @param {*} externalOrganizationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putExternalcontactsOrganization(client, externalOrganizationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/organizations/{externalOrganizationId}';
  _path = _path.replace('{' + 'externalOrganizationId' + '}', encodeURIComponent(String(externalOrganizationId)));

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
 * Update a note for an external organization
 * @param {GenesysPKCEClient} client
 * @param {*} externalOrganizationId
 * @param {*} noteId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putExternalcontactsOrganizationNote(client, externalOrganizationId, noteId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/organizations/{externalOrganizationId}/notes/{noteId}';
  _path = _path.replace('{' + 'externalOrganizationId' + '}', encodeURIComponent(String(externalOrganizationId)));
  _path = _path.replace('{' + 'noteId' + '}', encodeURIComponent(String(noteId)));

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
 * Links a Trustor with an External Organization
 * @param {GenesysPKCEClient} client
 * @param {*} externalOrganizationId
 * @param {*} trustorId
 * @param { signal?: AbortSignal } [options]
 */
export async function putExternalcontactsOrganizationTrustorTrustorId(client, externalOrganizationId, trustorId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/organizations/{externalOrganizationId}/trustor/{trustorId}';
  _path = _path.replace('{' + 'externalOrganizationId' + '}', encodeURIComponent(String(externalOrganizationId)));
  _path = _path.replace('{' + 'trustorId' + '}', encodeURIComponent(String(trustorId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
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
export async function putExternalcontactsOrganizationsSchema(client, schemaId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/organizations/schemas/{schemaId}';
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

/**
 * Update a relationship
 * @param {GenesysPKCEClient} client
 * @param {*} relationshipId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putExternalcontactsRelationship(client, relationshipId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/externalcontacts/relationships/{relationshipId}';
  _path = _path.replace('{' + 'relationshipId' + '}', encodeURIComponent(String(relationshipId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

