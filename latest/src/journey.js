import { GenesysPKCEClient } from './client.js';

/**
 * Delete single action map.
 * @param {GenesysPKCEClient} client
 * @param {*} actionMapId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteJourneyActionmap(client, actionMapId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/actionmaps/{actionMapId}';
  _path = _path.replace('{' + 'actionMapId' + '}', encodeURIComponent(String(actionMapId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a single action template.
 * @param {GenesysPKCEClient} client
 * @param {*} actionTemplateId
 * @param { hardDelete?: *, signal?: AbortSignal } [options]
 */
export async function deleteJourneyActiontemplate(client, actionTemplateId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { hardDelete, signal } = options || {};
  let _path = '/api/v2/journey/actiontemplates/{actionTemplateId}';
  _path = _path.replace('{' + 'actionTemplateId' + '}', encodeURIComponent(String(actionTemplateId)));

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
 * Delete an external events configuration.
 * @param {GenesysPKCEClient} client
 * @param {*} configId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteJourneyExternaleventsConfiguration(client, configId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/externalevents/configurations/{configId}';
  _path = _path.replace('{' + 'configId' + '}', encodeURIComponent(String(configId)));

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
export async function deleteJourneyExternaleventsSchema(client, schemaId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/externalevents/schemas/{schemaId}';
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
 * Deprecated. Delete an outcome predictor.
 * 
 * Journey Outcomes is being removed. See https://help.genesys.cloud/announcements/genesys-cloud/deprecation-journey-outcomes/
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} predictorId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteJourneyOutcomesPredictor(client, predictorId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/outcomes/predictors/{predictorId}';
  _path = _path.replace('{' + 'predictorId' + '}', encodeURIComponent(String(predictorId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a segment.
 * @param {GenesysPKCEClient} client
 * @param {*} segmentId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteJourneySegment(client, segmentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/segments/{segmentId}';
  _path = _path.replace('{' + 'segmentId' + '}', encodeURIComponent(String(segmentId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a Journey View by ID
 * 
 * deletes all versions
 * @param {GenesysPKCEClient} client
 * @param {*} viewId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteJourneyView(client, viewId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/views/{viewId}';
  _path = _path.replace('{' + 'viewId' + '}', encodeURIComponent(String(viewId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete the Schedule of a JourneyView
 * @param {GenesysPKCEClient} client
 * @param {*} viewId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteJourneyViewSchedules(client, viewId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/views/{viewId}/schedules';
  _path = _path.replace('{' + 'viewId' + '}', encodeURIComponent(String(viewId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Retrieve a single action map.
 * @param {GenesysPKCEClient} client
 * @param {*} actionMapId
 * @param { signal?: AbortSignal } [options]
 */
export async function getJourneyActionmap(client, actionMapId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/actionmaps/{actionMapId}';
  _path = _path.replace('{' + 'actionMapId' + '}', encodeURIComponent(String(actionMapId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Retrieve all action maps.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, filterField?: *, filterValue?: *, actionMapIds?: *, queryFields?: *, queryValue?: *, signal?: AbortSignal } [options]
 */
export async function getJourneyActionmaps(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, sortBy, filterField, filterValue, actionMapIds, queryFields, queryValue, signal } = options || {};
  const _path = '/api/v2/journey/actionmaps';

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
  if (filterField !== undefined && filterField !== null) {
    _query.set('filterField', String(filterField));
  }
  if (filterValue !== undefined && filterValue !== null) {
    _query.set('filterValue', String(filterValue));
  }
  if (Array.isArray(actionMapIds)) {
    for (const item of actionMapIds) {
      if (item !== undefined && item !== null) _query.append('actionMapIds', String(item));
    }
  }
  if (Array.isArray(queryFields)) {
    for (const item of queryFields) {
      if (item !== undefined && item !== null) _query.append('queryFields', String(item));
    }
  }
  if (queryValue !== undefined && queryValue !== null) {
    _query.set('queryValue', String(queryValue));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getJourneyActionmaps and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, filterField?: *, filterValue?: *, actionMapIds?: *, queryFields?: *, queryValue?: *, signal?: AbortSignal } [options]
 */
export async function getJourneyActionmapsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getJourneyActionmaps(client, nextOpts);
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
 * Deprecated. Get status of job.
 * 
 * Journey Outcomes is being removed. See https://help.genesys.cloud/announcements/genesys-cloud/deprecation-journey-outcomes/
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getJourneyActionmapsEstimatesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/actionmaps/estimates/jobs/{jobId}';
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
 * Deprecated. Get estimates from completed job.
 * 
 * Journey Outcomes is being removed. See https://help.genesys.cloud/announcements/genesys-cloud/deprecation-journey-outcomes/
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getJourneyActionmapsEstimatesJobResults(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/actionmaps/estimates/jobs/{jobId}/results';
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
 * Deprecated. Retrieve a single action target.
 * 
 * ACD Chat v2.0 in Genesys Predictive Engagement is deprecated and being removed. See https://community.genesys.com/discussion/deprecation-acd-chat-v20-support-in-genesys-predictive-engagement
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} actionTargetId
 * @param { signal?: AbortSignal } [options]
 */
export async function getJourneyActiontarget(client, actionTargetId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/actiontargets/{actionTargetId}';
  _path = _path.replace('{' + 'actionTargetId' + '}', encodeURIComponent(String(actionTargetId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Deprecated. Retrieve all action targets.
 * 
 * ACD Chat v2.0 in Genesys Predictive Engagement is deprecated and being removed. See https://community.genesys.com/discussion/deprecation-acd-chat-v20-support-in-genesys-predictive-engagement
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getJourneyActiontargets(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, signal } = options || {};
  const _path = '/api/v2/journey/actiontargets';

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
 * Fetches all pages for getJourneyActiontargets and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getJourneyActiontargetsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getJourneyActiontargets(client, nextOpts);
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
 * Retrieve a single action template.
 * @param {GenesysPKCEClient} client
 * @param {*} actionTemplateId
 * @param { signal?: AbortSignal } [options]
 */
export async function getJourneyActiontemplate(client, actionTemplateId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/actiontemplates/{actionTemplateId}';
  _path = _path.replace('{' + 'actionTemplateId' + '}', encodeURIComponent(String(actionTemplateId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Retrieve all action templates.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, mediaType?: *, state?: *, queryFields?: *, queryValue?: *, signal?: AbortSignal } [options]
 */
export async function getJourneyActiontemplates(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, sortBy, mediaType, state, queryFields, queryValue, signal } = options || {};
  const _path = '/api/v2/journey/actiontemplates';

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
  if (mediaType !== undefined && mediaType !== null) {
    _query.set('mediaType', String(mediaType));
  }
  if (state !== undefined && state !== null) {
    _query.set('state', String(state));
  }
  if (Array.isArray(queryFields)) {
    for (const item of queryFields) {
      if (item !== undefined && item !== null) _query.append('queryFields', String(item));
    }
  }
  if (queryValue !== undefined && queryValue !== null) {
    _query.set('queryValue', String(queryValue));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getJourneyActiontemplates and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, mediaType?: *, state?: *, queryFields?: *, queryValue?: *, signal?: AbortSignal } [options]
 */
export async function getJourneyActiontemplatesAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getJourneyActiontemplates(client, nextOpts);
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
 * Send a ping.
 * @param {GenesysPKCEClient} client
 * @param {*} deploymentId
 * @param {*} customerCookieId
 * @param { dl?: *, dt?: *, appNamespace?: *, sessionId?: *, sinceLastBeaconMilliseconds?: *, signal?: AbortSignal } [options]
 */
export async function getJourneyDeploymentCustomerPing(client, deploymentId, customerCookieId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { dl, dt, appNamespace, sessionId, sinceLastBeaconMilliseconds, signal } = options || {};
  let _path = '/api/v2/journey/deployments/{deploymentId}/customers/{customerCookieId}/ping';
  _path = _path.replace('{' + 'deploymentId' + '}', encodeURIComponent(String(deploymentId)));
  _path = _path.replace('{' + 'customerCookieId' + '}', encodeURIComponent(String(customerCookieId)));

  const _query = new URLSearchParams();
  if (dl !== undefined && dl !== null) {
    _query.set('dl', String(dl));
  }
  if (dt !== undefined && dt !== null) {
    _query.set('dt', String(dt));
  }
  if (appNamespace !== undefined && appNamespace !== null) {
    _query.set('appNamespace', String(appNamespace));
  }
  if (sessionId !== undefined && sessionId !== null) {
    _query.set('sessionId', String(sessionId));
  }
  if (sinceLastBeaconMilliseconds !== undefined && sinceLastBeaconMilliseconds !== null) {
    _query.set('sinceLastBeaconMilliseconds', String(sinceLastBeaconMilliseconds));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get an external events configuration
 * @param {GenesysPKCEClient} client
 * @param {*} configId
 * @param { signal?: AbortSignal } [options]
 */
export async function getJourneyExternaleventsConfiguration(client, configId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/externalevents/configurations/{configId}';
  _path = _path.replace('{' + 'configId' + '}', encodeURIComponent(String(configId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get all external event configurations.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getJourneyExternaleventsConfigurations(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, signal } = options || {};
  const _path = '/api/v2/journey/externalevents/configurations';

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
 * Fetches all pages for getJourneyExternaleventsConfigurations and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getJourneyExternaleventsConfigurationsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getJourneyExternaleventsConfigurations(client, nextOpts);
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
 * Get a schema
 * @param {GenesysPKCEClient} client
 * @param {*} schemaId
 * @param { signal?: AbortSignal } [options]
 */
export async function getJourneyExternaleventsSchema(client, schemaId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/externalevents/schemas/{schemaId}';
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
export async function getJourneyExternaleventsSchemaVersion(client, schemaId, versionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/externalevents/schemas/{schemaId}/versions/{versionId}';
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
 * Get all versions of a External Events schema
 * @param {GenesysPKCEClient} client
 * @param {*} schemaId
 * @param { signal?: AbortSignal } [options]
 */
export async function getJourneyExternaleventsSchemaVersions(client, schemaId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/externalevents/schemas/{schemaId}/versions';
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
export async function getJourneyExternaleventsSchemas(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/journey/externalevents/schemas';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a core type from which all schemas are built
 * @param {GenesysPKCEClient} client
 * @param {*} coreTypeName
 * @param { signal?: AbortSignal } [options]
 */
export async function getJourneyExternaleventsSchemasCoretype(client, coreTypeName, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/externalevents/schemas/coretypes/{coreTypeName}';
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
 * Get the list of core types enabled for a specific namespace.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getJourneyExternaleventsSchemasCoretypes(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/journey/externalevents/schemas/coretypes';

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
export async function getJourneyExternaleventsSchemasLimits(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/journey/externalevents/schemas/limits';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Deprecated. Retrieve a single outcome predictor.
 * 
 * Journey Outcomes is being removed. See https://help.genesys.cloud/announcements/genesys-cloud/deprecation-journey-outcomes/
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} predictorId
 * @param { signal?: AbortSignal } [options]
 */
export async function getJourneyOutcomesPredictor(client, predictorId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/outcomes/predictors/{predictorId}';
  _path = _path.replace('{' + 'predictorId' + '}', encodeURIComponent(String(predictorId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Deprecated. Retrieve all outcome predictors.
 * 
 * Journey Outcomes is being removed. See https://help.genesys.cloud/announcements/genesys-cloud/deprecation-journey-outcomes/
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getJourneyOutcomesPredictors(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/journey/outcomes/predictors';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Retrieve a single segment.
 * @param {GenesysPKCEClient} client
 * @param {*} segmentId
 * @param { signal?: AbortSignal } [options]
 */
export async function getJourneySegment(client, segmentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/segments/{segmentId}';
  _path = _path.replace('{' + 'segmentId' + '}', encodeURIComponent(String(segmentId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Retrieve all segments.
 * @param {GenesysPKCEClient} client
 * @param { sortBy?: *, pageSize?: *, pageNumber?: *, isActive?: *, segmentIds?: *, queryFields?: *, queryValue?: *, displayNames?: *, signal?: AbortSignal } [options]
 */
export async function getJourneySegments(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { sortBy, pageSize, pageNumber, isActive, segmentIds, queryFields, queryValue, displayNames, signal } = options || {};
  const _path = '/api/v2/journey/segments';

  const _query = new URLSearchParams();
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (isActive !== undefined && isActive !== null) {
    _query.set('isActive', String(isActive));
  }
  if (Array.isArray(segmentIds)) {
    for (const item of segmentIds) {
      if (item !== undefined && item !== null) _query.append('segmentIds', String(item));
    }
  }
  if (Array.isArray(queryFields)) {
    for (const item of queryFields) {
      if (item !== undefined && item !== null) _query.append('queryFields', String(item));
    }
  }
  if (queryValue !== undefined && queryValue !== null) {
    _query.set('queryValue', String(queryValue));
  }
  if (Array.isArray(displayNames)) {
    for (const item of displayNames) {
      if (item !== undefined && item !== null) _query.append('displayNames', String(item));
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
 * Fetches all pages for getJourneySegments and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { sortBy?: *, pageSize?: *, pageNumber?: *, isActive?: *, segmentIds?: *, queryFields?: *, queryValue?: *, displayNames?: *, signal?: AbortSignal } [options]
 */
export async function getJourneySegmentsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getJourneySegments(client, nextOpts);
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
 * Retrieve a single session.
 * @param {GenesysPKCEClient} client
 * @param {*} sessionId
 * @param { signal?: AbortSignal } [options]
 */
export async function getJourneySession(client, sessionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/sessions/{sessionId}';
  _path = _path.replace('{' + 'sessionId' + '}', encodeURIComponent(String(sessionId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Retrieve all events for a given session.
 * @param {GenesysPKCEClient} client
 * @param {*} sessionId
 * @param { pageSize?: *, after?: *, eventType?: *, signal?: AbortSignal } [options]
 */
export async function getJourneySessionEvents(client, sessionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, after, eventType, signal } = options || {};
  let _path = '/api/v2/journey/sessions/{sessionId}/events';
  _path = _path.replace('{' + 'sessionId' + '}', encodeURIComponent(String(sessionId)));

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }
  if (eventType !== undefined && eventType !== null) {
    _query.set('eventType', String(eventType));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Deprecated. Retrieve latest outcome score associated with a session for all outcomes.
 * 
 * Journey Outcomes is being removed. See https://help.genesys.cloud/announcements/genesys-cloud/deprecation-journey-outcomes/
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} sessionId
 * @param { signal?: AbortSignal } [options]
 */
export async function getJourneySessionOutcomescores(client, sessionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/sessions/{sessionId}/outcomescores';
  _path = _path.replace('{' + 'sessionId' + '}', encodeURIComponent(String(sessionId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a Journey View by ID
 * 
 * returns the latest version
 * @param {GenesysPKCEClient} client
 * @param {*} viewId
 * @param { signal?: AbortSignal } [options]
 */
export async function getJourneyView(client, viewId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/views/{viewId}';
  _path = _path.replace('{' + 'viewId' + '}', encodeURIComponent(String(viewId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the Schedule for a JourneyView
 * @param {GenesysPKCEClient} client
 * @param {*} viewId
 * @param { signal?: AbortSignal } [options]
 */
export async function getJourneyViewSchedules(client, viewId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/views/{viewId}/schedules';
  _path = _path.replace('{' + 'viewId' + '}', encodeURIComponent(String(viewId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a Journey View by ID and version
 * @param {GenesysPKCEClient} client
 * @param {*} viewId
 * @param {*} versionId
 * @param { signal?: AbortSignal } [options]
 */
export async function getJourneyViewVersion(client, viewId, versionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/views/{viewId}/versions/{versionId}';
  _path = _path.replace('{' + 'viewId' + '}', encodeURIComponent(String(viewId)));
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
 * Get a Chart by ID
 * 
 * returns the latest version
 * @param {GenesysPKCEClient} client
 * @param {*} viewId
 * @param {*} journeyViewVersion
 * @param {*} chartId
 * @param { signal?: AbortSignal } [options]
 */
export async function getJourneyViewVersionChart(client, viewId, journeyViewVersion, chartId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/views/{viewId}/versions/{journeyViewVersion}/charts/{chartId}';
  _path = _path.replace('{' + 'viewId' + '}', encodeURIComponent(String(viewId)));
  _path = _path.replace('{' + 'journeyViewVersion' + '}', encodeURIComponent(String(journeyViewVersion)));
  _path = _path.replace('{' + 'chartId' + '}', encodeURIComponent(String(chartId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a Chart by ID and version
 * @param {GenesysPKCEClient} client
 * @param {*} viewId
 * @param {*} journeyViewVersion
 * @param {*} chartId
 * @param {*} chartVersion
 * @param { signal?: AbortSignal } [options]
 */
export async function getJourneyViewVersionChartVersion(client, viewId, journeyViewVersion, chartId, chartVersion, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/views/{viewId}/versions/{journeyViewVersion}/charts/{chartId}/versions/{chartVersion}';
  _path = _path.replace('{' + 'viewId' + '}', encodeURIComponent(String(viewId)));
  _path = _path.replace('{' + 'journeyViewVersion' + '}', encodeURIComponent(String(journeyViewVersion)));
  _path = _path.replace('{' + 'chartId' + '}', encodeURIComponent(String(chartId)));
  _path = _path.replace('{' + 'chartVersion' + '}', encodeURIComponent(String(chartVersion)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the job for a journey view version.
 * @param {GenesysPKCEClient} client
 * @param {*} viewId
 * @param {*} journeyVersionId
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getJourneyViewVersionJob(client, viewId, journeyVersionId, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/views/{viewId}/versions/{journeyVersionId}/jobs/{jobId}';
  _path = _path.replace('{' + 'viewId' + '}', encodeURIComponent(String(viewId)));
  _path = _path.replace('{' + 'journeyVersionId' + '}', encodeURIComponent(String(journeyVersionId)));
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
 * Get the result of a job for a journey view version.
 * @param {GenesysPKCEClient} client
 * @param {*} viewId
 * @param {*} journeyViewVersion
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getJourneyViewVersionJobResults(client, viewId, journeyViewVersion, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/views/{viewId}/versions/{journeyViewVersion}/jobs/{jobId}/results';
  _path = _path.replace('{' + 'viewId' + '}', encodeURIComponent(String(viewId)));
  _path = _path.replace('{' + 'journeyViewVersion' + '}', encodeURIComponent(String(journeyViewVersion)));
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
 * Get the chart result associated with a journey view job.
 * @param {GenesysPKCEClient} client
 * @param {*} viewId
 * @param {*} journeyVersionId
 * @param {*} jobId
 * @param {*} chartId
 * @param { signal?: AbortSignal } [options]
 */
export async function getJourneyViewVersionJobResultsChart(client, viewId, journeyVersionId, jobId, chartId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/views/{viewId}/versions/{journeyVersionId}/jobs/{jobId}/results/charts/{chartId}';
  _path = _path.replace('{' + 'viewId' + '}', encodeURIComponent(String(viewId)));
  _path = _path.replace('{' + 'journeyVersionId' + '}', encodeURIComponent(String(journeyVersionId)));
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));
  _path = _path.replace('{' + 'chartId' + '}', encodeURIComponent(String(chartId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the latest job of a journey view version.
 * @param {GenesysPKCEClient} client
 * @param {*} viewId
 * @param {*} journeyVersionId
 * @param { signal?: AbortSignal } [options]
 */
export async function getJourneyViewVersionJobsLatest(client, viewId, journeyVersionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/views/{viewId}/versions/{journeyVersionId}/jobs/latest';
  _path = _path.replace('{' + 'viewId' + '}', encodeURIComponent(String(viewId)));
  _path = _path.replace('{' + 'journeyVersionId' + '}', encodeURIComponent(String(journeyVersionId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of Journey Views
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, nameOrCreatedBy?: *, expand?: *, id?: *, signal?: AbortSignal } [options]
 */
export async function getJourneyViews(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, nameOrCreatedBy, expand, id, signal } = options || {};
  const _path = '/api/v2/journey/views';

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (nameOrCreatedBy !== undefined && nameOrCreatedBy !== null) {
    _query.set('nameOrCreatedBy', String(nameOrCreatedBy));
  }
  if (expand !== undefined && expand !== null) {
    _query.set('expand', String(expand));
  }
  if (id !== undefined && id !== null) {
    _query.set('id', String(id));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getJourneyViews and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, nameOrCreatedBy?: *, expand?: *, id?: *, signal?: AbortSignal } [options]
 */
export async function getJourneyViewsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getJourneyViews(client, nextOpts);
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
 * Get details about the data available for journey queries including oldest and newest event dates
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getJourneyViewsDataDetails(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/journey/views/data/details';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get effort score data
 * @param {GenesysPKCEClient} client
 * @param { days?: *, band?: *, signal?: AbortSignal } [options]
 */
export async function getJourneyViewsEffortScores(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { days, band, signal } = options || {};
  const _path = '/api/v2/journey/views/effort/scores';

  const _query = new URLSearchParams();
  if (days !== undefined && days !== null) {
    _query.set('days', String(days));
  }
  if (band !== undefined && band !== null) {
    _query.set('band', String(band));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get an Event Definition
 * @param {GenesysPKCEClient} client
 * @param {*} eventDefinitionId
 * @param { signal?: AbortSignal } [options]
 */
export async function getJourneyViewsEventdefinition(client, eventDefinitionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/views/eventdefinitions/{eventDefinitionId}';
  _path = _path.replace('{' + 'eventDefinitionId' + '}', encodeURIComponent(String(eventDefinitionId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of Event Definitions
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getJourneyViewsEventdefinitions(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/journey/views/eventdefinitions';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get external events for journey views
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getJourneyViewsEventdefinitionsExternal(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/journey/views/eventdefinitions/external';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get changes in external event definitions
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getJourneyViewsEventdefinitionsExternalChanges(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/journey/views/eventdefinitions/external/changes';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the jobs for an organization.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, interval?: *, statuses?: *, signal?: AbortSignal } [options]
 */
export async function getJourneyViewsJobs(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, interval, statuses, signal } = options || {};
  const _path = '/api/v2/journey/views/jobs';

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (interval !== undefined && interval !== null) {
    _query.set('interval', String(interval));
  }
  if (statuses !== undefined && statuses !== null) {
    _query.set('statuses', String(statuses));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getJourneyViewsJobs and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, interval?: *, statuses?: *, signal?: AbortSignal } [options]
 */
export async function getJourneyViewsJobsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getJourneyViewsJobs(client, nextOpts);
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
 * Get my jobs
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, interval?: *, statuses?: *, signal?: AbortSignal } [options]
 */
export async function getJourneyViewsJobsMe(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, interval, statuses, signal } = options || {};
  const _path = '/api/v2/journey/views/jobs/me';

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (interval !== undefined && interval !== null) {
    _query.set('interval', String(interval));
  }
  if (statuses !== undefined && statuses !== null) {
    _query.set('statuses', String(statuses));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getJourneyViewsJobsMe and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, interval?: *, statuses?: *, signal?: AbortSignal } [options]
 */
export async function getJourneyViewsJobsMeAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getJourneyViewsJobsMe(client, nextOpts);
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
 * Get the journey schedules for an organization.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getJourneyViewsSchedules(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, signal } = options || {};
  const _path = '/api/v2/journey/views/schedules';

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
 * Fetches all pages for getJourneyViewsSchedules and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getJourneyViewsSchedulesAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getJourneyViewsSchedules(client, nextOpts);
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
 * Update single action map.
 * @param {GenesysPKCEClient} client
 * @param {*} actionMapId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchJourneyActionmap(client, actionMapId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/actionmaps/{actionMapId}';
  _path = _path.replace('{' + 'actionMapId' + '}', encodeURIComponent(String(actionMapId)));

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
 * Update a single action template.
 * @param {GenesysPKCEClient} client
 * @param {*} actionTemplateId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchJourneyActiontemplate(client, actionTemplateId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/actiontemplates/{actionTemplateId}';
  _path = _path.replace('{' + 'actionTemplateId' + '}', encodeURIComponent(String(actionTemplateId)));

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
 * Update an external events configuration.
 * @param {GenesysPKCEClient} client
 * @param {*} configId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchJourneyExternaleventsConfiguration(client, configId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/externalevents/configurations/{configId}';
  _path = _path.replace('{' + 'configId' + '}', encodeURIComponent(String(configId)));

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
 * Update a segment.
 * @param {GenesysPKCEClient} client
 * @param {*} segmentId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchJourneySegment(client, segmentId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/segments/{segmentId}';
  _path = _path.replace('{' + 'segmentId' + '}', encodeURIComponent(String(segmentId)));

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
 * Update the job for a journey view version. Only the status can be changed and only to Cancelled
 * @param {GenesysPKCEClient} client
 * @param {*} viewId
 * @param {*} journeyVersionId
 * @param {*} jobId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchJourneyViewVersionJob(client, viewId, journeyVersionId, jobId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/views/{viewId}/versions/{journeyVersionId}/jobs/{jobId}';
  _path = _path.replace('{' + 'viewId' + '}', encodeURIComponent(String(viewId)));
  _path = _path.replace('{' + 'journeyVersionId' + '}', encodeURIComponent(String(journeyVersionId)));
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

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
 * Create an action map.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postJourneyActionmaps(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/journey/actionmaps';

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
 * Deprecated. Query for estimates
 * 
 * Journey Outcomes is being removed. See https://help.genesys.cloud/announcements/genesys-cloud/deprecation-journey-outcomes/
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postJourneyActionmapsEstimatesJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/journey/actionmaps/estimates/jobs';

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
 * Create a single action template.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postJourneyActiontemplates(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/journey/actiontemplates';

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
 * Sends an action event, which is used for changing the state of actions that have been offered to the user.
 * @param {GenesysPKCEClient} client
 * @param {*} deploymentId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postJourneyDeploymentActionevent(client, deploymentId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/deployments/{deploymentId}/actionevent';
  _path = _path.replace('{' + 'deploymentId' + '}', encodeURIComponent(String(deploymentId)));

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
 * Send a journey app event, used for tracking customer activity on an application.
 * @param {GenesysPKCEClient} client
 * @param {*} deploymentId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postJourneyDeploymentAppevents(client, deploymentId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/deployments/{deploymentId}/appevents';
  _path = _path.replace('{' + 'deploymentId' + '}', encodeURIComponent(String(deploymentId)));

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
 * Send a journey web event, used for tracking customer activity on a website.
 * @param {GenesysPKCEClient} client
 * @param {*} deploymentId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postJourneyDeploymentWebevents(client, deploymentId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/deployments/{deploymentId}/webevents';
  _path = _path.replace('{' + 'deploymentId' + '}', encodeURIComponent(String(deploymentId)));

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
 * Create external events
 * @param {GenesysPKCEClient} client
 * @param {*} configurationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postJourneyExternaleventsConfigurationEvents(client, configurationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/externalevents/configurations/{configurationId}/events';
  _path = _path.replace('{' + 'configurationId' + '}', encodeURIComponent(String(configurationId)));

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
 * Create an external events configuration.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postJourneyExternaleventsConfigurations(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/journey/externalevents/configurations';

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
export async function postJourneyExternaleventsSchemas(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/journey/externalevents/schemas';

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
 * Query for flow paths.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postJourneyFlowsPathsQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/journey/flows/paths/query';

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
 * Deprecated. Create an outcome predictor.
 * 
 * Journey Outcomes is being removed. See https://help.genesys.cloud/announcements/genesys-cloud/deprecation-journey-outcomes/
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postJourneyOutcomesPredictors(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/journey/outcomes/predictors';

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
 * Create a segment.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postJourneySegments(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/journey/segments';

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
 * Add a new Schedule to a JourneyView
 * @param {GenesysPKCEClient} client
 * @param {*} viewId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postJourneyViewSchedules(client, viewId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/views/{viewId}/schedules';
  _path = _path.replace('{' + 'viewId' + '}', encodeURIComponent(String(viewId)));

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
 * Submit a job request for a journey view version.
 * @param {GenesysPKCEClient} client
 * @param {*} viewId
 * @param {*} journeyVersionId
 * @param { signal?: AbortSignal } [options]
 */
export async function postJourneyViewVersionJobs(client, viewId, journeyVersionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/views/{viewId}/versions/{journeyVersionId}/jobs';
  _path = _path.replace('{' + 'viewId' + '}', encodeURIComponent(String(viewId)));
  _path = _path.replace('{' + 'journeyVersionId' + '}', encodeURIComponent(String(journeyVersionId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Update a Journey View by ID
 * 
 * creates a new version
 * @param {GenesysPKCEClient} client
 * @param {*} viewId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postJourneyViewVersions(client, viewId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/views/{viewId}/versions';
  _path = _path.replace('{' + 'viewId' + '}', encodeURIComponent(String(viewId)));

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
 * Create a new Journey View
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postJourneyViews(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/journey/views';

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
 * Validate whether an encoding exist for a label/value combination.
 * 
 * True indicates a valid encoding
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postJourneyViewsEncodingsValidate(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/journey/views/encodings/validate';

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
export async function putJourneyExternaleventsSchema(client, schemaId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/externalevents/schemas/{schemaId}';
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

/**
 * Update the Schedule for a JourneyView
 * @param {GenesysPKCEClient} client
 * @param {*} viewId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putJourneyViewSchedules(client, viewId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/views/{viewId}/schedules';
  _path = _path.replace('{' + 'viewId' + '}', encodeURIComponent(String(viewId)));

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
 * Update a Journey View by ID and version
 * 
 * does not create a new version
 * @param {GenesysPKCEClient} client
 * @param {*} viewId
 * @param {*} versionId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putJourneyViewVersion(client, viewId, versionId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/views/{viewId}/versions/{versionId}';
  _path = _path.replace('{' + 'viewId' + '}', encodeURIComponent(String(viewId)));
  _path = _path.replace('{' + 'versionId' + '}', encodeURIComponent(String(versionId)));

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
 * Update external event for journey views
 * @param {GenesysPKCEClient} client
 * @param {*} eventDefinitionId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putJourneyViewsEventdefinition(client, eventDefinitionId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/views/eventdefinitions/{eventDefinitionId}';
  _path = _path.replace('{' + 'eventDefinitionId' + '}', encodeURIComponent(String(eventDefinitionId)));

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
 * Activate external event for journey views
 * @param {GenesysPKCEClient} client
 * @param {*} eventDefinitionId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putJourneyViewsEventdefinitionActivate(client, eventDefinitionId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/journey/views/eventdefinitions/{eventDefinitionId}/activate';
  _path = _path.replace('{' + 'eventDefinitionId' + '}', encodeURIComponent(String(eventDefinitionId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

