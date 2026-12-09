import { GenesysPKCEClient } from './client.js';

/**
 * Delete a Case.
 * @param {GenesysPKCEClient} client
 * @param {*} caseId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteCasemanagementCase(client, caseId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/casemanagement/cases/{caseId}';
  path = path.replace('{' + 'caseId' + '}', encodeURIComponent(String(caseId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete my Comment.
 * @param {GenesysPKCEClient} client
 * @param {*} caseId
 * @param {*} commentId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteCasemanagementCaseCommentsMeCommentId(client, caseId, commentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/casemanagement/cases/{caseId}/comments/me/{commentId}';
  path = path.replace('{' + 'caseId' + '}', encodeURIComponent(String(caseId)));
  path = path.replace('{' + 'commentId' + '}', encodeURIComponent(String(commentId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete a Caseplan.
 * @param {GenesysPKCEClient} client
 * @param {*} caseplanId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteCasemanagementCaseplan(client, caseplanId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/casemanagement/caseplans/{caseplanId}';
  path = path.replace('{' + 'caseplanId' + '}', encodeURIComponent(String(caseplanId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Remove a data schema from a draft Caseplan.
 * @param {GenesysPKCEClient} client
 * @param {*} caseplanId
 * @param {*} schemaKeyName
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteCasemanagementCaseplanDataschema(client, caseplanId, schemaKeyName, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/casemanagement/caseplans/{caseplanId}/dataschemas/{schemaKeyName}';
  path = path.replace('{' + 'caseplanId' + '}', encodeURIComponent(String(caseplanId)));
  path = path.replace('{' + 'schemaKeyName' + '}', encodeURIComponent(String(schemaKeyName)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete a Stageplan from a draft Caseplan.
 * @param {GenesysPKCEClient} client
 * @param {*} caseplanId
 * @param {*} stageplanId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteCasemanagementCaseplanStageplan(client, caseplanId, stageplanId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/casemanagement/caseplans/{caseplanId}/stageplans/{stageplanId}';
  path = path.replace('{' + 'caseplanId' + '}', encodeURIComponent(String(caseplanId)));
  path = path.replace('{' + 'stageplanId' + '}', encodeURIComponent(String(stageplanId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get a Case.
 * @param {GenesysPKCEClient} client
 * @param {*} caseId
 * @param { expands?: *, signal?: AbortSignal } [options]
 */
