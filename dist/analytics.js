import { GenesysPKCEClient } from './client.js';

/**
 * Delete/cancel an async request for action aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteAnalyticsActionsAggregatesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/actions/aggregates/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete/cancel an async request for agent copilot aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteAnalyticsAgentcopilotsAggregatesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/agentcopilots/aggregates/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete/cancel an async request for agentic virtual agent aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteAnalyticsAgenticvirtualagentsAggregatesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/agenticvirtualagents/aggregates/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete/cancel an async request for bot aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteAnalyticsBotsAggregatesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/bots/aggregates/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete/cancel an async request for case management aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteAnalyticsCasemanagementAggregatesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/casemanagement/aggregates/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete/cancel an async request for conversation aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteAnalyticsConversationsAggregatesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/conversations/aggregates/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete/cancel an async details job
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteAnalyticsConversationsDetailsJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/conversations/details/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete/cancel an async request for copilot aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteAnalyticsCopilotsAggregatesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/copilots/aggregates/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete/cancel an async request for evaluation aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteAnalyticsEvaluationsAggregatesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/evaluations/aggregates/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete/cancel an async request for flow execution aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteAnalyticsFlowexecutionsAggregatesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/flowexecutions/aggregates/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete/cancel an async request for flow aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteAnalyticsFlowsAggregatesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/flows/aggregates/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete/cancel an async request for journey aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteAnalyticsJourneysAggregatesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/journeys/aggregates/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete/cancel an async request for knowledge aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteAnalyticsKnowledgeAggregatesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/knowledge/aggregates/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete/cancel an async request for KPI attribution aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteAnalyticsKpiattributionsAggregatesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/kpiattributions/aggregates/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete/cancel an async request for resolution aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteAnalyticsResolutionsAggregatesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/resolutions/aggregates/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete/cancel an async request for summary aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteAnalyticsSummariesAggregatesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/summaries/aggregates/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete/cancel an async request for survey aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteAnalyticsSurveysAggregatesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/surveys/aggregates/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete/cancel an async request for task management aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteAnalyticsTaskmanagementAggregatesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/taskmanagement/aggregates/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete/cancel an async request for transcript aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteAnalyticsTranscriptsAggregatesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/transcripts/aggregates/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete/cancel an async request for user aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteAnalyticsUsersAggregatesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/users/aggregates/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete/cancel an async request
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteAnalyticsUsersDetailsJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/users/details/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get status for async query for action aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getAnalyticsActionsAggregatesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/actions/aggregates/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetch a page of results for an async aggregates query
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { cursor?: *, signal?: AbortSignal } [options]
 */
