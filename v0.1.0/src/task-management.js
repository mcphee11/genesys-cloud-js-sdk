import { GenesysPKCEClient } from './client.js';

/**
 * Delete a workbin
 * @param {GenesysPKCEClient} client
 * @param {*} workbinId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteTaskmanagementWorkbin(client, workbinId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/workbins/{workbinId}';
  _path = _path.replace('{' + 'workbinId' + '}', encodeURIComponent(String(workbinId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a workitem
 * @param {GenesysPKCEClient} client
 * @param {*} workitemId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteTaskmanagementWorkitem(client, workitemId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/workitems/{workitemId}';
  _path = _path.replace('{' + 'workitemId' + '}', encodeURIComponent(String(workitemId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a bulk add job
 * @param {GenesysPKCEClient} client
 * @param {*} bulkJobId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteTaskmanagementWorkitemsBulkAddJob(client, bulkJobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/workitems/bulk/add/jobs/{bulkJobId}';
  _path = _path.replace('{' + 'bulkJobId' + '}', encodeURIComponent(String(bulkJobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a Bulk job
 * @param {GenesysPKCEClient} client
 * @param {*} bulkJobId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteTaskmanagementWorkitemsBulkTerminateJob(client, bulkJobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/workitems/bulk/terminate/jobs/{bulkJobId}';
  _path = _path.replace('{' + 'bulkJobId' + '}', encodeURIComponent(String(bulkJobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a schema
 * @param {GenesysPKCEClient} client
 * @param {*} schemaId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteTaskmanagementWorkitemsSchema(client, schemaId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/workitems/schemas/{schemaId}';
  _path = _path.replace('{' + 'schemaId' + '}', encodeURIComponent(String(schemaId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a worktype
 * @param {GenesysPKCEClient} client
 * @param {*} worktypeId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteTaskmanagementWorktype(client, worktypeId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/worktypes/{worktypeId}';
  _path = _path.replace('{' + 'worktypeId' + '}', encodeURIComponent(String(worktypeId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a date based rule
 * @param {GenesysPKCEClient} client
 * @param {*} worktypeId
 * @param {*} ruleId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteTaskmanagementWorktypeFlowsDatebasedRule(client, worktypeId, ruleId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/worktypes/{worktypeId}/flows/datebased/rules/{ruleId}';
  _path = _path.replace('{' + 'worktypeId' + '}', encodeURIComponent(String(worktypeId)));
  _path = _path.replace('{' + 'ruleId' + '}', encodeURIComponent(String(ruleId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a rule
 * @param {GenesysPKCEClient} client
 * @param {*} worktypeId
 * @param {*} ruleId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteTaskmanagementWorktypeFlowsOnattributechangeRule(client, worktypeId, ruleId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/worktypes/{worktypeId}/flows/onattributechange/rules/{ruleId}';
  _path = _path.replace('{' + 'worktypeId' + '}', encodeURIComponent(String(worktypeId)));
  _path = _path.replace('{' + 'ruleId' + '}', encodeURIComponent(String(ruleId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a rule
 * @param {GenesysPKCEClient} client
 * @param {*} worktypeId
 * @param {*} ruleId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteTaskmanagementWorktypeFlowsOncreateRule(client, worktypeId, ruleId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/worktypes/{worktypeId}/flows/oncreate/rules/{ruleId}';
  _path = _path.replace('{' + 'worktypeId' + '}', encodeURIComponent(String(worktypeId)));
  _path = _path.replace('{' + 'ruleId' + '}', encodeURIComponent(String(ruleId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a status
 * @param {GenesysPKCEClient} client
 * @param {*} worktypeId
 * @param {*} statusId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteTaskmanagementWorktypeStatus(client, worktypeId, statusId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/worktypes/{worktypeId}/statuses/{statusId}';
  _path = _path.replace('{' + 'worktypeId' + '}', encodeURIComponent(String(worktypeId)));
  _path = _path.replace('{' + 'statusId' + '}', encodeURIComponent(String(statusId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a workbin
 * @param {GenesysPKCEClient} client
 * @param {*} workbinId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTaskmanagementWorkbin(client, workbinId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/workbins/{workbinId}';
  _path = _path.replace('{' + 'workbinId' + '}', encodeURIComponent(String(workbinId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a listing of a workbin's attribute change history
 * @param {GenesysPKCEClient} client
 * @param {*} workbinId
 * @param { after?: *, pageSize?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getTaskmanagementWorkbinHistory(client, workbinId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { after, pageSize, sortOrder, signal } = options || {};
  let _path = '/api/v2/taskmanagement/workbins/{workbinId}/history';
  _path = _path.replace('{' + 'workbinId' + '}', encodeURIComponent(String(workbinId)));

  const _query = new URLSearchParams();
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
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
 * Get a version of a workbin
 * @param {GenesysPKCEClient} client
 * @param {*} workbinId
 * @param {*} entityVersion
 * @param { signal?: AbortSignal } [options]
 */
