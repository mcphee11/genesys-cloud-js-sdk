import { GenesysPKCEClient } from './client.js';

/**
 * Delete single benefit assessment.
 * @param {GenesysPKCEClient} client
 * @param {*} assessmentId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteRoutingAssessment(client, assessmentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/assessments/{assessmentId}';
  _path = _path.replace('{' + 'assessmentId' + '}', encodeURIComponent(String(assessmentId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete the user's Direct Routing Backup settings and revert to the Direct Routing Queue default.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteRoutingDirectroutingbackupSettingsMe(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/routing/directroutingbackup/settings/me';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a domain
 * @param {GenesysPKCEClient} client
 * @param {*} domainId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteRoutingEmailDomain(client, domainId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/email/domains/{domainId}';
  _path = _path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a route
 * @param {GenesysPKCEClient} client
 * @param {*} domainName
 * @param {*} routeId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteRoutingEmailDomainRoute(client, domainName, routeId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/email/domains/{domainName}/routes/{routeId}';
  _path = _path.replace('{' + 'domainName' + '}', encodeURIComponent(String(domainName)));
  _path = _path.replace('{' + 'routeId' + '}', encodeURIComponent(String(routeId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete an outbound domain
 * @param {GenesysPKCEClient} client
 * @param {*} domainId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteRoutingEmailOutboundDomain(client, domainId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/email/outbound/domains/{domainId}';
  _path = _path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete an email setting. Removes the email setting and its associated settings
 * @param {GenesysPKCEClient} client
 * @param {*} emailSettingId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteRoutingEmailSettingEmailSettingId(client, emailSettingId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/email/setting/{emailSettingId}';
  _path = _path.replace('{' + 'emailSettingId' + '}', encodeURIComponent(String(emailSettingId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a routing language
 * @param {GenesysPKCEClient} client
 * @param {*} languageId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteRoutingLanguage(client, languageId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/languages/{languageId}';
  _path = _path.replace('{' + 'languageId' + '}', encodeURIComponent(String(languageId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete single predictor.
 * @param {GenesysPKCEClient} client
 * @param {*} predictorId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteRoutingPredictor(client, predictorId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/predictors/{predictorId}';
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
 * Delete a custom Key Performance Indicator.
 * @param {GenesysPKCEClient} client
 * @param {*} kpiId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteRoutingPredictorsKeyperformanceindicator(client, kpiId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/predictors/keyperformanceindicators/{kpiId}';
  _path = _path.replace('{' + 'kpiId' + '}', encodeURIComponent(String(kpiId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a queue
 * @param {GenesysPKCEClient} client
 * @param {*} queueId
 * @param { forceDelete?: *, signal?: AbortSignal } [options]
 */
