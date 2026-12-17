import { GenesysPKCEClient } from './client.js';

/**
 * Delete a user
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param { ifMatch?: *, signal?: AbortSignal } [options]
 */
export async function deleteScimUser(client, userId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { ifMatch, signal } = options || {};
  let _path = '/api/v2/scim/users/{userId}';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const _query = new URLSearchParams();

  const _headers = {};
  if (ifMatch !== undefined && ifMatch !== null) {
    _headers['If-Match'] = String(ifMatch);
  }

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a user
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param { ifMatch?: *, signal?: AbortSignal } [options]
 */
export async function deleteScimV2User(client, userId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { ifMatch, signal } = options || {};
  let _path = '/api/v2/scim/v2/users/{userId}';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const _query = new URLSearchParams();

  const _headers = {};
  if (ifMatch !== undefined && ifMatch !== null) {
    _headers['If-Match'] = String(ifMatch);
  }

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a group
 * @param {GenesysPKCEClient} client
 * @param {*} groupId
 * @param { attributes?: *, excludedAttributes?: *, ifNoneMatch?: *, signal?: AbortSignal } [options]
 */
export async function getScimGroup(client, groupId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { attributes, excludedAttributes, ifNoneMatch, signal } = options || {};
  let _path = '/api/v2/scim/groups/{groupId}';
  _path = _path.replace('{' + 'groupId' + '}', encodeURIComponent(String(groupId)));

  const _query = new URLSearchParams();
  if (Array.isArray(attributes)) {
    for (const item of attributes) {
      if (item !== undefined && item !== null) _query.append('attributes', String(item));
    }
  }
  if (Array.isArray(excludedAttributes)) {
    for (const item of excludedAttributes) {
      if (item !== undefined && item !== null) _query.append('excludedAttributes', String(item));
    }
  }

  const _headers = {};
  if (ifNoneMatch !== undefined && ifNoneMatch !== null) {
    _headers['If-None-Match'] = String(ifNoneMatch);
  }

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of groups
 * @param {GenesysPKCEClient} client
 * @param { startIndex?: *, count?: *, attributes?: *, excludedAttributes?: *, filter?: *, signal?: AbortSignal } [options]
 */
export async function getScimGroups(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { startIndex, count, attributes, excludedAttributes, filter, signal } = options || {};
  const _path = '/api/v2/scim/groups';

  const _query = new URLSearchParams();
  if (startIndex !== undefined && startIndex !== null) {
    _query.set('startIndex', String(startIndex));
  }
  if (count !== undefined && count !== null) {
    _query.set('count', String(count));
  }
  if (Array.isArray(attributes)) {
    for (const item of attributes) {
      if (item !== undefined && item !== null) _query.append('attributes', String(item));
    }
  }
  if (Array.isArray(excludedAttributes)) {
    for (const item of excludedAttributes) {
      if (item !== undefined && item !== null) _query.append('excludedAttributes', String(item));
    }
  }
  if (filter !== undefined && filter !== null) {
    _query.set('filter', String(filter));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a resource type
 * @param {GenesysPKCEClient} client
 * @param {*} resourceType
 * @param { signal?: AbortSignal } [options]
 */
export async function getScimResourcetype(client, resourceType, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/scim/resourcetypes/{resourceType}';
  _path = _path.replace('{' + 'resourceType' + '}', encodeURIComponent(String(resourceType)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of resource types
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getScimResourcetypes(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/scim/resourcetypes';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a SCIM schema
 * @param {GenesysPKCEClient} client
 * @param {*} schemaId
 * @param { signal?: AbortSignal } [options]
 */
export async function getScimSchema(client, schemaId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/scim/schemas/{schemaId}';
  _path = _path.replace('{' + 'schemaId' + '}', encodeURIComponent(String(schemaId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of SCIM schemas
 * @param {GenesysPKCEClient} client
 * @param { filter?: *, signal?: AbortSignal } [options]
 */
export async function getScimSchemas(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { filter, signal } = options || {};
  const _path = '/api/v2/scim/schemas';

  const _query = new URLSearchParams();
  if (filter !== undefined && filter !== null) {
    _query.set('filter', String(filter));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a service provider's configuration
 * @param {GenesysPKCEClient} client
 * @param { ifNoneMatch?: *, signal?: AbortSignal } [options]
 */
export async function getScimServiceproviderconfig(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { ifNoneMatch, signal } = options || {};
  const _path = '/api/v2/scim/serviceproviderconfig';

  const _query = new URLSearchParams();

  const _headers = {};
  if (ifNoneMatch !== undefined && ifNoneMatch !== null) {
    _headers['If-None-Match'] = String(ifNoneMatch);
  }

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a user
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param { attributes?: *, excludedAttributes?: *, ifNoneMatch?: *, signal?: AbortSignal } [options]
 */
export async function getScimUser(client, userId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { attributes, excludedAttributes, ifNoneMatch, signal } = options || {};
  let _path = '/api/v2/scim/users/{userId}';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const _query = new URLSearchParams();
  if (Array.isArray(attributes)) {
    for (const item of attributes) {
      if (item !== undefined && item !== null) _query.append('attributes', String(item));
    }
  }
  if (Array.isArray(excludedAttributes)) {
    for (const item of excludedAttributes) {
      if (item !== undefined && item !== null) _query.append('excludedAttributes', String(item));
    }
  }

  const _headers = {};
  if (ifNoneMatch !== undefined && ifNoneMatch !== null) {
    _headers['If-None-Match'] = String(ifNoneMatch);
  }

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of users
 * 
 * To return all active users, do not use the filter parameter. To return inactive users, set the filter parameter to "active eq false". By default, returns SCIM attributes "externalId", "enterprise-user:manager", and "roles". To exclude these attributes, set the attributes parameter to "id,active" or the excludeAttributes parameter to "externalId,roles,urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:division".
 * @param {GenesysPKCEClient} client
 * @param { startIndex?: *, count?: *, attributes?: *, excludedAttributes?: *, filter?: *, signal?: AbortSignal } [options]
 */
export async function getScimUsers(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { startIndex, count, attributes, excludedAttributes, filter, signal } = options || {};
  const _path = '/api/v2/scim/users';

  const _query = new URLSearchParams();
  if (startIndex !== undefined && startIndex !== null) {
    _query.set('startIndex', String(startIndex));
  }
  if (count !== undefined && count !== null) {
    _query.set('count', String(count));
  }
  if (Array.isArray(attributes)) {
    for (const item of attributes) {
      if (item !== undefined && item !== null) _query.append('attributes', String(item));
    }
  }
  if (Array.isArray(excludedAttributes)) {
    for (const item of excludedAttributes) {
      if (item !== undefined && item !== null) _query.append('excludedAttributes', String(item));
    }
  }
  if (filter !== undefined && filter !== null) {
    _query.set('filter', String(filter));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a group
 * @param {GenesysPKCEClient} client
 * @param {*} groupId
 * @param { attributes?: *, excludedAttributes?: *, ifNoneMatch?: *, signal?: AbortSignal } [options]
 */
export async function getScimV2Group(client, groupId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { attributes, excludedAttributes, ifNoneMatch, signal } = options || {};
  let _path = '/api/v2/scim/v2/groups/{groupId}';
  _path = _path.replace('{' + 'groupId' + '}', encodeURIComponent(String(groupId)));

  const _query = new URLSearchParams();
  if (Array.isArray(attributes)) {
    for (const item of attributes) {
      if (item !== undefined && item !== null) _query.append('attributes', String(item));
    }
  }
  if (Array.isArray(excludedAttributes)) {
    for (const item of excludedAttributes) {
      if (item !== undefined && item !== null) _query.append('excludedAttributes', String(item));
    }
  }

  const _headers = {};
  if (ifNoneMatch !== undefined && ifNoneMatch !== null) {
    _headers['If-None-Match'] = String(ifNoneMatch);
  }

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of groups
 * @param {GenesysPKCEClient} client
 * @param {*} filter
 * @param { startIndex?: *, count?: *, attributes?: *, excludedAttributes?: *, signal?: AbortSignal } [options]
 */
export async function getScimV2Groups(client, filter, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { startIndex, count, attributes, excludedAttributes, signal } = options || {};
  const _path = '/api/v2/scim/v2/groups';

  const _query = new URLSearchParams();
  if (filter !== undefined && filter !== null) {
    _query.set('filter', String(filter));
  }
  if (startIndex !== undefined && startIndex !== null) {
    _query.set('startIndex', String(startIndex));
  }
  if (count !== undefined && count !== null) {
    _query.set('count', String(count));
  }
  if (Array.isArray(attributes)) {
    for (const item of attributes) {
      if (item !== undefined && item !== null) _query.append('attributes', String(item));
    }
  }
  if (Array.isArray(excludedAttributes)) {
    for (const item of excludedAttributes) {
      if (item !== undefined && item !== null) _query.append('excludedAttributes', String(item));
    }
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a resource type
 * @param {GenesysPKCEClient} client
 * @param {*} resourceType
 * @param { signal?: AbortSignal } [options]
 */
export async function getScimV2Resourcetype(client, resourceType, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/scim/v2/resourcetypes/{resourceType}';
  _path = _path.replace('{' + 'resourceType' + '}', encodeURIComponent(String(resourceType)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of resource types
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getScimV2Resourcetypes(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/scim/v2/resourcetypes';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a SCIM schema
 * @param {GenesysPKCEClient} client
 * @param {*} schemaId
 * @param { signal?: AbortSignal } [options]
 */
export async function getScimV2Schema(client, schemaId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/scim/v2/schemas/{schemaId}';
  _path = _path.replace('{' + 'schemaId' + '}', encodeURIComponent(String(schemaId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of SCIM schemas
 * @param {GenesysPKCEClient} client
 * @param { filter?: *, signal?: AbortSignal } [options]
 */
export async function getScimV2Schemas(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { filter, signal } = options || {};
  const _path = '/api/v2/scim/v2/schemas';

  const _query = new URLSearchParams();
  if (filter !== undefined && filter !== null) {
    _query.set('filter', String(filter));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a service provider's configuration
 * @param {GenesysPKCEClient} client
 * @param { ifNoneMatch?: *, signal?: AbortSignal } [options]
 */
export async function getScimV2Serviceproviderconfig(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { ifNoneMatch, signal } = options || {};
  const _path = '/api/v2/scim/v2/serviceproviderconfig';

  const _query = new URLSearchParams();

  const _headers = {};
  if (ifNoneMatch !== undefined && ifNoneMatch !== null) {
    _headers['If-None-Match'] = String(ifNoneMatch);
  }

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a user
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param { attributes?: *, excludedAttributes?: *, ifNoneMatch?: *, signal?: AbortSignal } [options]
 */
export async function getScimV2User(client, userId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { attributes, excludedAttributes, ifNoneMatch, signal } = options || {};
  let _path = '/api/v2/scim/v2/users/{userId}';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const _query = new URLSearchParams();
  if (Array.isArray(attributes)) {
    for (const item of attributes) {
      if (item !== undefined && item !== null) _query.append('attributes', String(item));
    }
  }
  if (Array.isArray(excludedAttributes)) {
    for (const item of excludedAttributes) {
      if (item !== undefined && item !== null) _query.append('excludedAttributes', String(item));
    }
  }

  const _headers = {};
  if (ifNoneMatch !== undefined && ifNoneMatch !== null) {
    _headers['If-None-Match'] = String(ifNoneMatch);
  }

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of users
 * 
 * To return all active users, do not use the filter parameter. To return inactive users, set the filter parameter to "active eq false". By default, returns SCIM attributes "externalId", "enterprise-user:manager", and "roles". To exclude these attributes, set the attributes parameter to "id,active" or the excludeAttributes parameter to "externalId,roles,urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:division".
 * @param {GenesysPKCEClient} client
 * @param { startIndex?: *, count?: *, attributes?: *, excludedAttributes?: *, filter?: *, signal?: AbortSignal } [options]
 */
export async function getScimV2Users(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { startIndex, count, attributes, excludedAttributes, filter, signal } = options || {};
  const _path = '/api/v2/scim/v2/users';

  const _query = new URLSearchParams();
  if (startIndex !== undefined && startIndex !== null) {
    _query.set('startIndex', String(startIndex));
  }
  if (count !== undefined && count !== null) {
    _query.set('count', String(count));
  }
  if (Array.isArray(attributes)) {
    for (const item of attributes) {
      if (item !== undefined && item !== null) _query.append('attributes', String(item));
    }
  }
  if (Array.isArray(excludedAttributes)) {
    for (const item of excludedAttributes) {
      if (item !== undefined && item !== null) _query.append('excludedAttributes', String(item));
    }
  }
  if (filter !== undefined && filter !== null) {
    _query.set('filter', String(filter));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Modify a group
 * @param {GenesysPKCEClient} client
 * @param {*} groupId
 * @param {*} body
 * @param { ifMatch?: *, attributes?: *, excludedAttributes?: *, signal?: AbortSignal } [options]
 */
export async function patchScimGroup(client, groupId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { ifMatch, attributes, excludedAttributes, signal } = options || {};
  let _path = '/api/v2/scim/groups/{groupId}';
  _path = _path.replace('{' + 'groupId' + '}', encodeURIComponent(String(groupId)));

  const _query = new URLSearchParams();
  if (Array.isArray(attributes)) {
    for (const item of attributes) {
      if (item !== undefined && item !== null) _query.append('attributes', String(item));
    }
  }
  if (Array.isArray(excludedAttributes)) {
    for (const item of excludedAttributes) {
      if (item !== undefined && item !== null) _query.append('excludedAttributes', String(item));
    }
  }

  const _headers = {};
  if (ifMatch !== undefined && ifMatch !== null) {
    _headers['If-Match'] = String(ifMatch);
  }

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Modify a user
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param {*} body
 * @param { ifMatch?: *, signal?: AbortSignal } [options]
 */
export async function patchScimUser(client, userId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { ifMatch, signal } = options || {};
  let _path = '/api/v2/scim/users/{userId}';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const _query = new URLSearchParams();

  const _headers = {};
  if (ifMatch !== undefined && ifMatch !== null) {
    _headers['If-Match'] = String(ifMatch);
  }

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Modify a group
 * @param {GenesysPKCEClient} client
 * @param {*} groupId
 * @param {*} body
 * @param { ifMatch?: *, attributes?: *, excludedAttributes?: *, signal?: AbortSignal } [options]
 */
export async function patchScimV2Group(client, groupId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { ifMatch, attributes, excludedAttributes, signal } = options || {};
  let _path = '/api/v2/scim/v2/groups/{groupId}';
  _path = _path.replace('{' + 'groupId' + '}', encodeURIComponent(String(groupId)));

  const _query = new URLSearchParams();
  if (Array.isArray(attributes)) {
    for (const item of attributes) {
      if (item !== undefined && item !== null) _query.append('attributes', String(item));
    }
  }
  if (Array.isArray(excludedAttributes)) {
    for (const item of excludedAttributes) {
      if (item !== undefined && item !== null) _query.append('excludedAttributes', String(item));
    }
  }

  const _headers = {};
  if (ifMatch !== undefined && ifMatch !== null) {
    _headers['If-Match'] = String(ifMatch);
  }

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Modify a user
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param {*} body
 * @param { ifMatch?: *, signal?: AbortSignal } [options]
 */
export async function patchScimV2User(client, userId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { ifMatch, signal } = options || {};
  let _path = '/api/v2/scim/v2/users/{userId}';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const _query = new URLSearchParams();

  const _headers = {};
  if (ifMatch !== undefined && ifMatch !== null) {
    _headers['If-Match'] = String(ifMatch);
  }

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Create a user
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postScimUsers(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/scim/users';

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
 * Create a user
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postScimV2Users(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/scim/v2/users';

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
 * Replace a group
 * @param {GenesysPKCEClient} client
 * @param {*} groupId
 * @param {*} body
 * @param { ifMatch?: *, signal?: AbortSignal } [options]
 */
export async function putScimGroup(client, groupId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { ifMatch, signal } = options || {};
  let _path = '/api/v2/scim/groups/{groupId}';
  _path = _path.replace('{' + 'groupId' + '}', encodeURIComponent(String(groupId)));

  const _query = new URLSearchParams();

  const _headers = {};
  if (ifMatch !== undefined && ifMatch !== null) {
    _headers['If-Match'] = String(ifMatch);
  }

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Replace a user
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param {*} body
 * @param { ifMatch?: *, signal?: AbortSignal } [options]
 */
export async function putScimUser(client, userId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { ifMatch, signal } = options || {};
  let _path = '/api/v2/scim/users/{userId}';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const _query = new URLSearchParams();

  const _headers = {};
  if (ifMatch !== undefined && ifMatch !== null) {
    _headers['If-Match'] = String(ifMatch);
  }

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Replace a group
 * @param {GenesysPKCEClient} client
 * @param {*} groupId
 * @param {*} body
 * @param { ifMatch?: *, signal?: AbortSignal } [options]
 */
export async function putScimV2Group(client, groupId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { ifMatch, signal } = options || {};
  let _path = '/api/v2/scim/v2/groups/{groupId}';
  _path = _path.replace('{' + 'groupId' + '}', encodeURIComponent(String(groupId)));

  const _query = new URLSearchParams();

  const _headers = {};
  if (ifMatch !== undefined && ifMatch !== null) {
    _headers['If-Match'] = String(ifMatch);
  }

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Replace a user
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param {*} body
 * @param { ifMatch?: *, signal?: AbortSignal } [options]
 */
export async function putScimV2User(client, userId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { ifMatch, signal } = options || {};
  let _path = '/api/v2/scim/v2/users/{userId}';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const _query = new URLSearchParams();

  const _headers = {};
  if (ifMatch !== undefined && ifMatch !== null) {
    _headers['If-Match'] = String(ifMatch);
  }

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

