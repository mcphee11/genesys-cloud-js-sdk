import { GenesysPKCEClient } from './client.js';

/**
 * Delete a learning assignment
 * @param {GenesysPKCEClient} client
 * @param {*} assignmentId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteLearningAssignment(client, assignmentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/learning/assignments/{assignmentId}';
  _path = _path.replace('{' + 'assignmentId' + '}', encodeURIComponent(String(assignmentId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a learning module
 * 
 * This will delete a learning module if it is unpublished or it will delete a published and archived learning module
 * @param {GenesysPKCEClient} client
 * @param {*} moduleId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteLearningModule(client, moduleId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/learning/modules/{moduleId}';
  _path = _path.replace('{' + 'moduleId' + '}', encodeURIComponent(String(moduleId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get Learning Assignment
 * 
 * Permission not required if you are the assigned user of the learning assignment
 * @param {GenesysPKCEClient} client
 * @param {*} assignmentId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getLearningAssignment(client, assignmentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/learning/assignments/{assignmentId}';
  _path = _path.replace('{' + 'assignmentId' + '}', encodeURIComponent(String(assignmentId)));

  const _query = new URLSearchParams();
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
 * Get Learning Assignment Step
 * 
 * Permission not required if you are the assigned user of the learning assignment
 * @param {GenesysPKCEClient} client
 * @param {*} assignmentId
 * @param {*} stepId
 * @param { shareableContentObjectId?: *, defaultShareableContentObject?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getLearningAssignmentStep(client, assignmentId, stepId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { shareableContentObjectId, defaultShareableContentObject, expand, signal } = options || {};
  let _path = '/api/v2/learning/assignments/{assignmentId}/steps/{stepId}';
  _path = _path.replace('{' + 'assignmentId' + '}', encodeURIComponent(String(assignmentId)));
  _path = _path.replace('{' + 'stepId' + '}', encodeURIComponent(String(stepId)));

  const _query = new URLSearchParams();
  if (shareableContentObjectId !== undefined && shareableContentObjectId !== null) {
    _query.set('shareableContentObjectId', String(shareableContentObjectId));
  }
  if (defaultShareableContentObject !== undefined && defaultShareableContentObject !== null) {
    _query.set('defaultShareableContentObject', String(defaultShareableContentObject));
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
 * List of Learning module Assignments
 * 
 * Either moduleId or user value is required
 * @param {GenesysPKCEClient} client
 * @param { moduleId?: *, interval?: *, completionInterval?: *, overdue?: *, pageSize?: *, pageNumber?: *, pass?: *, minPercentageScore?: *, maxPercentageScore?: *, sortOrder?: *, sortBy?: *, userId?: *, types?: *, states?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getLearningAssignments(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { moduleId, interval, completionInterval, overdue, pageSize, pageNumber, pass, minPercentageScore, maxPercentageScore, sortOrder, sortBy, userId, types, states, expand, signal } = options || {};
  const _path = '/api/v2/learning/assignments';

  const _query = new URLSearchParams();
  if (moduleId !== undefined && moduleId !== null) {
    _query.set('moduleId', String(moduleId));
  }
  if (interval !== undefined && interval !== null) {
    _query.set('interval', String(interval));
  }
  if (completionInterval !== undefined && completionInterval !== null) {
    _query.set('completionInterval', String(completionInterval));
  }
  if (overdue !== undefined && overdue !== null) {
    _query.set('overdue', String(overdue));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pass !== undefined && pass !== null) {
    _query.set('pass', String(pass));
  }
  if (minPercentageScore !== undefined && minPercentageScore !== null) {
    _query.set('minPercentageScore', String(minPercentageScore));
  }
  if (maxPercentageScore !== undefined && maxPercentageScore !== null) {
    _query.set('maxPercentageScore', String(maxPercentageScore));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (Array.isArray(userId)) {
    for (const item of userId) {
      if (item !== undefined && item !== null) _query.append('userId', String(item));
    }
  }
  if (Array.isArray(types)) {
    for (const item of types) {
      if (item !== undefined && item !== null) _query.append('types', String(item));
    }
  }
  if (Array.isArray(states)) {
    for (const item of states) {
      if (item !== undefined && item !== null) _query.append('states', String(item));
    }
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
 * Fetches all pages for getLearningAssignments and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { moduleId?: *, interval?: *, completionInterval?: *, overdue?: *, pageSize?: *, pageNumber?: *, pass?: *, minPercentageScore?: *, maxPercentageScore?: *, sortOrder?: *, sortBy?: *, userId?: *, types?: *, states?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getLearningAssignmentsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getLearningAssignments(client, nextOpts);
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
 * List of Learning Assignments assigned to current user
 * @param {GenesysPKCEClient} client
 * @param { moduleId?: *, interval?: *, completionInterval?: *, overdue?: *, pageSize?: *, pageNumber?: *, pass?: *, minPercentageScore?: *, maxPercentageScore?: *, sortOrder?: *, sortBy?: *, types?: *, states?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getLearningAssignmentsMe(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { moduleId, interval, completionInterval, overdue, pageSize, pageNumber, pass, minPercentageScore, maxPercentageScore, sortOrder, sortBy, types, states, expand, signal } = options || {};
  const _path = '/api/v2/learning/assignments/me';

  const _query = new URLSearchParams();
  if (moduleId !== undefined && moduleId !== null) {
    _query.set('moduleId', String(moduleId));
  }
  if (interval !== undefined && interval !== null) {
    _query.set('interval', String(interval));
  }
  if (completionInterval !== undefined && completionInterval !== null) {
    _query.set('completionInterval', String(completionInterval));
  }
  if (overdue !== undefined && overdue !== null) {
    _query.set('overdue', String(overdue));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pass !== undefined && pass !== null) {
    _query.set('pass', String(pass));
  }
  if (minPercentageScore !== undefined && minPercentageScore !== null) {
    _query.set('minPercentageScore', String(minPercentageScore));
  }
  if (maxPercentageScore !== undefined && maxPercentageScore !== null) {
    _query.set('maxPercentageScore', String(maxPercentageScore));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (Array.isArray(types)) {
    for (const item of types) {
      if (item !== undefined && item !== null) _query.append('types', String(item));
    }
  }
  if (Array.isArray(states)) {
    for (const item of states) {
      if (item !== undefined && item !== null) _query.append('states', String(item));
    }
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
 * Fetches all pages for getLearningAssignmentsMe and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { moduleId?: *, interval?: *, completionInterval?: *, overdue?: *, pageSize?: *, pageNumber?: *, pass?: *, minPercentageScore?: *, maxPercentageScore?: *, sortOrder?: *, sortBy?: *, types?: *, states?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getLearningAssignmentsMeAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getLearningAssignmentsMe(client, nextOpts);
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
 * Get a learning module
 * @param {GenesysPKCEClient} client
 * @param {*} moduleId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getLearningModule(client, moduleId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/learning/modules/{moduleId}';
  _path = _path.replace('{' + 'moduleId' + '}', encodeURIComponent(String(moduleId)));

  const _query = new URLSearchParams();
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
 * Get a specific Learning Module job status
 * @param {GenesysPKCEClient} client
 * @param {*} moduleId
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getLearningModuleJob(client, moduleId, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/learning/modules/{moduleId}/jobs/{jobId}';
  _path = _path.replace('{' + 'moduleId' + '}', encodeURIComponent(String(moduleId)));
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
 * Get a learning module preview
 * @param {GenesysPKCEClient} client
 * @param {*} moduleId
 * @param { signal?: AbortSignal } [options]
 */
