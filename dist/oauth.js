import { GenesysPKCEClient } from './client.js';

/**
 * Delete OAuth Client
 * @param {GenesysPKCEClient} client
 * @param {*} clientId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteOauthClient(client, clientId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/oauth/clients/{clientId}';
  _path = _path.replace('{' + 'clientId' + '}', encodeURIComponent(String(clientId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a client that is authorized by the resource owner
 * @param {GenesysPKCEClient} client
 * @param {*} clientId
 * @param { acceptLanguage?: *, signal?: AbortSignal } [options]
 */
export async function getOauthAuthorization(client, clientId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { acceptLanguage, signal } = options || {};
  let _path = '/api/v2/oauth/authorizations/{clientId}';
  _path = _path.replace('{' + 'clientId' + '}', encodeURIComponent(String(clientId)));

  const _query = new URLSearchParams();

  const _headers = {};
  if (acceptLanguage !== undefined && acceptLanguage !== null) {
    _headers['Accept-Language'] = String(acceptLanguage);
  }

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * List clients that have been authorized, requested, or revoked by the resource owner
 * @param {GenesysPKCEClient} client
 * @param { acceptLanguage?: *, signal?: AbortSignal } [options]
 */
export async function getOauthAuthorizations(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { acceptLanguage, signal } = options || {};
  const _path = '/api/v2/oauth/authorizations';

  const _query = new URLSearchParams();

  const _headers = {};
  if (acceptLanguage !== undefined && acceptLanguage !== null) {
    _headers['Accept-Language'] = String(acceptLanguage);
  }

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get OAuth Client
 * @param {GenesysPKCEClient} client
 * @param {*} clientId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOauthClient(client, clientId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/oauth/clients/{clientId}';
  _path = _path.replace('{' + 'clientId' + '}', encodeURIComponent(String(clientId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the results of a usage query
 * 
 * Deprecated - use GET /api/v2/usage/client/{clientId}/aggregates/query/jobs/{jobId} instead.
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} executionId
 * @param {*} clientId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOauthClientUsageQueryResult(client, executionId, clientId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/oauth/clients/{clientId}/usage/query/results/{executionId}';
  _path = _path.replace('{' + 'executionId' + '}', encodeURIComponent(String(executionId)));
  _path = _path.replace('{' + 'clientId' + '}', encodeURIComponent(String(clientId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a summary of OAuth client API usage
 * 
 * Deprecated - use POST /api/v2/usage/client/{clientId}/aggregates/query/jobs instead. After calling this method, you will then need to poll for the query results based on the returned execution Id
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} clientId
 * @param { days?: *, signal?: AbortSignal } [options]
 */
export async function getOauthClientUsageSummary(client, clientId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { days, signal } = options || {};
  let _path = '/api/v2/oauth/clients/{clientId}/usage/summary';
  _path = _path.replace('{' + 'clientId' + '}', encodeURIComponent(String(clientId)));

  const _query = new URLSearchParams();
  if (days !== undefined && days !== null) {
    _query.set('days', String(days));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * The list of OAuth clients
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getOauthClients(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/oauth/clients';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * An OAuth scope
 * @param {GenesysPKCEClient} client
 * @param {*} scopeId
 * @param { acceptLanguage?: *, signal?: AbortSignal } [options]
 */
export async function getOauthScope(client, scopeId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { acceptLanguage, signal } = options || {};
  let _path = '/api/v2/oauth/scopes/{scopeId}';
  _path = _path.replace('{' + 'scopeId' + '}', encodeURIComponent(String(scopeId)));

  const _query = new URLSearchParams();

  const _headers = {};
  if (acceptLanguage !== undefined && acceptLanguage !== null) {
    _headers['Accept-Language'] = String(acceptLanguage);
  }

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * The list of OAuth scopes
 * @param {GenesysPKCEClient} client
 * @param { acceptLanguage?: *, signal?: AbortSignal } [options]
 */
export async function getOauthScopes(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { acceptLanguage, signal } = options || {};
  const _path = '/api/v2/oauth/scopes';

  const _query = new URLSearchParams();

  const _headers = {};
  if (acceptLanguage !== undefined && acceptLanguage !== null) {
    _headers['Accept-Language'] = String(acceptLanguage);
  }

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Regenerate Client Secret
 * 
 * This operation will set the client secret to a randomly generated cryptographically random value. All clients must be updated with the new secret. This operation should be used with caution.
 * @param {GenesysPKCEClient} client
 * @param {*} clientId
 * @param { signal?: AbortSignal } [options]
 */
export async function postOauthClientSecret(client, clientId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/oauth/clients/{clientId}/secret';
  _path = _path.replace('{' + 'clientId' + '}', encodeURIComponent(String(clientId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Query for OAuth client API usage
 * 
 * Deprecated - use POST /api/v2/usage/client/{clientId}/aggregates/query/jobs instead. After calling this method, you will then need to poll for the query results based on the returned execution Id
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} clientId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postOauthClientUsageQuery(client, clientId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/oauth/clients/{clientId}/usage/query';
  _path = _path.replace('{' + 'clientId' + '}', encodeURIComponent(String(clientId)));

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
 * Create OAuth client
 * 
 * The OAuth Grant/Client is required in order to create an authentication token and gain access to PureCloud.
 * The preferred authorizedGrantTypes is 'CODE' which requires applications to send a client ID and client secret. This is typically a web server.
 * If the client is unable to secure the client secret then the 'TOKEN' grant type aka IMPLICIT should be used. This is would be for browser or mobile apps.
 * If a client is to be used outside of the context of a user then the 'CLIENT-CREDENTIALS' grant may be used. In this case the client must be granted roles
 * via the 'roleIds' field.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postOauthClients(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/oauth/clients';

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
 * Update OAuth Client
 * @param {GenesysPKCEClient} client
 * @param {*} clientId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putOauthClient(client, clientId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/oauth/clients/{clientId}';
  _path = _path.replace('{' + 'clientId' + '}', encodeURIComponent(String(clientId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

