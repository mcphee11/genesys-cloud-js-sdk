import { GenesysPKCEClient } from './client.js';

/**
 * Delete an existing appointment
 * 
 * Permission not required if you are the creator of the appointment
 * @param {GenesysPKCEClient} client
 * @param {*} appointmentId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteCoachingAppointment(client, appointmentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/coaching/appointments/{appointmentId}';
  _path = _path.replace('{' + 'appointmentId' + '}', encodeURIComponent(String(appointmentId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete an existing annotation
 * 
 * You must have the appropriate permission for the type of annotation you are updating. Permission not required if you are the creator or facilitator of the appointment
 * @param {GenesysPKCEClient} client
 * @param {*} appointmentId
 * @param {*} annotationId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteCoachingAppointmentAnnotation(client, appointmentId, annotationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/coaching/appointments/{appointmentId}/annotations/{annotationId}';
  _path = _path.replace('{' + 'appointmentId' + '}', encodeURIComponent(String(appointmentId)));
  _path = _path.replace('{' + 'annotationId' + '}', encodeURIComponent(String(annotationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Retrieve an appointment
 * 
 * Permission not required if you are the attendee, creator or facilitator of the appointment
 * @param {GenesysPKCEClient} client
 * @param {*} appointmentId
 * @param { signal?: AbortSignal } [options]
 */