export async function getCasemanagementCase(client, caseId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expands, signal } = options || {};
  let path = '/api/v2/casemanagement/cases/{caseId}';
  path = path.replace('{' + 'caseId' + '}', encodeURIComponent(String(caseId)));

  const query = new URLSearchParams();
  if (Array.isArray(expands)) {
    for (const item of expands) {
      if (item !== undefined && item !== null) query.append('expands', String(item));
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
 * Get a Case Association.
 * @param {GenesysPKCEClient} client
 * @param {*} caseId
 * @param {*} associationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getCasemanagementCaseAssociation(client, caseId, associationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/casemanagement/cases/{caseId}/associations/{associationId}';
  path = path.replace('{' + 'caseId' + '}', encodeURIComponent(String(caseId)));
  path = path.replace('{' + 'associationId' + '}', encodeURIComponent(String(associationId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get a list of Case associations for the Case.
 * @param {GenesysPKCEClient} client
 * @param {*} caseId
 * @param { after?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getCasemanagementCaseAssociations(client, caseId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { after, pageSize, signal } = options || {};
  let path = '/api/v2/casemanagement/cases/{caseId}/associations';
  path = path.replace('{' + 'caseId' + '}', encodeURIComponent(String(caseId)));

  const query = new URLSearchParams();
  if (after !== undefined && after !== null) {
    query.set('after', String(after));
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
 * Get a Comment.
 * @param {GenesysPKCEClient} client
 * @param {*} caseId
 * @param {*} commentId
 * @param { signal?: AbortSignal } [options]
 */
export async function getCasemanagementCaseComment(client, caseId, commentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/casemanagement/cases/{caseId}/comments/{commentId}';
  path = path.replace('{' + 'caseId' + '}', encodeURIComponent(String(caseId)));
  path = path.replace('{' + 'commentId' + '}', encodeURIComponent(String(commentId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get comments for a Case.
 * @param {GenesysPKCEClient} client
 * @param {*} caseId
 * @param { after?: *, pageSize?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getCasemanagementCaseComments(client, caseId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { after, pageSize, sortOrder, signal } = options || {};
  let path = '/api/v2/casemanagement/cases/{caseId}/comments';
  path = path.replace('{' + 'caseId' + '}', encodeURIComponent(String(caseId)));

  const query = new URLSearchParams();
  if (after !== undefined && after !== null) {
    query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    query.set('sortOrder', String(sortOrder));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get a Stage.
 * @param {GenesysPKCEClient} client
 * @param {*} caseId
 * @param {*} stageId
 * @param { signal?: AbortSignal } [options]
 */
export async function getCasemanagementCaseStage(client, caseId, stageId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/casemanagement/cases/{caseId}/stages/{stageId}';
  path = path.replace('{' + 'caseId' + '}', encodeURIComponent(String(caseId)));
  path = path.replace('{' + 'stageId' + '}', encodeURIComponent(String(stageId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get a Step.
 * @param {GenesysPKCEClient} client
 * @param {*} caseId
 * @param {*} stageId
 * @param {*} stepId
 * @param { signal?: AbortSignal } [options]
 */
export async function getCasemanagementCaseStageStep(client, caseId, stageId, stepId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/casemanagement/cases/{caseId}/stages/{stageId}/steps/{stepId}';
  path = path.replace('{' + 'caseId' + '}', encodeURIComponent(String(caseId)));
  path = path.replace('{' + 'stageId' + '}', encodeURIComponent(String(stageId)));
  path = path.replace('{' + 'stepId' + '}', encodeURIComponent(String(stepId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get a list of Steps.
 * @param {GenesysPKCEClient} client
 * @param {*} caseId
 * @param {*} stageId
 * @param { after?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getCasemanagementCaseStageSteps(client, caseId, stageId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { after, pageSize, signal } = options || {};
  let path = '/api/v2/casemanagement/cases/{caseId}/stages/{stageId}/steps';
  path = path.replace('{' + 'caseId' + '}', encodeURIComponent(String(caseId)));
  path = path.replace('{' + 'stageId' + '}', encodeURIComponent(String(stageId)));

  const query = new URLSearchParams();
  if (after !== undefined && after !== null) {
    query.set('after', String(after));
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
 * Get a list of Stages.
 * @param {GenesysPKCEClient} client
 * @param {*} caseId
 * @param { after?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getCasemanagementCaseStages(client, caseId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { after, pageSize, signal } = options || {};
  let path = '/api/v2/casemanagement/cases/{caseId}/stages';
  path = path.replace('{' + 'caseId' + '}', encodeURIComponent(String(caseId)));

  const query = new URLSearchParams();
  if (after !== undefined && after !== null) {
    query.set('after', String(after));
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
 * Get a Terminate Job for a Case.
 * @param {GenesysPKCEClient} client
 * @param {*} caseId
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getCasemanagementCaseTerminateJob(client, caseId, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/casemanagement/cases/{caseId}/terminate/jobs/{jobId}';
  path = path.replace('{' + 'caseId' + '}', encodeURIComponent(String(caseId)));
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
 * Get a Caseplan.
 * @param {GenesysPKCEClient} client
 * @param {*} caseplanId
 * @param { signal?: AbortSignal } [options]
 */
export async function getCasemanagementCaseplan(client, caseplanId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/casemanagement/caseplans/{caseplanId}';
  path = path.replace('{' + 'caseplanId' + '}', encodeURIComponent(String(caseplanId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get a Caseplan version.
 * @param {GenesysPKCEClient} client
 * @param {*} caseplanId
 * @param {*} versionId
 * @param { signal?: AbortSignal } [options]
 */
export async function getCasemanagementCaseplanVersion(client, caseplanId, versionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/casemanagement/caseplans/{caseplanId}/versions/{versionId}';
  path = path.replace('{' + 'caseplanId' + '}', encodeURIComponent(String(caseplanId)));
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
 * Get the data schemas for a Caseplan version.
 * @param {GenesysPKCEClient} client
 * @param {*} caseplanId
 * @param {*} versionId
 * @param { signal?: AbortSignal } [options]
 */
export async function getCasemanagementCaseplanVersionDataschemas(client, caseplanId, versionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/casemanagement/caseplans/{caseplanId}/versions/{versionId}/dataschemas';
  path = path.replace('{' + 'caseplanId' + '}', encodeURIComponent(String(caseplanId)));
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
 * Get the intake settings for a Caseplan version.
 * @param {GenesysPKCEClient} client
 * @param {*} caseplanId
 * @param {*} versionId
 * @param { signal?: AbortSignal } [options]
 */
export async function getCasemanagementCaseplanVersionIntakesettings(client, caseplanId, versionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/casemanagement/caseplans/{caseplanId}/versions/{versionId}/intakesettings';
  path = path.replace('{' + 'caseplanId' + '}', encodeURIComponent(String(caseplanId)));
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
 * Get a Stageplan.
 * @param {GenesysPKCEClient} client
 * @param {*} caseplanId
 * @param {*} versionId
 * @param {*} stageplanId
 * @param { expands?: *, signal?: AbortSignal } [options]
 */
export async function getCasemanagementCaseplanVersionStageplan(client, caseplanId, versionId, stageplanId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expands, signal } = options || {};
  let path = '/api/v2/casemanagement/caseplans/{caseplanId}/versions/{versionId}/stageplans/{stageplanId}';
  path = path.replace('{' + 'caseplanId' + '}', encodeURIComponent(String(caseplanId)));
  path = path.replace('{' + 'versionId' + '}', encodeURIComponent(String(versionId)));
  path = path.replace('{' + 'stageplanId' + '}', encodeURIComponent(String(stageplanId)));

  const query = new URLSearchParams();
  if (Array.isArray(expands)) {
    for (const item of expands) {
      if (item !== undefined && item !== null) query.append('expands', String(item));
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
 * Get a Stepplan.
 * @param {GenesysPKCEClient} client
 * @param {*} caseplanId
 * @param {*} versionId
 * @param {*} stageplanId
 * @param {*} stepplanId
 * @param { expands?: *, signal?: AbortSignal } [options]
 */
export async function getCasemanagementCaseplanVersionStageplanStepplan(client, caseplanId, versionId, stageplanId, stepplanId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expands, signal } = options || {};
  let path = '/api/v2/casemanagement/caseplans/{caseplanId}/versions/{versionId}/stageplans/{stageplanId}/stepplans/{stepplanId}';
  path = path.replace('{' + 'caseplanId' + '}', encodeURIComponent(String(caseplanId)));
  path = path.replace('{' + 'versionId' + '}', encodeURIComponent(String(versionId)));
  path = path.replace('{' + 'stageplanId' + '}', encodeURIComponent(String(stageplanId)));
  path = path.replace('{' + 'stepplanId' + '}', encodeURIComponent(String(stepplanId)));

  const query = new URLSearchParams();
  if (Array.isArray(expands)) {
    for (const item of expands) {
      if (item !== undefined && item !== null) query.append('expands', String(item));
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
 * Get a list of Stepplans.
 * @param {GenesysPKCEClient} client
 * @param {*} caseplanId
 * @param {*} versionId
 * @param {*} stageplanId
 * @param { after?: *, pageSize?: *, expands?: *, signal?: AbortSignal } [options]
 */
export async function getCasemanagementCaseplanVersionStageplanStepplans(client, caseplanId, versionId, stageplanId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { after, pageSize, expands, signal } = options || {};
  let path = '/api/v2/casemanagement/caseplans/{caseplanId}/versions/{versionId}/stageplans/{stageplanId}/stepplans';
  path = path.replace('{' + 'caseplanId' + '}', encodeURIComponent(String(caseplanId)));
  path = path.replace('{' + 'versionId' + '}', encodeURIComponent(String(versionId)));
  path = path.replace('{' + 'stageplanId' + '}', encodeURIComponent(String(stageplanId)));

  const query = new URLSearchParams();
  if (after !== undefined && after !== null) {
    query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (Array.isArray(expands)) {
    for (const item of expands) {
      if (item !== undefined && item !== null) query.append('expands', String(item));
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
 * Get a list of Stageplans.
 * @param {GenesysPKCEClient} client
 * @param {*} caseplanId
 * @param {*} versionId
 * @param { after?: *, pageSize?: *, expands?: *, signal?: AbortSignal } [options]
 */
export async function getCasemanagementCaseplanVersionStageplans(client, caseplanId, versionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { after, pageSize, expands, signal } = options || {};
  let path = '/api/v2/casemanagement/caseplans/{caseplanId}/versions/{versionId}/stageplans';
  path = path.replace('{' + 'caseplanId' + '}', encodeURIComponent(String(caseplanId)));
  path = path.replace('{' + 'versionId' + '}', encodeURIComponent(String(versionId)));

  const query = new URLSearchParams();
  if (after !== undefined && after !== null) {
    query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (Array.isArray(expands)) {
    for (const item of expands) {
      if (item !== undefined && item !== null) query.append('expands', String(item));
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
 * Get a list of Caseplans.
 * @param {GenesysPKCEClient} client
 * @param { after?: *, pageSize?: *, customerIntentId?: *, divisionIds?: *, signal?: AbortSignal } [options]
 */
export async function getCasemanagementCaseplans(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { after, pageSize, customerIntentId, divisionIds, signal } = options || {};
  const path = '/api/v2/casemanagement/caseplans';

  const query = new URLSearchParams();
  if (after !== undefined && after !== null) {
    query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (customerIntentId !== undefined && customerIntentId !== null) {
    query.set('customerIntentId', String(customerIntentId));
  }
  if (divisionIds !== undefined && divisionIds !== null) {
    query.set('divisionIds', String(divisionIds));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get a list of Cases for an External Contact.
 * @param {GenesysPKCEClient} client
 * @param {*} externalContactId
 * @param { after?: *, pageSize?: *, divisionIds?: *, expands?: *, signal?: AbortSignal } [options]
 */
export async function getCasemanagementCasesExternalcontact(client, externalContactId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { after, pageSize, divisionIds, expands, signal } = options || {};
  let path = '/api/v2/casemanagement/cases/externalcontacts/{externalContactId}';
  path = path.replace('{' + 'externalContactId' + '}', encodeURIComponent(String(externalContactId)));

  const query = new URLSearchParams();
  if (after !== undefined && after !== null) {
    query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (divisionIds !== undefined && divisionIds !== null) {
    query.set('divisionIds', String(divisionIds));
  }
  if (Array.isArray(expands)) {
    for (const item of expands) {
      if (item !== undefined && item !== null) query.append('expands', String(item));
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
 * Get a case query job by id
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getCasemanagementCasesQueryJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/casemanagement/cases/query/jobs/{jobId}';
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
 * Get results for a case query job
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getCasemanagementCasesQueryJobResults(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/casemanagement/cases/query/jobs/{jobId}/results';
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
 * Get a Case by reference.
 * @param {GenesysPKCEClient} client
 * @param {*} referenceId
 * @param { expands?: *, signal?: AbortSignal } [options]
 */
export async function getCasemanagementCasesReference(client, referenceId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expands, signal } = options || {};
  let path = '/api/v2/casemanagement/cases/references/{referenceId}';
  path = path.replace('{' + 'referenceId' + '}', encodeURIComponent(String(referenceId)));

  const query = new URLSearchParams();
  if (Array.isArray(expands)) {
    for (const item of expands) {
      if (item !== undefined && item !== null) query.append('expands', String(item));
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
 * Update the due date of a Case.
 * @param {GenesysPKCEClient} client
 * @param {*} caseId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchCasemanagementCaseDatedue(client, caseId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/casemanagement/cases/{caseId}/datedue';
  path = path.replace('{' + 'caseId' + '}', encodeURIComponent(String(caseId)));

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
 * Update the ownerId of a Case
 * @param {GenesysPKCEClient} client
 * @param {*} caseId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchCasemanagementCaseOwner(client, caseId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/casemanagement/cases/{caseId}/owner';
  path = path.replace('{' + 'caseId' + '}', encodeURIComponent(String(caseId)));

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
 * Update priority of a Case.
 * @param {GenesysPKCEClient} client
 * @param {*} caseId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchCasemanagementCasePriority(client, caseId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/casemanagement/cases/{caseId}/priority';
  path = path.replace('{' + 'caseId' + '}', encodeURIComponent(String(caseId)));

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
 * Update summary of a Case.
 * @param {GenesysPKCEClient} client
 * @param {*} caseId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchCasemanagementCaseSummary(client, caseId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/casemanagement/cases/{caseId}/summary';
  path = path.replace('{' + 'caseId' + '}', encodeURIComponent(String(caseId)));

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
 * Update the attributes of a Caseplan.
 * @param {GenesysPKCEClient} client
 * @param {*} caseplanId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchCasemanagementCaseplan(client, caseplanId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/casemanagement/caseplans/{caseplanId}';
  path = path.replace('{' + 'caseplanId' + '}', encodeURIComponent(String(caseplanId)));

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
 * Update the attributes of a Stageplan.
 * @param {GenesysPKCEClient} client
 * @param {*} caseplanId
 * @param {*} stageplanId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchCasemanagementCaseplanStageplan(client, caseplanId, stageplanId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/casemanagement/caseplans/{caseplanId}/stageplans/{stageplanId}';
  path = path.replace('{' + 'caseplanId' + '}', encodeURIComponent(String(caseplanId)));
  path = path.replace('{' + 'stageplanId' + '}', encodeURIComponent(String(stageplanId)));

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
 * Update the attributes of a Stepplan.
 * @param {GenesysPKCEClient} client
 * @param {*} caseplanId
 * @param {*} stageplanId
 * @param {*} stepplanId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchCasemanagementCaseplanStageplanStepplan(client, caseplanId, stageplanId, stepplanId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/casemanagement/caseplans/{caseplanId}/stageplans/{stageplanId}/stepplans/{stepplanId}';
  path = path.replace('{' + 'caseplanId' + '}', encodeURIComponent(String(caseplanId)));
  path = path.replace('{' + 'stageplanId' + '}', encodeURIComponent(String(stageplanId)));
  path = path.replace('{' + 'stepplanId' + '}', encodeURIComponent(String(stepplanId)));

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
 * Create a Case association.
 * @param {GenesysPKCEClient} client
 * @param {*} caseId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postCasemanagementCaseAssociations(client, caseId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/casemanagement/cases/{caseId}/associations';
  path = path.replace('{' + 'caseId' + '}', encodeURIComponent(String(caseId)));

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
 * Add a comment to a Case.
 * @param {GenesysPKCEClient} client
 * @param {*} caseId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postCasemanagementCaseComments(client, caseId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/casemanagement/cases/{caseId}/comments';
  path = path.replace('{' + 'caseId' + '}', encodeURIComponent(String(caseId)));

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
 * Create a Terminate Job for a Case.
 * @param {GenesysPKCEClient} client
 * @param {*} caseId
 * @param { signal?: AbortSignal } [options]
 */
export async function postCasemanagementCaseTerminateJobs(client, caseId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/casemanagement/cases/{caseId}/terminate/jobs';
  path = path.replace('{' + 'caseId' + '}', encodeURIComponent(String(caseId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('POST', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Add a data schema to a draft Caseplan.
 * @param {GenesysPKCEClient} client
 * @param {*} caseplanId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postCasemanagementCaseplanDataschemas(client, caseplanId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/casemanagement/caseplans/{caseplanId}/dataschemas';
  path = path.replace('{' + 'caseplanId' + '}', encodeURIComponent(String(caseplanId)));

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
 * Publish Caseplan.
 * @param {GenesysPKCEClient} client
 * @param {*} caseplanId
 * @param { signal?: AbortSignal } [options]
 */
export async function postCasemanagementCaseplanPublish(client, caseplanId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/casemanagement/caseplans/{caseplanId}/publish';
  path = path.replace('{' + 'caseplanId' + '}', encodeURIComponent(String(caseplanId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('POST', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Reposition a Stageplan within a draft Caseplan.
 * @param {GenesysPKCEClient} client
 * @param {*} caseplanId
 * @param {*} stageplanId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postCasemanagementCaseplanStageplanReposition(client, caseplanId, stageplanId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/casemanagement/caseplans/{caseplanId}/stageplans/{stageplanId}/reposition';
  path = path.replace('{' + 'caseplanId' + '}', encodeURIComponent(String(caseplanId)));
  path = path.replace('{' + 'stageplanId' + '}', encodeURIComponent(String(stageplanId)));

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
 * Create a Stageplan on a draft Caseplan.
 * @param {GenesysPKCEClient} client
 * @param {*} caseplanId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postCasemanagementCaseplanStageplans(client, caseplanId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/casemanagement/caseplans/{caseplanId}/stageplans';
  path = path.replace('{' + 'caseplanId' + '}', encodeURIComponent(String(caseplanId)));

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
 * Create Caseplan version.
 * @param {GenesysPKCEClient} client
 * @param {*} caseplanId
 * @param { signal?: AbortSignal } [options]
 */
export async function postCasemanagementCaseplanVersions(client, caseplanId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/casemanagement/caseplans/{caseplanId}/versions';
  path = path.replace('{' + 'caseplanId' + '}', encodeURIComponent(String(caseplanId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('POST', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Create a Caseplan.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postCasemanagementCaseplans(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/casemanagement/caseplans';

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
 * Query for Caseplans.
 * 
 * This endpoint supports two filtering modes. The recommended approach uses 'filters' (generic filter model) and 'attributes' (field projection). During the migration period, the legacy fields 'name', 'nameSearchType', and 'divisionIds' remain available as an alternative.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postCasemanagementCaseplansQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/casemanagement/caseplans/query';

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
 * Create a Case.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postCasemanagementCases(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/casemanagement/cases';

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
 * Query for Case associations by interaction.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postCasemanagementCasesAssociationsQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/casemanagement/cases/associations/query';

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
 * Create a Case query job.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postCasemanagementCasesQueryJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/casemanagement/cases/query/jobs';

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
 * Update a data schema on a draft Caseplan.
 * @param {GenesysPKCEClient} client
 * @param {*} caseplanId
 * @param {*} schemaKeyName
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putCasemanagementCaseplanDataschema(client, caseplanId, schemaKeyName, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/casemanagement/caseplans/{caseplanId}/dataschemas/{schemaKeyName}';
  path = path.replace('{' + 'caseplanId' + '}', encodeURIComponent(String(caseplanId)));
  path = path.replace('{' + 'schemaKeyName' + '}', encodeURIComponent(String(schemaKeyName)));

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
 * Update the intake settings for a Caseplan.
 * @param {GenesysPKCEClient} client
 * @param {*} caseplanId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putCasemanagementCaseplanIntakesettings(client, caseplanId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/casemanagement/caseplans/{caseplanId}/intakesettings';
  path = path.replace('{' + 'caseplanId' + '}', encodeURIComponent(String(caseplanId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('PUT', path, {
    query,
    headers,
    body,
    signal,
  });
}

