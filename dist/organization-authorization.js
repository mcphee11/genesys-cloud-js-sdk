import { GenesysPKCEClient } from './client.js';

/**
 * Delete Org Trust
 * @param {GenesysPKCEClient} client
 * @param {*} trusteeOrgId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteOrgauthorizationTrustee(client, trusteeOrgId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/orgauthorization/trustees/{trusteeOrgId}';
  _path = _path.replace('{' + 'trusteeOrgId' + '}', encodeURIComponent(String(trusteeOrgId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Deletes cloned user
 * @param {GenesysPKCEClient} client
 * @param {*} trusteeOrgId
 * @param {*} trusteeUserId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteOrgauthorizationTrusteeCloneduser(client, trusteeOrgId, trusteeUserId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/orgauthorization/trustees/{trusteeOrgId}/clonedusers/{trusteeUserId}';
  _path = _path.replace('{' + 'trusteeOrgId' + '}', encodeURIComponent(String(trusteeOrgId)));
  _path = _path.replace('{' + 'trusteeUserId' + '}', encodeURIComponent(String(trusteeUserId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete Trustee Group
 * @param {GenesysPKCEClient} client
 * @param {*} trusteeOrgId
 * @param {*} trusteeGroupId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteOrgauthorizationTrusteeGroup(client, trusteeOrgId, trusteeGroupId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/orgauthorization/trustees/{trusteeOrgId}/groups/{trusteeGroupId}';
  _path = _path.replace('{' + 'trusteeOrgId' + '}', encodeURIComponent(String(trusteeOrgId)));
  _path = _path.replace('{' + 'trusteeGroupId' + '}', encodeURIComponent(String(trusteeGroupId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete Trustee Group Roles
 * @param {GenesysPKCEClient} client
 * @param {*} trusteeOrgId
 * @param {*} trusteeGroupId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteOrgauthorizationTrusteeGroupRoles(client, trusteeOrgId, trusteeGroupId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/orgauthorization/trustees/{trusteeOrgId}/groups/{trusteeGroupId}/roles';
  _path = _path.replace('{' + 'trusteeOrgId' + '}', encodeURIComponent(String(trusteeOrgId)));
  _path = _path.replace('{' + 'trusteeGroupId' + '}', encodeURIComponent(String(trusteeGroupId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete Trustee User
 * @param {GenesysPKCEClient} client
 * @param {*} trusteeOrgId
 * @param {*} trusteeUserId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteOrgauthorizationTrusteeUser(client, trusteeOrgId, trusteeUserId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/orgauthorization/trustees/{trusteeOrgId}/users/{trusteeUserId}';
  _path = _path.replace('{' + 'trusteeOrgId' + '}', encodeURIComponent(String(trusteeOrgId)));
  _path = _path.replace('{' + 'trusteeUserId' + '}', encodeURIComponent(String(trusteeUserId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete Trustee User Roles
 * @param {GenesysPKCEClient} client
 * @param {*} trusteeOrgId
 * @param {*} trusteeUserId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteOrgauthorizationTrusteeUserRoles(client, trusteeOrgId, trusteeUserId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/orgauthorization/trustees/{trusteeOrgId}/users/{trusteeUserId}/roles';
  _path = _path.replace('{' + 'trusteeOrgId' + '}', encodeURIComponent(String(trusteeOrgId)));
  _path = _path.replace('{' + 'trusteeUserId' + '}', encodeURIComponent(String(trusteeUserId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete Org Trust
 * @param {GenesysPKCEClient} client
 * @param {*} trustorOrgId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteOrgauthorizationTrustor(client, trustorOrgId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/orgauthorization/trustors/{trustorOrgId}';
  _path = _path.replace('{' + 'trustorOrgId' + '}', encodeURIComponent(String(trustorOrgId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete Cloned User
 * @param {GenesysPKCEClient} client
 * @param {*} trustorOrgId
 * @param {*} trusteeUserId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteOrgauthorizationTrustorCloneduser(client, trustorOrgId, trusteeUserId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/orgauthorization/trustors/{trustorOrgId}/clonedusers/{trusteeUserId}';
  _path = _path.replace('{' + 'trustorOrgId' + '}', encodeURIComponent(String(trustorOrgId)));
  _path = _path.replace('{' + 'trusteeUserId' + '}', encodeURIComponent(String(trusteeUserId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete Trustee Group
 * @param {GenesysPKCEClient} client
 * @param {*} trustorOrgId
 * @param {*} trustorGroupId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteOrgauthorizationTrustorGroup(client, trustorOrgId, trustorGroupId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/orgauthorization/trustors/{trustorOrgId}/groups/{trustorGroupId}';
  _path = _path.replace('{' + 'trustorOrgId' + '}', encodeURIComponent(String(trustorOrgId)));
  _path = _path.replace('{' + 'trustorGroupId' + '}', encodeURIComponent(String(trustorGroupId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete Trustee User
 * @param {GenesysPKCEClient} client
 * @param {*} trustorOrgId
 * @param {*} trusteeUserId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteOrgauthorizationTrustorUser(client, trustorOrgId, trusteeUserId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/orgauthorization/trustors/{trustorOrgId}/users/{trusteeUserId}';
  _path = _path.replace('{' + 'trustorOrgId' + '}', encodeURIComponent(String(trustorOrgId)));
  _path = _path.replace('{' + 'trusteeUserId' + '}', encodeURIComponent(String(trusteeUserId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get Pairing Info
 * @param {GenesysPKCEClient} client
 * @param {*} pairingId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOrgauthorizationPairing(client, pairingId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/orgauthorization/pairings/{pairingId}';
  _path = _path.replace('{' + 'pairingId' + '}', encodeURIComponent(String(pairingId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get Org Trust
 * @param {GenesysPKCEClient} client
 * @param {*} trusteeOrgId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOrgauthorizationTrustee(client, trusteeOrgId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/orgauthorization/trustees/{trusteeOrgId}';
  _path = _path.replace('{' + 'trusteeOrgId' + '}', encodeURIComponent(String(trusteeOrgId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * The list of cloned users from the trustee organization (i.e. users with a native user record).
 * 
 * There can be no more than 5 cloned users per organization, so results are represented as simple list and not paged
 * @param {GenesysPKCEClient} client
 * @param {*} trusteeOrgId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOrgauthorizationTrusteeClonedusers(client, trusteeOrgId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/orgauthorization/trustees/{trusteeOrgId}/clonedusers';
  _path = _path.replace('{' + 'trusteeOrgId' + '}', encodeURIComponent(String(trusteeOrgId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get Trustee Group
 * @param {GenesysPKCEClient} client
 * @param {*} trusteeOrgId
 * @param {*} trusteeGroupId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOrgauthorizationTrusteeGroup(client, trusteeOrgId, trusteeGroupId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/orgauthorization/trustees/{trusteeOrgId}/groups/{trusteeGroupId}';
  _path = _path.replace('{' + 'trusteeOrgId' + '}', encodeURIComponent(String(trusteeOrgId)));
  _path = _path.replace('{' + 'trusteeGroupId' + '}', encodeURIComponent(String(trusteeGroupId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get Trustee Group Roles
 * @param {GenesysPKCEClient} client
 * @param {*} trusteeOrgId
 * @param {*} trusteeGroupId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOrgauthorizationTrusteeGroupRoles(client, trusteeOrgId, trusteeGroupId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/orgauthorization/trustees/{trusteeOrgId}/groups/{trusteeGroupId}/roles';
  _path = _path.replace('{' + 'trusteeOrgId' + '}', encodeURIComponent(String(trusteeOrgId)));
  _path = _path.replace('{' + 'trusteeGroupId' + '}', encodeURIComponent(String(trusteeGroupId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * The list of trustee groups for this organization (i.e. groups granted access to this organization).
 * @param {GenesysPKCEClient} client
 * @param {*} trusteeOrgId
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getOrgauthorizationTrusteeGroups(client, trusteeOrgId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, signal } = options || {};
  let _path = '/api/v2/orgauthorization/trustees/{trusteeOrgId}/groups';
  _path = _path.replace('{' + 'trusteeOrgId' + '}', encodeURIComponent(String(trusteeOrgId)));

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
 * Fetches all pages for getOrgauthorizationTrusteeGroups and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} trusteeOrgId
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getOrgauthorizationTrusteeGroupsAllPages(client, trusteeOrgId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getOrgauthorizationTrusteeGroups(client, trusteeOrgId, nextOpts);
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
 * Get Trustee User
 * @param {GenesysPKCEClient} client
 * @param {*} trusteeOrgId
 * @param {*} trusteeUserId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOrgauthorizationTrusteeUser(client, trusteeOrgId, trusteeUserId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/orgauthorization/trustees/{trusteeOrgId}/users/{trusteeUserId}';
  _path = _path.replace('{' + 'trusteeOrgId' + '}', encodeURIComponent(String(trusteeOrgId)));
  _path = _path.replace('{' + 'trusteeUserId' + '}', encodeURIComponent(String(trusteeUserId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get Trustee User Roles
 * @param {GenesysPKCEClient} client
 * @param {*} trusteeOrgId
 * @param {*} trusteeUserId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOrgauthorizationTrusteeUserRoles(client, trusteeOrgId, trusteeUserId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/orgauthorization/trustees/{trusteeOrgId}/users/{trusteeUserId}/roles';
  _path = _path.replace('{' + 'trusteeOrgId' + '}', encodeURIComponent(String(trusteeOrgId)));
  _path = _path.replace('{' + 'trusteeUserId' + '}', encodeURIComponent(String(trusteeUserId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * The list of trustee users for this organization (i.e. users granted access to this organization).
 * @param {GenesysPKCEClient} client
 * @param {*} trusteeOrgId
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getOrgauthorizationTrusteeUsers(client, trusteeOrgId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, signal } = options || {};
  let _path = '/api/v2/orgauthorization/trustees/{trusteeOrgId}/users';
  _path = _path.replace('{' + 'trusteeOrgId' + '}', encodeURIComponent(String(trusteeOrgId)));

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
 * Fetches all pages for getOrgauthorizationTrusteeUsers and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} trusteeOrgId
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getOrgauthorizationTrusteeUsersAllPages(client, trusteeOrgId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getOrgauthorizationTrusteeUsers(client, trusteeOrgId, nextOpts);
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
 * The list of trustees for this organization (i.e. organizations granted access to this organization).
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getOrgauthorizationTrustees(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, signal } = options || {};
  const _path = '/api/v2/orgauthorization/trustees';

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
 * Fetches all pages for getOrgauthorizationTrustees and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getOrgauthorizationTrusteesAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getOrgauthorizationTrustees(client, nextOpts);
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
 * Get Customer Care organization ids.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getOrgauthorizationTrusteesCare(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/orgauthorization/trustees/care';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get organization authorization trust with Customer Care, if one exists.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getOrgauthorizationTrusteesDefault(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/orgauthorization/trustees/default';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get Org Trust
 * @param {GenesysPKCEClient} client
 * @param {*} trustorOrgId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOrgauthorizationTrustor(client, trustorOrgId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/orgauthorization/trustors/{trustorOrgId}';
  _path = _path.replace('{' + 'trustorOrgId' + '}', encodeURIComponent(String(trustorOrgId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get Cloned User
 * @param {GenesysPKCEClient} client
 * @param {*} trustorOrgId
 * @param {*} trusteeUserId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOrgauthorizationTrustorCloneduser(client, trustorOrgId, trusteeUserId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/orgauthorization/trustors/{trustorOrgId}/clonedusers/{trusteeUserId}';
  _path = _path.replace('{' + 'trustorOrgId' + '}', encodeURIComponent(String(trustorOrgId)));
  _path = _path.replace('{' + 'trusteeUserId' + '}', encodeURIComponent(String(trusteeUserId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * The list of cloned users in the trustor organization (i.e. users with a native user record).
 * @param {GenesysPKCEClient} client
 * @param {*} trustorOrgId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOrgauthorizationTrustorClonedusers(client, trustorOrgId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/orgauthorization/trustors/{trustorOrgId}/clonedusers';
  _path = _path.replace('{' + 'trustorOrgId' + '}', encodeURIComponent(String(trustorOrgId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get Trustee Group
 * @param {GenesysPKCEClient} client
 * @param {*} trustorOrgId
 * @param {*} trustorGroupId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOrgauthorizationTrustorGroup(client, trustorOrgId, trustorGroupId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/orgauthorization/trustors/{trustorOrgId}/groups/{trustorGroupId}';
  _path = _path.replace('{' + 'trustorOrgId' + '}', encodeURIComponent(String(trustorOrgId)));
  _path = _path.replace('{' + 'trustorGroupId' + '}', encodeURIComponent(String(trustorGroupId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * The list of groups in the trustor organization (i.e. groups granted access).
 * @param {GenesysPKCEClient} client
 * @param {*} trustorOrgId
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getOrgauthorizationTrustorGroups(client, trustorOrgId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, signal } = options || {};
  let _path = '/api/v2/orgauthorization/trustors/{trustorOrgId}/groups';
  _path = _path.replace('{' + 'trustorOrgId' + '}', encodeURIComponent(String(trustorOrgId)));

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
 * Fetches all pages for getOrgauthorizationTrustorGroups and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} trustorOrgId
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getOrgauthorizationTrustorGroupsAllPages(client, trustorOrgId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getOrgauthorizationTrustorGroups(client, trustorOrgId, nextOpts);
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
 * Get Trustee User
 * @param {GenesysPKCEClient} client
 * @param {*} trustorOrgId
 * @param {*} trusteeUserId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOrgauthorizationTrustorUser(client, trustorOrgId, trusteeUserId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/orgauthorization/trustors/{trustorOrgId}/users/{trusteeUserId}';
  _path = _path.replace('{' + 'trustorOrgId' + '}', encodeURIComponent(String(trustorOrgId)));
  _path = _path.replace('{' + 'trusteeUserId' + '}', encodeURIComponent(String(trusteeUserId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * The list of users in the trustor organization (i.e. users granted access).
 * @param {GenesysPKCEClient} client
 * @param {*} trustorOrgId
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getOrgauthorizationTrustorUsers(client, trustorOrgId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, signal } = options || {};
  let _path = '/api/v2/orgauthorization/trustors/{trustorOrgId}/users';
  _path = _path.replace('{' + 'trustorOrgId' + '}', encodeURIComponent(String(trustorOrgId)));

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
 * Fetches all pages for getOrgauthorizationTrustorUsers and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} trustorOrgId
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getOrgauthorizationTrustorUsersAllPages(client, trustorOrgId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getOrgauthorizationTrustorUsers(client, trustorOrgId, nextOpts);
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
 * The list of organizations that have authorized/trusted your organization.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getOrgauthorizationTrustors(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, signal } = options || {};
  const _path = '/api/v2/orgauthorization/trustors';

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
 * Fetches all pages for getOrgauthorizationTrustors and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getOrgauthorizationTrustorsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getOrgauthorizationTrustors(client, nextOpts);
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
 * A pairing id is created by the trustee and given to the trustor to create a trust.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postOrgauthorizationPairings(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/orgauthorization/pairings';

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
 * Add a group to the trust.
 * @param {GenesysPKCEClient} client
 * @param {*} trusteeOrgId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postOrgauthorizationTrusteeGroups(client, trusteeOrgId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/orgauthorization/trustees/{trusteeOrgId}/groups';
  _path = _path.replace('{' + 'trusteeOrgId' + '}', encodeURIComponent(String(trusteeOrgId)));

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
 * Add a user to the trust.
 * @param {GenesysPKCEClient} client
 * @param {*} trusteeOrgId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postOrgauthorizationTrusteeUsers(client, trusteeOrgId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/orgauthorization/trustees/{trusteeOrgId}/users';
  _path = _path.replace('{' + 'trusteeOrgId' + '}', encodeURIComponent(String(trusteeOrgId)));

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
 * Create a new organization authorization trust. This is required to grant other organizations access to your organization.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postOrgauthorizationTrustees(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/orgauthorization/trustees';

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
 * Get Org Trustee Audits
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function postOrgauthorizationTrusteesAudits(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortBy, sortOrder, signal } = options || {};
  const _path = '/api/v2/orgauthorization/trustees/audits';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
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
 * Create a new organization authorization trust with Customer Care. This is required to grant your regional Customer Care organization access to your organization.
 * @param {GenesysPKCEClient} client
 * @param { assignDefaultRole?: *, autoExpire?: *, assignFullAccess?: *, allowTrustedUserAccess?: *, signal?: AbortSignal } [options]
 */