export async function getCoachingAppointment(client, appointmentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/coaching/appointments/{appointmentId}';
  _path = _path.replace('{' + 'appointmentId' + '}', encodeURIComponent(String(appointmentId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Retrieve an annotation.
 * 
 * You must have the appropriate permission for the type of annotation you are creating. Permission not required if you are related to the appointment (only the creator or facilitator can view private annotations).
 * @param {GenesysPKCEClient} client
 * @param {*} appointmentId
 * @param {*} annotationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getCoachingAppointmentAnnotation(client, appointmentId, annotationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/coaching/appointments/{appointmentId}/annotations/{annotationId}';
  _path = _path.replace('{' + 'appointmentId' + '}', encodeURIComponent(String(appointmentId)));
  _path = _path.replace('{' + 'annotationId' + '}', encodeURIComponent(String(annotationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of annotations.
 * 
 * You must have the appropriate permission for the type of annotation you are creating. Permission not required if you are related to the appointment (only the creator or facilitator can view private annotations).
 * @param {GenesysPKCEClient} client
 * @param {*} appointmentId
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getCoachingAppointmentAnnotations(client, appointmentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, signal } = options || {};
  let _path = '/api/v2/coaching/appointments/{appointmentId}/annotations';
  _path = _path.replace('{' + 'appointmentId' + '}', encodeURIComponent(String(appointmentId)));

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
 * Fetches all pages for getCoachingAppointmentAnnotations and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} appointmentId
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getCoachingAppointmentAnnotationsAllPages(client, appointmentId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getCoachingAppointmentAnnotations(client, appointmentId, nextOpts);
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
 * Get the list of status changes for a coaching appointment.
 * 
 * Permission not required if you are an attendee, creator or facilitator of the appointment
 * @param {GenesysPKCEClient} client
 * @param {*} appointmentId
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getCoachingAppointmentStatuses(client, appointmentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, signal } = options || {};
  let _path = '/api/v2/coaching/appointments/{appointmentId}/statuses';
  _path = _path.replace('{' + 'appointmentId' + '}', encodeURIComponent(String(appointmentId)));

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
 * Fetches all pages for getCoachingAppointmentStatuses and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} appointmentId
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getCoachingAppointmentStatusesAllPages(client, appointmentId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getCoachingAppointmentStatuses(client, appointmentId, nextOpts);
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
 * Get appointments for users and optional date range
 * @param {GenesysPKCEClient} client
 * @param {*} userIds
 * @param { interval?: *, pageNumber?: *, pageSize?: *, statuses?: *, facilitatorIds?: *, sortOrder?: *, relationships?: *, completionInterval?: *, overdue?: *, intervalCondition?: *, signal?: AbortSignal } [options]
 */
export async function getCoachingAppointments(client, userIds, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { interval, pageNumber, pageSize, statuses, facilitatorIds, sortOrder, relationships, completionInterval, overdue, intervalCondition, signal } = options || {};
  const _path = '/api/v2/coaching/appointments';

  const _query = new URLSearchParams();
  if (Array.isArray(userIds)) {
    for (const item of userIds) {
      if (item !== undefined && item !== null) _query.append('userIds', String(item));
    }
  }
  if (interval !== undefined && interval !== null) {
    _query.set('interval', String(interval));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (Array.isArray(statuses)) {
    for (const item of statuses) {
      if (item !== undefined && item !== null) _query.append('statuses', String(item));
    }
  }
  if (Array.isArray(facilitatorIds)) {
    for (const item of facilitatorIds) {
      if (item !== undefined && item !== null) _query.append('facilitatorIds', String(item));
    }
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (Array.isArray(relationships)) {
    for (const item of relationships) {
      if (item !== undefined && item !== null) _query.append('relationships', String(item));
    }
  }
  if (completionInterval !== undefined && completionInterval !== null) {
    _query.set('completionInterval', String(completionInterval));
  }
  if (overdue !== undefined && overdue !== null) {
    _query.set('overdue', String(overdue));
  }
  if (intervalCondition !== undefined && intervalCondition !== null) {
    _query.set('intervalCondition', String(intervalCondition));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getCoachingAppointments and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} userIds
 * @param { interval?: *, pageNumber?: *, pageSize?: *, statuses?: *, facilitatorIds?: *, sortOrder?: *, relationships?: *, completionInterval?: *, overdue?: *, intervalCondition?: *, signal?: AbortSignal } [options]
 */
export async function getCoachingAppointmentsAllPages(client, userIds, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getCoachingAppointments(client, userIds, nextOpts);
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
 * Get my appointments for a given date range
 * @param {GenesysPKCEClient} client
 * @param { interval?: *, pageNumber?: *, pageSize?: *, statuses?: *, facilitatorIds?: *, sortOrder?: *, relationships?: *, completionInterval?: *, overdue?: *, intervalCondition?: *, signal?: AbortSignal } [options]
 */
export async function getCoachingAppointmentsMe(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { interval, pageNumber, pageSize, statuses, facilitatorIds, sortOrder, relationships, completionInterval, overdue, intervalCondition, signal } = options || {};
  const _path = '/api/v2/coaching/appointments/me';

  const _query = new URLSearchParams();
  if (interval !== undefined && interval !== null) {
    _query.set('interval', String(interval));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (Array.isArray(statuses)) {
    for (const item of statuses) {
      if (item !== undefined && item !== null) _query.append('statuses', String(item));
    }
  }
  if (Array.isArray(facilitatorIds)) {
    for (const item of facilitatorIds) {
      if (item !== undefined && item !== null) _query.append('facilitatorIds', String(item));
    }
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (Array.isArray(relationships)) {
    for (const item of relationships) {
      if (item !== undefined && item !== null) _query.append('relationships', String(item));
    }
  }
  if (completionInterval !== undefined && completionInterval !== null) {
    _query.set('completionInterval', String(completionInterval));
  }
  if (overdue !== undefined && overdue !== null) {
    _query.set('overdue', String(overdue));
  }
  if (intervalCondition !== undefined && intervalCondition !== null) {
    _query.set('intervalCondition', String(intervalCondition));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getCoachingAppointmentsMe and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { interval?: *, pageNumber?: *, pageSize?: *, statuses?: *, facilitatorIds?: *, sortOrder?: *, relationships?: *, completionInterval?: *, overdue?: *, intervalCondition?: *, signal?: AbortSignal } [options]
 */
export async function getCoachingAppointmentsMeAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getCoachingAppointmentsMe(client, nextOpts);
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
 * Get an existing notification
 * 
 * Permission not required if you are the owner of the notification.
 * @param {GenesysPKCEClient} client
 * @param {*} notificationId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getCoachingNotification(client, notificationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/coaching/notifications/{notificationId}';
  _path = _path.replace('{' + 'notificationId' + '}', encodeURIComponent(String(notificationId)));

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
 * Retrieve the list of your notifications.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getCoachingNotifications(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, expand, signal } = options || {};
  const _path = '/api/v2/coaching/notifications';

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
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
 * Fetches all pages for getCoachingNotifications and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getCoachingNotificationsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getCoachingNotifications(client, nextOpts);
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
 * Retrieve the status of the job for the slots where a coaching appointment can be scheduled.
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getCoachingScheduleslotsJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/coaching/scheduleslots/jobs/{jobId}';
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
 * Update an existing appointment
 * 
 * Permission not required if you are the creator or facilitator of the appointment
 * @param {GenesysPKCEClient} client
 * @param {*} appointmentId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchCoachingAppointment(client, appointmentId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/coaching/appointments/{appointmentId}';
  _path = _path.replace('{' + 'appointmentId' + '}', encodeURIComponent(String(appointmentId)));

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
 * Update an existing annotation.
 * 
 * You must have the appropriate permission for the type of annotation you are updating. Permission not required if you are the creator or facilitator of the appointment
 * @param {GenesysPKCEClient} client
 * @param {*} appointmentId
 * @param {*} annotationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchCoachingAppointmentAnnotation(client, appointmentId, annotationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/coaching/appointments/{appointmentId}/annotations/{annotationId}';
  _path = _path.replace('{' + 'appointmentId' + '}', encodeURIComponent(String(appointmentId)));
  _path = _path.replace('{' + 'annotationId' + '}', encodeURIComponent(String(annotationId)));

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
 * Update the status of a coaching appointment
 * 
 * Permission not required if you are an attendee, creator or facilitator of the appointment
 * @param {GenesysPKCEClient} client
 * @param {*} appointmentId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchCoachingAppointmentStatus(client, appointmentId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/coaching/appointments/{appointmentId}/status';
  _path = _path.replace('{' + 'appointmentId' + '}', encodeURIComponent(String(appointmentId)));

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
 * Update an existing notification.
 * 
 * Can only update your own notifications.
 * @param {GenesysPKCEClient} client
 * @param {*} notificationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchCoachingNotification(client, notificationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/coaching/notifications/{notificationId}';
  _path = _path.replace('{' + 'notificationId' + '}', encodeURIComponent(String(notificationId)));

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
 * Create a new annotation.
 * 
 * You must have the appropriate permission for the type of annotation you are creating. Permission not required if you are related to the appointment (only the creator or facilitator can create private annotations).
 * @param {GenesysPKCEClient} client
 * @param {*} appointmentId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postCoachingAppointmentAnnotations(client, appointmentId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/coaching/appointments/{appointmentId}/annotations';
  _path = _path.replace('{' + 'appointmentId' + '}', encodeURIComponent(String(appointmentId)));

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
 * Add a conversation to an appointment
 * 
 * Permission not required if you are the creator or facilitator of the appointment
 * @param {GenesysPKCEClient} client
 * @param {*} appointmentId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postCoachingAppointmentConversations(client, appointmentId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/coaching/appointments/{appointmentId}/conversations';
  _path = _path.replace('{' + 'appointmentId' + '}', encodeURIComponent(String(appointmentId)));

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
 * Create a new appointment
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postCoachingAppointments(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/coaching/appointments';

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
 * Retrieve aggregated appointment data
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postCoachingAppointmentsAggregatesQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/coaching/appointments/aggregates/query';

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
 * Start job to retrieve the slots where a coaching appointment can be scheduled.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postCoachingScheduleslotsJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/coaching/scheduleslots/jobs';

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
 * Get list of possible slots where a coaching appointment can be scheduled.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postCoachingScheduleslotsQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/coaching/scheduleslots/query';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

