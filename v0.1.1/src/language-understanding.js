import { GenesysPKCEClient } from './client.js';

/**
 * Delete an NLU Domain.
 * @param {GenesysPKCEClient} client
 * @param {*} domainId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteLanguageunderstandingDomain(client, domainId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/languageunderstanding/domains/{domainId}';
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
 * Delete the feedback on the NLU Domain Version.
 * @param {GenesysPKCEClient} client
 * @param {*} domainId
 * @param {*} feedbackId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteLanguageunderstandingDomainFeedbackFeedbackId(client, domainId, feedbackId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/languageunderstanding/domains/{domainId}/feedback/{feedbackId}';
  _path = _path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));
  _path = _path.replace('{' + 'feedbackId' + '}', encodeURIComponent(String(feedbackId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete an NLU Domain Version
 * @param {GenesysPKCEClient} client
 * @param {*} domainId
 * @param {*} domainVersionId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteLanguageunderstandingDomainVersion(client, domainId, domainVersionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/languageunderstanding/domains/{domainId}/versions/{domainVersionId}';
  _path = _path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));
  _path = _path.replace('{' + 'domainVersionId' + '}', encodeURIComponent(String(domainVersionId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a miner.
 * @param {GenesysPKCEClient} client
 * @param {*} minerId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteLanguageunderstandingMiner(client, minerId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/languageunderstanding/miners/{minerId}';
  _path = _path.replace('{' + 'minerId' + '}', encodeURIComponent(String(minerId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a draft
 * @param {GenesysPKCEClient} client
 * @param {*} minerId
 * @param {*} draftId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteLanguageunderstandingMinerDraft(client, minerId, draftId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/languageunderstanding/miners/{minerId}/drafts/{draftId}';
  _path = _path.replace('{' + 'minerId' + '}', encodeURIComponent(String(minerId)));
  _path = _path.replace('{' + 'draftId' + '}', encodeURIComponent(String(draftId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Find an NLU Domain.
 * @param {GenesysPKCEClient} client
 * @param {*} domainId
 * @param { signal?: AbortSignal } [options]
 */
export async function getLanguageunderstandingDomain(client, domainId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/languageunderstanding/domains/{domainId}';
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
 * Get all feedback in the given NLU Domain Version.
 * @param {GenesysPKCEClient} client
 * @param {*} domainId
 * @param { intentName?: *, assessment?: *, dateStart?: *, dateEnd?: *, includeDeleted?: *, language?: *, pageNumber?: *, pageSize?: *, enableCursorPagination?: *, includeTrainingUtterances?: *, after?: *, fields?: *, signal?: AbortSignal } [options]
 */
export async function getLanguageunderstandingDomainFeedback(client, domainId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { intentName, assessment, dateStart, dateEnd, includeDeleted, language, pageNumber, pageSize, enableCursorPagination, includeTrainingUtterances, after, fields, signal } = options || {};
  let _path = '/api/v2/languageunderstanding/domains/{domainId}/feedback';
  _path = _path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));

  const _query = new URLSearchParams();
  if (intentName !== undefined && intentName !== null) {
    _query.set('intentName', String(intentName));
  }
  if (assessment !== undefined && assessment !== null) {
    _query.set('assessment', String(assessment));
  }
  if (dateStart !== undefined && dateStart !== null) {
    _query.set('dateStart', String(dateStart));
  }
  if (dateEnd !== undefined && dateEnd !== null) {
    _query.set('dateEnd', String(dateEnd));
  }
  if (includeDeleted !== undefined && includeDeleted !== null) {
    _query.set('includeDeleted', String(includeDeleted));
  }
  if (language !== undefined && language !== null) {
    _query.set('language', String(language));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (enableCursorPagination !== undefined && enableCursorPagination !== null) {
    _query.set('enableCursorPagination', String(enableCursorPagination));
  }
  if (includeTrainingUtterances !== undefined && includeTrainingUtterances !== null) {
    _query.set('includeTrainingUtterances', String(includeTrainingUtterances));
  }
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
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
 * Fetches all pages for getLanguageunderstandingDomainFeedback and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} domainId
 * @param { intentName?: *, assessment?: *, dateStart?: *, dateEnd?: *, includeDeleted?: *, language?: *, pageNumber?: *, pageSize?: *, enableCursorPagination?: *, includeTrainingUtterances?: *, after?: *, fields?: *, signal?: AbortSignal } [options]
 */
