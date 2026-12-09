import { GenesysPKCEClient } from './client.js';

/**
 * Delete a calibration by id.
 * @param {GenesysPKCEClient} client
 * @param {*} calibrationId
 * @param {*} calibratorId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteQualityCalibration(client, calibrationId, calibratorId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/quality/calibrations/{calibrationId}';
  path = path.replace('{' + 'calibrationId' + '}', encodeURIComponent(String(calibrationId)));

  const query = new URLSearchParams();
  if (calibratorId !== undefined && calibratorId !== null) {
    query.set('calibratorId', String(calibratorId));
  }

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete an evaluation
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} evaluationId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function deleteQualityConversationEvaluation(client, conversationId, evaluationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let path = '/api/v2/quality/conversations/{conversationId}/evaluations/{evaluationId}';
  path = path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  path = path.replace('{' + 'evaluationId' + '}', encodeURIComponent(String(evaluationId)));

  const query = new URLSearchParams();
  if (expand !== undefined && expand !== null) {
    query.set('expand', String(expand));
  }

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete an evaluation form.
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} formId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteQualityForm(client, formId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/quality/forms/{formId}';
  path = path.replace('{' + 'formId' + '}', encodeURIComponent(String(formId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete an evaluation form.
 * @param {GenesysPKCEClient} client
 * @param {*} formId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteQualityFormsEvaluation(client, formId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/quality/forms/evaluations/{formId}';
  path = path.replace('{' + 'formId' + '}', encodeURIComponent(String(formId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete a survey form.
 * @param {GenesysPKCEClient} client
 * @param {*} formId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteQualityFormsSurvey(client, formId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/quality/forms/surveys/{formId}';
  path = path.replace('{' + 'formId' + '}', encodeURIComponent(String(formId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete an Agent Scoring Rule
 * @param {GenesysPKCEClient} client
 * @param {*} programId
 * @param {*} ruleId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteQualityProgramAgentscoringrule(client, programId, ruleId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/quality/programs/{programId}/agentscoringrules/{ruleId}';
  path = path.replace('{' + 'programId' + '}', encodeURIComponent(String(programId)));
  path = path.replace('{' + 'ruleId' + '}', encodeURIComponent(String(ruleId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Gets a list of Agent Activities
 * 
 * Each item on the list shows one agent's evaluation activity comprised of the number of evaluations and the highest, average, and lowest standard and critical scores, as well as a sub list showing the number and average score of evaluations for each evaluator for that agent.  evaluatorUserId, startTime, and endTime are all filtering criteria. If specified, the only evaluations used to compile the agent activity response will be ones that match the filtering criteria. agentUserId, name, group, and agentTeamId are all agent selection criteria. criteria.  If one or more agent selection criteria are specified, then the returned activity will include users that match the criteria even if those users did not have any agent activity or evaluations that do not match any filtering criteria.  If no agent selection criteria are specified but an evaluatorUserId is, then the returned activity will be only for those agents that had evaluations where the evaluator is the evaluatorUserId.  If no agent selection criteria are specified and no evaluatorUserId is specified, then the returned activity will be for all users
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, expand?: *, nextPage?: *, previousPage?: *, startTime?: *, endTime?: *, agentUserId?: *, evaluatorUserId?: *, name?: *, group?: *, agentTeamId?: *, formContextId?: *, userState?: *, signal?: AbortSignal } [options]
 */