export async function getLearningModulePreview(client, moduleId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/learning/modules/{moduleId}/preview';
  _path = _path.replace('{' + 'moduleId' + '}', encodeURIComponent(String(moduleId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a learning module rule
 * @param {GenesysPKCEClient} client
 * @param {*} moduleId
 * @param { signal?: AbortSignal } [options]
 */
export async function getLearningModuleRule(client, moduleId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/learning/modules/{moduleId}/rule';
  _path = _path.replace('{' + 'moduleId' + '}', encodeURIComponent(String(moduleId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get specific version of a published module
 * @param {GenesysPKCEClient} client
 * @param {*} moduleId
 * @param {*} versionId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getLearningModuleVersion(client, moduleId, versionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/learning/modules/{moduleId}/versions/{versionId}';
  _path = _path.replace('{' + 'moduleId' + '}', encodeURIComponent(String(moduleId)));
  _path = _path.replace('{' + 'versionId' + '}', encodeURIComponent(String(versionId)));

  const _query = new URLSearchParams();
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
 * Get all learning modules of an organization
 * @param {GenesysPKCEClient} client
 * @param { types?: *, pageSize?: *, pageNumber?: *, sortOrder?: *, sortBy?: *, searchTerm?: *, expand?: *, statuses?: *, externalIds?: *, signal?: AbortSignal } [options]
 */
export async function getLearningModules(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { types, pageSize, pageNumber, sortOrder, sortBy, searchTerm, expand, statuses, externalIds, signal } = options || {};
  const _path = '/api/v2/learning/modules';

  const _query = new URLSearchParams();
  if (Array.isArray(types)) {
    for (const item of types) {
      if (item !== undefined && item !== null) _query.append('types', String(item));
    }
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (searchTerm !== undefined && searchTerm !== null) {
    _query.set('searchTerm', String(searchTerm));
  }
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }
  if (Array.isArray(statuses)) {
    for (const item of statuses) {
      if (item !== undefined && item !== null) _query.append('statuses', String(item));
    }
  }
  if (Array.isArray(externalIds)) {
    for (const item of externalIds) {
      if (item !== undefined && item !== null) _query.append('externalIds', String(item));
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
 * Fetches all pages for getLearningModules and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { types?: *, pageSize?: *, pageNumber?: *, sortOrder?: *, sortBy?: *, searchTerm?: *, expand?: *, statuses?: *, externalIds?: *, signal?: AbortSignal } [options]
 */
export async function getLearningModulesAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getLearningModules(client, nextOpts);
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
 * Get all learning modules of an organization including assignments for a specific user
 * @param {GenesysPKCEClient} client
 * @param {*} userIds
 * @param { pageSize?: *, pageNumber?: *, searchTerm?: *, overdue?: *, assignmentStates?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getLearningModulesAssignments(client, userIds, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, searchTerm, overdue, assignmentStates, expand, signal } = options || {};
  const _path = '/api/v2/learning/modules/assignments';

  const _query = new URLSearchParams();
  if (Array.isArray(userIds)) {
    for (const item of userIds) {
      if (item !== undefined && item !== null) _query.append('userIds', String(item));
    }
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (searchTerm !== undefined && searchTerm !== null) {
    _query.set('searchTerm', String(searchTerm));
  }
  if (overdue !== undefined && overdue !== null) {
    _query.set('overdue', String(overdue));
  }
  if (Array.isArray(assignmentStates)) {
    for (const item of assignmentStates) {
      if (item !== undefined && item !== null) _query.append('assignmentStates', String(item));
    }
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
 * Fetches all pages for getLearningModulesAssignments and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} userIds
 * @param { pageSize?: *, pageNumber?: *, searchTerm?: *, overdue?: *, assignmentStates?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getLearningModulesAssignmentsAllPages(client, userIds, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getLearningModulesAssignments(client, userIds, nextOpts);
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
 * Get a specific Learning Module cover art using ID
 * @param {GenesysPKCEClient} client
 * @param {*} coverArtId
 * @param { signal?: AbortSignal } [options]
 */
export async function getLearningModulesCoverartCoverArtId(client, coverArtId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/learning/modules/coverart/{coverArtId}';
  _path = _path.replace('{' + 'coverArtId' + '}', encodeURIComponent(String(coverArtId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Retrieve the status of the job for the slots where a learning activity can be scheduled.
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getLearningScheduleslotsJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/learning/scheduleslots/jobs/{jobId}';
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
 * Get Learning SCORM Result
 * @param {GenesysPKCEClient} client
 * @param {*} scormId
 * @param { signal?: AbortSignal } [options]
 */
export async function getLearningScormScormId(client, scormId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/learning/scorm/{scormId}';
  _path = _path.replace('{' + 'scormId' + '}', encodeURIComponent(String(scormId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Update Learning Assignment
 * @param {GenesysPKCEClient} client
 * @param {*} assignmentId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchLearningAssignment(client, assignmentId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/learning/assignments/{assignmentId}';
  _path = _path.replace('{' + 'assignmentId' + '}', encodeURIComponent(String(assignmentId)));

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
 * Reschedule Learning Assignment
 * @param {GenesysPKCEClient} client
 * @param {*} assignmentId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchLearningAssignmentReschedule(client, assignmentId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/learning/assignments/{assignmentId}/reschedule';
  _path = _path.replace('{' + 'assignmentId' + '}', encodeURIComponent(String(assignmentId)));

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
 * Update Learning Assignment Step
 * 
 * Permission not required if you are the assigned user of the learning assignment
 * @param {GenesysPKCEClient} client
 * @param {*} assignmentId
 * @param {*} stepId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchLearningAssignmentStep(client, assignmentId, stepId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/learning/assignments/{assignmentId}/steps/{stepId}';
  _path = _path.replace('{' + 'assignmentId' + '}', encodeURIComponent(String(assignmentId)));
  _path = _path.replace('{' + 'stepId' + '}', encodeURIComponent(String(stepId)));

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
 * Update an external assignment for a specific user
 * @param {GenesysPKCEClient} client
 * @param {*} moduleId
 * @param {*} userId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchLearningModuleUserAssignments(client, moduleId, userId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/learning/modules/{moduleId}/users/{userId}/assignments';
  _path = _path.replace('{' + 'moduleId' + '}', encodeURIComponent(String(moduleId)));
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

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
 * Score learning assessment for preview
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postLearningAssessmentsScoring(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/learning/assessments/scoring';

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
 * Reassign Learning Assignment
 * 
 * This will reassign the state of the assignment to 'Assigned' and update the assignment to the latest version of the module
 * @param {GenesysPKCEClient} client
 * @param {*} assignmentId
 * @param { signal?: AbortSignal } [options]
 */
export async function postLearningAssignmentReassign(client, assignmentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/learning/assignments/{assignmentId}/reassign';
  _path = _path.replace('{' + 'assignmentId' + '}', encodeURIComponent(String(assignmentId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Reset Learning Assignment
 * 
 * This will reset the state of the assignment to 'Assigned' and remove the version of Learning module associated with the assignment
 * @param {GenesysPKCEClient} client
 * @param {*} assignmentId
 * @param { signal?: AbortSignal } [options]
 */
export async function postLearningAssignmentReset(client, assignmentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/learning/assignments/{assignmentId}/reset';
  _path = _path.replace('{' + 'assignmentId' + '}', encodeURIComponent(String(assignmentId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Create Learning Assignment
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postLearningAssignments(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/learning/assignments';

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
 * Retrieve aggregated assignment data
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postLearningAssignmentsAggregatesQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/learning/assignments/aggregates/query';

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
 * Add multiple learning assignments
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postLearningAssignmentsBulkadd(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/learning/assignments/bulkadd';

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
 * Remove multiple Learning Assignments
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postLearningAssignmentsBulkremove(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/learning/assignments/bulkremove';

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
 * Starts a specified operation on learning module
 * 
 * This will initiate operation specified in the request body for a learning module
 * @param {GenesysPKCEClient} client
 * @param {*} moduleId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postLearningModuleJobs(client, moduleId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/learning/modules/{moduleId}/jobs';
  _path = _path.replace('{' + 'moduleId' + '}', encodeURIComponent(String(moduleId)));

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
 * Publish a Learning module
 * @param {GenesysPKCEClient} client
 * @param {*} moduleId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postLearningModulePublish(client, moduleId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/learning/modules/{moduleId}/publish';
  _path = _path.replace('{' + 'moduleId' + '}', encodeURIComponent(String(moduleId)));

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
 * Create a new learning module
 * 
 * This will create a new unpublished learning module with the specified fields.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postLearningModules(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/learning/modules';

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
 * Get users for learning module rule
 * 
 * This will get the users who matches the given rule.
 * @param {GenesysPKCEClient} client
 * @param {*} pageSize
 * @param {*} pageNumber
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postLearningRulesQuery(client, pageSize, pageNumber, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/learning/rules/query';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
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
 * Start job to retrieve slots where a learning activity can be scheduled.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postLearningScheduleslotsJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/learning/scheduleslots/jobs';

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
 * Get list of possible slots where a learning activity can be scheduled.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postLearningScheduleslotsQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/learning/scheduleslots/query';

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
 * Create a SCORM package upload request
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postLearningScorm(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/learning/scorm';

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
 * Update a learning module
 * 
 * This will update the name, description, completion time in days and inform steps for a learning module
 * @param {GenesysPKCEClient} client
 * @param {*} moduleId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putLearningModule(client, moduleId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/learning/modules/{moduleId}';
  _path = _path.replace('{' + 'moduleId' + '}', encodeURIComponent(String(moduleId)));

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
 * Update a learning module preview
 * 
 * This will update a learning module preview
 * @param {GenesysPKCEClient} client
 * @param {*} moduleId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putLearningModulePreview(client, moduleId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/learning/modules/{moduleId}/preview';
  _path = _path.replace('{' + 'moduleId' + '}', encodeURIComponent(String(moduleId)));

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
 * Update a learning module rule
 * 
 * This will update a learning module rule with the specified fields.
 * @param {GenesysPKCEClient} client
 * @param {*} moduleId
 * @param {*} body
 * @param { assign?: *, signal?: AbortSignal } [options]
 */
export async function putLearningModuleRule(client, moduleId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { assign, signal } = options || {};
  let _path = '/api/v2/learning/modules/{moduleId}/rule';
  _path = _path.replace('{' + 'moduleId' + '}', encodeURIComponent(String(moduleId)));

  const _query = new URLSearchParams();
  if (assign !== undefined && assign !== null) {
    _query.set('assign', String(assign));
  }

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

