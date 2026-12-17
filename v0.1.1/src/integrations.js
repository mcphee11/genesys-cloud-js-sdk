import { GenesysPKCEClient } from './client.js';

/**
 * Delete integration.
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteIntegration(client, integrationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/integrations/{integrationId}';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete an Action
 * @param {GenesysPKCEClient} client
 * @param {*} actionId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteIntegrationsAction(client, actionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/integrations/actions/{actionId}';
  _path = _path.replace('{' + 'actionId' + '}', encodeURIComponent(String(actionId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a Draft
 * @param {GenesysPKCEClient} client
 * @param {*} actionId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteIntegrationsActionDraft(client, actionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/integrations/actions/{actionId}/draft';
  _path = _path.replace('{' + 'actionId' + '}', encodeURIComponent(String(actionId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a set of credentials
 * @param {GenesysPKCEClient} client
 * @param {*} credentialId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteIntegrationsCredential(client, credentialId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/integrations/credentials/{credentialId}';
  _path = _path.replace('{' + 'credentialId' + '}', encodeURIComponent(String(credentialId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get integration.
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, expand?: *, nextPage?: *, previousPage?: *, signal?: AbortSignal } [options]
 */
export async function getIntegration(client, integrationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortBy, expand, nextPage, previousPage, signal } = options || {};
  let _path = '/api/v2/integrations/{integrationId}';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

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
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }
  if (nextPage !== undefined && nextPage !== null) {
    _query.set('nextPage', String(nextPage));
  }
  if (previousPage !== undefined && previousPage !== null) {
    _query.set('previousPage', String(previousPage));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get integration configuration.
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getIntegrationConfigCurrent(client, integrationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/integrations/{integrationId}/config/current';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * List integrations
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, expand?: *, nextPage?: *, previousPage?: *, ids?: *, integrationType?: *, reportedState?: *, credentialId?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrations(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortBy, expand, nextPage, previousPage, ids, integrationType, reportedState, credentialId, signal } = options || {};
  const _path = '/api/v2/integrations';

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
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }
  if (nextPage !== undefined && nextPage !== null) {
    _query.set('nextPage', String(nextPage));
  }
  if (previousPage !== undefined && previousPage !== null) {
    _query.set('previousPage', String(previousPage));
  }
  if (Array.isArray(ids)) {
    for (const item of ids) {
      if (item !== undefined && item !== null) _query.append('ids', String(item));
    }
  }
  if (integrationType !== undefined && integrationType !== null) {
    _query.set('integrationType', String(integrationType));
  }
  if (reportedState !== undefined && reportedState !== null) {
    _query.set('reportedState', String(reportedState));
  }
  if (credentialId !== undefined && credentialId !== null) {
    _query.set('credentialId', String(credentialId));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getIntegrations and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, expand?: *, nextPage?: *, previousPage?: *, ids?: *, integrationType?: *, reportedState?: *, credentialId?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getIntegrations(client, nextOpts);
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
 * Retrieves a single Action matching id.
 * @param {GenesysPKCEClient} client
 * @param {*} actionId
 * @param { expand?: *, flatten?: *, includeConfig?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsAction(client, actionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, flatten, includeConfig, signal } = options || {};
  let _path = '/api/v2/integrations/actions/{actionId}';
  _path = _path.replace('{' + 'actionId' + '}', encodeURIComponent(String(actionId)));

  const _query = new URLSearchParams();
  if (expand !== undefined && expand !== null) {
    _query.set('expand', String(expand));
  }
  if (flatten !== undefined && flatten !== null) {
    _query.set('flatten', String(flatten));
  }
  if (includeConfig !== undefined && includeConfig !== null) {
    _query.set('includeConfig', String(includeConfig));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Retrieve a Draft
 * @param {GenesysPKCEClient} client
 * @param {*} actionId
 * @param { expand?: *, flatten?: *, includeConfig?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsActionDraft(client, actionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, flatten, includeConfig, signal } = options || {};
  let _path = '/api/v2/integrations/actions/{actionId}/draft';
  _path = _path.replace('{' + 'actionId' + '}', encodeURIComponent(String(actionId)));

  const _query = new URLSearchParams();
  if (expand !== undefined && expand !== null) {
    _query.set('expand', String(expand));
  }
  if (flatten !== undefined && flatten !== null) {
    _query.set('flatten', String(flatten));
  }
  if (includeConfig !== undefined && includeConfig !== null) {
    _query.set('includeConfig', String(includeConfig));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get draft function settings for Action
 * @param {GenesysPKCEClient} client
 * @param {*} actionId
 * @param { signal?: AbortSignal } [options]
 */
export async function getIntegrationsActionDraftFunction(client, actionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/integrations/actions/{actionId}/draft/function';
  _path = _path.replace('{' + 'actionId' + '}', encodeURIComponent(String(actionId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Retrieve schema for a Draft based on filename.
 * @param {GenesysPKCEClient} client
 * @param {*} actionId
 * @param {*} fileName
 * @param { flatten?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsActionDraftSchema(client, actionId, fileName, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { flatten, signal } = options || {};
  let _path = '/api/v2/integrations/actions/{actionId}/draft/schemas/{fileName}';
  _path = _path.replace('{' + 'actionId' + '}', encodeURIComponent(String(actionId)));
  _path = _path.replace('{' + 'fileName' + '}', encodeURIComponent(String(fileName)));

  const _query = new URLSearchParams();
  if (flatten !== undefined && flatten !== null) {
    _query.set('flatten', String(flatten));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Retrieve templates for a Draft based on filename.
 * @param {GenesysPKCEClient} client
 * @param {*} actionId
 * @param {*} fileName
 * @param { signal?: AbortSignal } [options]
 */
export async function getIntegrationsActionDraftTemplate(client, actionId, fileName, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/integrations/actions/{actionId}/draft/templates/{fileName}';
  _path = _path.replace('{' + 'actionId' + '}', encodeURIComponent(String(actionId)));
  _path = _path.replace('{' + 'fileName' + '}', encodeURIComponent(String(fileName)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Validate current Draft configuration.
 * @param {GenesysPKCEClient} client
 * @param {*} actionId
 * @param { signal?: AbortSignal } [options]
 */
export async function getIntegrationsActionDraftValidation(client, actionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/integrations/actions/{actionId}/draft/validation';
  _path = _path.replace('{' + 'actionId' + '}', encodeURIComponent(String(actionId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get published function settings for Action
 * @param {GenesysPKCEClient} client
 * @param {*} actionId
 * @param { signal?: AbortSignal } [options]
 */
export async function getIntegrationsActionFunction(client, actionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/integrations/actions/{actionId}/function';
  _path = _path.replace('{' + 'actionId' + '}', encodeURIComponent(String(actionId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Retrieve schema for an action based on filename.
 * @param {GenesysPKCEClient} client
 * @param {*} actionId
 * @param {*} fileName
 * @param { flatten?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsActionSchema(client, actionId, fileName, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { flatten, signal } = options || {};
  let _path = '/api/v2/integrations/actions/{actionId}/schemas/{fileName}';
  _path = _path.replace('{' + 'actionId' + '}', encodeURIComponent(String(actionId)));
  _path = _path.replace('{' + 'fileName' + '}', encodeURIComponent(String(fileName)));

  const _query = new URLSearchParams();
  if (flatten !== undefined && flatten !== null) {
    _query.set('flatten', String(flatten));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Retrieve text of templates for an action based on filename.
 * @param {GenesysPKCEClient} client
 * @param {*} actionId
 * @param {*} fileName
 * @param { signal?: AbortSignal } [options]
 */
export async function getIntegrationsActionTemplate(client, actionId, fileName, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/integrations/actions/{actionId}/templates/{fileName}';
  _path = _path.replace('{' + 'actionId' + '}', encodeURIComponent(String(actionId)));
  _path = _path.replace('{' + 'fileName' + '}', encodeURIComponent(String(fileName)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Retrieves all actions associated with filters passed in via query param.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, nextPage?: *, previousPage?: *, sortBy?: *, sortOrder?: *, category?: *, name?: *, ids?: *, secure?: *, includeAuthActions?: *, includeConfig?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsActions(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, nextPage, previousPage, sortBy, sortOrder, category, name, ids, secure, includeAuthActions, includeConfig, signal } = options || {};
  const _path = '/api/v2/integrations/actions';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (nextPage !== undefined && nextPage !== null) {
    _query.set('nextPage', String(nextPage));
  }
  if (previousPage !== undefined && previousPage !== null) {
    _query.set('previousPage', String(previousPage));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (category !== undefined && category !== null) {
    _query.set('category', String(category));
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (ids !== undefined && ids !== null) {
    _query.set('ids', String(ids));
  }
  if (secure !== undefined && secure !== null) {
    _query.set('secure', String(secure));
  }
  if (includeAuthActions !== undefined && includeAuthActions !== null) {
    _query.set('includeAuthActions', String(includeAuthActions));
  }
  if (includeConfig !== undefined && includeConfig !== null) {
    _query.set('includeConfig', String(includeConfig));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getIntegrationsActions and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, nextPage?: *, previousPage?: *, sortBy?: *, sortOrder?: *, category?: *, name?: *, ids?: *, secure?: *, includeAuthActions?: *, includeConfig?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsActionsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getIntegrationsActions(client, nextOpts);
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
 * Retrieves all categories of available Actions
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, nextPage?: *, previousPage?: *, sortBy?: *, sortOrder?: *, secure?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsActionsCategories(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, nextPage, previousPage, sortBy, sortOrder, secure, signal } = options || {};
  const _path = '/api/v2/integrations/actions/categories';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (nextPage !== undefined && nextPage !== null) {
    _query.set('nextPage', String(nextPage));
  }
  if (previousPage !== undefined && previousPage !== null) {
    _query.set('previousPage', String(previousPage));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (secure !== undefined && secure !== null) {
    _query.set('secure', String(secure));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getIntegrationsActionsCategories and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, nextPage?: *, previousPage?: *, sortBy?: *, sortOrder?: *, secure?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsActionsCategoriesAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getIntegrationsActionsCategories(client, nextOpts);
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
 * Retrieves the available mTLS client certificates in use. This endpoint will return inconsistent results while a certificate rotation is in progress.
 * @param {GenesysPKCEClient} client
 * @param { status?: *, type?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsActionsCertificates(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { status, type, signal } = options || {};
  const _path = '/api/v2/integrations/actions/certificates';

  const _query = new URLSearchParams();
  if (status !== undefined && status !== null) {
    _query.set('status', String(status));
  }
  if (type !== undefined && type !== null) {
    _query.set('type', String(type));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Retrieves basic info about trusted root CA certificates
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getIntegrationsActionsCertificatesTruststore(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/integrations/actions/certificates/truststore';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Retrieves all action drafts associated with the filters passed in via query param.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, nextPage?: *, previousPage?: *, sortBy?: *, sortOrder?: *, category?: *, name?: *, ids?: *, secure?: *, includeAuthActions?: *, includeConfig?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsActionsDrafts(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, nextPage, previousPage, sortBy, sortOrder, category, name, ids, secure, includeAuthActions, includeConfig, signal } = options || {};
  const _path = '/api/v2/integrations/actions/drafts';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (nextPage !== undefined && nextPage !== null) {
    _query.set('nextPage', String(nextPage));
  }
  if (previousPage !== undefined && previousPage !== null) {
    _query.set('previousPage', String(previousPage));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (category !== undefined && category !== null) {
    _query.set('category', String(category));
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (ids !== undefined && ids !== null) {
    _query.set('ids', String(ids));
  }
  if (secure !== undefined && secure !== null) {
    _query.set('secure', String(secure));
  }
  if (includeAuthActions !== undefined && includeAuthActions !== null) {
    _query.set('includeAuthActions', String(includeAuthActions));
  }
  if (includeConfig !== undefined && includeConfig !== null) {
    _query.set('includeConfig', String(includeConfig));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getIntegrationsActionsDrafts and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, nextPage?: *, previousPage?: *, sortBy?: *, sortOrder?: *, category?: *, name?: *, ids?: *, secure?: *, includeAuthActions?: *, includeConfig?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsActionsDraftsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getIntegrationsActionsDrafts(client, nextOpts);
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
 * Get action function settings for Action
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getIntegrationsActionsFunctionsRuntimes(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/integrations/actions/functions/runtimes';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a specific botConnector bot, plus versions, for this integration
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param {*} botId
 * @param { version?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsBotconnectorIntegrationIdBot(client, integrationId, botId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { version, signal } = options || {};
  let _path = '/api/v2/integrations/botconnector/{integrationId}/bots/{botId}';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));
  _path = _path.replace('{' + 'botId' + '}', encodeURIComponent(String(botId)));

  const _query = new URLSearchParams();
  if (version !== undefined && version !== null) {
    _query.set('version', String(version));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of bot versions for a bot
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param {*} botId
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsBotconnectorIntegrationIdBotVersions(client, integrationId, botId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, signal } = options || {};
  let _path = '/api/v2/integrations/botconnector/{integrationId}/bots/{botId}/versions';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));
  _path = _path.replace('{' + 'botId' + '}', encodeURIComponent(String(botId)));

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
 * Fetches all pages for getIntegrationsBotconnectorIntegrationIdBotVersions and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param {*} botId
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsBotconnectorIntegrationIdBotVersionsAllPages(client, integrationId, botId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getIntegrationsBotconnectorIntegrationIdBotVersions(client, integrationId, botId, nextOpts);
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
 * Get a list of botConnector bots for this integration
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getIntegrationsBotconnectorIntegrationIdBots(client, integrationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/integrations/botconnector/{integrationId}/bots';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a summary list of botConnector bots for this integration
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsBotconnectorIntegrationIdBotsSummaries(client, integrationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, signal } = options || {};
  let _path = '/api/v2/integrations/botconnector/{integrationId}/bots/summaries';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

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
 * Fetches all pages for getIntegrationsBotconnectorIntegrationIdBotsSummaries and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsBotconnectorIntegrationIdBotsSummariesAllPages(client, integrationId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getIntegrationsBotconnectorIntegrationIdBotsSummaries(client, integrationId, nextOpts);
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
 * List permitted client app integrations for the logged in user
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, expand?: *, nextPage?: *, previousPage?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsClientapps(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortBy, expand, nextPage, previousPage, signal } = options || {};
  const _path = '/api/v2/integrations/clientapps';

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
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }
  if (nextPage !== undefined && nextPage !== null) {
    _query.set('nextPage', String(nextPage));
  }
  if (previousPage !== undefined && previousPage !== null) {
    _query.set('previousPage', String(previousPage));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getIntegrationsClientapps and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, expand?: *, nextPage?: *, previousPage?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsClientappsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getIntegrationsClientapps(client, nextOpts);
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
 * Get a single credential with sensitive fields redacted
 * @param {GenesysPKCEClient} client
 * @param {*} credentialId
 * @param { signal?: AbortSignal } [options]
 */
export async function getIntegrationsCredential(client, credentialId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/integrations/credentials/{credentialId}';
  _path = _path.replace('{' + 'credentialId' + '}', encodeURIComponent(String(credentialId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * List multiple sets of credentials
 * 
 * This endpoint is deprecated. Please see the Listing API (GET /api/v2/integrations/credentials/listing)
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsCredentials(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, signal } = options || {};
  const _path = '/api/v2/integrations/credentials';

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
 * Fetches all pages for getIntegrationsCredentials and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsCredentialsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getIntegrationsCredentials(client, nextOpts);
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
 * List multiple sets of credentials using cursor-based paging
 * @param {GenesysPKCEClient} client
 * @param { before?: *, after?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsCredentialsListing(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { before, after, pageSize, signal } = options || {};
  const _path = '/api/v2/integrations/credentials/listing';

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
 * List all credential types
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getIntegrationsCredentialsTypes(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/integrations/credentials/types';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of Audio Connector integrations
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsSpeechAudioconnector(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, signal } = options || {};
  const _path = '/api/v2/integrations/speech/audioconnector';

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
 * Fetches all pages for getIntegrationsSpeechAudioconnector and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsSpeechAudioconnectorAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getIntegrationsSpeechAudioconnector(client, nextOpts);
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
 * Get an Audio Connector integration
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getIntegrationsSpeechAudioconnectorIntegrationId(client, integrationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/integrations/speech/audioconnector/{integrationId}';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get details about a Dialogflow agent
 * @param {GenesysPKCEClient} client
 * @param {*} agentId
 * @param { signal?: AbortSignal } [options]
 */
export async function getIntegrationsSpeechDialogflowAgent(client, agentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/integrations/speech/dialogflow/agents/{agentId}';
  _path = _path.replace('{' + 'agentId' + '}', encodeURIComponent(String(agentId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of Dialogflow agents in the customers' Google accounts
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, name?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsSpeechDialogflowAgents(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, name, signal } = options || {};
  const _path = '/api/v2/integrations/speech/dialogflow/agents';

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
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
 * Fetches all pages for getIntegrationsSpeechDialogflowAgents and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, name?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsSpeechDialogflowAgentsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getIntegrationsSpeechDialogflowAgents(client, nextOpts);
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
 * Get details about a Dialogflow CX agent
 * @param {GenesysPKCEClient} client
 * @param {*} agentId
 * @param { signal?: AbortSignal } [options]
 */
export async function getIntegrationsSpeechDialogflowcxAgent(client, agentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/integrations/speech/dialogflowcx/agents/{agentId}';
  _path = _path.replace('{' + 'agentId' + '}', encodeURIComponent(String(agentId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of Dialogflow CX agents in the customers' Google accounts
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, name?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsSpeechDialogflowcxAgents(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, name, signal } = options || {};
  const _path = '/api/v2/integrations/speech/dialogflowcx/agents';

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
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
 * Fetches all pages for getIntegrationsSpeechDialogflowcxAgents and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, name?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsSpeechDialogflowcxAgentsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getIntegrationsSpeechDialogflowcxAgents(client, nextOpts);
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
 * Get details about a Lex bot alias
 * @param {GenesysPKCEClient} client
 * @param {*} aliasId
 * @param { signal?: AbortSignal } [options]
 */
export async function getIntegrationsSpeechLexBotAlias(client, aliasId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/integrations/speech/lex/bot/alias/{aliasId}';
  _path = _path.replace('{' + 'aliasId' + '}', encodeURIComponent(String(aliasId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of aliases for a bot in the customer's AWS accounts
 * @param {GenesysPKCEClient} client
 * @param {*} botId
 * @param { pageNumber?: *, pageSize?: *, status?: *, name?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsSpeechLexBotBotIdAliases(client, botId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, status, name, signal } = options || {};
  let _path = '/api/v2/integrations/speech/lex/bot/{botId}/aliases';
  _path = _path.replace('{' + 'botId' + '}', encodeURIComponent(String(botId)));

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (status !== undefined && status !== null) {
    _query.set('status', String(status));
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
 * Fetches all pages for getIntegrationsSpeechLexBotBotIdAliases and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} botId
 * @param { pageNumber?: *, pageSize?: *, status?: *, name?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsSpeechLexBotBotIdAliasesAllPages(client, botId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getIntegrationsSpeechLexBotBotIdAliases(client, botId, nextOpts);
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
 * Get a list of Lex bots in the customers' AWS accounts
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, name?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsSpeechLexBots(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, name, signal } = options || {};
  const _path = '/api/v2/integrations/speech/lex/bots';

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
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
 * Fetches all pages for getIntegrationsSpeechLexBots and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, name?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsSpeechLexBotsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getIntegrationsSpeechLexBots(client, nextOpts);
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
 * Get details about a Lex V2 bot alias
 * @param {GenesysPKCEClient} client
 * @param {*} aliasId
 * @param { signal?: AbortSignal } [options]
 */
export async function getIntegrationsSpeechLexv2BotAlias(client, aliasId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/integrations/speech/lexv2/bot/alias/{aliasId}';
  _path = _path.replace('{' + 'aliasId' + '}', encodeURIComponent(String(aliasId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of aliases for a Lex V2 bot
 * @param {GenesysPKCEClient} client
 * @param {*} botId
 * @param { pageNumber?: *, pageSize?: *, status?: *, name?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsSpeechLexv2BotBotIdAliases(client, botId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, status, name, signal } = options || {};
  let _path = '/api/v2/integrations/speech/lexv2/bot/{botId}/aliases';
  _path = _path.replace('{' + 'botId' + '}', encodeURIComponent(String(botId)));

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (status !== undefined && status !== null) {
    _query.set('status', String(status));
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
 * Fetches all pages for getIntegrationsSpeechLexv2BotBotIdAliases and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} botId
 * @param { pageNumber?: *, pageSize?: *, status?: *, name?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsSpeechLexv2BotBotIdAliasesAllPages(client, botId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getIntegrationsSpeechLexv2BotBotIdAliases(client, botId, nextOpts);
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
 * Get a list of Lex V2 bots
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, name?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsSpeechLexv2Bots(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, name, signal } = options || {};
  const _path = '/api/v2/integrations/speech/lexv2/bots';

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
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
 * Fetches all pages for getIntegrationsSpeechLexv2Bots and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, name?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsSpeechLexv2BotsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getIntegrationsSpeechLexv2Bots(client, nextOpts);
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
 * Get a Nuance bot in the specified Integration
 * @param {GenesysPKCEClient} client
 * @param {*} nuanceIntegrationId
 * @param {*} botId
 * @param { expand?: *, targetChannel?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsSpeechNuanceNuanceIntegrationIdBot(client, nuanceIntegrationId, botId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, targetChannel, signal } = options || {};
  let _path = '/api/v2/integrations/speech/nuance/{nuanceIntegrationId}/bots/{botId}';
  _path = _path.replace('{' + 'nuanceIntegrationId' + '}', encodeURIComponent(String(nuanceIntegrationId)));
  _path = _path.replace('{' + 'botId' + '}', encodeURIComponent(String(botId)));

  const _query = new URLSearchParams();
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }
  if (targetChannel !== undefined && targetChannel !== null) {
    _query.set('targetChannel', String(targetChannel));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the status of an asynchronous Nuance bot GET job
 * @param {GenesysPKCEClient} client
 * @param {*} nuanceIntegrationId
 * @param {*} botId
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getIntegrationsSpeechNuanceNuanceIntegrationIdBotJob(client, nuanceIntegrationId, botId, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/integrations/speech/nuance/{nuanceIntegrationId}/bots/{botId}/jobs/{jobId}';
  _path = _path.replace('{' + 'nuanceIntegrationId' + '}', encodeURIComponent(String(nuanceIntegrationId)));
  _path = _path.replace('{' + 'botId' + '}', encodeURIComponent(String(botId)));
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
 * Get the result of an asynchronous Nuance bot GET job
 * @param {GenesysPKCEClient} client
 * @param {*} nuanceIntegrationId
 * @param {*} botId
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getIntegrationsSpeechNuanceNuanceIntegrationIdBotJobResults(client, nuanceIntegrationId, botId, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/integrations/speech/nuance/{nuanceIntegrationId}/bots/{botId}/jobs/{jobId}/results';
  _path = _path.replace('{' + 'nuanceIntegrationId' + '}', encodeURIComponent(String(nuanceIntegrationId)));
  _path = _path.replace('{' + 'botId' + '}', encodeURIComponent(String(botId)));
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
 * Get a list of Nuance bots available in the specified Integration
 * 
 * If the 'onlyRegisteredBots' param is set, the returned data will only include the Nuance bots which have configured client secrets within the Integration,  otherwise all of the Nuance bots available to the Integration's configured discovery credentials are returned.
 * @param {GenesysPKCEClient} client
 * @param {*} nuanceIntegrationId
 * @param { pageNumber?: *, pageSize?: *, onlyRegisteredBots?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsSpeechNuanceNuanceIntegrationIdBots(client, nuanceIntegrationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, onlyRegisteredBots, signal } = options || {};
  let _path = '/api/v2/integrations/speech/nuance/{nuanceIntegrationId}/bots';
  _path = _path.replace('{' + 'nuanceIntegrationId' + '}', encodeURIComponent(String(nuanceIntegrationId)));

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (onlyRegisteredBots !== undefined && onlyRegisteredBots !== null) {
    _query.set('onlyRegisteredBots', String(onlyRegisteredBots));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getIntegrationsSpeechNuanceNuanceIntegrationIdBots and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} nuanceIntegrationId
 * @param { pageNumber?: *, pageSize?: *, onlyRegisteredBots?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsSpeechNuanceNuanceIntegrationIdBotsAllPages(client, nuanceIntegrationId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getIntegrationsSpeechNuanceNuanceIntegrationIdBots(client, nuanceIntegrationId, nextOpts);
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
 * Get the status of an asynchronous Nuance bots GET job
 * @param {GenesysPKCEClient} client
 * @param {*} nuanceIntegrationId
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getIntegrationsSpeechNuanceNuanceIntegrationIdBotsJob(client, nuanceIntegrationId, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/integrations/speech/nuance/{nuanceIntegrationId}/bots/jobs/{jobId}';
  _path = _path.replace('{' + 'nuanceIntegrationId' + '}', encodeURIComponent(String(nuanceIntegrationId)));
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
 * Get the result of an asynchronous Nuance bots GET job
 * @param {GenesysPKCEClient} client
 * @param {*} nuanceIntegrationId
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getIntegrationsSpeechNuanceNuanceIntegrationIdBotsJobResults(client, nuanceIntegrationId, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/integrations/speech/nuance/{nuanceIntegrationId}/bots/jobs/{jobId}/results';
  _path = _path.replace('{' + 'nuanceIntegrationId' + '}', encodeURIComponent(String(nuanceIntegrationId)));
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
 * Get details about a STT engine
 * @param {GenesysPKCEClient} client
 * @param {*} engineId
 * @param { signal?: AbortSignal } [options]
 */
export async function getIntegrationsSpeechSttEngine(client, engineId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/integrations/speech/stt/engines/{engineId}';
  _path = _path.replace('{' + 'engineId' + '}', encodeURIComponent(String(engineId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of STT engines enabled for org
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, name?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsSpeechSttEngines(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, name, signal } = options || {};
  const _path = '/api/v2/integrations/speech/stt/engines';

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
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
 * Fetches all pages for getIntegrationsSpeechSttEngines and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, name?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsSpeechSttEnginesAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getIntegrationsSpeechSttEngines(client, nextOpts);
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
 * Get details about a TTS engine
 * @param {GenesysPKCEClient} client
 * @param {*} engineId
 * @param { includeVoices?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsSpeechTtsEngine(client, engineId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { includeVoices, signal } = options || {};
  let _path = '/api/v2/integrations/speech/tts/engines/{engineId}';
  _path = _path.replace('{' + 'engineId' + '}', encodeURIComponent(String(engineId)));

  const _query = new URLSearchParams();
  if (includeVoices !== undefined && includeVoices !== null) {
    _query.set('includeVoices', String(includeVoices));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get details about a specific voice for a TTS engine
 * @param {GenesysPKCEClient} client
 * @param {*} engineId
 * @param {*} voiceId
 * @param { signal?: AbortSignal } [options]
 */
export async function getIntegrationsSpeechTtsEngineVoice(client, engineId, voiceId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/integrations/speech/tts/engines/{engineId}/voices/{voiceId}';
  _path = _path.replace('{' + 'engineId' + '}', encodeURIComponent(String(engineId)));
  _path = _path.replace('{' + 'voiceId' + '}', encodeURIComponent(String(voiceId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of voices for a TTS engine
 * @param {GenesysPKCEClient} client
 * @param {*} engineId
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsSpeechTtsEngineVoices(client, engineId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, signal } = options || {};
  let _path = '/api/v2/integrations/speech/tts/engines/{engineId}/voices';
  _path = _path.replace('{' + 'engineId' + '}', encodeURIComponent(String(engineId)));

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
 * Fetches all pages for getIntegrationsSpeechTtsEngineVoices and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} engineId
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsSpeechTtsEngineVoicesAllPages(client, engineId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getIntegrationsSpeechTtsEngineVoices(client, engineId, nextOpts);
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
 * Get a list of TTS engines enabled for org
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, includeVoices?: *, name?: *, language?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsSpeechTtsEngines(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, includeVoices, name, language, signal } = options || {};
  const _path = '/api/v2/integrations/speech/tts/engines';

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (includeVoices !== undefined && includeVoices !== null) {
    _query.set('includeVoices', String(includeVoices));
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (language !== undefined && language !== null) {
    _query.set('language', String(language));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getIntegrationsSpeechTtsEngines and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, includeVoices?: *, name?: *, language?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsSpeechTtsEnginesAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getIntegrationsSpeechTtsEngines(client, nextOpts);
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
 * Get TTS settings for an org
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getIntegrationsSpeechTtsSettings(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/integrations/speech/tts/settings';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get integration type.
 * @param {GenesysPKCEClient} client
 * @param {*} typeId
 * @param { signal?: AbortSignal } [options]
 */
export async function getIntegrationsType(client, typeId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/integrations/types/{typeId}';
  _path = _path.replace('{' + 'typeId' + '}', encodeURIComponent(String(typeId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get properties config schema for an integration type.
 * @param {GenesysPKCEClient} client
 * @param {*} typeId
 * @param {*} configType
 * @param { signal?: AbortSignal } [options]
 */
export async function getIntegrationsTypeConfigschema(client, typeId, configType, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/integrations/types/{typeId}/configschemas/{configType}';
  _path = _path.replace('{' + 'typeId' + '}', encodeURIComponent(String(typeId)));
  _path = _path.replace('{' + 'configType' + '}', encodeURIComponent(String(configType)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * List integration types
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, expand?: *, nextPage?: *, previousPage?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsTypes(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortBy, expand, nextPage, previousPage, signal } = options || {};
  const _path = '/api/v2/integrations/types';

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
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }
  if (nextPage !== undefined && nextPage !== null) {
    _query.set('nextPage', String(nextPage));
  }
  if (previousPage !== undefined && previousPage !== null) {
    _query.set('previousPage', String(previousPage));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getIntegrationsTypes and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, expand?: *, nextPage?: *, previousPage?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsTypesAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getIntegrationsTypes(client, nextOpts);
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
 * UC integration client application configuration.
 * 
 * This endpoint returns basic UI configuration data for the specified Unified Communications integration client application.
 * @param {GenesysPKCEClient} client
 * @param {*} ucIntegrationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getIntegrationsUnifiedcommunicationsClientapp(client, ucIntegrationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/integrations/unifiedcommunications/clientapps/{ucIntegrationId}';
  _path = _path.replace('{' + 'ucIntegrationId' + '}', encodeURIComponent(String(ucIntegrationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * List UC integration client application configurations.
 * 
 * This endpoint returns basic UI configuration data for all Unified Communications integrations client applications enabled.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, expand?: *, nextPage?: *, previousPage?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsUnifiedcommunicationsClientapps(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortBy, expand, nextPage, previousPage, signal } = options || {};
  const _path = '/api/v2/integrations/unifiedcommunications/clientapps';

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
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }
  if (nextPage !== undefined && nextPage !== null) {
    _query.set('nextPage', String(nextPage));
  }
  if (previousPage !== undefined && previousPage !== null) {
    _query.set('previousPage', String(previousPage));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getIntegrationsUnifiedcommunicationsClientapps and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, expand?: *, nextPage?: *, previousPage?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsUnifiedcommunicationsClientappsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getIntegrationsUnifiedcommunicationsClientapps(client, nextOpts);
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
 * List permitted user app integrations for the logged in user
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, expand?: *, nextPage?: *, previousPage?: *, appHost?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsUserapps(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortBy, expand, nextPage, previousPage, appHost, signal } = options || {};
  const _path = '/api/v2/integrations/userapps';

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
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }
  if (nextPage !== undefined && nextPage !== null) {
    _query.set('nextPage', String(nextPage));
  }
  if (previousPage !== undefined && previousPage !== null) {
    _query.set('previousPage', String(previousPage));
  }
  if (appHost !== undefined && appHost !== null) {
    _query.set('appHost', String(appHost));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getIntegrationsUserapps and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, expand?: *, nextPage?: *, previousPage?: *, appHost?: *, signal?: AbortSignal } [options]
 */
export async function getIntegrationsUserappsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getIntegrationsUserapps(client, nextOpts);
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
 * Update an integration.
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param {*} body
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, expand?: *, nextPage?: *, previousPage?: *, signal?: AbortSignal } [options]
 */
export async function patchIntegration(client, integrationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortBy, expand, nextPage, previousPage, signal } = options || {};
  let _path = '/api/v2/integrations/{integrationId}';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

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
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }
  if (nextPage !== undefined && nextPage !== null) {
    _query.set('nextPage', String(nextPage));
  }
  if (previousPage !== undefined && previousPage !== null) {
    _query.set('previousPage', String(previousPage));
  }

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Patch an Action
 * @param {GenesysPKCEClient} client
 * @param {*} actionId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchIntegrationsAction(client, actionId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/integrations/actions/{actionId}';
  _path = _path.replace('{' + 'actionId' + '}', encodeURIComponent(String(actionId)));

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
 * Update an existing Draft
 * @param {GenesysPKCEClient} client
 * @param {*} actionId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchIntegrationsActionDraft(client, actionId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/integrations/actions/{actionId}/draft';
  _path = _path.replace('{' + 'actionId' + '}', encodeURIComponent(String(actionId)));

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
 * Create an integration.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postIntegrations(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/integrations';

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
 * Create a new Draft from existing Action
 * @param {GenesysPKCEClient} client
 * @param {*} actionId
 * @param { signal?: AbortSignal } [options]
 */
export async function postIntegrationsActionDraft(client, actionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/integrations/actions/{actionId}/draft';
  _path = _path.replace('{' + 'actionId' + '}', encodeURIComponent(String(actionId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Publish a Draft and make it the active Action configuration
 * @param {GenesysPKCEClient} client
 * @param {*} actionId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postIntegrationsActionDraftPublish(client, actionId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/integrations/actions/{actionId}/draft/publish';
  _path = _path.replace('{' + 'actionId' + '}', encodeURIComponent(String(actionId)));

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
 * Test the execution of a draft. Responses will show execution steps broken out with intermediate results to help in debugging.
 * @param {GenesysPKCEClient} client
 * @param {*} actionId
 * @param {*} body
 * @param { flatten?: *, signal?: AbortSignal } [options]
 */
export async function postIntegrationsActionDraftTest(client, actionId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { flatten, signal } = options || {};
  let _path = '/api/v2/integrations/actions/{actionId}/draft/test';
  _path = _path.replace('{' + 'actionId' + '}', encodeURIComponent(String(actionId)));

  const _query = new URLSearchParams();
  if (flatten !== undefined && flatten !== null) {
    _query.set('flatten', String(flatten));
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
 * Execute Action and return response from 3rd party.  Responses will follow the schemas defined on the Action for success and error.
 * @param {GenesysPKCEClient} client
 * @param {*} actionId
 * @param {*} body
 * @param { flatten?: *, signal?: AbortSignal } [options]
 */
export async function postIntegrationsActionExecute(client, actionId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { flatten, signal } = options || {};
  let _path = '/api/v2/integrations/actions/{actionId}/execute';
  _path = _path.replace('{' + 'actionId' + '}', encodeURIComponent(String(actionId)));

  const _query = new URLSearchParams();
  if (flatten !== undefined && flatten !== null) {
    _query.set('flatten', String(flatten));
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
 * Test the execution of an action. Responses will show execution steps broken out with intermediate results to help in debugging.
 * @param {GenesysPKCEClient} client
 * @param {*} actionId
 * @param {*} body
 * @param { flatten?: *, signal?: AbortSignal } [options]
 */
export async function postIntegrationsActionTest(client, actionId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { flatten, signal } = options || {};
  let _path = '/api/v2/integrations/actions/{actionId}/test';
  _path = _path.replace('{' + 'actionId' + '}', encodeURIComponent(String(actionId)));

  const _query = new URLSearchParams();
  if (flatten !== undefined && flatten !== null) {
    _query.set('flatten', String(flatten));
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
 * Create a new Action. Not supported for 'Function Integration' actions. Function integrations must be created as drafts to allow managing of uploading required ZIP function package before they may be used as a published action.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postIntegrationsActions(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/integrations/actions';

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
 * Create a new Draft
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postIntegrationsActionsDrafts(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/integrations/actions/drafts';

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
 * Create a set of credentials
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postIntegrationsCredentials(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/integrations/credentials';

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
 * Get a Nuance bot in the specified Integration asynchronously
 * @param {GenesysPKCEClient} client
 * @param {*} nuanceIntegrationId
 * @param {*} botId
 * @param {*} body
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function postIntegrationsSpeechNuanceNuanceIntegrationIdBotJobs(client, nuanceIntegrationId, botId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/integrations/speech/nuance/{nuanceIntegrationId}/bots/{botId}/jobs';
  _path = _path.replace('{' + 'nuanceIntegrationId' + '}', encodeURIComponent(String(nuanceIntegrationId)));
  _path = _path.replace('{' + 'botId' + '}', encodeURIComponent(String(botId)));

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
 * Get a list of Nuance bots in the specified Integration asynchronously
 * @param {GenesysPKCEClient} client
 * @param {*} nuanceIntegrationId
 * @param { pageNumber?: *, pageSize?: *, onlyRegisteredBots?: *, signal?: AbortSignal } [options]
 */
export async function postIntegrationsSpeechNuanceNuanceIntegrationIdBotsJobs(client, nuanceIntegrationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, onlyRegisteredBots, signal } = options || {};
  let _path = '/api/v2/integrations/speech/nuance/{nuanceIntegrationId}/bots/jobs';
  _path = _path.replace('{' + 'nuanceIntegrationId' + '}', encodeURIComponent(String(nuanceIntegrationId)));

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (onlyRegisteredBots !== undefined && onlyRegisteredBots !== null) {
    _query.set('onlyRegisteredBots', String(onlyRegisteredBots));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Try out a single credential for a Nuance bot to know if the secret is correct
 * @param {GenesysPKCEClient} client
 * @param {*} nuanceIntegrationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postIntegrationsSpeechNuanceNuanceIntegrationIdBotsLaunchValidate(client, nuanceIntegrationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/integrations/speech/nuance/{nuanceIntegrationId}/bots/launch/validate';
  _path = _path.replace('{' + 'nuanceIntegrationId' + '}', encodeURIComponent(String(nuanceIntegrationId)));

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
 * Invoke Webhook
 * @param {GenesysPKCEClient} client
 * @param {*} tokenId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postIntegrationsWebhookEvents(client, tokenId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/integrations/webhooks/{tokenId}/events';
  _path = _path.replace('{' + 'tokenId' + '}', encodeURIComponent(String(tokenId)));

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
 * Update integration configuration.
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putIntegrationConfigCurrent(client, integrationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/integrations/{integrationId}/config/current';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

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
 * Update draft function settings.
 * @param {GenesysPKCEClient} client
 * @param {*} actionId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putIntegrationsActionDraftFunction(client, actionId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/integrations/actions/{actionId}/draft/function';
  _path = _path.replace('{' + 'actionId' + '}', encodeURIComponent(String(actionId)));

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
 * Set a list of botConnector bots plus versions for this integration
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putIntegrationsBotconnectorIntegrationIdBots(client, integrationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/integrations/botconnector/{integrationId}/bots';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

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
 * Update a set of credentials
 * @param {GenesysPKCEClient} client
 * @param {*} credentialId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putIntegrationsCredential(client, credentialId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/integrations/credentials/{credentialId}';
  _path = _path.replace('{' + 'credentialId' + '}', encodeURIComponent(String(credentialId)));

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
 * Update the Nuance bot list for the specific bots made available to Genesys Cloud in the specified Integration
 * @param {GenesysPKCEClient} client
 * @param {*} nuanceIntegrationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putIntegrationsSpeechNuanceNuanceIntegrationIdBotsLaunchSettings(client, nuanceIntegrationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/integrations/speech/nuance/{nuanceIntegrationId}/bots/launch/settings';
  _path = _path.replace('{' + 'nuanceIntegrationId' + '}', encodeURIComponent(String(nuanceIntegrationId)));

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
 * Update TTS settings for an org
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putIntegrationsSpeechTtsSettings(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/integrations/speech/tts/settings';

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
 * Bulk integration presence ingestion
 * 
 * This endpoint accepts bulk presence updates from a 3rd-party presence integration and maps the 3rd-party user to a Genesys Cloud user via the matching email address. The 3rd-party presence value will be mapped to a Genesys Cloud organization presence definition value.
 * @param {GenesysPKCEClient} client
 * @param {*} ucIntegrationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putIntegrationsUnifiedcommunicationThirdpartypresences(client, ucIntegrationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/integrations/unifiedcommunications/{ucIntegrationId}/thirdpartypresences';
  _path = _path.replace('{' + 'ucIntegrationId' + '}', encodeURIComponent(String(ucIntegrationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

