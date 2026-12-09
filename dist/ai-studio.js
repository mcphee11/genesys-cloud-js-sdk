import { GenesysPKCEClient } from './client.js';

/**
 * Start the deletion of a virtualAgent.
 * @param {GenesysPKCEClient} client
 * @param {*} virtualAgentId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteAgenticVirtualagentJobs(client, virtualAgentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/agentic/virtualagents/{virtualAgentId}/jobs';
  path = path.replace('{' + 'virtualAgentId' + '}', encodeURIComponent(String(virtualAgentId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete an email summary setting.
 * @param {GenesysPKCEClient} client
 * @param {*} summarySettingId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteConversationsEmailsSummariesSetting(client, summarySettingId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/conversations/emails/summaries/settings/{summarySettingId}';
  path = path.replace('{' + 'summarySettingId' + '}', encodeURIComponent(String(summarySettingId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete a summary setting.
 * @param {GenesysPKCEClient} client
 * @param {*} summarySettingId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteConversationsSummariesSetting(client, summarySettingId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/conversations/summaries/settings/{summarySettingId}';
  path = path.replace('{' + 'summarySettingId' + '}', encodeURIComponent(String(summarySettingId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Start the deletion of a guide.
 * @param {GenesysPKCEClient} client
 * @param {*} guideId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteGuideJobs(client, guideId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/guides/{guideId}/jobs';
  path = path.replace('{' + 'guideId' + '}', encodeURIComponent(String(guideId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get virtual agent.
 * @param {GenesysPKCEClient} client
 * @param {*} virtualAgentId
 * @param { signal?: AbortSignal } [options]
 */