export async function getQualityAgentsActivity(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortBy, expand, nextPage, previousPage, startTime, endTime, agentUserId, evaluatorUserId, name, group, agentTeamId, formContextId, userState, signal } = options || {};
  const path = '/api/v2/quality/agents/activity';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (sortBy !== undefined && sortBy !== null) {
    query.set('sortBy', String(sortBy));
  }
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) query.append('expand', String(item));
    }
  }
  if (nextPage !== undefined && nextPage !== null) {
    query.set('nextPage', String(nextPage));
  }
  if (previousPage !== undefined && previousPage !== null) {
    query.set('previousPage', String(previousPage));
  }
  if (startTime !== undefined && startTime !== null) {
    query.set('startTime', String(startTime));
  }
  if (endTime !== undefined && endTime !== null) {
    query.set('endTime', String(endTime));
  }
  if (Array.isArray(agentUserId)) {
    for (const item of agentUserId) {
      if (item !== undefined && item !== null) query.append('agentUserId', String(item));
    }
  }
  if (evaluatorUserId !== undefined && evaluatorUserId !== null) {
    query.set('evaluatorUserId', String(evaluatorUserId));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (group !== undefined && group !== null) {
    query.set('group', String(group));
  }
  if (agentTeamId !== undefined && agentTeamId !== null) {
    query.set('agentTeamId', String(agentTeamId));
  }
  if (formContextId !== undefined && formContextId !== null) {
    query.set('formContextId', String(formContextId));
  }
  if (userState !== undefined && userState !== null) {
    query.set('userState', String(userState));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetches all pages for getQualityAgentsActivity and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, expand?: *, nextPage?: *, previousPage?: *, startTime?: *, endTime?: *, agentUserId?: *, evaluatorUserId?: *, name?: *, group?: *, agentTeamId?: *, formContextId?: *, userState?: *, signal?: AbortSignal } [options]
 */
export async function getQualityAgentsActivityAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getQualityAgentsActivity(client, nextOpts);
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
 * Get a calibration by id.  Requires either calibrator id or conversation id
 * @param {GenesysPKCEClient} client
 * @param {*} calibrationId
 * @param { calibratorId?: *, conversationId?: *, signal?: AbortSignal } [options]
 */
export async function getQualityCalibration(client, calibrationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { calibratorId, conversationId, signal } = options || {};
  let path = '/api/v2/quality/calibrations/{calibrationId}';
  path = path.replace('{' + 'calibrationId' + '}', encodeURIComponent(String(calibrationId)));

  const query = new URLSearchParams();
  if (calibratorId !== undefined && calibratorId !== null) {
    query.set('calibratorId', String(calibratorId));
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
 * Get the list of calibrations
 * 
 * NOTE: The count for total and pageCount might not be accurate when querying for a large number of calibrations. nextUri, if present, will indicate that there are more calibrations to fetch.
 * @param {GenesysPKCEClient} client
 * @param {*} calibratorId
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, expand?: *, nextPage?: *, previousPage?: *, conversationId?: *, startTime?: *, endTime?: *, signal?: AbortSignal } [options]
 */
export async function getQualityCalibrations(client, calibratorId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortBy, expand, nextPage, previousPage, conversationId, startTime, endTime, signal } = options || {};
  const path = '/api/v2/quality/calibrations';

  const query = new URLSearchParams();
  if (calibratorId !== undefined && calibratorId !== null) {
    query.set('calibratorId', String(calibratorId));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (sortBy !== undefined && sortBy !== null) {
    query.set('sortBy', String(sortBy));
  }
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) query.append('expand', String(item));
    }
  }
  if (nextPage !== undefined && nextPage !== null) {
    query.set('nextPage', String(nextPage));
  }
  if (previousPage !== undefined && previousPage !== null) {
    query.set('previousPage', String(previousPage));
  }
  if (conversationId !== undefined && conversationId !== null) {
    query.set('conversationId', String(conversationId));
  }
  if (startTime !== undefined && startTime !== null) {
    query.set('startTime', String(startTime));
  }
  if (endTime !== undefined && endTime !== null) {
    query.set('endTime', String(endTime));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetches all pages for getQualityCalibrations and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} calibratorId
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, expand?: *, nextPage?: *, previousPage?: *, conversationId?: *, startTime?: *, endTime?: *, signal?: AbortSignal } [options]
 */
