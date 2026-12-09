import { GenesysPKCEClient } from './client.js';

/**
 * Delete annotation
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} recordingId
 * @param {*} annotationId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteConversationRecordingAnnotation(client, conversationId, recordingId, annotationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/recordings/{recordingId}/annotations/{annotationId}';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'recordingId' + '}', encodeURIComponent(String(recordingId)));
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
 * Deletes a single orphan recording
 * @param {GenesysPKCEClient} client
 * @param {*} orphanId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteOrphanrecording(client, orphanId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/orphanrecordings/{orphanId}';
  _path = _path.replace('{' + 'orphanId' + '}', encodeURIComponent(String(orphanId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete media retention policies
 * 
 * Bulk delete of media retention policies, this will only delete the polices that match the ids specified in the query param.
 * @param {GenesysPKCEClient} client
 * @param {*} ids
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteRecordingCrossplatformMediaretentionpolicies(client, ids, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/recording/crossplatform/mediaretentionpolicies';

  const _query = new URLSearchParams();
  if (ids !== undefined && ids !== null) {
    _query.set('ids', String(ids));
  }

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a media retention policy
 * @param {GenesysPKCEClient} client
 * @param {*} policyId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteRecordingCrossplatformMediaretentionpolicy(client, policyId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/recording/crossplatform/mediaretentionpolicies/{policyId}';
  _path = _path.replace('{' + 'policyId' + '}', encodeURIComponent(String(policyId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete the recording bulk job
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteRecordingJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/recording/jobs/{jobId}';
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete media retention policies
 * 
 * Bulk delete of media retention policies, this will only delete the polices that match the ids specified in the query param.
 * @param {GenesysPKCEClient} client
 * @param {*} ids
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteRecordingMediaretentionpolicies(client, ids, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/recording/mediaretentionpolicies';

  const _query = new URLSearchParams();
  if (ids !== undefined && ids !== null) {
    _query.set('ids', String(ids));
  }

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a media retention policy
 * @param {GenesysPKCEClient} client
 * @param {*} policyId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteRecordingMediaretentionpolicy(client, policyId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/recording/mediaretentionpolicies/{policyId}';
  _path = _path.replace('{' + 'policyId' + '}', encodeURIComponent(String(policyId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets a specific recording.
 * 
 * Bookmark annotations will be excluded if recording:annotation:view permission is missing. If the recording:recording:viewSensitiveData permission is missing and the organization has sensitive data redaction enabled, recordings with sensitive data will be redacted.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} recordingId
 * @param { formatId?: *, emailFormatId?: *, chatFormatId?: *, messageFormatId?: *, download?: *, fileName?: *, locale?: *, mediaFormats?: *, signal?: AbortSignal } [options]
 */
export async function getConversationRecording(client, conversationId, recordingId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { formatId, emailFormatId, chatFormatId, messageFormatId, download, fileName, locale, mediaFormats, signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/recordings/{recordingId}';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'recordingId' + '}', encodeURIComponent(String(recordingId)));

  const _query = new URLSearchParams();
  if (formatId !== undefined && formatId !== null) {
    _query.set('formatId', String(formatId));
  }
  if (emailFormatId !== undefined && emailFormatId !== null) {
    _query.set('emailFormatId', String(emailFormatId));
  }
  if (chatFormatId !== undefined && chatFormatId !== null) {
    _query.set('chatFormatId', String(chatFormatId));
  }
  if (messageFormatId !== undefined && messageFormatId !== null) {
    _query.set('messageFormatId', String(messageFormatId));
  }
  if (download !== undefined && download !== null) {
    _query.set('download', String(download));
  }
  if (fileName !== undefined && fileName !== null) {
    _query.set('fileName', String(fileName));
  }
  if (locale !== undefined && locale !== null) {
    _query.set('locale', String(locale));
  }
  if (Array.isArray(mediaFormats)) {
    for (const item of mediaFormats) {
      if (item !== undefined && item !== null) _query.append('mediaFormats', String(item));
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
 * Get annotation
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} recordingId
 * @param {*} annotationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationRecordingAnnotation(client, conversationId, recordingId, annotationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/recordings/{recordingId}/annotations/{annotationId}';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'recordingId' + '}', encodeURIComponent(String(recordingId)));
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
 * Get annotations for recording
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} recordingId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationRecordingAnnotations(client, conversationId, recordingId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/recordings/{recordingId}/annotations';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'recordingId' + '}', encodeURIComponent(String(recordingId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get recording metadata for a conversation. Does not return playable media nor system annotations. Bookmark annotations will be excluded if either recording:recording:view or recording:annotation:view permission is missing.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationRecordingmetadata(client, conversationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/recordingmetadata';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get metadata for a specific recording. Does not return playable media. Bookmark annotations will be excluded if either recording:recording:view or recording:annotation:view permission is missing.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} recordingId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationRecordingmetadataRecordingId(client, conversationId, recordingId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/recordingmetadata/{recordingId}';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'recordingId' + '}', encodeURIComponent(String(recordingId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get all of a Conversation's Recordings.
 * 
 * Bookmark annotations will be excluded if recording:annotation:view permission is missing. If the recording:recording:viewSensitiveData permission is missing and the organization has sensitive data redaction enabled, recordings with sensitive data will be redacted.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param { maxWaitMs?: *, formatId?: *, mediaFormats?: *, locale?: *, includePauseAnnotationsForScreenRecordings?: *, signal?: AbortSignal } [options]
 */
