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
  let path = '/api/v2/routing/assessments/{assessmentId}';
  path = path.replace('{' + 'assessmentId' + '}', encodeURIComponent(String(assessmentId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  const path = '/api/v2/routing/directroutingbackup/settings/me';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/email/domains/{domainId}';
  path = path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/email/domains/{domainName}/routes/{routeId}';
  path = path.replace('{' + 'domainName' + '}', encodeURIComponent(String(domainName)));
  path = path.replace('{' + 'routeId' + '}', encodeURIComponent(String(routeId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/email/outbound/domains/{domainId}';
  path = path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/email/setting/{emailSettingId}';
  path = path.replace('{' + 'emailSettingId' + '}', encodeURIComponent(String(emailSettingId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/languages/{languageId}';
  path = path.replace('{' + 'languageId' + '}', encodeURIComponent(String(languageId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/predictors/{predictorId}';
  path = path.replace('{' + 'predictorId' + '}', encodeURIComponent(String(predictorId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/predictors/keyperformanceindicators/{kpiId}';
  path = path.replace('{' + 'kpiId' + '}', encodeURIComponent(String(kpiId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/queues/{queueId}';
  path = path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

  const query = new URLSearchParams();
  if (forceDelete !== undefined && forceDelete !== null) {
    query.set('forceDelete', String(forceDelete));
  }

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/queues/{queueId}/members/{memberId}';
  path = path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));
  path = path.replace('{' + 'memberId' + '}', encodeURIComponent(String(memberId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/queues/{queueId}/users/{memberId}';
  path = path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));
  path = path.replace('{' + 'memberId' + '}', encodeURIComponent(String(memberId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/queues/{queueId}/wrapupcodes/{codeId}';
  path = path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));
  path = path.replace('{' + 'codeId' + '}', encodeURIComponent(String(codeId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  const path = '/api/v2/routing/settings';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/skills/{skillId}';
  path = path.replace('{' + 'skillId' + '}', encodeURIComponent(String(skillId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/skillexpressions/{expressionId}';
  path = path.replace('{' + 'expressionId' + '}', encodeURIComponent(String(expressionId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  const path = '/api/v2/routing/skillexpressions';

  const query = new URLSearchParams();
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) query.append('id', String(item));
    }
  }

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/skillgroups/{skillGroupId}';
  path = path.replace('{' + 'skillGroupId' + '}', encodeURIComponent(String(skillGroupId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/sms/addresses/{addressId}';
  path = path.replace('{' + 'addressId' + '}', encodeURIComponent(String(addressId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/sms/phonenumbers/{phoneNumberId}';
  path = path.replace('{' + 'phoneNumberId' + '}', encodeURIComponent(String(phoneNumberId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/users/{userId}/directroutingbackup/settings';
  path = path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/users/{userId}/utilization';
  path = path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  const path = '/api/v2/routing/utilization';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/utilization/labels/{labelId}';
  path = path.replace('{' + 'labelId' + '}', encodeURIComponent(String(labelId)));

  const query = new URLSearchParams();
  if (forceDelete !== undefined && forceDelete !== null) {
    query.set('forceDelete', String(forceDelete));
  }

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/wrapupcodes/{codeId}';
  path = path.replace('{' + 'codeId' + '}', encodeURIComponent(String(codeId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/assessments/{assessmentId}';
  path = path.replace('{' + 'assessmentId' + '}', encodeURIComponent(String(assessmentId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/routing/assessments';

  const query = new URLSearchParams();
  if (before !== undefined && before !== null) {
    query.set('before', String(before));
  }
  if (after !== undefined && after !== null) {
    query.set('after', String(after));
  }
  if (limit !== undefined && limit !== null) {
    query.set('limit', String(limit));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (Array.isArray(queueId)) {
    for (const item of queueId) {
      if (item !== undefined && item !== null) query.append('queueId', String(item));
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
  let path = '/api/v2/routing/assessments/jobs/{jobId}';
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
 * Retrieve all benefit assessment jobs.
 * @param {GenesysPKCEClient} client
 * @param { divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingAssessmentsJobs(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { divisionId, signal } = options || {};
  const path = '/api/v2/routing/assessments/jobs';

  const query = new URLSearchParams();
  if (Array.isArray(divisionId)) {
    for (const item of divisionId) {
      if (item !== undefined && item !== null) query.append('divisionId', String(item));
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
 * Get available media types
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getRoutingAvailablemediatypes(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/routing/availablemediatypes';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/routing/directroutingbackup/settings/me';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/email/domains/{domainId}';
  path = path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));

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
  let path = '/api/v2/routing/email/domains/{domainId}/dkim';
  path = path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/email/domains/{domainId}/mailfrom';
  path = path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/email/domains/{domainName}/routes/{routeId}';
  path = path.replace('{' + 'domainName' + '}', encodeURIComponent(String(domainName)));
  path = path.replace('{' + 'routeId' + '}', encodeURIComponent(String(routeId)));

  const query = new URLSearchParams();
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
  let path = '/api/v2/routing/email/domains/{domainName}/routes/{routeId}/identityresolution';
  path = path.replace('{' + 'domainName' + '}', encodeURIComponent(String(domainName)));
  path = path.replace('{' + 'routeId' + '}', encodeURIComponent(String(routeId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/email/domains/{domainName}/routes';
  path = path.replace('{' + 'domainName' + '}', encodeURIComponent(String(domainName)));

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (pattern !== undefined && pattern !== null) {
    query.set('pattern', String(pattern));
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
  let path = '/api/v2/routing/email/domains/{domainId}/verification';
  path = path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/routing/email/domains';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (excludeStatus !== undefined && excludeStatus !== null) {
    query.set('excludeStatus', String(excludeStatus));
  }
  if (filter !== undefined && filter !== null) {
    query.set('filter', String(filter));
  }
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
  let path = '/api/v2/routing/email/outbound/domains/{domainId}';
  path = path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));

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
  let path = '/api/v2/routing/email/outbound/domains/{domainId}/activation';
  path = path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/routing/email/outbound/domains';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (filter !== undefined && filter !== null) {
    query.set('filter', String(filter));
  }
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
  const path = '/api/v2/routing/email/setting';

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
  let path = '/api/v2/routing/email/setting/{emailSettingId}';
  path = path.replace('{' + 'emailSettingId' + '}', encodeURIComponent(String(emailSettingId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/routing/email/setup';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/languages/{languageId}';
  path = path.replace('{' + 'languageId' + '}', encodeURIComponent(String(languageId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/routing/languages';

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
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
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
  let path = '/api/v2/routing/message/recipients/{recipientId}';
  path = path.replace('{' + 'recipientId' + '}', encodeURIComponent(String(recipientId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/routing/message/recipients';

  const query = new URLSearchParams();
  if (messengerType !== undefined && messengerType !== null) {
    query.set('messengerType', String(messengerType));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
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
  let path = '/api/v2/routing/predictors/{predictorId}';
  path = path.replace('{' + 'predictorId' + '}', encodeURIComponent(String(predictorId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/predictors/{predictorId}/models/{modelId}/features';
  path = path.replace('{' + 'predictorId' + '}', encodeURIComponent(String(predictorId)));
  path = path.replace('{' + 'modelId' + '}', encodeURIComponent(String(modelId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/predictors/{predictorId}/models';
  path = path.replace('{' + 'predictorId' + '}', encodeURIComponent(String(predictorId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/routing/predictors';

  const query = new URLSearchParams();
  if (before !== undefined && before !== null) {
    query.set('before', String(before));
  }
  if (after !== undefined && after !== null) {
    query.set('after', String(after));
  }
  if (limit !== undefined && limit !== null) {
    query.set('limit', String(limit));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (Array.isArray(queueId)) {
    for (const item of queueId) {
      if (item !== undefined && item !== null) query.append('queueId', String(item));
    }
  }
  if (kpiId !== undefined && kpiId !== null) {
    query.set('kpiId', String(kpiId));
  }
  if (state !== undefined && state !== null) {
    query.set('state', String(state));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/predictors/keyperformanceindicators/{kpiId}';
  path = path.replace('{' + 'kpiId' + '}', encodeURIComponent(String(kpiId)));

  const query = new URLSearchParams();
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
 * Get a list of Key Performance Indicators
 * @param {GenesysPKCEClient} client
 * @param { kpiGroup?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingPredictorsKeyperformanceindicators(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { kpiGroup, expand, signal } = options || {};
  const path = '/api/v2/routing/predictors/keyperformanceindicators';

  const query = new URLSearchParams();
  if (kpiGroup !== undefined && kpiGroup !== null) {
    query.set('kpiGroup', String(kpiGroup));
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
 * Get a list of Key Performance Indicators Types available.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getRoutingPredictorsKeyperformanceindicatortypes(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/routing/predictors/keyperformanceindicatortypes';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/queues/{queueId}';
  path = path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

  const query = new URLSearchParams();
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) query.append('expand', String(item));
    }
  }
  if (forceMemberRecount !== undefined && forceMemberRecount !== null) {
    query.set('forceMemberRecount', String(forceMemberRecount));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/queues/{queueId}/assistant';
  path = path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

  const query = new URLSearchParams();
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) query.append('expand', String(item));
    }
  }
  if (languageVariation !== undefined && languageVariation !== null) {
    query.set('languageVariation', String(languageVariation));
  }
  if (fallbackToPrimaryAssistant !== undefined && fallbackToPrimaryAssistant !== null) {
    query.set('fallbackToPrimaryAssistant', String(fallbackToPrimaryAssistant));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/queues/{queueId}/comparisonperiods/{comparisonPeriodId}';
  path = path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));
  path = path.replace('{' + 'comparisonPeriodId' + '}', encodeURIComponent(String(comparisonPeriodId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/queues/{queueId}/comparisonperiods';
  path = path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/queues/{queueId}/estimatedwaittime';
  path = path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

  const query = new URLSearchParams();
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
  let path = '/api/v2/routing/queues/{queueId}/identityresolution';
  path = path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/queues/{queueId}/mediatypes/{mediaType}/estimatedwaittime';
  path = path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));
  path = path.replace('{' + 'mediaType' + '}', encodeURIComponent(String(mediaType)));

  const query = new URLSearchParams();
  if (labelId !== undefined && labelId !== null) {
    query.set('labelId', String(labelId));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/queues/{queueId}/members';
  path = path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

  const query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    query.set('sortOrder', String(sortOrder));
  }
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) query.append('expand', String(item));
    }
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (Array.isArray(profileSkills)) {
    for (const item of profileSkills) {
      if (item !== undefined && item !== null) query.append('profileSkills', String(item));
    }
  }
  if (Array.isArray(skills)) {
    for (const item of skills) {
      if (item !== undefined && item !== null) query.append('skills', String(item));
    }
  }
  if (Array.isArray(languages)) {
    for (const item of languages) {
      if (item !== undefined && item !== null) query.append('languages', String(item));
    }
  }
  if (Array.isArray(routingStatus)) {
    for (const item of routingStatus) {
      if (item !== undefined && item !== null) query.append('routingStatus', String(item));
    }
  }
  if (Array.isArray(presence)) {
    for (const item of presence) {
      if (item !== undefined && item !== null) query.append('presence', String(item));
    }
  }
  if (memberBy !== undefined && memberBy !== null) {
    query.set('memberBy', String(memberBy));
  }
  if (joined !== undefined && joined !== null) {
    query.set('joined', String(joined));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/queues/{queueId}/users';
  path = path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

  const query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    query.set('sortOrder', String(sortOrder));
  }
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) query.append('expand', String(item));
    }
  }
  if (joined !== undefined && joined !== null) {
    query.set('joined', String(joined));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (Array.isArray(profileSkills)) {
    for (const item of profileSkills) {
      if (item !== undefined && item !== null) query.append('profileSkills', String(item));
    }
  }
  if (Array.isArray(skills)) {
    for (const item of skills) {
      if (item !== undefined && item !== null) query.append('skills', String(item));
    }
  }
  if (Array.isArray(languages)) {
    for (const item of languages) {
      if (item !== undefined && item !== null) query.append('languages', String(item));
    }
  }
  if (Array.isArray(routingStatus)) {
    for (const item of routingStatus) {
      if (item !== undefined && item !== null) query.append('routingStatus', String(item));
    }
  }
  if (Array.isArray(presence)) {
    for (const item of presence) {
      if (item !== undefined && item !== null) query.append('presence', String(item));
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
  let path = '/api/v2/routing/queues/{queueId}/wrapupcodes';
  path = path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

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

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/routing/queues';

  const query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    query.set('sortOrder', String(sortOrder));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) query.append('id', String(item));
    }
  }
  if (Array.isArray(divisionId)) {
    for (const item of divisionId) {
      if (item !== undefined && item !== null) query.append('divisionId', String(item));
    }
  }
  if (Array.isArray(peerId)) {
    for (const item of peerId) {
      if (item !== undefined && item !== null) query.append('peerId', String(item));
    }
  }
  if (cannedResponseLibraryId !== undefined && cannedResponseLibraryId !== null) {
    query.set('cannedResponseLibraryId', String(cannedResponseLibraryId));
  }
  if (hasPeer !== undefined && hasPeer !== null) {
    query.set('hasPeer', String(hasPeer));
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
  const path = '/api/v2/routing/queues/divisionviews';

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
  if (sortOrder !== undefined && sortOrder !== null) {
    query.set('sortOrder', String(sortOrder));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) query.append('id', String(item));
    }
  }
  if (Array.isArray(divisionId)) {
    for (const item of divisionId) {
      if (item !== undefined && item !== null) query.append('divisionId', String(item));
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
  const path = '/api/v2/routing/queues/divisionviews/all';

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
  const path = '/api/v2/routing/queues/me';

  const query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (joined !== undefined && joined !== null) {
    query.set('joined', String(joined));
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
  const path = '/api/v2/routing/settings';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/routing/settings/contactcenter';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/routing/settings/transcription';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/skills/{skillId}';
  path = path.replace('{' + 'skillId' + '}', encodeURIComponent(String(skillId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/skillexpressions/{expressionId}';
  path = path.replace('{' + 'expressionId' + '}', encodeURIComponent(String(expressionId)));

  const query = new URLSearchParams();
  if (includeArchived !== undefined && includeArchived !== null) {
    query.set('includeArchived', String(includeArchived));
  }
  if (format !== undefined && format !== null) {
    query.set('format', String(format));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/routing/skillexpressions';

  const query = new URLSearchParams();
  if (format !== undefined && format !== null) {
    query.set('format', String(format));
  }
  if (includeArchived !== undefined && includeArchived !== null) {
    query.set('includeArchived', String(includeArchived));
  }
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
  let path = '/api/v2/routing/skillexpressions/queue/{queueId}';
  path = path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

  const query = new URLSearchParams();
  if (format !== undefined && format !== null) {
    query.set('format', String(format));
  }
  if (includeArchived !== undefined && includeArchived !== null) {
    query.set('includeArchived', String(includeArchived));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/skillgroups/{skillGroupId}';
  path = path.replace('{' + 'skillGroupId' + '}', encodeURIComponent(String(skillGroupId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/skillgroups/{skillGroupId}/members';
  path = path.replace('{' + 'skillGroupId' + '}', encodeURIComponent(String(skillGroupId)));

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (after !== undefined && after !== null) {
    query.set('after', String(after));
  }
  if (before !== undefined && before !== null) {
    query.set('before', String(before));
  }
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
  let path = '/api/v2/routing/skillgroups/{skillGroupId}/members/divisions';
  path = path.replace('{' + 'skillGroupId' + '}', encodeURIComponent(String(skillGroupId)));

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
 * Get skill group listing
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, name?: *, after?: *, before?: *, signal?: AbortSignal } [options]
 */
export async function getRoutingSkillgroups(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, name, after, before, signal } = options || {};
  const path = '/api/v2/routing/skillgroups';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (after !== undefined && after !== null) {
    query.set('after', String(after));
  }
  if (before !== undefined && before !== null) {
    query.set('before', String(before));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/routing/skills';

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
  let path = '/api/v2/routing/sms/addresses/{addressId}';
  path = path.replace('{' + 'addressId' + '}', encodeURIComponent(String(addressId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/routing/sms/addresses';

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
  const path = '/api/v2/routing/sms/availablephonenumbers';

  const query = new URLSearchParams();
  if (countryCode !== undefined && countryCode !== null) {
    query.set('countryCode', String(countryCode));
  }
  if (phoneNumberType !== undefined && phoneNumberType !== null) {
    query.set('phoneNumberType', String(phoneNumberType));
  }
  if (region !== undefined && region !== null) {
    query.set('region', String(region));
  }
  if (city !== undefined && city !== null) {
    query.set('city', String(city));
  }
  if (areaCode !== undefined && areaCode !== null) {
    query.set('areaCode', String(areaCode));
  }
  if (pattern !== undefined && pattern !== null) {
    query.set('pattern', String(pattern));
  }
  if (addressRequirement !== undefined && addressRequirement !== null) {
    query.set('addressRequirement', String(addressRequirement));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/sms/identityresolution/phonenumbers/{addressId}';
  path = path.replace('{' + 'addressId' + '}', encodeURIComponent(String(addressId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/sms/phonenumbers/{phoneNumberId}';
  path = path.replace('{' + 'phoneNumberId' + '}', encodeURIComponent(String(phoneNumberId)));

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
  const path = '/api/v2/routing/sms/phonenumbers';

  const query = new URLSearchParams();
  if (phoneNumber !== undefined && phoneNumber !== null) {
    query.set('phoneNumber', String(phoneNumber));
  }
  if (Array.isArray(phoneNumberType)) {
    for (const item of phoneNumberType) {
      if (item !== undefined && item !== null) query.append('phoneNumberType', String(item));
    }
  }
  if (Array.isArray(phoneNumberStatus)) {
    for (const item of phoneNumberStatus) {
      if (item !== undefined && item !== null) query.append('phoneNumberStatus', String(item));
    }
  }
  if (Array.isArray(countryCode)) {
    for (const item of countryCode) {
      if (item !== undefined && item !== null) query.append('countryCode', String(item));
    }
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
  if (sortOrder !== undefined && sortOrder !== null) {
    query.set('sortOrder', String(sortOrder));
  }
  if (language !== undefined && language !== null) {
    query.set('language', String(language));
  }
  if (integrationId !== undefined && integrationId !== null) {
    query.set('integration.id', String(integrationId));
  }
  if (supportedContentId !== undefined && supportedContentId !== null) {
    query.set('supportedContent.id', String(supportedContentId));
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
  let path = '/api/v2/routing/users/{userId}/directroutingbackup/settings';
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
  let path = '/api/v2/routing/users/{userId}/utilization';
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
 * Get the organization-wide max utilization settings.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getRoutingUtilization(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/routing/utilization';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/utilization/labels/{labelId}';
  path = path.replace('{' + 'labelId' + '}', encodeURIComponent(String(labelId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/utilization/labels/{labelId}/agents';
  path = path.replace('{' + 'labelId' + '}', encodeURIComponent(String(labelId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/routing/utilization/labels';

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
  let path = '/api/v2/routing/wrapupcodes/{codeId}';
  path = path.replace('{' + 'codeId' + '}', encodeURIComponent(String(codeId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/routing/wrapupcodes';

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
  if (sortOrder !== undefined && sortOrder !== null) {
    query.set('sortOrder', String(sortOrder));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) query.append('id', String(item));
    }
  }
  if (Array.isArray(divisionId)) {
    for (const item of divisionId) {
      if (item !== undefined && item !== null) query.append('divisionId', String(item));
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
  let path = '/api/v2/routing/wrapupcodes/divisionviews/{codeId}';
  path = path.replace('{' + 'codeId' + '}', encodeURIComponent(String(codeId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/routing/wrapupcodes/divisionviews';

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
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) query.append('id', String(item));
    }
  }
  if (Array.isArray(divisionId)) {
    for (const item of divisionId) {
      if (item !== undefined && item !== null) query.append('divisionId', String(item));
    }
  }
  if (includeState !== undefined && includeState !== null) {
    query.set('includeState', String(includeState));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/users/{userId}/queues';
  path = path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (joined !== undefined && joined !== null) {
    query.set('joined', String(joined));
  }
  if (Array.isArray(divisionId)) {
    for (const item of divisionId) {
      if (item !== undefined && item !== null) query.append('divisionId', String(item));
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
  let path = '/api/v2/users/{userId}/skillgroups';
  path = path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (after !== undefined && after !== null) {
    query.set('after', String(after));
  }
  if (before !== undefined && before !== null) {
    query.set('before', String(before));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/conversations/{conversationId}';
  path = path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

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
  let path = '/api/v2/routing/email/domains/{domainId}';
  path = path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));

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
  let path = '/api/v2/routing/email/domains/{domainId}/validate';
  path = path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));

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
  let path = '/api/v2/routing/email/outbound/domains/{domainId}';
  path = path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));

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
  let path = '/api/v2/routing/email/setting/{emailSettingId}';
  path = path.replace('{' + 'emailSettingId' + '}', encodeURIComponent(String(emailSettingId)));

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
  let path = '/api/v2/routing/predictors/{predictorId}';
  path = path.replace('{' + 'predictorId' + '}', encodeURIComponent(String(predictorId)));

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
  let path = '/api/v2/routing/predictors/keyperformanceindicators/{kpiId}';
  path = path.replace('{' + 'kpiId' + '}', encodeURIComponent(String(kpiId)));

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
  let path = '/api/v2/routing/queues/{queueId}/members/{memberId}';
  path = path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));
  path = path.replace('{' + 'memberId' + '}', encodeURIComponent(String(memberId)));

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
  let path = '/api/v2/routing/queues/{queueId}/members';
  path = path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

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
  let path = '/api/v2/routing/queues/{queueId}/users/{memberId}';
  path = path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));
  path = path.replace('{' + 'memberId' + '}', encodeURIComponent(String(memberId)));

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
  let path = '/api/v2/routing/queues/{queueId}/users';
  path = path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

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
  const path = '/api/v2/routing/settings/contactcenter';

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
  const path = '/api/v2/routing/settings/transcription';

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
  let path = '/api/v2/routing/skills/{skillId}';
  path = path.replace('{' + 'skillId' + '}', encodeURIComponent(String(skillId)));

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
  let path = '/api/v2/routing/skillgroups/{skillGroupId}';
  path = path.replace('{' + 'skillGroupId' + '}', encodeURIComponent(String(skillGroupId)));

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
  let path = '/api/v2/routing/sms/phonenumbers/{phoneNumberId}';
  path = path.replace('{' + 'phoneNumberId' + '}', encodeURIComponent(String(phoneNumberId)));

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
  let path = '/api/v2/users/{userId}/queues/{queueId}';
  path = path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));
  path = path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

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
  let path = '/api/v2/users/{userId}/queues';
  path = path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const query = new URLSearchParams();
  if (Array.isArray(divisionId)) {
    for (const item of divisionId) {
      if (item !== undefined && item !== null) query.append('divisionId', String(item));
    }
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
  const path = '/api/v2/routing/assessments';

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
  const path = '/api/v2/routing/assessments/jobs';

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
  let path = '/api/v2/routing/email/domains/{domainId}/dkim';
  path = path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('POST', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/email/domains/{domainId}/mailfrom';
  path = path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));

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
  let path = '/api/v2/routing/email/domains/{domainName}/routes';
  path = path.replace('{' + 'domainName' + '}', encodeURIComponent(String(domainName)));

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
  let path = '/api/v2/routing/email/domains/{domainId}/testconnection';
  path = path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));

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
  let path = '/api/v2/routing/email/domains/{domainId}/verification';
  path = path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('POST', path, {
    query,
    headers,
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
  const path = '/api/v2/routing/email/domains';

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
  let path = '/api/v2/routing/email/outbound/domains/{domainId}/testconnection';
  path = path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));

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
  const path = '/api/v2/routing/email/outbound/domains';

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
  const path = '/api/v2/routing/email/outbound/domains/simulated';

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
  const path = '/api/v2/routing/email/setting';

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
  const path = '/api/v2/routing/languages';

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
  const path = '/api/v2/routing/predictors';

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
  const path = '/api/v2/routing/predictors/keyperformanceindicators';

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
  let path = '/api/v2/routing/queues/{queueId}/members';
  path = path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

  const query = new URLSearchParams();
  if (deleteParam !== undefined && deleteParam !== null) {
    query.set('delete', String(deleteParam));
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
  let path = '/api/v2/routing/queues/{queueId}/users';
  path = path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

  const query = new URLSearchParams();
  if (deleteParam !== undefined && deleteParam !== null) {
    query.set('delete', String(deleteParam));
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
  let path = '/api/v2/routing/queues/{queueId}/wrapupcodes';
  path = path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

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
  const path = '/api/v2/routing/queues';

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
  const path = '/api/v2/routing/skillexpressions/validate';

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
  let path = '/api/v2/routing/skillgroups/{skillGroupId}/members/divisions';
  path = path.replace('{' + 'skillGroupId' + '}', encodeURIComponent(String(skillGroupId)));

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
  const path = '/api/v2/routing/skillgroups';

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
  const path = '/api/v2/routing/skills';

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
  const path = '/api/v2/routing/sms/addresses';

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
  const path = '/api/v2/routing/sms/phonenumbers';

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
  const path = '/api/v2/routing/sms/phonenumbers/import';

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
  const path = '/api/v2/routing/utilization/labels';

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
  const path = '/api/v2/routing/wrapupcodes';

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
  const path = '/api/v2/routing/directroutingbackup/settings/me';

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
  let path = '/api/v2/routing/email/domains/{domainName}/routes/{routeId}';
  path = path.replace('{' + 'domainName' + '}', encodeURIComponent(String(domainName)));
  path = path.replace('{' + 'routeId' + '}', encodeURIComponent(String(routeId)));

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
  let path = '/api/v2/routing/email/domains/{domainName}/routes/{routeId}/identityresolution';
  path = path.replace('{' + 'domainName' + '}', encodeURIComponent(String(domainName)));
  path = path.replace('{' + 'routeId' + '}', encodeURIComponent(String(routeId)));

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
  let path = '/api/v2/routing/email/outbound/domains/{domainId}/activation';
  path = path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('PUT', path, {
    query,
    headers,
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
  let path = '/api/v2/routing/message/recipients/{recipientId}';
  path = path.replace('{' + 'recipientId' + '}', encodeURIComponent(String(recipientId)));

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
  let path = '/api/v2/routing/queues/{queueId}';
  path = path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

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
  let path = '/api/v2/routing/queues/{queueId}/identityresolution';
  path = path.replace('{' + 'queueId' + '}', encodeURIComponent(String(queueId)));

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
  const path = '/api/v2/routing/settings';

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
  const path = '/api/v2/routing/settings/transcription';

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
  let path = '/api/v2/routing/sms/identityresolution/phonenumbers/{addressId}';
  path = path.replace('{' + 'addressId' + '}', encodeURIComponent(String(addressId)));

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
  let path = '/api/v2/routing/users/{userId}/directroutingbackup/settings';
  path = path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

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
  let path = '/api/v2/routing/users/{userId}/utilization';
  path = path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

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
  const path = '/api/v2/routing/utilization';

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
  let path = '/api/v2/routing/utilization/labels/{labelId}';
  path = path.replace('{' + 'labelId' + '}', encodeURIComponent(String(labelId)));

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
  let path = '/api/v2/routing/wrapupcodes/{codeId}';
  path = path.replace('{' + 'codeId' + '}', encodeURIComponent(String(codeId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('PUT', path, {
    query,
    headers,
    body,
    signal,
  });
}