export async function getQualityCalibrationsAllPages(client, calibratorId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getQualityCalibrations(client, calibratorId, nextOpts);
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
 * Get an evaluation
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} evaluationId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getQualityConversationEvaluation(client, conversationId, evaluationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let path = '/api/v2/quality/conversations/{conversationId}/evaluations/{evaluationId}';
  path = path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  path = path.replace('{' + 'evaluationId' + '}', encodeURIComponent(String(evaluationId)));

  const query = new URLSearchParams();
  if (expand !== undefined && expand !== null) {
    query.set('expand', String(expand));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get the surveys for a conversation
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getQualityConversationSurveys(client, conversationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/quality/conversations/{conversationId}/surveys';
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
 * Get status of audit query execution
 * @param {GenesysPKCEClient} client
 * @param {*} transactionId
 * @param { signal?: AbortSignal } [options]
 */
export async function getQualityConversationsAuditsQueryTransactionId(client, transactionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/quality/conversations/audits/query/{transactionId}';
  path = path.replace('{' + 'transactionId' + '}', encodeURIComponent(String(transactionId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get results of audit query
 * @param {GenesysPKCEClient} client
 * @param {*} transactionId
 * @param { cursor?: *, pageSize?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getQualityConversationsAuditsQueryTransactionIdResults(client, transactionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { cursor, pageSize, expand, signal } = options || {};
  let path = '/api/v2/quality/conversations/audits/query/{transactionId}/results';
  path = path.replace('{' + 'transactionId' + '}', encodeURIComponent(String(transactionId)));

  const query = new URLSearchParams();
  if (cursor !== undefined && cursor !== null) {
    query.set('cursor', String(cursor));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) query.append('expand', String(item));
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
 * Queries Evaluations and returns a paged list
 * 
 * Query params must include one of conversationId, evaluatorUserId, agentUserId or assigneeUserId. When querying by agentUserId (and not conversationId or evaluatorUserId), the results are sorted by release date. Evaluations set to 'Never Release' are omitted in this case. When querying by evaluatorUserId or conversationId (including when combined with agentUserId), the results are sorted by assigned date. NOTE: The count for total and pageCount might not be accurate when querying for a large number of evaluations. nextUri, if present, will indicate that there are more evaluations to fetch. The evaluation entities contained in the response might only contain a subset of all the properties listed below. It is often because a given property's value has not yet been populated or is not applicable in the current state of the evaluation. It might also be because the missing property in the response was not requested by the user.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, expand?: *, previousPage?: *, conversationId?: *, agentUserId?: *, agentTeamId?: *, evaluatorUserId?: *, assigneeUserId?: *, queueId?: *, startTime?: *, endTime?: *, formContextId?: *, evaluationState?: *, isReleased?: *, agentHasRead?: *, expandAnswerTotalScores?: *, maximum?: *, sortOrder?: *, includeDeletedUsers?: *, signal?: AbortSignal } [options]
 */
export async function getQualityEvaluationsQuery(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, expand, previousPage, conversationId, agentUserId, agentTeamId, evaluatorUserId, assigneeUserId, queueId, startTime, endTime, formContextId, evaluationState, isReleased, agentHasRead, expandAnswerTotalScores, maximum, sortOrder, includeDeletedUsers, signal } = options || {};
  const path = '/api/v2/quality/evaluations/query';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) query.append('expand', String(item));
    }
  }
  if (previousPage !== undefined && previousPage !== null) {
    query.set('previousPage', String(previousPage));
  }
  if (conversationId !== undefined && conversationId !== null) {
    query.set('conversationId', String(conversationId));
  }
  if (agentUserId !== undefined && agentUserId !== null) {
    query.set('agentUserId', String(agentUserId));
  }
  if (agentTeamId !== undefined && agentTeamId !== null) {
    query.set('agentTeamId', String(agentTeamId));
  }
  if (evaluatorUserId !== undefined && evaluatorUserId !== null) {
    query.set('evaluatorUserId', String(evaluatorUserId));
  }
  if (assigneeUserId !== undefined && assigneeUserId !== null) {
    query.set('assigneeUserId', String(assigneeUserId));
  }
  if (queueId !== undefined && queueId !== null) {
    query.set('queueId', String(queueId));
  }
  if (startTime !== undefined && startTime !== null) {
    query.set('startTime', String(startTime));
  }
  if (endTime !== undefined && endTime !== null) {
    query.set('endTime', String(endTime));
  }
  if (formContextId !== undefined && formContextId !== null) {
    query.set('formContextId', String(formContextId));
  }
  if (Array.isArray(evaluationState)) {
    for (const item of evaluationState) {
      if (item !== undefined && item !== null) query.append('evaluationState', String(item));
    }
  }
  if (isReleased !== undefined && isReleased !== null) {
    query.set('isReleased', String(isReleased));
  }
  if (agentHasRead !== undefined && agentHasRead !== null) {
    query.set('agentHasRead', String(agentHasRead));
  }
  if (expandAnswerTotalScores !== undefined && expandAnswerTotalScores !== null) {
    query.set('expandAnswerTotalScores', String(expandAnswerTotalScores));
  }
  if (maximum !== undefined && maximum !== null) {
    query.set('maximum', String(maximum));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    query.set('sortOrder', String(sortOrder));
  }
  if (includeDeletedUsers !== undefined && includeDeletedUsers !== null) {
    query.set('includeDeletedUsers', String(includeDeletedUsers));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetches all pages for getQualityEvaluationsQuery and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, expand?: *, previousPage?: *, conversationId?: *, agentUserId?: *, agentTeamId?: *, evaluatorUserId?: *, assigneeUserId?: *, queueId?: *, startTime?: *, endTime?: *, formContextId?: *, evaluationState?: *, isReleased?: *, agentHasRead?: *, expandAnswerTotalScores?: *, maximum?: *, sortOrder?: *, includeDeletedUsers?: *, signal?: AbortSignal } [options]
 */
export async function getQualityEvaluationsQueryAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getQualityEvaluationsQuery(client, nextOpts);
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
 * Get an evaluator activity. To ensure optimal performance and prevent timeouts when processing large datasets, startTime and endTime fields are highly recommended for all requests.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, expand?: *, nextPage?: *, previousPage?: *, startTime?: *, endTime?: *, name?: *, permission?: *, group?: *, agentTeamId?: *, signal?: AbortSignal } [options]
 */
export async function getQualityEvaluatorsActivity(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortBy, expand, nextPage, previousPage, startTime, endTime, name, permission, group, agentTeamId, signal } = options || {};
  const path = '/api/v2/quality/evaluators/activity';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (sortBy !== undefined && sortBy !== null) {
    query.set('sortBy', String(sortBy));
  }
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) query.append('expand', String(item));
    }
  }
  if (nextPage !== undefined && nextPage !== null) {
    query.set('nextPage', String(nextPage));
  }
  if (previousPage !== undefined && previousPage !== null) {
    query.set('previousPage', String(previousPage));
  }
  if (startTime !== undefined && startTime !== null) {
    query.set('startTime', String(startTime));
  }
  if (endTime !== undefined && endTime !== null) {
    query.set('endTime', String(endTime));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (Array.isArray(permission)) {
    for (const item of permission) {
      if (item !== undefined && item !== null) query.append('permission', String(item));
    }
  }
  if (group !== undefined && group !== null) {
    query.set('group', String(group));
  }
  if (agentTeamId !== undefined && agentTeamId !== null) {
    query.set('agentTeamId', String(agentTeamId));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetches all pages for getQualityEvaluatorsActivity and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, expand?: *, nextPage?: *, previousPage?: *, startTime?: *, endTime?: *, name?: *, permission?: *, group?: *, agentTeamId?: *, signal?: AbortSignal } [options]
 */
export async function getQualityEvaluatorsActivityAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getQualityEvaluatorsActivity(client, nextOpts);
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
 * Get an evaluation form
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} formId
 * @param { signal?: AbortSignal } [options]
 */
export async function getQualityForm(client, formId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/quality/forms/{formId}';
  path = path.replace('{' + 'formId' + '}', encodeURIComponent(String(formId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Gets all the revisions for a specific evaluation.
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} formId
 * @param { pageSize?: *, pageNumber?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getQualityFormVersions(client, formId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortOrder, signal } = options || {};
  let path = '/api/v2/quality/forms/{formId}/versions';
  path = path.replace('{' + 'formId' + '}', encodeURIComponent(String(formId)));

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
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
 * Fetches all pages for getQualityFormVersions and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} formId
 * @param { pageSize?: *, pageNumber?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getQualityFormVersionsAllPages(client, formId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getQualityFormVersions(client, formId, nextOpts);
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
 * Get the list of evaluation forms. If you set "expand=publishHistory", then you will be able to get published versions for each corresponding evaluation form.
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, nextPage?: *, previousPage?: *, expand?: *, name?: *, sortOrder?: *, evaluationFormType?: *, signal?: AbortSignal } [options]
 */
export async function getQualityForms(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortBy, nextPage, previousPage, expand, name, sortOrder, evaluationFormType, signal } = options || {};
  const path = '/api/v2/quality/forms';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (sortBy !== undefined && sortBy !== null) {
    query.set('sortBy', String(sortBy));
  }
  if (nextPage !== undefined && nextPage !== null) {
    query.set('nextPage', String(nextPage));
  }
  if (previousPage !== undefined && previousPage !== null) {
    query.set('previousPage', String(previousPage));
  }
  if (expand !== undefined && expand !== null) {
    query.set('expand', String(expand));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    query.set('sortOrder', String(sortOrder));
  }
  if (evaluationFormType !== undefined && evaluationFormType !== null) {
    query.set('evaluationFormType', String(evaluationFormType));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetches all pages for getQualityForms and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, nextPage?: *, previousPage?: *, expand?: *, name?: *, sortOrder?: *, evaluationFormType?: *, signal?: AbortSignal } [options]
 */
export async function getQualityFormsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getQualityForms(client, nextOpts);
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
 * Get an evaluation form
 * @param {GenesysPKCEClient} client
 * @param {*} formId
 * @param { signal?: AbortSignal } [options]
 */
export async function getQualityFormsEvaluation(client, formId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/quality/forms/evaluations/{formId}';
  path = path.replace('{' + 'formId' + '}', encodeURIComponent(String(formId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Gets all the revisions for a specific evaluation.
 * @param {GenesysPKCEClient} client
 * @param {*} formId
 * @param { pageSize?: *, pageNumber?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getQualityFormsEvaluationVersions(client, formId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortOrder, signal } = options || {};
  let path = '/api/v2/quality/forms/evaluations/{formId}/versions';
  path = path.replace('{' + 'formId' + '}', encodeURIComponent(String(formId)));

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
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
 * Fetches all pages for getQualityFormsEvaluationVersions and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} formId
 * @param { pageSize?: *, pageNumber?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getQualityFormsEvaluationVersionsAllPages(client, formId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getQualityFormsEvaluationVersions(client, formId, nextOpts);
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
 * Get the list of evaluation forms
 * 
 * By default, "published" field is always returned as false for all evaluation forms. If you set "expand=publishHistory", then you will be able to get published versions for each corresponding evaluation form.
 * In addition, "questionGroups", the detailed information about evaluation form, is not returned. We will enhance this field in a future release.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, nextPage?: *, previousPage?: *, expand?: *, name?: *, sortOrder?: *, evaluationFormType?: *, signal?: AbortSignal } [options]
 */
export async function getQualityFormsEvaluations(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortBy, nextPage, previousPage, expand, name, sortOrder, evaluationFormType, signal } = options || {};
  const path = '/api/v2/quality/forms/evaluations';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (sortBy !== undefined && sortBy !== null) {
    query.set('sortBy', String(sortBy));
  }
  if (nextPage !== undefined && nextPage !== null) {
    query.set('nextPage', String(nextPage));
  }
  if (previousPage !== undefined && previousPage !== null) {
    query.set('previousPage', String(previousPage));
  }
  if (expand !== undefined && expand !== null) {
    query.set('expand', String(expand));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    query.set('sortOrder', String(sortOrder));
  }
  if (evaluationFormType !== undefined && evaluationFormType !== null) {
    query.set('evaluationFormType', String(evaluationFormType));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetches all pages for getQualityFormsEvaluations and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, nextPage?: *, previousPage?: *, expand?: *, name?: *, sortOrder?: *, evaluationFormType?: *, signal?: AbortSignal } [options]
 */
export async function getQualityFormsEvaluationsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getQualityFormsEvaluations(client, nextOpts);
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
 * Retrieve a list of evaluation forms by their ids
 * @param {GenesysPKCEClient} client
 * @param {*} id
 * @param { includeLatestVersionFormName?: *, signal?: AbortSignal } [options]
 */
export async function getQualityFormsEvaluationsBulk(client, id, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { includeLatestVersionFormName, signal } = options || {};
  const path = '/api/v2/quality/forms/evaluations/bulk';

  const query = new URLSearchParams();
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) query.append('id', String(item));
    }
  }
  if (includeLatestVersionFormName !== undefined && includeLatestVersionFormName !== null) {
    query.set('includeLatestVersionFormName', String(includeLatestVersionFormName));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Retrieve a list of the latest published evaluation form versions by context ids
 * @param {GenesysPKCEClient} client
 * @param {*} contextId
 * @param { signal?: AbortSignal } [options]
 */
export async function getQualityFormsEvaluationsBulkContexts(client, contextId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/quality/forms/evaluations/bulk/contexts';

  const query = new URLSearchParams();
  if (Array.isArray(contextId)) {
    for (const item of contextId) {
      if (item !== undefined && item !== null) query.append('contextId', String(item));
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
 * Get a survey form
 * @param {GenesysPKCEClient} client
 * @param {*} formId
 * @param { signal?: AbortSignal } [options]
 */
export async function getQualityFormsSurvey(client, formId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/quality/forms/surveys/{formId}';
  path = path.replace('{' + 'formId' + '}', encodeURIComponent(String(formId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Gets all the revisions for a specific survey.
 * @param {GenesysPKCEClient} client
 * @param {*} formId
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getQualityFormsSurveyVersions(client, formId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, signal } = options || {};
  let path = '/api/v2/quality/forms/surveys/{formId}/versions';
  path = path.replace('{' + 'formId' + '}', encodeURIComponent(String(formId)));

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
 * Fetches all pages for getQualityFormsSurveyVersions and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} formId
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getQualityFormsSurveyVersionsAllPages(client, formId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getQualityFormsSurveyVersions(client, formId, nextOpts);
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
 * Get the list of survey forms. If you set "expand=publishHistory", then you will be able to get published versions for each corresponding survey form.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, nextPage?: *, previousPage?: *, expand?: *, name?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getQualityFormsSurveys(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortBy, nextPage, previousPage, expand, name, sortOrder, signal } = options || {};
  const path = '/api/v2/quality/forms/surveys';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (sortBy !== undefined && sortBy !== null) {
    query.set('sortBy', String(sortBy));
  }
  if (nextPage !== undefined && nextPage !== null) {
    query.set('nextPage', String(nextPage));
  }
  if (previousPage !== undefined && previousPage !== null) {
    query.set('previousPage', String(previousPage));
  }
  if (expand !== undefined && expand !== null) {
    query.set('expand', String(expand));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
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
 * Fetches all pages for getQualityFormsSurveys and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, nextPage?: *, previousPage?: *, expand?: *, name?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getQualityFormsSurveysAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getQualityFormsSurveys(client, nextOpts);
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
 * Retrieve a list of survey forms by their ids
 * @param {GenesysPKCEClient} client
 * @param {*} id
 * @param { signal?: AbortSignal } [options]
 */
export async function getQualityFormsSurveysBulk(client, id, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/quality/forms/surveys/bulk';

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
 * Retrieve a list of the latest form versions by context ids
 * @param {GenesysPKCEClient} client
 * @param {*} contextId
 * @param { published?: *, signal?: AbortSignal } [options]
 */
export async function getQualityFormsSurveysBulkContexts(client, contextId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { published, signal } = options || {};
  const path = '/api/v2/quality/forms/surveys/bulk/contexts';

  const query = new URLSearchParams();
  if (Array.isArray(contextId)) {
    for (const item of contextId) {
      if (item !== undefined && item !== null) query.append('contextId', String(item));
    }
  }
  if (published !== undefined && published !== null) {
    query.set('published', String(published));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get an Agent Scoring Rule
 * @param {GenesysPKCEClient} client
 * @param {*} programId
 * @param {*} ruleId
 * @param { signal?: AbortSignal } [options]
 */
export async function getQualityProgramAgentscoringrule(client, programId, ruleId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/quality/programs/{programId}/agentscoringrules/{ruleId}';
  path = path.replace('{' + 'programId' + '}', encodeURIComponent(String(programId)));
  path = path.replace('{' + 'ruleId' + '}', encodeURIComponent(String(ruleId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get Agent Scoring Rules for a program
 * @param {GenesysPKCEClient} client
 * @param {*} programId
 * @param { signal?: AbortSignal } [options]
 */
export async function getQualityProgramAgentscoringrules(client, programId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/quality/programs/{programId}/agentscoringrules';
  path = path.replace('{' + 'programId' + '}', encodeURIComponent(String(programId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get the published evaluation forms.
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} formId
 * @param { signal?: AbortSignal } [options]
 */
export async function getQualityPublishedform(client, formId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/quality/publishedforms/{formId}';
  path = path.replace('{' + 'formId' + '}', encodeURIComponent(String(formId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get the published evaluation forms.
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, name?: *, onlyLatestPerContext?: *, evaluationFormType?: *, signal?: AbortSignal } [options]
 */
export async function getQualityPublishedforms(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, name, onlyLatestPerContext, evaluationFormType, signal } = options || {};
  const path = '/api/v2/quality/publishedforms';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (onlyLatestPerContext !== undefined && onlyLatestPerContext !== null) {
    query.set('onlyLatestPerContext', String(onlyLatestPerContext));
  }
  if (evaluationFormType !== undefined && evaluationFormType !== null) {
    query.set('evaluationFormType', String(evaluationFormType));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetches all pages for getQualityPublishedforms and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, name?: *, onlyLatestPerContext?: *, evaluationFormType?: *, signal?: AbortSignal } [options]
 */
export async function getQualityPublishedformsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getQualityPublishedforms(client, nextOpts);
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
 * Get the most recent published version of an evaluation form.
 * @param {GenesysPKCEClient} client
 * @param {*} formId
 * @param { signal?: AbortSignal } [options]
 */
export async function getQualityPublishedformsEvaluation(client, formId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/quality/publishedforms/evaluations/{formId}';
  path = path.replace('{' + 'formId' + '}', encodeURIComponent(String(formId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get the published evaluation forms.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, name?: *, onlyLatestPerContext?: *, evaluationFormType?: *, signal?: AbortSignal } [options]
 */
export async function getQualityPublishedformsEvaluations(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, name, onlyLatestPerContext, evaluationFormType, signal } = options || {};
  const path = '/api/v2/quality/publishedforms/evaluations';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (onlyLatestPerContext !== undefined && onlyLatestPerContext !== null) {
    query.set('onlyLatestPerContext', String(onlyLatestPerContext));
  }
  if (evaluationFormType !== undefined && evaluationFormType !== null) {
    query.set('evaluationFormType', String(evaluationFormType));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetches all pages for getQualityPublishedformsEvaluations and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, name?: *, onlyLatestPerContext?: *, evaluationFormType?: *, signal?: AbortSignal } [options]
 */
export async function getQualityPublishedformsEvaluationsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getQualityPublishedformsEvaluations(client, nextOpts);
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
 * Get the most recent published version of an evaluation form across any division.
 * @param {GenesysPKCEClient} client
 * @param {*} evaluationFormId
 * @param { signal?: AbortSignal } [options]
 */
export async function getQualityPublishedformsEvaluationsDivisionview(client, evaluationFormId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/quality/publishedforms/evaluations/divisionviews/{evaluationFormId}';
  path = path.replace('{' + 'evaluationFormId' + '}', encodeURIComponent(String(evaluationFormId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get the published evaluation forms across any division.
 * @param {GenesysPKCEClient} client
 * @param {*} id
 * @param { pageSize?: *, pageNumber?: *, name?: *, evaluationFormType?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getQualityPublishedformsEvaluationsDivisionviews(client, id, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, name, evaluationFormType, divisionId, signal } = options || {};
  const path = '/api/v2/quality/publishedforms/evaluations/divisionviews';

  const query = new URLSearchParams();
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) query.append('id', String(item));
    }
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (evaluationFormType !== undefined && evaluationFormType !== null) {
    query.set('evaluationFormType', String(evaluationFormType));
  }
  if (divisionId !== undefined && divisionId !== null) {
    query.set('divisionId', String(divisionId));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetches all pages for getQualityPublishedformsEvaluationsDivisionviews and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} id
 * @param { pageSize?: *, pageNumber?: *, name?: *, evaluationFormType?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getQualityPublishedformsEvaluationsDivisionviewsAllPages(client, id, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getQualityPublishedformsEvaluationsDivisionviews(client, id, nextOpts);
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
 * Get the most recent published version of a survey form.
 * @param {GenesysPKCEClient} client
 * @param {*} formId
 * @param { signal?: AbortSignal } [options]
 */
export async function getQualityPublishedformsSurvey(client, formId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/quality/publishedforms/surveys/{formId}';
  path = path.replace('{' + 'formId' + '}', encodeURIComponent(String(formId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get the published survey forms.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, name?: *, onlyLatestEnabledPerContext?: *, signal?: AbortSignal } [options]
 */
export async function getQualityPublishedformsSurveys(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, name, onlyLatestEnabledPerContext, signal } = options || {};
  const path = '/api/v2/quality/publishedforms/surveys';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (onlyLatestEnabledPerContext !== undefined && onlyLatestEnabledPerContext !== null) {
    query.set('onlyLatestEnabledPerContext', String(onlyLatestEnabledPerContext));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetches all pages for getQualityPublishedformsSurveys and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, name?: *, onlyLatestEnabledPerContext?: *, signal?: AbortSignal } [options]
 */
export async function getQualityPublishedformsSurveysAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getQualityPublishedformsSurveys(client, nextOpts);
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
 * Get the most recent published version of an enabled survey form across any division.
 * @param {GenesysPKCEClient} client
 * @param {*} surveyFormId
 * @param { signal?: AbortSignal } [options]
 */
export async function getQualityPublishedformsSurveysDivisionview(client, surveyFormId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/quality/publishedforms/surveys/divisionviews/{surveyFormId}';
  path = path.replace('{' + 'surveyFormId' + '}', encodeURIComponent(String(surveyFormId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get the published and enabled survey forms across any division.
 * @param {GenesysPKCEClient} client
 * @param {*} id
 * @param { pageSize?: *, pageNumber?: *, name?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getQualityPublishedformsSurveysDivisionviews(client, id, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, name, divisionId, signal } = options || {};
  const path = '/api/v2/quality/publishedforms/surveys/divisionviews';

  const query = new URLSearchParams();
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) query.append('id', String(item));
    }
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (divisionId !== undefined && divisionId !== null) {
    query.set('divisionId', String(divisionId));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetches all pages for getQualityPublishedformsSurveysDivisionviews and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} id
 * @param { pageSize?: *, pageNumber?: *, name?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getQualityPublishedformsSurveysDivisionviewsAllPages(client, id, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getQualityPublishedformsSurveysDivisionviews(client, id, nextOpts);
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
 * Get a survey for a conversation
 * @param {GenesysPKCEClient} client
 * @param {*} surveyId
 * @param { signal?: AbortSignal } [options]
 */
export async function getQualitySurvey(client, surveyId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/quality/surveys/{surveyId}';
  path = path.replace('{' + 'surveyId' + '}', encodeURIComponent(String(surveyId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get a survey as an end-customer, for the purposes of scoring it.
 * @param {GenesysPKCEClient} client
 * @param {*} customerSurveyUrl
 * @param { signal?: AbortSignal } [options]
 */
export async function getQualitySurveysScorable(client, customerSurveyUrl, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/quality/surveys/scorable';

  const query = new URLSearchParams();
  if (customerSurveyUrl !== undefined && customerSurveyUrl !== null) {
    query.set('customerSurveyUrl', String(customerSurveyUrl));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Disable a particular version of a survey form and invalidates any invitations that have already been sent to customers using this version of the form.
 * @param {GenesysPKCEClient} client
 * @param {*} formId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchQualityFormsSurvey(client, formId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/quality/forms/surveys/{formId}';
  path = path.replace('{' + 'formId' + '}', encodeURIComponent(String(formId)));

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
 * Create a calibration
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function postQualityCalibrations(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  const path = '/api/v2/quality/calibrations';

  const query = new URLSearchParams();
  if (expand !== undefined && expand !== null) {
    query.set('expand', String(expand));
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
 * Create an evaluation
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} body
 * @param { idempotencyKey?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function postQualityConversationEvaluations(client, conversationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { idempotencyKey, expand, signal } = options || {};
  let path = '/api/v2/quality/conversations/{conversationId}/evaluations';
  path = path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

  const query = new URLSearchParams();
  if (expand !== undefined && expand !== null) {
    query.set('expand', String(expand));
  }

  const headers = {};
  if (idempotencyKey !== undefined && idempotencyKey !== null) {
    headers['Idempotency-Key'] = String(idempotencyKey);
  }

  return client.request('POST', path, {
    query,
    headers,
    body,
    signal,
  });
}

/**
 * Create audit query execution
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postQualityConversationsAuditsQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/quality/conversations/audits/query';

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
 * Query for evaluation aggregates for the current user
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postQualityEvaluationsAggregatesQueryMe(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/quality/evaluations/aggregates/query/me';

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
 * Score evaluation
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postQualityEvaluationsScoring(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/quality/evaluations/scoring';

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
 * Search evaluations based along specified criteria
 * 
 * Search Rules:
 * 1. Time Range
 * - Time Range: Max 3 months (required)
 * 2. Question Group Level Query: Use at least one field containing 'questionGroup' in name + exactly one questionGroupId
 * 3. Question Level Query: Use at least one field containing 'question' in name + exactly one questionId
 * 4. Mixed Queries: questionId alone is sufficient
 * 5. Search Logic:
 * - Multiple criteria: AND operation
 * - Multiple values per criterion: OR operation
 * EXAMPLE: (agentId₁ OR agentId₂) AND (evaluatorId₁ OR evaluatorId₂)
 * 5. Aggregations:
 * - Omit or set pageSize = 0
 * - Choose: multiple aggregations OR single aggregation with multiple sub-aggregations
 * - To aggregate against question fields, one must query by either a questionId OR a single top level TERM questionId aggregation AND query by a single formID or questionGroupId, or list of questionIds
 * - To aggregate against question group fields, one must query either a questionId/questionGroupId OR a single top level TERM questionGroupId aggregation AND query by a single formID or list of questionGroupIds
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postQualityEvaluationsSearch(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/quality/evaluations/search';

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
 * Create an evaluation form.
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postQualityForms(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/quality/forms';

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
 * Create an evaluation form.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postQualityFormsEvaluations(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/quality/forms/evaluations';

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
 * Create a survey form.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postQualityFormsSurveys(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/quality/forms/surveys';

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
 * Create an Agent Scoring Rule
 * 
 * Creates a new Agent Scoring Rule for AI-powered automated evaluation of agent interactions. The rule defines how interactions should be selected and evaluated using the specified evaluation form.
 * @param {GenesysPKCEClient} client
 * @param {*} programId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postQualityProgramAgentscoringrules(client, programId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/quality/programs/{programId}/agentscoringrules';
  path = path.replace('{' + 'programId' + '}', encodeURIComponent(String(programId)));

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
 * Publish an evaluation form.
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postQualityPublishedforms(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/quality/publishedforms';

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
 * Publish an evaluation form.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postQualityPublishedformsEvaluations(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/quality/publishedforms/evaluations';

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
 * Publish a survey form.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postQualityPublishedformsSurveys(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/quality/publishedforms/surveys';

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
 * Create a survey for a conversation
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postQualitySurveys(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/quality/surveys';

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
 * Score survey
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postQualitySurveysScoring(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/quality/surveys/scoring';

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
 * Update a calibration to the specified calibration via PUT.  Editable fields include: evaluators, expertEvaluator, and scoringIndex
 * @param {GenesysPKCEClient} client
 * @param {*} calibrationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putQualityCalibration(client, calibrationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/quality/calibrations/{calibrationId}';
  path = path.replace('{' + 'calibrationId' + '}', encodeURIComponent(String(calibrationId)));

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
 * Update an evaluation
 * 
 * The quality:evaluation:edit permission allows modification of most fields, while the quality:evaluation:editScore permission allows an evaluator to change just the question scores, and the quality:evaluation:editAgentSignoff permission allows an agent to change the agent comments and sign off on the evaluation. authorizedActions is not returned for this PUT request, and is only returned for GET requests to this endpoint.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} evaluationId
 * @param {*} body
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function putQualityConversationEvaluation(client, conversationId, evaluationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let path = '/api/v2/quality/conversations/{conversationId}/evaluations/{evaluationId}';
  path = path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  path = path.replace('{' + 'evaluationId' + '}', encodeURIComponent(String(evaluationId)));

  const query = new URLSearchParams();
  if (expand !== undefined && expand !== null) {
    query.set('expand', String(expand));
  }

  const headers = {};

  return client.request('PUT', path, {
    query,
    headers,
    body,
    signal,
  });
}

/**
 * Update an evaluation form.
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} formId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putQualityForm(client, formId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/quality/forms/{formId}';
  path = path.replace('{' + 'formId' + '}', encodeURIComponent(String(formId)));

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
 * Update an evaluation form.
 * @param {GenesysPKCEClient} client
 * @param {*} formId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putQualityFormsEvaluation(client, formId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/quality/forms/evaluations/{formId}';
  path = path.replace('{' + 'formId' + '}', encodeURIComponent(String(formId)));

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
 * Update the AI Scoring settings of an evaluation form.
 * @param {GenesysPKCEClient} client
 * @param {*} formId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putQualityFormsEvaluationAiscoringSettings(client, formId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/quality/forms/evaluations/{formId}/aiscoring/settings';
  path = path.replace('{' + 'formId' + '}', encodeURIComponent(String(formId)));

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
 * Update a survey form.
 * @param {GenesysPKCEClient} client
 * @param {*} formId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putQualityFormsSurvey(client, formId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/quality/forms/surveys/{formId}';
  path = path.replace('{' + 'formId' + '}', encodeURIComponent(String(formId)));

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
 * Update an Agent Scoring Rule
 * @param {GenesysPKCEClient} client
 * @param {*} programId
 * @param {*} ruleId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putQualityProgramAgentscoringrule(client, programId, ruleId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/quality/programs/{programId}/agentscoringrules/{ruleId}';
  path = path.replace('{' + 'programId' + '}', encodeURIComponent(String(programId)));
  path = path.replace('{' + 'ruleId' + '}', encodeURIComponent(String(ruleId)));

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
 * Update a survey as an end-customer, for the purposes of scoring it.
 * @param {GenesysPKCEClient} client
 * @param {*} customerSurveyUrl
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putQualitySurveysScorable(client, customerSurveyUrl, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/quality/surveys/scorable';

  const query = new URLSearchParams();
  if (customerSurveyUrl !== undefined && customerSurveyUrl !== null) {
    query.set('customerSurveyUrl', String(customerSurveyUrl));
  }

  const headers = {};

  return client.request('PUT', path, {
    query,
    headers,
    body,
    signal,
  });
}

