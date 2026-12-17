import { GenesysPKCEClient } from './client.js';

/**
 * Deletes a caller id group.
 * @param {GenesysPKCEClient} client
 * @param {*} callerIdGroupId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteTelephonyCalleridgroup(client, callerIdGroupId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/calleridgroups/{callerIdGroupId}';
  _path = _path.replace('{' + 'callerIdGroupId' + '}', encodeURIComponent(String(callerIdGroupId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a link
 * @param {GenesysPKCEClient} client
 * @param {*} targetOrganizationId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteTelephonyOrganizationLinkTargetOrganizationId(client, targetOrganizationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/organization/link/{targetOrganizationId}';
  _path = _path.replace('{' + 'targetOrganizationId' + '}', encodeURIComponent(String(targetOrganizationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get an agent's greetings.
 * @param {GenesysPKCEClient} client
 * @param {*} agentId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyAgentGreetings(client, agentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/agents/{agentId}/greetings';
  _path = _path.replace('{' + 'agentId' + '}', encodeURIComponent(String(agentId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the agent's own greetings.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyAgentsGreetingsMe(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/telephony/agents/greetings/me';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets a caller id group.
 * @param {GenesysPKCEClient} client
 * @param {*} callerIdGroupId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyCalleridgroup(client, callerIdGroupId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/calleridgroups/{callerIdGroupId}';
  _path = _path.replace('{' + 'callerIdGroupId' + '}', encodeURIComponent(String(callerIdGroupId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Lists caller id groups.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyCalleridgroups(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, divisionId, signal } = options || {};
  const _path = '/api/v2/telephony/calleridgroups';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (Array.isArray(divisionId)) {
    for (const item of divisionId) {
      if (item !== undefined && item !== null) _query.append('divisionId', String(item));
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
 * Fetches all pages for getTelephonyCalleridgroups and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyCalleridgroupsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getTelephonyCalleridgroups(client, nextOpts);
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
 * Gets current user's effective list of caller ids.
 * 
 * Caller IDs are aggregated from all assigned caller ID groups, DIDs, and extensions, as well as all directory groups the user is a member of that have the 'includeGroupNumberInUserCallerIdLists' property set to true
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyCalleridgroupsEffectiveMe(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, signal } = options || {};
  const _path = '/api/v2/telephony/calleridgroups/effective/me';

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
 * Fetches all pages for getTelephonyCalleridgroupsEffectiveMe and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyCalleridgroupsEffectiveMeAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getTelephonyCalleridgroupsEffectiveMe(client, nextOpts);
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
 * Get the concurrent call metrics for a given organization.
 * @param {GenesysPKCEClient} client
 * @param { metricType?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyCallsMetrics(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { metricType, signal } = options || {};
  const _path = '/api/v2/telephony/calls/metrics';

  const _query = new URLSearchParams();
  if (metricType !== undefined && metricType !== null) {
    _query.set('metricType', String(metricType));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Retrieve the list of AWS regions media can stream through.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyMediaregions(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/telephony/mediaregions';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get Number Routings by organizationId
 * @param {GenesysPKCEClient} client
 * @param { before?: *, after?: *, pageSize?: *, numberId?: *, activeRoutingOrganizationId?: *, ownerOrganizationId?: *, status?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyNumbersRouting(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { before, after, pageSize, numberId, activeRoutingOrganizationId, ownerOrganizationId, status, signal } = options || {};
  const _path = '/api/v2/telephony/numbers/routing';

  const _query = new URLSearchParams();
  if (before !== undefined && before !== null) {
    _query.set('before', String(before));
  }
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (numberId !== undefined && numberId !== null) {
    _query.set('numberId', String(numberId));
  }
  if (activeRoutingOrganizationId !== undefined && activeRoutingOrganizationId !== null) {
    _query.set('activeRoutingOrganizationId', String(activeRoutingOrganizationId));
  }
  if (ownerOrganizationId !== undefined && ownerOrganizationId !== null) {
    _query.set('ownerOrganizationId', String(ownerOrganizationId));
  }
  if (status !== undefined && status !== null) {
    _query.set('status', String(status));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get organization links
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyOrganizationLink(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/telephony/organization/link';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get all the replica regions by primary region
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyOrganizationLinkRegions(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/telephony/organization/link/regions';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get prefixes
 * @param {GenesysPKCEClient} client
 * @param {*} type
 * @param { before?: *, after?: *, pageSize?: *, prefix?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyPrefixes(client, type, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { before, after, pageSize, prefix, signal } = options || {};
  const _path = '/api/v2/telephony/prefixes';

  const _query = new URLSearchParams();
  if (type !== undefined && type !== null) {
    _query.set('type', String(type));
  }
  if (before !== undefined && before !== null) {
    _query.set('before', String(before));
  }
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (prefix !== undefined && prefix !== null) {
    _query.set('prefix', String(prefix));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Simulate call to test fraud prefix functionality
 * @param {GenesysPKCEClient} client
 * @param {*} number
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyPrefixesSimulateCall(client, number, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/telephony/prefixes/simulate/call';

  const _query = new URLSearchParams();
  if (number !== undefined && number !== null) {
    _query.set('number', String(number));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the global telephony configuration.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonySettings(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/telephony/settings';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a SIP message.
 * 
 * Get the raw form of the SIP message
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonySipmessagesConversation(client, conversationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/sipmessages/conversations/{conversationId}';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get SIP headers.
 * 
 * Get parsed SIP headers. Returns specific headers if key query parameters are added.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param { keys?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonySipmessagesConversationHeaders(client, conversationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { keys, signal } = options || {};
  let _path = '/api/v2/telephony/sipmessages/conversations/{conversationId}/headers';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

  const _query = new URLSearchParams();
  if (Array.isArray(keys)) {
    for (const item of keys) {
      if (item !== undefined && item !== null) _query.append('keys', String(item));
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
 * Fetch SIP metadata that matches a given parameter. If exactMatch is passed as a parameter only sip records that have exactly that value will be returned. For example, some records contain conversationId but not all relevant records for that call may contain the conversationId so only a partial view of the call will be reflected
 * @param {GenesysPKCEClient} client
 * @param {*} dateStart
 * @param {*} dateEnd
 * @param { callId?: *, toUser?: *, fromUser?: *, conversationId?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonySiptraces(client, dateStart, dateEnd, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { callId, toUser, fromUser, conversationId, signal } = options || {};
  const _path = '/api/v2/telephony/siptraces';

  const _query = new URLSearchParams();
  if (dateStart !== undefined && dateStart !== null) {
    _query.set('dateStart', String(dateStart));
  }
  if (dateEnd !== undefined && dateEnd !== null) {
    _query.set('dateEnd', String(dateEnd));
  }
  if (callId !== undefined && callId !== null) {
    _query.set('callId', String(callId));
  }
  if (toUser !== undefined && toUser !== null) {
    _query.set('toUser', String(toUser));
  }
  if (fromUser !== undefined && fromUser !== null) {
    _query.set('fromUser', String(fromUser));
  }
  if (conversationId !== undefined && conversationId !== null) {
    _query.set('conversationId', String(conversationId));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get signed S3 URL for a pcap download
 * @param {GenesysPKCEClient} client
 * @param {*} downloadId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonySiptracesDownloadDownloadId(client, downloadId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/siptraces/download/{downloadId}';
  _path = _path.replace('{' + 'downloadId' + '}', encodeURIComponent(String(downloadId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Approving a requested link
 * @param {GenesysPKCEClient} client
 * @param {*} requestingOrganizationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchTelephonyOrganizationLinkApproveRequestingOrganizationId(client, requestingOrganizationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/organization/link/approve/{requestingOrganizationId}';
  _path = _path.replace('{' + 'requestingOrganizationId' + '}', encodeURIComponent(String(requestingOrganizationId)));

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
 * Creates a caller id group.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTelephonyCalleridgroups(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/telephony/calleridgroups';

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
 * Searches caller id groups.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { divisionId?: *, signal?: AbortSignal } [options]
 */
