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
  let path = '/api/v2/telephony/calleridgroups/{callerIdGroupId}';
  path = path.replace('{' + 'callerIdGroupId' + '}', encodeURIComponent(String(callerIdGroupId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/telephony/organization/link/{targetOrganizationId}';
  path = path.replace('{' + 'targetOrganizationId' + '}', encodeURIComponent(String(targetOrganizationId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/telephony/agents/{agentId}/greetings';
  path = path.replace('{' + 'agentId' + '}', encodeURIComponent(String(agentId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/telephony/agents/greetings/me';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/telephony/calleridgroups/{callerIdGroupId}';
  path = path.replace('{' + 'callerIdGroupId' + '}', encodeURIComponent(String(callerIdGroupId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/telephony/calleridgroups';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (Array.isArray(divisionId)) {
    for (const item of divisionId) {
      if (item !== undefined && item !== null) query.append('divisionId', String(item));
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
  const path = '/api/v2/telephony/calleridgroups/effective/me';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/telephony/calls/metrics';

  const query = new URLSearchParams();
  if (metricType !== undefined && metricType !== null) {
    query.set('metricType', String(metricType));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/telephony/mediaregions';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/telephony/numbers/routing';

  const query = new URLSearchParams();
  if (before !== undefined && before !== null) {
    query.set('before', String(before));
  }
  if (after !== undefined && after !== null) {
    query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (numberId !== undefined && numberId !== null) {
    query.set('numberId', String(numberId));
  }
  if (activeRoutingOrganizationId !== undefined && activeRoutingOrganizationId !== null) {
    query.set('activeRoutingOrganizationId', String(activeRoutingOrganizationId));
  }
  if (ownerOrganizationId !== undefined && ownerOrganizationId !== null) {
    query.set('ownerOrganizationId', String(ownerOrganizationId));
  }
  if (status !== undefined && status !== null) {
    query.set('status', String(status));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/telephony/organization/link';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/telephony/organization/link/regions';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/telephony/prefixes';

  const query = new URLSearchParams();
  if (type !== undefined && type !== null) {
    query.set('type', String(type));
  }
  if (before !== undefined && before !== null) {
    query.set('before', String(before));
  }
  if (after !== undefined && after !== null) {
    query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (prefix !== undefined && prefix !== null) {
    query.set('prefix', String(prefix));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/telephony/prefixes/simulate/call';

  const query = new URLSearchParams();
  if (number !== undefined && number !== null) {
    query.set('number', String(number));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/telephony/settings';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/telephony/sipmessages/conversations/{conversationId}';
  path = path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/telephony/sipmessages/conversations/{conversationId}/headers';
  path = path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

  const query = new URLSearchParams();
  if (Array.isArray(keys)) {
    for (const item of keys) {
      if (item !== undefined && item !== null) query.append('keys', String(item));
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
  const path = '/api/v2/telephony/siptraces';

  const query = new URLSearchParams();
  if (dateStart !== undefined && dateStart !== null) {
    query.set('dateStart', String(dateStart));
  }
  if (dateEnd !== undefined && dateEnd !== null) {
    query.set('dateEnd', String(dateEnd));
  }
  if (callId !== undefined && callId !== null) {
    query.set('callId', String(callId));
  }
  if (toUser !== undefined && toUser !== null) {
    query.set('toUser', String(toUser));
  }
  if (fromUser !== undefined && fromUser !== null) {
    query.set('fromUser', String(fromUser));
  }
  if (conversationId !== undefined && conversationId !== null) {
    query.set('conversationId', String(conversationId));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/telephony/siptraces/download/{downloadId}';
  path = path.replace('{' + 'downloadId' + '}', encodeURIComponent(String(downloadId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/telephony/organization/link/approve/{requestingOrganizationId}';
  path = path.replace('{' + 'requestingOrganizationId' + '}', encodeURIComponent(String(requestingOrganizationId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('PATCH', path, {
    query,
    headers,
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
  const path = '/api/v2/telephony/calleridgroups';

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
  const path = '/api/v2/telephony/calleridgroups/search';

  const query = new URLSearchParams();
  if (Array.isArray(divisionId)) {
    for (const item of divisionId) {
      if (item !== undefined && item !== null) query.append('divisionId', String(item));
    }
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
  const path = '/api/v2/telephony/numbers/routing';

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
  const path = '/api/v2/telephony/numbers/routing/all';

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
  const path = '/api/v2/telephony/numbers/routing/reset';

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
  const path = '/api/v2/telephony/organization/link';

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
  const path = '/api/v2/telephony/prefixes/bulk';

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
  const path = '/api/v2/telephony/siptraces/download';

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
  let path = '/api/v2/telephony/agents/{agentId}/greetings';
  path = path.replace('{' + 'agentId' + '}', encodeURIComponent(String(agentId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('PUT', path, {
    query,
    headers,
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
  const path = '/api/v2/telephony/agents/greetings/me';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('PUT', path, {
    query,
    headers,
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
  let path = '/api/v2/telephony/calleridgroups/{callerIdGroupId}';
  path = path.replace('{' + 'callerIdGroupId' + '}', encodeURIComponent(String(callerIdGroupId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('PUT', path, {
    query,
    headers,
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
  const path = '/api/v2/telephony/settings';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('PUT', path, {
    query,
    headers,
    body,
    signal,
  });
}

