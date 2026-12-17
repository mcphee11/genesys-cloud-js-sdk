import { GenesysPKCEClient } from './client.js';

/**
 * Deletes a emergency group by ID
 * @param {GenesysPKCEClient} client
 * @param {*} emergencyGroupId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteArchitectEmergencygroup(client, emergencyGroupId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/architect/emergencygroups/{emergencyGroupId}';
  _path = _path.replace('{' + 'emergencyGroupId' + '}', encodeURIComponent(String(emergencyGroupId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a grammar.
 * @param {GenesysPKCEClient} client
 * @param {*} grammarId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteArchitectGrammar(client, grammarId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/architect/grammars/{grammarId}';
  _path = _path.replace('{' + 'grammarId' + '}', encodeURIComponent(String(grammarId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete specified grammar language
 * @param {GenesysPKCEClient} client
 * @param {*} grammarId
 * @param {*} languageCode
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteArchitectGrammarLanguage(client, grammarId, languageCode, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/architect/grammars/{grammarId}/languages/{languageCode}';
  _path = _path.replace('{' + 'grammarId' + '}', encodeURIComponent(String(grammarId)));
  _path = _path.replace('{' + 'languageCode' + '}', encodeURIComponent(String(languageCode)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Clear the DTMF mode file for the grammar language if there is one
 * @param {GenesysPKCEClient} client
 * @param {*} grammarId
 * @param {*} languageCode
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteArchitectGrammarLanguageFilesDtmf(client, grammarId, languageCode, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/architect/grammars/{grammarId}/languages/{languageCode}/files/dtmf';
  _path = _path.replace('{' + 'grammarId' + '}', encodeURIComponent(String(grammarId)));
  _path = _path.replace('{' + 'languageCode' + '}', encodeURIComponent(String(languageCode)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Clear the voice mode file for the grammar language if there is one
 * @param {GenesysPKCEClient} client
 * @param {*} grammarId
 * @param {*} languageCode
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteArchitectGrammarLanguageFilesVoice(client, grammarId, languageCode, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/architect/grammars/{grammarId}/languages/{languageCode}/files/voice';
  _path = _path.replace('{' + 'grammarId' + '}', encodeURIComponent(String(grammarId)));
  _path = _path.replace('{' + 'languageCode' + '}', encodeURIComponent(String(languageCode)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete an IVR Config.
 * @param {GenesysPKCEClient} client
 * @param {*} ivrId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteArchitectIvr(client, ivrId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/architect/ivrs/{ivrId}';
  _path = _path.replace('{' + 'ivrId' + '}', encodeURIComponent(String(ivrId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete specified user prompt
 * @param {GenesysPKCEClient} client
 * @param {*} promptId
 * @param { allResources?: *, signal?: AbortSignal } [options]
 */