export async function postTelephonyCalleridgroupsSearch(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { divisionId, signal } = options || {};
  const _path = '/api/v2/telephony/calleridgroups/search';

  const _query = new URLSearchParams();
  if (Array.isArray(divisionId)) {
    for (const item of divisionId) {
      if (item !== undefined && item !== null) _query.append('divisionId', String(item));
    }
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
 * Update the routing of numbers for one or multiple organizations
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTelephonyNumbersRouting(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/telephony/numbers/routing';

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
 * Re-route all numbers on an organization
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTelephonyNumbersRoutingAll(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/telephony/numbers/routing/all';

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
 * Reset routing for organization
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTelephonyNumbersRoutingReset(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/telephony/numbers/routing/reset';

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
 * Create a link with an organization
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTelephonyOrganizationLink(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/telephony/organization/link';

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
 * Bulk save prefixes
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTelephonyPrefixesBulk(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/telephony/prefixes/bulk';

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
 * Request a download of a pcap file to S3
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTelephonySiptracesDownload(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/telephony/siptraces/download';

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
 * Updates an agent's greetings.
 * @param {GenesysPKCEClient} client
 * @param {*} agentId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putTelephonyAgentGreetings(client, agentId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/agents/{agentId}/greetings';
  _path = _path.replace('{' + 'agentId' + '}', encodeURIComponent(String(agentId)));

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
 * Updates the agent's own greetings.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putTelephonyAgentsGreetingsMe(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/telephony/agents/greetings/me';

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
 * Updates a caller id group.
 * @param {GenesysPKCEClient} client
 * @param {*} callerIdGroupId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putTelephonyCalleridgroup(client, callerIdGroupId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/calleridgroups/{callerIdGroupId}';
  _path = _path.replace('{' + 'callerIdGroupId' + '}', encodeURIComponent(String(callerIdGroupId)));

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
 * Update the global telephony configuration.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putTelephonySettings(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/telephony/settings';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

