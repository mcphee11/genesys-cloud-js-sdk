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
  let path = '/api/v2/notifications/channels/{channelId}/subscriptions';
  path = path.replace('{' + 'channelId' + '}', encodeURIComponent(String(channelId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  const path = '/api/v2/notifications/availabletopics';

  const query = new URLSearchParams();
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) query.append('expand', String(item));
    }
  }
  if (includePreview !== undefined && includePreview !== null) {
    query.set('includePreview', String(includePreview));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/notifications/channels/{channelId}/subscriptions';
  path = path.replace('{' + 'channelId' + '}', encodeURIComponent(String(channelId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/notifications/channels';

  const query = new URLSearchParams();
  if (includechannels !== undefined && includechannels !== null) {
    query.set('includechannels', String(includechannels));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/notifications/channels/{channelId}/subscriptions';
  path = path.replace('{' + 'channelId' + '}', encodeURIComponent(String(channelId)));

  const query = new URLSearchParams();
  if (ignoreErrors !== undefined && ignoreErrors !== null) {
    query.set('ignoreErrors', String(ignoreErrors));
  }

  const headers = {};

  return client.request('POST', path, {
    query,
    headers,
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
  const path = '/api/v2/notifications/channels';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('POST', path, {
    query,
    headers,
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
  let path = '/api/v2/notifications/channels/{channelId}/subscriptions';
  path = path.replace('{' + 'channelId' + '}', encodeURIComponent(String(channelId)));

  const query = new URLSearchParams();
  if (ignoreErrors !== undefined && ignoreErrors !== null) {
    query.set('ignoreErrors', String(ignoreErrors));
  }

  const headers = {};

  return client.request('PUT', path, {
    query,
    headers,
    body,
    signal,
  });
}

