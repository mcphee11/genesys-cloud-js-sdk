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
  let path = '/api/v2/oauth/clients/{clientId}';
  path = path.replace('{' + 'clientId' + '}', encodeURIComponent(String(clientId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/oauth/authorizations/{clientId}';
  path = path.replace('{' + 'clientId' + '}', encodeURIComponent(String(clientId)));

  const query = new URLSearchParams();

  const headers = {};
  if (acceptLanguage !== undefined && acceptLanguage !== null) {
    headers['Accept-Language'] = String(acceptLanguage);
  }

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/oauth/authorizations';

  const query = new URLSearchParams();

  const headers = {};
  if (acceptLanguage !== undefined && acceptLanguage !== null) {
    headers['Accept-Language'] = String(acceptLanguage);
  }

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/oauth/clients/{clientId}';
  path = path.replace('{' + 'clientId' + '}', encodeURIComponent(String(clientId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/oauth/clients/{clientId}/usage/query/results/{executionId}';
  path = path.replace('{' + 'executionId' + '}', encodeURIComponent(String(executionId)));
  path = path.replace('{' + 'clientId' + '}', encodeURIComponent(String(clientId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/oauth/clients/{clientId}/usage/summary';
  path = path.replace('{' + 'clientId' + '}', encodeURIComponent(String(clientId)));

  const query = new URLSearchParams();
  if (days !== undefined && days !== null) {
    query.set('days', String(days));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/oauth/clients';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/oauth/scopes/{scopeId}';
  path = path.replace('{' + 'scopeId' + '}', encodeURIComponent(String(scopeId)));

  const query = new URLSearchParams();

  const headers = {};
  if (acceptLanguage !== undefined && acceptLanguage !== null) {
    headers['Accept-Language'] = String(acceptLanguage);
  }

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/oauth/scopes';

  const query = new URLSearchParams();

  const headers = {};
  if (acceptLanguage !== undefined && acceptLanguage !== null) {
    headers['Accept-Language'] = String(acceptLanguage);
  }

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/oauth/clients/{clientId}/secret';
  path = path.replace('{' + 'clientId' + '}', encodeURIComponent(String(clientId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('POST', path, {
    query,
    headers,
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
  let path = '/api/v2/oauth/clients/{clientId}/usage/query';
  path = path.replace('{' + 'clientId' + '}', encodeURIComponent(String(clientId)));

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
  const path = '/api/v2/oauth/clients';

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
  let path = '/api/v2/oauth/clients/{clientId}';
  path = path.replace('{' + 'clientId' + '}', encodeURIComponent(String(clientId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('PUT', path, {
    query,
    headers,
    body,
    signal,
  });
}

