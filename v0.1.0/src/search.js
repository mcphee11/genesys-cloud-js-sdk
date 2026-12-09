import { GenesysPKCEClient } from './client.js';

/**
 * Search gkn documentation using the q64 value returned from a previous search
 * @param {GenesysPKCEClient} client
 * @param {*} q64
 * @param { signal?: AbortSignal } [options]
 */
export async function getDocumentationGknSearch(client, q64, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/documentation/gkn/search';

  const _query = new URLSearchParams();
  if (q64 !== undefined && q64 !== null) {
    _query.set('q64', String(q64));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Search documentation using the q64 value returned from a previous search
 * @param {GenesysPKCEClient} client
 * @param {*} q64
 * @param { signal?: AbortSignal } [options]
 */
export async function getDocumentationSearch(client, q64, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/documentation/search';

  const _query = new URLSearchParams();
  if (q64 !== undefined && q64 !== null) {
    _query.set('q64', String(q64));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Search using the q64 value returned from a previous search.
 * @param {GenesysPKCEClient} client
 * @param {*} q64
 * @param { expand?: *, profile?: *, signal?: AbortSignal } [options]
 */
export async function getSearch(client, q64, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, profile, signal } = options || {};
  const _path = '/api/v2/search';

  const _query = new URLSearchParams();
  if (q64 !== undefined && q64 !== null) {
    _query.set('q64', String(q64));
  }
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }
  if (profile !== undefined && profile !== null) {
    _query.set('profile', String(profile));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Suggest resources using the q64 value returned from a previous suggest query.
 * @param {GenesysPKCEClient} client
 * @param {*} q64
 * @param { expand?: *, profile?: *, signal?: AbortSignal } [options]
 */
export async function getSearchSuggest(client, q64, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, profile, signal } = options || {};
  const _path = '/api/v2/search/suggest';

  const _query = new URLSearchParams();
  if (q64 !== undefined && q64 !== null) {
    _query.set('q64', String(q64));
  }
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }
  if (profile !== undefined && profile !== null) {
    _query.set('profile', String(profile));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Search gkn documentation
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postDocumentationGknSearch(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/documentation/gkn/search';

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
 * Search documentation
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postDocumentationSearch(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/documentation/search';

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
 * Search resources.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { profile?: *, signal?: AbortSignal } [options]
 */
export async function postSearch(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { profile, signal } = options || {};
  const _path = '/api/v2/search';

  const _query = new URLSearchParams();
  if (profile !== undefined && profile !== null) {
    _query.set('profile', String(profile));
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
 * Suggest resources.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { profile?: *, signal?: AbortSignal } [options]
 */
export async function postSearchSuggest(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { profile, signal } = options || {};
  const _path = '/api/v2/search/suggest';

  const _query = new URLSearchParams();
  if (profile !== undefined && profile !== null) {
    _query.set('profile', String(profile));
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
 * Search resources.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postSpeechandtextanalyticsTranscriptsSearch(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/speechandtextanalytics/transcripts/search';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

