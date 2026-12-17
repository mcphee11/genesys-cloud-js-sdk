import { GenesysPKCEClient } from './client.js';

/**
 * Delete device information
 * @param {GenesysPKCEClient} client
 * @param {*} deploymentId
 * @param {*} tokenId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteWebmessagingDeploymentPushdevice(client, deploymentId, tokenId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/webmessaging/deployments/{deploymentId}/pushdevices/{tokenId}';
  _path = _path.replace('{' + 'deploymentId' + '}', encodeURIComponent(String(deploymentId)));
  _path = _path.replace('{' + 'tokenId' + '}', encodeURIComponent(String(tokenId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the messages for a web messaging session.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getWebmessagingMessages(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, signal } = options || {};
  const _path = '/api/v2/webmessaging/messages';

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
 * Fetches all pages for getWebmessagingMessages and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getWebmessagingMessagesAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getWebmessagingMessages(client, nextOpts);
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
 * Edit device information
 * @param {GenesysPKCEClient} client
 * @param {*} deploymentId
 * @param {*} tokenId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWebmessagingDeploymentPushdevice(client, deploymentId, tokenId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/webmessaging/deployments/{deploymentId}/pushdevices/{tokenId}';
  _path = _path.replace('{' + 'deploymentId' + '}', encodeURIComponent(String(deploymentId)));
  _path = _path.replace('{' + 'tokenId' + '}', encodeURIComponent(String(tokenId)));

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
 * Add a new device information
 * @param {GenesysPKCEClient} client
 * @param {*} deploymentId
 * @param {*} tokenId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWebmessagingDeploymentPushdevice(client, deploymentId, tokenId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/webmessaging/deployments/{deploymentId}/pushdevices/{tokenId}';
  _path = _path.replace('{' + 'deploymentId' + '}', encodeURIComponent(String(deploymentId)));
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