export async function deleteArchitectPrompt(client, promptId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { allResources, signal } = options || {};
  let _path = '/api/v2/architect/prompts/{promptId}';
  _path = _path.replace('{' + 'promptId' + '}', encodeURIComponent(String(promptId)));

  const _query = new URLSearchParams();
  if (allResources !== undefined && allResources !== null) {
    _query.set('allResources', String(allResources));
  }

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete specified user prompt resource
 * @param {GenesysPKCEClient} client
 * @param {*} promptId
 * @param {*} languageCode
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteArchitectPromptResource(client, promptId, languageCode, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/architect/prompts/{promptId}/resources/{languageCode}';
  _path = _path.replace('{' + 'promptId' + '}', encodeURIComponent(String(promptId)));
  _path = _path.replace('{' + 'languageCode' + '}', encodeURIComponent(String(languageCode)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete specified user prompt resource audio
 * @param {GenesysPKCEClient} client
 * @param {*} promptId
 * @param {*} languageCode
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteArchitectPromptResourceAudio(client, promptId, languageCode, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/architect/prompts/{promptId}/resources/{languageCode}/audio';
  _path = _path.replace('{' + 'promptId' + '}', encodeURIComponent(String(promptId)));
  _path = _path.replace('{' + 'languageCode' + '}', encodeURIComponent(String(languageCode)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Batch-delete a list of prompts
 * 
 * Multiple IDs can be specified, in which case all specified prompts will be deleted.  Asynchronous.  Notification topic: v2.architect.prompts.{promptId}
 * @param {GenesysPKCEClient} client
 * @param {*} id
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteArchitectPrompts(client, id, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/architect/prompts';

  const _query = new URLSearchParams();
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) _query.append('id', String(item));
    }
  }

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a schedule by id
 * @param {GenesysPKCEClient} client
 * @param {*} scheduleId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteArchitectSchedule(client, scheduleId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/architect/schedules/{scheduleId}';
  _path = _path.replace('{' + 'scheduleId' + '}', encodeURIComponent(String(scheduleId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Deletes a schedule group by ID
 * @param {GenesysPKCEClient} client
 * @param {*} scheduleGroupId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteArchitectSchedulegroup(client, scheduleGroupId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/architect/schedulegroups/{scheduleGroupId}';
  _path = _path.replace('{' + 'scheduleGroupId' + '}', encodeURIComponent(String(scheduleGroupId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a system prompt resource override.
 * @param {GenesysPKCEClient} client
 * @param {*} promptId
 * @param {*} languageCode
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteArchitectSystempromptResource(client, promptId, languageCode, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/architect/systemprompts/{promptId}/resources/{languageCode}';
  _path = _path.replace('{' + 'promptId' + '}', encodeURIComponent(String(promptId)));
  _path = _path.replace('{' + 'languageCode' + '}', encodeURIComponent(String(languageCode)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete flow
 * @param {GenesysPKCEClient} client
 * @param {*} flowId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteFlow(client, flowId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/flows/{flowId}';
  _path = _path.replace('{' + 'flowId' + '}', encodeURIComponent(String(flowId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Deletes a log level for a flow by flow id.
 * 
 * Deletes the associated log level for a flow by flow id
 * @param {GenesysPKCEClient} client
 * @param {*} flowId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteFlowInstancesSettingsLoglevels(client, flowId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/flows/{flowId}/instances/settings/loglevels';
  _path = _path.replace('{' + 'flowId' + '}', encodeURIComponent(String(flowId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Batch-delete a list of flows
 * 
 * Multiple IDs can be specified, in which case all specified flows will be deleted.  Asynchronous.  Notification topic: v2.flows.{flowId}
 * @param {GenesysPKCEClient} client
 * @param {*} id
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteFlows(client, id, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/flows';

  const _query = new URLSearchParams();
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) _query.append('id', String(item));
    }
  }

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * deletes a specific datatable by id
 * 
 * Deletes an entire datatable (including the schema and data) with a given datatableId
 * @param {GenesysPKCEClient} client
 * @param {*} datatableId
 * @param { force?: *, signal?: AbortSignal } [options]
 */
export async function deleteFlowsDatatable(client, datatableId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { force, signal } = options || {};
  let _path = '/api/v2/flows/datatables/{datatableId}';
  _path = _path.replace('{' + 'datatableId' + '}', encodeURIComponent(String(datatableId)));

  const _query = new URLSearchParams();
  if (force !== undefined && force !== null) {
    _query.set('force', String(force));
  }

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a row entry
 * 
 * Deletes a row with a given rowId (the value of the key field).
 * @param {GenesysPKCEClient} client
 * @param {*} datatableId
 * @param {*} rowId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteFlowsDatatableRow(client, datatableId, rowId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/flows/datatables/{datatableId}/rows/{rowId}';
  _path = _path.replace('{' + 'datatableId' + '}', encodeURIComponent(String(datatableId)));
  _path = _path.replace('{' + 'rowId' + '}', encodeURIComponent(String(rowId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Resets the org log level to default, base
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteFlowsInstancesSettingsLoglevelsDefault(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/flows/instances/settings/loglevels/default';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a flow milestone.
 * @param {GenesysPKCEClient} client
 * @param {*} milestoneId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteFlowsMilestone(client, milestoneId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/flows/milestones/{milestoneId}';
  _path = _path.replace('{' + 'milestoneId' + '}', encodeURIComponent(String(milestoneId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get Architect capabilities such as actions, data types, flow types, functions, and languages
 * @param {GenesysPKCEClient} client
 * @param { expand?: *, language?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectCapabilities(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, language, signal } = options || {};
  const _path = '/api/v2/architect/capabilities';

  const _query = new URLSearchParams();
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }
  if (Array.isArray(language)) {
    for (const item of language) {
      if (item !== undefined && item !== null) _query.append('language', String(item));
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
 * Get Dependency Tracking objects that have a given display name
 * @param {GenesysPKCEClient} client
 * @param {*} name
 * @param { pageNumber?: *, pageSize?: *, objectType?: *, consumedResources?: *, consumingResources?: *, consumedResourceType?: *, consumingResourceType?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectDependencytracking(client, name, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, objectType, consumedResources, consumingResources, consumedResourceType, consumingResourceType, signal } = options || {};
  const _path = '/api/v2/architect/dependencytracking';

  const _query = new URLSearchParams();
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (Array.isArray(objectType)) {
    for (const item of objectType) {
      if (item !== undefined && item !== null) _query.append('objectType', String(item));
    }
  }
  if (consumedResources !== undefined && consumedResources !== null) {
    _query.set('consumedResources', String(consumedResources));
  }
  if (consumingResources !== undefined && consumingResources !== null) {
    _query.set('consumingResources', String(consumingResources));
  }
  if (Array.isArray(consumedResourceType)) {
    for (const item of consumedResourceType) {
      if (item !== undefined && item !== null) _query.append('consumedResourceType', String(item));
    }
  }
  if (Array.isArray(consumingResourceType)) {
    for (const item of consumingResourceType) {
      if (item !== undefined && item !== null) _query.append('consumingResourceType', String(item));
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
 * Fetches all pages for getArchitectDependencytracking and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} name
 * @param { pageNumber?: *, pageSize?: *, objectType?: *, consumedResources?: *, consumingResources?: *, consumedResourceType?: *, consumingResourceType?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectDependencytrackingAllPages(client, name, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getArchitectDependencytracking(client, name, nextOpts);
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
 * Get Dependency Tracking build status for an organization
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getArchitectDependencytrackingBuild(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/architect/dependencytracking/build';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get resources that are consumed by a given Dependency Tracking object
 * @param {GenesysPKCEClient} client
 * @param {*} id
 * @param {*} version
 * @param {*} objectType
 * @param { resourceType?: *, pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectDependencytrackingConsumedresources(client, id, version, objectType, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { resourceType, pageNumber, pageSize, signal } = options || {};
  const _path = '/api/v2/architect/dependencytracking/consumedresources';

  const _query = new URLSearchParams();
  if (id !== undefined && id !== null) {
    _query.set('id', String(id));
  }
  if (version !== undefined && version !== null) {
    _query.set('version', String(version));
  }
  if (objectType !== undefined && objectType !== null) {
    _query.set('objectType', String(objectType));
  }
  if (Array.isArray(resourceType)) {
    for (const item of resourceType) {
      if (item !== undefined && item !== null) _query.append('resourceType', String(item));
    }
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
 * Fetches all pages for getArchitectDependencytrackingConsumedresources and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} id
 * @param {*} version
 * @param {*} objectType
 * @param { resourceType?: *, pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectDependencytrackingConsumedresourcesAllPages(client, id, version, objectType, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getArchitectDependencytrackingConsumedresources(client, id, version, objectType, nextOpts);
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
 * Get resources that consume a given Dependency Tracking object
 * @param {GenesysPKCEClient} client
 * @param {*} id
 * @param {*} objectType
 * @param { resourceType?: *, version?: *, pageNumber?: *, pageSize?: *, flowFilter?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectDependencytrackingConsumingresources(client, id, objectType, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { resourceType, version, pageNumber, pageSize, flowFilter, signal } = options || {};
  const _path = '/api/v2/architect/dependencytracking/consumingresources';

  const _query = new URLSearchParams();
  if (id !== undefined && id !== null) {
    _query.set('id', String(id));
  }
  if (objectType !== undefined && objectType !== null) {
    _query.set('objectType', String(objectType));
  }
  if (Array.isArray(resourceType)) {
    for (const item of resourceType) {
      if (item !== undefined && item !== null) _query.append('resourceType', String(item));
    }
  }
  if (version !== undefined && version !== null) {
    _query.set('version', String(version));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (flowFilter !== undefined && flowFilter !== null) {
    _query.set('flowFilter', String(flowFilter));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getArchitectDependencytrackingConsumingresources and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} id
 * @param {*} objectType
 * @param { resourceType?: *, version?: *, pageNumber?: *, pageSize?: *, flowFilter?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectDependencytrackingConsumingresourcesAllPages(client, id, objectType, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getArchitectDependencytrackingConsumingresources(client, id, objectType, nextOpts);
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
 * Get Dependency Tracking objects that consume deleted resources
 * @param {GenesysPKCEClient} client
 * @param { name?: *, objectType?: *, flowFilter?: *, consumedResources?: *, consumedResourceType?: *, pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectDependencytrackingDeletedresourceconsumers(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { name, objectType, flowFilter, consumedResources, consumedResourceType, pageNumber, pageSize, signal } = options || {};
  const _path = '/api/v2/architect/dependencytracking/deletedresourceconsumers';

  const _query = new URLSearchParams();
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (Array.isArray(objectType)) {
    for (const item of objectType) {
      if (item !== undefined && item !== null) _query.append('objectType', String(item));
    }
  }
  if (flowFilter !== undefined && flowFilter !== null) {
    _query.set('flowFilter', String(flowFilter));
  }
  if (consumedResources !== undefined && consumedResources !== null) {
    _query.set('consumedResources', String(consumedResources));
  }
  if (Array.isArray(consumedResourceType)) {
    for (const item of consumedResourceType) {
      if (item !== undefined && item !== null) _query.append('consumedResourceType', String(item));
    }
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
 * Fetches all pages for getArchitectDependencytrackingDeletedresourceconsumers and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { name?: *, objectType?: *, flowFilter?: *, consumedResources?: *, consumedResourceType?: *, pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectDependencytrackingDeletedresourceconsumersAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getArchitectDependencytrackingDeletedresourceconsumers(client, nextOpts);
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
 * Get a Dependency Tracking object
 * @param {GenesysPKCEClient} client
 * @param {*} id
 * @param { version?: *, objectType?: *, consumedResources?: *, consumingResources?: *, consumedResourceType?: *, consumingResourceType?: *, consumedResourceRequest?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectDependencytrackingObject(client, id, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { version, objectType, consumedResources, consumingResources, consumedResourceType, consumingResourceType, consumedResourceRequest, signal } = options || {};
  const _path = '/api/v2/architect/dependencytracking/object';

  const _query = new URLSearchParams();
  if (id !== undefined && id !== null) {
    _query.set('id', String(id));
  }
  if (version !== undefined && version !== null) {
    _query.set('version', String(version));
  }
  if (objectType !== undefined && objectType !== null) {
    _query.set('objectType', String(objectType));
  }
  if (consumedResources !== undefined && consumedResources !== null) {
    _query.set('consumedResources', String(consumedResources));
  }
  if (consumingResources !== undefined && consumingResources !== null) {
    _query.set('consumingResources', String(consumingResources));
  }
  if (Array.isArray(consumedResourceType)) {
    for (const item of consumedResourceType) {
      if (item !== undefined && item !== null) _query.append('consumedResourceType', String(item));
    }
  }
  if (Array.isArray(consumingResourceType)) {
    for (const item of consumingResourceType) {
      if (item !== undefined && item !== null) _query.append('consumingResourceType', String(item));
    }
  }
  if (consumedResourceRequest !== undefined && consumedResourceRequest !== null) {
    _query.set('consumedResourceRequest', String(consumedResourceRequest));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a Dependency Tracking type.
 * @param {GenesysPKCEClient} client
 * @param {*} typeId
 * @param { signal?: AbortSignal } [options]
 */
export async function getArchitectDependencytrackingType(client, typeId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/architect/dependencytracking/types/{typeId}';
  _path = _path.replace('{' + 'typeId' + '}', encodeURIComponent(String(typeId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get Dependency Tracking types.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectDependencytrackingTypes(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, signal } = options || {};
  const _path = '/api/v2/architect/dependencytracking/types';

  const _query = new URLSearchParams();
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
 * Fetches all pages for getArchitectDependencytrackingTypes and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectDependencytrackingTypesAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getArchitectDependencytrackingTypes(client, nextOpts);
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
 * Get Dependency Tracking objects that depend on updated resources
 * @param {GenesysPKCEClient} client
 * @param { name?: *, objectType?: *, consumedResources?: *, consumedResourceType?: *, pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectDependencytrackingUpdatedresourceconsumers(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { name, objectType, consumedResources, consumedResourceType, pageNumber, pageSize, signal } = options || {};
  const _path = '/api/v2/architect/dependencytracking/updatedresourceconsumers';

  const _query = new URLSearchParams();
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (Array.isArray(objectType)) {
    for (const item of objectType) {
      if (item !== undefined && item !== null) _query.append('objectType', String(item));
    }
  }
  if (consumedResources !== undefined && consumedResources !== null) {
    _query.set('consumedResources', String(consumedResources));
  }
  if (Array.isArray(consumedResourceType)) {
    for (const item of consumedResourceType) {
      if (item !== undefined && item !== null) _query.append('consumedResourceType', String(item));
    }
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
 * Fetches all pages for getArchitectDependencytrackingUpdatedresourceconsumers and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { name?: *, objectType?: *, consumedResources?: *, consumedResourceType?: *, pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectDependencytrackingUpdatedresourceconsumersAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getArchitectDependencytrackingUpdatedresourceconsumers(client, nextOpts);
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
 * Gets a emergency group by ID
 * @param {GenesysPKCEClient} client
 * @param {*} emergencyGroupId
 * @param { signal?: AbortSignal } [options]
 */
export async function getArchitectEmergencygroup(client, emergencyGroupId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/architect/emergencygroups/{emergencyGroupId}';
  _path = _path.replace('{' + 'emergencyGroupId' + '}', encodeURIComponent(String(emergencyGroupId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of emergency groups.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, name?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectEmergencygroups(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, sortBy, sortOrder, name, signal } = options || {};
  const _path = '/api/v2/architect/emergencygroups';

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getArchitectEmergencygroups and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, name?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectEmergencygroupsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getArchitectEmergencygroups(client, nextOpts);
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
 * Get a pageable list of basic emergency group objects filterable by query parameters.
 * 
 * This returns emergency groups consisting of name and division. If one or more IDs are specified, the search will fetch emergency groups that match the given ID(s) and not use any additional supplied query parameters in the search.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, id?: *, name?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectEmergencygroupsDivisionviews(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, sortBy, sortOrder, id, name, divisionId, signal } = options || {};
  const _path = '/api/v2/architect/emergencygroups/divisionviews';

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) _query.append('id', String(item));
    }
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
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
 * Fetches all pages for getArchitectEmergencygroupsDivisionviews and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, id?: *, name?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectEmergencygroupsDivisionviewsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getArchitectEmergencygroupsDivisionviews(client, nextOpts);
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
 * Get a grammar
 * 
 * Returns a specified grammar
 * @param {GenesysPKCEClient} client
 * @param {*} grammarId
 * @param { includeFileUrls?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectGrammar(client, grammarId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { includeFileUrls, signal } = options || {};
  let _path = '/api/v2/architect/grammars/{grammarId}';
  _path = _path.replace('{' + 'grammarId' + '}', encodeURIComponent(String(grammarId)));

  const _query = new URLSearchParams();
  if (includeFileUrls !== undefined && includeFileUrls !== null) {
    _query.set('includeFileUrls', String(includeFileUrls));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a grammar language.
 * @param {GenesysPKCEClient} client
 * @param {*} grammarId
 * @param {*} languageCode
 * @param { signal?: AbortSignal } [options]
 */
export async function getArchitectGrammarLanguage(client, grammarId, languageCode, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/architect/grammars/{grammarId}/languages/{languageCode}';
  _path = _path.replace('{' + 'grammarId' + '}', encodeURIComponent(String(grammarId)));
  _path = _path.replace('{' + 'languageCode' + '}', encodeURIComponent(String(languageCode)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a pageable list of grammars, filtered by query parameters
 * 
 * Multiple IDs can be specified, in which case all matching grammars will be returned, and no other parameters will be evaluated.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, id?: *, name?: *, description?: *, nameOrDescription?: *, includeFileUrls?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectGrammars(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, sortBy, sortOrder, id, name, description, nameOrDescription, includeFileUrls, signal } = options || {};
  const _path = '/api/v2/architect/grammars';

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) _query.append('id', String(item));
    }
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (description !== undefined && description !== null) {
    _query.set('description', String(description));
  }
  if (nameOrDescription !== undefined && nameOrDescription !== null) {
    _query.set('nameOrDescription', String(nameOrDescription));
  }
  if (includeFileUrls !== undefined && includeFileUrls !== null) {
    _query.set('includeFileUrls', String(includeFileUrls));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getArchitectGrammars and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, id?: *, name?: *, description?: *, nameOrDescription?: *, includeFileUrls?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectGrammarsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getArchitectGrammars(client, nextOpts);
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
 * Get an IVR config.
 * @param {GenesysPKCEClient} client
 * @param {*} ivrId
 * @param { signal?: AbortSignal } [options]
 */
export async function getArchitectIvr(client, ivrId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/architect/ivrs/{ivrId}';
  _path = _path.replace('{' + 'ivrId' + '}', encodeURIComponent(String(ivrId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get an IVR IdentityResolutionConfig.
 * @param {GenesysPKCEClient} client
 * @param {*} ivrId
 * @param { signal?: AbortSignal } [options]
 */
export async function getArchitectIvrIdentityresolution(client, ivrId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/architect/ivrs/{ivrId}/identityresolution';
  _path = _path.replace('{' + 'ivrId' + '}', encodeURIComponent(String(ivrId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get IVR configs.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, name?: *, dnis?: *, scheduleGroup?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectIvrs(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, sortBy, sortOrder, name, dnis, scheduleGroup, expand, signal } = options || {};
  const _path = '/api/v2/architect/ivrs';

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (dnis !== undefined && dnis !== null) {
    _query.set('dnis', String(dnis));
  }
  if (scheduleGroup !== undefined && scheduleGroup !== null) {
    _query.set('scheduleGroup', String(scheduleGroup));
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
 * Fetches all pages for getArchitectIvrs and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, name?: *, dnis?: *, scheduleGroup?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectIvrsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getArchitectIvrs(client, nextOpts);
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
 * Get a pageable list of basic ivr configuration information objects filterable by query parameters.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, id?: *, name?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectIvrsDivisionviews(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, sortBy, sortOrder, id, name, divisionId, signal } = options || {};
  const _path = '/api/v2/architect/ivrs/divisionviews';

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) _query.append('id', String(item));
    }
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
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
 * Fetches all pages for getArchitectIvrsDivisionviews and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, id?: *, name?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectIvrsDivisionviewsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getArchitectIvrsDivisionviews(client, nextOpts);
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
 * Get specified user prompt
 * @param {GenesysPKCEClient} client
 * @param {*} promptId
 * @param { includeMediaUris?: *, includeResources?: *, language?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectPrompt(client, promptId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { includeMediaUris, includeResources, language, signal } = options || {};
  let _path = '/api/v2/architect/prompts/{promptId}';
  _path = _path.replace('{' + 'promptId' + '}', encodeURIComponent(String(promptId)));

  const _query = new URLSearchParams();
  if (includeMediaUris !== undefined && includeMediaUris !== null) {
    _query.set('includeMediaUris', String(includeMediaUris));
  }
  if (includeResources !== undefined && includeResources !== null) {
    _query.set('includeResources', String(includeResources));
  }
  if (Array.isArray(language)) {
    for (const item of language) {
      if (item !== undefined && item !== null) _query.append('language', String(item));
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
 * Get generated prompt history
 * @param {GenesysPKCEClient} client
 * @param {*} promptId
 * @param {*} historyId
 * @param { pageNumber?: *, pageSize?: *, sortOrder?: *, sortBy?: *, action?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectPromptHistoryHistoryId(client, promptId, historyId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, sortOrder, sortBy, action, signal } = options || {};
  let _path = '/api/v2/architect/prompts/{promptId}/history/{historyId}';
  _path = _path.replace('{' + 'promptId' + '}', encodeURIComponent(String(promptId)));
  _path = _path.replace('{' + 'historyId' + '}', encodeURIComponent(String(historyId)));

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (Array.isArray(action)) {
    for (const item of action) {
      if (item !== undefined && item !== null) _query.append('action', String(item));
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
 * Fetches all pages for getArchitectPromptHistoryHistoryId and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} promptId
 * @param {*} historyId
 * @param { pageNumber?: *, pageSize?: *, sortOrder?: *, sortBy?: *, action?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectPromptHistoryHistoryIdAllPages(client, promptId, historyId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getArchitectPromptHistoryHistoryId(client, promptId, historyId, nextOpts);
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
 * Get specified user prompt resource
 * @param {GenesysPKCEClient} client
 * @param {*} promptId
 * @param {*} languageCode
 * @param { signal?: AbortSignal } [options]
 */
export async function getArchitectPromptResource(client, promptId, languageCode, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/architect/prompts/{promptId}/resources/{languageCode}';
  _path = _path.replace('{' + 'promptId' + '}', encodeURIComponent(String(promptId)));
  _path = _path.replace('{' + 'languageCode' + '}', encodeURIComponent(String(languageCode)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a pageable list of user prompt resources
 * 
 * The returned list is pageable, and query parameters can be used for filtering.
 * @param {GenesysPKCEClient} client
 * @param {*} promptId
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectPromptResources(client, promptId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, signal } = options || {};
  let _path = '/api/v2/architect/prompts/{promptId}/resources';
  _path = _path.replace('{' + 'promptId' + '}', encodeURIComponent(String(promptId)));

  const _query = new URLSearchParams();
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
 * Fetches all pages for getArchitectPromptResources and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} promptId
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectPromptResourcesAllPages(client, promptId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getArchitectPromptResources(client, promptId, nextOpts);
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
 * Get a pageable list of user prompts
 * 
 * The returned list is pageable, and query parameters can be used for filtering.  Multiple names can be specified, in which case all matching prompts will be returned, and no other filters will be evaluated.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, name?: *, description?: *, nameOrDescription?: *, sortBy?: *, sortOrder?: *, includeMediaUris?: *, includeResources?: *, language?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectPrompts(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, name, description, nameOrDescription, sortBy, sortOrder, includeMediaUris, includeResources, language, divisionId, signal } = options || {};
  const _path = '/api/v2/architect/prompts';

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (Array.isArray(name)) {
    for (const item of name) {
      if (item !== undefined && item !== null) _query.append('name', String(item));
    }
  }
  if (description !== undefined && description !== null) {
    _query.set('description', String(description));
  }
  if (nameOrDescription !== undefined && nameOrDescription !== null) {
    _query.set('nameOrDescription', String(nameOrDescription));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (includeMediaUris !== undefined && includeMediaUris !== null) {
    _query.set('includeMediaUris', String(includeMediaUris));
  }
  if (includeResources !== undefined && includeResources !== null) {
    _query.set('includeResources', String(includeResources));
  }
  if (Array.isArray(language)) {
    for (const item of language) {
      if (item !== undefined && item !== null) _query.append('language', String(item));
    }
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
 * Fetches all pages for getArchitectPrompts and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, name?: *, description?: *, nameOrDescription?: *, sortBy?: *, sortOrder?: *, includeMediaUris?: *, includeResources?: *, language?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectPromptsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getArchitectPrompts(client, nextOpts);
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
 * Get a schedule by ID
 * @param {GenesysPKCEClient} client
 * @param {*} scheduleId
 * @param { signal?: AbortSignal } [options]
 */
export async function getArchitectSchedule(client, scheduleId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/architect/schedules/{scheduleId}';
  _path = _path.replace('{' + 'scheduleId' + '}', encodeURIComponent(String(scheduleId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets a schedule group by ID
 * @param {GenesysPKCEClient} client
 * @param {*} scheduleGroupId
 * @param { signal?: AbortSignal } [options]
 */
export async function getArchitectSchedulegroup(client, scheduleGroupId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/architect/schedulegroups/{scheduleGroupId}';
  _path = _path.replace('{' + 'scheduleGroupId' + '}', encodeURIComponent(String(scheduleGroupId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of schedule groups.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, name?: *, scheduleIds?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectSchedulegroups(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, sortBy, sortOrder, name, scheduleIds, divisionId, signal } = options || {};
  const _path = '/api/v2/architect/schedulegroups';

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (scheduleIds !== undefined && scheduleIds !== null) {
    _query.set('scheduleIds', String(scheduleIds));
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
 * Fetches all pages for getArchitectSchedulegroups and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, name?: *, scheduleIds?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectSchedulegroupsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getArchitectSchedulegroups(client, nextOpts);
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
 * Get a pageable list of basic schedule group configuration information objects filterable by query parameters.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, id?: *, name?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectSchedulegroupsDivisionviews(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, sortBy, sortOrder, id, name, divisionId, signal } = options || {};
  const _path = '/api/v2/architect/schedulegroups/divisionviews';

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) _query.append('id', String(item));
    }
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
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
 * Fetches all pages for getArchitectSchedulegroupsDivisionviews and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, id?: *, name?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectSchedulegroupsDivisionviewsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getArchitectSchedulegroupsDivisionviews(client, nextOpts);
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
 * Get a list of schedules.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, name?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectSchedules(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, sortBy, sortOrder, name, divisionId, signal } = options || {};
  const _path = '/api/v2/architect/schedules';

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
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
 * Fetches all pages for getArchitectSchedules and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, name?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectSchedulesAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getArchitectSchedules(client, nextOpts);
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
 * Get a pageable list of basic schedule configuration information objects filterable by query parameters.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, id?: *, name?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectSchedulesDivisionviews(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, sortBy, sortOrder, id, name, divisionId, signal } = options || {};
  const _path = '/api/v2/architect/schedules/divisionviews';

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) _query.append('id', String(item));
    }
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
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
 * Fetches all pages for getArchitectSchedulesDivisionviews and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, id?: *, name?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectSchedulesDivisionviewsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getArchitectSchedulesDivisionviews(client, nextOpts);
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
 * Get a system prompt
 * @param {GenesysPKCEClient} client
 * @param {*} promptId
 * @param { includeMediaUris?: *, includeResources?: *, language?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectSystemprompt(client, promptId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { includeMediaUris, includeResources, language, signal } = options || {};
  let _path = '/api/v2/architect/systemprompts/{promptId}';
  _path = _path.replace('{' + 'promptId' + '}', encodeURIComponent(String(promptId)));

  const _query = new URLSearchParams();
  if (includeMediaUris !== undefined && includeMediaUris !== null) {
    _query.set('includeMediaUris', String(includeMediaUris));
  }
  if (includeResources !== undefined && includeResources !== null) {
    _query.set('includeResources', String(includeResources));
  }
  if (Array.isArray(language)) {
    for (const item of language) {
      if (item !== undefined && item !== null) _query.append('language', String(item));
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
 * Get generated prompt history
 * @param {GenesysPKCEClient} client
 * @param {*} promptId
 * @param {*} historyId
 * @param { pageNumber?: *, pageSize?: *, sortOrder?: *, sortBy?: *, action?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectSystempromptHistoryHistoryId(client, promptId, historyId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, sortOrder, sortBy, action, signal } = options || {};
  let _path = '/api/v2/architect/systemprompts/{promptId}/history/{historyId}';
  _path = _path.replace('{' + 'promptId' + '}', encodeURIComponent(String(promptId)));
  _path = _path.replace('{' + 'historyId' + '}', encodeURIComponent(String(historyId)));

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (Array.isArray(action)) {
    for (const item of action) {
      if (item !== undefined && item !== null) _query.append('action', String(item));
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
 * Fetches all pages for getArchitectSystempromptHistoryHistoryId and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} promptId
 * @param {*} historyId
 * @param { pageNumber?: *, pageSize?: *, sortOrder?: *, sortBy?: *, action?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectSystempromptHistoryHistoryIdAllPages(client, promptId, historyId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getArchitectSystempromptHistoryHistoryId(client, promptId, historyId, nextOpts);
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
 * Get a system prompt resource.
 * @param {GenesysPKCEClient} client
 * @param {*} promptId
 * @param {*} languageCode
 * @param { signal?: AbortSignal } [options]
 */
export async function getArchitectSystempromptResource(client, promptId, languageCode, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/architect/systemprompts/{promptId}/resources/{languageCode}';
  _path = _path.replace('{' + 'promptId' + '}', encodeURIComponent(String(promptId)));
  _path = _path.replace('{' + 'languageCode' + '}', encodeURIComponent(String(languageCode)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get system prompt resources.
 * @param {GenesysPKCEClient} client
 * @param {*} promptId
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectSystempromptResources(client, promptId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, sortBy, sortOrder, signal } = options || {};
  let _path = '/api/v2/architect/systemprompts/{promptId}/resources';
  _path = _path.replace('{' + 'promptId' + '}', encodeURIComponent(String(promptId)));

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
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
 * Fetches all pages for getArchitectSystempromptResources and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} promptId
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectSystempromptResourcesAllPages(client, promptId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getArchitectSystempromptResources(client, promptId, nextOpts);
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
 * Get System Prompts
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, name?: *, description?: *, nameOrDescription?: *, includeMediaUris?: *, includeResources?: *, language?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectSystemprompts(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, sortBy, sortOrder, name, description, nameOrDescription, includeMediaUris, includeResources, language, signal } = options || {};
  const _path = '/api/v2/architect/systemprompts';

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (description !== undefined && description !== null) {
    _query.set('description', String(description));
  }
  if (nameOrDescription !== undefined && nameOrDescription !== null) {
    _query.set('nameOrDescription', String(nameOrDescription));
  }
  if (includeMediaUris !== undefined && includeMediaUris !== null) {
    _query.set('includeMediaUris', String(includeMediaUris));
  }
  if (includeResources !== undefined && includeResources !== null) {
    _query.set('includeResources', String(includeResources));
  }
  if (Array.isArray(language)) {
    for (const item of language) {
      if (item !== undefined && item !== null) _query.append('language', String(item));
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
 * Fetches all pages for getArchitectSystemprompts and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, name?: *, description?: *, nameOrDescription?: *, includeMediaUris?: *, includeResources?: *, language?: *, signal?: AbortSignal } [options]
 */
export async function getArchitectSystempromptsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getArchitectSystemprompts(client, nextOpts);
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
 * Get flow
 * @param {GenesysPKCEClient} client
 * @param {*} flowId
 * @param { deleted?: *, signal?: AbortSignal } [options]
 */
export async function getFlow(client, flowId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { deleted, signal } = options || {};
  let _path = '/api/v2/flows/{flowId}';
  _path = _path.replace('{' + 'flowId' + '}', encodeURIComponent(String(flowId)));

  const _query = new URLSearchParams();
  if (deleted !== undefined && deleted !== null) {
    _query.set('deleted', String(deleted));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get generated flow history
 * @param {GenesysPKCEClient} client
 * @param {*} flowId
 * @param {*} historyId
 * @param { pageNumber?: *, pageSize?: *, sortOrder?: *, sortBy?: *, action?: *, signal?: AbortSignal } [options]
 */
export async function getFlowHistoryHistoryId(client, flowId, historyId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, sortOrder, sortBy, action, signal } = options || {};
  let _path = '/api/v2/flows/{flowId}/history/{historyId}';
  _path = _path.replace('{' + 'flowId' + '}', encodeURIComponent(String(flowId)));
  _path = _path.replace('{' + 'historyId' + '}', encodeURIComponent(String(historyId)));

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (Array.isArray(action)) {
    for (const item of action) {
      if (item !== undefined && item !== null) _query.append('action', String(item));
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
 * Fetches all pages for getFlowHistoryHistoryId and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} flowId
 * @param {*} historyId
 * @param { pageNumber?: *, pageSize?: *, sortOrder?: *, sortBy?: *, action?: *, signal?: AbortSignal } [options]
 */
export async function getFlowHistoryHistoryIdAllPages(client, flowId, historyId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getFlowHistoryHistoryId(client, flowId, historyId, nextOpts);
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
 * Retrieves the log level for a flow by flow id.
 * @param {GenesysPKCEClient} client
 * @param {*} flowId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getFlowInstancesSettingsLoglevels(client, flowId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/flows/{flowId}/instances/settings/loglevels';
  _path = _path.replace('{' + 'flowId' + '}', encodeURIComponent(String(flowId)));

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
 * Get the latest configuration for flow
 * @param {GenesysPKCEClient} client
 * @param {*} flowId
 * @param { deleted?: *, signal?: AbortSignal } [options]
 */
export async function getFlowLatestconfiguration(client, flowId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { deleted, signal } = options || {};
  let _path = '/api/v2/flows/{flowId}/latestconfiguration';
  _path = _path.replace('{' + 'flowId' + '}', encodeURIComponent(String(flowId)));

  const _query = new URLSearchParams();
  if (deleted !== undefined && deleted !== null) {
    _query.set('deleted', String(deleted));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get flow version
 * @param {GenesysPKCEClient} client
 * @param {*} flowId
 * @param {*} versionId
 * @param { deleted?: *, signal?: AbortSignal } [options]
 */
export async function getFlowVersion(client, flowId, versionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { deleted, signal } = options || {};
  let _path = '/api/v2/flows/{flowId}/versions/{versionId}';
  _path = _path.replace('{' + 'flowId' + '}', encodeURIComponent(String(flowId)));
  _path = _path.replace('{' + 'versionId' + '}', encodeURIComponent(String(versionId)));

  const _query = new URLSearchParams();
  if (deleted !== undefined && deleted !== null) {
    _query.set('deleted', String(deleted));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get flow version configuration
 * @param {GenesysPKCEClient} client
 * @param {*} flowId
 * @param {*} versionId
 * @param { deleted?: *, signal?: AbortSignal } [options]
 */
export async function getFlowVersionConfiguration(client, flowId, versionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { deleted, signal } = options || {};
  let _path = '/api/v2/flows/{flowId}/versions/{versionId}/configuration';
  _path = _path.replace('{' + 'flowId' + '}', encodeURIComponent(String(flowId)));
  _path = _path.replace('{' + 'versionId' + '}', encodeURIComponent(String(versionId)));

  const _query = new URLSearchParams();
  if (deleted !== undefined && deleted !== null) {
    _query.set('deleted', String(deleted));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get overall health scores for all intents present in the NLU domain version associated with the bot flow version.
 * @param {GenesysPKCEClient} client
 * @param {*} flowId
 * @param {*} versionId
 * @param { language?: *, signal?: AbortSignal } [options]
 */
export async function getFlowVersionHealth(client, flowId, versionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { language, signal } = options || {};
  let _path = '/api/v2/flows/{flowId}/versions/{versionId}/health';
  _path = _path.replace('{' + 'flowId' + '}', encodeURIComponent(String(flowId)));
  _path = _path.replace('{' + 'versionId' + '}', encodeURIComponent(String(versionId)));

  const _query = new URLSearchParams();
  if (language !== undefined && language !== null) {
    _query.set('language', String(language));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get health scores and other health metrics for a specific intent. This includes the health metrics for each utterance in an intent.
 * @param {GenesysPKCEClient} client
 * @param {*} flowId
 * @param {*} versionId
 * @param {*} intentId
 * @param {*} language
 * @param { signal?: AbortSignal } [options]
 */
export async function getFlowVersionIntentHealth(client, flowId, versionId, intentId, language, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/flows/{flowId}/versions/{versionId}/intents/{intentId}/health';
  _path = _path.replace('{' + 'flowId' + '}', encodeURIComponent(String(flowId)));
  _path = _path.replace('{' + 'versionId' + '}', encodeURIComponent(String(versionId)));
  _path = _path.replace('{' + 'intentId' + '}', encodeURIComponent(String(intentId)));

  const _query = new URLSearchParams();
  if (language !== undefined && language !== null) {
    _query.set('language', String(language));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get health metrics associated with a specific utterance of an intent.
 * @param {GenesysPKCEClient} client
 * @param {*} flowId
 * @param {*} versionId
 * @param {*} intentId
 * @param {*} utteranceId
 * @param {*} language
 * @param { signal?: AbortSignal } [options]
 */
export async function getFlowVersionIntentUtteranceHealth(client, flowId, versionId, intentId, utteranceId, language, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/flows/{flowId}/versions/{versionId}/intents/{intentId}/utterances/{utteranceId}/health';
  _path = _path.replace('{' + 'flowId' + '}', encodeURIComponent(String(flowId)));
  _path = _path.replace('{' + 'versionId' + '}', encodeURIComponent(String(versionId)));
  _path = _path.replace('{' + 'intentId' + '}', encodeURIComponent(String(intentId)));
  _path = _path.replace('{' + 'utteranceId' + '}', encodeURIComponent(String(utteranceId)));

  const _query = new URLSearchParams();
  if (language !== undefined && language !== null) {
    _query.set('language', String(language));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get flow version list
 * @param {GenesysPKCEClient} client
 * @param {*} flowId
 * @param { pageNumber?: *, pageSize?: *, deleted?: *, signal?: AbortSignal } [options]
 */
export async function getFlowVersions(client, flowId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, deleted, signal } = options || {};
  let _path = '/api/v2/flows/{flowId}/versions';
  _path = _path.replace('{' + 'flowId' + '}', encodeURIComponent(String(flowId)));

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (deleted !== undefined && deleted !== null) {
    _query.set('deleted', String(deleted));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getFlowVersions and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} flowId
 * @param { pageNumber?: *, pageSize?: *, deleted?: *, signal?: AbortSignal } [options]
 */
export async function getFlowVersionsAllPages(client, flowId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getFlowVersions(client, flowId, nextOpts);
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
 * Get a pageable list of flows, filtered by query parameters
 * 
 * If one or more IDs are specified, the search will fetch flows that match the given ID(s) and not use any additional supplied query parameters in the search.
 * @param {GenesysPKCEClient} client
 * @param { type?: *, pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, id?: *, name?: *, description?: *, nameOrDescription?: *, publishVersionId?: *, editableBy?: *, lockedBy?: *, lockedByClientId?: *, secure?: *, deleted?: *, includeSchemas?: *, virtualAgentEnabled?: *, publishedAfter?: *, publishedBefore?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getFlows(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { type, pageNumber, pageSize, sortBy, sortOrder, id, name, description, nameOrDescription, publishVersionId, editableBy, lockedBy, lockedByClientId, secure, deleted, includeSchemas, virtualAgentEnabled, publishedAfter, publishedBefore, divisionId, signal } = options || {};
  const _path = '/api/v2/flows';

  const _query = new URLSearchParams();
  if (Array.isArray(type)) {
    for (const item of type) {
      if (item !== undefined && item !== null) _query.append('type', String(item));
    }
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) _query.append('id', String(item));
    }
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (description !== undefined && description !== null) {
    _query.set('description', String(description));
  }
  if (nameOrDescription !== undefined && nameOrDescription !== null) {
    _query.set('nameOrDescription', String(nameOrDescription));
  }
  if (publishVersionId !== undefined && publishVersionId !== null) {
    _query.set('publishVersionId', String(publishVersionId));
  }
  if (editableBy !== undefined && editableBy !== null) {
    _query.set('editableBy', String(editableBy));
  }
  if (lockedBy !== undefined && lockedBy !== null) {
    _query.set('lockedBy', String(lockedBy));
  }
  if (lockedByClientId !== undefined && lockedByClientId !== null) {
    _query.set('lockedByClientId', String(lockedByClientId));
  }
  if (secure !== undefined && secure !== null) {
    _query.set('secure', String(secure));
  }
  if (deleted !== undefined && deleted !== null) {
    _query.set('deleted', String(deleted));
  }
  if (includeSchemas !== undefined && includeSchemas !== null) {
    _query.set('includeSchemas', String(includeSchemas));
  }
  if (virtualAgentEnabled !== undefined && virtualAgentEnabled !== null) {
    _query.set('virtualAgentEnabled', String(virtualAgentEnabled));
  }
  if (publishedAfter !== undefined && publishedAfter !== null) {
    _query.set('publishedAfter', String(publishedAfter));
  }
  if (publishedBefore !== undefined && publishedBefore !== null) {
    _query.set('publishedBefore', String(publishedBefore));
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
 * Fetches all pages for getFlows and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { type?: *, pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, id?: *, name?: *, description?: *, nameOrDescription?: *, publishVersionId?: *, editableBy?: *, lockedBy?: *, lockedByClientId?: *, secure?: *, deleted?: *, includeSchemas?: *, virtualAgentEnabled?: *, publishedAfter?: *, publishedBefore?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getFlowsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getFlows(client, nextOpts);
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
 * Returns a specific datatable by id
 * 
 * Given a datatableId returns the datatable object and schema associated with it.
 * @param {GenesysPKCEClient} client
 * @param {*} datatableId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getFlowsDatatable(client, datatableId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/flows/datatables/{datatableId}';
  _path = _path.replace('{' + 'datatableId' + '}', encodeURIComponent(String(datatableId)));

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
 * Returns the state information about an export job.
 * @param {GenesysPKCEClient} client
 * @param {*} datatableId
 * @param {*} exportJobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getFlowsDatatableExportJob(client, datatableId, exportJobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/flows/datatables/{datatableId}/export/jobs/{exportJobId}';
  _path = _path.replace('{' + 'datatableId' + '}', encodeURIComponent(String(datatableId)));
  _path = _path.replace('{' + 'exportJobId' + '}', encodeURIComponent(String(exportJobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Returns the state information about an import job.
 * @param {GenesysPKCEClient} client
 * @param {*} datatableId
 * @param {*} importJobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getFlowsDatatableImportJob(client, datatableId, importJobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/flows/datatables/{datatableId}/import/jobs/{importJobId}';
  _path = _path.replace('{' + 'datatableId' + '}', encodeURIComponent(String(datatableId)));
  _path = _path.replace('{' + 'importJobId' + '}', encodeURIComponent(String(importJobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get all recent import jobs
 * @param {GenesysPKCEClient} client
 * @param {*} datatableId
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getFlowsDatatableImportJobs(client, datatableId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, signal } = options || {};
  let _path = '/api/v2/flows/datatables/{datatableId}/import/jobs';
  _path = _path.replace('{' + 'datatableId' + '}', encodeURIComponent(String(datatableId)));

  const _query = new URLSearchParams();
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
 * Fetches all pages for getFlowsDatatableImportJobs and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} datatableId
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getFlowsDatatableImportJobsAllPages(client, datatableId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getFlowsDatatableImportJobs(client, datatableId, nextOpts);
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
 * Returns a specific row for the datatable
 * 
 * Given a datatableId and a rowId (the value of the key field) this will return the full row contents for that rowId.
 * @param {GenesysPKCEClient} client
 * @param {*} datatableId
 * @param {*} rowId
 * @param { showbrief?: *, signal?: AbortSignal } [options]
 */
export async function getFlowsDatatableRow(client, datatableId, rowId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { showbrief, signal } = options || {};
  let _path = '/api/v2/flows/datatables/{datatableId}/rows/{rowId}';
  _path = _path.replace('{' + 'datatableId' + '}', encodeURIComponent(String(datatableId)));
  _path = _path.replace('{' + 'rowId' + '}', encodeURIComponent(String(rowId)));

  const _query = new URLSearchParams();
  if (showbrief !== undefined && showbrief !== null) {
    _query.set('showbrief', String(showbrief));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Returns the rows for the datatable with the given id
 * 
 * Returns all of the rows for the datatable with the given datatableId.  By default this will just be a truncated list returning the key for each row. Set showBrief to false to return all of the row contents.
 * @param {GenesysPKCEClient} client
 * @param {*} datatableId
 * @param { pageNumber?: *, pageSize?: *, showbrief?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getFlowsDatatableRows(client, datatableId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, showbrief, sortOrder, signal } = options || {};
  let _path = '/api/v2/flows/datatables/{datatableId}/rows';
  _path = _path.replace('{' + 'datatableId' + '}', encodeURIComponent(String(datatableId)));

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (showbrief !== undefined && showbrief !== null) {
    _query.set('showbrief', String(showbrief));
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
 * Fetches all pages for getFlowsDatatableRows and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} datatableId
 * @param { pageNumber?: *, pageSize?: *, showbrief?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getFlowsDatatableRowsAllPages(client, datatableId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getFlowsDatatableRows(client, datatableId, nextOpts);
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
 * Retrieve a list of datatables for the org
 * 
 * Returns a metadata list of the datatables associated with this org, including datatableId, name and description.
 * @param {GenesysPKCEClient} client
 * @param { expand?: *, pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, divisionId?: *, name?: *, signal?: AbortSignal } [options]
 */
export async function getFlowsDatatables(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, pageNumber, pageSize, sortBy, sortOrder, divisionId, name, signal } = options || {};
  const _path = '/api/v2/flows/datatables';

  const _query = new URLSearchParams();
  if (expand !== undefined && expand !== null) {
    _query.set('expand', String(expand));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (Array.isArray(divisionId)) {
    for (const item of divisionId) {
      if (item !== undefined && item !== null) _query.append('divisionId', String(item));
    }
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getFlowsDatatables and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { expand?: *, pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, divisionId?: *, name?: *, signal?: AbortSignal } [options]
 */
export async function getFlowsDatatablesAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getFlowsDatatables(client, nextOpts);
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
 * Returns a specific datatable by id
 * 
 * Given a datatableId returns the datatable object and schema associated with it.
 * @param {GenesysPKCEClient} client
 * @param {*} datatableId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getFlowsDatatablesDivisionview(client, datatableId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/flows/datatables/divisionviews/{datatableId}';
  _path = _path.replace('{' + 'datatableId' + '}', encodeURIComponent(String(datatableId)));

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
 * Retrieve a list of datatables for the org
 * 
 * Returns a metadata list of the datatables associated with this org, including datatableId, name and description.
 * @param {GenesysPKCEClient} client
 * @param { expand?: *, pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, divisionId?: *, name?: *, signal?: AbortSignal } [options]
 */
export async function getFlowsDatatablesDivisionviews(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, pageNumber, pageSize, sortBy, sortOrder, divisionId, name, signal } = options || {};
  const _path = '/api/v2/flows/datatables/divisionviews';

  const _query = new URLSearchParams();
  if (expand !== undefined && expand !== null) {
    _query.set('expand', String(expand));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (Array.isArray(divisionId)) {
    for (const item of divisionId) {
      if (item !== undefined && item !== null) _query.append('divisionId', String(item));
    }
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getFlowsDatatablesDivisionviews and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { expand?: *, pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, divisionId?: *, name?: *, signal?: AbortSignal } [options]
 */
export async function getFlowsDatatablesDivisionviewsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getFlowsDatatablesDivisionviews(client, nextOpts);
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
 * Get a pageable list of basic flow information objects filterable by query parameters.
 * 
 * This returns a simplified version of /flow consisting of name and type. If one or more IDs are specified, the search will fetch flows that match the given ID(s) and not use any additional supplied query parameters in the search.
 * @param {GenesysPKCEClient} client
 * @param { type?: *, pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, id?: *, name?: *, publishVersionId?: *, publishedAfter?: *, publishedBefore?: *, divisionId?: *, includeSchemas?: *, signal?: AbortSignal } [options]
 */
export async function getFlowsDivisionviews(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { type, pageNumber, pageSize, sortBy, sortOrder, id, name, publishVersionId, publishedAfter, publishedBefore, divisionId, includeSchemas, signal } = options || {};
  const _path = '/api/v2/flows/divisionviews';

  const _query = new URLSearchParams();
  if (Array.isArray(type)) {
    for (const item of type) {
      if (item !== undefined && item !== null) _query.append('type', String(item));
    }
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) _query.append('id', String(item));
    }
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (publishVersionId !== undefined && publishVersionId !== null) {
    _query.set('publishVersionId', String(publishVersionId));
  }
  if (publishedAfter !== undefined && publishedAfter !== null) {
    _query.set('publishedAfter', String(publishedAfter));
  }
  if (publishedBefore !== undefined && publishedBefore !== null) {
    _query.set('publishedBefore', String(publishedBefore));
  }
  if (Array.isArray(divisionId)) {
    for (const item of divisionId) {
      if (item !== undefined && item !== null) _query.append('divisionId', String(item));
    }
  }
  if (includeSchemas !== undefined && includeSchemas !== null) {
    _query.set('includeSchemas', String(includeSchemas));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getFlowsDivisionviews and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { type?: *, pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, id?: *, name?: *, publishVersionId?: *, publishedAfter?: *, publishedBefore?: *, divisionId?: *, includeSchemas?: *, signal?: AbortSignal } [options]
 */
export async function getFlowsDivisionviewsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getFlowsDivisionviews(client, nextOpts);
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
 * Get a flow execution's details. Flow execution details are available for several days after the flow is started.
 * @param {GenesysPKCEClient} client
 * @param {*} flowExecutionId
 * @param { signal?: AbortSignal } [options]
 */
export async function getFlowsExecution(client, flowExecutionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/flows/executions/{flowExecutionId}';
  _path = _path.replace('{' + 'flowExecutionId' + '}', encodeURIComponent(String(flowExecutionId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetch Architect Export Job Status
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getFlowsExportJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/flows/export/jobs/{jobId}';
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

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
 * Start a process (job) to prepare a download of a singular flow execution data instance by Id
 * 
 * Returns a JobResult object that contains an ID that can be used to check status and/or download links when the process (job) is complete.
 * @param {GenesysPKCEClient} client
 * @param {*} instanceId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getFlowsInstance(client, instanceId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/flows/instances/{instanceId}';
  _path = _path.replace('{' + 'instanceId' + '}', encodeURIComponent(String(instanceId)));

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
 * Get the status and/or results of an asynchronous flow execution data retrieval job
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getFlowsInstancesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/flows/instances/jobs/{jobId}';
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
 * Retrieve a list of capabilities that the org can use to query for execution data
 * 
 * Returns the queryable parameters that can be used to build a query for execution data.
 * @param {GenesysPKCEClient} client
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getFlowsInstancesQuerycapabilities(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  const _path = '/api/v2/flows/instances/querycapabilities';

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
 * Get the execution history enabled setting.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getFlowsInstancesSettingsExecutiondata(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/flows/instances/settings/executiondata';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Retrieve a list of LogLevels for the organization.
 * 
 * Returns a paged set of LogLevels per flow id
 * @param {GenesysPKCEClient} client
 * @param { expand?: *, pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getFlowsInstancesSettingsLoglevels(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, pageNumber, pageSize, signal } = options || {};
  const _path = '/api/v2/flows/instances/settings/loglevels';

  const _query = new URLSearchParams();
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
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
 * Fetches all pages for getFlowsInstancesSettingsLoglevels and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { expand?: *, pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getFlowsInstancesSettingsLoglevelsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getFlowsInstancesSettingsLoglevels(client, nextOpts);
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
 * Gets the available flow log level characteristics for this organization.
 * 
 * Log levels can be customized and this returns the set of available characteristics that can be enabled/disabled.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getFlowsInstancesSettingsLoglevelsCharacteristics(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/flows/instances/settings/loglevels/characteristics';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Returns the flow default log level.
 * 
 * Returns the flow default log level which will be used if no specific flow id log level is found.
 * @param {GenesysPKCEClient} client
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getFlowsInstancesSettingsLoglevelsDefault(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  const _path = '/api/v2/flows/instances/settings/loglevels/default';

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
 * Fetch Architect Job Status
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getFlowsJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/flows/jobs/{jobId}';
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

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
 * Look up flows by ID
 * 
 * Returns only flows matching the specified ID(s). Returns an empty listing if no flows match the given IDs.
 * @param {GenesysPKCEClient} client
 * @param {*} id
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getFlowsLookup(client, id, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, sortBy, sortOrder, signal } = options || {};
  const _path = '/api/v2/flows/lookup';

  const _query = new URLSearchParams();
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) _query.append('id', String(item));
    }
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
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
 * Fetches all pages for getFlowsLookup and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} id
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getFlowsLookupAllPages(client, id, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getFlowsLookup(client, id, nextOpts);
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
 * Get a flow milestone
 * 
 * Returns a specified flow milestone
 * @param {GenesysPKCEClient} client
 * @param {*} milestoneId
 * @param { signal?: AbortSignal } [options]
 */
export async function getFlowsMilestone(client, milestoneId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/flows/milestones/{milestoneId}';
  _path = _path.replace('{' + 'milestoneId' + '}', encodeURIComponent(String(milestoneId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a pageable list of flow milestones, filtered by query parameters
 * 
 * Multiple IDs can be specified, in which case all matching flow milestones will be returned, and no other parameters will be evaluated.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, id?: *, name?: *, description?: *, nameOrDescription?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getFlowsMilestones(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, sortBy, sortOrder, id, name, description, nameOrDescription, divisionId, signal } = options || {};
  const _path = '/api/v2/flows/milestones';

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) _query.append('id', String(item));
    }
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (description !== undefined && description !== null) {
    _query.set('description', String(description));
  }
  if (nameOrDescription !== undefined && nameOrDescription !== null) {
    _query.set('nameOrDescription', String(nameOrDescription));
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
 * Fetches all pages for getFlowsMilestones and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, id?: *, name?: *, description?: *, nameOrDescription?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getFlowsMilestonesAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getFlowsMilestones(client, nextOpts);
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
 * Get a pageable list of basic flow milestone information objects filterable by query parameters.
 * 
 * This returns flow milestones consisting of name and division. If one or more IDs are specified, the search will fetch flow milestones that match the given ID(s) and not use any additional supplied query parameters in the search.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, id?: *, name?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getFlowsMilestonesDivisionviews(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, sortBy, sortOrder, id, name, divisionId, signal } = options || {};
  const _path = '/api/v2/flows/milestones/divisionviews';

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) _query.append('id', String(item));
    }
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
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
 * Fetches all pages for getFlowsMilestonesDivisionviews and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, id?: *, name?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getFlowsMilestonesDivisionviewsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getFlowsMilestonesDivisionviews(client, nextOpts);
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
 * Get a flow outcome
 * 
 * Returns a specified flow outcome
 * @param {GenesysPKCEClient} client
 * @param {*} flowOutcomeId
 * @param { signal?: AbortSignal } [options]
 */
export async function getFlowsOutcome(client, flowOutcomeId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/flows/outcomes/{flowOutcomeId}';
  _path = _path.replace('{' + 'flowOutcomeId' + '}', encodeURIComponent(String(flowOutcomeId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a pageable list of flow outcomes, filtered by query parameters
 * 
 * Multiple IDs can be specified, in which case all matching flow outcomes will be returned, and no other parameters will be evaluated.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, id?: *, name?: *, description?: *, nameOrDescription?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getFlowsOutcomes(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, sortBy, sortOrder, id, name, description, nameOrDescription, divisionId, signal } = options || {};
  const _path = '/api/v2/flows/outcomes';

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) _query.append('id', String(item));
    }
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (description !== undefined && description !== null) {
    _query.set('description', String(description));
  }
  if (nameOrDescription !== undefined && nameOrDescription !== null) {
    _query.set('nameOrDescription', String(nameOrDescription));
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
 * Fetches all pages for getFlowsOutcomes and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, id?: *, name?: *, description?: *, nameOrDescription?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getFlowsOutcomesAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getFlowsOutcomes(client, nextOpts);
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
 * Get a pageable list of basic flow outcome information objects filterable by query parameters.
 * 
 * This returns flow outcomes consisting of name and division. If one or more IDs are specified, the search will fetch flow outcomes that match the given ID(s) and not use any additional supplied query parameters in the search.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, id?: *, name?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getFlowsOutcomesDivisionviews(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, sortBy, sortOrder, id, name, divisionId, signal } = options || {};
  const _path = '/api/v2/flows/outcomes/divisionviews';

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) _query.append('id', String(item));
    }
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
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
 * Fetches all pages for getFlowsOutcomesDivisionviews and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, id?: *, name?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getFlowsOutcomesDivisionviewsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getFlowsOutcomesDivisionviews(client, nextOpts);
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
 * Fetch Architect Validate Job Status
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getFlowsValidateJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/flows/validate/jobs/{jobId}';
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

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
 * Updates a grammar
 * @param {GenesysPKCEClient} client
 * @param {*} grammarId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchArchitectGrammar(client, grammarId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/architect/grammars/{grammarId}';
  _path = _path.replace('{' + 'grammarId' + '}', encodeURIComponent(String(grammarId)));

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
 * Updates a grammar language
 * @param {GenesysPKCEClient} client
 * @param {*} grammarId
 * @param {*} languageCode
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchArchitectGrammarLanguage(client, grammarId, languageCode, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/architect/grammars/{grammarId}/languages/{languageCode}';
  _path = _path.replace('{' + 'grammarId' + '}', encodeURIComponent(String(grammarId)));
  _path = _path.replace('{' + 'languageCode' + '}', encodeURIComponent(String(languageCode)));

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
 * Edit the execution history enabled setting.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchFlowsInstancesSettingsExecutiondata(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/flows/instances/settings/executiondata';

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
 * Rebuild Dependency Tracking data for an organization
 * 
 * Asynchronous.  Notification topic: v2.architect.dependencytracking.build
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function postArchitectDependencytrackingBuild(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/architect/dependencytracking/build';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Creates a new emergency group
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postArchitectEmergencygroups(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/architect/emergencygroups';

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
 * Creates a presigned URL for uploading a grammar DTMF mode file
 * @param {GenesysPKCEClient} client
 * @param {*} grammarId
 * @param {*} languageCode
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postArchitectGrammarLanguageFilesDtmf(client, grammarId, languageCode, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/architect/grammars/{grammarId}/languages/{languageCode}/files/dtmf';
  _path = _path.replace('{' + 'grammarId' + '}', encodeURIComponent(String(grammarId)));
  _path = _path.replace('{' + 'languageCode' + '}', encodeURIComponent(String(languageCode)));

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
 * Creates a presigned URL for uploading a grammar voice mode file
 * @param {GenesysPKCEClient} client
 * @param {*} grammarId
 * @param {*} languageCode
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postArchitectGrammarLanguageFilesVoice(client, grammarId, languageCode, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/architect/grammars/{grammarId}/languages/{languageCode}/files/voice';
  _path = _path.replace('{' + 'grammarId' + '}', encodeURIComponent(String(grammarId)));
  _path = _path.replace('{' + 'languageCode' + '}', encodeURIComponent(String(languageCode)));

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
 * Create a new language for a given grammar
 * @param {GenesysPKCEClient} client
 * @param {*} grammarId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postArchitectGrammarLanguages(client, grammarId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/architect/grammars/{grammarId}/languages';
  _path = _path.replace('{' + 'grammarId' + '}', encodeURIComponent(String(grammarId)));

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
 * Create a new grammar
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postArchitectGrammars(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/architect/grammars';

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
 * Create IVR config.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postArchitectIvrs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/architect/ivrs';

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
 * Generate prompt history
 * 
 * Asynchronous.  Notification topic: v2.architect.prompts.{promptId}
 * @param {GenesysPKCEClient} client
 * @param {*} promptId
 * @param { signal?: AbortSignal } [options]
 */
export async function postArchitectPromptHistory(client, promptId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/architect/prompts/{promptId}/history';
  _path = _path.replace('{' + 'promptId' + '}', encodeURIComponent(String(promptId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Create a new user prompt resource
 * @param {GenesysPKCEClient} client
 * @param {*} promptId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postArchitectPromptResources(client, promptId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/architect/prompts/{promptId}/resources';
  _path = _path.replace('{' + 'promptId' + '}', encodeURIComponent(String(promptId)));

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
 * Create a new user prompt
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postArchitectPrompts(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/architect/prompts';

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
 * Creates a new schedule group
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postArchitectSchedulegroups(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/architect/schedulegroups';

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
 * Create a new schedule.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postArchitectSchedules(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/architect/schedules';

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
 * Generate system prompt history
 * 
 * Asynchronous.  Notification topic: v2.architect.systemprompts.{systemPromptId}
 * @param {GenesysPKCEClient} client
 * @param {*} promptId
 * @param { signal?: AbortSignal } [options]
 */
export async function postArchitectSystempromptHistory(client, promptId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/architect/systemprompts/{promptId}/history';
  _path = _path.replace('{' + 'promptId' + '}', encodeURIComponent(String(promptId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Create system prompt resource override.
 * @param {GenesysPKCEClient} client
 * @param {*} promptId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postArchitectSystempromptResources(client, promptId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/architect/systemprompts/{promptId}/resources';
  _path = _path.replace('{' + 'promptId' + '}', encodeURIComponent(String(promptId)));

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
 * Generate flow history
 * 
 * Asynchronous.  Notification topic: v2.flows.{flowId}
 * @param {GenesysPKCEClient} client
 * @param {*} flowId
 * @param { signal?: AbortSignal } [options]
 */
export async function postFlowHistory(client, flowId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/flows/{flowId}/history';
  _path = _path.replace('{' + 'flowId' + '}', encodeURIComponent(String(flowId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Set the logLevel for a particular flow id
 * 
 * Assigns a new loglevel to a flow id
 * @param {GenesysPKCEClient} client
 * @param {*} flowId
 * @param {*} body
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function postFlowInstancesSettingsLoglevels(client, flowId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/flows/{flowId}/instances/settings/loglevels';
  _path = _path.replace('{' + 'flowId' + '}', encodeURIComponent(String(flowId)));

  const _query = new URLSearchParams();
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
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
 * Create flow version
 * @param {GenesysPKCEClient} client
 * @param {*} flowId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postFlowVersions(client, flowId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/flows/{flowId}/versions';
  _path = _path.replace('{' + 'flowId' + '}', encodeURIComponent(String(flowId)));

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
 * Create flow
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { language?: *, signal?: AbortSignal } [options]
 */
export async function postFlows(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { language, signal } = options || {};
  const _path = '/api/v2/flows';

  const _query = new URLSearchParams();
  if (language !== undefined && language !== null) {
    _query.set('language', String(language));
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
 * Check-in flow
 * 
 * Asynchronous.  Notification topic: v2.flows.{flowId}
 * @param {GenesysPKCEClient} client
 * @param {*} flow
 * @param { signal?: AbortSignal } [options]
 */
export async function postFlowsActionsCheckin(client, flow, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/flows/actions/checkin';

  const _query = new URLSearchParams();
  if (flow !== undefined && flow !== null) {
    _query.set('flow', String(flow));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Check-out flow
 * @param {GenesysPKCEClient} client
 * @param {*} flow
 * @param { signal?: AbortSignal } [options]
 */
export async function postFlowsActionsCheckout(client, flow, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/flows/actions/checkout';

  const _query = new URLSearchParams();
  if (flow !== undefined && flow !== null) {
    _query.set('flow', String(flow));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Deactivate flow
 * @param {GenesysPKCEClient} client
 * @param {*} flow
 * @param { signal?: AbortSignal } [options]
 */
export async function postFlowsActionsDeactivate(client, flow, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/flows/actions/deactivate';

  const _query = new URLSearchParams();
  if (flow !== undefined && flow !== null) {
    _query.set('flow', String(flow));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Publish flow
 * 
 * Asynchronous.  Notification topic: v2.flows.{flowId}
 * @param {GenesysPKCEClient} client
 * @param {*} flow
 * @param { version?: *, signal?: AbortSignal } [options]
 */
export async function postFlowsActionsPublish(client, flow, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { version, signal } = options || {};
  const _path = '/api/v2/flows/actions/publish';

  const _query = new URLSearchParams();
  if (flow !== undefined && flow !== null) {
    _query.set('flow', String(flow));
  }
  if (version !== undefined && version !== null) {
    _query.set('version', String(version));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Revert flow
 * @param {GenesysPKCEClient} client
 * @param {*} flow
 * @param { signal?: AbortSignal } [options]
 */
export async function postFlowsActionsRevert(client, flow, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/flows/actions/revert';

  const _query = new URLSearchParams();
  if (flow !== undefined && flow !== null) {
    _query.set('flow', String(flow));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Unlock flow
 * 
 * Allows for unlocking a flow in the case where there is no flow configuration available, and thus a check-in will not unlock the flow. The user must have Architect Admin permissions to perform this action.
 * @param {GenesysPKCEClient} client
 * @param {*} flow
 * @param { signal?: AbortSignal } [options]
 */
export async function postFlowsActionsUnlock(client, flow, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/flows/actions/unlock';

  const _query = new URLSearchParams();
  if (flow !== undefined && flow !== null) {
    _query.set('flow', String(flow));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Begin an export process for exporting all rows from a datatable
 * 
 * Create an export job for exporting rows. The caller can then poll for status of the export using the token returned in the response
 * @param {GenesysPKCEClient} client
 * @param {*} datatableId
 * @param { signal?: AbortSignal } [options]
 */
export async function postFlowsDatatableExportJobs(client, datatableId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/flows/datatables/{datatableId}/export/jobs';
  _path = _path.replace('{' + 'datatableId' + '}', encodeURIComponent(String(datatableId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Begin an import process for importing rows from a CSV file into a datatable. CSV file is uploaded by performing a PUT request against the URL in the returned 'uploadURI' field. Headers for the PUT request must contain all headers contained in the returned 'uploadHeaders' field.
 * 
 * Create an import job for importing rows from a CSV file. The caller can then poll for status of the import using the token returned in the response
 * @param {GenesysPKCEClient} client
 * @param {*} datatableId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postFlowsDatatableImportCsvJobs(client, datatableId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/flows/datatables/{datatableId}/import/csv/jobs';
  _path = _path.replace('{' + 'datatableId' + '}', encodeURIComponent(String(datatableId)));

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
 * Begin an import process for importing rows into a datatable. Apps should migrate to use POST /api/v2/flows/datatables/{datatableId}/import/csv/jobs instead
 * 
 * Create an import job for importing rows. The caller can then poll for status of the import using the token returned in the response
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} datatableId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postFlowsDatatableImportJobs(client, datatableId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/flows/datatables/{datatableId}/import/jobs';
  _path = _path.replace('{' + 'datatableId' + '}', encodeURIComponent(String(datatableId)));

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
 * Create a new row entry for the datatable.
 * 
 * Will add the passed in row entry to the datatable with the given datatableId after verifying it against the schema.  When building the request body within API Explorer, Pro mode should be used. The DataTableRow should be a json-ized' stream of key -> value pairs
 * {
 * "Field1": "XYZZY",
 * "Field2": false,
 * "KEY": "27272"
 * }
 * @param {GenesysPKCEClient} client
 * @param {*} datatableId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postFlowsDatatableRows(client, datatableId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/flows/datatables/{datatableId}/rows';
  _path = _path.replace('{' + 'datatableId' + '}', encodeURIComponent(String(datatableId)));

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
 * Create a new datatable with the specified json-schema definition
 * 
 * This will create a new datatable with fields that match the property definitions in the JSON schema.  The schema's title field will be overridden by the name field in the DataTable object.  See also http://json-schema.org/
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postFlowsDatatables(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/flows/datatables';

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
 * Launch an instance of a flow definition, for flow types that support it such as the 'workflow' type.
 * 
 * The launch is asynchronous, it returns as soon as the flow starts. You can use the returned ID to query its status if you need.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postFlowsExecutions(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/flows/executions';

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
 * Register Architect Export Job
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postFlowsExportJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/flows/export/jobs';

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
 * Start a process (job) that will prepare a list of execution data IDs for download.
 * 
 * Returns a JobResult object that contains an ID that can be used to check status and/or download links when the process (job) is complete.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function postFlowsInstancesJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  const _path = '/api/v2/flows/instances/jobs';

  const _query = new URLSearchParams();
  if (expand !== undefined && expand !== null) {
    _query.set('expand', String(expand));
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
 * Query the database of existing flow histories to look for particular flow criteria
 * 
 * Returns a list of matching flow histories up to 200 max.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { indexOnly?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function postFlowsInstancesQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { indexOnly, pageSize, signal } = options || {};
  const _path = '/api/v2/flows/instances/query';

  const _query = new URLSearchParams();
  if (indexOnly !== undefined && indexOnly !== null) {
    _query.set('indexOnly', String(indexOnly));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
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
 * Register Architect Job. Returns a URL where a file, such as an Architect flow YAML file, can be PUT which will then initiate the job.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postFlowsJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/flows/jobs';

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
 * Create a flow milestone
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postFlowsMilestones(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/flows/milestones';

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
 * Create a flow outcome
 * 
 * Asynchronous.  Notification topic: v2.flows.outcomes.{flowOutcomeId}
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postFlowsOutcomes(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/flows/outcomes';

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
 * Register Architect Validate Job
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postFlowsValidateJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/flows/validate/jobs';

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
 * Updates a emergency group by ID
 * @param {GenesysPKCEClient} client
 * @param {*} emergencyGroupId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putArchitectEmergencygroup(client, emergencyGroupId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/architect/emergencygroups/{emergencyGroupId}';
  _path = _path.replace('{' + 'emergencyGroupId' + '}', encodeURIComponent(String(emergencyGroupId)));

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
 * Update an IVR Config.
 * @param {GenesysPKCEClient} client
 * @param {*} ivrId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putArchitectIvr(client, ivrId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/architect/ivrs/{ivrId}';
  _path = _path.replace('{' + 'ivrId' + '}', encodeURIComponent(String(ivrId)));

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
 * Update an IVR IdentityResolutionConfig.
 * @param {GenesysPKCEClient} client
 * @param {*} ivrId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putArchitectIvrIdentityresolution(client, ivrId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/architect/ivrs/{ivrId}/identityresolution';
  _path = _path.replace('{' + 'ivrId' + '}', encodeURIComponent(String(ivrId)));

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
 * Update specified user prompt
 * @param {GenesysPKCEClient} client
 * @param {*} promptId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putArchitectPrompt(client, promptId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/architect/prompts/{promptId}';
  _path = _path.replace('{' + 'promptId' + '}', encodeURIComponent(String(promptId)));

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
 * Update specified user prompt resource
 * @param {GenesysPKCEClient} client
 * @param {*} promptId
 * @param {*} languageCode
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putArchitectPromptResource(client, promptId, languageCode, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/architect/prompts/{promptId}/resources/{languageCode}';
  _path = _path.replace('{' + 'promptId' + '}', encodeURIComponent(String(promptId)));
  _path = _path.replace('{' + 'languageCode' + '}', encodeURIComponent(String(languageCode)));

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
 * Update schedule by ID
 * @param {GenesysPKCEClient} client
 * @param {*} scheduleId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putArchitectSchedule(client, scheduleId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/architect/schedules/{scheduleId}';
  _path = _path.replace('{' + 'scheduleId' + '}', encodeURIComponent(String(scheduleId)));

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
 * Updates a schedule group by ID
 * @param {GenesysPKCEClient} client
 * @param {*} scheduleGroupId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putArchitectSchedulegroup(client, scheduleGroupId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/architect/schedulegroups/{scheduleGroupId}';
  _path = _path.replace('{' + 'scheduleGroupId' + '}', encodeURIComponent(String(scheduleGroupId)));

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
 * Updates a system prompt resource override.
 * @param {GenesysPKCEClient} client
 * @param {*} promptId
 * @param {*} languageCode
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putArchitectSystempromptResource(client, promptId, languageCode, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/architect/systemprompts/{promptId}/resources/{languageCode}';
  _path = _path.replace('{' + 'promptId' + '}', encodeURIComponent(String(promptId)));
  _path = _path.replace('{' + 'languageCode' + '}', encodeURIComponent(String(languageCode)));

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
 * Update flow
 * @param {GenesysPKCEClient} client
 * @param {*} flowId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putFlow(client, flowId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/flows/{flowId}';
  _path = _path.replace('{' + 'flowId' + '}', encodeURIComponent(String(flowId)));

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
 * Edit the logLevel for a particular flow id
 * 
 * Updates the loglevel for a flow id
 * @param {GenesysPKCEClient} client
 * @param {*} flowId
 * @param {*} body
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function putFlowInstancesSettingsLoglevels(client, flowId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/flows/{flowId}/instances/settings/loglevels';
  _path = _path.replace('{' + 'flowId' + '}', encodeURIComponent(String(flowId)));

  const _query = new URLSearchParams();
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Updates a specific datatable by id
 * 
 * Updates a schema for a datatable with the given datatableId -updates allow only new fields to be added in the schema, no changes or removals of existing fields.
 * @param {GenesysPKCEClient} client
 * @param {*} datatableId
 * @param {*} body
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function putFlowsDatatable(client, datatableId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/flows/datatables/{datatableId}';
  _path = _path.replace('{' + 'datatableId' + '}', encodeURIComponent(String(datatableId)));

  const _query = new URLSearchParams();
  if (expand !== undefined && expand !== null) {
    _query.set('expand', String(expand));
  }

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update a row entry
 * 
 * Updates a row with the given rowId (the value of the key field) to the new values.  When building the request body within API Explorer, Pro mode should be used. The DataTableRow should be a json-ized' stream of key -> value pairs
 * {
 * "Field1": "XYZZY",
 * "Field2": false,
 * "KEY": "27272"
 * }
 * @param {GenesysPKCEClient} client
 * @param {*} datatableId
 * @param {*} rowId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putFlowsDatatableRow(client, datatableId, rowId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/flows/datatables/{datatableId}/rows/{rowId}';
  _path = _path.replace('{' + 'datatableId' + '}', encodeURIComponent(String(datatableId)));
  _path = _path.replace('{' + 'rowId' + '}', encodeURIComponent(String(rowId)));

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
 * Edit the flow default log level.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function putFlowsInstancesSettingsLoglevelsDefault(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  const _path = '/api/v2/flows/instances/settings/loglevels/default';

  const _query = new URLSearchParams();
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Updates a flow milestone
 * @param {GenesysPKCEClient} client
 * @param {*} milestoneId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putFlowsMilestone(client, milestoneId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/flows/milestones/{milestoneId}';
  _path = _path.replace('{' + 'milestoneId' + '}', encodeURIComponent(String(milestoneId)));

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
 * Updates a flow outcome.  Asynchronous.  Notification topic: v2.flowoutcomes.{flowoutcomeId}
 * @param {GenesysPKCEClient} client
 * @param {*} flowOutcomeId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putFlowsOutcome(client, flowOutcomeId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/flows/outcomes/{flowOutcomeId}';
  _path = _path.replace('{' + 'flowOutcomeId' + '}', encodeURIComponent(String(flowOutcomeId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