export async function deleteRoutingQueue(client, queueId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { forceDelete, signal } = options || {};
  let _path = '/api/v2/routing/queues/{queueId}';
  _path = _path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

  const _query = new URLSearchParams();
  if (forceDelete !== undefined && forceDelete !== null) {
    _query.set('forceDelete', String(forceDelete));
  }

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a queue member.
 * @param {GenesysPKCEClient} client
 * @param {*} queueId
 * @param {*} memberId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteRoutingQueueMember(client, queueId, memberId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/queues/{queueId}/members/{memberId}';
  _path = _path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));
  _path = _path.replace('{' + 'memberId' + '}', encodeURIComponent(String(memberId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * DEPRECATED: use DELETE /routing/queues/{queueId}/members/{memberId}.  Delete queue member.
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} queueId
 * @param {*} memberId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteRoutingQueueUser(client, queueId, memberId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/queues/{queueId}/users/{memberId}';
  _path = _path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));
  _path = _path.replace('{' + 'memberId' + '}', encodeURIComponent(String(memberId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a wrap-up code from a queue
 * @param {GenesysPKCEClient} client
 * @param {*} queueId
 * @param {*} codeId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteRoutingQueueWrapupcode(client, queueId, codeId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/queues/{queueId}/wrapupcodes/{codeId}';
  _path = _path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));
  _path = _path.replace('{' + 'codeId' + '}', encodeURIComponent(String(codeId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete an organization's routing settings
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteRoutingSettings(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/routing/settings';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete Routing Skill
 * @param {GenesysPKCEClient} client
 * @param {*} skillId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteRoutingSkill(client, skillId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/skills/{skillId}';
  _path = _path.replace('{' + 'skillId' + '}', encodeURIComponent(String(skillId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Archive a skill expression to remove it from the set of active expressions
 * @param {GenesysPKCEClient} client
 * @param {*} expressionId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteRoutingSkillexpression(client, expressionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/skillexpressions/{expressionId}';
  _path = _path.replace('{' + 'expressionId' + '}', encodeURIComponent(String(expressionId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Archive a set of skill expressions to remove them from the set of active expressions
 * @param {GenesysPKCEClient} client
 * @param { id?: *, signal?: AbortSignal } [options]
 */
export async function deleteRoutingSkillexpressions(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { id, signal } = options || {};
  const _path = '/api/v2/routing/skillexpressions';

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
 * Remove skill group definition
 * @param {GenesysPKCEClient} client
 * @param {*} skillGroupId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteRoutingSkillgroup(client, skillGroupId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/skillgroups/{skillGroupId}';
  _path = _path.replace('{' + 'skillGroupId' + '}', encodeURIComponent(String(skillGroupId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete an Address by Id for SMS
 * @param {GenesysPKCEClient} client
 * @param {*} addressId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteRoutingSmsAddress(client, addressId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/sms/addresses/{addressId}';
  _path = _path.replace('{' + 'addressId' + '}', encodeURIComponent(String(addressId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a phone number provisioned for SMS.
 * @param {GenesysPKCEClient} client
 * @param {*} phoneNumberId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteRoutingSmsPhonenumber(client, phoneNumberId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/sms/phonenumbers/{phoneNumberId}';
  _path = _path.replace('{' + 'phoneNumberId' + '}', encodeURIComponent(String(phoneNumberId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete the user's Direct Routing Backup settings and revert to the Direct Routing Queue default.
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteRoutingUserDirectroutingbackupSettings(client, userId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/users/{userId}/directroutingbackup/settings';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete the user's max utilization settings and revert to the organization-wide default.
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteRoutingUserUtilization(client, userId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/users/{userId}/utilization';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete the organization-wide max utilization settings and revert to the system default.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteRoutingUtilization(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/routing/utilization';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a utilization label
 * @param {GenesysPKCEClient} client
 * @param {*} labelId
 * @param { forceDelete?: *, signal?: AbortSignal } [options]
 */
export async function deleteRoutingUtilizationLabel(client, labelId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { forceDelete, signal } = options || {};
  let _path = '/api/v2/routing/utilization/labels/{labelId}';
  _path = _path.replace('{' + 'labelId' + '}', encodeURIComponent(String(labelId)));

  const _query = new URLSearchParams();
  if (forceDelete !== undefined && forceDelete !== null) {
    _query.set('forceDelete', String(forceDelete));
  }

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete wrap-up code
 * @param {GenesysPKCEClient} client
 * @param {*} codeId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteRoutingWrapupcode(client, codeId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/wrapupcodes/{codeId}';
  _path = _path.replace('{' + 'codeId' + '}', encodeURIComponent(String(codeId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Retrieve a single benefit assessment.
 * @param {GenesysPKCEClient} client
 * @param {*} assessmentId
 * @param { signal?: AbortSignal } [options]
 */
export async function getRoutingAssessment(client, assessmentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/assessments/{assessmentId}';
  _path = _path.replace('{' + 'assessmentId' + '}', encodeURIComponent(String(assessmentId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Retrieve all benefit assessments.
 * @param {GenesysPKCEClient} client
 * @param { before?: *, after?: *, limit?: *, pageSize?: *, queueId?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingAssessments(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { before, after, limit, pageSize, queueId, signal } = options || {};
  const _path = '/api/v2/routing/assessments';

  const _query = new URLSearchParams();
  if (before !== undefined && before !== null) {
    _query.set('before', String(before));
  }
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }
  if (limit !== undefined && limit !== null) {
    _query.set('limit', String(limit));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (Array.isArray(queueId)) {
    for (const item of queueId) {
      if (item !== undefined && item !== null) _query.append('queueId', String(item));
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
 * Retrieve a single benefit assessments job.
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getRoutingAssessmentsJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/assessments/jobs/{jobId}';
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
 * Retrieve all benefit assessment jobs.
 * @param {GenesysPKCEClient} client
 * @param { divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingAssessmentsJobs(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { divisionId, signal } = options || {};
  const _path = '/api/v2/routing/assessments/jobs';

  const _query = new URLSearchParams();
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
 * Get available media types
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getRoutingAvailablemediatypes(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/routing/availablemediatypes';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the user's Direct Routing Backup settings.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getRoutingDirectroutingbackupSettingsMe(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/routing/directroutingbackup/settings/me';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get domain
 * @param {GenesysPKCEClient} client
 * @param {*} domainId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingEmailDomain(client, domainId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/routing/email/domains/{domainId}';
  _path = _path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));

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
 * Get domain dkim settings
 * @param {GenesysPKCEClient} client
 * @param {*} domainId
 * @param { signal?: AbortSignal } [options]
 */
export async function getRoutingEmailDomainDkim(client, domainId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/email/domains/{domainId}/dkim';
  _path = _path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get domain mail from settings
 * @param {GenesysPKCEClient} client
 * @param {*} domainId
 * @param { signal?: AbortSignal } [options]
 */
export async function getRoutingEmailDomainMailfrom(client, domainId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/email/domains/{domainId}/mailfrom';
  _path = _path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a route
 * @param {GenesysPKCEClient} client
 * @param {*} domainName
 * @param {*} routeId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingEmailDomainRoute(client, domainName, routeId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/routing/email/domains/{domainName}/routes/{routeId}';
  _path = _path.replace('{' + 'domainName' + '}', encodeURIComponent(String(domainName)));
  _path = _path.replace('{' + 'routeId' + '}', encodeURIComponent(String(routeId)));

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
 * Get a route identity resolution setting.
 * @param {GenesysPKCEClient} client
 * @param {*} domainName
 * @param {*} routeId
 * @param { signal?: AbortSignal } [options]
 */
export async function getRoutingEmailDomainRouteIdentityresolution(client, domainName, routeId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/email/domains/{domainName}/routes/{routeId}/identityresolution';
  _path = _path.replace('{' + 'domainName' + '}', encodeURIComponent(String(domainName)));
  _path = _path.replace('{' + 'routeId' + '}', encodeURIComponent(String(routeId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get routes
 * @param {GenesysPKCEClient} client
 * @param {*} domainName
 * @param { pageSize?: *, pageNumber?: *, pattern?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingEmailDomainRoutes(client, domainName, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, pattern, expand, signal } = options || {};
  let _path = '/api/v2/routing/email/domains/{domainName}/routes';
  _path = _path.replace('{' + 'domainName' + '}', encodeURIComponent(String(domainName)));

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pattern !== undefined && pattern !== null) {
    _query.set('pattern', String(pattern));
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
 * Fetches all pages for getRoutingEmailDomainRoutes and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} domainName
 * @param { pageSize?: *, pageNumber?: *, pattern?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingEmailDomainRoutesAllPages(client, domainName, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getRoutingEmailDomainRoutes(client, domainName, nextOpts);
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
 * Get domain verification settings
 * @param {GenesysPKCEClient} client
 * @param {*} domainId
 * @param { signal?: AbortSignal } [options]
 */
export async function getRoutingEmailDomainVerification(client, domainId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/email/domains/{domainId}/verification';
  _path = _path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get domains
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, excludeStatus?: *, filter?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingEmailDomains(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, excludeStatus, filter, expand, signal } = options || {};
  const _path = '/api/v2/routing/email/domains';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (excludeStatus !== undefined && excludeStatus !== null) {
    _query.set('excludeStatus', String(excludeStatus));
  }
  if (filter !== undefined && filter !== null) {
    _query.set('filter', String(filter));
  }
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
 * Fetches all pages for getRoutingEmailDomains and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, excludeStatus?: *, filter?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingEmailDomainsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getRoutingEmailDomains(client, nextOpts);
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
 * Get domain
 * @param {GenesysPKCEClient} client
 * @param {*} domainId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingEmailOutboundDomain(client, domainId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/routing/email/outbound/domains/{domainId}';
  _path = _path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));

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
 * Get activation status (cname + dkim) of an outbound domain
 * @param {GenesysPKCEClient} client
 * @param {*} domainId
 * @param { signal?: AbortSignal } [options]
 */
export async function getRoutingEmailOutboundDomainActivation(client, domainId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/email/outbound/domains/{domainId}/activation';
  _path = _path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get outbound domains
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, filter?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingEmailOutboundDomains(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, filter, expand, signal } = options || {};
  const _path = '/api/v2/routing/email/outbound/domains';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (filter !== undefined && filter !== null) {
    _query.set('filter', String(filter));
  }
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
 * Fetches all pages for getRoutingEmailOutboundDomains and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, filter?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingEmailOutboundDomainsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getRoutingEmailOutboundDomains(client, nextOpts);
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
 * Get a paged list of email routing settings.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingEmailSetting(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, signal } = options || {};
  const _path = '/api/v2/routing/email/setting';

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
 * Fetches all pages for getRoutingEmailSetting and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingEmailSettingAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getRoutingEmailSetting(client, nextOpts);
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
 * Get email setting. Returns the specified email setting that defines settings for email
 * @param {GenesysPKCEClient} client
 * @param {*} emailSettingId
 * @param { signal?: AbortSignal } [options]
 */
export async function getRoutingEmailSettingEmailSettingId(client, emailSettingId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/email/setting/{emailSettingId}';
  _path = _path.replace('{' + 'emailSettingId' + '}', encodeURIComponent(String(emailSettingId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get email setup
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getRoutingEmailSetup(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/routing/email/setup';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a routing language
 * @param {GenesysPKCEClient} client
 * @param {*} languageId
 * @param { signal?: AbortSignal } [options]
 */
export async function getRoutingLanguage(client, languageId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/languages/{languageId}';
  _path = _path.replace('{' + 'languageId' + '}', encodeURIComponent(String(languageId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the list of supported languages.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortOrder?: *, name?: *, id?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingLanguages(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortOrder, name, id, signal } = options || {};
  const _path = '/api/v2/routing/languages';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) _query.append('id', String(item));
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
 * Fetches all pages for getRoutingLanguages and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortOrder?: *, name?: *, id?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingLanguagesAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getRoutingLanguages(client, nextOpts);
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
 * Get a recipient
 * @param {GenesysPKCEClient} client
 * @param {*} recipientId
 * @param { signal?: AbortSignal } [options]
 */
export async function getRoutingMessageRecipient(client, recipientId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/message/recipients/{recipientId}';
  _path = _path.replace('{' + 'recipientId' + '}', encodeURIComponent(String(recipientId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get recipients
 * @param {GenesysPKCEClient} client
 * @param { messengerType?: *, name?: *, pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingMessageRecipients(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { messengerType, name, pageSize, pageNumber, signal } = options || {};
  const _path = '/api/v2/routing/message/recipients';

  const _query = new URLSearchParams();
  if (messengerType !== undefined && messengerType !== null) {
    _query.set('messengerType', String(messengerType));
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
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
 * Fetches all pages for getRoutingMessageRecipients and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { messengerType?: *, name?: *, pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingMessageRecipientsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getRoutingMessageRecipients(client, nextOpts);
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
 * Retrieve a single predictor.
 * @param {GenesysPKCEClient} client
 * @param {*} predictorId
 * @param { signal?: AbortSignal } [options]
 */
export async function getRoutingPredictor(client, predictorId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/predictors/{predictorId}';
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
 * Retrieve Predictor Model Features.
 * @param {GenesysPKCEClient} client
 * @param {*} predictorId
 * @param {*} modelId
 * @param { signal?: AbortSignal } [options]
 */
export async function getRoutingPredictorModelFeatures(client, predictorId, modelId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/predictors/{predictorId}/models/{modelId}/features';
  _path = _path.replace('{' + 'predictorId' + '}', encodeURIComponent(String(predictorId)));
  _path = _path.replace('{' + 'modelId' + '}', encodeURIComponent(String(modelId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Retrieve Predictor Models and Top Features.
 * @param {GenesysPKCEClient} client
 * @param {*} predictorId
 * @param { signal?: AbortSignal } [options]
 */
export async function getRoutingPredictorModels(client, predictorId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/predictors/{predictorId}/models';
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
 * Retrieve all predictors.
 * @param {GenesysPKCEClient} client
 * @param { before?: *, after?: *, limit?: *, pageSize?: *, queueId?: *, kpiId?: *, state?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingPredictors(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { before, after, limit, pageSize, queueId, kpiId, state, signal } = options || {};
  const _path = '/api/v2/routing/predictors';

  const _query = new URLSearchParams();
  if (before !== undefined && before !== null) {
    _query.set('before', String(before));
  }
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }
  if (limit !== undefined && limit !== null) {
    _query.set('limit', String(limit));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (Array.isArray(queueId)) {
    for (const item of queueId) {
      if (item !== undefined && item !== null) _query.append('queueId', String(item));
    }
  }
  if (kpiId !== undefined && kpiId !== null) {
    _query.set('kpiId', String(kpiId));
  }
  if (state !== undefined && state !== null) {
    _query.set('state', String(state));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Retrieve a single Key Performance Indicator.
 * @param {GenesysPKCEClient} client
 * @param {*} kpiId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingPredictorsKeyperformanceindicator(client, kpiId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/routing/predictors/keyperformanceindicators/{kpiId}';
  _path = _path.replace('{' + 'kpiId' + '}', encodeURIComponent(String(kpiId)));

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
 * Get a list of Key Performance Indicators
 * @param {GenesysPKCEClient} client
 * @param { kpiGroup?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingPredictorsKeyperformanceindicators(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { kpiGroup, expand, signal } = options || {};
  const _path = '/api/v2/routing/predictors/keyperformanceindicators';

  const _query = new URLSearchParams();
  if (kpiGroup !== undefined && kpiGroup !== null) {
    _query.set('kpiGroup', String(kpiGroup));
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
 * Get a list of Key Performance Indicators Types available.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getRoutingPredictorsKeyperformanceindicatortypes(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/routing/predictors/keyperformanceindicatortypes';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get details about this queue.
 * @param {GenesysPKCEClient} client
 * @param {*} queueId
 * @param { expand?: *, forceMemberRecount?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingQueue(client, queueId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, forceMemberRecount, signal } = options || {};
  let _path = '/api/v2/routing/queues/{queueId}';
  _path = _path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

  const _query = new URLSearchParams();
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }
  if (forceMemberRecount !== undefined && forceMemberRecount !== null) {
    _query.set('forceMemberRecount', String(forceMemberRecount));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get an assistant associated with a queue.
 * @param {GenesysPKCEClient} client
 * @param {*} queueId
 * @param { expand?: *, languageVariation?: *, fallbackToPrimaryAssistant?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingQueueAssistant(client, queueId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, languageVariation, fallbackToPrimaryAssistant, signal } = options || {};
  let _path = '/api/v2/routing/queues/{queueId}/assistant';
  _path = _path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

  const _query = new URLSearchParams();
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }
  if (languageVariation !== undefined && languageVariation !== null) {
    _query.set('languageVariation', String(languageVariation));
  }
  if (fallbackToPrimaryAssistant !== undefined && fallbackToPrimaryAssistant !== null) {
    _query.set('fallbackToPrimaryAssistant', String(fallbackToPrimaryAssistant));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a Comparison Period.
 * @param {GenesysPKCEClient} client
 * @param {*} queueId
 * @param {*} comparisonPeriodId
 * @param { signal?: AbortSignal } [options]
 */
export async function getRoutingQueueComparisonperiod(client, queueId, comparisonPeriodId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/queues/{queueId}/comparisonperiods/{comparisonPeriodId}';
  _path = _path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));
  _path = _path.replace('{' + 'comparisonPeriodId' + '}', encodeURIComponent(String(comparisonPeriodId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get list of comparison periods
 * @param {GenesysPKCEClient} client
 * @param {*} queueId
 * @param { signal?: AbortSignal } [options]
 */
export async function getRoutingQueueComparisonperiods(client, queueId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/queues/{queueId}/comparisonperiods';
  _path = _path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get Estimated Wait Time
 * @param {GenesysPKCEClient} client
 * @param {*} queueId
 * @param { conversationId?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingQueueEstimatedwaittime(client, queueId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { conversationId, signal } = options || {};
  let _path = '/api/v2/routing/queues/{queueId}/estimatedwaittime';
  _path = _path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

  const _query = new URLSearchParams();
  if (conversationId !== undefined && conversationId !== null) {
    _query.set('conversationId', String(conversationId));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get Queue IdentityResolution Settings.
 * @param {GenesysPKCEClient} client
 * @param {*} queueId
 * @param { signal?: AbortSignal } [options]
 */
export async function getRoutingQueueIdentityresolution(client, queueId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/queues/{queueId}/identityresolution';
  _path = _path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get Estimated Wait Time
 * @param {GenesysPKCEClient} client
 * @param {*} queueId
 * @param {*} mediaType
 * @param { labelId?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingQueueMediatypeEstimatedwaittime(client, queueId, mediaType, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { labelId, signal } = options || {};
  let _path = '/api/v2/routing/queues/{queueId}/mediatypes/{mediaType}/estimatedwaittime';
  _path = _path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));
  _path = _path.replace('{' + 'mediaType' + '}', encodeURIComponent(String(mediaType)));

  const _query = new URLSearchParams();
  if (labelId !== undefined && labelId !== null) {
    _query.set('labelId', String(labelId));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the members of this queue.
 * @param {GenesysPKCEClient} client
 * @param {*} queueId
 * @param { pageNumber?: *, pageSize?: *, sortOrder?: *, expand?: *, name?: *, profileSkills?: *, skills?: *, languages?: *, routingStatus?: *, presence?: *, memberBy?: *, joined?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingQueueMembers(client, queueId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, sortOrder, expand, name, profileSkills, skills, languages, routingStatus, presence, memberBy, joined, signal } = options || {};
  let _path = '/api/v2/routing/queues/{queueId}/members';
  _path = _path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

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
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (Array.isArray(profileSkills)) {
    for (const item of profileSkills) {
      if (item !== undefined && item !== null) _query.append('profileSkills', String(item));
    }
  }
  if (Array.isArray(skills)) {
    for (const item of skills) {
      if (item !== undefined && item !== null) _query.append('skills', String(item));
    }
  }
  if (Array.isArray(languages)) {
    for (const item of languages) {
      if (item !== undefined && item !== null) _query.append('languages', String(item));
    }
  }
  if (Array.isArray(routingStatus)) {
    for (const item of routingStatus) {
      if (item !== undefined && item !== null) _query.append('routingStatus', String(item));
    }
  }
  if (Array.isArray(presence)) {
    for (const item of presence) {
      if (item !== undefined && item !== null) _query.append('presence', String(item));
    }
  }
  if (memberBy !== undefined && memberBy !== null) {
    _query.set('memberBy', String(memberBy));
  }
  if (joined !== undefined && joined !== null) {
    _query.set('joined', String(joined));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * DEPRECATED: use GET /routing/queues/{queueId}/members.  Get the members of this queue.
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} queueId
 * @param { pageNumber?: *, pageSize?: *, sortOrder?: *, expand?: *, joined?: *, name?: *, profileSkills?: *, skills?: *, languages?: *, routingStatus?: *, presence?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingQueueUsers(client, queueId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, sortOrder, expand, joined, name, profileSkills, skills, languages, routingStatus, presence, signal } = options || {};
  let _path = '/api/v2/routing/queues/{queueId}/users';
  _path = _path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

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
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }
  if (joined !== undefined && joined !== null) {
    _query.set('joined', String(joined));
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (Array.isArray(profileSkills)) {
    for (const item of profileSkills) {
      if (item !== undefined && item !== null) _query.append('profileSkills', String(item));
    }
  }
  if (Array.isArray(skills)) {
    for (const item of skills) {
      if (item !== undefined && item !== null) _query.append('skills', String(item));
    }
  }
  if (Array.isArray(languages)) {
    for (const item of languages) {
      if (item !== undefined && item !== null) _query.append('languages', String(item));
    }
  }
  if (Array.isArray(routingStatus)) {
    for (const item of routingStatus) {
      if (item !== undefined && item !== null) _query.append('routingStatus', String(item));
    }
  }
  if (Array.isArray(presence)) {
    for (const item of presence) {
      if (item !== undefined && item !== null) _query.append('presence', String(item));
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
 * Fetches all pages for getRoutingQueueUsers and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} queueId
 * @param { pageNumber?: *, pageSize?: *, sortOrder?: *, expand?: *, joined?: *, name?: *, profileSkills?: *, skills?: *, languages?: *, routingStatus?: *, presence?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingQueueUsersAllPages(client, queueId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getRoutingQueueUsers(client, queueId, nextOpts);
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
 * Get the wrap-up codes for a queue
 * @param {GenesysPKCEClient} client
 * @param {*} queueId
 * @param { pageSize?: *, pageNumber?: *, name?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingQueueWrapupcodes(client, queueId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, name, signal } = options || {};
  let _path = '/api/v2/routing/queues/{queueId}/wrapupcodes';
  _path = _path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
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
 * Fetches all pages for getRoutingQueueWrapupcodes and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} queueId
 * @param { pageSize?: *, pageNumber?: *, name?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingQueueWrapupcodesAllPages(client, queueId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getRoutingQueueWrapupcodes(client, queueId, nextOpts);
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
 * Get list of queues.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, sortOrder?: *, name?: *, id?: *, divisionId?: *, peerId?: *, cannedResponseLibraryId?: *, hasPeer?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingQueues(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, sortOrder, name, id, divisionId, peerId, cannedResponseLibraryId, hasPeer, expand, signal } = options || {};
  const _path = '/api/v2/routing/queues';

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
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) _query.append('id', String(item));
    }
  }
  if (Array.isArray(divisionId)) {
    for (const item of divisionId) {
      if (item !== undefined && item !== null) _query.append('divisionId', String(item));
    }
  }
  if (Array.isArray(peerId)) {
    for (const item of peerId) {
      if (item !== undefined && item !== null) _query.append('peerId', String(item));
    }
  }
  if (cannedResponseLibraryId !== undefined && cannedResponseLibraryId !== null) {
    _query.set('cannedResponseLibraryId', String(cannedResponseLibraryId));
  }
  if (hasPeer !== undefined && hasPeer !== null) {
    _query.set('hasPeer', String(hasPeer));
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
 * Fetches all pages for getRoutingQueues and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, sortOrder?: *, name?: *, id?: *, divisionId?: *, peerId?: *, cannedResponseLibraryId?: *, hasPeer?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingQueuesAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getRoutingQueues(client, nextOpts);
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
 * Get a paged listing of simplified queue objects, filterable by name, queue ID(s), or division ID(s).
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, sortOrder?: *, name?: *, id?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingQueuesDivisionviews(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortBy, sortOrder, name, id, divisionId, signal } = options || {};
  const _path = '/api/v2/routing/queues/divisionviews';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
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
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) _query.append('id', String(item));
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
 * Fetches all pages for getRoutingQueuesDivisionviews and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, sortOrder?: *, name?: *, id?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingQueuesDivisionviewsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getRoutingQueuesDivisionviews(client, nextOpts);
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
 * Get a paged listing of simplified queue objects, sorted by name.  Can be used to get a digest of all queues in an organization.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingQueuesDivisionviewsAll(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortOrder, signal } = options || {};
  const _path = '/api/v2/routing/queues/divisionviews/all';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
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
 * Fetches all pages for getRoutingQueuesDivisionviewsAll and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingQueuesDivisionviewsAllAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getRoutingQueuesDivisionviewsAll(client, nextOpts);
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
 * Get a paged listing of queues the user is a member of.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, joined?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingQueuesMe(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, joined, sortOrder, signal } = options || {};
  const _path = '/api/v2/routing/queues/me';

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (joined !== undefined && joined !== null) {
    _query.set('joined', String(joined));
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
 * Fetches all pages for getRoutingQueuesMe and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, joined?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingQueuesMeAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getRoutingQueuesMe(client, nextOpts);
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
 * Get an organization's routing settings
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getRoutingSettings(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/routing/settings';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get Contact Center Settings
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getRoutingSettingsContactcenter(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/routing/settings/contactcenter';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get Transcription Settings
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getRoutingSettingsTranscription(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/routing/settings/transcription';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get Routing Skill
 * @param {GenesysPKCEClient} client
 * @param {*} skillId
 * @param { signal?: AbortSignal } [options]
 */
export async function getRoutingSkill(client, skillId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/skills/{skillId}';
  _path = _path.replace('{' + 'skillId' + '}', encodeURIComponent(String(skillId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a skill expression by ID
 * @param {GenesysPKCEClient} client
 * @param {*} expressionId
 * @param { includeArchived?: *, format?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingSkillexpression(client, expressionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { includeArchived, format, signal } = options || {};
  let _path = '/api/v2/routing/skillexpressions/{expressionId}';
  _path = _path.replace('{' + 'expressionId' + '}', encodeURIComponent(String(expressionId)));

  const _query = new URLSearchParams();
  if (includeArchived !== undefined && includeArchived !== null) {
    _query.set('includeArchived', String(includeArchived));
  }
  if (format !== undefined && format !== null) {
    _query.set('format', String(format));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get skill expressions
 * @param {GenesysPKCEClient} client
 * @param { format?: *, includeArchived?: *, id?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingSkillexpressions(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { format, includeArchived, id, signal } = options || {};
  const _path = '/api/v2/routing/skillexpressions';

  const _query = new URLSearchParams();
  if (format !== undefined && format !== null) {
    _query.set('format', String(format));
  }
  if (includeArchived !== undefined && includeArchived !== null) {
    _query.set('includeArchived', String(includeArchived));
  }
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) _query.append('id', String(item));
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
 * Get skill expressions associated with a queue
 * @param {GenesysPKCEClient} client
 * @param {*} queueId
 * @param { format?: *, includeArchived?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingSkillexpressionsQueueQueueId(client, queueId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { format, includeArchived, signal } = options || {};
  let _path = '/api/v2/routing/skillexpressions/queue/{queueId}';
  _path = _path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

  const _query = new URLSearchParams();
  if (format !== undefined && format !== null) {
    _query.set('format', String(format));
  }
  if (includeArchived !== undefined && includeArchived !== null) {
    _query.set('includeArchived', String(includeArchived));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get skill group
 * @param {GenesysPKCEClient} client
 * @param {*} skillGroupId
 * @param { signal?: AbortSignal } [options]
 */
export async function getRoutingSkillgroup(client, skillGroupId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/skillgroups/{skillGroupId}';
  _path = _path.replace('{' + 'skillGroupId' + '}', encodeURIComponent(String(skillGroupId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get skill group members
 * @param {GenesysPKCEClient} client
 * @param {*} skillGroupId
 * @param { pageSize?: *, after?: *, before?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingSkillgroupMembers(client, skillGroupId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, after, before, expand, signal } = options || {};
  let _path = '/api/v2/routing/skillgroups/{skillGroupId}/members';
  _path = _path.replace('{' + 'skillGroupId' + '}', encodeURIComponent(String(skillGroupId)));

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }
  if (before !== undefined && before !== null) {
    _query.set('before', String(before));
  }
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
 * Get list of member divisions for this skill group.
 * @param {GenesysPKCEClient} client
 * @param {*} skillGroupId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingSkillgroupMembersDivisions(client, skillGroupId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/routing/skillgroups/{skillGroupId}/members/divisions';
  _path = _path.replace('{' + 'skillGroupId' + '}', encodeURIComponent(String(skillGroupId)));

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
 * Get skill group listing
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, name?: *, after?: *, before?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingSkillgroups(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, name, after, before, signal } = options || {};
  const _path = '/api/v2/routing/skillgroups';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }
  if (before !== undefined && before !== null) {
    _query.set('before', String(before));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the list of routing skills. View permission enforcement only applies to skills assigned to a division.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, name?: *, id?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingSkills(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, name, id, signal } = options || {};
  const _path = '/api/v2/routing/skills';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) _query.append('id', String(item));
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
 * Fetches all pages for getRoutingSkills and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, name?: *, id?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingSkillsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getRoutingSkills(client, nextOpts);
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
 * Get an Address by Id for SMS
 * @param {GenesysPKCEClient} client
 * @param {*} addressId
 * @param { signal?: AbortSignal } [options]
 */
export async function getRoutingSmsAddress(client, addressId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/sms/addresses/{addressId}';
  _path = _path.replace('{' + 'addressId' + '}', encodeURIComponent(String(addressId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of Addresses for SMS
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingSmsAddresses(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, signal } = options || {};
  const _path = '/api/v2/routing/sms/addresses';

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
 * Fetches all pages for getRoutingSmsAddresses and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingSmsAddressesAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getRoutingSmsAddresses(client, nextOpts);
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
 * Get a list of available phone numbers for SMS provisioning.
 * 
 * This request will return up to 30 random phone numbers matching the criteria specified.  To get additional phone numbers repeat the request.
 * @param {GenesysPKCEClient} client
 * @param {*} countryCode
 * @param {*} phoneNumberType
 * @param { region?: *, city?: *, areaCode?: *, pattern?: *, addressRequirement?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingSmsAvailablephonenumbers(client, countryCode, phoneNumberType, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { region, city, areaCode, pattern, addressRequirement, signal } = options || {};
  const _path = '/api/v2/routing/sms/availablephonenumbers';

  const _query = new URLSearchParams();
  if (countryCode !== undefined && countryCode !== null) {
    _query.set('countryCode', String(countryCode));
  }
  if (phoneNumberType !== undefined && phoneNumberType !== null) {
    _query.set('phoneNumberType', String(phoneNumberType));
  }
  if (region !== undefined && region !== null) {
    _query.set('region', String(region));
  }
  if (city !== undefined && city !== null) {
    _query.set('city', String(city));
  }
  if (areaCode !== undefined && areaCode !== null) {
    _query.set('areaCode', String(areaCode));
  }
  if (pattern !== undefined && pattern !== null) {
    _query.set('pattern', String(pattern));
  }
  if (addressRequirement !== undefined && addressRequirement !== null) {
    _query.set('addressRequirement', String(addressRequirement));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a SMS identity resolution settings.
 * @param {GenesysPKCEClient} client
 * @param {*} addressId
 * @param { signal?: AbortSignal } [options]
 */
export async function getRoutingSmsIdentityresolutionPhonenumber(client, addressId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/sms/identityresolution/phonenumbers/{addressId}';
  _path = _path.replace('{' + 'addressId' + '}', encodeURIComponent(String(addressId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a phone number provisioned for SMS.
 * 
 * When no supported content profile is explicitly set on an MMS-capable phone number, the system uses the "SMS Default" profile. This default profile allows all media types (* /*) for inbound messages and specific image types (image/gif, image/jpeg, image/png) for outbound messages. The "SMS Default" profile does not have an ID and cannot be modified. To customize media filtering, create and assign a custom supported content profile using the PATCH endpoint.
 * @param {GenesysPKCEClient} client
 * @param {*} phoneNumberId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingSmsPhonenumber(client, phoneNumberId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/routing/sms/phonenumbers/{phoneNumberId}';
  _path = _path.replace('{' + 'phoneNumberId' + '}', encodeURIComponent(String(phoneNumberId)));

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
 * Get a list of provisioned phone numbers.
 * 
 * When no supported content profile is explicitly set, the system uses the "SMS Default" profile. This default profile allows all media types (* /*) for inbound messages and specific image types (image/gif, image/jpeg, image/png) for outbound messages. The "SMS Default" profile does not have an ID and cannot be modified. To customize media filtering, create and assign a custom supported content profile.
 * @param {GenesysPKCEClient} client
 * @param { phoneNumber?: *, phoneNumberType?: *, phoneNumberStatus?: *, countryCode?: *, pageSize?: *, pageNumber?: *, sortBy?: *, sortOrder?: *, language?: *, integrationId?: *, supportedContentId?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingSmsPhonenumbers(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { phoneNumber, phoneNumberType, phoneNumberStatus, countryCode, pageSize, pageNumber, sortBy, sortOrder, language, integrationId, supportedContentId, expand, signal } = options || {};
  const _path = '/api/v2/routing/sms/phonenumbers';

  const _query = new URLSearchParams();
  if (phoneNumber !== undefined && phoneNumber !== null) {
    _query.set('phoneNumber', String(phoneNumber));
  }
  if (Array.isArray(phoneNumberType)) {
    for (const item of phoneNumberType) {
      if (item !== undefined && item !== null) _query.append('phoneNumberType', String(item));
    }
  }
  if (Array.isArray(phoneNumberStatus)) {
    for (const item of phoneNumberStatus) {
      if (item !== undefined && item !== null) _query.append('phoneNumberStatus', String(item));
    }
  }
  if (Array.isArray(countryCode)) {
    for (const item of countryCode) {
      if (item !== undefined && item !== null) _query.append('countryCode', String(item));
    }
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (language !== undefined && language !== null) {
    _query.set('language', String(language));
  }
  if (integrationId !== undefined && integrationId !== null) {
    _query.set('integration.id', String(integrationId));
  }
  if (supportedContentId !== undefined && supportedContentId !== null) {
    _query.set('supportedContent.id', String(supportedContentId));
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
 * Fetches all pages for getRoutingSmsPhonenumbers and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { phoneNumber?: *, phoneNumberType?: *, phoneNumberStatus?: *, countryCode?: *, pageSize?: *, pageNumber?: *, sortBy?: *, sortOrder?: *, language?: *, integrationId?: *, supportedContentId?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingSmsPhonenumbersAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getRoutingSmsPhonenumbers(client, nextOpts);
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
 * Get the user's Direct Routing Backup settings.
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param { signal?: AbortSignal } [options]
 */
export async function getRoutingUserDirectroutingbackupSettings(client, userId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/users/{userId}/directroutingbackup/settings';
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
 * Get the user's max utilization settings.  If not configured, the organization-wide default is returned.
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param { signal?: AbortSignal } [options]
 */
export async function getRoutingUserUtilization(client, userId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/users/{userId}/utilization';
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
 * Get the organization-wide max utilization settings.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getRoutingUtilization(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/routing/utilization';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get details about this utilization label
 * @param {GenesysPKCEClient} client
 * @param {*} labelId
 * @param { signal?: AbortSignal } [options]
 */
export async function getRoutingUtilizationLabel(client, labelId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/utilization/labels/{labelId}';
  _path = _path.replace('{' + 'labelId' + '}', encodeURIComponent(String(labelId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get list of agent ids associated with a utilization label
 * @param {GenesysPKCEClient} client
 * @param {*} labelId
 * @param { signal?: AbortSignal } [options]
 */
export async function getRoutingUtilizationLabelAgents(client, labelId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/utilization/labels/{labelId}/agents';
  _path = _path.replace('{' + 'labelId' + '}', encodeURIComponent(String(labelId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get list of utilization labels
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortOrder?: *, name?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingUtilizationLabels(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortOrder, name, signal } = options || {};
  const _path = '/api/v2/routing/utilization/labels';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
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
 * Fetches all pages for getRoutingUtilizationLabels and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortOrder?: *, name?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingUtilizationLabelsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getRoutingUtilizationLabels(client, nextOpts);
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
 * Get details about this wrap-up code.
 * @param {GenesysPKCEClient} client
 * @param {*} codeId
 * @param { signal?: AbortSignal } [options]
 */
export async function getRoutingWrapupcode(client, codeId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/wrapupcodes/{codeId}';
  _path = _path.replace('{' + 'codeId' + '}', encodeURIComponent(String(codeId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get list of wrapup codes.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, sortOrder?: *, name?: *, id?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingWrapupcodes(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortBy, sortOrder, name, id, divisionId, signal } = options || {};
  const _path = '/api/v2/routing/wrapupcodes';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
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
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) _query.append('id', String(item));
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
 * Fetches all pages for getRoutingWrapupcodes and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, sortOrder?: *, name?: *, id?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingWrapupcodesAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getRoutingWrapupcodes(client, nextOpts);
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
 * Get a simplified wrap-up code.
 * @param {GenesysPKCEClient} client
 * @param {*} codeId
 * @param { signal?: AbortSignal } [options]
 */
export async function getRoutingWrapupcodesDivisionview(client, codeId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/wrapupcodes/divisionviews/{codeId}';
  _path = _path.replace('{' + 'codeId' + '}', encodeURIComponent(String(codeId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a paged listing of simplified wrapup code objects, filterable by name, wrapup code ID(s), or division ID(s).
 * 
 * Specifying both name and ID parameters is not supported.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, name?: *, id?: *, divisionId?: *, includeState?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingWrapupcodesDivisionviews(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, name, id, divisionId, includeState, signal } = options || {};
  const _path = '/api/v2/routing/wrapupcodes/divisionviews';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) _query.append('id', String(item));
    }
  }
  if (Array.isArray(divisionId)) {
    for (const item of divisionId) {
      if (item !== undefined && item !== null) _query.append('divisionId', String(item));
    }
  }
  if (includeState !== undefined && includeState !== null) {
    _query.set('includeState', String(includeState));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getRoutingWrapupcodesDivisionviews and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, name?: *, id?: *, divisionId?: *, includeState?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingWrapupcodesDivisionviewsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getRoutingWrapupcodesDivisionviews(client, nextOpts);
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
 * Get queues for user
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param { pageSize?: *, pageNumber?: *, joined?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getUserQueues(client, userId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, joined, divisionId, signal } = options || {};
  let _path = '/api/v2/users/{userId}/queues';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (joined !== undefined && joined !== null) {
    _query.set('joined', String(joined));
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
 * Fetches all pages for getUserQueues and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param { pageSize?: *, pageNumber?: *, joined?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getUserQueuesAllPages(client, userId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getUserQueues(client, userId, nextOpts);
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
 * Get skill groups for a user
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param { pageSize?: *, after?: *, before?: *, signal?: AbortSignal } [options]
 */
export async function getUserSkillgroups(client, userId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, after, before, signal } = options || {};
  let _path = '/api/v2/users/{userId}/skillgroups';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }
  if (before !== undefined && before !== null) {
    _query.set('before', String(before));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Update attributes of an in-queue conversation
 * 
 * Returns an object indicating the updated values of all settable attributes. Supported attributes: skillIds, skillExpression, languageId, and priority.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchRoutingConversation(client, conversationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/conversations/{conversationId}';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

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
 * Update domain settings
 * @param {GenesysPKCEClient} client
 * @param {*} domainId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchRoutingEmailDomain(client, domainId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/email/domains/{domainId}';
  _path = _path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));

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
 * Validate domain settings
 * @param {GenesysPKCEClient} client
 * @param {*} domainId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchRoutingEmailDomainValidate(client, domainId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/email/domains/{domainId}/validate';
  _path = _path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));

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
 * Update configurable settings for an email domain, such as changing the sending method (e.g., to or from SMTP).
 * @param {GenesysPKCEClient} client
 * @param {*} domainId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchRoutingEmailOutboundDomain(client, domainId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/email/outbound/domains/{domainId}';
  _path = _path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));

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
 * Update an email setting. Modifies the settings for email setting
 * @param {GenesysPKCEClient} client
 * @param {*} emailSettingId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchRoutingEmailSettingEmailSettingId(client, emailSettingId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/email/setting/{emailSettingId}';
  _path = _path.replace('{' + 'emailSettingId' + '}', encodeURIComponent(String(emailSettingId)));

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
 * Update single predictor.
 * @param {GenesysPKCEClient} client
 * @param {*} predictorId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchRoutingPredictor(client, predictorId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/predictors/{predictorId}';
  _path = _path.replace('{' + 'predictorId' + '}', encodeURIComponent(String(predictorId)));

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
 * Update a custom Key Performance Indicator.
 * @param {GenesysPKCEClient} client
 * @param {*} kpiId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchRoutingPredictorsKeyperformanceindicator(client, kpiId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/predictors/keyperformanceindicators/{kpiId}';
  _path = _path.replace('{' + 'kpiId' + '}', encodeURIComponent(String(kpiId)));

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
 * Update the ring number OR joined status for a queue member.
 * @param {GenesysPKCEClient} client
 * @param {*} queueId
 * @param {*} memberId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchRoutingQueueMember(client, queueId, memberId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/queues/{queueId}/members/{memberId}';
  _path = _path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));
  _path = _path.replace('{' + 'memberId' + '}', encodeURIComponent(String(memberId)));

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
 * Join or unjoin a set of up to 100 users for a queue
 * 
 * Users can only be joined to queues where they have membership. Non-member user-queue pairs in the request will be disregarded. Note: This operation is processed asynchronously and the response data may not reflect the final state. Changes may take time to propagate. Query the GET endpoint after a delay to retrieve the current membership status.
 * @param {GenesysPKCEClient} client
 * @param {*} queueId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchRoutingQueueMembers(client, queueId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/queues/{queueId}/members';
  _path = _path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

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
 * DEPRECATED: use PATCH /routing/queues/{queueId}/members/{memberId}.  Update the ring number OR joined status for a User in a Queue.
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} queueId
 * @param {*} memberId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchRoutingQueueUser(client, queueId, memberId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/queues/{queueId}/users/{memberId}';
  _path = _path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));
  _path = _path.replace('{' + 'memberId' + '}', encodeURIComponent(String(memberId)));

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
 * DEPRECATED: use PATCH /routing/queues/{queueId}/members.  Join or unjoin a set of users for a queue.
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} queueId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchRoutingQueueUsers(client, queueId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/queues/{queueId}/users';
  _path = _path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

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
 * Update Contact Center Settings
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchRoutingSettingsContactcenter(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/routing/settings/contactcenter';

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
 * Patch Transcription Settings
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchRoutingSettingsTranscription(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/routing/settings/transcription';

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
 * Update Routing Skill Division
 * @param {GenesysPKCEClient} client
 * @param {*} skillId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchRoutingSkill(client, skillId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/skills/{skillId}';
  _path = _path.replace('{' + 'skillId' + '}', encodeURIComponent(String(skillId)));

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
 * Update skill group definition
 * @param {GenesysPKCEClient} client
 * @param {*} skillGroupId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchRoutingSkillgroup(client, skillGroupId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/skillgroups/{skillGroupId}';
  _path = _path.replace('{' + 'skillGroupId' + '}', encodeURIComponent(String(skillGroupId)));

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
 * Update a phone number provisioned for SMS.
 * 
 * Use this endpoint to assign a custom supported content profile to an MMS-capable phone number. If no supported content profile is set, the phone number uses the "SMS Default" profile, which allows all media types (* /*) for inbound messages and specific image types (image/gif, image/jpeg, image/png) for outbound messages. To customize media filtering, provide a supported content profile ID in the request body.
 * @param {GenesysPKCEClient} client
 * @param {*} phoneNumberId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchRoutingSmsPhonenumber(client, phoneNumberId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/sms/phonenumbers/{phoneNumberId}';
  _path = _path.replace('{' + 'phoneNumberId' + '}', encodeURIComponent(String(phoneNumberId)));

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
 * Join or unjoin a queue for a user
 * @param {GenesysPKCEClient} client
 * @param {*} queueId
 * @param {*} userId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchUserQueue(client, queueId, userId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/users/{userId}/queues/{queueId}';
  _path = _path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));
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
 * Join or unjoin a set of queues for a user
 * 
 * Users can only be joined to queues where they have membership. Non-member user-queue pairs in the request will be disregarded. Note: This operation is processed asynchronously and the response data may not reflect the final state. Changes may take time to propagate. Query the GET endpoint after a delay to retrieve the current membership status.
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param {*} body
 * @param { divisionId?: *, signal?: AbortSignal } [options]
 */
export async function patchUserQueues(client, userId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { divisionId, signal } = options || {};
  let _path = '/api/v2/users/{userId}/queues';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const _query = new URLSearchParams();
  if (Array.isArray(divisionId)) {
    for (const item of divisionId) {
      if (item !== undefined && item !== null) _query.append('divisionId', String(item));
    }
  }

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Create a benefit assessment.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postRoutingAssessments(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/routing/assessments';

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
 * Create a benefit assessment job.
 * 
 * Queues with Benefit Assessment results less than 7 days old are skipped. If every queue in the requested divisions has recent results, the request is rejected.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postRoutingAssessmentsJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/routing/assessments/jobs';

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
 * Restart domain dkim
 * @param {GenesysPKCEClient} client
 * @param {*} domainId
 * @param { signal?: AbortSignal } [options]
 */
export async function postRoutingEmailDomainDkim(client, domainId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/email/domains/{domainId}/dkim';
  _path = _path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Set domain mail from settings
 * @param {GenesysPKCEClient} client
 * @param {*} domainId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postRoutingEmailDomainMailfrom(client, domainId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/email/domains/{domainId}/mailfrom';
  _path = _path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));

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
 * Create a route
 * @param {GenesysPKCEClient} client
 * @param {*} domainName
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postRoutingEmailDomainRoutes(client, domainName, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/email/domains/{domainName}/routes';
  _path = _path.replace('{' + 'domainName' + '}', encodeURIComponent(String(domainName)));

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
 * Tests the custom SMTP server integration connection set on this ACD domain
 * 
 * The request body is optional. If omitted, this endpoint will just test the connection of the Custom SMTP Server used by the ACD domain. If the body is specified, there will be an attempt to send an email message to the server.
 * @param {GenesysPKCEClient} client
 * @param {*} domainId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postRoutingEmailDomainTestconnection(client, domainId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/email/domains/{domainId}/testconnection';
  _path = _path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));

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
 * Restart domain verification
 * @param {GenesysPKCEClient} client
 * @param {*} domainId
 * @param { signal?: AbortSignal } [options]
 */
export async function postRoutingEmailDomainVerification(client, domainId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/email/domains/{domainId}/verification';
  _path = _path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Create a domain
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postRoutingEmailDomains(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/routing/email/domains';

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
 * Tests the custom SMTP server integration connection set on this outbound domain
 * 
 * The request body is optional. If omitted, this endpoint will just test the connection of the Custom SMTP Server for the outbound domain. If the body is specified, there will be an attempt to send an email message to the server.
 * @param {GenesysPKCEClient} client
 * @param {*} domainId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postRoutingEmailOutboundDomainTestconnection(client, domainId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/email/outbound/domains/{domainId}/testconnection';
  _path = _path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));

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
 * Create a domain
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postRoutingEmailOutboundDomains(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/routing/email/outbound/domains';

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
 * Create a simulated domain
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postRoutingEmailOutboundDomainsSimulated(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/routing/email/outbound/domains/simulated';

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
 * Create a new email setting. Used to define various settings, that can then be associated with email domains
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postRoutingEmailSetting(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/routing/email/setting';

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
 * Create Language
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postRoutingLanguages(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/routing/languages';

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
 * Create a predictor.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postRoutingPredictors(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/routing/predictors';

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
 * Create a custom Key Performance Indicator.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postRoutingPredictorsKeyperformanceindicators(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/routing/predictors/keyperformanceindicators';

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
 * Bulk add or delete up to 100 queue members
 * @param {GenesysPKCEClient} client
 * @param {*} queueId
 * @param {*} body
 * @param { deleteParam?: *, signal?: AbortSignal } [options]
 */
export async function postRoutingQueueMembers(client, queueId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { deleteParam, signal } = options || {};
  let _path = '/api/v2/routing/queues/{queueId}/members';
  _path = _path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

  const _query = new URLSearchParams();
  if (deleteParam !== undefined && deleteParam !== null) {
    _query.set('delete', String(deleteParam));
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
 * DEPRECATED: use POST /routing/queues/{queueId}/members.  Bulk add or delete up to 100 queue members.
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} queueId
 * @param {*} body
 * @param { deleteParam?: *, signal?: AbortSignal } [options]
 */
export async function postRoutingQueueUsers(client, queueId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { deleteParam, signal } = options || {};
  let _path = '/api/v2/routing/queues/{queueId}/users';
  _path = _path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

  const _query = new URLSearchParams();
  if (deleteParam !== undefined && deleteParam !== null) {
    _query.set('delete', String(deleteParam));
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
 * Add up to 100 wrap-up codes to a queue
 * @param {GenesysPKCEClient} client
 * @param {*} queueId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postRoutingQueueWrapupcodes(client, queueId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/queues/{queueId}/wrapupcodes';
  _path = _path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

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
 * Create a queue
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postRoutingQueues(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/routing/queues';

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
 * Validate and normalize a skill expression
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postRoutingSkillexpressionsValidate(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/routing/skillexpressions/validate';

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
 * Add or remove member divisions for this skill group.
 * @param {GenesysPKCEClient} client
 * @param {*} skillGroupId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postRoutingSkillgroupMembersDivisions(client, skillGroupId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/skillgroups/{skillGroupId}/members/divisions';
  _path = _path.replace('{' + 'skillGroupId' + '}', encodeURIComponent(String(skillGroupId)));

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
 * Create a skill group
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postRoutingSkillgroups(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/routing/skillgroups';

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
 * Create Skill
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postRoutingSkills(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/routing/skills';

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
 * Provision an Address for SMS
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postRoutingSmsAddresses(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/routing/sms/addresses';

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
 * Provision a phone number for SMS
 * 
 * When provisioning an MMS-capable phone number, if no supported content profile is specified in the request, the system automatically assigns the "SMS Default" profile. This default profile allows all media types (* /*) for inbound messages and specific image types (image/gif, image/jpeg, image/png) for outbound messages. To use custom media filtering, specify a supported content profile ID in the request body.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postRoutingSmsPhonenumbers(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/routing/sms/phonenumbers';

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
 * Imports a phone number for SMS
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postRoutingSmsPhonenumbersImport(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/routing/sms/phonenumbers/import';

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
 * Create a utilization label
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postRoutingUtilizationLabels(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/routing/utilization/labels';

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
 * Create a wrap-up code
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postRoutingWrapupcodes(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/routing/wrapupcodes';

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
 * Update the user's Direct Routing Backup settings.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putRoutingDirectroutingbackupSettingsMe(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/routing/directroutingbackup/settings/me';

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
 * Update a route
 * @param {GenesysPKCEClient} client
 * @param {*} domainName
 * @param {*} routeId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putRoutingEmailDomainRoute(client, domainName, routeId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/email/domains/{domainName}/routes/{routeId}';
  _path = _path.replace('{' + 'domainName' + '}', encodeURIComponent(String(domainName)));
  _path = _path.replace('{' + 'routeId' + '}', encodeURIComponent(String(routeId)));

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
 * Update identity resolution settings for a route.
 * @param {GenesysPKCEClient} client
 * @param {*} domainName
 * @param {*} routeId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putRoutingEmailDomainRouteIdentityresolution(client, domainName, routeId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/email/domains/{domainName}/routes/{routeId}/identityresolution';
  _path = _path.replace('{' + 'domainName' + '}', encodeURIComponent(String(domainName)));
  _path = _path.replace('{' + 'routeId' + '}', encodeURIComponent(String(routeId)));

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
 * Request an activation status (cname + dkim) update of an outbound domain
 * @param {GenesysPKCEClient} client
 * @param {*} domainId
 * @param { signal?: AbortSignal } [options]
 */
export async function putRoutingEmailOutboundDomainActivation(client, domainId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/email/outbound/domains/{domainId}/activation';
  _path = _path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Update a recipient
 * @param {GenesysPKCEClient} client
 * @param {*} recipientId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putRoutingMessageRecipient(client, recipientId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/message/recipients/{recipientId}';
  _path = _path.replace('{' + 'recipientId' + '}', encodeURIComponent(String(recipientId)));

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
 * Update a queue
 * @param {GenesysPKCEClient} client
 * @param {*} queueId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putRoutingQueue(client, queueId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/queues/{queueId}';
  _path = _path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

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
 * Update Queue IdentityResolution Settings.
 * @param {GenesysPKCEClient} client
 * @param {*} queueId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putRoutingQueueIdentityresolution(client, queueId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/queues/{queueId}/identityresolution';
  _path = _path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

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
 * Update an organization's routing settings
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putRoutingSettings(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/routing/settings';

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
 * Update Transcription Settings
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putRoutingSettingsTranscription(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/routing/settings/transcription';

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
 * Update an SMS identity resolution settings.
 * @param {GenesysPKCEClient} client
 * @param {*} addressId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putRoutingSmsIdentityresolutionPhonenumber(client, addressId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/sms/identityresolution/phonenumbers/{addressId}';
  _path = _path.replace('{' + 'addressId' + '}', encodeURIComponent(String(addressId)));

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
 * Update the user's Direct Routing Backup settings.
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putRoutingUserDirectroutingbackupSettings(client, userId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/users/{userId}/directroutingbackup/settings';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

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
 * Update the user's max utilization settings.  Include only those media types requiring custom configuration. Any omitted media types will be set to the organization's default values.
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putRoutingUserUtilization(client, userId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/users/{userId}/utilization';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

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
 * Update the organization-wide max utilization settings.  Include only those media types requiring custom configuration. Any omitted media types will be set to the system default values.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putRoutingUtilization(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/routing/utilization';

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
 * Update a utilization label
 * @param {GenesysPKCEClient} client
 * @param {*} labelId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putRoutingUtilizationLabel(client, labelId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/utilization/labels/{labelId}';
  _path = _path.replace('{' + 'labelId' + '}', encodeURIComponent(String(labelId)));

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
 * Update wrap-up code
 * @param {GenesysPKCEClient} client
 * @param {*} codeId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putRoutingWrapupcode(client, codeId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/routing/wrapupcodes/{codeId}';
  _path = _path.replace('{' + 'codeId' + '}', encodeURIComponent(String(codeId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

