import { GenesysPKCEClient } from './client.js';

/**
 * Get entities that require the given entity
 * @param {GenesysPKCEClient} client
 * @param {*} entityType
 * @param {*} entityId
 * @param { pageSize?: *, beforeSourceType?: *, beforeSourceId?: *, afterSourceType?: *, afterSourceId?: *, signal?: AbortSignal } [options]
 */
export async function getDependenciesTypeEntityTypeIdEntityIdConnectionsRequiredby(client, entityType, entityId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, beforeSourceType, beforeSourceId, afterSourceType, afterSourceId, signal } = options || {};
  let path = '/api/v2/dependencies/type/{entityType}/id/{entityId}/connections/requiredby';
  path = path.replace('{' + 'entityType' + '}', encodeURIComponent(String(entityType)));
  path = path.replace('{' + 'entityId' + '}', encodeURIComponent(String(entityId)));

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (beforeSourceType !== undefined && beforeSourceType !== null) {
    query.set('beforeSourceType', String(beforeSourceType));
  }
  if (beforeSourceId !== undefined && beforeSourceId !== null) {
    query.set('beforeSourceId', String(beforeSourceId));
  }
  if (afterSourceType !== undefined && afterSourceType !== null) {
    query.set('afterSourceType', String(afterSourceType));
  }
  if (afterSourceId !== undefined && afterSourceId !== null) {
    query.set('afterSourceId', String(afterSourceId));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * An estimated count of entities that depend on this entity, including indirect dependencies.
 * @param {GenesysPKCEClient} client
 * @param {*} entityType
 * @param {*} entityId
 * @param { signal?: AbortSignal } [options]
 */
export async function getDependenciesTypeEntityTypeIdEntityIdConnectionsRequiredbycounts(client, entityType, entityId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/dependencies/type/{entityType}/id/{entityId}/connections/requiredbycounts';
  path = path.replace('{' + 'entityType' + '}', encodeURIComponent(String(entityType)));
  path = path.replace('{' + 'entityId' + '}', encodeURIComponent(String(entityId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get entities that the given entity requires
 * @param {GenesysPKCEClient} client
 * @param {*} entityType
 * @param {*} entityId
 * @param { pageSize?: *, beforeSourceType?: *, beforeSourceId?: *, afterSourceType?: *, afterSourceId?: *, signal?: AbortSignal } [options]
 */
export async function getDependenciesTypeEntityTypeIdEntityIdConnectionsRequires(client, entityType, entityId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, beforeSourceType, beforeSourceId, afterSourceType, afterSourceId, signal } = options || {};
  let path = '/api/v2/dependencies/type/{entityType}/id/{entityId}/connections/requires';
  path = path.replace('{' + 'entityType' + '}', encodeURIComponent(String(entityType)));
  path = path.replace('{' + 'entityId' + '}', encodeURIComponent(String(entityId)));

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (beforeSourceType !== undefined && beforeSourceType !== null) {
    query.set('beforeSourceType', String(beforeSourceType));
  }
  if (beforeSourceId !== undefined && beforeSourceId !== null) {
    query.set('beforeSourceId', String(beforeSourceId));
  }
  if (afterSourceType !== undefined && afterSourceType !== null) {
    query.set('afterSourceType', String(afterSourceType));
  }
  if (afterSourceId !== undefined && afterSourceId !== null) {
    query.set('afterSourceId', String(afterSourceId));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

