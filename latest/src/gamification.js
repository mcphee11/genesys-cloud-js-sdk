import { GenesysPKCEClient } from './client.js';

/**
 * Delete an External Metric Definition
 * @param {GenesysPKCEClient} client
 * @param {*} metricId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteEmployeeperformanceExternalmetricsDefinition(client, metricId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/employeeperformance/externalmetrics/definitions/{metricId}';
  _path = _path.replace('{' + 'metricId' + '}', encodeURIComponent(String(metricId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a Contest by Id
 * @param {GenesysPKCEClient} client
 * @param {*} contestId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteGamificationContest(client, contestId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/gamification/contests/{contestId}';
  _path = _path.replace('{' + 'contestId' + '}', encodeURIComponent(String(contestId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get an External Metric Definition
 * @param {GenesysPKCEClient} client
 * @param {*} metricId
 * @param { signal?: AbortSignal } [options]
 */
export async function getEmployeeperformanceExternalmetricsDefinition(client, metricId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/employeeperformance/externalmetrics/definitions/{metricId}';
  _path = _path.replace('{' + 'metricId' + '}', encodeURIComponent(String(metricId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of External Metric Definitions of an organization, sorted by name in ascending order
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getEmployeeperformanceExternalmetricsDefinitions(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, signal } = options || {};
  const _path = '/api/v2/employeeperformance/externalmetrics/definitions';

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
 * Fetches all pages for getEmployeeperformanceExternalmetricsDefinitions and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getEmployeeperformanceExternalmetricsDefinitionsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getEmployeeperformanceExternalmetricsDefinitions(client, nextOpts);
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
 * Get a Contest by Id
 * @param {GenesysPKCEClient} client
 * @param {*} contestId
 * @param { signal?: AbortSignal } [options]
 */
export async function getGamificationContest(client, contestId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/gamification/contests/{contestId}';
  _path = _path.replace('{' + 'contestId' + '}', encodeURIComponent(String(contestId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get Contest Scores (Admin)
 * @param {GenesysPKCEClient} client
 * @param {*} contestId
 * @param { pageNumber?: *, pageSize?: *, workday?: *, returnsView?: *, signal?: AbortSignal } [options]
 */
export async function getGamificationContestAgentsScores(client, contestId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, workday, returnsView, signal } = options || {};
  let _path = '/api/v2/gamification/contests/{contestId}/agents/scores';
  _path = _path.replace('{' + 'contestId' + '}', encodeURIComponent(String(contestId)));

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (workday !== undefined && workday !== null) {
    _query.set('workday', String(workday));
  }
  if (returnsView !== undefined && returnsView !== null) {
    _query.set('returnsView', String(returnsView));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getGamificationContestAgentsScores and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} contestId
 * @param { pageNumber?: *, pageSize?: *, workday?: *, returnsView?: *, signal?: AbortSignal } [options]
 */
export async function getGamificationContestAgentsScoresAllPages(client, contestId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getGamificationContestAgentsScores(client, contestId, nextOpts);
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
 * Get Contest Scores for the requesting Agent/Supervisor
 * @param {GenesysPKCEClient} client
 * @param {*} contestId
 * @param { pageNumber?: *, pageSize?: *, workday?: *, returnsView?: *, signal?: AbortSignal } [options]
 */
export async function getGamificationContestAgentsScoresMe(client, contestId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, workday, returnsView, signal } = options || {};
  let _path = '/api/v2/gamification/contests/{contestId}/agents/scores/me';
  _path = _path.replace('{' + 'contestId' + '}', encodeURIComponent(String(contestId)));

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (workday !== undefined && workday !== null) {
    _query.set('workday', String(workday));
  }
  if (returnsView !== undefined && returnsView !== null) {
    _query.set('returnsView', String(returnsView));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getGamificationContestAgentsScoresMe and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} contestId
 * @param { pageNumber?: *, pageSize?: *, workday?: *, returnsView?: *, signal?: AbortSignal } [options]
 */
export async function getGamificationContestAgentsScoresMeAllPages(client, contestId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getGamificationContestAgentsScoresMe(client, contestId, nextOpts);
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
 * Get a Contest Score Trend (Average Trend)
 * @param {GenesysPKCEClient} client
 * @param {*} contestId
 * @param { signal?: AbortSignal } [options]
 */
export async function getGamificationContestAgentsScoresTrends(client, contestId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/gamification/contests/{contestId}/agents/scores/trends';
  _path = _path.replace('{' + 'contestId' + '}', encodeURIComponent(String(contestId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a Contest Score Trend for the requesting Agent
 * @param {GenesysPKCEClient} client
 * @param {*} contestId
 * @param { signal?: AbortSignal } [options]
 */
export async function getGamificationContestAgentsScoresTrendsMe(client, contestId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/gamification/contests/{contestId}/agents/scores/trends/me';
  _path = _path.replace('{' + 'contestId' + '}', encodeURIComponent(String(contestId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a Contest Prize Image by Id
 * @param {GenesysPKCEClient} client
 * @param {*} contestId
 * @param {*} prizeImageId
 * @param { signal?: AbortSignal } [options]
 */
export async function getGamificationContestPrizeimage(client, contestId, prizeImageId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/gamification/contests/{contestId}/prizeimages/{prizeImageId}';
  _path = _path.replace('{' + 'contestId' + '}', encodeURIComponent(String(contestId)));
  _path = _path.replace('{' + 'prizeImageId' + '}', encodeURIComponent(String(prizeImageId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a List of Contests (Admin)
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, dateStart?: *, dateEnd?: *, status?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getGamificationContests(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, dateStart, dateEnd, status, sortBy, sortOrder, signal } = options || {};
  const _path = '/api/v2/gamification/contests';

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (dateStart !== undefined && dateStart !== null) {
    _query.set('dateStart', String(dateStart));
  }
  if (dateEnd !== undefined && dateEnd !== null) {
    _query.set('dateEnd', String(dateEnd));
  }
  if (Array.isArray(status)) {
    for (const item of status) {
      if (item !== undefined && item !== null) _query.append('status', String(item));
    }
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getGamificationContests and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, dateStart?: *, dateEnd?: *, status?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getGamificationContestsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getGamificationContests(client, nextOpts);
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
 * Get a List of Contests (Agent/Supervisor)
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, dateStart?: *, dateEnd?: *, status?: *, sortBy?: *, sortOrder?: *, view?: *, signal?: AbortSignal } [options]
 */
export async function getGamificationContestsMe(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, dateStart, dateEnd, status, sortBy, sortOrder, view, signal } = options || {};
  const _path = '/api/v2/gamification/contests/me';

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (dateStart !== undefined && dateStart !== null) {
    _query.set('dateStart', String(dateStart));
  }
  if (dateEnd !== undefined && dateEnd !== null) {
    _query.set('dateEnd', String(dateEnd));
  }
  if (Array.isArray(status)) {
    for (const item of status) {
      if (item !== undefined && item !== null) _query.append('status', String(item));
    }
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (view !== undefined && view !== null) {
    _query.set('view', String(view));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getGamificationContestsMe and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, dateStart?: *, dateEnd?: *, status?: *, sortBy?: *, sortOrder?: *, view?: *, signal?: AbortSignal } [options]
 */
export async function getGamificationContestsMeAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getGamificationContestsMe(client, nextOpts);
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
 * Get insights summary
 * @param {GenesysPKCEClient} client
 * @param {*} filterType
 * @param {*} filterId
 * @param {*} granularity
 * @param {*} comparativePeriodStartWorkday
 * @param {*} primaryPeriodStartWorkday
 * @param { pageSize?: *, pageNumber?: *, sortKey?: *, sortMetricId?: *, sortOrder?: *, userIds?: *, reportsTo?: *, signal?: AbortSignal } [options]
 */
export async function getGamificationInsights(client, filterType, filterId, granularity, comparativePeriodStartWorkday, primaryPeriodStartWorkday, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortKey, sortMetricId, sortOrder, userIds, reportsTo, signal } = options || {};
  const _path = '/api/v2/gamification/insights';

  const _query = new URLSearchParams();
  if (filterType !== undefined && filterType !== null) {
    _query.set('filterType', String(filterType));
  }
  if (filterId !== undefined && filterId !== null) {
    _query.set('filterId', String(filterId));
  }
  if (granularity !== undefined && granularity !== null) {
    _query.set('granularity', String(granularity));
  }
  if (comparativePeriodStartWorkday !== undefined && comparativePeriodStartWorkday !== null) {
    _query.set('comparativePeriodStartWorkday', String(comparativePeriodStartWorkday));
  }
  if (primaryPeriodStartWorkday !== undefined && primaryPeriodStartWorkday !== null) {
    _query.set('primaryPeriodStartWorkday', String(primaryPeriodStartWorkday));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (sortKey !== undefined && sortKey !== null) {
    _query.set('sortKey', String(sortKey));
  }
  if (sortMetricId !== undefined && sortMetricId !== null) {
    _query.set('sortMetricId', String(sortMetricId));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (userIds !== undefined && userIds !== null) {
    _query.set('userIds', String(userIds));
  }
  if (reportsTo !== undefined && reportsTo !== null) {
    _query.set('reportsTo', String(reportsTo));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getGamificationInsights and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} filterType
 * @param {*} filterId
 * @param {*} granularity
 * @param {*} comparativePeriodStartWorkday
 * @param {*} primaryPeriodStartWorkday
 * @param { pageSize?: *, pageNumber?: *, sortKey?: *, sortMetricId?: *, sortOrder?: *, userIds?: *, reportsTo?: *, signal?: AbortSignal } [options]
 */
export async function getGamificationInsightsAllPages(client, filterType, filterId, granularity, comparativePeriodStartWorkday, primaryPeriodStartWorkday, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getGamificationInsights(client, filterType, filterId, granularity, comparativePeriodStartWorkday, primaryPeriodStartWorkday, nextOpts);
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
 * Get insights details for the current user
 * @param {GenesysPKCEClient} client
 * @param {*} filterType
 * @param {*} filterId
 * @param {*} granularity
 * @param {*} comparativePeriodStartWorkday
 * @param {*} primaryPeriodStartWorkday
 * @param { signal?: AbortSignal } [options]
 */
export async function getGamificationInsightsDetails(client, filterType, filterId, granularity, comparativePeriodStartWorkday, primaryPeriodStartWorkday, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/gamification/insights/details';

  const _query = new URLSearchParams();
  if (filterType !== undefined && filterType !== null) {
    _query.set('filterType', String(filterType));
  }
  if (filterId !== undefined && filterId !== null) {
    _query.set('filterId', String(filterId));
  }
  if (granularity !== undefined && granularity !== null) {
    _query.set('granularity', String(granularity));
  }
  if (comparativePeriodStartWorkday !== undefined && comparativePeriodStartWorkday !== null) {
    _query.set('comparativePeriodStartWorkday', String(comparativePeriodStartWorkday));
  }
  if (primaryPeriodStartWorkday !== undefined && primaryPeriodStartWorkday !== null) {
    _query.set('primaryPeriodStartWorkday', String(primaryPeriodStartWorkday));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get insights overall trend for the current user
 * @param {GenesysPKCEClient} client
 * @param {*} filterType
 * @param {*} filterId
 * @param {*} granularity
 * @param {*} comparativePeriodStartWorkday
 * @param {*} comparativePeriodEndWorkday
 * @param {*} primaryPeriodStartWorkday
 * @param {*} primaryPeriodEndWorkday
 * @param { signal?: AbortSignal } [options]
 */
export async function getGamificationInsightsGroupsTrends(client, filterType, filterId, granularity, comparativePeriodStartWorkday, comparativePeriodEndWorkday, primaryPeriodStartWorkday, primaryPeriodEndWorkday, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/gamification/insights/groups/trends';

  const _query = new URLSearchParams();
  if (filterType !== undefined && filterType !== null) {
    _query.set('filterType', String(filterType));
  }
  if (filterId !== undefined && filterId !== null) {
    _query.set('filterId', String(filterId));
  }
  if (granularity !== undefined && granularity !== null) {
    _query.set('granularity', String(granularity));
  }
  if (comparativePeriodStartWorkday !== undefined && comparativePeriodStartWorkday !== null) {
    _query.set('comparativePeriodStartWorkday', String(comparativePeriodStartWorkday));
  }
  if (comparativePeriodEndWorkday !== undefined && comparativePeriodEndWorkday !== null) {
    _query.set('comparativePeriodEndWorkday', String(comparativePeriodEndWorkday));
  }
  if (primaryPeriodStartWorkday !== undefined && primaryPeriodStartWorkday !== null) {
    _query.set('primaryPeriodStartWorkday', String(primaryPeriodStartWorkday));
  }
  if (primaryPeriodEndWorkday !== undefined && primaryPeriodEndWorkday !== null) {
    _query.set('primaryPeriodEndWorkday', String(primaryPeriodEndWorkday));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get insights overall trend
 * @param {GenesysPKCEClient} client
 * @param {*} filterType
 * @param {*} filterId
 * @param {*} granularity
 * @param {*} comparativePeriodStartWorkday
 * @param {*} comparativePeriodEndWorkday
 * @param {*} primaryPeriodStartWorkday
 * @param {*} primaryPeriodEndWorkday
 * @param { signal?: AbortSignal } [options]
 */
export async function getGamificationInsightsGroupsTrendsAll(client, filterType, filterId, granularity, comparativePeriodStartWorkday, comparativePeriodEndWorkday, primaryPeriodStartWorkday, primaryPeriodEndWorkday, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/gamification/insights/groups/trends/all';

  const _query = new URLSearchParams();
  if (filterType !== undefined && filterType !== null) {
    _query.set('filterType', String(filterType));
  }
  if (filterId !== undefined && filterId !== null) {
    _query.set('filterId', String(filterId));
  }
  if (granularity !== undefined && granularity !== null) {
    _query.set('granularity', String(granularity));
  }
  if (comparativePeriodStartWorkday !== undefined && comparativePeriodStartWorkday !== null) {
    _query.set('comparativePeriodStartWorkday', String(comparativePeriodStartWorkday));
  }
  if (comparativePeriodEndWorkday !== undefined && comparativePeriodEndWorkday !== null) {
    _query.set('comparativePeriodEndWorkday', String(comparativePeriodEndWorkday));
  }
  if (primaryPeriodStartWorkday !== undefined && primaryPeriodStartWorkday !== null) {
    _query.set('primaryPeriodStartWorkday', String(primaryPeriodStartWorkday));
  }
  if (primaryPeriodEndWorkday !== undefined && primaryPeriodEndWorkday !== null) {
    _query.set('primaryPeriodEndWorkday', String(primaryPeriodEndWorkday));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Query managers in a profile during a period of time
 * @param {GenesysPKCEClient} client
 * @param {*} filterType
 * @param {*} filterId
 * @param {*} granularity
 * @param {*} startWorkday
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getGamificationInsightsManagers(client, filterType, filterId, granularity, startWorkday, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, signal } = options || {};
  const _path = '/api/v2/gamification/insights/managers';

  const _query = new URLSearchParams();
  if (filterType !== undefined && filterType !== null) {
    _query.set('filterType', String(filterType));
  }
  if (filterId !== undefined && filterId !== null) {
    _query.set('filterId', String(filterId));
  }
  if (granularity !== undefined && granularity !== null) {
    _query.set('granularity', String(granularity));
  }
  if (startWorkday !== undefined && startWorkday !== null) {
    _query.set('startWorkday', String(startWorkday));
  }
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
 * Query users in a profile during a period of time
 * @param {GenesysPKCEClient} client
 * @param {*} filterType
 * @param {*} filterId
 * @param {*} granularity
 * @param {*} startWorkday
 * @param { reportsTo?: *, signal?: AbortSignal } [options]
 */
export async function getGamificationInsightsMembers(client, filterType, filterId, granularity, startWorkday, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { reportsTo, signal } = options || {};
  const _path = '/api/v2/gamification/insights/members';

  const _query = new URLSearchParams();
  if (filterType !== undefined && filterType !== null) {
    _query.set('filterType', String(filterType));
  }
  if (filterId !== undefined && filterId !== null) {
    _query.set('filterId', String(filterId));
  }
  if (granularity !== undefined && granularity !== null) {
    _query.set('granularity', String(granularity));
  }
  if (startWorkday !== undefined && startWorkday !== null) {
    _query.set('startWorkday', String(startWorkday));
  }
  if (reportsTo !== undefined && reportsTo !== null) {
    _query.set('reportsTo', String(reportsTo));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get insights rankings
 * @param {GenesysPKCEClient} client
 * @param {*} filterType
 * @param {*} filterId
 * @param {*} granularity
 * @param {*} comparativePeriodStartWorkday
 * @param {*} primaryPeriodStartWorkday
 * @param {*} sortKey
 * @param { sortMetricId?: *, sectionSize?: *, userIds?: *, reportsTo?: *, signal?: AbortSignal } [options]
 */
export async function getGamificationInsightsRankings(client, filterType, filterId, granularity, comparativePeriodStartWorkday, primaryPeriodStartWorkday, sortKey, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { sortMetricId, sectionSize, userIds, reportsTo, signal } = options || {};
  const _path = '/api/v2/gamification/insights/rankings';

  const _query = new URLSearchParams();
  if (filterType !== undefined && filterType !== null) {
    _query.set('filterType', String(filterType));
  }
  if (filterId !== undefined && filterId !== null) {
    _query.set('filterId', String(filterId));
  }
  if (granularity !== undefined && granularity !== null) {
    _query.set('granularity', String(granularity));
  }
  if (comparativePeriodStartWorkday !== undefined && comparativePeriodStartWorkday !== null) {
    _query.set('comparativePeriodStartWorkday', String(comparativePeriodStartWorkday));
  }
  if (primaryPeriodStartWorkday !== undefined && primaryPeriodStartWorkday !== null) {
    _query.set('primaryPeriodStartWorkday', String(primaryPeriodStartWorkday));
  }
  if (sortKey !== undefined && sortKey !== null) {
    _query.set('sortKey', String(sortKey));
  }
  if (sortMetricId !== undefined && sortMetricId !== null) {
    _query.set('sortMetricId', String(sortMetricId));
  }
  if (sectionSize !== undefined && sectionSize !== null) {
    _query.set('sectionSize', String(sectionSize));
  }
  if (userIds !== undefined && userIds !== null) {
    _query.set('userIds', String(userIds));
  }
  if (reportsTo !== undefined && reportsTo !== null) {
    _query.set('reportsTo', String(reportsTo));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get insights user trend for the current user
 * @param {GenesysPKCEClient} client
 * @param {*} filterType
 * @param {*} filterId
 * @param {*} granularity
 * @param {*} comparativePeriodStartWorkday
 * @param {*} comparativePeriodEndWorkday
 * @param {*} primaryPeriodStartWorkday
 * @param {*} primaryPeriodEndWorkday
 * @param { signal?: AbortSignal } [options]
 */
export async function getGamificationInsightsTrends(client, filterType, filterId, granularity, comparativePeriodStartWorkday, comparativePeriodEndWorkday, primaryPeriodStartWorkday, primaryPeriodEndWorkday, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/gamification/insights/trends';

  const _query = new URLSearchParams();
  if (filterType !== undefined && filterType !== null) {
    _query.set('filterType', String(filterType));
  }
  if (filterId !== undefined && filterId !== null) {
    _query.set('filterId', String(filterId));
  }
  if (granularity !== undefined && granularity !== null) {
    _query.set('granularity', String(granularity));
  }
  if (comparativePeriodStartWorkday !== undefined && comparativePeriodStartWorkday !== null) {
    _query.set('comparativePeriodStartWorkday', String(comparativePeriodStartWorkday));
  }
  if (comparativePeriodEndWorkday !== undefined && comparativePeriodEndWorkday !== null) {
    _query.set('comparativePeriodEndWorkday', String(comparativePeriodEndWorkday));
  }
  if (primaryPeriodStartWorkday !== undefined && primaryPeriodStartWorkday !== null) {
    _query.set('primaryPeriodStartWorkday', String(primaryPeriodStartWorkday));
  }
  if (primaryPeriodEndWorkday !== undefined && primaryPeriodEndWorkday !== null) {
    _query.set('primaryPeriodEndWorkday', String(primaryPeriodEndWorkday));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get insights details for the user
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param {*} filterType
 * @param {*} filterId
 * @param {*} granularity
 * @param {*} comparativePeriodStartWorkday
 * @param {*} primaryPeriodStartWorkday
 * @param { signal?: AbortSignal } [options]
 */
export async function getGamificationInsightsUserDetails(client, userId, filterType, filterId, granularity, comparativePeriodStartWorkday, primaryPeriodStartWorkday, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/gamification/insights/users/{userId}/details';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const _query = new URLSearchParams();
  if (filterType !== undefined && filterType !== null) {
    _query.set('filterType', String(filterType));
  }
  if (filterId !== undefined && filterId !== null) {
    _query.set('filterId', String(filterId));
  }
  if (granularity !== undefined && granularity !== null) {
    _query.set('granularity', String(granularity));
  }
  if (comparativePeriodStartWorkday !== undefined && comparativePeriodStartWorkday !== null) {
    _query.set('comparativePeriodStartWorkday', String(comparativePeriodStartWorkday));
  }
  if (primaryPeriodStartWorkday !== undefined && primaryPeriodStartWorkday !== null) {
    _query.set('primaryPeriodStartWorkday', String(primaryPeriodStartWorkday));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get insights user trend for the user
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param {*} filterType
 * @param {*} filterId
 * @param {*} granularity
 * @param {*} comparativePeriodStartWorkday
 * @param {*} comparativePeriodEndWorkday
 * @param {*} primaryPeriodStartWorkday
 * @param {*} primaryPeriodEndWorkday
 * @param { signal?: AbortSignal } [options]
 */
export async function getGamificationInsightsUserTrends(client, userId, filterType, filterId, granularity, comparativePeriodStartWorkday, comparativePeriodEndWorkday, primaryPeriodStartWorkday, primaryPeriodEndWorkday, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/gamification/insights/users/{userId}/trends';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const _query = new URLSearchParams();
  if (filterType !== undefined && filterType !== null) {
    _query.set('filterType', String(filterType));
  }
  if (filterId !== undefined && filterId !== null) {
    _query.set('filterId', String(filterId));
  }
  if (granularity !== undefined && granularity !== null) {
    _query.set('granularity', String(granularity));
  }
  if (comparativePeriodStartWorkday !== undefined && comparativePeriodStartWorkday !== null) {
    _query.set('comparativePeriodStartWorkday', String(comparativePeriodStartWorkday));
  }
  if (comparativePeriodEndWorkday !== undefined && comparativePeriodEndWorkday !== null) {
    _query.set('comparativePeriodEndWorkday', String(comparativePeriodEndWorkday));
  }
  if (primaryPeriodStartWorkday !== undefined && primaryPeriodStartWorkday !== null) {
    _query.set('primaryPeriodStartWorkday', String(primaryPeriodStartWorkday));
  }
  if (primaryPeriodEndWorkday !== undefined && primaryPeriodEndWorkday !== null) {
    _query.set('primaryPeriodEndWorkday', String(primaryPeriodEndWorkday));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Leaderboard of the requesting user's division or performance profile
 * @param {GenesysPKCEClient} client
 * @param {*} startWorkday
 * @param {*} endWorkday
 * @param { metricId?: *, signal?: AbortSignal } [options]
 */
export async function getGamificationLeaderboard(client, startWorkday, endWorkday, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { metricId, signal } = options || {};
  const _path = '/api/v2/gamification/leaderboard';

  const _query = new URLSearchParams();
  if (startWorkday !== undefined && startWorkday !== null) {
    _query.set('startWorkday', String(startWorkday));
  }
  if (endWorkday !== undefined && endWorkday !== null) {
    _query.set('endWorkday', String(endWorkday));
  }
  if (metricId !== undefined && metricId !== null) {
    _query.set('metricId', String(metricId));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Leaderboard by filter type
 * @param {GenesysPKCEClient} client
 * @param {*} filterType
 * @param {*} filterId
 * @param {*} startWorkday
 * @param {*} endWorkday
 * @param { metricId?: *, signal?: AbortSignal } [options]
 */
export async function getGamificationLeaderboardAll(client, filterType, filterId, startWorkday, endWorkday, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { metricId, signal } = options || {};
  const _path = '/api/v2/gamification/leaderboard/all';

  const _query = new URLSearchParams();
  if (filterType !== undefined && filterType !== null) {
    _query.set('filterType', String(filterType));
  }
  if (filterId !== undefined && filterId !== null) {
    _query.set('filterId', String(filterId));
  }
  if (startWorkday !== undefined && startWorkday !== null) {
    _query.set('startWorkday', String(startWorkday));
  }
  if (endWorkday !== undefined && endWorkday !== null) {
    _query.set('endWorkday', String(endWorkday));
  }
  if (metricId !== undefined && metricId !== null) {
    _query.set('metricId', String(metricId));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Best Points by division or performance profile
 * @param {GenesysPKCEClient} client
 * @param {*} filterType
 * @param {*} filterId
 * @param { signal?: AbortSignal } [options]
 */
export async function getGamificationLeaderboardAllBestpoints(client, filterType, filterId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/gamification/leaderboard/all/bestpoints';

  const _query = new URLSearchParams();
  if (filterType !== undefined && filterType !== null) {
    _query.set('filterType', String(filterType));
  }
  if (filterId !== undefined && filterId !== null) {
    _query.set('filterId', String(filterId));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Best Points of the requesting user's current performance profile or division
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getGamificationLeaderboardBestpoints(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/gamification/leaderboard/bestpoints';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Metric definition by id
 * @param {GenesysPKCEClient} client
 * @param {*} metricDefinitionId
 * @param { signal?: AbortSignal } [options]
 */
export async function getGamificationMetricdefinition(client, metricDefinitionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/gamification/metricdefinitions/{metricDefinitionId}';
  _path = _path.replace('{' + 'metricDefinitionId' + '}', encodeURIComponent(String(metricDefinitionId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * All metric definitions
 * 
 * Retrieves the metric definitions and their corresponding default objectives used to create a gamified metric
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getGamificationMetricdefinitions(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/gamification/metricdefinitions';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Performance profile by id
 * @param {GenesysPKCEClient} client
 * @param {*} profileId
 * @param { signal?: AbortSignal } [options]
 */
export async function getGamificationProfile(client, profileId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/gamification/profiles/{profileId}';
  _path = _path.replace('{' + 'profileId' + '}', encodeURIComponent(String(profileId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Members of a given performance profile
 * @param {GenesysPKCEClient} client
 * @param {*} profileId
 * @param { signal?: AbortSignal } [options]
 */
export async function getGamificationProfileMembers(client, profileId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/gamification/profiles/{profileId}/members';
  _path = _path.replace('{' + 'profileId' + '}', encodeURIComponent(String(profileId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Performance profile gamified metric by id
 * @param {GenesysPKCEClient} client
 * @param {*} profileId
 * @param {*} metricId
 * @param { workday?: *, signal?: AbortSignal } [options]
 */
export async function getGamificationProfileMetric(client, profileId, metricId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { workday, signal } = options || {};
  let _path = '/api/v2/gamification/profiles/{profileId}/metrics/{metricId}';
  _path = _path.replace('{' + 'profileId' + '}', encodeURIComponent(String(profileId)));
  _path = _path.replace('{' + 'metricId' + '}', encodeURIComponent(String(metricId)));

  const _query = new URLSearchParams();
  if (workday !== undefined && workday !== null) {
    _query.set('workday', String(workday));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * All gamified metrics for a given performance profile
 * @param {GenesysPKCEClient} client
 * @param {*} profileId
 * @param { expand?: *, workday?: *, metricIds?: *, signal?: AbortSignal } [options]
 */
export async function getGamificationProfileMetrics(client, profileId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, workday, metricIds, signal } = options || {};
  let _path = '/api/v2/gamification/profiles/{profileId}/metrics';
  _path = _path.replace('{' + 'profileId' + '}', encodeURIComponent(String(profileId)));

  const _query = new URLSearchParams();
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }
  if (workday !== undefined && workday !== null) {
    _query.set('workday', String(workday));
  }
  if (metricIds !== undefined && metricIds !== null) {
    _query.set('metricIds', String(metricIds));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * All metrics for a given performance profile with objective details such as order and maxPoints
 * @param {GenesysPKCEClient} client
 * @param {*} profileId
 * @param { workday?: *, signal?: AbortSignal } [options]
 */
export async function getGamificationProfileMetricsObjectivedetails(client, profileId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { workday, signal } = options || {};
  let _path = '/api/v2/gamification/profiles/{profileId}/metrics/objectivedetails';
  _path = _path.replace('{' + 'profileId' + '}', encodeURIComponent(String(profileId)));

  const _query = new URLSearchParams();
  if (workday !== undefined && workday !== null) {
    _query.set('workday', String(workday));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * All performance profiles
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getGamificationProfiles(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/gamification/profiles';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Performance profile of a user
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param { workday?: *, signal?: AbortSignal } [options]
 */
export async function getGamificationProfilesUser(client, userId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { workday, signal } = options || {};
  let _path = '/api/v2/gamification/profiles/users/{userId}';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const _query = new URLSearchParams();
  if (workday !== undefined && workday !== null) {
    _query.set('workday', String(workday));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Performance profile of the requesting user
 * @param {GenesysPKCEClient} client
 * @param { workday?: *, signal?: AbortSignal } [options]
 */
export async function getGamificationProfilesUsersMe(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { workday, signal } = options || {};
  const _path = '/api/v2/gamification/profiles/users/me';

  const _query = new URLSearchParams();
  if (workday !== undefined && workday !== null) {
    _query.set('workday', String(workday));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Workday performance metrics of the requesting user
 * @param {GenesysPKCEClient} client
 * @param {*} workday
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getGamificationScorecards(client, workday, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  const _path = '/api/v2/gamification/scorecards';

  const _query = new URLSearchParams();
  if (workday !== undefined && workday !== null) {
    _query.set('workday', String(workday));
  }
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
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
 * Attendance status metrics of the requesting user
 * @param {GenesysPKCEClient} client
 * @param {*} startWorkday
 * @param {*} endWorkday
 * @param { signal?: AbortSignal } [options]
 */
export async function getGamificationScorecardsAttendance(client, startWorkday, endWorkday, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/gamification/scorecards/attendance';

  const _query = new URLSearchParams();
  if (startWorkday !== undefined && startWorkday !== null) {
    _query.set('startWorkday', String(startWorkday));
  }
  if (endWorkday !== undefined && endWorkday !== null) {
    _query.set('endWorkday', String(endWorkday));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Best points of the requesting user
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getGamificationScorecardsBestpoints(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/gamification/scorecards/bestpoints';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * All-time points of the requesting user
 * @param {GenesysPKCEClient} client
 * @param {*} endWorkday
 * @param { signal?: AbortSignal } [options]
 */
export async function getGamificationScorecardsPointsAlltime(client, endWorkday, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/gamification/scorecards/points/alltime';

  const _query = new URLSearchParams();
  if (endWorkday !== undefined && endWorkday !== null) {
    _query.set('endWorkday', String(endWorkday));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Average points of the requesting user's division or performance profile
 * @param {GenesysPKCEClient} client
 * @param {*} workday
 * @param { signal?: AbortSignal } [options]
 */
export async function getGamificationScorecardsPointsAverage(client, workday, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/gamification/scorecards/points/average';

  const _query = new URLSearchParams();
  if (workday !== undefined && workday !== null) {
    _query.set('workday', String(workday));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Points trends of the requesting user
 * @param {GenesysPKCEClient} client
 * @param {*} startWorkday
 * @param {*} endWorkday
 * @param { dayOfWeek?: *, signal?: AbortSignal } [options]
 */
export async function getGamificationScorecardsPointsTrends(client, startWorkday, endWorkday, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { dayOfWeek, signal } = options || {};
  const _path = '/api/v2/gamification/scorecards/points/trends';

  const _query = new URLSearchParams();
  if (startWorkday !== undefined && startWorkday !== null) {
    _query.set('startWorkday', String(startWorkday));
  }
  if (endWorkday !== undefined && endWorkday !== null) {
    _query.set('endWorkday', String(endWorkday));
  }
  if (dayOfWeek !== undefined && dayOfWeek !== null) {
    _query.set('dayOfWeek', String(dayOfWeek));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Average performance values trends by metric of a user
 * @param {GenesysPKCEClient} client
 * @param {*} profileId
 * @param {*} metricId
 * @param {*} userId
 * @param {*} startWorkday
 * @param {*} endWorkday
 * @param { referenceWorkday?: *, timeZone?: *, signal?: AbortSignal } [options]
 */
export async function getGamificationScorecardsProfileMetricUserValuesTrends(client, profileId, metricId, userId, startWorkday, endWorkday, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { referenceWorkday, timeZone, signal } = options || {};
  let _path = '/api/v2/gamification/scorecards/profiles/{profileId}/metrics/{metricId}/users/{userId}/values/trends';
  _path = _path.replace('{' + 'profileId' + '}', encodeURIComponent(String(profileId)));
  _path = _path.replace('{' + 'metricId' + '}', encodeURIComponent(String(metricId)));
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const _query = new URLSearchParams();
  if (startWorkday !== undefined && startWorkday !== null) {
    _query.set('startWorkday', String(startWorkday));
  }
  if (endWorkday !== undefined && endWorkday !== null) {
    _query.set('endWorkday', String(endWorkday));
  }
  if (referenceWorkday !== undefined && referenceWorkday !== null) {
    _query.set('referenceWorkday', String(referenceWorkday));
  }
  if (timeZone !== undefined && timeZone !== null) {
    _query.set('timeZone', String(timeZone));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Average performance values trends by metric of a division or a performance profile
 * @param {GenesysPKCEClient} client
 * @param {*} profileId
 * @param {*} metricId
 * @param {*} filterType
 * @param {*} startWorkday
 * @param {*} endWorkday
 * @param { filterId?: *, referenceWorkday?: *, timeZone?: *, signal?: AbortSignal } [options]
 */
export async function getGamificationScorecardsProfileMetricUsersValuesTrends(client, profileId, metricId, filterType, startWorkday, endWorkday, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { filterId, referenceWorkday, timeZone, signal } = options || {};
  let _path = '/api/v2/gamification/scorecards/profiles/{profileId}/metrics/{metricId}/users/values/trends';
  _path = _path.replace('{' + 'profileId' + '}', encodeURIComponent(String(profileId)));
  _path = _path.replace('{' + 'metricId' + '}', encodeURIComponent(String(metricId)));

  const _query = new URLSearchParams();
  if (filterType !== undefined && filterType !== null) {
    _query.set('filterType', String(filterType));
  }
  if (startWorkday !== undefined && startWorkday !== null) {
    _query.set('startWorkday', String(startWorkday));
  }
  if (endWorkday !== undefined && endWorkday !== null) {
    _query.set('endWorkday', String(endWorkday));
  }
  if (filterId !== undefined && filterId !== null) {
    _query.set('filterId', String(filterId));
  }
  if (referenceWorkday !== undefined && referenceWorkday !== null) {
    _query.set('referenceWorkday', String(referenceWorkday));
  }
  if (timeZone !== undefined && timeZone !== null) {
    _query.set('timeZone', String(timeZone));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Average performance values trends by metric of the requesting user
 * @param {GenesysPKCEClient} client
 * @param {*} profileId
 * @param {*} metricId
 * @param {*} startWorkday
 * @param {*} endWorkday
 * @param { filterType?: *, referenceWorkday?: *, timeZone?: *, signal?: AbortSignal } [options]
 */
export async function getGamificationScorecardsProfileMetricValuesTrends(client, profileId, metricId, startWorkday, endWorkday, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { filterType, referenceWorkday, timeZone, signal } = options || {};
  let _path = '/api/v2/gamification/scorecards/profiles/{profileId}/metrics/{metricId}/values/trends';
  _path = _path.replace('{' + 'profileId' + '}', encodeURIComponent(String(profileId)));
  _path = _path.replace('{' + 'metricId' + '}', encodeURIComponent(String(metricId)));

  const _query = new URLSearchParams();
  if (startWorkday !== undefined && startWorkday !== null) {
    _query.set('startWorkday', String(startWorkday));
  }
  if (endWorkday !== undefined && endWorkday !== null) {
    _query.set('endWorkday', String(endWorkday));
  }
  if (filterType !== undefined && filterType !== null) {
    _query.set('filterType', String(filterType));
  }
  if (referenceWorkday !== undefined && referenceWorkday !== null) {
    _query.set('referenceWorkday', String(referenceWorkday));
  }
  if (timeZone !== undefined && timeZone !== null) {
    _query.set('timeZone', String(timeZone));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Workday performance metrics for a user
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param {*} workday
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getGamificationScorecardsUser(client, userId, workday, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/gamification/scorecards/users/{userId}';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const _query = new URLSearchParams();
  if (workday !== undefined && workday !== null) {
    _query.set('workday', String(workday));
  }
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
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
 * Attendance status metrics for a user
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param {*} startWorkday
 * @param {*} endWorkday
 * @param { signal?: AbortSignal } [options]
 */
export async function getGamificationScorecardsUserAttendance(client, userId, startWorkday, endWorkday, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/gamification/scorecards/users/{userId}/attendance';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const _query = new URLSearchParams();
  if (startWorkday !== undefined && startWorkday !== null) {
    _query.set('startWorkday', String(startWorkday));
  }
  if (endWorkday !== undefined && endWorkday !== null) {
    _query.set('endWorkday', String(endWorkday));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Best points of a user
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param { signal?: AbortSignal } [options]
 */
export async function getGamificationScorecardsUserBestpoints(client, userId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/gamification/scorecards/users/{userId}/bestpoints';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * All-time points for a user
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param {*} endWorkday
 * @param { signal?: AbortSignal } [options]
 */
export async function getGamificationScorecardsUserPointsAlltime(client, userId, endWorkday, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/gamification/scorecards/users/{userId}/points/alltime';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const _query = new URLSearchParams();
  if (endWorkday !== undefined && endWorkday !== null) {
    _query.set('endWorkday', String(endWorkday));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Points trend for a user
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param {*} startWorkday
 * @param {*} endWorkday
 * @param { dayOfWeek?: *, signal?: AbortSignal } [options]
 */
export async function getGamificationScorecardsUserPointsTrends(client, userId, startWorkday, endWorkday, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { dayOfWeek, signal } = options || {};
  let _path = '/api/v2/gamification/scorecards/users/{userId}/points/trends';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const _query = new URLSearchParams();
  if (startWorkday !== undefined && startWorkday !== null) {
    _query.set('startWorkday', String(startWorkday));
  }
  if (endWorkday !== undefined && endWorkday !== null) {
    _query.set('endWorkday', String(endWorkday));
  }
  if (dayOfWeek !== undefined && dayOfWeek !== null) {
    _query.set('dayOfWeek', String(dayOfWeek));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Values trends of a user
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param {*} startWorkday
 * @param {*} endWorkday
 * @param { timeZone?: *, signal?: AbortSignal } [options]
 */
export async function getGamificationScorecardsUserValuesTrends(client, userId, startWorkday, endWorkday, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { timeZone, signal } = options || {};
  let _path = '/api/v2/gamification/scorecards/users/{userId}/values/trends';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const _query = new URLSearchParams();
  if (startWorkday !== undefined && startWorkday !== null) {
    _query.set('startWorkday', String(startWorkday));
  }
  if (endWorkday !== undefined && endWorkday !== null) {
    _query.set('endWorkday', String(endWorkday));
  }
  if (timeZone !== undefined && timeZone !== null) {
    _query.set('timeZone', String(timeZone));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Workday average points by target group
 * @param {GenesysPKCEClient} client
 * @param {*} filterType
 * @param {*} filterId
 * @param {*} workday
 * @param { signal?: AbortSignal } [options]
 */
export async function getGamificationScorecardsUsersPointsAverage(client, filterType, filterId, workday, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/gamification/scorecards/users/points/average';

  const _query = new URLSearchParams();
  if (filterType !== undefined && filterType !== null) {
    _query.set('filterType', String(filterType));
  }
  if (filterId !== undefined && filterId !== null) {
    _query.set('filterId', String(filterId));
  }
  if (workday !== undefined && workday !== null) {
    _query.set('workday', String(workday));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Workday average values by target group
 * @param {GenesysPKCEClient} client
 * @param {*} filterType
 * @param {*} filterId
 * @param {*} workday
 * @param { timeZone?: *, signal?: AbortSignal } [options]
 */
export async function getGamificationScorecardsUsersValuesAverage(client, filterType, filterId, workday, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { timeZone, signal } = options || {};
  const _path = '/api/v2/gamification/scorecards/users/values/average';

  const _query = new URLSearchParams();
  if (filterType !== undefined && filterType !== null) {
    _query.set('filterType', String(filterType));
  }
  if (filterId !== undefined && filterId !== null) {
    _query.set('filterId', String(filterId));
  }
  if (workday !== undefined && workday !== null) {
    _query.set('workday', String(workday));
  }
  if (timeZone !== undefined && timeZone !== null) {
    _query.set('timeZone', String(timeZone));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Values trend by target group
 * @param {GenesysPKCEClient} client
 * @param {*} filterType
 * @param {*} filterId
 * @param {*} startWorkday
 * @param {*} endWorkday
 * @param { timeZone?: *, signal?: AbortSignal } [options]
 */
export async function getGamificationScorecardsUsersValuesTrends(client, filterType, filterId, startWorkday, endWorkday, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { timeZone, signal } = options || {};
  const _path = '/api/v2/gamification/scorecards/users/values/trends';

  const _query = new URLSearchParams();
  if (filterType !== undefined && filterType !== null) {
    _query.set('filterType', String(filterType));
  }
  if (filterId !== undefined && filterId !== null) {
    _query.set('filterId', String(filterId));
  }
  if (startWorkday !== undefined && startWorkday !== null) {
    _query.set('startWorkday', String(startWorkday));
  }
  if (endWorkday !== undefined && endWorkday !== null) {
    _query.set('endWorkday', String(endWorkday));
  }
  if (timeZone !== undefined && timeZone !== null) {
    _query.set('timeZone', String(timeZone));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Average values of the requesting user's division or performance profile
 * @param {GenesysPKCEClient} client
 * @param {*} workday
 * @param { timeZone?: *, signal?: AbortSignal } [options]
 */
export async function getGamificationScorecardsValuesAverage(client, workday, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { timeZone, signal } = options || {};
  const _path = '/api/v2/gamification/scorecards/values/average';

  const _query = new URLSearchParams();
  if (workday !== undefined && workday !== null) {
    _query.set('workday', String(workday));
  }
  if (timeZone !== undefined && timeZone !== null) {
    _query.set('timeZone', String(timeZone));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Values trends of the requesting user or group
 * @param {GenesysPKCEClient} client
 * @param {*} startWorkday
 * @param {*} endWorkday
 * @param { filterType?: *, referenceWorkday?: *, timeZone?: *, signal?: AbortSignal } [options]
 */
export async function getGamificationScorecardsValuesTrends(client, startWorkday, endWorkday, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { filterType, referenceWorkday, timeZone, signal } = options || {};
  const _path = '/api/v2/gamification/scorecards/values/trends';

  const _query = new URLSearchParams();
  if (startWorkday !== undefined && startWorkday !== null) {
    _query.set('startWorkday', String(startWorkday));
  }
  if (endWorkday !== undefined && endWorkday !== null) {
    _query.set('endWorkday', String(endWorkday));
  }
  if (filterType !== undefined && filterType !== null) {
    _query.set('filterType', String(filterType));
  }
  if (referenceWorkday !== undefined && referenceWorkday !== null) {
    _query.set('referenceWorkday', String(referenceWorkday));
  }
  if (timeZone !== undefined && timeZone !== null) {
    _query.set('timeZone', String(timeZone));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gamification activation status
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getGamificationStatus(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/gamification/status';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Objective template by id
 * @param {GenesysPKCEClient} client
 * @param {*} templateId
 * @param { signal?: AbortSignal } [options]
 */
export async function getGamificationTemplate(client, templateId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/gamification/templates/{templateId}';
  _path = _path.replace('{' + 'templateId' + '}', encodeURIComponent(String(templateId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * All objective templates
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getGamificationTemplates(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/gamification/templates';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Update External Metric Definition
 * @param {GenesysPKCEClient} client
 * @param {*} metricId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchEmployeeperformanceExternalmetricsDefinition(client, metricId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/employeeperformance/externalmetrics/definitions/{metricId}';
  _path = _path.replace('{' + 'metricId' + '}', encodeURIComponent(String(metricId)));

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
 * Finalize a Contest by Id
 * @param {GenesysPKCEClient} client
 * @param {*} contestId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchGamificationContest(client, contestId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/gamification/contests/{contestId}';
  _path = _path.replace('{' + 'contestId' + '}', encodeURIComponent(String(contestId)));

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
 * Write External Metric Data
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postEmployeeperformanceExternalmetricsData(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/employeeperformance/externalmetrics/data';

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
 * Create External Metric Definition
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postEmployeeperformanceExternalmetricsDefinitions(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/employeeperformance/externalmetrics/definitions';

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
 * Creates a Contest
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postGamificationContests(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/gamification/contests';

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
 * Generates pre-signed URL to upload a prize image for gamification contests
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postGamificationContestsUploadsPrizeimages(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/gamification/contests/uploads/prizeimages';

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
 * Activate a performance profile
 * @param {GenesysPKCEClient} client
 * @param {*} profileId
 * @param { signal?: AbortSignal } [options]
 */
export async function postGamificationProfileActivate(client, profileId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/gamification/profiles/{profileId}/activate';
  _path = _path.replace('{' + 'profileId' + '}', encodeURIComponent(String(profileId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Deactivate a performance profile
 * @param {GenesysPKCEClient} client
 * @param {*} profileId
 * @param { signal?: AbortSignal } [options]
 */
export async function postGamificationProfileDeactivate(client, profileId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/gamification/profiles/{profileId}/deactivate';
  _path = _path.replace('{' + 'profileId' + '}', encodeURIComponent(String(profileId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Assign members to a given performance profile
 * @param {GenesysPKCEClient} client
 * @param {*} profileId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postGamificationProfileMembers(client, profileId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/gamification/profiles/{profileId}/members';
  _path = _path.replace('{' + 'profileId' + '}', encodeURIComponent(String(profileId)));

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
 * Validate member assignment
 * @param {GenesysPKCEClient} client
 * @param {*} profileId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postGamificationProfileMembersValidate(client, profileId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/gamification/profiles/{profileId}/members/validate';
  _path = _path.replace('{' + 'profileId' + '}', encodeURIComponent(String(profileId)));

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
 * Creates a linked metric
 * @param {GenesysPKCEClient} client
 * @param {*} sourceProfileId
 * @param {*} sourceMetricId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postGamificationProfileMetricLink(client, sourceProfileId, sourceMetricId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/gamification/profiles/{sourceProfileId}/metrics/{sourceMetricId}/link';
  _path = _path.replace('{' + 'sourceProfileId' + '}', encodeURIComponent(String(sourceProfileId)));
  _path = _path.replace('{' + 'sourceMetricId' + '}', encodeURIComponent(String(sourceMetricId)));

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
 * Creates a gamified metric with a given metric definition and metric objective under in a performance profile
 * @param {GenesysPKCEClient} client
 * @param {*} profileId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postGamificationProfileMetrics(client, profileId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/gamification/profiles/{profileId}/metrics';
  _path = _path.replace('{' + 'profileId' + '}', encodeURIComponent(String(profileId)));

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
 * Create a new custom performance profile
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { copyMetrics?: *, signal?: AbortSignal } [options]
 */
export async function postGamificationProfiles(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { copyMetrics, signal } = options || {};
  const _path = '/api/v2/gamification/profiles';

  const _query = new URLSearchParams();
  if (copyMetrics !== undefined && copyMetrics !== null) {
    _query.set('copyMetrics', String(copyMetrics));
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
 * Query performance profiles in date range for a user
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postGamificationProfilesUserQuery(client, userId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/gamification/profiles/users/{userId}/query';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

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
 * Query performance profiles in date range for the current user
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postGamificationProfilesUsersMeQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/gamification/profiles/users/me/query';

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
 * Update a Contest by Id
 * @param {GenesysPKCEClient} client
 * @param {*} contestId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putGamificationContest(client, contestId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/gamification/contests/{contestId}';
  _path = _path.replace('{' + 'contestId' + '}', encodeURIComponent(String(contestId)));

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
 * Updates a performance profile
 * @param {GenesysPKCEClient} client
 * @param {*} profileId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putGamificationProfile(client, profileId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/gamification/profiles/{profileId}';
  _path = _path.replace('{' + 'profileId' + '}', encodeURIComponent(String(profileId)));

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
 * Updates a metric in performance profile
 * @param {GenesysPKCEClient} client
 * @param {*} profileId
 * @param {*} metricId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putGamificationProfileMetric(client, profileId, metricId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/gamification/profiles/{profileId}/metrics/{metricId}';
  _path = _path.replace('{' + 'profileId' + '}', encodeURIComponent(String(profileId)));
  _path = _path.replace('{' + 'metricId' + '}', encodeURIComponent(String(metricId)));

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
 * Update gamification activation status
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putGamificationStatus(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/gamification/status';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

