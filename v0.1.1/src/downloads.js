import { GenesysPKCEClient } from './client.js';

/**
 * Issues a redirect to a signed secure download URL for specified download
 * 
 * this method will issue a redirect to the url to the content
 * @param {GenesysPKCEClient} client
 * @param {*} downloadId
 * @param { contentDisposition?: *, issueRedirect?: *, redirectToAuth?: *, signal?: AbortSignal } [options]
 */
export async function getDownload(client, downloadId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { contentDisposition, issueRedirect, redirectToAuth, signal } = options || {};
  let _path = '/api/v2/downloads/{downloadId}';
  _path = _path.replace('{' + 'downloadId' + '}', encodeURIComponent(String(downloadId)));

  const _query = new URLSearchParams();
  if (contentDisposition !== undefined && contentDisposition !== null) {
    _query.set('contentDisposition', String(contentDisposition));
  }
  if (issueRedirect !== undefined && issueRedirect !== null) {
    _query.set('issueRedirect', String(issueRedirect));
  }
  if (redirectToAuth !== undefined && redirectToAuth !== null) {
    _query.set('redirectToAuth', String(redirectToAuth));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