export async function postOrgauthorizationTrusteesCare(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { assignDefaultRole, autoExpire, assignFullAccess, allowTrustedUserAccess, signal } = options || {};
  const _path = '/api/v2/orgauthorization/trustees/care';

  const _query = new URLSearchParams();
  if (assignDefaultRole !== undefined && assignDefaultRole !== null) {
    _query.set('assignDefaultRole', String(assignDefaultRole));
  }
  if (autoExpire !== undefined && autoExpire !== null) {
    _query.set('autoExpire', String(autoExpire));
  }
  if (assignFullAccess !== undefined && assignFullAccess !== null) {
    _query.set('assignFullAccess', String(assignFullAccess));
  }
  if (allowTrustedUserAccess !== undefined && allowTrustedUserAccess !== null) {
    _query.set('allowTrustedUserAccess', String(allowTrustedUserAccess));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Create a new organization authorization trust with Customer Care. This is required to grant your regional Customer Care organization access to your organization.
 * @param {GenesysPKCEClient} client
 * @param { assignDefaultRole?: *, autoExpire?: *, signal?: AbortSignal } [options]
 */
export async function postOrgauthorizationTrusteesDefault(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { assignDefaultRole, autoExpire, signal } = options || {};
  const _path = '/api/v2/orgauthorization/trustees/default';

  const _query = new URLSearchParams();
  if (assignDefaultRole !== undefined && assignDefaultRole !== null) {
    _query.set('assignDefaultRole', String(assignDefaultRole));
  }
  if (autoExpire !== undefined && autoExpire !== null) {
    _query.set('autoExpire', String(autoExpire));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get Org Trustor Audits
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function postOrgauthorizationTrustorAudits(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortBy, sortOrder, signal } = options || {};
  const _path = '/api/v2/orgauthorization/trustor/audits';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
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
 * Update Org Trust
 * @param {GenesysPKCEClient} client
 * @param {*} trusteeOrgId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putOrgauthorizationTrustee(client, trusteeOrgId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/orgauthorization/trustees/{trusteeOrgId}';
  _path = _path.replace('{' + 'trusteeOrgId' + '}', encodeURIComponent(String(trusteeOrgId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update Trustee Group Roles
 * @param {GenesysPKCEClient} client
 * @param {*} trusteeOrgId
 * @param {*} trusteeGroupId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putOrgauthorizationTrusteeGroupRoledivisions(client, trusteeOrgId, trusteeGroupId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/orgauthorization/trustees/{trusteeOrgId}/groups/{trusteeGroupId}/roledivisions';
  _path = _path.replace('{' + 'trusteeOrgId' + '}', encodeURIComponent(String(trusteeOrgId)));
  _path = _path.replace('{' + 'trusteeGroupId' + '}', encodeURIComponent(String(trusteeGroupId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update Trustee Group Roles
 * @param {GenesysPKCEClient} client
 * @param {*} trusteeOrgId
 * @param {*} trusteeGroupId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putOrgauthorizationTrusteeGroupRoles(client, trusteeOrgId, trusteeGroupId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/orgauthorization/trustees/{trusteeOrgId}/groups/{trusteeGroupId}/roles';
  _path = _path.replace('{' + 'trusteeOrgId' + '}', encodeURIComponent(String(trusteeOrgId)));
  _path = _path.replace('{' + 'trusteeGroupId' + '}', encodeURIComponent(String(trusteeGroupId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update Trustee User Roles
 * @param {GenesysPKCEClient} client
 * @param {*} trusteeOrgId
 * @param {*} trusteeUserId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putOrgauthorizationTrusteeUserRoledivisions(client, trusteeOrgId, trusteeUserId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/orgauthorization/trustees/{trusteeOrgId}/users/{trusteeUserId}/roledivisions';
  _path = _path.replace('{' + 'trusteeOrgId' + '}', encodeURIComponent(String(trusteeOrgId)));
  _path = _path.replace('{' + 'trusteeUserId' + '}', encodeURIComponent(String(trusteeUserId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update Trustee User Roles
 * @param {GenesysPKCEClient} client
 * @param {*} trusteeOrgId
 * @param {*} trusteeUserId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putOrgauthorizationTrusteeUserRoles(client, trusteeOrgId, trusteeUserId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/orgauthorization/trustees/{trusteeOrgId}/users/{trusteeUserId}/roles';
  _path = _path.replace('{' + 'trusteeOrgId' + '}', encodeURIComponent(String(trusteeOrgId)));
  _path = _path.replace('{' + 'trusteeUserId' + '}', encodeURIComponent(String(trusteeUserId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Creates a clone of the trustee user in the trustor org.
 * @param {GenesysPKCEClient} client
 * @param {*} trustorOrgId
 * @param {*} trusteeUserId
 * @param { signal?: AbortSignal } [options]
 */
export async function putOrgauthorizationTrustorCloneduser(client, trustorOrgId, trusteeUserId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/orgauthorization/trustors/{trustorOrgId}/clonedusers/{trusteeUserId}';
  _path = _path.replace('{' + 'trustorOrgId' + '}', encodeURIComponent(String(trustorOrgId)));
  _path = _path.replace('{' + 'trusteeUserId' + '}', encodeURIComponent(String(trusteeUserId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Add a Trustee Group to the trust.
 * @param {GenesysPKCEClient} client
 * @param {*} trustorOrgId
 * @param {*} trustorGroupId
 * @param { signal?: AbortSignal } [options]
 */
export async function putOrgauthorizationTrustorGroup(client, trustorOrgId, trustorGroupId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/orgauthorization/trustors/{trustorOrgId}/groups/{trustorGroupId}';
  _path = _path.replace('{' + 'trustorOrgId' + '}', encodeURIComponent(String(trustorOrgId)));
  _path = _path.replace('{' + 'trustorGroupId' + '}', encodeURIComponent(String(trustorGroupId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Add a Trustee user to the trust.
 * @param {GenesysPKCEClient} client
 * @param {*} trustorOrgId
 * @param {*} trusteeUserId
 * @param { signal?: AbortSignal } [options]
 */
export async function putOrgauthorizationTrustorUser(client, trustorOrgId, trusteeUserId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/orgauthorization/trustors/{trustorOrgId}/users/{trusteeUserId}';
  _path = _path.replace('{' + 'trustorOrgId' + '}', encodeURIComponent(String(trustorOrgId)));
  _path = _path.replace('{' + 'trusteeUserId' + '}', encodeURIComponent(String(trusteeUserId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