export async function getAnalyticsActionsAggregatesJobResults(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { cursor, signal } = options || {};
  let path = '/api/v2/analytics/actions/aggregates/jobs/{jobId}/results';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();
  if (cursor !== undefined && cursor !== null) {
    query.set('cursor', String(cursor));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get an agent and their active sessions by user ID
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param { signal?: AbortSignal } [options]
 */
export async function getAnalyticsAgentStatus(client, userId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/agents/{userId}/status';
  path = path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get status for async query for agent copilot aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getAnalyticsAgentcopilotsAggregatesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/agentcopilots/aggregates/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetch a page of results for an async aggregates query
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { cursor?: *, signal?: AbortSignal } [options]
 */
export async function getAnalyticsAgentcopilotsAggregatesJobResults(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { cursor, signal } = options || {};
  let path = '/api/v2/analytics/agentcopilots/aggregates/jobs/{jobId}/results';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();
  if (cursor !== undefined && cursor !== null) {
    query.set('cursor', String(cursor));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get status for async query for agentic virtual agent aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getAnalyticsAgenticvirtualagentsAggregatesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/agenticvirtualagents/aggregates/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetch a page of results for an async agentic virtual agent aggregates query
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { cursor?: *, signal?: AbortSignal } [options]
 */
export async function getAnalyticsAgenticvirtualagentsAggregatesJobResults(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { cursor, signal } = options || {};
  let path = '/api/v2/analytics/agenticvirtualagents/aggregates/jobs/{jobId}/results';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();
  if (cursor !== undefined && cursor !== null) {
    query.set('cursor', String(cursor));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get Reporting Turns (division aware).
 * 
 * Returns the reporting turns for the specified flow, filtered by the clients divisions and grouped by session, in reverse chronological order from the date the session was created, with the reporting turns from the most recent session appearing at the start of the list. It is expected that the client will URL encode the request URI once only. For pagination, clients should keep sending requests using the value of 'nextUri' in the response, until it's no longer present, only then have all items have been returned. The 'nextUri' value in the response is already URL encoded (so it doesn't need to be encoded again). Note: resources returned by this endpoint are not persisted indefinitely, as they are deleted after approximately, but not before, 10 days.
 * @param {GenesysPKCEClient} client
 * @param {*} botFlowId
 * @param { after?: *, pageSize?: *, interval?: *, actionId?: *, sessionId?: *, language?: *, askActionResults?: *, signal?: AbortSignal } [options]
 */
export async function getAnalyticsBotflowDivisionsReportingturns(client, botFlowId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { after, pageSize, interval, actionId, sessionId, language, askActionResults, signal } = options || {};
  let path = '/api/v2/analytics/botflows/{botFlowId}/divisions/reportingturns';
  path = path.replace('{' + 'botFlowId' + '}', encodeURIComponent(String(botFlowId)));

  const query = new URLSearchParams();
  if (after !== undefined && after !== null) {
    query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (interval !== undefined && interval !== null) {
    query.set('interval', String(interval));
  }
  if (actionId !== undefined && actionId !== null) {
    query.set('actionId', String(actionId));
  }
  if (sessionId !== undefined && sessionId !== null) {
    query.set('sessionId', String(sessionId));
  }
  if (language !== undefined && language !== null) {
    query.set('language', String(language));
  }
  if (askActionResults !== undefined && askActionResults !== null) {
    query.set('askActionResults', String(askActionResults));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get Reporting Turns.
 * 
 * Deprecated: Please use GET /analytics/botflows/{botFlowId}/divisions/reportingturns instead. Returns the reporting turns grouped by session, in reverse chronological order from the date the session was created, with the reporting turns from the most recent session appearing at the start of the list. It is expected that the client will URL encode the request URI once only. For pagination, clients should keep sending requests using the value of 'nextUri' in the response, until it's no longer present, only then have all items have been returned. The 'nextUri' value in the response is already URL encoded (so it doesn't need to be encoded again). Note: resources returned by this endpoint are not persisted indefinitely, as they are deleted after approximately, but not before, 10 days.
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} botFlowId
 * @param { after?: *, pageSize?: *, interval?: *, actionId?: *, sessionId?: *, language?: *, askActionResults?: *, signal?: AbortSignal } [options]
 */
export async function getAnalyticsBotflowReportingturns(client, botFlowId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { after, pageSize, interval, actionId, sessionId, language, askActionResults, signal } = options || {};
  let path = '/api/v2/analytics/botflows/{botFlowId}/reportingturns';
  path = path.replace('{' + 'botFlowId' + '}', encodeURIComponent(String(botFlowId)));

  const query = new URLSearchParams();
  if (after !== undefined && after !== null) {
    query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (interval !== undefined && interval !== null) {
    query.set('interval', String(interval));
  }
  if (actionId !== undefined && actionId !== null) {
    query.set('actionId', String(actionId));
  }
  if (sessionId !== undefined && sessionId !== null) {
    query.set('sessionId', String(sessionId));
  }
  if (language !== undefined && language !== null) {
    query.set('language', String(language));
  }
  if (askActionResults !== undefined && askActionResults !== null) {
    query.set('askActionResults', String(askActionResults));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get Bot Flow Sessions.
 * 
 * Returns the bot flow sessions in reverse chronological order from the date they were created. It is expected that the client will URL encode the request URI once only. For pagination, clients should keep sending requests using the value of 'nextUri' in the response, until it's no longer present, only then have all items have been returned. The 'nextUri' value in the response is already URL encoded (so it doesn't need to be encoded again). Note: resources returned by this endpoint are not persisted indefinitely, as they are deleted after approximately, but not before, 10 days.
 * @param {GenesysPKCEClient} client
 * @param {*} botFlowId
 * @param { after?: *, pageSize?: *, interval?: *, botResultCategories?: *, endLanguage?: *, signal?: AbortSignal } [options]
 */
export async function getAnalyticsBotflowSessions(client, botFlowId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { after, pageSize, interval, botResultCategories, endLanguage, signal } = options || {};
  let path = '/api/v2/analytics/botflows/{botFlowId}/sessions';
  path = path.replace('{' + 'botFlowId' + '}', encodeURIComponent(String(botFlowId)));

  const query = new URLSearchParams();
  if (after !== undefined && after !== null) {
    query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (interval !== undefined && interval !== null) {
    query.set('interval', String(interval));
  }
  if (botResultCategories !== undefined && botResultCategories !== null) {
    query.set('botResultCategories', String(botResultCategories));
  }
  if (endLanguage !== undefined && endLanguage !== null) {
    query.set('endLanguage', String(endLanguage));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get status for async query for bot aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getAnalyticsBotsAggregatesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/bots/aggregates/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetch a page of results for an async aggregates query
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { cursor?: *, signal?: AbortSignal } [options]
 */
export async function getAnalyticsBotsAggregatesJobResults(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { cursor, signal } = options || {};
  let path = '/api/v2/analytics/bots/aggregates/jobs/{jobId}/results';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();
  if (cursor !== undefined && cursor !== null) {
    query.set('cursor', String(cursor));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get status for async query for case management aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getAnalyticsCasemanagementAggregatesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/casemanagement/aggregates/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetch a page of results for an async case management query
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { cursor?: *, signal?: AbortSignal } [options]
 */
export async function getAnalyticsCasemanagementAggregatesJobResults(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { cursor, signal } = options || {};
  let path = '/api/v2/analytics/casemanagement/aggregates/jobs/{jobId}/results';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();
  if (cursor !== undefined && cursor !== null) {
    query.set('cursor', String(cursor));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get a conversation by id
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getAnalyticsConversationDetails(client, conversationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/conversations/{conversationId}/details';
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
 * Get status for async query for conversation aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getAnalyticsConversationsAggregatesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/conversations/aggregates/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetch a page of results for an async aggregates query
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { cursor?: *, signal?: AbortSignal } [options]
 */
export async function getAnalyticsConversationsAggregatesJobResults(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { cursor, signal } = options || {};
  let path = '/api/v2/analytics/conversations/aggregates/jobs/{jobId}/results';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();
  if (cursor !== undefined && cursor !== null) {
    query.set('cursor', String(cursor));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Gets multiple conversations by id
 * @param {GenesysPKCEClient} client
 * @param { id?: *, signal?: AbortSignal } [options]
 */
export async function getAnalyticsConversationsDetails(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { id, signal } = options || {};
  const path = '/api/v2/analytics/conversations/details';

  const query = new URLSearchParams();
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) query.append('id', String(item));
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
 * Get status for async query for conversation details
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getAnalyticsConversationsDetailsJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/conversations/details/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetch a page of results for an async details job
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { cursor?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getAnalyticsConversationsDetailsJobResults(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { cursor, pageSize, signal } = options || {};
  let path = '/api/v2/analytics/conversations/details/jobs/{jobId}/results';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();
  if (cursor !== undefined && cursor !== null) {
    query.set('cursor', String(cursor));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Lookup the datalake availability date and time
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getAnalyticsConversationsDetailsJobsAvailability(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/conversations/details/jobs/availability';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get status for async query for copilot aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getAnalyticsCopilotsAggregatesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/copilots/aggregates/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetch a page of results for an async aggregates query
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { cursor?: *, signal?: AbortSignal } [options]
 */
export async function getAnalyticsCopilotsAggregatesJobResults(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { cursor, signal } = options || {};
  let path = '/api/v2/analytics/copilots/aggregates/jobs/{jobId}/results';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();
  if (cursor !== undefined && cursor !== null) {
    query.set('cursor', String(cursor));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get analytics data warehouse file download
 * @param {GenesysPKCEClient} client
 * @param {*} downloadId
 * @param { signal?: AbortSignal } [options]
 */
export async function getAnalyticsDataextractionDownload(client, downloadId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/dataextraction/downloads/{downloadId}';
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
 * Get metadata on files available for extraction
 * @param {GenesysPKCEClient} client
 * @param { before?: *, after?: *, pageSize?: *, dataSchema?: *, dateStart?: *, dateEnd?: *, signal?: AbortSignal } [options]
 */
export async function getAnalyticsDataextractionDownloadsMetadata(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { before, after, pageSize, dataSchema, dateStart, dateEnd, signal } = options || {};
  const path = '/api/v2/analytics/dataextraction/downloads/metadata';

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
  if (dataSchema !== undefined && dataSchema !== null) {
    query.set('dataSchema', String(dataSchema));
  }
  if (dateStart !== undefined && dateStart !== null) {
    query.set('dateStart', String(dateStart));
  }
  if (dateEnd !== undefined && dateEnd !== null) {
    query.set('dateEnd', String(dateEnd));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get analytics data retention setting
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getAnalyticsDataretentionSettings(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/dataretention/settings';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get status for async query for evaluation aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getAnalyticsEvaluationsAggregatesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/evaluations/aggregates/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetch a page of results for an async aggregates query
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { cursor?: *, signal?: AbortSignal } [options]
 */
export async function getAnalyticsEvaluationsAggregatesJobResults(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { cursor, signal } = options || {};
  let path = '/api/v2/analytics/evaluations/aggregates/jobs/{jobId}/results';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();
  if (cursor !== undefined && cursor !== null) {
    query.set('cursor', String(cursor));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get status for async query for flow execution aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getAnalyticsFlowexecutionsAggregatesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/flowexecutions/aggregates/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetch a page of results for an async aggregates query
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { cursor?: *, signal?: AbortSignal } [options]
 */
export async function getAnalyticsFlowexecutionsAggregatesJobResults(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { cursor, signal } = options || {};
  let path = '/api/v2/analytics/flowexecutions/aggregates/jobs/{jobId}/results';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();
  if (cursor !== undefined && cursor !== null) {
    query.set('cursor', String(cursor));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get status for async query for Flow aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getAnalyticsFlowsAggregatesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/flows/aggregates/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetch a page of results for an async aggregates query
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { cursor?: *, signal?: AbortSignal } [options]
 */
export async function getAnalyticsFlowsAggregatesJobResults(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { cursor, signal } = options || {};
  let path = '/api/v2/analytics/flows/aggregates/jobs/{jobId}/results';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();
  if (cursor !== undefined && cursor !== null) {
    query.set('cursor', String(cursor));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get status for async query for journey aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getAnalyticsJourneysAggregatesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/journeys/aggregates/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetch a page of results for an async aggregates query
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { cursor?: *, signal?: AbortSignal } [options]
 */
export async function getAnalyticsJourneysAggregatesJobResults(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { cursor, signal } = options || {};
  let path = '/api/v2/analytics/journeys/aggregates/jobs/{jobId}/results';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();
  if (cursor !== undefined && cursor !== null) {
    query.set('cursor', String(cursor));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get status for async query for knowledge aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getAnalyticsKnowledgeAggregatesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/knowledge/aggregates/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetch a page of results for an async aggregates query
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { cursor?: *, signal?: AbortSignal } [options]
 */
export async function getAnalyticsKnowledgeAggregatesJobResults(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { cursor, signal } = options || {};
  let path = '/api/v2/analytics/knowledge/aggregates/jobs/{jobId}/results';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();
  if (cursor !== undefined && cursor !== null) {
    query.set('cursor', String(cursor));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get status for async query for KPI attribution aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getAnalyticsKpiattributionsAggregatesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/kpiattributions/aggregates/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetch a page of results for an async KPI attribution aggregates query
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { cursor?: *, signal?: AbortSignal } [options]
 */
export async function getAnalyticsKpiattributionsAggregatesJobResults(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { cursor, signal } = options || {};
  let path = '/api/v2/analytics/kpiattributions/aggregates/jobs/{jobId}/results';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();
  if (cursor !== undefined && cursor !== null) {
    query.set('cursor', String(cursor));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get dashboards summary for a user
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param { signal?: AbortSignal } [options]
 */
export async function getAnalyticsReportingDashboardsUser(client, userId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/reporting/dashboards/users/{userId}';
  path = path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get dashboards summary for users in a org
 * @param {GenesysPKCEClient} client
 * @param { sortBy?: *, pageNumber?: *, pageSize?: *, id?: *, state?: *, deletedOnly?: *, signal?: AbortSignal } [options]
 */
export async function getAnalyticsReportingDashboardsUsers(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { sortBy, pageNumber, pageSize, id, state, deletedOnly, signal } = options || {};
  const path = '/api/v2/analytics/reporting/dashboards/users';

  const query = new URLSearchParams();
  if (sortBy !== undefined && sortBy !== null) {
    query.set('sortBy', String(sortBy));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) query.append('id', String(item));
    }
  }
  if (state !== undefined && state !== null) {
    query.set('state', String(state));
  }
  if (deletedOnly !== undefined && deletedOnly !== null) {
    query.set('deletedOnly', String(deletedOnly));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetches all pages for getAnalyticsReportingDashboardsUsers and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { sortBy?: *, pageNumber?: *, pageSize?: *, id?: *, state?: *, deletedOnly?: *, signal?: AbortSignal } [options]
 */
export async function getAnalyticsReportingDashboardsUsersAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getAnalyticsReportingDashboardsUsers(client, nextOpts);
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
 * Get all view export requests for a user
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getAnalyticsReportingExports(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, signal } = options || {};
  const path = '/api/v2/analytics/reporting/exports';

  const query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetches all pages for getAnalyticsReportingExports and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getAnalyticsReportingExportsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getAnalyticsReportingExports(client, nextOpts);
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
 * Get all export metadata
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getAnalyticsReportingExportsMetadata(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/reporting/exports/metadata';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get AnalyticsReportingSettings for an organization
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getAnalyticsReportingSettings(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/reporting/settings';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get list of dashboard configurations
 * @param {GenesysPKCEClient} client
 * @param {*} dashboardType
 * @param {*} dashboardAccessFilter
 * @param { name?: *, dashboardState?: *, sortBy?: *, pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getAnalyticsReportingSettingsDashboardsQuery(client, dashboardType, dashboardAccessFilter, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { name, dashboardState, sortBy, pageNumber, pageSize, signal } = options || {};
  const path = '/api/v2/analytics/reporting/settings/dashboards/query';

  const query = new URLSearchParams();
  if (dashboardType !== undefined && dashboardType !== null) {
    query.set('dashboardType', String(dashboardType));
  }
  if (dashboardAccessFilter !== undefined && dashboardAccessFilter !== null) {
    query.set('dashboardAccessFilter', String(dashboardAccessFilter));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (dashboardState !== undefined && dashboardState !== null) {
    query.set('dashboardState', String(dashboardState));
  }
  if (sortBy !== undefined && sortBy !== null) {
    query.set('sortBy', String(sortBy));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetches all pages for getAnalyticsReportingSettingsDashboardsQuery and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} dashboardType
 * @param {*} dashboardAccessFilter
 * @param { name?: *, dashboardState?: *, sortBy?: *, pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getAnalyticsReportingSettingsDashboardsQueryAllPages(client, dashboardType, dashboardAccessFilter, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getAnalyticsReportingSettingsDashboardsQuery(client, dashboardType, dashboardAccessFilter, nextOpts);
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
 * Get list of dashboards for an user
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param { sortBy?: *, pageNumber?: *, pageSize?: *, publicOnly?: *, favoriteOnly?: *, deletedOnly?: *, name?: *, signal?: AbortSignal } [options]
 */
export async function getAnalyticsReportingSettingsUserDashboards(client, userId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { sortBy, pageNumber, pageSize, publicOnly, favoriteOnly, deletedOnly, name, signal } = options || {};
  let path = '/api/v2/analytics/reporting/settings/users/{userId}/dashboards';
  path = path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const query = new URLSearchParams();
  if (sortBy !== undefined && sortBy !== null) {
    query.set('sortBy', String(sortBy));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (publicOnly !== undefined && publicOnly !== null) {
    query.set('publicOnly', String(publicOnly));
  }
  if (favoriteOnly !== undefined && favoriteOnly !== null) {
    query.set('favoriteOnly', String(favoriteOnly));
  }
  if (deletedOnly !== undefined && deletedOnly !== null) {
    query.set('deletedOnly', String(deletedOnly));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetches all pages for getAnalyticsReportingSettingsUserDashboards and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param { sortBy?: *, pageNumber?: *, pageSize?: *, publicOnly?: *, favoriteOnly?: *, deletedOnly?: *, name?: *, signal?: AbortSignal } [options]
 */
export async function getAnalyticsReportingSettingsUserDashboardsAllPages(client, userId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getAnalyticsReportingSettingsUserDashboards(client, userId, nextOpts);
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
 * Get status for async query for resolution aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getAnalyticsResolutionsAggregatesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/resolutions/aggregates/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetch a page of results for an async aggregates query
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { cursor?: *, signal?: AbortSignal } [options]
 */
export async function getAnalyticsResolutionsAggregatesJobResults(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { cursor, signal } = options || {};
  let path = '/api/v2/analytics/resolutions/aggregates/jobs/{jobId}/results';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();
  if (cursor !== undefined && cursor !== null) {
    query.set('cursor', String(cursor));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get status for async query for summary aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getAnalyticsSummariesAggregatesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/summaries/aggregates/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetch a page of results for an async aggregates query
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { cursor?: *, signal?: AbortSignal } [options]
 */
export async function getAnalyticsSummariesAggregatesJobResults(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { cursor, signal } = options || {};
  let path = '/api/v2/analytics/summaries/aggregates/jobs/{jobId}/results';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();
  if (cursor !== undefined && cursor !== null) {
    query.set('cursor', String(cursor));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get status for async query for survey aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getAnalyticsSurveysAggregatesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/surveys/aggregates/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetch a page of results for an async aggregates query
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { cursor?: *, signal?: AbortSignal } [options]
 */
export async function getAnalyticsSurveysAggregatesJobResults(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { cursor, signal } = options || {};
  let path = '/api/v2/analytics/surveys/aggregates/jobs/{jobId}/results';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();
  if (cursor !== undefined && cursor !== null) {
    query.set('cursor', String(cursor));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get status for async query for task management aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getAnalyticsTaskmanagementAggregatesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/taskmanagement/aggregates/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetch a page of results for an async task management query
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { cursor?: *, signal?: AbortSignal } [options]
 */
export async function getAnalyticsTaskmanagementAggregatesJobResults(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { cursor, signal } = options || {};
  let path = '/api/v2/analytics/taskmanagement/aggregates/jobs/{jobId}/results';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();
  if (cursor !== undefined && cursor !== null) {
    query.set('cursor', String(cursor));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get status for async query for transcript aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getAnalyticsTranscriptsAggregatesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/transcripts/aggregates/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetch a page of results for an async aggregates query
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { cursor?: *, signal?: AbortSignal } [options]
 */
export async function getAnalyticsTranscriptsAggregatesJobResults(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { cursor, signal } = options || {};
  let path = '/api/v2/analytics/transcripts/aggregates/jobs/{jobId}/results';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();
  if (cursor !== undefined && cursor !== null) {
    query.set('cursor', String(cursor));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get status for async query for user aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getAnalyticsUsersAggregatesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/users/aggregates/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetch a page of results for an async aggregates query
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { cursor?: *, signal?: AbortSignal } [options]
 */
export async function getAnalyticsUsersAggregatesJobResults(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { cursor, signal } = options || {};
  let path = '/api/v2/analytics/users/aggregates/jobs/{jobId}/results';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();
  if (cursor !== undefined && cursor !== null) {
    query.set('cursor', String(cursor));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get status for async query for user details
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getAnalyticsUsersDetailsJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/users/details/jobs/{jobId}';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetch a page of results for an async query
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { cursor?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getAnalyticsUsersDetailsJobResults(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { cursor, pageSize, signal } = options || {};
  let path = '/api/v2/analytics/users/details/jobs/{jobId}/results';
  path = path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const query = new URLSearchParams();
  if (cursor !== undefined && cursor !== null) {
    query.set('cursor', String(cursor));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Lookup the datalake availability date and time
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getAnalyticsUsersDetailsJobsAvailability(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/users/details/jobs/availability';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Patch AnalyticsReportingSettings values for an organization
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchAnalyticsReportingSettings(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/reporting/settings';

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
 * Query for action aggregates asynchronously
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsActionsAggregatesJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/actions/aggregates/jobs';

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
 * Query for action aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsActionsAggregatesQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/actions/aggregates/query';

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
 * Query for agent copilot aggregates asynchronously
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsAgentcopilotsAggregatesJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/agentcopilots/aggregates/jobs';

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
 * Query for agent copilot aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsAgentcopilotsAggregatesQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/agentcopilots/aggregates/query';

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
 * Query for agentic virtual agent aggregates asynchronously
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsAgenticvirtualagentsAggregatesJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/agenticvirtualagents/aggregates/jobs';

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
 * Query for agentic virtual agent aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsAgenticvirtualagentsAggregatesQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/agenticvirtualagents/aggregates/query';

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
 * Count agents by different groupings
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { groupBy?: *, signal?: AbortSignal } [options]
 */
export async function postAnalyticsAgentsStatusCounts(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { groupBy, signal } = options || {};
  const path = '/api/v2/analytics/agents/status/counts';

  const query = new URLSearchParams();
  if (Array.isArray(groupBy)) {
    for (const item of groupBy) {
      if (item !== undefined && item !== null) query.append('groupBy', String(item));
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
 * Retrieve the top 50 agents matching the query filters
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsAgentsStatusQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/agents/status/query';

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
 * Query for bot aggregates asynchronously
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsBotsAggregatesJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/bots/aggregates/jobs';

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
 * Query for bot aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsBotsAggregatesQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/bots/aggregates/query';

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
 * Query for case management aggregates asynchronously
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsCasemanagementAggregatesJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/casemanagement/aggregates/jobs';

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
 * Query for case management aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsCasemanagementAggregatesQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/casemanagement/aggregates/query';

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
 * Index conversation properties
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsConversationDetailsProperties(client, conversationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/analytics/conversations/{conversationId}/details/properties';
  path = path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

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
 * Query for conversation activity observations
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function postAnalyticsConversationsActivityQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, signal } = options || {};
  const path = '/api/v2/analytics/conversations/activity/query';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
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
 * Query for conversation aggregates asynchronously
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsConversationsAggregatesJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/conversations/aggregates/jobs';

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
 * Query for conversation aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsConversationsAggregatesQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/conversations/aggregates/query';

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
 * Query for conversation details asynchronously
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsConversationsDetailsJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/conversations/details/jobs';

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
 * Query for conversation details
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsConversationsDetailsQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/conversations/details/query';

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
 * Query for copilot aggregates asynchronously
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsCopilotsAggregatesJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/copilots/aggregates/jobs';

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
 * Query for copilot aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsCopilotsAggregatesQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/copilots/aggregates/query';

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
 * Get download URLs for analytics data warehouse files
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsDataextractionDownloadsBulk(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/dataextraction/downloads/bulk';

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
 * Query for evaluation aggregates asynchronously
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsEvaluationsAggregatesJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/evaluations/aggregates/jobs';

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
 * Query for evaluation aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsEvaluationsAggregatesQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/evaluations/aggregates/query';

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
 * Query for flow execution aggregates asynchronously
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsFlowexecutionsAggregatesJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/flowexecutions/aggregates/jobs';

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
 * Query for flow execution aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsFlowexecutionsAggregatesQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/flowexecutions/aggregates/query';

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
 * Query for flow activity observations
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function postAnalyticsFlowsActivityQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, signal } = options || {};
  const path = '/api/v2/analytics/flows/activity/query';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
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
 * Query for flow aggregates asynchronously
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsFlowsAggregatesJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/flows/aggregates/jobs';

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
 * Query for flow aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsFlowsAggregatesQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/flows/aggregates/query';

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
 * Query for flow observations
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsFlowsObservationsQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/flows/observations/query';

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
 * Query for journey aggregates asynchronously
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsJourneysAggregatesJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/journeys/aggregates/jobs';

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
 * Query for journey aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsJourneysAggregatesQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/journeys/aggregates/query';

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
 * Query for knowledge aggregates asynchronously
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsKnowledgeAggregatesJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/knowledge/aggregates/jobs';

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
 * Query for knowledge aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsKnowledgeAggregatesQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/knowledge/aggregates/query';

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
 * Query for KPI attribution aggregates asynchronously
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsKpiattributionsAggregatesJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/kpiattributions/aggregates/jobs';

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
 * Query for KPI attribution aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsKpiattributionsAggregatesQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/kpiattributions/aggregates/query';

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
 * Query for queue observations
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsQueuesObservationsQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/queues/observations/query';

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
 * Query for limits rate limit aggregates. Data populated when limits reach 90% of the maximum. Not a source of truth for limits hit but a best effort estimate.
 * 
 * The 'max' property can be used to determine estimated rate limit value hit. See https://developer.genesys.cloud/organization/organization/limits#available-limits for limits that are trackable (Operational Events Enabled).
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsRatelimitsAggregatesQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/ratelimits/aggregates/query';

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
 * Bulk soft delete dashboards owned by other user(s)
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsReportingDashboardsUsersBulkRemove(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/reporting/dashboards/users/bulk/remove';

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
 * Generate a view export request
 * 
 * This API creates a reporting export but the desired way to export analytics data is to use the analytics query APIs instead
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsReportingExports(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/reporting/exports';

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
 * Bulk soft delete dashboard configurations
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsReportingSettingsDashboardsBulkRemove(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/reporting/settings/dashboards/bulk/remove';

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
 * Query dashboard configurations
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsReportingSettingsDashboardsQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/reporting/settings/dashboards/query';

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
 * Query for resolution aggregates asynchronously
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsResolutionsAggregatesJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/resolutions/aggregates/jobs';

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
 * Query for resolution aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsResolutionsAggregatesQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/resolutions/aggregates/query';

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
 * Query for user activity observations
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function postAnalyticsRoutingActivityQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, signal } = options || {};
  const path = '/api/v2/analytics/routing/activity/query';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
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
 * Query for summary aggregates asynchronously
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsSummariesAggregatesJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/summaries/aggregates/jobs';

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
 * Query for summary aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsSummariesAggregatesQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/summaries/aggregates/query';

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
 * Query for survey aggregates asynchronously
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsSurveysAggregatesJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/surveys/aggregates/jobs';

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
 * Query for survey aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsSurveysAggregatesQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/surveys/aggregates/query';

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
 * Query for task management aggregates asynchronously
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsTaskmanagementAggregatesJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/taskmanagement/aggregates/jobs';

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
 * Query for task management aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsTaskmanagementAggregatesQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/taskmanagement/aggregates/query';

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
 * Query for task management observations
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { after?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function postAnalyticsTaskmanagementMetricsQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { after, pageSize, signal } = options || {};
  const path = '/api/v2/analytics/taskmanagement/metrics/query';

  const query = new URLSearchParams();
  if (after !== undefined && after !== null) {
    query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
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
 * Query for team activity observations
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function postAnalyticsTeamsActivityQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, signal } = options || {};
  const path = '/api/v2/analytics/teams/activity/query';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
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
 * Query for transcript aggregates asynchronously
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsTranscriptsAggregatesJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/transcripts/aggregates/jobs';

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
 * Query for transcript aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsTranscriptsAggregatesQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/transcripts/aggregates/query';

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
 * Query for user activity observations
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function postAnalyticsUsersActivityQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, signal } = options || {};
  const path = '/api/v2/analytics/users/activity/query';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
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
 * Query for user aggregates asynchronously
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsUsersAggregatesJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/users/aggregates/jobs';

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
 * Query for user aggregates
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsUsersAggregatesQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/users/aggregates/query';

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
 * Query for user details asynchronously
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsUsersDetailsJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/users/details/jobs';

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
 * Query for user details
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsUsersDetailsQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/users/details/query';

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
 * Query for user observations
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAnalyticsUsersObservationsQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/users/observations/query';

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
 * Update analytics data retention setting
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putAnalyticsDataretentionSettings(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/analytics/dataretention/settings';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('PUT', path, {
    query,
    headers,
    body,
    signal,
  });
}

