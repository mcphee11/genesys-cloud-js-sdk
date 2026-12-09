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
  let _path = '/api/v2/dependencies/type/{entityType}/id/{entityId}/connections/requiredby';
  _path = _path.replace('{' + 'entityType' + '}', encodeURIComponent(String(entityType)));
  _path = _path.replace('{' + 'entityId' + '}', encodeURIComponent(String(entityId)));

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (beforeSourceType !== undefined && beforeSourceType !== null) {
    _query.set('beforeSourceType', String(beforeSourceType));
  }
  if (beforeSourceId !== undefined && beforeSourceId !== null) {
    _query.set('beforeSourceId', String(beforeSourceId));
  }
  if (afterSourceType !== undefined && afterSourceType !== null) {
    _query.set('afterSourceType', String(afterSourceType));
  }
  if (afterSourceId !== undefined && afterSourceId !== null) {
    _query.set('afterSourceId', String(afterSourceId));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/dependencies/type/{entityType}/id/{entityId}/connections/requiredbycounts';
  _path = _path.replace('{' + 'entityType' + '}', encodeURIComponent(String(entityType)));
  _path = _path.replace('{' + 'entityId' + '}', encodeURIComponent(String(entityId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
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
  let _path = '/api/v2/dependencies/type/{entityType}/id/{entityId}/connections/requires';
  _path = _path.replace('{' + 'entityType' + '}', encodeURIComponent(String(entityType)));
  _path = _path.replace('{' + 'entityId' + '}', encodeURIComponent(String(entityId)));

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (beforeSourceType !== undefined && beforeSourceType !== null) {
    _query.set('beforeSourceType', String(beforeSourceType));
  }
  if (beforeSourceId !== undefined && beforeSourceId !== null) {
    _query.set('beforeSourceId', String(beforeSourceId));
  }
  if (afterSourceType !== undefined && afterSourceType !== null) {
    _query.set('afterSourceType', String(afterSourceType));
  }
  if (afterSourceId !== undefined && afterSourceId !== null) {
    _query.set('afterSourceId', String(afterSourceId));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