export async function getAgenticVirtualagent(client, virtualAgentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/agentic/virtualagents/{virtualAgentId}';
  path = path.replace('{' + 'virtualAgentId' + '}', encodeURIComponent(String(virtualAgentId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get a virtualAgent job.
 * @param {GenesysPKCEClient} client
 * @param {*} virtualAgentId
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getAgenticVirtualagentJob(client, virtualAgentId, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/agentic/virtualagents/{virtualAgentId}/jobs/{jobId}';
  path = path.replace('{' + 'virtualAgentId' + '}', encodeURIComponent(String(virtualAgentId)));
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
 * Get a virtual agent version.
 * @param {GenesysPKCEClient} client
 * @param {*} virtualAgentId
 * @param {*} versionId
 * @param { signal?: AbortSignal } [options]
 */
export async function getAgenticVirtualagentVersion(client, virtualAgentId, versionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/agentic/virtualagents/{virtualAgentId}/versions/{versionId}';
  path = path.replace('{' + 'virtualAgentId' + '}', encodeURIComponent(String(virtualAgentId)));
  path = path.replace('{' + 'versionId' + '}', encodeURIComponent(String(versionId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get the status of the publishing job for this virtual agent version.
 * @param {GenesysPKCEClient} client
 * @param {*} virtualAgentId
 * @param {*} versionId
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getAgenticVirtualagentVersionJob(client, virtualAgentId, versionId, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/agentic/virtualagents/{virtualAgentId}/versions/{versionId}/jobs/{jobId}';
  path = path.replace('{' + 'virtualAgentId' + '}', encodeURIComponent(String(virtualAgentId)));
  path = path.replace('{' + 'versionId' + '}', encodeURIComponent(String(versionId)));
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
 * Get all virtual agents.
 * @param {GenesysPKCEClient} client
 * @param { name?: *, nameContains?: *, status?: *, sortBy?: *, sortOrder?: *, pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getAgenticVirtualagents(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { name, nameContains, status, sortBy, sortOrder, pageNumber, pageSize, signal } = options || {};
  const path = '/api/v2/agentic/virtualagents';

  const query = new URLSearchParams();
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (nameContains !== undefined && nameContains !== null) {
    query.set('nameContains', String(nameContains));
  }
  if (status !== undefined && status !== null) {
    query.set('status', String(status));
  }
  if (sortBy !== undefined && sortBy !== null) {
    query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    query.set('sortOrder', String(sortOrder));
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
 * Fetches all pages for getAgenticVirtualagents and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { name?: *, nameContains?: *, status?: *, sortBy?: *, sortOrder?: *, pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getAgenticVirtualagentsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getAgenticVirtualagents(client, nextOpts);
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
 * Get all email and live summary settings.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, name?: *, sortOrder?: *, sortBy?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsAllSummariesSettings(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, name, sortOrder, sortBy, signal } = options || {};
  const path = '/api/v2/conversations/all/summaries/settings';

  const query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    query.set('sortOrder', String(sortOrder));
  }
  if (sortBy !== undefined && sortBy !== null) {
    query.set('sortBy', String(sortBy));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetches all pages for getConversationsAllSummariesSettings and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, name?: *, sortOrder?: *, sortBy?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsAllSummariesSettingsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getConversationsAllSummariesSettings(client, nextOpts);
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
 * Retrieve an email summary setting.
 * @param {GenesysPKCEClient} client
 * @param {*} summarySettingId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsEmailsSummariesSetting(client, summarySettingId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/conversations/emails/summaries/settings/{summarySettingId}';
  path = path.replace('{' + 'summarySettingId' + '}', encodeURIComponent(String(summarySettingId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get all email summary settings.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, name?: *, sortOrder?: *, language?: *, sortBy?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsEmailsSummariesSettings(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, name, sortOrder, language, sortBy, signal } = options || {};
  const path = '/api/v2/conversations/emails/summaries/settings';

  const query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    query.set('sortOrder', String(sortOrder));
  }
  if (language !== undefined && language !== null) {
    query.set('language', String(language));
  }
  if (sortBy !== undefined && sortBy !== null) {
    query.set('sortBy', String(sortBy));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetches all pages for getConversationsEmailsSummariesSettings and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, name?: *, sortOrder?: *, language?: *, sortBy?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsEmailsSummariesSettingsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getConversationsEmailsSummariesSettings(client, nextOpts);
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
 * Receive a summary setting.
 * @param {GenesysPKCEClient} client
 * @param {*} summarySettingId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsSummariesSetting(client, summarySettingId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/conversations/summaries/settings/{summarySettingId}';
  path = path.replace('{' + 'summarySettingId' + '}', encodeURIComponent(String(summarySettingId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get all summary settings.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, name?: *, sortOrder?: *, language?: *, sortBy?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsSummariesSettings(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, name, sortOrder, language, sortBy, signal } = options || {};
  const path = '/api/v2/conversations/summaries/settings';

  const query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    query.set('sortOrder', String(sortOrder));
  }
  if (language !== undefined && language !== null) {
    query.set('language', String(language));
  }
  if (sortBy !== undefined && sortBy !== null) {
    query.set('sortBy', String(sortBy));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetches all pages for getConversationsSummariesSettings and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, name?: *, sortOrder?: *, language?: *, sortBy?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsSummariesSettingsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getConversationsSummariesSettings(client, nextOpts);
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
 * Get guide.
 * @param {GenesysPKCEClient} client
 * @param {*} guideId
 * @param { signal?: AbortSignal } [options]
 */
export async function getGuide(client, guideId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/guides/{guideId}';
  path = path.replace('{' + 'guideId' + '}', encodeURIComponent(String(guideId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get the specified guide deletion job.
 * @param {GenesysPKCEClient} client
 * @param {*} guideId
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getGuideJob(client, guideId, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/guides/{guideId}/jobs/{jobId}';
  path = path.replace('{' + 'guideId' + '}', encodeURIComponent(String(guideId)));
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
 * Get a guide version.
 * @param {GenesysPKCEClient} client
 * @param {*} guideId
 * @param {*} versionId
 * @param { signal?: AbortSignal } [options]
 */
export async function getGuideVersion(client, guideId, versionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/guides/{guideId}/versions/{versionId}';
  path = path.replace('{' + 'guideId' + '}', encodeURIComponent(String(guideId)));
  path = path.replace('{' + 'versionId' + '}', encodeURIComponent(String(versionId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get the status of the publishing job for this guide version.
 * @param {GenesysPKCEClient} client
 * @param {*} guideId
 * @param {*} versionId
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getGuideVersionJob(client, guideId, versionId, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/guides/{guideId}/versions/{versionId}/jobs/{jobId}';
  path = path.replace('{' + 'guideId' + '}', encodeURIComponent(String(guideId)));
  path = path.replace('{' + 'versionId' + '}', encodeURIComponent(String(versionId)));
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
 * Get all guides.
 * @param {GenesysPKCEClient} client
 * @param { name?: *, nameContains?: *, status?: *, sortBy?: *, sortOrder?: *, pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getGuides(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { name, nameContains, status, sortBy, sortOrder, pageNumber, pageSize, signal } = options || {};
  const path = '/api/v2/guides';

  const query = new URLSearchParams();
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (nameContains !== undefined && nameContains !== null) {
    query.set('nameContains', String(nameContains));
  }
  if (status !== undefined && status !== null) {
    query.set('status', String(status));
  }
  if (sortBy !== undefined && sortBy !== null) {
    query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    query.set('sortOrder', String(sortOrder));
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
 * Fetches all pages for getGuides and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { name?: *, nameContains?: *, status?: *, sortBy?: *, sortOrder?: *, pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getGuidesAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getGuides(client, nextOpts);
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
 * Get the status of the guide content generation job.
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getGuidesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/guides/jobs/{jobId}';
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
 * Get the status of a discovery snapshot.
 * @param {GenesysPKCEClient} client
 * @param {*} snapshotId
 * @param { signal?: AbortSignal } [options]
 */
export async function getGuidesTranscriptsDiscoverySnapshotId(client, snapshotId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/guides/transcripts/discovery/{snapshotId}';
  path = path.replace('{' + 'snapshotId' + '}', encodeURIComponent(String(snapshotId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get the status of a guide generation job.
 * @param {GenesysPKCEClient} client
 * @param {*} snapshotId
 * @param {*} rfcName
 * @param { signal?: AbortSignal } [options]
 */
export async function getGuidesTranscriptsSnapshotGenerate(client, snapshotId, rfcName, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/guides/transcripts/snapshots/{snapshotId}/generate';
  path = path.replace('{' + 'snapshotId' + '}', encodeURIComponent(String(snapshotId)));

  const query = new URLSearchParams();
  if (rfcName !== undefined && rfcName !== null) {
    query.set('rfcName', String(rfcName));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Update a virtual agent.
 * @param {GenesysPKCEClient} client
 * @param {*} virtualAgentId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchAgenticVirtualagent(client, virtualAgentId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/agentic/virtualagents/{virtualAgentId}';
  path = path.replace('{' + 'virtualAgentId' + '}', encodeURIComponent(String(virtualAgentId)));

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
 * Update a virtual agent version.
 * 
 * When validateOnly is true, the update is validated without saving the version.
 * @param {GenesysPKCEClient} client
 * @param {*} virtualAgentId
 * @param {*} versionId
 * @param {*} body
 * @param { validateOnly?: *, signal?: AbortSignal } [options]
 */
export async function patchAgenticVirtualagentVersion(client, virtualAgentId, versionId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { validateOnly, signal } = options || {};
  let path = '/api/v2/agentic/virtualagents/{virtualAgentId}/versions/{versionId}';
  path = path.replace('{' + 'virtualAgentId' + '}', encodeURIComponent(String(virtualAgentId)));
  path = path.replace('{' + 'versionId' + '}', encodeURIComponent(String(versionId)));

  const query = new URLSearchParams();
  if (validateOnly !== undefined && validateOnly !== null) {
    query.set('validateOnly', String(validateOnly));
  }

  const headers = {};

  return client.request('PATCH', path, {
    query,
    headers,
    body,
    signal,
  });
}

/**
 * Update a guide.
 * @param {GenesysPKCEClient} client
 * @param {*} guideId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchGuide(client, guideId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/guides/{guideId}';
  path = path.replace('{' + 'guideId' + '}', encodeURIComponent(String(guideId)));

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
 * Update a guide version.
 * @param {GenesysPKCEClient} client
 * @param {*} guideId
 * @param {*} versionId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchGuideVersion(client, guideId, versionId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/guides/{guideId}/versions/{versionId}';
  path = path.replace('{' + 'guideId' + '}', encodeURIComponent(String(guideId)));
  path = path.replace('{' + 'versionId' + '}', encodeURIComponent(String(versionId)));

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
 * Start the publishing of a virtual agent version.
 * @param {GenesysPKCEClient} client
 * @param {*} virtualAgentId
 * @param {*} versionId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAgenticVirtualagentVersionJobs(client, virtualAgentId, versionId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/agentic/virtualagents/{virtualAgentId}/versions/{versionId}/jobs';
  path = path.replace('{' + 'virtualAgentId' + '}', encodeURIComponent(String(virtualAgentId)));
  path = path.replace('{' + 'versionId' + '}', encodeURIComponent(String(versionId)));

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
 * Create a virtual agent version.
 * 
 * When validateOnly is true, the request is validated without creating a version.
 * @param {GenesysPKCEClient} client
 * @param {*} virtualAgentId
 * @param {*} body
 * @param { validateOnly?: *, signal?: AbortSignal } [options]
 */
export async function postAgenticVirtualagentVersions(client, virtualAgentId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { validateOnly, signal } = options || {};
  let path = '/api/v2/agentic/virtualagents/{virtualAgentId}/versions';
  path = path.replace('{' + 'virtualAgentId' + '}', encodeURIComponent(String(virtualAgentId)));

  const query = new URLSearchParams();
  if (validateOnly !== undefined && validateOnly !== null) {
    query.set('validateOnly', String(validateOnly));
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
 * Create a virtual agent.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postAgenticVirtualagents(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/agentic/virtualagents';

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
 * Trigger summary preview event generation.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsEmailsSummariesPreview(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/conversations/emails/summaries/preview';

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
 * Create an email summary setting.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsEmailsSummariesSettings(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/conversations/emails/summaries/settings';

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
 * Trigger summary preview event generation.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsSummariesPreview(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/conversations/summaries/preview';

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
 * Create a summary setting.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsSummariesSettings(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/conversations/summaries/settings';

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
 * Add a turn to a guide session.
 * 
 * Creates a new turn in the specified guide session with the provided request data. If the session ID doesn't exist, a new session will be created automatically.
 * @param {GenesysPKCEClient} client
 * @param {*} guideId
 * @param {*} guideSessionId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postGuideSessionTurns(client, guideId, guideSessionId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/guides/{guideId}/sessions/{guideSessionId}/turns';
  path = path.replace('{' + 'guideId' + '}', encodeURIComponent(String(guideId)));
  path = path.replace('{' + 'guideSessionId' + '}', encodeURIComponent(String(guideSessionId)));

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
 * Start the publishing of a guide version.
 * @param {GenesysPKCEClient} client
 * @param {*} guideId
 * @param {*} versionId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postGuideVersionJobs(client, guideId, versionId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/guides/{guideId}/versions/{versionId}/jobs';
  path = path.replace('{' + 'guideId' + '}', encodeURIComponent(String(guideId)));
  path = path.replace('{' + 'versionId' + '}', encodeURIComponent(String(versionId)));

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
 * Create a guide version.
 * @param {GenesysPKCEClient} client
 * @param {*} guideId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postGuideVersions(client, guideId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/guides/{guideId}/versions';
  path = path.replace('{' + 'guideId' + '}', encodeURIComponent(String(guideId)));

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
 * Create a guide.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postGuides(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/guides';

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
 * Start a guide content generation job.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postGuidesJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/guides/jobs';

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
 * Create a discovery job.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postGuidesTranscriptsDiscovery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/guides/transcripts/discovery';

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
 * Create a guide generation job.
 * @param {GenesysPKCEClient} client
 * @param {*} snapshotId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postGuidesTranscriptsSnapshotGenerate(client, snapshotId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/guides/transcripts/snapshots/{snapshotId}/generate';
  path = path.replace('{' + 'snapshotId' + '}', encodeURIComponent(String(snapshotId)));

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
 * Generate presigned URL for uploading a file content to generate guide
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postGuidesUploads(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/guides/uploads';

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
 * Update an email summary setting.
 * @param {GenesysPKCEClient} client
 * @param {*} summarySettingId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putConversationsEmailsSummariesSetting(client, summarySettingId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/conversations/emails/summaries/settings/{summarySettingId}';
  path = path.replace('{' + 'summarySettingId' + '}', encodeURIComponent(String(summarySettingId)));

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
 * Update a summary setting.
 * @param {GenesysPKCEClient} client
 * @param {*} summarySettingId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putConversationsSummariesSetting(client, summarySettingId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/conversations/summaries/settings/{summarySettingId}';
  path = path.replace('{' + 'summarySettingId' + '}', encodeURIComponent(String(summarySettingId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('PUT', path, {
    query,
    headers,
    body,
    signal,
  });
}

