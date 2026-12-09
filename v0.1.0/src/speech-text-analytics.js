import { GenesysPKCEClient } from './client.js';

/**
 * Delete a Speech & Text Analytics category by ID
 * @param {GenesysPKCEClient} client
 * @param {*} categoryId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteSpeechandtextanalyticsCategory(client, categoryId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/speechandtextanalytics/categories/{categoryId}';
  _path = _path.replace('{' + 'categoryId' + '}', encodeURIComponent(String(categoryId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a Speech & Text Analytics DictionaryFeedback by Id
 * @param {GenesysPKCEClient} client
 * @param {*} dictionaryFeedbackId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteSpeechandtextanalyticsDictionaryfeedbackDictionaryFeedbackId(client, dictionaryFeedbackId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/speechandtextanalytics/dictionaryfeedback/{dictionaryFeedbackId}';
  _path = _path.replace('{' + 'dictionaryFeedbackId' + '}', encodeURIComponent(String(dictionaryFeedbackId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a Speech & Text Analytics program by id
 * @param {GenesysPKCEClient} client
 * @param {*} programId
 * @param { forceDelete?: *, signal?: AbortSignal } [options]
 */
export async function deleteSpeechandtextanalyticsProgram(client, programId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { forceDelete, signal } = options || {};
  let _path = '/api/v2/speechandtextanalytics/programs/{programId}';
  _path = _path.replace('{' + 'programId' + '}', encodeURIComponent(String(programId)));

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
 * Delete a Speech & Text Analytics Reprocessing job by Id
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteSpeechandtextanalyticsReprocessingJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/speechandtextanalytics/reprocessing/jobs/{jobId}';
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
 * Delete All Speech & Text Analytics SentimentFeedback
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteSpeechandtextanalyticsSentimentfeedback(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/speechandtextanalytics/sentimentfeedback';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a Speech & Text Analytics SentimentFeedback by Id
 * @param {GenesysPKCEClient} client
 * @param {*} sentimentFeedbackId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteSpeechandtextanalyticsSentimentfeedbackSentimentFeedbackId(client, sentimentFeedbackId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/speechandtextanalytics/sentimentfeedback/{sentimentFeedbackId}';
  _path = _path.replace('{' + 'sentimentFeedbackId' + '}', encodeURIComponent(String(sentimentFeedbackId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a Speech & Text Analytics topic by id
 * @param {GenesysPKCEClient} client
 * @param {*} topicId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteSpeechandtextanalyticsTopic(client, topicId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/speechandtextanalytics/topics/{topicId}';
  _path = _path.replace('{' + 'topicId' + '}', encodeURIComponent(String(topicId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the list of Speech and Text Analytics categories
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, name?: *, sortOrder?: *, sortBy?: *, ids?: *, signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsCategories(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, name, sortOrder, sortBy, ids, signal } = options || {};
  const _path = '/api/v2/speechandtextanalytics/categories';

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
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (Array.isArray(ids)) {
    for (const item of ids) {
      if (item !== undefined && item !== null) _query.append('ids', String(item));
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
 * Fetches all pages for getSpeechandtextanalyticsCategories and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, name?: *, sortOrder?: *, sortBy?: *, ids?: *, signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsCategoriesAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getSpeechandtextanalyticsCategories(client, nextOpts);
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
 * Get a Speech & Text Analytics Category by ID
 * @param {GenesysPKCEClient} client
 * @param {*} categoryId
 * @param { signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsCategory(client, categoryId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/speechandtextanalytics/categories/{categoryId}';
  _path = _path.replace('{' + 'categoryId' + '}', encodeURIComponent(String(categoryId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get Speech and Text Analytics for a specific conversation
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsConversation(client, conversationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/speechandtextanalytics/conversations/{conversationId}';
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
 * Get the list of detected Speech and Text Analytics categories of conversation
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsConversationCategories(client, conversationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, signal } = options || {};
  let _path = '/api/v2/speechandtextanalytics/conversations/{conversationId}/categories';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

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
 * Fetches all pages for getSpeechandtextanalyticsConversationCategories and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsConversationCategoriesAllPages(client, conversationId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getSpeechandtextanalyticsConversationCategories(client, conversationId, nextOpts);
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
 * Get the transcript outline for a specific conversation and communication.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} communicationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsConversationCommunicationTranscriptoutline(client, conversationId, communicationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/speechandtextanalytics/conversations/{conversationId}/communications/{communicationId}/transcriptoutline';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the pre-signed S3 URL for the transcript of a specific communication of a conversation
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} communicationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsConversationCommunicationTranscripturl(client, conversationId, communicationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/speechandtextanalytics/conversations/{conversationId}/communications/{communicationId}/transcripturl';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the list of pre-signed S3 URL for the transcripts of a specific communication of a conversation
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} communicationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsConversationCommunicationTranscripturls(client, conversationId, communicationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/speechandtextanalytics/conversations/{conversationId}/communications/{communicationId}/transcripturls';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get sentiment data
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsConversationSentiments(client, conversationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/speechandtextanalytics/conversations/{conversationId}/sentiments';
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
 * Get conversation summaries by conversation id.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsConversationSummaries(client, conversationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/speechandtextanalytics/conversations/{conversationId}/summaries';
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
 * Get the list of Speech & Text Analytics dictionary feedbacks
 * @param {GenesysPKCEClient} client
 * @param { dialect?: *, transcriptionEngine?: *, nextPage?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsDictionaryfeedback(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { dialect, transcriptionEngine, nextPage, pageSize, signal } = options || {};
  const _path = '/api/v2/speechandtextanalytics/dictionaryfeedback';

  const _query = new URLSearchParams();
  if (dialect !== undefined && dialect !== null) {
    _query.set('dialect', String(dialect));
  }
  if (transcriptionEngine !== undefined && transcriptionEngine !== null) {
    _query.set('transcriptionEngine', String(transcriptionEngine));
  }
  if (nextPage !== undefined && nextPage !== null) {
    _query.set('nextPage', String(nextPage));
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
 * Get a Speech & Text Analytics dictionary feedback by id
 * @param {GenesysPKCEClient} client
 * @param {*} dictionaryFeedbackId
 * @param { signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsDictionaryfeedbackDictionaryFeedbackId(client, dictionaryFeedbackId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/speechandtextanalytics/dictionaryfeedback/{dictionaryFeedbackId}';
  _path = _path.replace('{' + 'dictionaryFeedbackId' + '}', encodeURIComponent(String(dictionaryFeedbackId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a Speech & Text Analytics program by id
 * @param {GenesysPKCEClient} client
 * @param {*} programId
 * @param { signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsProgram(client, programId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/speechandtextanalytics/programs/{programId}';
  _path = _path.replace('{' + 'programId' + '}', encodeURIComponent(String(programId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get Speech & Text Analytics program mappings to queues and flows by id
 * @param {GenesysPKCEClient} client
 * @param {*} programId
 * @param { signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsProgramMappings(client, programId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/speechandtextanalytics/programs/{programId}/mappings';
  _path = _path.replace('{' + 'programId' + '}', encodeURIComponent(String(programId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get AI Insights settings of a program
 * @param {GenesysPKCEClient} client
 * @param {*} programId
 * @param { signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsProgramSettingsInsights(client, programId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/speechandtextanalytics/programs/{programId}/settings/insights';
  _path = _path.replace('{' + 'programId' + '}', encodeURIComponent(String(programId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get program processing settings
 * @param {GenesysPKCEClient} client
 * @param {*} programId
 * @param { signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsProgramSettingsProcessing(client, programId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/speechandtextanalytics/programs/{programId}/settings/processing';
  _path = _path.replace('{' + 'programId' + '}', encodeURIComponent(String(programId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get transcription engine settings of a program
 * @param {GenesysPKCEClient} client
 * @param {*} programId
 * @param { signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsProgramTranscriptionengines(client, programId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/speechandtextanalytics/programs/{programId}/transcriptionengines';
  _path = _path.replace('{' + 'programId' + '}', encodeURIComponent(String(programId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the list of Speech & Text Analytics programs
 * @param {GenesysPKCEClient} client
 * @param { nextPage?: *, pageSize?: *, state?: *, name?: *, ids?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsPrograms(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { nextPage, pageSize, state, name, ids, sortBy, sortOrder, signal } = options || {};
  const _path = '/api/v2/speechandtextanalytics/programs';

  const _query = new URLSearchParams();
  if (nextPage !== undefined && nextPage !== null) {
    _query.set('nextPage', String(nextPage));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (state !== undefined && state !== null) {
    _query.set('state', String(state));
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (Array.isArray(ids)) {
    for (const item of ids) {
      if (item !== undefined && item !== null) _query.append('ids', String(item));
    }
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
 * Get a Speech & Text Analytics general program job by id
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsProgramsGeneralJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/speechandtextanalytics/programs/general/jobs/{jobId}';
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
 * Get the list of Speech & Text Analytics programs mappings to queues and flows
 * @param {GenesysPKCEClient} client
 * @param { nextPage?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsProgramsMappings(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { nextPage, pageSize, signal } = options || {};
  const _path = '/api/v2/speechandtextanalytics/programs/mappings';

  const _query = new URLSearchParams();
  if (nextPage !== undefined && nextPage !== null) {
    _query.set('nextPage', String(nextPage));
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
 * Get a Speech & Text Analytics publish programs job by id
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsProgramsPublishjob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/speechandtextanalytics/programs/publishjobs/{jobId}';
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
 * Get the list of program AI Insights settings for the organization
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, programIds?: *, signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsProgramsSettingsInsights(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, programIds, signal } = options || {};
  const _path = '/api/v2/speechandtextanalytics/programs/settings/insights';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (Array.isArray(programIds)) {
    for (const item of programIds) {
      if (item !== undefined && item !== null) _query.append('programIds', String(item));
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
 * Fetches all pages for getSpeechandtextanalyticsProgramsSettingsInsights and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, programIds?: *, signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsProgramsSettingsInsightsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getSpeechandtextanalyticsProgramsSettingsInsights(client, nextOpts);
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
 * Get the list of program processing settings for the organization
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, programIds?: *, signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsProgramsSettingsProcessing(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, programIds, signal } = options || {};
  const _path = '/api/v2/speechandtextanalytics/programs/settings/processing';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (Array.isArray(programIds)) {
    for (const item of programIds) {
      if (item !== undefined && item !== null) _query.append('programIds', String(item));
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
 * Fetches all pages for getSpeechandtextanalyticsProgramsSettingsProcessing and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, programIds?: *, signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsProgramsSettingsProcessingAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getSpeechandtextanalyticsProgramsSettingsProcessing(client, nextOpts);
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
 * Get a Speech & Text Analytics program-topic links job by id
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsProgramsTopiclinksJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/speechandtextanalytics/programs/topiclinks/jobs/{jobId}';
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
 * Get supported dialects for each transcription engine
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsProgramsTranscriptionenginesDialects(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/speechandtextanalytics/programs/transcriptionengines/dialects';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the list of Speech & Text Analytics unpublished programs
 * @param {GenesysPKCEClient} client
 * @param { nextPage?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsProgramsUnpublished(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { nextPage, pageSize, signal } = options || {};
  const _path = '/api/v2/speechandtextanalytics/programs/unpublished';

  const _query = new URLSearchParams();
  if (nextPage !== undefined && nextPage !== null) {
    _query.set('nextPage', String(nextPage));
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
 * Get a Speech & Text Analytics reprocess job by id
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsReprocessingJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/speechandtextanalytics/reprocessing/jobs/{jobId}';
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
 * Get a Speech & Text Analytics Reprocessing interactions statuses by job id
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsReprocessingJobInteractions(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/speechandtextanalytics/reprocessing/jobs/{jobId}/interactions';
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
 * Get the list of Speech & Text Analytics reprocess jobs
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortOrder?: *, name?: *, signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsReprocessingJobs(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortOrder, name, signal } = options || {};
  const _path = '/api/v2/speechandtextanalytics/reprocessing/jobs';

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
 * Fetches all pages for getSpeechandtextanalyticsReprocessingJobs and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortOrder?: *, name?: *, signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsReprocessingJobsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getSpeechandtextanalyticsReprocessingJobs(client, nextOpts);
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
 * Get the list of Speech & Text Analytics sentiment supported dialects
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsSentimentDialects(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/speechandtextanalytics/sentiment/dialects';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the list of Speech & Text Analytics SentimentFeedback
 * @param {GenesysPKCEClient} client
 * @param { dialect?: *, signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsSentimentfeedback(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { dialect, signal } = options || {};
  const _path = '/api/v2/speechandtextanalytics/sentimentfeedback';

  const _query = new URLSearchParams();
  if (dialect !== undefined && dialect !== null) {
    _query.set('dialect', String(dialect));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get Speech And Text Analytics Settings
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsSettings(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/speechandtextanalytics/settings';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a Speech & Text Analytics topic by id
 * @param {GenesysPKCEClient} client
 * @param {*} topicId
 * @param { signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsTopic(client, topicId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/speechandtextanalytics/topics/{topicId}';
  _path = _path.replace('{' + 'topicId' + '}', encodeURIComponent(String(topicId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the list of Speech & Text Analytics topics
 * @param {GenesysPKCEClient} client
 * @param { nextPage?: *, pageSize?: *, pageNumber?: *, state?: *, name?: *, ids?: *, dialects?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsTopics(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { nextPage, pageSize, pageNumber, state, name, ids, dialects, sortBy, sortOrder, signal } = options || {};
  const _path = '/api/v2/speechandtextanalytics/topics';

  const _query = new URLSearchParams();
  if (nextPage !== undefined && nextPage !== null) {
    _query.set('nextPage', String(nextPage));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (state !== undefined && state !== null) {
    _query.set('state', String(state));
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (Array.isArray(ids)) {
    for (const item of ids) {
      if (item !== undefined && item !== null) _query.append('ids', String(item));
    }
  }
  if (Array.isArray(dialects)) {
    for (const item of dialects) {
      if (item !== undefined && item !== null) _query.append('dialects', String(item));
    }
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
 * Fetches all pages for getSpeechandtextanalyticsTopics and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { nextPage?: *, pageSize?: *, pageNumber?: *, state?: *, name?: *, ids?: *, dialects?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsTopicsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getSpeechandtextanalyticsTopics(client, nextOpts);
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
 * Get list of supported Speech & Text Analytics topics dialects
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsTopicsDialects(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/speechandtextanalytics/topics/dialects';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the Speech & Text Analytics general topics for a given dialect
 * @param {GenesysPKCEClient} client
 * @param { dialect?: *, signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsTopicsGeneral(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { dialect, signal } = options || {};
  const _path = '/api/v2/speechandtextanalytics/topics/general';

  const _query = new URLSearchParams();
  if (dialect !== undefined && dialect !== null) {
    _query.set('dialect', String(dialect));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the list of general topics from the org and the system with their current status
 * @param {GenesysPKCEClient} client
 * @param { dialect?: *, signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsTopicsGeneralStatus(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { dialect, signal } = options || {};
  const _path = '/api/v2/speechandtextanalytics/topics/general/status';

  const _query = new URLSearchParams();
  if (dialect !== undefined && dialect !== null) {
    _query.set('dialect', String(dialect));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a Speech & Text Analytics GenAI phrases job by id
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsTopicsGeneratedphrasesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/speechandtextanalytics/topics/generatedphrases/jobs/{jobId}';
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
 * Get a Speech & Text Analytics publish topics job by id
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsTopicsPublishjob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/speechandtextanalytics/topics/publishjobs/{jobId}';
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
 * Get a Speech & Text Analytics test topics phrase job by id
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsTopicsTestphraseJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/speechandtextanalytics/topics/testphrase/jobs/{jobId}';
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
 * Translate a single interaction recording (or an email conversation)
 * @param {GenesysPKCEClient} client
 * @param {*} languageId
 * @param {*} conversationId
 * @param { communicationId?: *, recordingId?: *, signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsTranslationsLanguageConversation(client, languageId, conversationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { communicationId, recordingId, signal } = options || {};
  let _path = '/api/v2/speechandtextanalytics/translations/languages/{languageId}/conversations/{conversationId}';
  _path = _path.replace('{' + 'languageId' + '}', encodeURIComponent(String(languageId)));
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

  const _query = new URLSearchParams();
  if (communicationId !== undefined && communicationId !== null) {
    _query.set('communicationId', String(communicationId));
  }
  if (recordingId !== undefined && recordingId !== null) {
    _query.set('recordingId', String(recordingId));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get supported translation languages
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getSpeechandtextanalyticsTranslationsLanguages(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/speechandtextanalytics/translations/languages';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Update program processing settings
 * @param {GenesysPKCEClient} client
 * @param {*} programId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchSpeechandtextanalyticsProgramSettingsProcessing(client, programId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/speechandtextanalytics/programs/{programId}/settings/processing';
  _path = _path.replace('{' + 'programId' + '}', encodeURIComponent(String(programId)));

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
 * Patch Speech And Text Analytics Settings
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchSpeechandtextanalyticsSettings(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/speechandtextanalytics/settings';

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
 * Create new Speech & Text Analytics category
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postSpeechandtextanalyticsCategories(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/speechandtextanalytics/categories';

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
 * Create a Speech & Text Analytics DictionaryFeedback
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postSpeechandtextanalyticsDictionaryfeedback(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/speechandtextanalytics/dictionaryfeedback';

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
 * Create new Speech & Text Analytics program
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postSpeechandtextanalyticsPrograms(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/speechandtextanalytics/programs';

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
 * Create new Speech & Text Analytics general program job
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postSpeechandtextanalyticsProgramsGeneralJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/speechandtextanalytics/programs/general/jobs';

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
 * Create new Speech & Text Analytics publish programs job
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postSpeechandtextanalyticsProgramsPublishjobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/speechandtextanalytics/programs/publishjobs';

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
 * Create a Speech & Text Analytics reprocess job.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postSpeechandtextanalyticsReprocessingJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/speechandtextanalytics/reprocessing/jobs';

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
 * Create a Speech & Text Analytics SentimentFeedback
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postSpeechandtextanalyticsSentimentfeedback(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/speechandtextanalytics/sentimentfeedback';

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
 * Create new Speech & Text Analytics topic
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postSpeechandtextanalyticsTopics(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/speechandtextanalytics/topics';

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
 * Create new Speech & Text Analytics GenAI topic phrases generation job
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postSpeechandtextanalyticsTopicsGeneratedphrasesJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/speechandtextanalytics/topics/generatedphrases/jobs';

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
 * Create new Speech & Text Analytics publish topics job
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postSpeechandtextanalyticsTopicsPublishjobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/speechandtextanalytics/topics/publishjobs';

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
 * Create new Speech & Text Analytics test topic phrase job
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postSpeechandtextanalyticsTopicsTestphraseJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/speechandtextanalytics/topics/testphrase/jobs';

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
 * Update a Speech & Text Analytics category by ID
 * @param {GenesysPKCEClient} client
 * @param {*} categoryId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putSpeechandtextanalyticsCategory(client, categoryId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/speechandtextanalytics/categories/{categoryId}';
  _path = _path.replace('{' + 'categoryId' + '}', encodeURIComponent(String(categoryId)));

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
 * Update existing Speech & Text Analytics dictionary feedback by id
 * @param {GenesysPKCEClient} client
 * @param {*} dictionaryFeedbackId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putSpeechandtextanalyticsDictionaryfeedbackDictionaryFeedbackId(client, dictionaryFeedbackId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/speechandtextanalytics/dictionaryfeedback/{dictionaryFeedbackId}';
  _path = _path.replace('{' + 'dictionaryFeedbackId' + '}', encodeURIComponent(String(dictionaryFeedbackId)));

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
 * Update existing Speech & Text Analytics program
 * @param {GenesysPKCEClient} client
 * @param {*} programId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putSpeechandtextanalyticsProgram(client, programId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/speechandtextanalytics/programs/{programId}';
  _path = _path.replace('{' + 'programId' + '}', encodeURIComponent(String(programId)));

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
 * Set Speech & Text Analytics program mappings to queues and flows
 * @param {GenesysPKCEClient} client
 * @param {*} programId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putSpeechandtextanalyticsProgramMappings(client, programId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/speechandtextanalytics/programs/{programId}/mappings';
  _path = _path.replace('{' + 'programId' + '}', encodeURIComponent(String(programId)));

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
 * Update AI Insights settings of a program
 * @param {GenesysPKCEClient} client
 * @param {*} programId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putSpeechandtextanalyticsProgramSettingsInsights(client, programId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/speechandtextanalytics/programs/{programId}/settings/insights';
  _path = _path.replace('{' + 'programId' + '}', encodeURIComponent(String(programId)));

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
 * Update transcription engine settings of a program
 * @param {GenesysPKCEClient} client
 * @param {*} programId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putSpeechandtextanalyticsProgramTranscriptionengines(client, programId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/speechandtextanalytics/programs/{programId}/transcriptionengines';
  _path = _path.replace('{' + 'programId' + '}', encodeURIComponent(String(programId)));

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
 * Update Speech And Text Analytics Settings
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putSpeechandtextanalyticsSettings(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/speechandtextanalytics/settings';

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
 * Update existing Speech & Text Analytics topic
 * @param {GenesysPKCEClient} client
 * @param {*} topicId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putSpeechandtextanalyticsTopic(client, topicId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/speechandtextanalytics/topics/{topicId}';
  _path = _path.replace('{' + 'topicId' + '}', encodeURIComponent(String(topicId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

