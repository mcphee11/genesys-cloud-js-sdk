import { GenesysPKCEClient } from './client.js';

/**
 * Remove all subscriptions
 * @param {GenesysPKCEClient} client
 * @param {*} channelId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteNotificationsChannelSubscriptions(client, channelId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/notifications/channels/{channelId}/subscriptions';
  _path = _path.replace('{' + 'channelId' + '}', encodeURIComponent(String(channelId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get available notification topics.
 * @param {GenesysPKCEClient} client
 * @param { expand?: *, includePreview?: *, signal?: AbortSignal } [options]
 */
export async function getNotificationsAvailabletopics(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, includePreview, signal } = options || {};
  const _path = '/api/v2/notifications/availabletopics';

  const _query = new URLSearchParams();
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }
  if (includePreview !== undefined && includePreview !== null) {
    _query.set('includePreview', String(includePreview));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * The list of all subscriptions for this channel
 * @param {GenesysPKCEClient} client
 * @param {*} channelId
 * @param { signal?: AbortSignal } [options]
 */
export async function getNotificationsChannelSubscriptions(client, channelId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/notifications/channels/{channelId}/subscriptions';
  _path = _path.replace('{' + 'channelId' + '}', encodeURIComponent(String(channelId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * The list of existing channels
 * @param {GenesysPKCEClient} client
 * @param { includechannels?: *, signal?: AbortSignal } [options]
 */
export async function getNotificationsChannels(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { includechannels, signal } = options || {};
  const _path = '/api/v2/notifications/channels';

  const _query = new URLSearchParams();
  if (includechannels !== undefined && includechannels !== null) {
    _query.set('includechannels', String(includechannels));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Add a list of subscriptions to the existing list of subscriptions
 * @param {GenesysPKCEClient} client
 * @param {*} channelId
 * @param {*} body
 * @param { ignoreErrors?: *, signal?: AbortSignal } [options]
 */
export async function postNotificationsChannelSubscriptions(client, channelId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { ignoreErrors, signal } = options || {};
  let _path = '/api/v2/notifications/channels/{channelId}/subscriptions';
  _path = _path.replace('{' + 'channelId' + '}', encodeURIComponent(String(channelId)));

  const _query = new URLSearchParams();
  if (ignoreErrors !== undefined && ignoreErrors !== null) {
    _query.set('ignoreErrors', String(ignoreErrors));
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
 * Create a new channel
 * 
 * There is a limit of 20 channels per user/app combination. Creating a 21st channel will remove the channel with oldest last used date. Channels without an active connection will be removed first.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function postNotificationsChannels(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/notifications/channels';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Replace the current list of subscriptions with a new list.
 * @param {GenesysPKCEClient} client
 * @param {*} channelId
 * @param {*} body
 * @param { ignoreErrors?: *, signal?: AbortSignal } [options]
 */
export async function putNotificationsChannelSubscriptions(client, channelId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { ignoreErrors, signal } = options || {};
  let _path = '/api/v2/notifications/channels/{channelId}/subscriptions';
  _path = _path.replace('{' + 'channelId' + '}', encodeURIComponent(String(channelId)));

  const _query = new URLSearchParams();
  if (ignoreErrors !== undefined && ignoreErrors !== null) {
    _query.set('ignoreErrors', String(ignoreErrors));
  }

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

