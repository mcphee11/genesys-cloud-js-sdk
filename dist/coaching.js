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
  let path = '/api/v2/coaching/appointments/{appointmentId}';
  path = path.replace('{' + 'appointmentId' + '}', encodeURIComponent(String(appointmentId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/coaching/appointments/{appointmentId}/annotations/{annotationId}';
  path = path.replace('{' + 'appointmentId' + '}', encodeURIComponent(String(appointmentId)));
  path = path.replace('{' + 'annotationId' + '}', encodeURIComponent(String(annotationId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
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
  let path = '/api/v2/coaching/appointments/{appointmentId}';
  path = path.replace('{' + 'appointmentId' + '}', encodeURIComponent(String(appointmentId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/coaching/appointments/{appointmentId}/annotations/{annotationId}';
  path = path.replace('{' + 'appointmentId' + '}', encodeURIComponent(String(appointmentId)));
  path = path.replace('{' + 'annotationId' + '}', encodeURIComponent(String(annotationId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/coaching/appointments/{appointmentId}/annotations';
  path = path.replace('{' + 'appointmentId' + '}', encodeURIComponent(String(appointmentId)));

  const query = new URLSearchParams();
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
  let path = '/api/v2/coaching/appointments/{appointmentId}/statuses';
  path = path.replace('{' + 'appointmentId' + '}', encodeURIComponent(String(appointmentId)));

  const query = new URLSearchParams();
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
  const path = '/api/v2/coaching/appointments';

  const query = new URLSearchParams();
  if (Array.isArray(userIds)) {
    for (const item of userIds) {
      if (item !== undefined && item !== null) query.append('userIds', String(item));
    }
  }
  if (interval !== undefined && interval !== null) {
    query.set('interval', String(interval));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (Array.isArray(statuses)) {
    for (const item of statuses) {
      if (item !== undefined && item !== null) query.append('statuses', String(item));
    }
  }
  if (Array.isArray(facilitatorIds)) {
    for (const item of facilitatorIds) {
      if (item !== undefined && item !== null) query.append('facilitatorIds', String(item));
    }
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    query.set('sortOrder', String(sortOrder));
  }
  if (Array.isArray(relationships)) {
    for (const item of relationships) {
      if (item !== undefined && item !== null) query.append('relationships', String(item));
    }
  }
  if (completionInterval !== undefined && completionInterval !== null) {
    query.set('completionInterval', String(completionInterval));
  }
  if (overdue !== undefined && overdue !== null) {
    query.set('overdue', String(overdue));
  }
  if (intervalCondition !== undefined && intervalCondition !== null) {
    query.set('intervalCondition', String(intervalCondition));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  const path = '/api/v2/coaching/appointments/me';

  const query = new URLSearchParams();
  if (interval !== undefined && interval !== null) {
    query.set('interval', String(interval));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (Array.isArray(statuses)) {
    for (const item of statuses) {
      if (item !== undefined && item !== null) query.append('statuses', String(item));
    }
  }
  if (Array.isArray(facilitatorIds)) {
    for (const item of facilitatorIds) {
      if (item !== undefined && item !== null) query.append('facilitatorIds', String(item));
    }
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    query.set('sortOrder', String(sortOrder));
  }
  if (Array.isArray(relationships)) {
    for (const item of relationships) {
      if (item !== undefined && item !== null) query.append('relationships', String(item));
    }
  }
  if (completionInterval !== undefined && completionInterval !== null) {
    query.set('completionInterval', String(completionInterval));
  }
  if (overdue !== undefined && overdue !== null) {
    query.set('overdue', String(overdue));
  }
  if (intervalCondition !== undefined && intervalCondition !== null) {
    query.set('intervalCondition', String(intervalCondition));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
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
  let path = '/api/v2/coaching/notifications/{notificationId}';
  path = path.replace('{' + 'notificationId' + '}', encodeURIComponent(String(notificationId)));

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
 * Retrieve the list of your notifications.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getCoachingNotifications(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, expand, signal } = options || {};
  const path = '/api/v2/coaching/notifications';

  const query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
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
  let path = '/api/v2/coaching/scheduleslots/jobs/{jobId}';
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
  let path = '/api/v2/coaching/appointments/{appointmentId}';
  path = path.replace('{' + 'appointmentId' + '}', encodeURIComponent(String(appointmentId)));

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
  let path = '/api/v2/coaching/appointments/{appointmentId}/annotations/{annotationId}';
  path = path.replace('{' + 'appointmentId' + '}', encodeURIComponent(String(appointmentId)));
  path = path.replace('{' + 'annotationId' + '}', encodeURIComponent(String(annotationId)));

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
  let path = '/api/v2/coaching/appointments/{appointmentId}/status';
  path = path.replace('{' + 'appointmentId' + '}', encodeURIComponent(String(appointmentId)));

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
  let path = '/api/v2/coaching/notifications/{notificationId}';
  path = path.replace('{' + 'notificationId' + '}', encodeURIComponent(String(notificationId)));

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
  let path = '/api/v2/coaching/appointments/{appointmentId}/annotations';
  path = path.replace('{' + 'appointmentId' + '}', encodeURIComponent(String(appointmentId)));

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
  let path = '/api/v2/coaching/appointments/{appointmentId}/conversations';
  path = path.replace('{' + 'appointmentId' + '}', encodeURIComponent(String(appointmentId)));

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
  const path = '/api/v2/coaching/appointments';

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
  const path = '/api/v2/coaching/appointments/aggregates/query';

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
  const path = '/api/v2/coaching/scheduleslots/jobs';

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
  const path = '/api/v2/coaching/scheduleslots/query';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('POST', path, {
    query,
    headers,
    body,
    signal,
  });
}