export async function getConversationRecordings(client, conversationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { maxWaitMs, formatId, mediaFormats, locale, includePauseAnnotationsForScreenRecordings, signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/recordings';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

  const _query = new URLSearchParams();
  if (maxWaitMs !== undefined && maxWaitMs !== null) {
    _query.set('maxWaitMs', String(maxWaitMs));
  }
  if (formatId !== undefined && formatId !== null) {
    _query.set('formatId', String(formatId));
  }
  if (Array.isArray(mediaFormats)) {
    for (const item of mediaFormats) {
      if (item !== undefined && item !== null) _query.append('mediaFormats', String(item));
    }
  }
  if (locale !== undefined && locale !== null) {
    _query.set('locale', String(locale));
  }
  if (includePauseAnnotationsForScreenRecordings !== undefined && includePauseAnnotationsForScreenRecordings !== null) {
    _query.set('includePauseAnnotationsForScreenRecordings', String(includePauseAnnotationsForScreenRecordings));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets a single orphan recording
 * @param {GenesysPKCEClient} client
 * @param {*} orphanId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOrphanrecording(client, orphanId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/orphanrecordings/{orphanId}';
  _path = _path.replace('{' + 'orphanId' + '}', encodeURIComponent(String(orphanId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets the media of a single orphan recording
 * 
 * A 202 response means the orphaned media is currently transcoding and will be available shortly.A 200 response denotes the transcoded orphan media is available now and is contained in the response body.
 * @param {GenesysPKCEClient} client
 * @param {*} orphanId
 * @param { formatId?: *, emailFormatId?: *, chatFormatId?: *, messageFormatId?: *, download?: *, fileName?: *, locale?: *, mediaFormats?: *, signal?: AbortSignal } [options]
 */
export async function getOrphanrecordingMedia(client, orphanId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { formatId, emailFormatId, chatFormatId, messageFormatId, download, fileName, locale, mediaFormats, signal } = options || {};
  let _path = '/api/v2/orphanrecordings/{orphanId}/media';
  _path = _path.replace('{' + 'orphanId' + '}', encodeURIComponent(String(orphanId)));

  const _query = new URLSearchParams();
  if (formatId !== undefined && formatId !== null) {
    _query.set('formatId', String(formatId));
  }
  if (emailFormatId !== undefined && emailFormatId !== null) {
    _query.set('emailFormatId', String(emailFormatId));
  }
  if (chatFormatId !== undefined && chatFormatId !== null) {
    _query.set('chatFormatId', String(chatFormatId));
  }
  if (messageFormatId !== undefined && messageFormatId !== null) {
    _query.set('messageFormatId', String(messageFormatId));
  }
  if (download !== undefined && download !== null) {
    _query.set('download', String(download));
  }
  if (fileName !== undefined && fileName !== null) {
    _query.set('fileName', String(fileName));
  }
  if (locale !== undefined && locale !== null) {
    _query.set('locale', String(locale));
  }
  if (Array.isArray(mediaFormats)) {
    for (const item of mediaFormats) {
      if (item !== undefined && item !== null) _query.append('mediaFormats', String(item));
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
 * Gets all orphan recordings. When querying without 'hasConversation = true', the results are capped at 500 orphan recordings
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, expand?: *, nextPage?: *, previousPage?: *, hasConversation?: *, media?: *, signal?: AbortSignal } [options]
 */
export async function getOrphanrecordings(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortBy, expand, nextPage, previousPage, hasConversation, media, signal } = options || {};
  const _path = '/api/v2/orphanrecordings';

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
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }
  if (nextPage !== undefined && nextPage !== null) {
    _query.set('nextPage', String(nextPage));
  }
  if (previousPage !== undefined && previousPage !== null) {
    _query.set('previousPage', String(previousPage));
  }
  if (hasConversation !== undefined && hasConversation !== null) {
    _query.set('hasConversation', String(hasConversation));
  }
  if (media !== undefined && media !== null) {
    _query.set('media', String(media));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getOrphanrecordings and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, expand?: *, nextPage?: *, previousPage?: *, hasConversation?: *, media?: *, signal?: AbortSignal } [options]
 */
export async function getOrphanrecordingsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getOrphanrecordings(client, nextOpts);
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
 * Get the status and results for a batch request job, only the user that submitted the job may retrieve results. Each result may contain either a URL to a recording or an error; additionally, a recording could be associated with multiple results.
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getRecordingBatchrequest(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/recording/batchrequests/{jobId}';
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
 * Gets media retention policy list with query options to filter on name and enabled.
 * 
 * for a less verbose response, add summary=true to this endpoint
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, expand?: *, nextPage?: *, previousPage?: *, name?: *, enabled?: *, summary?: *, hasErrors?: *, deleteDaysThreshold?: *, signal?: AbortSignal } [options]
 */
export async function getRecordingCrossplatformMediaretentionpolicies(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortBy, expand, nextPage, previousPage, name, enabled, summary, hasErrors, deleteDaysThreshold, signal } = options || {};
  const _path = '/api/v2/recording/crossplatform/mediaretentionpolicies';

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
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }
  if (nextPage !== undefined && nextPage !== null) {
    _query.set('nextPage', String(nextPage));
  }
  if (previousPage !== undefined && previousPage !== null) {
    _query.set('previousPage', String(previousPage));
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (enabled !== undefined && enabled !== null) {
    _query.set('enabled', String(enabled));
  }
  if (summary !== undefined && summary !== null) {
    _query.set('summary', String(summary));
  }
  if (hasErrors !== undefined && hasErrors !== null) {
    _query.set('hasErrors', String(hasErrors));
  }
  if (deleteDaysThreshold !== undefined && deleteDaysThreshold !== null) {
    _query.set('deleteDaysThreshold', String(deleteDaysThreshold));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getRecordingCrossplatformMediaretentionpolicies and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, expand?: *, nextPage?: *, previousPage?: *, name?: *, enabled?: *, summary?: *, hasErrors?: *, deleteDaysThreshold?: *, signal?: AbortSignal } [options]
 */
export async function getRecordingCrossplatformMediaretentionpoliciesAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getRecordingCrossplatformMediaretentionpolicies(client, nextOpts);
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
 * Get a media retention policy
 * @param {GenesysPKCEClient} client
 * @param {*} policyId
 * @param { signal?: AbortSignal } [options]
 */
export async function getRecordingCrossplatformMediaretentionpolicy(client, policyId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/recording/crossplatform/mediaretentionpolicies/{policyId}';
  _path = _path.replace('{' + 'policyId' + '}', encodeURIComponent(String(policyId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the status of the job associated with the job id.
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getRecordingJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/recording/jobs/{jobId}';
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
 * Get IDs of recordings that the bulk job failed for
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { pageSize?: *, pageNumber?: *, includeTotal?: *, cursor?: *, signal?: AbortSignal } [options]
 */
export async function getRecordingJobFailedrecordings(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, includeTotal, cursor, signal } = options || {};
  let _path = '/api/v2/recording/jobs/{jobId}/failedrecordings';
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (includeTotal !== undefined && includeTotal !== null) {
    _query.set('includeTotal', String(includeTotal));
  }
  if (cursor !== undefined && cursor !== null) {
    _query.set('cursor', String(cursor));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getRecordingJobFailedrecordings and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { pageSize?: *, pageNumber?: *, includeTotal?: *, cursor?: *, signal?: AbortSignal } [options]
 */
export async function getRecordingJobFailedrecordingsAllPages(client, jobId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getRecordingJobFailedrecordings(client, jobId, nextOpts);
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
 * Get the status of all jobs within the user's organization
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, state?: *, showOnlyMyJobs?: *, jobType?: *, includeTotal?: *, cursor?: *, signal?: AbortSignal } [options]
 */
export async function getRecordingJobs(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortBy, state, showOnlyMyJobs, jobType, includeTotal, cursor, signal } = options || {};
  const _path = '/api/v2/recording/jobs';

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
  if (state !== undefined && state !== null) {
    _query.set('state', String(state));
  }
  if (showOnlyMyJobs !== undefined && showOnlyMyJobs !== null) {
    _query.set('showOnlyMyJobs', String(showOnlyMyJobs));
  }
  if (jobType !== undefined && jobType !== null) {
    _query.set('jobType', String(jobType));
  }
  if (includeTotal !== undefined && includeTotal !== null) {
    _query.set('includeTotal', String(includeTotal));
  }
  if (cursor !== undefined && cursor !== null) {
    _query.set('cursor', String(cursor));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getRecordingJobs and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, state?: *, showOnlyMyJobs?: *, jobType?: *, includeTotal?: *, cursor?: *, signal?: AbortSignal } [options]
 */
export async function getRecordingJobsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getRecordingJobs(client, nextOpts);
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
 * Get the encryption key configurations
 * @param {GenesysPKCEClient} client
 * @param {*} keyConfigurationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getRecordingKeyconfiguration(client, keyConfigurationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/recording/keyconfigurations/{keyConfigurationId}';
  _path = _path.replace('{' + 'keyConfigurationId' + '}', encodeURIComponent(String(keyConfigurationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of key configurations data
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getRecordingKeyconfigurations(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/recording/keyconfigurations';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets media retention policy list with query options to filter on name and enabled.
 * 
 * for a less verbose response, add summary=true to this endpoint
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, expand?: *, nextPage?: *, previousPage?: *, name?: *, enabled?: *, summary?: *, hasErrors?: *, deleteDaysThreshold?: *, signal?: AbortSignal } [options]
 */
export async function getRecordingMediaretentionpolicies(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortBy, expand, nextPage, previousPage, name, enabled, summary, hasErrors, deleteDaysThreshold, signal } = options || {};
  const _path = '/api/v2/recording/mediaretentionpolicies';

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
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }
  if (nextPage !== undefined && nextPage !== null) {
    _query.set('nextPage', String(nextPage));
  }
  if (previousPage !== undefined && previousPage !== null) {
    _query.set('previousPage', String(previousPage));
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (enabled !== undefined && enabled !== null) {
    _query.set('enabled', String(enabled));
  }
  if (summary !== undefined && summary !== null) {
    _query.set('summary', String(summary));
  }
  if (hasErrors !== undefined && hasErrors !== null) {
    _query.set('hasErrors', String(hasErrors));
  }
  if (deleteDaysThreshold !== undefined && deleteDaysThreshold !== null) {
    _query.set('deleteDaysThreshold', String(deleteDaysThreshold));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getRecordingMediaretentionpolicies and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, expand?: *, nextPage?: *, previousPage?: *, name?: *, enabled?: *, summary?: *, hasErrors?: *, deleteDaysThreshold?: *, signal?: AbortSignal } [options]
 */
export async function getRecordingMediaretentionpoliciesAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getRecordingMediaretentionpolicies(client, nextOpts);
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
 * Get a media retention policy
 * @param {GenesysPKCEClient} client
 * @param {*} policyId
 * @param { signal?: AbortSignal } [options]
 */
export async function getRecordingMediaretentionpolicy(client, policyId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/recording/mediaretentionpolicies/{policyId}';
  _path = _path.replace('{' + 'policyId' + '}', encodeURIComponent(String(policyId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get encryption key list
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getRecordingRecordingkeys(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, signal } = options || {};
  const _path = '/api/v2/recording/recordingkeys';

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
 * Fetches all pages for getRecordingRecordingkeys and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getRecordingRecordingkeysAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getRecordingRecordingkeys(client, nextOpts);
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
 * Get key rotation schedule
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getRecordingRecordingkeysRotationschedule(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/recording/recordingkeys/rotationschedule';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the Recording Settings for the Organization
 * @param {GenesysPKCEClient} client
 * @param { createDefault?: *, signal?: AbortSignal } [options]
 */
export async function getRecordingSettings(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { createDefault, signal } = options || {};
  const _path = '/api/v2/recording/settings';

  const _query = new URLSearchParams();
  if (createDefault !== undefined && createDefault !== null) {
    _query.set('createDefault', String(createDefault));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the Snippet Recording Settings for the Organization
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getRecordingSnippetsSettings(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/recording/snippets/settings';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the status of a recording upload status report
 * @param {GenesysPKCEClient} client
 * @param {*} reportId
 * @param { signal?: AbortSignal } [options]
 */
export async function getRecordingUploadsReport(client, reportId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/recording/uploads/reports/{reportId}';
  _path = _path.replace('{' + 'reportId' + '}', encodeURIComponent(String(reportId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Query for recording retention data
 * @param {GenesysPKCEClient} client
 * @param {*} retentionThresholdDays
 * @param { cursor?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getRecordingsRetentionQuery(client, retentionThresholdDays, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { cursor, pageSize, signal } = options || {};
  const _path = '/api/v2/recordings/retention/query';

  const _query = new URLSearchParams();
  if (retentionThresholdDays !== undefined && retentionThresholdDays !== null) {
    _query.set('retentionThresholdDays', String(retentionThresholdDays));
  }
  if (cursor !== undefined && cursor !== null) {
    _query.set('cursor', String(cursor));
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
 * Retrieves an object containing the total number of concurrent active screen recordings
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getRecordingsScreensessionsDetails(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/recordings/screensessions/details';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Patch a media retention policy
 * @param {GenesysPKCEClient} client
 * @param {*} policyId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchRecordingCrossplatformMediaretentionpolicy(client, policyId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/recording/crossplatform/mediaretentionpolicies/{policyId}';
  _path = _path.replace('{' + 'policyId' + '}', encodeURIComponent(String(policyId)));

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
 * Patch a media retention policy
 * @param {GenesysPKCEClient} client
 * @param {*} policyId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchRecordingMediaretentionpolicy(client, policyId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/recording/mediaretentionpolicies/{policyId}';
  _path = _path.replace('{' + 'policyId' + '}', encodeURIComponent(String(policyId)));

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
 * Create annotation
 * 
 * If the annotation does not exist on the recording, it is created. If it already exists, it is updated. The recording:annotation:add permission is required for creates, and recording:annotation:edit is required for updates.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} recordingId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationRecordingAnnotations(client, conversationId, recordingId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/recordings/{recordingId}/annotations';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'recordingId' + '}', encodeURIComponent(String(recordingId)));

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
 * Submit a batch download request for recordings. Recordings in response will be in their original format/codec - configured in the Trunk configuration. If the recording:recording:viewSensitiveData permission is missing and the organization has sensitive data redaction enabled, recordings with sensitive data will be excluded from the batch download.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postRecordingBatchrequests(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/recording/batchrequests';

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
 * Create media retention policy
 * 
 * Policy does not work retroactively
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postRecordingCrossplatformMediaretentionpolicies(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/recording/crossplatform/mediaretentionpolicies';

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
 * Create a recording bulk job.
 * 
 * Each organization can run up to a maximum of two concurrent jobs that are either in pending or processing state. Furthermore, the recording:recording:viewSensitiveData permission is required to access recordings with PCI DSS and/or PII data when redaction is enabled for their organization. If the requester does not have that permission and includeRecordingsWithSensitiveData is set to true, then their request will be rejected. It is recommended to query over smaller time periods so your request does not time out.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postRecordingJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/recording/jobs';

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
 * Setup configurations for encryption key creation
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postRecordingKeyconfigurations(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/recording/keyconfigurations';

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
 * Validate encryption key configurations without saving it
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postRecordingKeyconfigurationsValidate(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/recording/keyconfigurations/validate';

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
 * create a local key management recording key
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postRecordingLocalkeys(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/recording/localkeys';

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
 * Create media retention policy
 * 
 * Policy does not work retroactively
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postRecordingMediaretentionpolicies(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/recording/mediaretentionpolicies';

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
 * Create encryption key
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function postRecordingRecordingkeys(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/recording/recordingkeys';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Creates a recording upload status report
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postRecordingUploadsReports(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/recording/uploads/reports';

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
 * Get a list of conversations with protected recordings
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postRecordingsDeletionprotection(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/recordings/deletionprotection';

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
 * Acknowledge a screen recording.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postRecordingsScreensessionsAcknowledge(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/recordings/screensessions/acknowledge';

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
 * Provide meta-data a screen recording.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postRecordingsScreensessionsMetadata(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/recordings/screensessions/metadata';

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
 * Updates the retention records on a recording.
 * 
 * Currently supports updating and removing both archive and delete dates for eligible recordings. A request to change the archival date of an archived recording will result in a restoration of the recording until the new date set. Required permissions depend on the operation: view (recording, screenRecording, or snippetRecording) is always required; editRetention is required when updating retention dates except for restoration; restore is required when restoring an archived recording.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} recordingId
 * @param {*} body
 * @param { clearExport?: *, signal?: AbortSignal } [options]
 */
export async function putConversationRecording(client, conversationId, recordingId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { clearExport, signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/recordings/{recordingId}';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'recordingId' + '}', encodeURIComponent(String(recordingId)));

  const _query = new URLSearchParams();
  if (clearExport !== undefined && clearExport !== null) {
    _query.set('clearExport', String(clearExport));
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
 * Update annotation
 * 
 * If the annotation does not exist on the recording, it is created. If it already exists, it is updated. The recording:annotation:add permission is required for creates, and recording:annotation:edit is required for updates.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} recordingId
 * @param {*} annotationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putConversationRecordingAnnotation(client, conversationId, recordingId, annotationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/recordings/{recordingId}/annotations/{annotationId}';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'recordingId' + '}', encodeURIComponent(String(recordingId)));
  _path = _path.replace('{' + 'annotationId' + '}', encodeURIComponent(String(annotationId)));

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
 * Updates an orphan recording to a regular recording with retention values
 * 
 * If this operation is successful the orphan will no longer exist. It will be replaced by the resulting recording in the response. This replacement recording is accessible by the normal Recording api.
 * @param {GenesysPKCEClient} client
 * @param {*} orphanId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putOrphanrecording(client, orphanId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/orphanrecordings/{orphanId}';
  _path = _path.replace('{' + 'orphanId' + '}', encodeURIComponent(String(orphanId)));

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
 * Update a media retention policy
 * 
 * Policy does not work retroactively
 * @param {GenesysPKCEClient} client
 * @param {*} policyId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putRecordingCrossplatformMediaretentionpolicy(client, policyId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/recording/crossplatform/mediaretentionpolicies/{policyId}';
  _path = _path.replace('{' + 'policyId' + '}', encodeURIComponent(String(policyId)));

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
 * Execute the recording bulk job.
 * 
 * Each organization can run up to a maximum of two concurrent jobs that are either in pending or processing state. A job must be executed by the same user whom originally created the job.  In addition, the user must have permission to update the recording's retention.
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putRecordingJob(client, jobId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/recording/jobs/{jobId}';
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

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
 * Update the encryption key configurations
 * @param {GenesysPKCEClient} client
 * @param {*} keyConfigurationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putRecordingKeyconfiguration(client, keyConfigurationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/recording/keyconfigurations/{keyConfigurationId}';
  _path = _path.replace('{' + 'keyConfigurationId' + '}', encodeURIComponent(String(keyConfigurationId)));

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
 * Update a media retention policy
 * 
 * Policy does not work retroactively. In the conditions.forUsers section, each user object can include the 'id' field containing the user's unique identifier. Example: [{"id":"<userId>"}].
 * @param {GenesysPKCEClient} client
 * @param {*} policyId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putRecordingMediaretentionpolicy(client, policyId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/recording/mediaretentionpolicies/{policyId}';
  _path = _path.replace('{' + 'policyId' + '}', encodeURIComponent(String(policyId)));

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
 * Update key rotation schedule
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putRecordingRecordingkeysRotationschedule(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/recording/recordingkeys/rotationschedule';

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
 * Update the Recording Settings for the Organization
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putRecordingSettings(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/recording/settings';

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
 * Update the Snippet Recording Settings for the Organization
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putRecordingSnippetsSettings(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/recording/snippets/settings';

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
 * Apply or revoke recording protection for conversations
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { protect?: *, signal?: AbortSignal } [options]
 */
export async function putRecordingsDeletionprotection(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { protect, signal } = options || {};
  const _path = '/api/v2/recordings/deletionprotection';

  const _query = new URLSearchParams();
  if (protect !== undefined && protect !== null) {
    _query.set('protect', String(protect));
  }

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