export async function getLanguageunderstandingDomainFeedbackAllPages(client, domainId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getLanguageunderstandingDomainFeedback(client, domainId, nextOpts);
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
 * Find a Feedback
 * @param {GenesysPKCEClient} client
 * @param {*} domainId
 * @param {*} feedbackId
 * @param { fields?: *, signal?: AbortSignal } [options]
 */
export async function getLanguageunderstandingDomainFeedbackFeedbackId(client, domainId, feedbackId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { fields, signal } = options || {};
  let _path = '/api/v2/languageunderstanding/domains/{domainId}/feedback/{feedbackId}';
  _path = _path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));
  _path = _path.replace('{' + 'feedbackId' + '}', encodeURIComponent(String(feedbackId)));

  const _query = new URLSearchParams();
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
 * Find an NLU Domain Version.
 * @param {GenesysPKCEClient} client
 * @param {*} domainId
 * @param {*} domainVersionId
 * @param { includeUtterances?: *, signal?: AbortSignal } [options]
 */
export async function getLanguageunderstandingDomainVersion(client, domainId, domainVersionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { includeUtterances, signal } = options || {};
  let _path = '/api/v2/languageunderstanding/domains/{domainId}/versions/{domainVersionId}';
  _path = _path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));
  _path = _path.replace('{' + 'domainVersionId' + '}', encodeURIComponent(String(domainVersionId)));

  const _query = new URLSearchParams();
  if (includeUtterances !== undefined && includeUtterances !== null) {
    _query.set('includeUtterances', String(includeUtterances));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Retrieved quality report for the specified NLU Domain Version
 * @param {GenesysPKCEClient} client
 * @param {*} domainId
 * @param {*} domainVersionId
 * @param { signal?: AbortSignal } [options]
 */
export async function getLanguageunderstandingDomainVersionReport(client, domainId, domainVersionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/languageunderstanding/domains/{domainId}/versions/{domainVersionId}/report';
  _path = _path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));
  _path = _path.replace('{' + 'domainVersionId' + '}', encodeURIComponent(String(domainVersionId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get all NLU Domain Versions for a given Domain.
 * @param {GenesysPKCEClient} client
 * @param {*} domainId
 * @param { includeUtterances?: *, pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getLanguageunderstandingDomainVersions(client, domainId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { includeUtterances, pageNumber, pageSize, signal } = options || {};
  let _path = '/api/v2/languageunderstanding/domains/{domainId}/versions';
  _path = _path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));

  const _query = new URLSearchParams();
  if (includeUtterances !== undefined && includeUtterances !== null) {
    _query.set('includeUtterances', String(includeUtterances));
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
 * Fetches all pages for getLanguageunderstandingDomainVersions and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} domainId
 * @param { includeUtterances?: *, pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getLanguageunderstandingDomainVersionsAllPages(client, domainId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getLanguageunderstandingDomainVersions(client, domainId, nextOpts);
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
 * Get all NLU Domains.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getLanguageunderstandingDomains(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, signal } = options || {};
  const _path = '/api/v2/languageunderstanding/domains';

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
 * Fetches all pages for getLanguageunderstandingDomains and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getLanguageunderstandingDomainsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getLanguageunderstandingDomains(client, nextOpts);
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
 * Get list of all ignored phrases of the specified language code
 * @param {GenesysPKCEClient} client
 * @param {*} languageCode
 * @param { pageSize?: *, pageNumber?: *, text?: *, sortOrder?: *, sortBy?: *, signal?: AbortSignal } [options]
 */
export async function getLanguageunderstandingIgnorephrase(client, languageCode, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, text, sortOrder, sortBy, signal } = options || {};
  let _path = '/api/v2/languageunderstanding/ignorephrases/{languageCode}';
  _path = _path.replace('{' + 'languageCode' + '}', encodeURIComponent(String(languageCode)));

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (text !== undefined && text !== null) {
    _query.set('text', String(text));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getLanguageunderstandingIgnorephrase and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} languageCode
 * @param { pageSize?: *, pageNumber?: *, text?: *, sortOrder?: *, sortBy?: *, signal?: AbortSignal } [options]
 */
export async function getLanguageunderstandingIgnorephraseAllPages(client, languageCode, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getLanguageunderstandingIgnorephrase(client, languageCode, nextOpts);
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
 * Get list of all ignored topics of the specified language code
 * @param {GenesysPKCEClient} client
 * @param {*} languageCode
 * @param { pageSize?: *, pageNumber?: *, text?: *, sortOrder?: *, sortBy?: *, signal?: AbortSignal } [options]
 */
export async function getLanguageunderstandingIgnoretopic(client, languageCode, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, text, sortOrder, sortBy, signal } = options || {};
  let _path = '/api/v2/languageunderstanding/ignoretopics/{languageCode}';
  _path = _path.replace('{' + 'languageCode' + '}', encodeURIComponent(String(languageCode)));

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (text !== undefined && text !== null) {
    _query.set('text', String(text));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getLanguageunderstandingIgnoretopic and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} languageCode
 * @param { pageSize?: *, pageNumber?: *, text?: *, sortOrder?: *, sortBy?: *, signal?: AbortSignal } [options]
 */
export async function getLanguageunderstandingIgnoretopicAllPages(client, languageCode, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getLanguageunderstandingIgnoretopic(client, languageCode, nextOpts);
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
 * Get information about a miner.
 * @param {GenesysPKCEClient} client
 * @param {*} minerId
 * @param { signal?: AbortSignal } [options]
 */
export async function getLanguageunderstandingMiner(client, minerId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/languageunderstanding/miners/{minerId}';
  _path = _path.replace('{' + 'minerId' + '}', encodeURIComponent(String(minerId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get information about a draft.
 * @param {GenesysPKCEClient} client
 * @param {*} minerId
 * @param {*} draftId
 * @param { draftIntentId?: *, draftTopicId?: *, signal?: AbortSignal } [options]
 */
export async function getLanguageunderstandingMinerDraft(client, minerId, draftId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { draftIntentId, draftTopicId, signal } = options || {};
  let _path = '/api/v2/languageunderstanding/miners/{minerId}/drafts/{draftId}';
  _path = _path.replace('{' + 'minerId' + '}', encodeURIComponent(String(minerId)));
  _path = _path.replace('{' + 'draftId' + '}', encodeURIComponent(String(draftId)));

  const _query = new URLSearchParams();
  if (draftIntentId !== undefined && draftIntentId !== null) {
    _query.set('draftIntentId', String(draftIntentId));
  }
  if (draftTopicId !== undefined && draftTopicId !== null) {
    _query.set('draftTopicId', String(draftTopicId));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Retrieve the list of drafts created.
 * @param {GenesysPKCEClient} client
 * @param {*} minerId
 * @param { signal?: AbortSignal } [options]
 */
export async function getLanguageunderstandingMinerDrafts(client, minerId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/languageunderstanding/miners/{minerId}/drafts';
  _path = _path.replace('{' + 'minerId' + '}', encodeURIComponent(String(minerId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get information about a mined intent
 * @param {GenesysPKCEClient} client
 * @param {*} minerId
 * @param {*} intentId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getLanguageunderstandingMinerIntent(client, minerId, intentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/languageunderstanding/miners/{minerId}/intents/{intentId}';
  _path = _path.replace('{' + 'minerId' + '}', encodeURIComponent(String(minerId)));
  _path = _path.replace('{' + 'intentId' + '}', encodeURIComponent(String(intentId)));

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
 * Retrieve a list of mined intents.
 * @param {GenesysPKCEClient} client
 * @param {*} minerId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getLanguageunderstandingMinerIntents(client, minerId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/languageunderstanding/miners/{minerId}/intents';
  _path = _path.replace('{' + 'minerId' + '}', encodeURIComponent(String(minerId)));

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
 * Retrieves details of a particular topic.
 * @param {GenesysPKCEClient} client
 * @param {*} minerId
 * @param {*} topicId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getLanguageunderstandingMinerTopic(client, minerId, topicId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/languageunderstanding/miners/{minerId}/topics/{topicId}';
  _path = _path.replace('{' + 'minerId' + '}', encodeURIComponent(String(minerId)));
  _path = _path.replace('{' + 'topicId' + '}', encodeURIComponent(String(topicId)));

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
 * Retrieves utterances related to a phrase in a topic.
 * @param {GenesysPKCEClient} client
 * @param {*} minerId
 * @param {*} topicId
 * @param {*} phraseId
 * @param { signal?: AbortSignal } [options]
 */
export async function getLanguageunderstandingMinerTopicPhrase(client, minerId, topicId, phraseId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/languageunderstanding/miners/{minerId}/topics/{topicId}/phrases/{phraseId}';
  _path = _path.replace('{' + 'minerId' + '}', encodeURIComponent(String(minerId)));
  _path = _path.replace('{' + 'topicId' + '}', encodeURIComponent(String(topicId)));
  _path = _path.replace('{' + 'phraseId' + '}', encodeURIComponent(String(phraseId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Retrieve a list of mined topics.
 * @param {GenesysPKCEClient} client
 * @param {*} minerId
 * @param { signal?: AbortSignal } [options]
 */
export async function getLanguageunderstandingMinerTopics(client, minerId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/languageunderstanding/miners/{minerId}/topics';
  _path = _path.replace('{' + 'minerId' + '}', encodeURIComponent(String(minerId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Retrieve the list of miners created.
 * @param {GenesysPKCEClient} client
 * @param { minerType?: *, signal?: AbortSignal } [options]
 */
export async function getLanguageunderstandingMiners(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { minerType, signal } = options || {};
  const _path = '/api/v2/languageunderstanding/miners';

  const _query = new URLSearchParams();
  if (minerType !== undefined && minerType !== null) {
    _query.set('minerType', String(minerType));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get Organization Configuration
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getLanguageunderstandingSettings(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/languageunderstanding/settings';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Update an NLU Domain.
 * @param {GenesysPKCEClient} client
 * @param {*} domainId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchLanguageunderstandingDomain(client, domainId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/languageunderstanding/domains/{domainId}';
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
 * Save information for the draft. Either topic draft or intent draft should be sent.
 * @param {GenesysPKCEClient} client
 * @param {*} minerId
 * @param {*} draftId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchLanguageunderstandingMinerDraft(client, minerId, draftId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/languageunderstanding/miners/{minerId}/drafts/{draftId}';
  _path = _path.replace('{' + 'minerId' + '}', encodeURIComponent(String(minerId)));
  _path = _path.replace('{' + 'draftId' + '}', encodeURIComponent(String(draftId)));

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
 * Create feedback for the NLU Domain Version.
 * @param {GenesysPKCEClient} client
 * @param {*} domainId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postLanguageunderstandingDomainFeedback(client, domainId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/languageunderstanding/domains/{domainId}/feedback';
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
 * Detect intent, entities, etc. in the submitted text using the specified NLU domain version.
 * @param {GenesysPKCEClient} client
 * @param {*} domainId
 * @param {*} domainVersionId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postLanguageunderstandingDomainVersionDetect(client, domainId, domainVersionId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/languageunderstanding/domains/{domainId}/versions/{domainVersionId}/detect';
  _path = _path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));
  _path = _path.replace('{' + 'domainVersionId' + '}', encodeURIComponent(String(domainVersionId)));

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
 * Publish the draft NLU Domain Version.
 * @param {GenesysPKCEClient} client
 * @param {*} domainId
 * @param {*} domainVersionId
 * @param { signal?: AbortSignal } [options]
 */
export async function postLanguageunderstandingDomainVersionPublish(client, domainId, domainVersionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/languageunderstanding/domains/{domainId}/versions/{domainVersionId}/publish';
  _path = _path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));
  _path = _path.replace('{' + 'domainVersionId' + '}', encodeURIComponent(String(domainVersionId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Train the draft NLU Domain Version.
 * @param {GenesysPKCEClient} client
 * @param {*} domainId
 * @param {*} domainVersionId
 * @param { signal?: AbortSignal } [options]
 */
export async function postLanguageunderstandingDomainVersionTrain(client, domainId, domainVersionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/languageunderstanding/domains/{domainId}/versions/{domainVersionId}/train';
  _path = _path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));
  _path = _path.replace('{' + 'domainVersionId' + '}', encodeURIComponent(String(domainVersionId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Create an NLU Domain Version.
 * @param {GenesysPKCEClient} client
 * @param {*} domainId
 * @param {*} body
 * @param { includeUtterances?: *, signal?: AbortSignal } [options]
 */
export async function postLanguageunderstandingDomainVersions(client, domainId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { includeUtterances, signal } = options || {};
  let _path = '/api/v2/languageunderstanding/domains/{domainId}/versions';
  _path = _path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));

  const _query = new URLSearchParams();
  if (includeUtterances !== undefined && includeUtterances !== null) {
    _query.set('includeUtterances', String(includeUtterances));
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
 * Create an NLU Domain.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postLanguageunderstandingDomains(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/languageunderstanding/domains';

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
 * Add phrases to the ignored phrases list
 * @param {GenesysPKCEClient} client
 * @param {*} languageCode
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postLanguageunderstandingIgnorephrase(client, languageCode, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/languageunderstanding/ignorephrases/{languageCode}';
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
 * Delete ignored phrases
 * @param {GenesysPKCEClient} client
 * @param {*} languageCode
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postLanguageunderstandingIgnorephraseRemove(client, languageCode, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/languageunderstanding/ignorephrases/{languageCode}/remove';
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
 * Add topics to the ignored topics list
 * @param {GenesysPKCEClient} client
 * @param {*} languageCode
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postLanguageunderstandingIgnoretopic(client, languageCode, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/languageunderstanding/ignoretopics/{languageCode}';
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
 * Delete ignored topics
 * @param {GenesysPKCEClient} client
 * @param {*} languageCode
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postLanguageunderstandingIgnoretopicRemove(client, languageCode, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/languageunderstanding/ignoretopics/{languageCode}/remove';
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
 * Create a new draft resource.
 * @param {GenesysPKCEClient} client
 * @param {*} minerId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postLanguageunderstandingMinerDrafts(client, minerId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/languageunderstanding/miners/{minerId}/drafts';
  _path = _path.replace('{' + 'minerId' + '}', encodeURIComponent(String(minerId)));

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
 * Start the mining process. Specify date range pair with mediaType, queueIds, participantType for mining data from Genesys Cloud. Specify only uploadKey for mining through an external file.
 * @param {GenesysPKCEClient} client
 * @param {*} minerId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postLanguageunderstandingMinerExecute(client, minerId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/languageunderstanding/miners/{minerId}/execute';
  _path = _path.replace('{' + 'minerId' + '}', encodeURIComponent(String(minerId)));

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
 * Create a unique miner.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postLanguageunderstandingMiners(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/languageunderstanding/miners';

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
 * Update an NLU Domain Version.
 * @param {GenesysPKCEClient} client
 * @param {*} domainId
 * @param {*} domainVersionId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putLanguageunderstandingDomainVersion(client, domainId, domainVersionId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/languageunderstanding/domains/{domainId}/versions/{domainVersionId}';
  _path = _path.replace('{' + 'domainId' + '}', encodeURIComponent(String(domainId)));
  _path = _path.replace('{' + 'domainVersionId' + '}', encodeURIComponent(String(domainVersionId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

