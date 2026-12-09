import { GenesysPKCEClient } from './client.js';

/**
 * Delete an escalation rule.
 * @param {GenesysPKCEClient} client
 * @param {*} escalationRuleId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteSocialmediaEscalationrule(client, escalationRuleId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/socialmedia/escalationrules/{escalationRuleId}';
  _path = _path.replace('{' + 'escalationRuleId' + '}', encodeURIComponent(String(escalationRuleId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a social topic.
 * @param {GenesysPKCEClient} client
 * @param {*} topicId
 * @param { hardDelete?: *, signal?: AbortSignal } [options]
 */
export async function deleteSocialmediaTopic(client, topicId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { hardDelete, signal } = options || {};
  let _path = '/api/v2/socialmedia/topics/{topicId}';
  _path = _path.replace('{' + 'topicId' + '}', encodeURIComponent(String(topicId)));

  const _query = new URLSearchParams();
  if (hardDelete !== undefined && hardDelete !== null) {
    _query.set('hardDelete', String(hardDelete));
  }

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a Facebook data ingestion rule.
 * @param {GenesysPKCEClient} client
 * @param {*} topicId
 * @param {*} facebookIngestionRuleId
 * @param { hardDelete?: *, signal?: AbortSignal } [options]
 */
export async function deleteSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleId(client, topicId, facebookIngestionRuleId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { hardDelete, signal } = options || {};
  let _path = '/api/v2/socialmedia/topics/{topicId}/dataingestionrules/facebook/{facebookIngestionRuleId}';
  _path = _path.replace('{' + 'topicId' + '}', encodeURIComponent(String(topicId)));
  _path = _path.replace('{' + 'facebookIngestionRuleId' + '}', encodeURIComponent(String(facebookIngestionRuleId)));

  const _query = new URLSearchParams();
  if (hardDelete !== undefined && hardDelete !== null) {
    _query.set('hardDelete', String(hardDelete));
  }

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a Instagram data ingestion rule.
 * @param {GenesysPKCEClient} client
 * @param {*} topicId
 * @param {*} instagramIngestionRuleId
 * @param { hardDelete?: *, signal?: AbortSignal } [options]
 */
export async function deleteSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleId(client, topicId, instagramIngestionRuleId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { hardDelete, signal } = options || {};
  let _path = '/api/v2/socialmedia/topics/{topicId}/dataingestionrules/instagram/{instagramIngestionRuleId}';
  _path = _path.replace('{' + 'topicId' + '}', encodeURIComponent(String(topicId)));
  _path = _path.replace('{' + 'instagramIngestionRuleId' + '}', encodeURIComponent(String(instagramIngestionRuleId)));

  const _query = new URLSearchParams();
  if (hardDelete !== undefined && hardDelete !== null) {
    _query.set('hardDelete', String(hardDelete));
  }

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a open data ingestion rule.
 * @param {GenesysPKCEClient} client
 * @param {*} topicId
 * @param {*} openId
 * @param { hardDelete?: *, signal?: AbortSignal } [options]
 */
export async function deleteSocialmediaTopicDataingestionrulesOpenOpenId(client, topicId, openId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { hardDelete, signal } = options || {};
  let _path = '/api/v2/socialmedia/topics/{topicId}/dataingestionrules/open/{openId}';
  _path = _path.replace('{' + 'topicId' + '}', encodeURIComponent(String(topicId)));
  _path = _path.replace('{' + 'openId' + '}', encodeURIComponent(String(openId)));

  const _query = new URLSearchParams();
  if (hardDelete !== undefined && hardDelete !== null) {
    _query.set('hardDelete', String(hardDelete));
  }

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a X (formally Twitter) data ingestion rule.
 * @param {GenesysPKCEClient} client
 * @param {*} topicId
 * @param {*} twitterIngestionRuleId
 * @param { hardDelete?: *, signal?: AbortSignal } [options]
 */
export async function deleteSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleId(client, topicId, twitterIngestionRuleId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { hardDelete, signal } = options || {};
  let _path = '/api/v2/socialmedia/topics/{topicId}/dataingestionrules/twitter/{twitterIngestionRuleId}';
  _path = _path.replace('{' + 'topicId' + '}', encodeURIComponent(String(topicId)));
  _path = _path.replace('{' + 'twitterIngestionRuleId' + '}', encodeURIComponent(String(twitterIngestionRuleId)));

  const _query = new URLSearchParams();
  if (hardDelete !== undefined && hardDelete !== null) {
    _query.set('hardDelete', String(hardDelete));
  }

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get status for async query for social media aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getSocialmediaAnalyticsAggregatesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/socialmedia/analytics/aggregates/jobs/{jobId}';
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetch a page of results for an async social media query
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { cursor?: *, signal?: AbortSignal } [options]
 */
export async function getSocialmediaAnalyticsAggregatesJobResults(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { cursor, signal } = options || {};
  let _path = '/api/v2/socialmedia/analytics/aggregates/jobs/{jobId}/results';
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();
  if (cursor !== undefined && cursor !== null) {
    _query.set('cursor', String(cursor));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get status for async query for social media messages job
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getSocialmediaAnalyticsMessagesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/socialmedia/analytics/messages/jobs/{jobId}';
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetch a page of results for an async social media messages query
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { cursor?: *, signal?: AbortSignal } [options]
 */
export async function getSocialmediaAnalyticsMessagesJobResults(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { cursor, signal } = options || {};
  let _path = '/api/v2/socialmedia/analytics/messages/jobs/{jobId}/results';
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();
  if (cursor !== undefined && cursor !== null) {
    _query.set('cursor', String(cursor));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a single escalation rule.
 * @param {GenesysPKCEClient} client
 * @param {*} escalationRuleId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getSocialmediaEscalationrule(client, escalationRuleId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/socialmedia/escalationrules/{escalationRuleId}';
  _path = _path.replace('{' + 'escalationRuleId' + '}', encodeURIComponent(String(escalationRuleId)));

  const _query = new URLSearchParams();
  if (expand !== undefined && expand !== null) {
    _query.set('expand', String(expand));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Retrieve all escalation rules for a division.
 * @param {GenesysPKCEClient} client
 * @param {*} divisionId
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getSocialmediaEscalationrules(client, divisionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, signal } = options || {};
  const _path = '/api/v2/socialmedia/escalationrules';

  const _query = new URLSearchParams();
  if (divisionId !== undefined && divisionId !== null) {
    _query.set('divisionId', String(divisionId));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getSocialmediaEscalationrules and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} divisionId
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getSocialmediaEscalationrulesAllPages(client, divisionId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getSocialmediaEscalationrules(client, divisionId, nextOpts);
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
 * Get a single social topic.
 * @param {GenesysPKCEClient} client
 * @param {*} topicId
 * @param { includeDeleted?: *, signal?: AbortSignal } [options]
 */
export async function getSocialmediaTopic(client, topicId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { includeDeleted, signal } = options || {};
  let _path = '/api/v2/socialmedia/topics/{topicId}';
  _path = _path.replace('{' + 'topicId' + '}', encodeURIComponent(String(topicId)));

  const _query = new URLSearchParams();
  if (includeDeleted !== undefined && includeDeleted !== null) {
    _query.set('includeDeleted', String(includeDeleted));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Retrieve all social topic data ingestion rules with pagination.
 * @param {GenesysPKCEClient} client
 * @param {*} topicId
 * @param { pageNumber?: *, pageSize?: *, includeDeleted?: *, signal?: AbortSignal } [options]
 */
export async function getSocialmediaTopicDataingestionrules(client, topicId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, includeDeleted, signal } = options || {};
  let _path = '/api/v2/socialmedia/topics/{topicId}/dataingestionrules';
  _path = _path.replace('{' + 'topicId' + '}', encodeURIComponent(String(topicId)));

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (includeDeleted !== undefined && includeDeleted !== null) {
    _query.set('includeDeleted', String(includeDeleted));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getSocialmediaTopicDataingestionrules and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} topicId
 * @param { pageNumber?: *, pageSize?: *, includeDeleted?: *, signal?: AbortSignal } [options]
 */
export async function getSocialmediaTopicDataingestionrulesAllPages(client, topicId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getSocialmediaTopicDataingestionrules(client, topicId, nextOpts);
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
 * Get a single Facebook data ingestion rule.
 * @param {GenesysPKCEClient} client
 * @param {*} topicId
 * @param {*} facebookIngestionRuleId
 * @param { includeDeleted?: *, signal?: AbortSignal } [options]
 */
export async function getSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleId(client, topicId, facebookIngestionRuleId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { includeDeleted, signal } = options || {};
  let _path = '/api/v2/socialmedia/topics/{topicId}/dataingestionrules/facebook/{facebookIngestionRuleId}';
  _path = _path.replace('{' + 'topicId' + '}', encodeURIComponent(String(topicId)));
  _path = _path.replace('{' + 'facebookIngestionRuleId' + '}', encodeURIComponent(String(facebookIngestionRuleId)));

  const _query = new URLSearchParams();
  if (includeDeleted !== undefined && includeDeleted !== null) {
    _query.set('includeDeleted', String(includeDeleted));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a single Facebook data ingestion rule version.
 * @param {GenesysPKCEClient} client
 * @param {*} topicId
 * @param {*} facebookIngestionRuleId
 * @param {*} dataIngestionRuleVersion
 * @param { includeDeleted?: *, signal?: AbortSignal } [options]
 */
export async function getSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdVersion(client, topicId, facebookIngestionRuleId, dataIngestionRuleVersion, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { includeDeleted, signal } = options || {};
  let _path = '/api/v2/socialmedia/topics/{topicId}/dataingestionrules/facebook/{facebookIngestionRuleId}/versions/{dataIngestionRuleVersion}';
  _path = _path.replace('{' + 'topicId' + '}', encodeURIComponent(String(topicId)));
  _path = _path.replace('{' + 'facebookIngestionRuleId' + '}', encodeURIComponent(String(facebookIngestionRuleId)));
  _path = _path.replace('{' + 'dataIngestionRuleVersion' + '}', encodeURIComponent(String(dataIngestionRuleVersion)));

  const _query = new URLSearchParams();
  if (includeDeleted !== undefined && includeDeleted !== null) {
    _query.set('includeDeleted', String(includeDeleted));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the Facebook data ingestion rule versions.
 * @param {GenesysPKCEClient} client
 * @param {*} topicId
 * @param {*} facebookIngestionRuleId
 * @param { pageNumber?: *, pageSize?: *, includeDeleted?: *, signal?: AbortSignal } [options]
 */
export async function getSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdVersions(client, topicId, facebookIngestionRuleId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, includeDeleted, signal } = options || {};
  let _path = '/api/v2/socialmedia/topics/{topicId}/dataingestionrules/facebook/{facebookIngestionRuleId}/versions';
  _path = _path.replace('{' + 'topicId' + '}', encodeURIComponent(String(topicId)));
  _path = _path.replace('{' + 'facebookIngestionRuleId' + '}', encodeURIComponent(String(facebookIngestionRuleId)));

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (includeDeleted !== undefined && includeDeleted !== null) {
    _query.set('includeDeleted', String(includeDeleted));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdVersions and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} topicId
 * @param {*} facebookIngestionRuleId
 * @param { pageNumber?: *, pageSize?: *, includeDeleted?: *, signal?: AbortSignal } [options]
 */
export async function getSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdVersionsAllPages(client, topicId, facebookIngestionRuleId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdVersions(client, topicId, facebookIngestionRuleId, nextOpts);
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
 * Get a single Instagram data ingestion rule.
 * @param {GenesysPKCEClient} client
 * @param {*} topicId
 * @param {*} instagramIngestionRuleId
 * @param { includeDeleted?: *, signal?: AbortSignal } [options]
 */
export async function getSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleId(client, topicId, instagramIngestionRuleId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { includeDeleted, signal } = options || {};
  let _path = '/api/v2/socialmedia/topics/{topicId}/dataingestionrules/instagram/{instagramIngestionRuleId}';
  _path = _path.replace('{' + 'topicId' + '}', encodeURIComponent(String(topicId)));
  _path = _path.replace('{' + 'instagramIngestionRuleId' + '}', encodeURIComponent(String(instagramIngestionRuleId)));

  const _query = new URLSearchParams();
  if (includeDeleted !== undefined && includeDeleted !== null) {
    _query.set('includeDeleted', String(includeDeleted));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a single Instagram data ingestion rule version.
 * @param {GenesysPKCEClient} client
 * @param {*} topicId
 * @param {*} instagramIngestionRuleId
 * @param {*} dataIngestionRuleVersion
 * @param { includeDeleted?: *, signal?: AbortSignal } [options]
 */
export async function getSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdVersion(client, topicId, instagramIngestionRuleId, dataIngestionRuleVersion, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { includeDeleted, signal } = options || {};
  let _path = '/api/v2/socialmedia/topics/{topicId}/dataingestionrules/instagram/{instagramIngestionRuleId}/versions/{dataIngestionRuleVersion}';
  _path = _path.replace('{' + 'topicId' + '}', encodeURIComponent(String(topicId)));
  _path = _path.replace('{' + 'instagramIngestionRuleId' + '}', encodeURIComponent(String(instagramIngestionRuleId)));
  _path = _path.replace('{' + 'dataIngestionRuleVersion' + '}', encodeURIComponent(String(dataIngestionRuleVersion)));

  const _query = new URLSearchParams();
  if (includeDeleted !== undefined && includeDeleted !== null) {
    _query.set('includeDeleted', String(includeDeleted));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the Instagram data ingestion rule versions.
 * @param {GenesysPKCEClient} client
 * @param {*} topicId
 * @param {*} instagramIngestionRuleId
 * @param { pageNumber?: *, pageSize?: *, includeDeleted?: *, signal?: AbortSignal } [options]
 */
export async function getSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdVersions(client, topicId, instagramIngestionRuleId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, includeDeleted, signal } = options || {};
  let _path = '/api/v2/socialmedia/topics/{topicId}/dataingestionrules/instagram/{instagramIngestionRuleId}/versions';
  _path = _path.replace('{' + 'topicId' + '}', encodeURIComponent(String(topicId)));
  _path = _path.replace('{' + 'instagramIngestionRuleId' + '}', encodeURIComponent(String(instagramIngestionRuleId)));

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (includeDeleted !== undefined && includeDeleted !== null) {
    _query.set('includeDeleted', String(includeDeleted));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdVersions and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} topicId
 * @param {*} instagramIngestionRuleId
 * @param { pageNumber?: *, pageSize?: *, includeDeleted?: *, signal?: AbortSignal } [options]
 */
export async function getSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdVersionsAllPages(client, topicId, instagramIngestionRuleId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdVersions(client, topicId, instagramIngestionRuleId, nextOpts);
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
 * Get a single open data ingestion rule.
 * @param {GenesysPKCEClient} client
 * @param {*} topicId
 * @param {*} openId
 * @param { includeDeleted?: *, signal?: AbortSignal } [options]
 */
export async function getSocialmediaTopicDataingestionrulesOpenOpenId(client, topicId, openId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { includeDeleted, signal } = options || {};
  let _path = '/api/v2/socialmedia/topics/{topicId}/dataingestionrules/open/{openId}';
  _path = _path.replace('{' + 'topicId' + '}', encodeURIComponent(String(topicId)));
  _path = _path.replace('{' + 'openId' + '}', encodeURIComponent(String(openId)));

  const _query = new URLSearchParams();
  if (includeDeleted !== undefined && includeDeleted !== null) {
    _query.set('includeDeleted', String(includeDeleted));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a single Open data ingestion rule version.
 * @param {GenesysPKCEClient} client
 * @param {*} topicId
 * @param {*} openId
 * @param {*} dataIngestionRuleVersion
 * @param { includeDeleted?: *, signal?: AbortSignal } [options]
 */
export async function getSocialmediaTopicDataingestionrulesOpenOpenIdVersion(client, topicId, openId, dataIngestionRuleVersion, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { includeDeleted, signal } = options || {};
  let _path = '/api/v2/socialmedia/topics/{topicId}/dataingestionrules/open/{openId}/versions/{dataIngestionRuleVersion}';
  _path = _path.replace('{' + 'topicId' + '}', encodeURIComponent(String(topicId)));
  _path = _path.replace('{' + 'openId' + '}', encodeURIComponent(String(openId)));
  _path = _path.replace('{' + 'dataIngestionRuleVersion' + '}', encodeURIComponent(String(dataIngestionRuleVersion)));

  const _query = new URLSearchParams();
  if (includeDeleted !== undefined && includeDeleted !== null) {
    _query.set('includeDeleted', String(includeDeleted));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the Open data ingestion rule versions.
 * @param {GenesysPKCEClient} client
 * @param {*} topicId
 * @param {*} openId
 * @param { pageNumber?: *, pageSize?: *, includeDeleted?: *, signal?: AbortSignal } [options]
 */
export async function getSocialmediaTopicDataingestionrulesOpenOpenIdVersions(client, topicId, openId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, includeDeleted, signal } = options || {};
  let _path = '/api/v2/socialmedia/topics/{topicId}/dataingestionrules/open/{openId}/versions';
  _path = _path.replace('{' + 'topicId' + '}', encodeURIComponent(String(topicId)));
  _path = _path.replace('{' + 'openId' + '}', encodeURIComponent(String(openId)));

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (includeDeleted !== undefined && includeDeleted !== null) {
    _query.set('includeDeleted', String(includeDeleted));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getSocialmediaTopicDataingestionrulesOpenOpenIdVersions and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} topicId
 * @param {*} openId
 * @param { pageNumber?: *, pageSize?: *, includeDeleted?: *, signal?: AbortSignal } [options]
 */
export async function getSocialmediaTopicDataingestionrulesOpenOpenIdVersionsAllPages(client, topicId, openId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getSocialmediaTopicDataingestionrulesOpenOpenIdVersions(client, topicId, openId, nextOpts);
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
 * Get a single X (formally Twitter) data ingestion rule.
 * @param {GenesysPKCEClient} client
 * @param {*} topicId
 * @param {*} twitterIngestionRuleId
 * @param { includeDeleted?: *, signal?: AbortSignal } [options]
 */
export async function getSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleId(client, topicId, twitterIngestionRuleId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { includeDeleted, signal } = options || {};
  let _path = '/api/v2/socialmedia/topics/{topicId}/dataingestionrules/twitter/{twitterIngestionRuleId}';
  _path = _path.replace('{' + 'topicId' + '}', encodeURIComponent(String(topicId)));
  _path = _path.replace('{' + 'twitterIngestionRuleId' + '}', encodeURIComponent(String(twitterIngestionRuleId)));

  const _query = new URLSearchParams();
  if (includeDeleted !== undefined && includeDeleted !== null) {
    _query.set('includeDeleted', String(includeDeleted));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a single X (formally Twitter) data ingestion rule version.
 * @param {GenesysPKCEClient} client
 * @param {*} topicId
 * @param {*} twitterIngestionRuleId
 * @param {*} dataIngestionRuleVersion
 * @param { includeDeleted?: *, signal?: AbortSignal } [options]
 */
export async function getSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdVersion(client, topicId, twitterIngestionRuleId, dataIngestionRuleVersion, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { includeDeleted, signal } = options || {};
  let _path = '/api/v2/socialmedia/topics/{topicId}/dataingestionrules/twitter/{twitterIngestionRuleId}/versions/{dataIngestionRuleVersion}';
  _path = _path.replace('{' + 'topicId' + '}', encodeURIComponent(String(topicId)));
  _path = _path.replace('{' + 'twitterIngestionRuleId' + '}', encodeURIComponent(String(twitterIngestionRuleId)));
  _path = _path.replace('{' + 'dataIngestionRuleVersion' + '}', encodeURIComponent(String(dataIngestionRuleVersion)));

  const _query = new URLSearchParams();
  if (includeDeleted !== undefined && includeDeleted !== null) {
    _query.set('includeDeleted', String(includeDeleted));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the Open data ingestion rule versions.
 * @param {GenesysPKCEClient} client
 * @param {*} topicId
 * @param {*} twitterIngestionRuleId
 * @param { pageNumber?: *, pageSize?: *, includeDeleted?: *, signal?: AbortSignal } [options]
 */
export async function getSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdVersions(client, topicId, twitterIngestionRuleId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, includeDeleted, signal } = options || {};
  let _path = '/api/v2/socialmedia/topics/{topicId}/dataingestionrules/twitter/{twitterIngestionRuleId}/versions';
  _path = _path.replace('{' + 'topicId' + '}', encodeURIComponent(String(topicId)));
  _path = _path.replace('{' + 'twitterIngestionRuleId' + '}', encodeURIComponent(String(twitterIngestionRuleId)));

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (includeDeleted !== undefined && includeDeleted !== null) {
    _query.set('includeDeleted', String(includeDeleted));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdVersions and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} topicId
 * @param {*} twitterIngestionRuleId
 * @param { pageNumber?: *, pageSize?: *, includeDeleted?: *, signal?: AbortSignal } [options]
 */
export async function getSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdVersionsAllPages(client, topicId, twitterIngestionRuleId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdVersions(client, topicId, twitterIngestionRuleId, nextOpts);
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
 * Retrieve all social topics.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, divisionIds?: *, includeDeleted?: *, name?: *, ids?: *, signal?: AbortSignal } [options]
 */
export async function getSocialmediaTopics(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, divisionIds, includeDeleted, name, ids, signal } = options || {};
  const _path = '/api/v2/socialmedia/topics';

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (Array.isArray(divisionIds)) {
    for (const item of divisionIds) {
      if (item !== undefined && item !== null) _query.append('divisionIds', String(item));
    }
  }
  if (includeDeleted !== undefined && includeDeleted !== null) {
    _query.set('includeDeleted', String(includeDeleted));
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (Array.isArray(ids)) {
    for (const item of ids) {
      if (item !== undefined && item !== null) _query.append('ids', String(item));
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
 * Fetches all pages for getSocialmediaTopics and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, divisionIds?: *, includeDeleted?: *, name?: *, ids?: *, signal?: AbortSignal } [options]
 */
export async function getSocialmediaTopicsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getSocialmediaTopics(client, nextOpts);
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
 * Update a social topic.
 * @param {GenesysPKCEClient} client
 * @param {*} topicId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchSocialmediaTopic(client, topicId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/socialmedia/topics/{topicId}';
  _path = _path.replace('{' + 'topicId' + '}', encodeURIComponent(String(topicId)));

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
 * Update the status of a Facebook data ingestion rule.
 * @param {GenesysPKCEClient} client
 * @param {*} topicId
 * @param {*} facebookIngestionRuleId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleId(client, topicId, facebookIngestionRuleId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/socialmedia/topics/{topicId}/dataingestionrules/facebook/{facebookIngestionRuleId}';
  _path = _path.replace('{' + 'topicId' + '}', encodeURIComponent(String(topicId)));
  _path = _path.replace('{' + 'facebookIngestionRuleId' + '}', encodeURIComponent(String(facebookIngestionRuleId)));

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
 * Update the status of a Instagram data ingestion rule.
 * @param {GenesysPKCEClient} client
 * @param {*} topicId
 * @param {*} instagramIngestionRuleId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleId(client, topicId, instagramIngestionRuleId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/socialmedia/topics/{topicId}/dataingestionrules/instagram/{instagramIngestionRuleId}';
  _path = _path.replace('{' + 'topicId' + '}', encodeURIComponent(String(topicId)));
  _path = _path.replace('{' + 'instagramIngestionRuleId' + '}', encodeURIComponent(String(instagramIngestionRuleId)));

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
 * Update the status of a open data ingestion rule.
 * @param {GenesysPKCEClient} client
 * @param {*} topicId
 * @param {*} openId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchSocialmediaTopicDataingestionrulesOpenOpenId(client, topicId, openId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/socialmedia/topics/{topicId}/dataingestionrules/open/{openId}';
  _path = _path.replace('{' + 'topicId' + '}', encodeURIComponent(String(topicId)));
  _path = _path.replace('{' + 'openId' + '}', encodeURIComponent(String(openId)));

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
 * Update the status of a X (formally Twitter) data ingestion rule.
 * @param {GenesysPKCEClient} client
 * @param {*} topicId
 * @param {*} twitterIngestionRuleId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleId(client, topicId, twitterIngestionRuleId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/socialmedia/topics/{topicId}/dataingestionrules/twitter/{twitterIngestionRuleId}';
  _path = _path.replace('{' + 'topicId' + '}', encodeURIComponent(String(topicId)));
  _path = _path.replace('{' + 'twitterIngestionRuleId' + '}', encodeURIComponent(String(twitterIngestionRuleId)));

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
 * Query for social media aggregates asynchronously
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postSocialmediaAnalyticsAggregatesJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/socialmedia/analytics/aggregates/jobs';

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
 * Query for social media messages asynchronously
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postSocialmediaAnalyticsMessagesJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/socialmedia/analytics/messages/jobs';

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
 * Create an escalation rule.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postSocialmediaEscalationrules(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/socialmedia/escalationrules';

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
 * Escalate message to a conversation manually
 * @param {GenesysPKCEClient} client
 * @param {*} divisionId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postSocialmediaEscalationsMessages(client, divisionId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/socialmedia/escalations/messages';

  const _query = new URLSearchParams();
  if (divisionId !== undefined && divisionId !== null) {
    _query.set('divisionId', String(divisionId));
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
 * Create an Facebook data ingestion rule.
 * @param {GenesysPKCEClient} client
 * @param {*} topicId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postSocialmediaTopicDataingestionrulesFacebook(client, topicId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/socialmedia/topics/{topicId}/dataingestionrules/facebook';
  _path = _path.replace('{' + 'topicId' + '}', encodeURIComponent(String(topicId)));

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
 * Create an Instagram data ingestion rule.
 * @param {GenesysPKCEClient} client
 * @param {*} topicId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postSocialmediaTopicDataingestionrulesInstagram(client, topicId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/socialmedia/topics/{topicId}/dataingestionrules/instagram';
  _path = _path.replace('{' + 'topicId' + '}', encodeURIComponent(String(topicId)));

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
 * Create an open data ingestion rule.
 * @param {GenesysPKCEClient} client
 * @param {*} topicId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postSocialmediaTopicDataingestionrulesOpen(client, topicId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/socialmedia/topics/{topicId}/dataingestionrules/open';
  _path = _path.replace('{' + 'topicId' + '}', encodeURIComponent(String(topicId)));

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
 * Ingest a list of Open Social Messages
 * 
 * Ingest a list of open social messages to an ingestion rule on a topic. This endpoint will ingest and enrich these messages.  In order to call this endpoint you will need OAuth token generated using OAuth client credentials authorized with at least social scope.
 * @param {GenesysPKCEClient} client
 * @param {*} topicId
 * @param {*} ruleId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postSocialmediaTopicDataingestionrulesOpenRuleIdMessagesBulk(client, topicId, ruleId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/socialmedia/topics/{topicId}/dataingestionrules/open/{ruleId}/messages/bulk';
  _path = _path.replace('{' + 'topicId' + '}', encodeURIComponent(String(topicId)));
  _path = _path.replace('{' + 'ruleId' + '}', encodeURIComponent(String(ruleId)));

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
 * Ingest a list of Open Social Reactions
 * 
 * Ingest a list of open social reactions to an ingestion rule on a topic. This endpoint will ingest these reactions.  In order to call this endpoint you will need OAuth token generated using OAuth client credentials authorized with at least social scope.
 * @param {GenesysPKCEClient} client
 * @param {*} topicId
 * @param {*} ruleId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postSocialmediaTopicDataingestionrulesOpenRuleIdReactionsBulk(client, topicId, ruleId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/socialmedia/topics/{topicId}/dataingestionrules/open/{ruleId}/reactions/bulk';
  _path = _path.replace('{' + 'topicId' + '}', encodeURIComponent(String(topicId)));
  _path = _path.replace('{' + 'ruleId' + '}', encodeURIComponent(String(ruleId)));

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
 * Create an twitter data ingestion rule.
 * @param {GenesysPKCEClient} client
 * @param {*} topicId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postSocialmediaTopicDataingestionrulesTwitter(client, topicId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/socialmedia/topics/{topicId}/dataingestionrules/twitter';
  _path = _path.replace('{' + 'topicId' + '}', encodeURIComponent(String(topicId)));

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
 * Create a social topic.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postSocialmediaTopics(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/socialmedia/topics';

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
 * Retrieves historical tweet count for search terms, optional countries list and the current limit and usage for the organization.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postSocialmediaTwitterHistoricalTweets(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/socialmedia/twitter/historical/tweets';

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
 * Update the escalation rule.
 * @param {GenesysPKCEClient} client
 * @param {*} escalationRuleId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putSocialmediaEscalationrule(client, escalationRuleId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/socialmedia/escalationrules/{escalationRuleId}';
  _path = _path.replace('{' + 'escalationRuleId' + '}', encodeURIComponent(String(escalationRuleId)));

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
 * Update the Facebook data ingestion rule.
 * @param {GenesysPKCEClient} client
 * @param {*} topicId
 * @param {*} facebookIngestionRuleId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleId(client, topicId, facebookIngestionRuleId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/socialmedia/topics/{topicId}/dataingestionrules/facebook/{facebookIngestionRuleId}';
  _path = _path.replace('{' + 'topicId' + '}', encodeURIComponent(String(topicId)));
  _path = _path.replace('{' + 'facebookIngestionRuleId' + '}', encodeURIComponent(String(facebookIngestionRuleId)));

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
 * Update the Instagram data ingestion rule.
 * @param {GenesysPKCEClient} client
 * @param {*} topicId
 * @param {*} instagramIngestionRuleId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleId(client, topicId, instagramIngestionRuleId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/socialmedia/topics/{topicId}/dataingestionrules/instagram/{instagramIngestionRuleId}';
  _path = _path.replace('{' + 'topicId' + '}', encodeURIComponent(String(topicId)));
  _path = _path.replace('{' + 'instagramIngestionRuleId' + '}', encodeURIComponent(String(instagramIngestionRuleId)));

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
 * Update the open data ingestion rule.
 * @param {GenesysPKCEClient} client
 * @param {*} topicId
 * @param {*} openId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putSocialmediaTopicDataingestionrulesOpenOpenId(client, topicId, openId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/socialmedia/topics/{topicId}/dataingestionrules/open/{openId}';
  _path = _path.replace('{' + 'topicId' + '}', encodeURIComponent(String(topicId)));
  _path = _path.replace('{' + 'openId' + '}', encodeURIComponent(String(openId)));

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
 * Update the X (formally Twitter) data ingestion rule.
 * @param {GenesysPKCEClient} client
 * @param {*} topicId
 * @param {*} twitterIngestionRuleId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleId(client, topicId, twitterIngestionRuleId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/socialmedia/topics/{topicId}/dataingestionrules/twitter/{twitterIngestionRuleId}';
  _path = _path.replace('{' + 'topicId' + '}', encodeURIComponent(String(topicId)));
  _path = _path.replace('{' + 'twitterIngestionRuleId' + '}', encodeURIComponent(String(twitterIngestionRuleId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

