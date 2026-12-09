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
  let path = '/api/v2/scim/users/{userId}';
  path = path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const query = new URLSearchParams();

  const headers = {};
  if (ifMatch !== undefined && ifMatch !== null) {
    headers['If-Match'] = String(ifMatch);
  }

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/scim/v2/users/{userId}';
  path = path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const query = new URLSearchParams();

  const headers = {};
  if (ifMatch !== undefined && ifMatch !== null) {
    headers['If-Match'] = String(ifMatch);
  }

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/scim/groups/{groupId}';
  path = path.replace('{' + 'groupId' + '}', encodeURIComponent(String(groupId)));

  const query = new URLSearchParams();
  if (Array.isArray(attributes)) {
    for (const item of attributes) {
      if (item !== undefined && item !== null) query.append('attributes', String(item));
    }
  }
  if (Array.isArray(excludedAttributes)) {
    for (const item of excludedAttributes) {
      if (item !== undefined && item !== null) query.append('excludedAttributes', String(item));
    }
  }

  const headers = {};
  if (ifNoneMatch !== undefined && ifNoneMatch !== null) {
    headers['If-None-Match'] = String(ifNoneMatch);
  }

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/scim/groups';

  const query = new URLSearchParams();
  if (startIndex !== undefined && startIndex !== null) {
    query.set('startIndex', String(startIndex));
  }
  if (count !== undefined && count !== null) {
    query.set('count', String(count));
  }
  if (Array.isArray(attributes)) {
    for (const item of attributes) {
      if (item !== undefined && item !== null) query.append('attributes', String(item));
    }
  }
  if (Array.isArray(excludedAttributes)) {
    for (const item of excludedAttributes) {
      if (item !== undefined && item !== null) query.append('excludedAttributes', String(item));
    }
  }
  if (filter !== undefined && filter !== null) {
    query.set('filter', String(filter));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/scim/resourcetypes/{resourceType}';
  path = path.replace('{' + 'resourceType' + '}', encodeURIComponent(String(resourceType)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/scim/resourcetypes';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/scim/schemas/{schemaId}';
  path = path.replace('{' + 'schemaId' + '}', encodeURIComponent(String(schemaId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/scim/schemas';

  const query = new URLSearchParams();
  if (filter !== undefined && filter !== null) {
    query.set('filter', String(filter));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/scim/serviceproviderconfig';

  const query = new URLSearchParams();

  const headers = {};
  if (ifNoneMatch !== undefined && ifNoneMatch !== null) {
    headers['If-None-Match'] = String(ifNoneMatch);
  }

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/scim/users/{userId}';
  path = path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const query = new URLSearchParams();
  if (Array.isArray(attributes)) {
    for (const item of attributes) {
      if (item !== undefined && item !== null) query.append('attributes', String(item));
    }
  }
  if (Array.isArray(excludedAttributes)) {
    for (const item of excludedAttributes) {
      if (item !== undefined && item !== null) query.append('excludedAttributes', String(item));
    }
  }

  const headers = {};
  if (ifNoneMatch !== undefined && ifNoneMatch !== null) {
    headers['If-None-Match'] = String(ifNoneMatch);
  }

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/scim/users';

  const query = new URLSearchParams();
  if (startIndex !== undefined && startIndex !== null) {
    query.set('startIndex', String(startIndex));
  }
  if (count !== undefined && count !== null) {
    query.set('count', String(count));
  }
  if (Array.isArray(attributes)) {
    for (const item of attributes) {
      if (item !== undefined && item !== null) query.append('attributes', String(item));
    }
  }
  if (Array.isArray(excludedAttributes)) {
    for (const item of excludedAttributes) {
      if (item !== undefined && item !== null) query.append('excludedAttributes', String(item));
    }
  }
  if (filter !== undefined && filter !== null) {
    query.set('filter', String(filter));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/scim/v2/groups/{groupId}';
  path = path.replace('{' + 'groupId' + '}', encodeURIComponent(String(groupId)));

  const query = new URLSearchParams();
  if (Array.isArray(attributes)) {
    for (const item of attributes) {
      if (item !== undefined && item !== null) query.append('attributes', String(item));
    }
  }
  if (Array.isArray(excludedAttributes)) {
    for (const item of excludedAttributes) {
      if (item !== undefined && item !== null) query.append('excludedAttributes', String(item));
    }
  }

  const headers = {};
  if (ifNoneMatch !== undefined && ifNoneMatch !== null) {
    headers['If-None-Match'] = String(ifNoneMatch);
  }

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/scim/v2/groups';

  const query = new URLSearchParams();
  if (filter !== undefined && filter !== null) {
    query.set('filter', String(filter));
  }
  if (startIndex !== undefined && startIndex !== null) {
    query.set('startIndex', String(startIndex));
  }
  if (count !== undefined && count !== null) {
    query.set('count', String(count));
  }
  if (Array.isArray(attributes)) {
    for (const item of attributes) {
      if (item !== undefined && item !== null) query.append('attributes', String(item));
    }
  }
  if (Array.isArray(excludedAttributes)) {
    for (const item of excludedAttributes) {
      if (item !== undefined && item !== null) query.append('excludedAttributes', String(item));
    }
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/scim/v2/resourcetypes/{resourceType}';
  path = path.replace('{' + 'resourceType' + '}', encodeURIComponent(String(resourceType)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/scim/v2/resourcetypes';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/scim/v2/schemas/{schemaId}';
  path = path.replace('{' + 'schemaId' + '}', encodeURIComponent(String(schemaId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/scim/v2/schemas';

  const query = new URLSearchParams();
  if (filter !== undefined && filter !== null) {
    query.set('filter', String(filter));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/scim/v2/serviceproviderconfig';

  const query = new URLSearchParams();

  const headers = {};
  if (ifNoneMatch !== undefined && ifNoneMatch !== null) {
    headers['If-None-Match'] = String(ifNoneMatch);
  }

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/scim/v2/users/{userId}';
  path = path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const query = new URLSearchParams();
  if (Array.isArray(attributes)) {
    for (const item of attributes) {
      if (item !== undefined && item !== null) query.append('attributes', String(item));
    }
  }
  if (Array.isArray(excludedAttributes)) {
    for (const item of excludedAttributes) {
      if (item !== undefined && item !== null) query.append('excludedAttributes', String(item));
    }
  }

  const headers = {};
  if (ifNoneMatch !== undefined && ifNoneMatch !== null) {
    headers['If-None-Match'] = String(ifNoneMatch);
  }

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/scim/v2/users';

  const query = new URLSearchParams();
  if (startIndex !== undefined && startIndex !== null) {
    query.set('startIndex', String(startIndex));
  }
  if (count !== undefined && count !== null) {
    query.set('count', String(count));
  }
  if (Array.isArray(attributes)) {
    for (const item of attributes) {
      if (item !== undefined && item !== null) query.append('attributes', String(item));
    }
  }
  if (Array.isArray(excludedAttributes)) {
    for (const item of excludedAttributes) {
      if (item !== undefined && item !== null) query.append('excludedAttributes', String(item));
    }
  }
  if (filter !== undefined && filter !== null) {
    query.set('filter', String(filter));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/scim/groups/{groupId}';
  path = path.replace('{' + 'groupId' + '}', encodeURIComponent(String(groupId)));

  const query = new URLSearchParams();
  if (Array.isArray(attributes)) {
    for (const item of attributes) {
      if (item !== undefined && item !== null) query.append('attributes', String(item));
    }
  }
  if (Array.isArray(excludedAttributes)) {
    for (const item of excludedAttributes) {
      if (item !== undefined && item !== null) query.append('excludedAttributes', String(item));
    }
  }

  const headers = {};
  if (ifMatch !== undefined && ifMatch !== null) {
    headers['If-Match'] = String(ifMatch);
  }

  return client.request('PATCH', path, {
    query,
    headers,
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
  let path = '/api/v2/scim/users/{userId}';
  path = path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const query = new URLSearchParams();

  const headers = {};
  if (ifMatch !== undefined && ifMatch !== null) {
    headers['If-Match'] = String(ifMatch);
  }

  return client.request('PATCH', path, {
    query,
    headers,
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
  let path = '/api/v2/scim/v2/groups/{groupId}';
  path = path.replace('{' + 'groupId' + '}', encodeURIComponent(String(groupId)));

  const query = new URLSearchParams();
  if (Array.isArray(attributes)) {
    for (const item of attributes) {
      if (item !== undefined && item !== null) query.append('attributes', String(item));
    }
  }
  if (Array.isArray(excludedAttributes)) {
    for (const item of excludedAttributes) {
      if (item !== undefined && item !== null) query.append('excludedAttributes', String(item));
    }
  }

  const headers = {};
  if (ifMatch !== undefined && ifMatch !== null) {
    headers['If-Match'] = String(ifMatch);
  }

  return client.request('PATCH', path, {
    query,
    headers,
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
  let path = '/api/v2/scim/v2/users/{userId}';
  path = path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const query = new URLSearchParams();

  const headers = {};
  if (ifMatch !== undefined && ifMatch !== null) {
    headers['If-Match'] = String(ifMatch);
  }

  return client.request('PATCH', path, {
    query,
    headers,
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
  const path = '/api/v2/scim/users';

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
  const path = '/api/v2/scim/v2/users';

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
  let path = '/api/v2/scim/groups/{groupId}';
  path = path.replace('{' + 'groupId' + '}', encodeURIComponent(String(groupId)));

  const query = new URLSearchParams();

  const headers = {};
  if (ifMatch !== undefined && ifMatch !== null) {
    headers['If-Match'] = String(ifMatch);
  }

  return client.request('PUT', path, {
    query,
    headers,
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
  let path = '/api/v2/scim/users/{userId}';
  path = path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const query = new URLSearchParams();

  const headers = {};
  if (ifMatch !== undefined && ifMatch !== null) {
    headers['If-Match'] = String(ifMatch);
  }

  return client.request('PUT', path, {
    query,
    headers,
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
  let path = '/api/v2/scim/v2/groups/{groupId}';
  path = path.replace('{' + 'groupId' + '}', encodeURIComponent(String(groupId)));

  const query = new URLSearchParams();

  const headers = {};
  if (ifMatch !== undefined && ifMatch !== null) {
    headers['If-Match'] = String(ifMatch);
  }

  return client.request('PUT', path, {
    query,
    headers,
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
  let path = '/api/v2/scim/v2/users/{userId}';
  path = path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const query = new URLSearchParams();

  const headers = {};
  if (ifMatch !== undefined && ifMatch !== null) {
    headers['If-Match'] = String(ifMatch);
  }

  return client.request('PUT', path, {
    query,
    headers,
    body,
    signal,
  });
}