export async function getTaskmanagementWorkbinVersion(client, workbinId, entityVersion, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/workbins/{workbinId}/versions/{entityVersion}';
  _path = _path.replace('{' + 'workbinId' + '}', encodeURIComponent(String(workbinId)));
  _path = _path.replace('{' + 'entityVersion' + '}', encodeURIComponent(String(entityVersion)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get all versions of a workbin
 * @param {GenesysPKCEClient} client
 * @param {*} workbinId
 * @param { after?: *, pageSize?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getTaskmanagementWorkbinVersions(client, workbinId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { after, pageSize, sortOrder, signal } = options || {};
  let _path = '/api/v2/taskmanagement/workbins/{workbinId}/versions';
  _path = _path.replace('{' + 'workbinId' + '}', encodeURIComponent(String(workbinId)));

  const _query = new URLSearchParams();
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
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
 * Get a workitem
 * @param {GenesysPKCEClient} client
 * @param {*} workitemId
 * @param { expands?: *, signal?: AbortSignal } [options]
 */
export async function getTaskmanagementWorkitem(client, workitemId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expands, signal } = options || {};
  let _path = '/api/v2/taskmanagement/workitems/{workitemId}';
  _path = _path.replace('{' + 'workitemId' + '}', encodeURIComponent(String(workitemId)));

  const _query = new URLSearchParams();
  if (Array.isArray(expands)) {
    for (const item of expands) {
      if (item !== undefined && item !== null) _query.append('expands', String(item));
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
 * Get a listing of a workitem's attribute change history
 * @param {GenesysPKCEClient} client
 * @param {*} workitemId
 * @param { after?: *, pageSize?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getTaskmanagementWorkitemHistory(client, workitemId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { after, pageSize, sortOrder, signal } = options || {};
  let _path = '/api/v2/taskmanagement/workitems/{workitemId}/history';
  _path = _path.replace('{' + 'workitemId' + '}', encodeURIComponent(String(workitemId)));

  const _query = new URLSearchParams();
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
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
 * Get all wrapup codes added for the given user for a workitem.
 * @param {GenesysPKCEClient} client
 * @param {*} workitemId
 * @param {*} userId
 * @param { expands?: *, after?: *, pageSize?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getTaskmanagementWorkitemUserWrapups(client, workitemId, userId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expands, after, pageSize, sortOrder, signal } = options || {};
  let _path = '/api/v2/taskmanagement/workitems/{workitemId}/users/{userId}/wrapups';
  _path = _path.replace('{' + 'workitemId' + '}', encodeURIComponent(String(workitemId)));
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const _query = new URLSearchParams();
  if (expands !== undefined && expands !== null) {
    _query.set('expands', String(expands));
  }
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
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
 * Get a version of a workitem
 * @param {GenesysPKCEClient} client
 * @param {*} workitemId
 * @param {*} entityVersion
 * @param { signal?: AbortSignal } [options]
 */
export async function getTaskmanagementWorkitemVersion(client, workitemId, entityVersion, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/workitems/{workitemId}/versions/{entityVersion}';
  _path = _path.replace('{' + 'workitemId' + '}', encodeURIComponent(String(workitemId)));
  _path = _path.replace('{' + 'entityVersion' + '}', encodeURIComponent(String(entityVersion)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get all versions of a workitem
 * @param {GenesysPKCEClient} client
 * @param {*} workitemId
 * @param { after?: *, pageSize?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getTaskmanagementWorkitemVersions(client, workitemId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { after, pageSize, sortOrder, signal } = options || {};
  let _path = '/api/v2/taskmanagement/workitems/{workitemId}/versions';
  _path = _path.replace('{' + 'workitemId' + '}', encodeURIComponent(String(workitemId)));

  const _query = new URLSearchParams();
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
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
 * Get all wrapup codes added for all users for a workitem.
 * @param {GenesysPKCEClient} client
 * @param {*} workitemId
 * @param { expands?: *, after?: *, pageSize?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getTaskmanagementWorkitemWrapups(client, workitemId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expands, after, pageSize, sortOrder, signal } = options || {};
  let _path = '/api/v2/taskmanagement/workitems/{workitemId}/wrapups';
  _path = _path.replace('{' + 'workitemId' + '}', encodeURIComponent(String(workitemId)));

  const _query = new URLSearchParams();
  if (expands !== undefined && expands !== null) {
    _query.set('expands', String(expands));
  }
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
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
 * Get the bulk add job associated with the job id.
 * @param {GenesysPKCEClient} client
 * @param {*} bulkJobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTaskmanagementWorkitemsBulkAddJob(client, bulkJobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/workitems/bulk/add/jobs/{bulkJobId}';
  _path = _path.replace('{' + 'bulkJobId' + '}', encodeURIComponent(String(bulkJobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get bulk add job results.
 * @param {GenesysPKCEClient} client
 * @param {*} bulkJobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTaskmanagementWorkitemsBulkAddJobResults(client, bulkJobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/workitems/bulk/add/jobs/{bulkJobId}/results';
  _path = _path.replace('{' + 'bulkJobId' + '}', encodeURIComponent(String(bulkJobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get bulk jobs created by the currently logged in user.
 * @param {GenesysPKCEClient} client
 * @param { after?: *, pageSize?: *, sortOrder?: *, action?: *, signal?: AbortSignal } [options]
 */
export async function getTaskmanagementWorkitemsBulkJobsUsersMe(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { after, pageSize, sortOrder, action, signal } = options || {};
  const _path = '/api/v2/taskmanagement/workitems/bulk/jobs/users/me';

  const _query = new URLSearchParams();
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (action !== undefined && action !== null) {
    _query.set('action', String(action));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the bulk job associated with the job id.
 * @param {GenesysPKCEClient} client
 * @param {*} bulkJobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTaskmanagementWorkitemsBulkTerminateJob(client, bulkJobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/workitems/bulk/terminate/jobs/{bulkJobId}';
  _path = _path.replace('{' + 'bulkJobId' + '}', encodeURIComponent(String(bulkJobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get bulk terminate job results.
 * @param {GenesysPKCEClient} client
 * @param {*} bulkJobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTaskmanagementWorkitemsBulkTerminateJobResults(client, bulkJobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/workitems/bulk/terminate/jobs/{bulkJobId}/results';
  _path = _path.replace('{' + 'bulkJobId' + '}', encodeURIComponent(String(bulkJobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the workitem query job associated with the job id.
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTaskmanagementWorkitemsQueryJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/workitems/query/jobs/{jobId}';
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
 * Get results from for workitem query job
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTaskmanagementWorkitemsQueryJobResults(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/workitems/query/jobs/{jobId}/results';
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
 * Get a schema
 * @param {GenesysPKCEClient} client
 * @param {*} schemaId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTaskmanagementWorkitemsSchema(client, schemaId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/workitems/schemas/{schemaId}';
  _path = _path.replace('{' + 'schemaId' + '}', encodeURIComponent(String(schemaId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a specific version of a schema
 * @param {GenesysPKCEClient} client
 * @param {*} schemaId
 * @param {*} versionId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTaskmanagementWorkitemsSchemaVersion(client, schemaId, versionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/workitems/schemas/{schemaId}/versions/{versionId}';
  _path = _path.replace('{' + 'schemaId' + '}', encodeURIComponent(String(schemaId)));
  _path = _path.replace('{' + 'versionId' + '}', encodeURIComponent(String(versionId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get all versions of a schema
 * @param {GenesysPKCEClient} client
 * @param {*} schemaId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTaskmanagementWorkitemsSchemaVersions(client, schemaId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/workitems/schemas/{schemaId}/versions';
  _path = _path.replace('{' + 'schemaId' + '}', encodeURIComponent(String(schemaId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of schemas.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getTaskmanagementWorkitemsSchemas(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/taskmanagement/workitems/schemas';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a specific named core type.
 * @param {GenesysPKCEClient} client
 * @param {*} coreTypeName
 * @param { signal?: AbortSignal } [options]
 */
export async function getTaskmanagementWorkitemsSchemasCoretype(client, coreTypeName, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/workitems/schemas/coretypes/{coreTypeName}';
  _path = _path.replace('{' + 'coreTypeName' + '}', encodeURIComponent(String(coreTypeName)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the core types from which all schemas are built.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getTaskmanagementWorkitemsSchemasCoretypes(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/taskmanagement/workitems/schemas/coretypes';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get quantitative limits on schemas
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getTaskmanagementWorkitemsSchemasLimits(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/taskmanagement/workitems/schemas/limits';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a worktype
 * @param {GenesysPKCEClient} client
 * @param {*} worktypeId
 * @param { expands?: *, signal?: AbortSignal } [options]
 */
export async function getTaskmanagementWorktype(client, worktypeId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expands, signal } = options || {};
  let _path = '/api/v2/taskmanagement/worktypes/{worktypeId}';
  _path = _path.replace('{' + 'worktypeId' + '}', encodeURIComponent(String(worktypeId)));

  const _query = new URLSearchParams();
  if (Array.isArray(expands)) {
    for (const item of expands) {
      if (item !== undefined && item !== null) _query.append('expands', String(item));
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
 * Get a date based rule
 * @param {GenesysPKCEClient} client
 * @param {*} worktypeId
 * @param {*} ruleId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTaskmanagementWorktypeFlowsDatebasedRule(client, worktypeId, ruleId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/worktypes/{worktypeId}/flows/datebased/rules/{ruleId}';
  _path = _path.replace('{' + 'worktypeId' + '}', encodeURIComponent(String(worktypeId)));
  _path = _path.replace('{' + 'ruleId' + '}', encodeURIComponent(String(ruleId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get all date based rules for a worktype
 * @param {GenesysPKCEClient} client
 * @param {*} worktypeId
 * @param { after?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getTaskmanagementWorktypeFlowsDatebasedRules(client, worktypeId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { after, pageSize, signal } = options || {};
  let _path = '/api/v2/taskmanagement/worktypes/{worktypeId}/flows/datebased/rules';
  _path = _path.replace('{' + 'worktypeId' + '}', encodeURIComponent(String(worktypeId)));

  const _query = new URLSearchParams();
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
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
 * Get an attribute change rule
 * @param {GenesysPKCEClient} client
 * @param {*} worktypeId
 * @param {*} ruleId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTaskmanagementWorktypeFlowsOnattributechangeRule(client, worktypeId, ruleId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/worktypes/{worktypeId}/flows/onattributechange/rules/{ruleId}';
  _path = _path.replace('{' + 'worktypeId' + '}', encodeURIComponent(String(worktypeId)));
  _path = _path.replace('{' + 'ruleId' + '}', encodeURIComponent(String(ruleId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get all attribute-change rules for a worktype
 * @param {GenesysPKCEClient} client
 * @param {*} worktypeId
 * @param { after?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getTaskmanagementWorktypeFlowsOnattributechangeRules(client, worktypeId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { after, pageSize, signal } = options || {};
  let _path = '/api/v2/taskmanagement/worktypes/{worktypeId}/flows/onattributechange/rules';
  _path = _path.replace('{' + 'worktypeId' + '}', encodeURIComponent(String(worktypeId)));

  const _query = new URLSearchParams();
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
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
 * Get an on-create rule
 * @param {GenesysPKCEClient} client
 * @param {*} worktypeId
 * @param {*} ruleId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTaskmanagementWorktypeFlowsOncreateRule(client, worktypeId, ruleId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/worktypes/{worktypeId}/flows/oncreate/rules/{ruleId}';
  _path = _path.replace('{' + 'worktypeId' + '}', encodeURIComponent(String(worktypeId)));
  _path = _path.replace('{' + 'ruleId' + '}', encodeURIComponent(String(ruleId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get all on-create rules for a worktype
 * @param {GenesysPKCEClient} client
 * @param {*} worktypeId
 * @param { after?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getTaskmanagementWorktypeFlowsOncreateRules(client, worktypeId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { after, pageSize, signal } = options || {};
  let _path = '/api/v2/taskmanagement/worktypes/{worktypeId}/flows/oncreate/rules';
  _path = _path.replace('{' + 'worktypeId' + '}', encodeURIComponent(String(worktypeId)));

  const _query = new URLSearchParams();
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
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
 * Get a listing of a worktype's attribute change history
 * @param {GenesysPKCEClient} client
 * @param {*} worktypeId
 * @param { after?: *, pageSize?: *, sortOrder?: *, fields?: *, signal?: AbortSignal } [options]
 */
export async function getTaskmanagementWorktypeHistory(client, worktypeId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { after, pageSize, sortOrder, fields, signal } = options || {};
  let _path = '/api/v2/taskmanagement/worktypes/{worktypeId}/history';
  _path = _path.replace('{' + 'worktypeId' + '}', encodeURIComponent(String(worktypeId)));

  const _query = new URLSearchParams();
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (Array.isArray(fields)) {
    for (const item of fields) {
      if (item !== undefined && item !== null) _query.append('fields', String(item));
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
 * Get a status
 * @param {GenesysPKCEClient} client
 * @param {*} worktypeId
 * @param {*} statusId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTaskmanagementWorktypeStatus(client, worktypeId, statusId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/worktypes/{worktypeId}/statuses/{statusId}';
  _path = _path.replace('{' + 'worktypeId' + '}', encodeURIComponent(String(worktypeId)));
  _path = _path.replace('{' + 'statusId' + '}', encodeURIComponent(String(statusId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get list of statuses for this worktype.
 * @param {GenesysPKCEClient} client
 * @param {*} worktypeId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTaskmanagementWorktypeStatuses(client, worktypeId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/worktypes/{worktypeId}/statuses';
  _path = _path.replace('{' + 'worktypeId' + '}', encodeURIComponent(String(worktypeId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a version of a worktype
 * @param {GenesysPKCEClient} client
 * @param {*} worktypeId
 * @param {*} entityVersion
 * @param { signal?: AbortSignal } [options]
 */
export async function getTaskmanagementWorktypeVersion(client, worktypeId, entityVersion, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/worktypes/{worktypeId}/versions/{entityVersion}';
  _path = _path.replace('{' + 'worktypeId' + '}', encodeURIComponent(String(worktypeId)));
  _path = _path.replace('{' + 'entityVersion' + '}', encodeURIComponent(String(entityVersion)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get all versions of a worktype
 * @param {GenesysPKCEClient} client
 * @param {*} worktypeId
 * @param { after?: *, pageSize?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getTaskmanagementWorktypeVersions(client, worktypeId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { after, pageSize, sortOrder, signal } = options || {};
  let _path = '/api/v2/taskmanagement/worktypes/{worktypeId}/versions';
  _path = _path.replace('{' + 'worktypeId' + '}', encodeURIComponent(String(worktypeId)));

  const _query = new URLSearchParams();
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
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
 * Update the attributes of a workbin
 * @param {GenesysPKCEClient} client
 * @param {*} workbinId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchTaskmanagementWorkbin(client, workbinId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/workbins/{workbinId}';
  _path = _path.replace('{' + 'workbinId' + '}', encodeURIComponent(String(workbinId)));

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
 * Update the attributes of a workitem
 * @param {GenesysPKCEClient} client
 * @param {*} workitemId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchTaskmanagementWorkitem(client, workitemId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/workitems/{workitemId}';
  _path = _path.replace('{' + 'workitemId' + '}', encodeURIComponent(String(workitemId)));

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
 * Attempts to manually assign a specified workitem to a specified user.  Ignores bullseye ring, PAR score, skills, and languages.
 * @param {GenesysPKCEClient} client
 * @param {*} workitemId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchTaskmanagementWorkitemAssignment(client, workitemId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/workitems/{workitemId}/assignment';
  _path = _path.replace('{' + 'workitemId' + '}', encodeURIComponent(String(workitemId)));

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
 * Add/Remove a wrapup code for a given user in a workitem.
 * @param {GenesysPKCEClient} client
 * @param {*} workitemId
 * @param {*} userId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchTaskmanagementWorkitemUserWrapups(client, workitemId, userId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/workitems/{workitemId}/users/{userId}/wrapups';
  _path = _path.replace('{' + 'workitemId' + '}', encodeURIComponent(String(workitemId)));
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
 * Add/Remove a wrapup code for the current user in a workitem.
 * @param {GenesysPKCEClient} client
 * @param {*} workitemId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchTaskmanagementWorkitemUsersMeWrapups(client, workitemId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/workitems/{workitemId}/users/me/wrapups';
  _path = _path.replace('{' + 'workitemId' + '}', encodeURIComponent(String(workitemId)));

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
 * Update workitem bulk add job.
 * @param {GenesysPKCEClient} client
 * @param {*} bulkJobId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchTaskmanagementWorkitemsBulkAddJob(client, bulkJobId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/workitems/bulk/add/jobs/{bulkJobId}';
  _path = _path.replace('{' + 'bulkJobId' + '}', encodeURIComponent(String(bulkJobId)));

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
 * Update workitem bulk terminate job.
 * @param {GenesysPKCEClient} client
 * @param {*} bulkJobId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchTaskmanagementWorkitemsBulkTerminateJob(client, bulkJobId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/workitems/bulk/terminate/jobs/{bulkJobId}';
  _path = _path.replace('{' + 'bulkJobId' + '}', encodeURIComponent(String(bulkJobId)));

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
 * Update the attributes of a worktype
 * @param {GenesysPKCEClient} client
 * @param {*} worktypeId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchTaskmanagementWorktype(client, worktypeId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/worktypes/{worktypeId}';
  _path = _path.replace('{' + 'worktypeId' + '}', encodeURIComponent(String(worktypeId)));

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
 * Update the attributes of a date based rule
 * @param {GenesysPKCEClient} client
 * @param {*} worktypeId
 * @param {*} ruleId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchTaskmanagementWorktypeFlowsDatebasedRule(client, worktypeId, ruleId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/worktypes/{worktypeId}/flows/datebased/rules/{ruleId}';
  _path = _path.replace('{' + 'worktypeId' + '}', encodeURIComponent(String(worktypeId)));
  _path = _path.replace('{' + 'ruleId' + '}', encodeURIComponent(String(ruleId)));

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
 * Update the attributes of a rule
 * @param {GenesysPKCEClient} client
 * @param {*} worktypeId
 * @param {*} ruleId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchTaskmanagementWorktypeFlowsOnattributechangeRule(client, worktypeId, ruleId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/worktypes/{worktypeId}/flows/onattributechange/rules/{ruleId}';
  _path = _path.replace('{' + 'worktypeId' + '}', encodeURIComponent(String(worktypeId)));
  _path = _path.replace('{' + 'ruleId' + '}', encodeURIComponent(String(ruleId)));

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
 * Update the attributes of a rule
 * @param {GenesysPKCEClient} client
 * @param {*} worktypeId
 * @param {*} ruleId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchTaskmanagementWorktypeFlowsOncreateRule(client, worktypeId, ruleId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/worktypes/{worktypeId}/flows/oncreate/rules/{ruleId}';
  _path = _path.replace('{' + 'worktypeId' + '}', encodeURIComponent(String(worktypeId)));
  _path = _path.replace('{' + 'ruleId' + '}', encodeURIComponent(String(ruleId)));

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
 * Update the attributes of a status
 * @param {GenesysPKCEClient} client
 * @param {*} worktypeId
 * @param {*} statusId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchTaskmanagementWorktypeStatus(client, worktypeId, statusId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/worktypes/{worktypeId}/statuses/{statusId}';
  _path = _path.replace('{' + 'worktypeId' + '}', encodeURIComponent(String(worktypeId)));
  _path = _path.replace('{' + 'statusId' + '}', encodeURIComponent(String(statusId)));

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
 * Create a workbin
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTaskmanagementWorkbins(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/taskmanagement/workbins';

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
 * Query for workbins
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTaskmanagementWorkbinsQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/taskmanagement/workbins/query';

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
 * Cancel the assignment process for a workitem that is currently queued for assignment through ACD.
 * @param {GenesysPKCEClient} client
 * @param {*} workitemId
 * @param { signal?: AbortSignal } [options]
 */
export async function postTaskmanagementWorkitemAcdCancel(client, workitemId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/workitems/{workitemId}/acd/cancel';
  _path = _path.replace('{' + 'workitemId' + '}', encodeURIComponent(String(workitemId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Disconnect the assignee of the workitem
 * @param {GenesysPKCEClient} client
 * @param {*} workitemId
 * @param { signal?: AbortSignal } [options]
 */
export async function postTaskmanagementWorkitemDisconnect(client, workitemId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/workitems/{workitemId}/disconnect';
  _path = _path.replace('{' + 'workitemId' + '}', encodeURIComponent(String(workitemId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Terminate a workitem
 * @param {GenesysPKCEClient} client
 * @param {*} workitemId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTaskmanagementWorkitemTerminate(client, workitemId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/workitems/{workitemId}/terminate';
  _path = _path.replace('{' + 'workitemId' + '}', encodeURIComponent(String(workitemId)));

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
 * Create a workitem
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTaskmanagementWorkitems(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/taskmanagement/workitems';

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
 * Create a workitem bulk add job.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTaskmanagementWorkitemsBulkAddJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/taskmanagement/workitems/bulk/add/jobs';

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
 * Create a workitem bulk terminate job.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTaskmanagementWorkitemsBulkTerminateJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/taskmanagement/workitems/bulk/terminate/jobs';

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
 * Query for workitems
 * 
 * This query requires at least one EQ filter on the workbinId, assigneeId, queueId or typeId attributes. A maximum of three filters are allowed.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTaskmanagementWorkitemsQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/taskmanagement/workitems/query';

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
 * Create a workitem query job
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTaskmanagementWorkitemsQueryJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/taskmanagement/workitems/query/jobs';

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
 * Create a schema
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTaskmanagementWorkitemsSchemas(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/taskmanagement/workitems/schemas';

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
 * Add a date based rule to a worktype
 * @param {GenesysPKCEClient} client
 * @param {*} worktypeId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTaskmanagementWorktypeFlowsDatebasedRules(client, worktypeId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/worktypes/{worktypeId}/flows/datebased/rules';
  _path = _path.replace('{' + 'worktypeId' + '}', encodeURIComponent(String(worktypeId)));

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
 * Add an attribute-change rule to a worktype
 * @param {GenesysPKCEClient} client
 * @param {*} worktypeId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTaskmanagementWorktypeFlowsOnattributechangeRules(client, worktypeId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/worktypes/{worktypeId}/flows/onattributechange/rules';
  _path = _path.replace('{' + 'worktypeId' + '}', encodeURIComponent(String(worktypeId)));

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
 * Add an on-create rule to a worktype
 * @param {GenesysPKCEClient} client
 * @param {*} worktypeId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTaskmanagementWorktypeFlowsOncreateRules(client, worktypeId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/worktypes/{worktypeId}/flows/oncreate/rules';
  _path = _path.replace('{' + 'worktypeId' + '}', encodeURIComponent(String(worktypeId)));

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
 * Add a status to a worktype
 * @param {GenesysPKCEClient} client
 * @param {*} worktypeId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTaskmanagementWorktypeStatuses(client, worktypeId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/worktypes/{worktypeId}/statuses';
  _path = _path.replace('{' + 'worktypeId' + '}', encodeURIComponent(String(worktypeId)));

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
 * Create a worktype
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTaskmanagementWorktypes(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/taskmanagement/worktypes';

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
 * Query for worktypes
 * 
 * Optional request field 'expands' may include 'schema' to populate the name on each worktype's schema reference.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTaskmanagementWorktypesQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/taskmanagement/worktypes/query';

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
 * Update a schema
 * @param {GenesysPKCEClient} client
 * @param {*} schemaId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putTaskmanagementWorkitemsSchema(client, schemaId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/taskmanagement/workitems/schemas/{schemaId}';
  _path = _path.replace('{' + 'schemaId' + '}', encodeURIComponent(String(schemaId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

